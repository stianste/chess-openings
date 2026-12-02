# PR 1 – Piece icons in all notation

**Status:** ◐ (built locally, awaiting push) · **Depends on:** – · **Spine:** [learn-ideas-plan.md](learn-ideas-plan.md) (read its Shared contract first)

## Scope
- New `js/notation.js` with prose tokenising and figurine HTML, unit-tested.
- Every move the app shows uses icons:
  - Learn: session move list, coach labels, wrong-move message, course line previews;
  - Explore: move list, continuations.
- Prose (summaries, ideas, comments, line names, overlay, repertoire hint) uses `proseHtml`.
- Backticks added where existing prose means a bare pawn move. The markup is documented in the `data/courses.js` header and the README.

## Acceptance
- `node --test 'tests/*.test.js'` and `python3 tools/validate_courses.py` pass.
- In the browser, "1...c6 prepares 2...d5" shows black pawn icons, and "Stops Ne5" shows a white knight.
- "the d4 hole" stays plain text.
- Icons are legible on light and dark cards.

## Out of scope
- Arrows/annotations and answer masking (PR 2).
- The course map and line notes (PR 3).
- Rewriting content (PR 2–5). Only backticks are added here.
- Lichess explorer rows and search results keep plain SAN.

---

### Task 1: Notation module

**Files:** Create `js/notation.js`, `tests/notation.test.js`.

**Interfaces:** Produces `Notation.escapeHtml`, `tokenizeProse`, `sanParts`, `moveHtml`, `plyMoveHtml`, `proseHtml` as specified in the spine (no `mask` yet).

- [x] **Step 1: Branch** from `main` after PR 0 is merged (it carries the spec and plan): `git switch -c learn/pr-01-figurines`
- [x] **Step 2: Write the failing tests** in `tests/notation.test.js` (`node:test`, `node:assert/strict`, `require('../js/notation.js')`):
  - `tokenizeProse detects black moves by ... prefix`. Input `'Black supports ...d5 with ...c6'` gives exactly:
    `[{type:'text',text:'Black supports '},{type:'move',prefix:'...',san:'d5',color:'b'},{type:'text',text:' with '},{type:'move',prefix:'...',san:'c6',color:'b'}]`
  - `tokenizeProse detects bare piece moves as white`. `'Stops Ne5.'` gives a move `{prefix:'',san:'Ne5',color:'w'}`.
  - `tokenizeProse detects disambiguation, captures, castling and checks`. `'Nbd2, Bxf3, O-O-O, O-O, Qxf7#'` gives the move SANs `['Nbd2','Bxf3','O-O-O','O-O','Qxf7#']`.
  - `tokenizeProse uses move numbers`. `'1...c6 prepares 2...d5 and 4.c4'` gives prefixes `['1...','2...','4.']` and colours `['b','b','w']`.
  - `tokenizeProse accepts the ellipsis character`. `'…Nd7'` gives `{prefix:'…',san:'Nd7',color:'b'}`.
  - `tokenizeProse reads a reply after a numbered white move`. `'3.exd5 cxd5 then'` gives moves `exd5` (w) and `cxd5` (b, prefix `''`).
  - `tokenizeProse leaves bare squares alone`. Each of `'the d4 hole'`, `'B10–B19'`, `'the g7-bishop'`, `'c3-d4-e3'` gives a single text segment equal to the input.
  - `tokenizeProse splits a pawn route`. `'...b5-b4'` gives the move `...b5`, then the text `'-b4'`.
  - `tokenizeProse honours backticks`. `` 'play `c4` and `...c6`' `` gives moves `c4` (w) and `c6` (b, prefix `'...'`). `` '`not a move`' `` gives the text `'not a move'`.
  - `sanParts splits piece and rest`:
    - `Nf3` gives `{piece:'N',rest:'f3'}`;
    - `exd5` gives `{piece:'P',rest:'exd5'}`;
    - `O-O-O` gives `{piece:'K',rest:'O-O-O'}`;
    - `e8=Q` gives `{piece:'P',rest:'e8=Q'}`.
  - `moveHtml renders icon with SAN letter as alt`. `moveHtml('Nf3','w')` includes `src="assets/pieces/wN.svg"` and `alt="N"`, and ends with `f3</span>`. `moveHtml('d5','b','2...')` starts with `<span class="fig">2…<img` and includes `bP.svg` and `alt=""`.
  - `proseHtml escapes text`. `proseHtml('a < b')` gives `'a &lt; b'`.
- [x] **Step 3: Run** `node --test 'tests/*.test.js'`. Expected: FAIL (`Cannot find module '../js/notation.js'`).
- [x] **Step 4: Implement `js/notation.js`** following the spine's rules and module shape. Build one combined regex with named groups (backtick span | prefixed move | castling | piece SAN | pawn SAN). For a pawn SAN match, accept it only under the reply rule or inside backticks; otherwise emit it as text. Merge adjacent text segments.
- [x] **Step 5: Run** `node --test 'tests/*.test.js'`. Expected: all pass.
- [x] **Step 6: Commit** `feat: notation module for figurine rendering`.

### Task 2: Render figurines across the app

**Files:** Modify `js/app.js`, `index.html`, `sw.js`, `css/style.css`, `data/courses.js`, `README.md`.

**Interfaces:** Consumes the Task 1 API.

- [x] **Step 1: Load the module.** Add `<script src="js/notation.js"></script>` after `data/courses.js` in `index.html`, and add `'js/notation.js'` to `APP_FILES` in `sw.js`.
- [x] **Step 2: Swap rendering in `js/app.js`.**
  - Set `const esc = Notation.escapeHtml`.
  - Use `plyMoveHtml(i, san, false)` in the Explore and Learn move lists.
  - Use `plyMoveHtml(ply, san, true)` for continuation labels and coach "who" labels (replacing `esc(moveLabel(...))`).
  - Course line previews: `plyMoveHtml(k, san, k % 2 === 0)`.
  - Use `proseHtml` for course summaries, ideas, comments, line names (course page, session header, overlay, "Next:" button, repertoire hint) and the default "Correct." text.
  - The wrong-move message uses `plyMoveHtml(s.ply, m.san, false)`.
  - Keep `moveLabel` for plain-text (`textContent`) uses.
- [x] **Step 3: Style.**
  - `.fig`: `white-space: nowrap`.
  - `.fig-piece`: about `1.2em` high, baseline-aligned.
  - Dark mode: give icons enough contrast that black pieces read clearly on `--card` (e.g. a light drop-shadow outline). Keep it a token-based rule inside the existing dark-mode block.
- [x] **Step 4: Mark bare pawn moves in existing prose** with backticks in `data/courses.js`. Examples: the London ideas "Setup: d4, …, e3, …, c3" and "BEFORE playing e3"; the KID idea "(c5, b4)". Leave squares (holes, outposts, "the d4 hole") unmarked. Update the file's header comment with the backtick rule, then run `python3 tools/validate_courses.py`. Expected: no `!!` lines, exit 0.
- [x] **Step 5: Browser check** (open `index.html`, both colour schemes; use the OS setting or devtools `prefers-color-scheme`): *(No browser used: a Node tokenizer run over all course text plus reading every render site. The visual checks are left to the user.)*
  - Learn, Caro-Kann: the summary shows black pawn icons for `...d5`/`...c6`.
  - Study: the move list and coach show icons.
  - Practice: a wrong move shows an icon.
  - Explore: the move list and continuations show icons.
  - The black icons are clearly visible on dark cards.
- [x] **Step 6: README.** Add a short "Notation in course text" section (auto-detection rules, backticks) and the test command `node --test 'tests/*.test.js'`.
- [x] **Step 7: Run both test commands.** Expected: pass. **Commit** `feat: show piece icons in all notation`.
- [ ] **Step 8:** Ask the user before pushing and opening the PR.
