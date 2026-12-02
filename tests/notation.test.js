const test = require('node:test');
const assert = require('node:assert/strict');
const Notation = require('../js/notation.js');

const move = (san, color, prefix = '') => ({ type: 'move', prefix, san, color });
const text = (value) => ({ type: 'text', text: value });
const movesIn = (segments) => segments.filter((segment) => segment.type === 'move');

test('tokenizeProse detects black moves by ... prefix', () => {
  assert.deepEqual(Notation.tokenizeProse('Black supports ...d5 with ...c6'), [
    text('Black supports '),
    move('d5', 'b', '...'),
    text(' with '),
    move('c6', 'b', '...'),
  ]);
});

test('tokenizeProse detects bare piece moves as white', () => {
  assert.deepEqual(movesIn(Notation.tokenizeProse('Stops Ne5.')), [move('Ne5', 'w')]);
});

test('tokenizeProse detects disambiguation, captures, castling and checks', () => {
  const sans = movesIn(Notation.tokenizeProse('Nbd2, Bxf3, O-O-O, O-O, Qxf7#')).map((m) => m.san);
  assert.deepEqual(sans, ['Nbd2', 'Bxf3', 'O-O-O', 'O-O', 'Qxf7#']);
});

test('tokenizeProse uses move numbers', () => {
  const moves = movesIn(Notation.tokenizeProse('1...c6 prepares 2...d5 and 4.c4'));
  assert.deepEqual(moves.map((m) => m.prefix), ['1...', '2...', '4.']);
  assert.deepEqual(moves.map((m) => m.color), ['b', 'b', 'w']);
});

test('tokenizeProse accepts the ellipsis character', () => {
  assert.deepEqual(movesIn(Notation.tokenizeProse('…Nd7')), [move('Nd7', 'b', '…')]);
});

test('tokenizeProse reads a reply after a numbered white move', () => {
  assert.deepEqual(movesIn(Notation.tokenizeProse('3.exd5 cxd5 then')), [
    move('exd5', 'w', '3.'),
    move('cxd5', 'b'),
  ]);
});

test('tokenizeProse leaves bare squares alone', () => {
  for (const input of ['the d4 hole', 'B10–B19', 'the g7-bishop', 'c3-d4-e3']) {
    assert.deepEqual(Notation.tokenizeProse(input), [text(input)]);
  }
});

test('tokenizeProse splits a pawn route', () => {
  assert.deepEqual(Notation.tokenizeProse('...b5-b4'), [move('b5', 'b', '...'), text('-b4')]);
});

test('tokenizeProse honours backticks', () => {
  assert.deepEqual(movesIn(Notation.tokenizeProse('play `c4` and `...c6`')), [
    move('c4', 'w'),
    move('c6', 'b', '...'),
  ]);
  assert.deepEqual(Notation.tokenizeProse('`not a move`'), [text('not a move')]);
});

test('sanParts splits piece and rest', () => {
  assert.deepEqual(Notation.sanParts('Nf3'), { piece: 'N', rest: 'f3' });
  assert.deepEqual(Notation.sanParts('exd5'), { piece: 'P', rest: 'exd5' });
  assert.deepEqual(Notation.sanParts('O-O-O'), { piece: 'K', rest: 'O-O-O' });
  assert.deepEqual(Notation.sanParts('e8=Q'), { piece: 'P', rest: 'e8=Q' });
});

test('moveHtml renders icon with SAN letter as alt', () => {
  const knight = Notation.moveHtml('Nf3', 'w');
  assert.ok(knight.includes('src="assets/pieces/wN.svg"'));
  assert.ok(knight.includes('alt="N"'));
  assert.ok(knight.endsWith('f3</span>'));

  const pawn = Notation.moveHtml('d5', 'b', '2...');
  assert.ok(pawn.startsWith('<span class="fig">2…<img'));
  assert.ok(pawn.includes('bP.svg'));
  assert.ok(pawn.includes('alt=""'));
});

test('plyMoveHtml derives colour and number from the ply', () => {
  assert.ok(Notation.plyMoveHtml(0, 'e4', true).startsWith('<span class="fig">1.<img'));
  assert.ok(Notation.plyMoveHtml(3, 'Nf6', true).startsWith('<span class="fig">2…<img'));
  assert.ok(Notation.plyMoveHtml(3, 'Nf6', false).includes('bN.svg'));
  assert.ok(Notation.plyMoveHtml(3, 'Nf6', false).startsWith('<span class="fig"><img'));
});

test('proseHtml escapes text', () => {
  assert.equal(Notation.proseHtml('a < b'), 'a &lt; b');
});

test('parseAnnotations extracts arrows and circles', () => {
  assert.deepEqual(Notation.parseAnnotations('Hits e4. [%cal Rf5e4,Gc7c6] [%csl Yd4]'), {
    text: 'Hits e4.',
    arrows: [{ from: 'f5', to: 'e4', color: 'R' }, { from: 'c7', to: 'c6', color: 'G' }],
    circles: [{ square: 'd4', color: 'Y' }],
    errors: [],
  });
});

test('parseAnnotations tidies whitespace', () => {
  assert.equal(Notation.parseAnnotations('A [%cal Ge2e4] B').text, 'A B');
});

test('parseAnnotations reports malformed items', () => {
  assert.deepEqual(Notation.parseAnnotations('[%cal Xe2e4,Ge2e9]'), {
    text: '',
    arrows: [],
    circles: [],
    errors: ['Xe2e4', 'Ge2e9'],
  });
});

test('parseAnnotations reports an arrow that starts and ends on the same square', () => {
  assert.deepEqual(Notation.parseAnnotations('[%cal Ge4e4,Ge2e4]'), {
    text: '',
    arrows: [{ from: 'e2', to: 'e4', color: 'G' }],
    circles: [],
    errors: ['Ge4e4'],
  });
});

test('parseLine attaches annotations to the preceding move', () => {
  assert.deepEqual(Notation.parseLine('1.e4 {Centre. [%cal Ge2e4]} c6'), [
    { san: 'e4', comment: 'Centre.', arrows: [{ from: 'e2', to: 'e4', color: 'G' }], circles: [] },
    { san: 'c6', comment: '', arrows: [], circles: [] },
  ]);
});

test('withoutMoveArrows drops only the exact move', () => {
  const arrows = [{ from: 'c7', to: 'c5', color: 'G' }, { from: 'd8', to: 'b6', color: 'R' }];
  assert.deepEqual(Notation.withoutMoveArrows(arrows, { from: 'c7', to: 'c5' }), [arrows[1]]);
});

test('proseHtml masks the upcoming move', () => {
  const masked = Notation.proseHtml('Preparing ...d5.', { mask: { san: 'd5', color: 'b' } });
  assert.ok(masked.includes('class="fig masked"'));
  assert.ok(!masked.includes('bP.svg'));

  assert.ok(!Notation.proseHtml('Preparing ...d5.', { mask: { san: 'd5', color: 'w' } }).includes('masked'));

  const check = Notation.proseHtml('Pins with ...Bb4.', { mask: { san: 'Bb4+', color: 'b' } });
  assert.ok(check.includes('<span class="fig masked">?</span>'));
});

test('visibleAnnotations hides the move annotations when switched off but keeps the hint arrow', () => {
  const move = { arrows: [{ from: 'c6', to: 'd5', color: 'B' }], circles: [{ square: 'd4', color: 'Y' }] };
  const hint = { from: 'g8', to: 'f6', color: '#1b5fa8' };

  assert.deepEqual(
    Notation.visibleAnnotations({ move, showMoveAnnotations: false, upcomingMove: null, hintArrows: [hint] }),
    { arrows: [hint], circles: [] },
  );
});

test('visibleAnnotations leaves out the arrow that gives the answer away, never the hint on top', () => {
  const answerArrow = { from: 'c7', to: 'c5', color: 'G' };
  const threat = { from: 'd8', to: 'b6', color: 'R' };
  const keySquare = { square: 'd4', color: 'Y' };
  const hint = { from: 'c7', to: 'c5', color: '#1b5fa8' };
  const move = { arrows: [answerArrow, threat], circles: [keySquare] };

  assert.deepEqual(
    Notation.visibleAnnotations({ move, showMoveAnnotations: true, upcomingMove: { from: 'c7', to: 'c5' }, hintArrows: [hint] }),
    { arrows: [threat, hint], circles: [keySquare] },
  );
});

const caroKannStart = ['e4', 'c6', 'd4', 'd5', 'Nc3'].map((san) => ({ san }));
const londonStart = ['d4', 'd5', 'Bf4', 'Nf6', 'e3'].map((san) => ({ san }));
const practiceAt = (moves, ply, learnerColor) =>
  Notation.upcomingLearnerMove({ moves, ply, learnerColor, sessionType: 'practice', done: false });

test("upcomingLearnerMove is the move to find on the learner's turn", () => {
  assert.deepEqual(practiceAt(caroKannStart, 1, 'b'), { ply: 1, san: 'c6', color: 'b' });
  assert.deepEqual(practiceAt(londonStart, 0, 'w'), { ply: 0, san: 'd4', color: 'w' });
});

test("upcomingLearnerMove looks past the opponent's pending reply", () => {
  assert.deepEqual(practiceAt(caroKannStart, 2, 'b'), { ply: 3, san: 'd5', color: 'b' });
  assert.deepEqual(practiceAt(caroKannStart, 0, 'b'), { ply: 1, san: 'c6', color: 'b' });
  assert.deepEqual(practiceAt(londonStart, 1, 'w'), { ply: 2, san: 'Bf4', color: 'w' });
});

test("upcomingLearnerMove masks the learner's own comment while the reply is pending", () => {
  const masked = Notation.proseHtml('Preparing ...d5.', { mask: practiceAt(caroKannStart, 2, 'b') });

  assert.ok(masked.includes('<span class="fig masked">?</span>'));
  assert.ok(!masked.includes('bP.svg'));
});

test('upcomingLearnerMove is null once the line has no learner move left', () => {
  assert.equal(practiceAt(caroKannStart, 4, 'b'), null);
  assert.equal(practiceAt(caroKannStart, 5, 'b'), null);
  assert.equal(practiceAt(londonStart, 5, 'w'), null);
});

test('upcomingLearnerMove hides nothing in Study or in a finished run', () => {
  const study = { moves: caroKannStart, ply: 1, learnerColor: 'b', sessionType: 'study', done: false };
  const finished = { moves: caroKannStart, ply: 1, learnerColor: 'b', sessionType: 'practice', done: true };

  assert.equal(Notation.upcomingLearnerMove(study), null);
  assert.equal(Notation.upcomingLearnerMove(finished), null);
});
