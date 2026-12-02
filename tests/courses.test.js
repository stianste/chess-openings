const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Notation = require('../js/notation.js');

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
