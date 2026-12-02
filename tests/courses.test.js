const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Notation = require('../js/notation.js');
const { Chess } = require('../vendor/chess.js');

function loadCourses() {
  const source = fs.readFileSync(path.join(__dirname, '..', 'data', 'courses.js'), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox);
  // The vm's arrays come from another realm, which strict deepEqual never equals ours: copy them over.
  return structuredClone(sandbox.window.COURSES);
}

const rawCommentsIn = (pgn) => [...pgn.matchAll(/\{([^}]*)\}/g)].map((match) => match[1]);

const allLines = () =>
  loadCourses().flatMap((course) => course.lines.map((line) => ({ where: `${course.id} / ${line.name}`, pgn: line.pgn })));

test("every comment's annotations parse without errors", () => {
  allLines().forEach(({ where, pgn }) => {
    rawCommentsIn(pgn).forEach((comment) => {
      assert.deepEqual(Notation.parseAnnotations(comment).errors, [], `${where}: ${comment}`);
    });
  });
});

test('no comment shows a raw [% command', () => {
  allLines().forEach(({ where, pgn }) => {
    Notation.parseLine(pgn).forEach((move) => {
      assert.ok(!move.comment.includes('[%'), `${where}, ${move.san}: ${move.comment}`);
    });
  });
});

const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';

const positionKey = (fen) => fen.split(' ').slice(0, 3).join(' ');

const START_POSITION_KEY = positionKey(new Chess().fen());

// chess.js 0.10.3 returns null for an illegal move instead of throwing, so the replay stops there and names it.
function replay(pgn) {
  const chess = new Chess();
  const positionKeys = [positionKey(chess.fen())];

  for (const { san } of Notation.parseLine(pgn)) {
    if (chess.move(san) === null) return { positionKeys, illegalMove: san };
    positionKeys.push(positionKey(chess.fen()));
  }
  return { positionKeys };
}

const finalPositionKey = (pgn) => replay(pgn).positionKeys.at(-1);

function lineMoveProblems(course) {
  return course.lines
    .map((line) => ({ line, illegalMove: replay(line.pgn).illegalMove }))
    .filter(({ illegalMove }) => illegalMove)
    .map(({ line, illegalMove }) => `${course.id} / ${line.name}: illegal move ${illegalMove}`);
}

function sanSpellingProblems(course) {
  return course.lines.flatMap((line) => {
    const chess = new Chess();
    return Notation.parseLine(line.pgn)
      .map(({ san: written }) => ({ written, move: chess.move(written) }))
      .filter(({ written, move }) => move !== null && move.san !== written)
      .map(({ written, move }) => `${course.id} / ${line.name}: ${written} should be written ${move.san}`);
  });
}

function familyMoveProblems(course) {
  return course.map.families.flatMap((family) => {
    const where = `${course.id}: family ${family.id}`;
    const { positionKeys, illegalMove } = replay(family.moves);

    if (illegalMove) return [`${where}: illegal move ${illegalMove}`];
    if (positionKeys.at(-1) === START_POSITION_KEY) return [`${where}: moves never leave the start position`];
    return [];
  });
}

function familyPositionProblems(course) {
  return course.map.families.flatMap((family) => {
    const familyKey = finalPositionKey(family.moves);
    return course.lines
      .filter((line) => line.family === family.id)
      .filter((line) => !replay(line.pgn).positionKeys.includes(familyKey))
      .map((line) => `${course.id}: family ${family.id} position missing from line ${line.name}`);
  });
}

function withFirstFamilyMoves(course, moves) {
  const [first, ...rest] = course.map.families;
  return { ...course, map: { ...course.map, families: [{ ...first, moves }, ...rest] } };
}

const coursesWithoutMap = (courses) => courses.filter((course) => !course.map).map((course) => course.id);

test('every course has a map', () => {
  assert.deepEqual(coursesWithoutMap(loadCourses()), []);
});

test('family ids are unique within a course', () => {
  loadCourses().forEach((course) => {
    const ids = course.map.families.map((family) => family.id);
    assert.equal(new Set(ids).size, ids.length, `${course.id}: duplicate family ids ${ids}`);
  });
});

test('every line names an existing family and has keyIdea and contrast', () => {
  loadCourses().forEach((course) => {
    const familyIds = new Set(course.map.families.map((family) => family.id));
    course.lines.forEach((line) => {
      const where = `${course.id} / ${line.name}`;
      assert.ok(familyIds.has(line.family), `${where}: unknown family ${line.family}`);
      assert.ok(isNonEmptyString(line.keyIdea), `${where}: keyIdea`);
      assert.ok(isNonEmptyString(line.contrast), `${where}: contrast`);
    });
  });
});

test('every family has at least one line', () => {
  loadCourses().forEach((course) => {
    course.map.families.forEach((family) => {
      assert.ok(course.lines.some((line) => line.family === family.id), `${course.id}: ${family.id}`);
    });
  });
});

test('each family position occurs in every one of its lines', () => {
  loadCourses().forEach((course) => {
    assert.deepEqual(familyPositionProblems(course), []);
  });
});

test('every line move is legal', () => {
  loadCourses().forEach((course) => {
    assert.deepEqual(lineMoveProblems(course), []);
  });
});

test('every line move is spelled the way chess.js writes it', () => {
  loadCourses().forEach((course) => {
    assert.deepEqual(sanSpellingProblems(course), []);
  });
});

test('the spelling check catches a missing mate mark', () => {
  const missingMateMark = { id: 'test-traps', side: 'black', lines: [{ name: 'Fool', pgn: '1.f3 e5 2.g4 Qh4' }] };

  assert.deepEqual(sanSpellingProblems(missingMateMark), ['test-traps / Fool: Qh4 should be written Qh4#']);
});

test('every family move is legal and the moves leave the start position', () => {
  loadCourses().forEach((course) => {
    assert.deepEqual(familyMoveProblems(course), []);
  });
});

test('the move checks catch a typo and an empty family', () => {
  const course = loadCourses()[0];
  const [family] = course.map.families;
  const [line] = course.lines;

  assert.deepEqual(
    familyMoveProblems(withFirstFamilyMoves(course, '1.e4 c6 2.d4 d5 3.Nc4')),
    [`${course.id}: family ${family.id}: illegal move Nc4`],
  );
  assert.deepEqual(
    familyMoveProblems(withFirstFamilyMoves(course, '')),
    [`${course.id}: family ${family.id}: moves never leave the start position`],
  );
  assert.deepEqual(
    lineMoveProblems({ ...course, lines: [{ ...line, pgn: '1.e4 c6 2.d4 d5 3.Nc4' }] }),
    [`${course.id} / ${line.name}: illegal move Nc4`],
  );
});

test('family text annotations parse without errors', () => {
  loadCourses().forEach((course) => {
    course.map.families.forEach((family) => {
      assert.deepEqual(Notation.parseAnnotations(family.text).errors, [], `${course.id} / ${family.id}`);
    });
  });
});

const sansOf = (pgn) => Notation.parseLine(pgn).map((move) => move.san);

const startsWith = (sans, prefix) => prefix.every((san, index) => sans[index] === san);

const basicsCourses = (courses) => courses.filter((course) => course.level === 'basics');

function basicsPrefixProblems(course, courses) {
  const advancedCourse = courses.find((candidate) => candidate.id === course.advancedCourse);
  const advancedLines = advancedCourse ? advancedCourse.lines.map((line) => sansOf(line.pgn)) : [];

  return course.lines
    .filter((line) => !advancedLines.some((advancedSans) => startsWith(advancedSans, sansOf(line.pgn))))
    .map((line) => `${course.id} / ${line.name}: not the start of any line in ${course.advancedCourse}`);
}

const PLAN_MARKER = 'The plan from here';

const learnerMovesLast = (course, line) => {
  const lastIndex = Notation.parseLine(line.pgn).length - 1;
  const learnerParity = course.side === 'white' ? 0 : 1;
  return lastIndex % 2 === learnerParity;
};

function basicsEndingProblems(course) {
  return course.lines.flatMap((line) => {
    const where = `${course.id} / ${line.name}`;
    const lastComment = Notation.parseLine(line.pgn).at(-1).comment;

    return [
      ...(learnerMovesLast(course, line) ? [] : [`${where}: ends on the opponent's move`]),
      ...(lastComment.includes(PLAN_MARKER) ? [] : [`${where}: last comment has no "${PLAN_MARKER}"`]),
    ];
  });
}

const withoutCheckMarks = (san) => san.replace(/[+#]$/, '');

const isPieceMove = (san) => /^[KQRBN]/.test(san);

// A learner's own piece move written without its "..." prefix (or with one, as White) shows the wrong colour
// piece. Pawn moves are left out: White's `e5` and Black's ...e5 are spelled the same, and comments name both.
function learnerMoveColourProblems(course) {
  const learnerParity = course.side === 'white' ? 0 : 1;
  const learnerColour = course.side[0];

  return course.lines.flatMap((line) => {
    const moves = Notation.parseLine(line.pgn);
    const sansWhere = (isLearnerMove) =>
      new Set(moves.filter((_, index) => (index % 2 === learnerParity) === isLearnerMove).map(({ san }) => withoutCheckMarks(san)));
    const opponentSans = sansWhere(false);
    const learnerOnlySans = new Set([...sansWhere(true)].filter((san) => !opponentSans.has(san)));
    const texts = [
      ['keyIdea', line.keyIdea],
      ['contrast', line.contrast],
      ...moves.map((move) => [`the comment on ${move.san}`, move.comment]),
    ];

    return texts.flatMap(([field, text]) =>
      Notation.tokenizeProse(text)
        .filter((segment) => segment.type === 'move' && isPieceMove(segment.san))
        .filter((segment) => learnerOnlySans.has(withoutCheckMarks(segment.san)))
        .filter((segment) => segment.color !== learnerColour)
        .map((segment) => `${course.id} / ${line.name}: ${segment.san} in ${field} shows in the opponent's colour`),
    );
  });
}

test("the learner's own piece moves show in the learner's colour", () => {
  loadCourses().forEach((course) => {
    assert.deepEqual(learnerMoveColourProblems(course), []);
  });
});

test('the colour check catches a Black move written without its prefix', () => {
  const missingPrefix = {
    id: 'test-traps',
    side: 'black',
    lines: [{ name: 'Fool', pgn: '1.f3 e5 2.g4 Qh4#', keyIdea: 'Qh4# ends the game.', contrast: 'The fastest mate.' }],
  };

  assert.deepEqual(learnerMoveColourProblems(missingPrefix), ["test-traps / Fool: Qh4# in keyIdea shows in the opponent's colour"]);
});

const trapsCourses = (courses) => courses.filter((course) => course.level === 'traps');

function trapsEndingProblems(course) {
  return course.lines.flatMap((line) => {
    const where = `${course.id} / ${line.name}`;
    const lastComment = Notation.parseLine(line.pgn).at(-1).comment;

    return [
      ...(learnerMovesLast(course, line) ? [] : [`${where}: ends on the opponent's move`]),
      ...(isNonEmptyString(lastComment) ? [] : [`${where}: last move has no comment`]),
    ];
  });
}

test('every course has a level', () => {
  loadCourses().forEach((course) => {
    assert.ok(['basics', 'traps', 'advanced'].includes(course.level), `${course.id}: level ${course.level}`);
  });
});

test('there is at least one Basics course', () => {
  assert.ok(basicsCourses(loadCourses()).length > 0);
});

test('every Basics course names an Advanced course on the same side', () => {
  const courses = loadCourses();
  basicsCourses(courses).forEach((course) => {
    const advancedCourse = courses.find((candidate) => candidate.id === course.advancedCourse);
    assert.ok(advancedCourse, `${course.id}: unknown advancedCourse ${course.advancedCourse}`);
    assert.equal(advancedCourse.level, 'advanced', `${course.id}: ${advancedCourse.id} is not Advanced`);
    assert.equal(advancedCourse.side, course.side, `${course.id}: plays a different side than ${advancedCourse.id}`);
  });
});

test('every Basics line is the start of a line in its Advanced course', () => {
  const courses = loadCourses();
  basicsCourses(courses).forEach((course) => {
    assert.deepEqual(basicsPrefixProblems(course, courses), []);
  });
});

test("every Basics line ends on the learner's move, with the plan from here", () => {
  basicsCourses(loadCourses()).forEach((course) => {
    assert.deepEqual(basicsEndingProblems(course), []);
  });
});

test('the prefix check catches a line that leaves the Advanced course', () => {
  const courses = loadCourses();
  const offBook = {
    id: 'test-basics',
    level: 'basics',
    advancedCourse: 'caro-kann',
    side: 'black',
    lines: [{ name: 'Off book', pgn: '1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6' }],
  };

  assert.deepEqual(basicsPrefixProblems(offBook, courses), ['test-basics / Off book: not the start of any line in caro-kann']);
});

test('the plan check catches a Basics line that ends without the plan', () => {
  const cutShort = {
    id: 'test-basics',
    side: 'black',
    lines: [{ name: 'Cut short', pgn: '1.e4 c6 2.d4 d5 {The point: ...d5 attacks the pawn on e4.}' }],
  };

  assert.deepEqual(basicsEndingProblems(cutShort), ['test-basics / Cut short: last comment has no "The plan from here"']);
});

test('there is at least one Traps course', () => {
  assert.ok(trapsCourses(loadCourses()).length > 0);
});

test("every Traps line ends on the learner's move, with a comment", () => {
  trapsCourses(loadCourses()).forEach((course) => {
    assert.deepEqual(trapsEndingProblems(course), []);
  });
});

test('the Traps ending check catches a line that stops on the trick', () => {
  const stopsOnTheTrick = {
    id: 'test-traps',
    side: 'black',
    lines: [{ name: 'Stops on the trick', pgn: '1.e4 e5 2.Qh5 {White eyes f7.}' }],
  };

  assert.deepEqual(trapsEndingProblems(stopsOnTheTrick), ["test-traps / Stops on the trick: ends on the opponent's move"]);
});
