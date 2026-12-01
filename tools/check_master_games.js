#!/usr/bin/env node
// Dev-only check: does every course line stay in Lichess master-game theory?
// Needs network. Run: node tools/check_master_games.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');
const { Chess } = require('../vendor/chess.js');

const MIN_MASTER_GAMES = 10;
const REQUEST_GAP_MS = 700;
const RATE_LIMIT_WAIT_MS = 61000;
const EXPLORER_URL = 'https://explorer.lichess.ovh/masters';

const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const BOLD = '\x1b[1m';
const DIM = '\x1b[2m';
const RESET = '\x1b[0m';

const sleep = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

function loadCourses() {
  const source = fs.readFileSync(path.join(__dirname, '..', 'data', 'courses.js'), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox);
  return sandbox.window.COURSES;
}

// Mirrors parseLine in js/app.js
function parseSans(pgn) {
  const tokens = pgn.match(/\{[^}]*\}|[^\s{}]+/g) || [];
  return tokens
    .filter((token) => token[0] !== '{')
    .map((token) => token.replace(/^\d+\.(\.\.)?/, ''))
    .filter(Boolean);
}

function toMoves(sans) {
  const chess = new Chess();
  return sans.map((san, index) => {
    const move = chess.move(san);
    if (!move) throw new Error(`Illegal move ${san} at ply ${index + 1}`);
    return { san, uci: move.from + move.to + (move.promotion || ''), ply: index + 1 };
  });
}

function moveLabel({ san, ply }) {
  const moveNumber = Math.ceil(ply / 2);
  return ply % 2 === 1 ? `${moveNumber}.${san}` : `${moveNumber}...${san}`;
}

function fetchExplorer(uciMoves) {
  const url = `${EXPLORER_URL}?moves=0&topGames=0&play=${uciMoves.join(',')}`;
  const output = execFileSync(
    'curl',
    ['-sS', '--max-time', '30', '-w', '\n%{http_code}', '-H', 'Accept: application/json', url],
    { encoding: 'utf8' }
  );
  const splitAt = output.lastIndexOf('\n');
  return { body: output.slice(0, splitAt), status: Number(output.slice(splitAt + 1)) };
}

const cache = new Map();

function masterGamesAfter(uciMoves) {
  const key = uciMoves.join(',');
  if (cache.has(key)) return cache.get(key);

  const count = requestGameCount(uciMoves);
  cache.set(key, count);
  return count;
}

function requestGameCount(uciMoves) {
  sleep(REQUEST_GAP_MS);
  const { body, status } = fetchExplorer(uciMoves);

  if (status === 429) {
    console.log(`${YELLOW}⏳ Rate limited, waiting ${RATE_LIMIT_WAIT_MS / 1000}s${RESET}`);
    sleep(RATE_LIMIT_WAIT_MS);
    return requestGameCount(uciMoves);
  }
  if (status !== 200) throw new Error(`Lichess explorer returned HTTP ${status}: ${body.slice(0, 200)}`);

  const { white, draws, black } = JSON.parse(body);
  return white + draws + black;
}

const gamesAtPly = (moves, ply) => masterGamesAfter(moves.slice(0, ply).map((move) => move.uci));

// Finds a ply where the count drops from >= MIN_MASTER_GAMES to below it. When counts
// fall monotonically (the usual case) that is the first rare move; a transposition can break this.
function lastCommonPly(moves) {
  let low = 0;
  let high = moves.length;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (gamesAtPly(moves, middle) >= MIN_MASTER_GAMES) low = middle;
    else high = middle - 1;
  }
  return low;
}

function movesOf(label, pgn) {
  try {
    return toMoves(parseSans(pgn));
  } catch (error) {
    throw new Error(`${label}: ${error.message}`);
  }
}

function checkLine(course, line) {
  const label = `${course.name} · ${line.name}`;
  const moves = movesOf(label, line.pgn);
  const games = gamesAtPly(moves, moves.length);

  if (games >= MIN_MASTER_GAMES) {
    console.log(`✅ ${GREEN}${games} master games${RESET}  ${label}`);
    return true;
  }

  const firstRareMove = moves[lastCommonPly(moves)];
  console.log(
    `⚠️  ${YELLOW}${games} master games${RESET}  ${label}\n` +
      `   ${DIM}first rare move:${RESET} ${BOLD}${moveLabel(firstRareMove)}${RESET}`
  );
  return false;
}

function main() {
  const results = loadCourses().flatMap((course) =>
    course.lines.map((line) => checkLine(course, line))
  );
  const rareCount = results.filter((ok) => !ok).length;

  console.log(
    `\n📊 ${results.length} lines checked, ${results.length - rareCount} ✅, ${rareCount} ⚠️  (threshold: ${MIN_MASTER_GAMES} master games)`
  );
  process.exit(rareCount > 0 ? 1 : 0);
}

main();
