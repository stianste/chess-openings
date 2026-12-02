# Learn mode: teach ideas, not moves – Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the Learn tab teach a novice *why* each line exists. That means a course map of how the lines differ, a key idea per line, piece icons in all notation, and arrows on the board, for all three courses.

**Architecture:** Pure notation logic lives in a new `js/notation.js`. It has no DOM access, is loaded as the browser global `Notation`, and is `require`-able by Node tests. `js/board.js` gains circles, colour-letter arrows and a static mini-board. `js/app.js` renders with `Notation` and draws per-move annotations. Course content stays hand-written in `data/courses.js`.

**Tech Stack:** Plain HTML/CSS/JS (no build), chess.js 0.10.3 (vendored), Node built-in test runner (`node:test`, dev only), python-chess validator (dev only).

**Spec:** [`docs/superpowers/specs/2026-12-01-learn-ideas-design.md`](../../superpowers/specs/2026-12-01-learn-ideas-design.md). Read it together with this plan. The plan argues from it.

## Global Constraints

- **Simple static site.** Plain files, opened directly or via GitHub Pages. No build step, no bundler, no `package.json`, no runtime dependencies.
- Every new file the app loads goes into `APP_FILES` in `sw.js` and gets a `<script>` tag in `index.html` (before `js/app.js`).
- **Never reorder a course's `lines` array.** Progress is stored by line index.
- Repertoire moves stay unchanged. The one exception is PR 0's Fantasy fix, which the user approved. If a move looks dubious, flag it to the user; don't change it.
- **Real lines only.** Every line's final position must be reached in ≥ 10 master games: `node tools/check_master_games.js` (from PR 0; needs internet). Run it in every PR that touches course moves, and before merging each content PR.
- Works in light and dark mode (CSS tokens) and on phones (single column below 900px).
- 2-space indentation. Functional style, small named functions, early returns (user's global coding style).
- Content follows the spec's *Content guidance*:
  - `keyIdea`: at most ~20 words.
  - `contrast`: 2–3 sentences.
  - Per-move comments: at most 2 short sentences.
  - Explain jargon in place.
- Tests:
  - `node --test 'tests/*.test.js'` (quote the glob; Node 22 does not accept a bare directory).
  - `python3 tools/validate_courses.py` (needs `pip install chess`).
  - Both must pass at the end of every task.

## Shared contract

### Course data (final shape after PR 3; PR 4–5 fill it for all courses)

```js
{
  id, name, side, eco, summary,          // existing
  ideas: [prose],                         // shown as "In every line"
  map: {                                  // added in PR 3
    question: prose,
    families: [{ id: 'push', name: prose /* includes the defining move, e.g. "Push past it – 3.e5" */,
                 moves: 'PGN to the characteristic position, no comments',
                 text: prose /* may contain [%cal]/[%csl], drawn on the mini-board */ }],
  },
  lines: [{ name, pgn, family: 'push', keyIdea: prose, contrast: prose }],
}
```

A family's characteristic position (after `moves`) must occur somewhere in each of its lines. Lines are compared by position key (FEN fields 1–3, like `keyOf` in `app.js`), so transpositions count.

### Prose notation rules (`Notation.tokenizeProse`)

- **Backticks.** `` `X` ``: if `X` is a full move token (rules below), it is a move. Otherwise it becomes plain text `X` (the backticks are dropped).
- **Auto-detected outside backticks.** A token counts only when bounded by non-alphanumerics or the string edge:
  - **Prefixed moves.** A prefix (`\d+\.`, `\d+\.\.\.`, `\.\.\.`, or `…` in place of `...`) followed by a pawn, piece or castling SAN.
  - **Bare piece SAN:** `[KQRBN][a-h]?[1-8]?x?[a-h][1-8](=[QRBN])?[+#]?`.
  - **Bare castling:** `O-O-O` before `O-O`.
  - **Reply rule.** A bare pawn or piece SAN separated by exactly one space from a preceding numbered *white* token (`3.exd5 cxd5`) is Black's reply.
- **Pawn SAN:** `[a-h](x[a-h])?[1-8](=[QRBN])?[+#]?`. A bare pawn token is never auto-detected.
- **Colour:**
  - a prefix containing `...`/`…` means `'b'`;
  - the reply rule means `'b'`;
  - anything else means `'w'`.

### `Notation` API (in `js/notation.js`; added by the PR noted)

| Function | Returns | PR |
|---|---|---|
| `escapeHtml(s: string)` | string (`app.js`'s `esc` becomes this) | 1 |
| `tokenizeProse(text: string)` | `Array<{type:'text', text} \| {type:'move', prefix, san, color:'w'\|'b'}>` (`prefix` is the literal matched text, e.g. `'2...'`, `'...'`, `'4.'`, `''`) | 1 |
| `sanParts(san: string)` | `{ piece: 'K'\|'Q'\|'R'\|'B'\|'N'\|'P', rest }` (castling gives `K` and `'O-O'`) | 1 |
| `moveHtml(san, color, prefix = '')` | `<span class="fig">{prefix, with ... shown as …}<img class="fig-piece" src="assets/pieces/{color}{piece}.svg" alt="{SAN letter or ''}">{rest}</span>` | 1 |
| `plyMoveHtml(ply, san, withNumber)` | `moveHtml` with colour from ply parity (0-based ply, even means white) and prefix `n.`/`n...` when `withNumber` | 1 |
| `proseHtml(text, { mask } = {})` | escaped HTML with move tokens as `moveHtml`. A token matching `mask = {san, color}` (SAN compared without `+`/`#`) renders as `<span class="fig masked">?</span>` | 1 (mask: 2) |
| `parseAnnotations(comment)` | `{ text, arrows: [{from,to,color}], circles: [{square,color}], errors: [string] }`. Colours are `'G'\|'R'\|'Y'\|'B'`. Malformed items and arrows from a square to itself go to `errors` | 2 (zero-length arrows: 6) |
| `parseLine(pgn)` | `[{ san, comment, arrows, circles }]` (moved here from `app.js`) | 2 |
| `withoutMoveArrows(arrows, {from, to})` | arrows minus those drawing exactly that move | 2 |
| `visibleAnnotations({ move, showMoveAnnotations, upcomingMove, hintArrows })` | what the main board draws: the move's arrows (minus the `upcomingMove`) and circles when the toggle is on, with the 💡 hint arrows always on top | 2 (renamed from `answer`: 6) |
| `upcomingLearnerMove({ moves, ply, learnerColor, sessionType, done })` | `{ ply, san, color }` of the learner's next repertoire move in an unfinished Practice/Drill run (`moves[ply]` on their turn, `moves[ply + 1]` while the opponent's reply is pending), else `null`. Used as the text mask and to leave out its arrow | 6 |

Module shape: an IIFE that ends with `if (typeof module === 'object' && module.exports) module.exports = Notation; else root.Notation = Notation;`.

### Annotations

- Syntax: `[%cal Gc6d5,Rf5e4]` and `[%csl Yd4]`, the standard Lichess/ChessBase PGN commands.
- Colour meanings:
  - **G**: plan (`#15781b`)
  - **R**: threat (`#882020`)
  - **B**: support (`#003088`)
  - **Y**: key square (`#e68f00`)
- The letter-to-CSS mapping lives in `board.js` (`ANNOTATION_COLORS`). The board also still accepts plain CSS colours from existing callers.
- localStorage key: `openinglab.arrows` (via the existing `store`), boolean, default `true`.

### Test helpers

- `tests/courses.test.js` loads `data/courses.js` with `vm.runInNewContext(source, { window: {} })` and reads `window.COURSES`.
- It loads chess with `require('../vendor/chess.js').Chess`.

## Review Focus

Each item below is a DOM behaviour, and there is no DOM test harness, so each is pinned by a browser check step in the task that owns the code.

1. **Several boards on one page** (the main board plus mini-boards): each arrowhead keeps its own colour. SVG marker ids must be unique per board. Owned by PR 2 Task 2 (unique ids) and PR 3 Task 2 (check with mini-boards).
2. **Black piece icons on dark-mode cards** must be clearly visible. Owned by PR 1 Task 2.
3. **Tapping Study/Practice far down the map on a phone** brings the board into view. Owned by PR 3 Task 2.
4. **Restarting or leaving a line during the 1.5 s annotated reply delay** must not play the stale reply into the new session. Owned by PR 2 Task 2.
5. **Turning arrows off mid-line** (including during the delay, or with a 💡 hint arrow showing) clears the move annotations at once and never removes the hint arrow. Owned by PR 2 Task 2.

## PR index

Status: ☐ todo · ◐ in progress · ☑ merged (move the sub-plan to `docs/plan/completed/` on merge)

| # | Title | Depends on | Sub-plan | Status |
|---|---|---|---|---|
| 0 | Verify lines against master games (+ spec & plan docs) | – | [pr-00-verify-lines.md](pr-00-verify-lines.md) | ☑ |
| 1 | Piece icons in all notation | 0 (docs only) | [pr-01-figurines.md](pr-01-figurines.md) | ☑ |
| 2 | Board annotations + Caro-Kann comments | 0, 1 | [pr-02-board-annotations.md](pr-02-board-annotations.md) | ☑ |
| 3 | Course map + line notes + Caro-Kann map | 1, 2 | [pr-03-course-map.md](pr-03-course-map.md) | ☑ |
| 4 | King's Indian content | 3 | [pr-04-kings-indian-content.md](pr-04-kings-indian-content.md) | ☑ |
| 5 | London content, map required | 3, 4 | [pr-05-london-content.md](pr-05-london-content.md) | ☑ |
| 6 | Final review fixes: masking during the reply delay, legal family moves, phone overlay, Review comments | 5 | – | ☑ |

PR 5 is stacked on PR 4: its "every course has a map" check needs the King's Indian map.
PR 6 is stacked on PR 5 and fixes the whole-branch review's findings. The whole stack merged
together to `main` on 2026-12-02.
