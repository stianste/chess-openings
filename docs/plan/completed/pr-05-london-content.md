# PR 5 – London content, map required

**Status:** ☑ · **Depends on:** PR 4 (stacked: the "every course has a map" check needs the King's Indian map) · **Spine:** [learn-ideas-plan.md](learn-ideas-plan.md)

## Scope
- The London course in `data/courses.js`:
  - `map` (question and 4 families from the spec table);
  - notes on all 6 lines;
  - `ideas` and `summary` rewritten;
  - comments rewritten with arrows.
- Make the map required: replace the temporary "caro-kann has a map" check with "every course has a map". Remove the flat "Lines" fallback in `js/app.js`.

## Acceptance
- Both test commands pass.
- The moves are unchanged.
- Every course page shows a map.
- No code path renders a course without a map.

## Out of scope
- New lines or courses.
- Changes to repertoire moves.

---

### Task 1: London map, notes and comments

**Files:** Modify `data/courses.js` (the `london` course only).

- [x] **Step 1: Branch** `learn/pr-05-london`. (If PR 4 is not merged, the only shared file is `data/courses.js`, in a different course, so conflicts are trivial.)
- [x] **Step 2: Add the map.**
  - Question: *You always build the same setup. Black's choice decides your one adjustment.*
  - Families and their `moves`:
    - **Mirror (…d5/…e6, keep the bishop with Bg3).** Characteristic position: `1.d4 d5 2.Bf4 Nf6 3.e3 c5 4.c3 Nc6 5.Nd2 e6 6.Ngf3 Bd6 7.Bg3 O-O 8.Bd3`. All three of its lines pass through this position, which has been verified.
    - **…Bf5:** `1.d4 d5 2.Bf4 Nf6 3.e3 Bf5`
    - **…c5/…Qb6:** `1.d4 d5 2.Bf4 c5 3.e3 Nc6 4.c3 Qb6`
    - **KID setup:** `1.d4 Nf6 2.Bf4 g6`
- [x] **Step 3: Add the line notes and rewrite the comments and arrows.** Teaching focus: *(Drafted in parallel by a content agent and chess-reviewed in one fix round.)*
  - **Main line:** the c3–d4–e3 triangle; against …Bd6, play Bg3 and keep the bishop; the plans are Ne5/f4 or e4.
  - **Ne5 attack:** from the main-line position, choose the attack: Ne5 plus f4 against the king. (…b6 is Black's most common move there, not a slow one; masters also answer it with Qe2 or e4.)
  - **…e6/…c5 with …Nf6:** a different move order reaches the same position. The London doesn't care about move order.
  - **…Bf5:** the bishop has left c8, so nothing guards b7: c4 and Qb3 hit it.
  - **…c5/…Qb6:** b2 is attacked; Qb3 defends it and offers a queen trade.
  - **KID setup:** h3 gives the f4-bishop a retreat against …Nh5; a calmer, slower game.
- [x] **Step 4: Run** both test commands, the moves-unchanged command and `node tools/check_master_games.js`. Expected: pass, `✅ moves unchanged`, all lines ✅.
- [x] **Step 5: Commit** `content: London map, notes and comments`.

### Task 2: Require a map for every course

**Files:** Modify `tests/courses.test.js`, `js/app.js`.

- [x] **Step 1: Replace the temporary guard with `every course has a map`.** Run it against a copy of the course data with the London `map` removed, confirm it FAILs, then restore.
- [x] **Step 2: Remove the flat "Lines" fallback** and any `if (!course.map)` / missing-note branches in `js/app.js`.
- [x] **Step 3: Browser check:** all three course pages, Study/Practice/Drill on one London line, light and dark mode, and a phone-width viewport. *(No browser used: code reading plus a Node check. The visual checks are left to the user.)*
- [x] **Step 4: Run both test commands. Commit** `refactor: course map is required`.
- [x] **Step 5: Wrap-up.** *(The user approved merging the whole stack straight to `main` without PRs.)*
  - Tick PR 5 in the spine index.
  - Once every PR has merged, move the spine and the remaining sub-plans to `docs/plan/completed/`.
  - Check that the README describes the final course format.
  - Ask the user before pushing and opening the PR.

## Kept moves (reviewed, not changed)

Two London moves score worse than the main alternatives in master games. They were kept on purpose, and the comments say so:

- **…c5/…Qb6 line, 7.Qc1** (19 games, White ~45%) instead of 7.Qxf5 (35 games, ~73%). 7.Qxf5 is sharp: after …Qxb2 White gives up the a1-rook. Qc1 is the calmer choice for a learner.
- **Ne5 attack line, 9.Ne5** (299 games, ~44%) instead of 9.Qe2 or 9.e4 (~58–61%). It is kept because it teaches the attacking plan, and the text presents it as one choice, not the only one.
