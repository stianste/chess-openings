# Traps Courses Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a "Traps" section to the Learn tab with two short courses, *Traps as Black* (4 lines) and *Traps as White* (2 lines). The app plays a cheap trick and the learner plays the answer that punishes it.

**Architecture:** A new course `level`, `"traps"`, that `renderCourses()` in `js/app.js` shows as its own section. Trap lines are exempt from the 10-master-games rule. `tools/check_master_games.js` instead requires a checkmate, or a Lichess cloud-engine evaluation of the final position that is not worse for the learner. A new test checks that every move is spelled exactly as chess.js spells it, because Practice compares moves by exact SAN.

**Tech Stack:** Static HTML/CSS/JS, chess.js 0.10.3, `node --test`, python-chess validator, Lichess masters explorer and cloud eval (dev tool only).

**Spec:** `docs/superpowers/specs/2026-12-02-traps-courses-design.md`. Read it first: the Content section holds every move, family, showcase and engine number this plan refers to.

**Status:** Task 1 done (Traps section, checks, Traps as Black). Task 2 next.

## Global Constraints

- Static site: no build step, no `package.json`, no runtime dependencies. No new files, so `sw.js` and `index.html` stay unchanged.
- `data/courses.js` must stay JSON after `window.COURSES =`.
- Never reorder an existing course's `lines`, and never change an existing course id.
- New course ids `traps-black` and `traps-white`, names `Traps as Black` and `Traps as White`, `"level": "traps"`, no `advancedCourse`.
- Section heading: `Traps – punish the cheap tricks`. Order: Basics, Traps, Advanced.
- Lines use exactly the moves in the spec's Content tables, in the table order.
- Spell every move the way chess.js does, check and mate marks included (`Qb4+`, `Qh4#`). Practice compares the learner's move to the line by exact SAN (`js/app.js`, `m.san === expected.san`), so a missing `#` would reject a correct move.
- A blunder only ever appears in a comment, with a red arrow, never as a move in a line.
- Showcases are the ones the spec lists, and each is already verified. Do not add other mates or evaluations without checking them first: mates with chess.js `in_checkmate()`, evaluations with the Lichess cloud eval. Do **not** call 2.Qh5 Nf6 a blunder (the engine rates it −0.1).
- Content: short novice language, arrows on key moves (colours: README), bare pawn moves in backticks. Every line has `family`, `keyIdea` and `contrast`. Each family's `moves` position is reached in every line of that family. Each comment must still read well when Practice replaces the learner's next move with "?".
- Checks before every push: `node --test 'tests/*.test.js'`, `uv run --no-project --with chess python3 tools/validate_courses.py`, `node tools/check_master_games.js`. The last one needs the hosts `explorer.lichess.ovh` and `lichess.org`. In a sandbox, list both as allowed domains.
- Push to `main` after each task once the checks pass. Never verify in a browser.

## Review Focus

1. **A move written without its check or mate mark** (`Qh4` instead of `Qh4#`). Practice would reject the learner's correct mating move. Covered by the spelling test and its negative test (Task 1).
2. **The learner's Caro-Kann reflex.** In *Traps as Black*, 1...c6 counts as a mistake, because this course answers 1.e4 with 1...e5. The summary's first sentence must say so. No test: read the summary.
3. **A Traps line that stops on the trick instead of the answer.** Covered by the Traps ending test and its negative test (Task 1).
4. **The cloud eval has no entry (404) or rate-limits (429).** The tool must report ⚠️ for 404 and wait and retry for 429, never crash. No test (network). Read the code.
5. **Explore's "📘 In your course" hint now also names trap lines** (e.g. after 1.e4 e5). Accepted as is. Listed for the user to look at on the hosted site.

---

### Task 1: Traps section, checks, and Traps as Black

**Files:**
- Modify: `tests/courses.test.js`
- Modify: `data/courses.js` (add `traps-black` right after `london-basics`)
- Modify: `js/app.js` (`COURSE_SECTIONS`)
- Modify: `tools/check_master_games.js`
- Modify: `README.md`, `CLAUDE.md`

**Interfaces:**
- Produces: course field value `level: "traps"`. Test helpers `trapsCourses(courses)`, `trapsEndingProblems(course) -> string[]` (reuses the existing `learnerMovesLast`), and `sanSpellingProblems(course) -> string[]`. Tool function `checkTrapLine(course, line) -> boolean`.

- [x] **Step 1: Write the failing tests** in `tests/courses.test.js`:
  - Change `every course has a level` to accept `['basics', 'traps', 'advanced']`.
  - `every line move is spelled the way chess.js writes it`: `sanSpellingProblems(course)` is `[]` for every course. It replays each line with chess.js and reports `${course.id} / ${line.name}: ${written} should be written ${move.san}` for each move whose spelling differs.
  - `the spelling check catches a missing mate mark`: for `{ id: 'test-traps', side: 'black', lines: [{ name: 'Fool', pgn: '1.f3 e5 2.g4 Qh4' }] }`, assert `['test-traps / Fool: Qh4 should be written Qh4#']`.
  - `there is at least one Traps course`: fails until the data lands.
  - `every Traps line ends on the learner's move, with a comment`: `trapsEndingProblems(course)` is `[]` for every Traps course. Messages: `${where}: ends on the opponent's move` and `${where}: last move has no comment`.
  - `the Traps ending check catches a line that stops on the trick`: for `{ id: 'test-traps', side: 'black', lines: [{ name: 'Stops on the trick', pgn: '1.e4 e5 2.Qh5 {White eyes f7.}' }] }`, assert `["test-traps / Stops on the trick: ends on the opponent's move"]`.
- [x] **Step 2:** Run `node --test 'tests/*.test.js'`. Expected: only `there is at least one Traps course` fails. Today's data already matches chess.js spelling (checked: 0 mismatches).
- [x] **Step 3:** Add the `traps-black` course: `side: "black"`, `eco: "A00, C20–C23"`, the spec's map question, and three families:

  | id | name | moves |
  |---|---|---|
  | `queen-h5` | Queen to h5 – 2.Qh5 | `1.e4 e5 2.Qh5` |
  | `queen-f3` | Queen to f3 – 3.Qf3 | `1.e4 e5 2.Bc4 Nc6 3.Qf3` |
  | `fools-mate` | Fool's mate – 1.f3 and 2.g4 | `1.f3 e5 2.g4` |

  Four lines, in this order: `Queen to h5 – 2.Qh5` (queen-h5), `The queen keeps going – 5.Qb3` (queen-h5), `Queen to f3 – 3.Qf3` (queen-f3), `Fool's mate – 1.f3 and 2.g4` (fools-mate). Use the spec's moves and put each spec showcase in the comment at the point it names. The summary opens by saying that this course answers 1.e4 with 1...e5, because that is where these tricks live. "In every line" carries the spec's one-line lesson: block with ...g6 against Qh5 and with ...Nf6 against Qf3, then develop and chase the queen.
- [x] **Step 4:** In `js/app.js`, add `{ level: 'traps', heading: 'Traps – punish the cheap tricks' }` to `COURSE_SECTIONS`, between basics and advanced.
- [x] **Step 5:** In `tools/check_master_games.js`, call `checkTrapLine` for courses with `level === 'traps'` and `checkLine` for the rest. `checkTrapLine` replays the line with chess.js:
  - Checkmate on the board → `✅ checkmate  <label>`.
  - Otherwise GET `https://lichess.org/api/cloud-eval?fen=<encodeURIComponent(fen)>` through the same `curl` pattern as `fetchExplorer`. `pvs[0].cp` is in centipawns from White's side, and `pvs[0].mate` is positive when White mates. Flip both for a Black learner, and count a mate as ±100 pawns.
  - Learner eval ≥ `MIN_TRAP_EVAL_FOR_LEARNER = -0.3` → `✅ engine +0.23 for you  <label>`. Below it → `⚠️ engine −0.80 for you  <label>`.
  - HTTP 404 → `⚠️ no cloud eval  <label>`. HTTP 429 → wait `RATE_LIMIT_WAIT_MS` and retry, as the explorer does.
  - The closing summary names both rules (10 master games, or for Traps: mate or engine ≥ −0.3 for you).
- [x] **Step 6:** Update `README.md`:
  - The Learn bullet names the three sections.
  - "Course format": `level` is `basics`, `traps` or `advanced`. Traps lines play the trick for the opponent and the answer for you, end on your move with a comment, show blunders only in comments, and are exempt from the master-games rule.
  - A move must be spelled as chess.js writes it, `+` and `#` included.
  - "Validating and tests" describes the Traps engine check.

  In `CLAUDE.md`, extend the "Real lines only" rule: Traps courses (`level: "traps"`) are exempt. Instead, each line must end in checkmate or in a position the Lichess cloud engine rates ≥ −0.3 for the learner (checked by `tools/check_master_games.js`). Every mate shown in a comment is verified with chess.js.
- [x] **Step 7:** Run all three checks. Expected:
  - Tests pass, and the validator prints no `!!`.
  - The master-games tool exits 0 and prints for *Traps as Black*: Queen to h5 ≈ +0.23 for you, 5.Qb3 ≈ +3.39, Queen to f3 ≈ 0.00, and Fool's mate as checkmate. The other courses are unchanged.
- [x] **Step 8:** Commit `feat: Traps section, starting with Traps as Black` and push.

### Task 2: Traps as White, then file the plan

**Files:**
- Modify: `data/courses.js` (add `traps-white` right after `traps-black`)
- Move: this plan to `docs/plan/completed/`

**Interfaces:**
- Consumes: `level: "traps"` and the checks from Task 1.

- [ ] **Step 1:** Add the `traps-white` course: `side: "white"`, `eco: "A40"`, the spec's map question, and two families:

  | id | name | moves |
  |---|---|---|
  | `pin` | Pin the knight – 6...Bb4 | `1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7 4.Bf4 Qb4+ 5.Bd2 Qxb2 6.Nc3 Bb4` |
  | `jump` | Jump at c2 – 6...Nb4 | `1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7 4.Bf4 Qb4+ 5.Bd2 Qxb2 6.Nc3 Nb4` |

  Two lines, in this order: `Englund Gambit – 6...Bb4` (pin, ends 7.Rb1) and `Englund Gambit – 6...Nb4` (jump, ends 7.Nd4). The summary says 4.Bf4 is the London's own move. Showcases: 6.Bc3?? Bb4! 7.Qd2 Bxc3 8.Qxc3 Qc1#, and 7.e4?? Nxc2+ forking king and rook.
- [ ] **Step 2:** Run all three checks. Expected: pass. The tool shows *Traps as White* at ≈ +2.18 (6...Bb4) and ≈ +2.71 (6...Nb4) for you.
- [ ] **Step 3:** Set this plan's status to done, tick the boxes, `git mv` it to `docs/plan/completed/`, and commit `feat: Traps as White course` together with the move. Push. Tell the user what to look at on the hosted site:
  - the course list with three sections, on a phone too
  - Practice in each trap line, including the mating move `Qh4#`
  - the red-arrow showcases in Study
  - the 📘 hint in Explore after 1.e4 e5
