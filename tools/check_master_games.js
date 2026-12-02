#!/usr/bin/env node
// Dev-only check: does every course line stay in Lichess master-game theory?
// Traps lines leave theory on purpose, so they must end in checkmate or in a position
// the Lichess cloud engine doesn't rate as worse for the learner.
// Needs network. Run: node tools/check_master_games.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');
const { Chess } = require('../vendor/chess.js');
const { parseLine } = require('../js/notation.js');

const MIN_MASTER_GAMES = 10;
const MIN_TRAP_EVAL_FOR_LEARNER = -0.3;
const MATE_IN_PAWNS = 100;
const REQUEST_GAP_MS = 700;
const RATE_LIMIT_WAIT_MS = 61000;
const EXPLORER_URL = 'https://explorer.lichess.ovh/masters';
const CLOUD_EVAL_URL = 'https://lichess.org/api/cloud-eval';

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

function fetchJson(url) {
  const output = execFileSync(
    'curl',
    ['-sS', '--max-time', '30', '-w', '\n%{http_code}', '-H', 'Accept: application/json', url],
    { encoding: 'utf8' }
  );
  const splitAt = output.lastIndexOf('\n');
  return { body: output.slice(0, splitAt), status: Number(output.slice(splitAt + 1)) };
}

const fetchExplorer = (uciMoves) => fetchJson(`${EXPLORER_URL}?moves=0&topGames=0&play=${uciMoves.join(',')}`);

const fetchCloudEval = (fen) => fetchJson(`${CLOUD_EVAL_URL}?fen=${encodeURIComponent(fen)}`);

function fetchRespectingRateLimit(fetch) {
  sleep(REQUEST_GAP_MS);
  const response = fetch();
  if (response.status !== 429) return response;

  console.log(`${YELLOW}⏳ Rate limited, waiting ${RATE_LIMIT_WAIT_MS / 1000}s${RESET}`);
  sleep(RATE_LIMIT_WAIT_MS);
  return fetchRespectingRateLimit(fetch);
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
  const { body, status } = fetchRespectingRateLimit(() => fetchExplorer(uciMoves));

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
    return toMoves(parseLine(pgn).map(({ san }) => san));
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

function finalPosition(label, pgn) {
  const chess = new Chess();
  movesOf(label, pgn).forEach(({ san }) => chess.move(san));
  return chess;
}

// The cloud eval scores from White's side: cp in centipawns, mate > 0 when White mates.
function evalForLearner({ cp, mate }, side) {
  const evalForWhite = mate !== undefined ? Math.sign(mate) * MATE_IN_PAWNS : cp / 100;
  return side === 'white' ? evalForWhite : -evalForWhite;
}

function formatEval(pawns) {
  const sign = pawns > 0 ? '+' : pawns < 0 ? '−' : '';
  const size = Math.abs(pawns) >= MATE_IN_PAWNS ? 'mate' : Math.abs(pawns).toFixed(2);
  return `${sign}${size}`;
}

function checkTrapLine(course, line) {
  const label = `${course.name} · ${line.name}`;
  const position = finalPosition(label, line.pgn);

  if (position.in_checkmate()) {
    console.log(`✅ ${GREEN}checkmate${RESET}  ${label}`);
    return true;
  }

  const { body, status } = fetchRespectingRateLimit(() => fetchCloudEval(position.fen()));
  if (status === 404) {
    console.log(`⚠️  ${YELLOW}no cloud eval${RESET}  ${label}`);
    return false;
  }
  if (status !== 200) throw new Error(`Lichess cloud eval returned HTTP ${status}: ${body.slice(0, 200)}`);

  const learnerEval = evalForLearner(JSON.parse(body).pvs[0], course.side);
  const verdict = `engine ${formatEval(learnerEval)} for you`;
  if (learnerEval >= MIN_TRAP_EVAL_FOR_LEARNER) {
    console.log(`✅ ${GREEN}${verdict}${RESET}  ${label}`);
    return true;
  }

  console.log(`⚠️  ${YELLOW}${verdict}${RESET}  ${label}`);
  return false;
}

const checkCourseLine = (course, line) =>
  course.level === 'traps' ? checkTrapLine(course, line) : checkLine(course, line);

function main() {
  const results = loadCourses().flatMap((course) =>
    course.lines.map((line) => checkCourseLine(course, line))
  );
  const failedCount = results.filter((ok) => !ok).length;

  console.log(
    `\n📊 ${results.length} lines checked, ${results.length - failedCount} ✅, ${failedCount} ⚠️\n` +
      `   ${DIM}rules: ${MIN_MASTER_GAMES} master games; Traps lines: checkmate, or engine ≥ ${formatEval(MIN_TRAP_EVAL_FOR_LEARNER)} for you${RESET}`
  );
  process.exit(failedCount > 0 ? 1 : 0);
}

main();
