# Basics Courses Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Add three short Basics courses (10 lines, about move 5–8 deep) ahead of today's courses, which become the Advanced section, and stop Learn mode from calling course lines "past the named openings".

**Architecture:** Each course in `data/courses.js` gets a `level` (`"basics"` or `"advanced"`). A Basics course also gets `advancedCourse` (the Advanced course id). `renderCourses()` in `js/app.js` groups the cards into two sections. Node tests in `tests/courses.test.js` check that every Basics line is the start of a line in its Advanced course.

**Tech Stack:** Static HTML/CSS/JS, chess.js 0.10.3, `node --test`, python-chess validator.

**Spec:** `docs/superpowers/specs/2026-12-02-basics-courses-design.md`

**Status:** done (2026-12-02). All four tasks shipped to `main`. A final review found no blocking
issues. Fixed after the review: the Basics ending test now checks for "The plan from here", one
overstated Caro-Kann Basics idea was reworded, and a course without `level` falls back to Advanced.

**Possible follow-up (not done):** on a phone, the Practice result overlay covers the board and
offers "Next line", while the line's "plan from here" sits in the coach box below. Basics courses
could repeat that last comment in the overlay.

## Global Constraints

- Static site: no build step, no `package.json`, no runtime dependencies.
- `data/courses.js` must stay JSON after `window.COURSES =`.
- Never reorder an existing course's `lines`, and never change an existing course id (`caro-kann`, `kings-indian`, `london`).
- New course ids: `caro-kann-basics`, `kings-indian-basics`, `london-basics`.
- Basics course names: `Caro-Kann Basics`, `King's Indian Basics`, `London Basics`.
- Section headings: `Basics – start here` and `Advanced – go deeper once the basics are learned`.
- Basics lines use exactly the moves in the spec's Content table.
- Content: short, novice language, arrows on key moves, bare pawn moves in backticks, every line has `family`, `keyIdea`, `contrast`. Basics families are a subset of the Advanced course's family ids, and each family's `moves` must be reached in every Basics line of that family (the existing family-position test).
- Checks before every push: `node --test 'tests/*.test.js'`, `uv run --no-project --with chess python3 tools/validate_courses.py`, and `node tools/check_master_games.js` when course moves change.
- Push to `main` after each task once checks pass. Never verify in a browser.

## Review Focus

1. **A Basics line without "the plan from here".** If the last move has no comment, the learner finishes the line with nothing to go on. Every Basics line must end on the learner's move, with a comment (test in Task 2).
2. **A Basics line that drifts from the Advanced course** (a typo, or a different move order). The prefix test must reject it, and a negative test proves the check works (Task 2).
3. **A family whose `moves` go deeper than a short Basics line** (e.g. the London `mirror` family runs to 8.Bd3, but the Basics line stops at 7.Bg3). The existing family-position test catches it. Basics families get their own `moves`, trimmed to fit.
4. **Answer leaks in Practice.** Comments may explain the opponent's idea but must not depend on naming the learner's next move. Runtime masking hides it, but the sentence must still read well with "?" in place of the move. Read each comment with that in mind.
5. **The course list on a phone.** Two section headings plus six cards in one column. No test; listed for the user to check on the hosted site.

---

### Task 1: Learn mode shows "Course line" instead of "Past the named openings"

**Files:**
- Modify: `js/app.js` (`renderOpeningCard`, the `else` branch where `!d.inBook`)

- [x] **Step 1:** In the branch that sets `Past the named openings since …`, when `mode === 'learn'` set `status.textContent = 'Course line'` and `status.className = 'status book'` instead. Explore keeps today's text. The family and variation stay those of the last named position.
- [x] **Step 2:** Run `node --test 'tests/*.test.js'`. Expected: all pass.
- [x] **Step 3:** Commit `fix: say "Course line" in Learn mode instead of "past the named openings"` and push.

No unit test: it is a label inside the DOM-bound IIFE.

### Task 2: Course levels, Basics checks, two-section course list, Caro-Kann Basics

**Files:**
- Modify: `data/courses.js` (add `"level": "advanced"` to the three existing courses; add the `caro-kann-basics` course before them)
- Modify: `tests/courses.test.js`
- Modify: `js/app.js` (`renderCourses`)
- Modify: `css/style.css` (section heading)
- Modify: `README.md` (Learn feature text; course fields in "Adding / editing courses")

**Interfaces:**
- Produces: course fields `level: "basics" | "advanced"` and `advancedCourse: string` (Basics only). Test helper `basicsPrefixProblems(course, courses) -> string[]`, with messages formatted `${course.id} / ${line.name}: not the start of any line in ${course.advancedCourse}`.

- [x] **Step 1: Write the failing tests** in `tests/courses.test.js`:
  - `every course has a level`: each `course.level` is `'basics'` or `'advanced'`.
  - `every Basics course names an Advanced course on the same side`: `advancedCourse` matches a course with `level === 'advanced'` and the same `side`.
  - `there is at least one Basics course`: fails until the data lands.
  - `every Basics line is the start of a line in its Advanced course`: `basicsPrefixProblems` returns `[]` for every Basics course. Compare SAN lists from `Notation.parseLine`.
  - `every Basics line ends on the learner's move, with a comment`: last move index parity matches `side` (white → even index, black → odd), and its `comment` is a non-empty string.
  - `the prefix check catches a line that leaves the Advanced course`: build a Basics course whose line is `1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nf6` (not in `caro-kann`) and assert the exact message.
- [x] **Step 2:** Run `node --test 'tests/*.test.js'`. Expected: the level tests fail (no `level` yet).
- [x] **Step 3:** Add `"level": "advanced"` to the three existing courses. Add the `caro-kann-basics` course (`level: "basics"`, `advancedCourse: "caro-kann"`, side black, eco `B10–B19`). Its four lines are the spec's Caro-Kann rows, with families `defend`, `push`, `trade`, `no-d4`. Write summary, ideas, map (question plus four families) and per-line `keyIdea`/`contrast`, shortened from the Advanced course. Each line's last comment is "the plan from here".
- [x] **Step 4:** In `renderCourses()`, render a section per level in the order basics, advanced: an `h2.course-section` heading, then that level's cards (card markup unchanged), and the existing footnote once at the end. Add `.course-section` to `css/style.css`, styled like the existing card-head headings, with no card frame.
- [x] **Step 5:** Update `README.md`: the Learn bullet names the Basics and Advanced sections, and "Adding / editing courses" documents `level`, `advancedCourse` and the prefix rule.
- [x] **Step 6:** Run all three checks. Expected: tests pass, the validator prints no `!!`, and the master-games check passes for every line.
- [x] **Step 7:** Commit `feat: Basics courses section, starting with Caro-Kann Basics` and push.

### Task 3: King's Indian Basics

**Files:**
- Modify: `data/courses.js` (add `kings-indian-basics` after `caro-kann-basics`)

- [x] **Step 1:** Add the course (`level: "basics"`, `advancedCourse: "kings-indian"`, side black, eco from the Advanced course) with the spec's three lines (Classical to 6...e5, Four Pawns to 6...c5, Fianchetto to 7...e5) and families `classical`, `four-pawns`, `fianchetto`. The map question is about when to strike with ...e5 and when with ...c5.
- [x] **Step 2:** Run all three checks. Expected: pass.
- [x] **Step 3:** Commit `feat: King's Indian Basics course` and push.

### Task 4: London Basics, then file the plan

**Files:**
- Modify: `data/courses.js` (add `london-basics` after `kings-indian-basics`)
- Move: this plan to `docs/plan/completed/`

- [x] **Step 1:** Add the course (`level: "basics"`, `advancedCourse: "london"`, side white) with the spec's three lines (vs ...d5 to 7.Bg3, vs ...c5 and ...Qb6 to 5.Qb3, vs King's Indian setup to 6.h3) and families `mirror`, `queen-b6`, `kings-indian`. Trim the `mirror` family's `moves` so they end at or before 7.Bg3.
- [x] **Step 2:** Run all three checks. Expected: pass.
- [x] **Step 3:** Set this plan's status to done, tick the boxes, `git mv` it to `docs/plan/completed/`, and commit `feat: London Basics course` together with the move. Push.
