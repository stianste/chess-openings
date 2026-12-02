# PR 3 – Course map + line notes + Caro-Kann map

**Status:** ◐ (built locally, awaiting push) · **Depends on:** PR 1, PR 2 · **Spine:** [learn-ideas-plan.md](learn-ideas-plan.md)

## Scope
- Course data gains `map`, plus `family`/`keyIdea`/`contrast` on each line. The Caro-Kann is filled in, along with rewritten Caro-Kann `ideas` and `summary`.
- A static mini-board (`Board.mini`).
- The course page shows "In every line" and "How the lines differ" (the map). Courses without a `map` (KID/London until PR 4/5) keep a flat "Lines" card.
- Key idea and contrast in Study; "Remember: …" in the completion overlay. The key idea is hidden during an unfinished Drill.
- Phone layout: board, controls and opening card hidden on the course list and course pages. On session start the board scrolls into view.
- Course checks for families. README course-format update.

## Acceptance
- Both test commands pass.
- The Caro-Kann course page shows the framing question and 5 families. Each family has a mini-board with its arrows in the right colours, next to the main board (Review Focus 1).
- On a ≤900px viewport the map is the first thing below the course header. Tapping Study on the last line shows the board (Review Focus 3).
- KID and London course pages still work, with the flat list.

## Out of scope
- KID/London maps, notes and comments (PR 4/5).
- Removing the flat-list fallback (PR 5).

---

### Task 1: Family checks + Caro-Kann map data

**Files:** Modify `tests/courses.test.js`, `data/courses.js` (Caro-Kann only).

- [x] **Step 1: Branch** `learn/pr-03-course-map`.
- [x] **Step 2: Failing checks.** These apply to every course that has a `map`:
  - `family ids are unique within a course`
  - `every line names an existing family and has keyIdea and contrast` (non-empty strings)
  - `every family has at least one line`
  - `each family position occurs in every one of its lines`. Replay `family.moves` and each line's moves with chess.js. Compare positions by FEN fields 1–3.
  - `family text annotations parse without errors`
  - `the caro-kann course has a map`. This is a temporary guard so the checks actually run; PR 5 replaces it with "every course has a map".
- [x] **Step 3: Run** `node --test 'tests/*.test.js'`. Expected: FAIL (no Caro-Kann map).
- [x] **Step 4: Write the Caro-Kann `map`.** *(Drafted in parallel by a content agent, chess-reviewed, then cherry-picked.)*
  - The question and the 5 families come from the spec table; write the family `name`s with their defining move in prose.
  - Give each family `text` 1–3 sentences and the arrows that show its idea. For example, Advance: `[%cal Gc6c5]` plus `[%csl Yd4]` (the c-pawn is already on c6).
  - Each line gets `family`, `keyIdea` and `contrast`. The contrasts compare the line to its siblings.
  - Rewrite `ideas` to hold only what is true in every line, and refresh the `summary`.
  - Do not reorder `lines`.
- [x] **Step 5: Run both test commands.** Expected: pass. **Commit** `content: Caro-Kann course map and line notes`.

### Task 2: Map UI, notes in sessions, phone layout

**Files:** Modify `js/board.js`, `js/app.js`, `css/style.css`, `README.md`.

**Interfaces:**
- Consumes `drawAnnotations` (PR 2), `Notation.parseAnnotations`, `Notation.parseLine`, `proseHtml`.
- Produces `Board.mini(el, { fen, orientation, arrows, circles })`. It is static: no listeners and no coordinates, and it reuses the `.board-grid`/`.sq`/piece markup with a `.mini-board` modifier.

- [x] **Step 1: `Board.mini`** as above, drawing through `drawAnnotations` with its own id prefix.
- [x] **Step 2: Course page.**
  - "Key ideas" becomes "In every line".
  - When `course.map` exists, add a "How the lines differ" card:
    - the question;
    - per family: a mini-board of the position after `family.moves`, shown from `course.side`, with the family text's annotations, `name`, and `text`;
    - under each family, its lines: name, `keyIdea`, `contrast`, progress, and Study/Practice buttons. Keep the existing `data-act`/`data-i` (the line index) so the handlers are unchanged.
  - Otherwise, keep the current "Lines" card.
- [x] **Step 3: Sessions.**
  - Study at ply 0: the coach shows `contrast` instead of "Step through the line…".
  - The session header shows `keyIdea` under the line name in Study only (spec *Per-line note*): key ideas name upcoming moves in words, which masking cannot catch. In Practice/Drill the header line name is masked on the learner's turn.
  - The overlay adds "Remember: {keyIdea}".
  - Everything is skipped silently when the line has no note (KID/London).
- [x] **Step 4: Phone layout.**
  - Toggle a `learn-overview` class on `<body>` while Learn shows the course list or a course page.
  - Below 900px, `body.learn-overview` hides `.board-col` and `#opening-card`.
  - When a session starts on a narrow viewport, scroll the board into view.
- [x] **Step 5: Browser check:** *(No browser used: scenario walkthroughs in code and a throwaway fake-DOM script. The visual checks are left to the user.)*
  - The desktop course page shows 5 mini-boards with correctly coloured arrowheads while the main board shows arrows (Review Focus 1).
  - At a 390px-wide viewport, tapping Study on the last family's line shows the board at the top (Review Focus 3).
  - Drill hides the key idea until the overlay.
  - KID and London pages render the flat list.
  - Light and dark mode both work.
- [x] **Step 6: README.** Document the course format (`map`, families, notes, the positional family rule).
- [x] **Step 7: Run both test commands. Commit** `feat: course map with mini-boards and line notes`.
- [ ] **Step 8:** Ask the user before pushing and opening the PR.
