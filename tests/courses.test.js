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
  return sandbox.window.COURSES;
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

function positionKeysAfter(pgn) {
  const chess = new Chess();
  const keys = new Set([positionKey(chess.fen())]);
  Notation.parseLine(pgn).forEach((move) => {
    chess.move(move.san);
    keys.add(positionKey(chess.fen()));
  });
  return keys;
}

function finalPositionKey(pgn) {
  const chess = new Chess();
  Notation.parseLine(pgn).forEach((move) => chess.move(move.san));
  return positionKey(chess.fen());
}

function familyPositionProblems(course) {
  return course.map.families.flatMap((family) => {
    const familyKey = finalPositionKey(family.moves);
    return course.lines
      .filter((line) => line.family === family.id)
      .filter((line) => !positionKeysAfter(line.pgn).has(familyKey))
      .map((line) => `${course.id}: family ${family.id} position missing from line ${line.name}`);
  });
}

const coursesWithoutMap = (courses) => [...courses].filter((course) => !course.map).map((course) => course.id);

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
    assert.deepEqual([...familyPositionProblems(course)], []);
  });
});

test('family text annotations parse without errors', () => {
  loadCourses().forEach((course) => {
    course.map.families.forEach((family) => {
      assert.deepEqual(Notation.parseAnnotations(family.text).errors, [], `${course.id} / ${family.id}`);
    });
  });
});
