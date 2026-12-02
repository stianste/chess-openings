# PR 2 – Board annotations + Caro-Kann comments

**Status:** ◐ (built locally, awaiting push) · **Depends on:** PR 0 (the Fantasy line's new moves), PR 1 · **Spine:** [learn-ideas-plan.md](learn-ideas-plan.md)

## Scope
- `[%cal]`/`[%csl]` parsing in `Notation`, with `parseLine` moved there.
- Board circles, colour-letter arrows, and unique SVG marker ids.
- Study/Practice/Drill draw the current move's annotations.
- An "Arrows" on/off toggle (button + `A` key, remembered).
- A longer reply delay after an annotated learner move.
- Answer masking in Practice/Drill: "?" chips, and arrows for the next move left out.
- `tests/courses.test.js` with annotation checks.
- All Caro-Kann per-move comments rewritten for a novice, with arrows.
- README documents the annotation syntax and colours.

## Acceptance
- Both test commands pass. The Caro-Kann SAN sequences are identical before and after (Task 3 Step 4).
- In Study, stepping to 2...d5 in the Classical draws the idea on the board, and the toggle hides/shows it at once.
- In Practice, "Preparing ...d5" shows as "Preparing ?" while the learner must find 2...d5.
- The Review Focus items 4 and 5 (spine) hold in the browser.

## Out of scope
- The course map, mini-boards, line notes and "In every line" (PR 3).
- KID/London comments (PR 4/5). Their existing comments keep working, without arrows.
- Caro-Kann `ideas`/summary rewrite (PR 3).

---

### Task 1: Annotation parsing

**Files:** Modify `js/notation.js`, `tests/notation.test.js`, `js/app.js` (replace the local `parseLine` with `Notation.parseLine`).

**Interfaces:** Produces `parseAnnotations`, `parseLine`, `withoutMoveArrows`, and the `proseHtml` `mask` option (spine table).

- [x] **Step 1: Branch** `learn/pr-02-board-annotations` from `main` (with PR 1 merged).
- [x] **Step 2: Failing tests:**
  - `parseAnnotations extracts arrows and circles`. `'Hits e4. [%cal Rf5e4,Gc7c6] [%csl Yd4]'` gives:
    `{text:'Hits e4.', arrows:[{from:'f5',to:'e4',color:'R'},{from:'c7',to:'c6',color:'G'}], circles:[{square:'d4',color:'Y'}], errors:[]}`
  - `parseAnnotations tidies whitespace`. `'A [%cal Ge2e4] B'` gives the text `'A B'`.
  - `parseAnnotations reports malformed items`. `'[%cal Xe2e4,Ge2e9]'` gives `errors` `['Xe2e4','Ge2e9']`, `arrows` `[]`, `text` `''`.
  - `parseLine attaches annotations to the preceding move`. `'1.e4 {Centre. [%cal Ge2e4]} c6'` gives:
    `[{san:'e4',comment:'Centre.',arrows:[{from:'e2',to:'e4',color:'G'}],circles:[]},{san:'c6',comment:'',arrows:[],circles:[]}]`
  - `withoutMoveArrows drops only the exact move`. Arrows `c7→c5` (G) and `d8→b6` (R), filtered by `{from:'c7',to:'c5'}`, leave only `d8→b6`.
  - `proseHtml masks the upcoming move`. `proseHtml('Preparing ...d5.', {mask:{san:'d5',color:'b'}})` includes `class="fig masked"` and not `bP.svg`. With `mask.color` `'w'`, the move is not masked. Mask `{san:'Bb4+',color:'b'}` masks the token `...Bb4`.
- [x] **Step 3: Run** `node --test 'tests/*.test.js'`. Expected: the new tests FAIL.
- [x] **Step 4: Implement** in `js/notation.js`.
  - Always strip command blocks matching `\[%(cal|csl)\s+([^\]]*)\]`.
  - Validate items strictly (`^[GRYB][a-h][1-8][a-h][1-8]$` / `^[GRYB][a-h][1-8]$`).
  - Collapse the leftover whitespace.
  - Switch `app.js` to `Notation.parseLine`.
    - Also switch `tools/check_master_games.js` to `require('../js/notation.js').parseLine` and delete its local `parseSans` copy, so the tool uses the app's own parser.
- [x] **Step 5: Run** both test commands. Expected: pass. **Commit** `feat: parse PGN arrow and circle annotations`.

### Task 2: Draw annotations, toggle, timing, masking

**Files:** Modify `js/board.js`, `js/app.js`, `index.html`, `css/style.css`.

**Interfaces:**
- Consumes the Task 1 API.
- Produces:
  - `board.circles(list: [{square, color}])`;
  - `board.arrows(list)` accepting `color` as a letter (via `ANNOTATION_COLORS`) or as CSS;
  - a shared SVG drawing helper in `board.js` that PR 3's mini-board reuses: `drawAnnotations(svg, { arrows, circles }, coords, idPrefix)`.

- [x] **Step 1: Board.**
  - Add `ANNOTATION_COLORS` (spine values).
  - Give each `Board` a unique id prefix for marker ids (module counter).
  - Draw circles as ring outlines (radius ~0.45 square, stroke ~0.07, no fill).
  - Pull the drawing into the `drawAnnotations` helper.
  - `set()` keeps the current behaviour (callers clear and redraw annotations).
- [x] **Step 2: Toggle.**
  - Add `<button id="btn-arrows" aria-pressed="true">↗ Arrows</button>` after Flip.
  - It is shown only in Learn mode.
  - The `a` key toggles it.
  - The state is stored under `store` key `arrows` (default `true`).
  - Toggling redraws the current session's annotations at once and leaves a showing hint arrow alone.
- [x] **Step 3: Draw in sessions.**
  - `learn.sync()` draws `moves[s.ply - 1]`'s arrows and circles when the toggle is on.
  - The 💡 hint keeps drawing its own arrow on top.
  - A wrong move clears the annotations during the flash.
- [x] **Step 4: Timing.**
  - Replace the hard-coded `450` with `REPLY_DELAY_MS = 450` and `ANNOTATED_REPLY_DELAY_MS = 1500`.
  - Use the longer delay when the learner's just-played move has arrows or circles and the toggle is on.
  - Keep the `if (this.session !== s) return;` guard.
- [x] **Step 5: Masking.**
  - Store `s.coach` as data (`cls` plus entries `{ply, san, comment, mark}`) instead of prebuilt HTML. Build the HTML in `renderSession`.
  - When it is the learner's turn in an unfinished Practice/Drill:
    - pass `mask = { san: nextMove.san, color: course.side[0] }` to `proseHtml`;
    - draw the annotations through `withoutMoveArrows(arrows, nextMoveFromTo)`, where `nextMoveFromTo` comes from playing the SAN on a copy of `s.chess`.
- [x] **Step 6: Browser check:** *(No browser used: each scenario was walked through in code, `Notation.visibleAnnotations` is unit-tested, and a throwaway fake-DOM script ran the real app code. The visual checks are left to the user.)*
  - Study: annotations follow ◀/▶ and the toggle works.
  - Practice:
    - an annotated correct move holds about 1.5 s before the reply;
    - pressing Restart during that delay leaves the new session at ply 0 with no stray reply (Review Focus 4);
    - toggling off during the delay and while a hint arrow shows clears only the annotations (Review Focus 5);
    - the toggle state survives a reload.
  - Explore: hover arrows still work and the toggle is hidden.
- [x] **Step 7: Run both test commands. Commit** `feat: draw move annotations with on/off toggle and answer masking`.

### Task 3: Caro-Kann comments + annotation checks

**Files:** Create `tests/courses.test.js`. Modify `data/courses.js` (Caro-Kann `lines[].pgn` comments only) and `README.md`.

- [x] **Step 1: Failing check** in `tests/courses.test.js` (loader per spine):
  - `every comment's annotations parse without errors`: for every course, line and move, `parseAnnotations(comment).errors` is `[]`.
  - `no comment shows a raw [% command`: no parsed `comment` contains `'[%'`.
  Seed one deliberately malformed annotation locally, confirm the check FAILs, then remove it.
- [x] **Step 2: Rewrite the Caro-Kann comments** in all 7 lines per the spec's Content guidance. Use the arrow colour meanings from the spine, with 1–3 arrows on the moves that carry an idea. *(Drafted in parallel by a content agent, chess-reviewed, then cherry-picked.)*
  Teaching focus per line:
  - **Classical:**
    - the centre opens after …dxe4;
    - the bishop goes out to f5 before …e6;
    - h4–h5 chases it, answered by …h6 and …Bh7;
    - …Nd7 stops Ne5.
  - **Short System:**
    - the centre is locked;
    - …Bf5, then …e6;
    - …c5 hits the base of the chain (d4);
    - …Ne7 guards f5 against Nxf5 (the b8-knight takes c6 next; naming c6 would tempt …Nec6).
  - **Van der Wiel:** White's flank pawns chase the bishop. Answer with a central …c5 counter-attack, and …h5 fixes the kingside pawns.
  - **Exchange:** calm and balanced (not symmetric: White keeps the c-pawn, Black the e-pawn); the c8-bishop is free; the long-term plan is the minority attack …b5–b4.
  - **Panov:** White takes an isolated d-pawn for activity; Black blockades on d5 and trades pieces.
  - **Two Knights:** no d4; …Bg4xf3, then pawns on light squares.
  - **Fantasy** (the moves as fixed in PR 0, 7.Qe2 c5):
    - f3 props up e4;
    - …e6 and …Bb4 pin the c3-knight, then …dxe4;
    - …c5 hits White's weakened pawn centre;
    - if White ever recaptures fxe4, …e5! strikes while White's king is still in the centre.
    - Put the "if White recaptures fxe4, …e5!" note on 7...c5's comment (shown after the learner's decision), not on 6...dxe4. On 6...dxe4 it stays on screen in Practice while the learner must find 7...c5, and a "!"-marked …e5 tempts the wrong move.

  Replace the Van der Wiel 9.Nxh5 "know that …" comment with White's idea.
- [x] **Step 3: Run both test commands and `node tools/check_master_games.js`.** Expected: pass, all lines ✅.
- [x] **Step 4: Confirm the moves are unchanged:**
  `node -e "const vm=require('vm'),fs=require('fs');const g=s=>{const c={window:{}};vm.runInNewContext(s,c);return JSON.stringify(c.window.COURSES.map(c=>c.lines.map(l=>l.pgn.replace(/\{[^}]*\}/g,'').trim().split(/\s+/))))};console.log(g(require('child_process').execSync('git show main:data/courses.js').toString())===g(fs.readFileSync('data/courses.js','utf8'))?'✅ moves unchanged':'❌ moves changed')"`
  Expected: `✅ moves unchanged`.
- [x] **Step 5: Browser read-through.** Study each Caro-Kann line and check that every comment and arrow matches the position. *(Done board by board with a Node script that prints every commented position and its drawings; no browser.)*
- [x] **Step 6: README.** Document the annotation syntax and the colour meanings. **Commit** `content: novice-friendly Caro-Kann comments with arrows`.
- [ ] **Step 7:** Ask the user before pushing and opening the PR.
