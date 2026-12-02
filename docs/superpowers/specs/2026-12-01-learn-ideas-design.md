# Learn mode: teach ideas, not moves

## Intent

The learner is a novice. They want to *understand and remember the ideas* of each opening line,
not memorise move sequences. Today the Learn tab falls short in two ways:

- **Nothing explains how the lines in a course relate.** A course is a flat list of lines plus a
  generic "Key ideas" list. Studying "Classical Variation" says nothing about why it exists next to
  the Advance or the Exchange, or what makes it different.
- **The notation is hard to picture.** Text like "Black supports ...d5 with ...c6" is abstract for a
  new player. Which piece? Supports how? Comments are text only; the board shows nothing.

Success: a novice can open a course, see in one screen *the question that splits the lines* and
*what each answer means*, and while studying a line, see the idea of each key move drawn on the
board with piece icons in the text.

## Goals

1. **Course map** for every course: one framing question, the *families* of answers, a short
   explanation and a mini-board per family, and the lines that belong to each family.
2. **Per-line note**: a one-sentence *key idea* plus a 2–3 sentence *contrast* (how this line
   differs from its siblings).
3. **Piece icons (figurines)** on every move the Learn tab shows, both in move lists and inside
   prose. Pawn moves get a pawn icon too (the user asked for this explicitly, even though printed
   figurine notation leaves pawns bare).
4. **Board arrows and circles** attached to individual moves, shown while studying and practising.
5. **New content for all three courses** (Caro-Kann, King's Indian, London; 21 lines): the map, the
   notes, rewritten per-move comments in novice language, and arrows on the key moves.

## Non-goals

- No new courses or lines, and no changes to repertoire moves. If the content review finds a
  dubious move, flag it to the user instead of changing it silently.
  - One approved exception (2026-12-01): a check against the Lichess masters database found
    that the Caro-Kann Fantasy line's 7.fxe4 has 0 master games (masters play 7.Qe2). The line
    is fixed to 7.Qe2 c5, and a dev-only tool now checks that every line is real master
    practice.
- No glossary or tooltip system. Jargon is explained in plain words where it is used
  ("an isolated pawn – a pawn with no friendly pawns on the files next to it").
- No quizzes or "guess the plan" exercises in this round (a natural follow-up).
- No hover-to-highlight of squares named in the text.
- No build step and no new libraries.

## Anti-goals

- **Walls of text.** If a novice has to read paragraphs before seeing a board, this has failed.
  Keep it short (see Content guidance).
- **Leaking answers in Practice/Drill.** While it is the learner's turn, and while the
  opponent's reply to their move is pending, nothing on screen (comment text, line name or
  arrows) may name or draw their next repertoire move. Explaining the opponent's threat or
  idea is fine, and is good teaching ("the bishop on g5 makes …e5 awkward" makes the learner
  work out the answer). Naming the answer is not. The line's key
  idea must not be shown during a Drill run (the line is hidden there on purpose).
  Enforced at runtime, not by writing rules (see Board annotations, "Answer masking"). A scan
  of today's content found 9 such leaks across all three courses. Most were the learner's own
  previous comment ("Preparing …d5"), which the coach box keeps on screen.
- **Wrong chess.** Content sticks to well-established mainstream ideas for each line.
- **Breaking saved progress.** Progress in `localStorage` is keyed by course id + line *index*.
  The order of each course's `lines` array must not change.

## Constraints

- **It stays a simple static site**: plain HTML/CSS/JS files opened directly or served by GitHub
  Pages from `main`. No build step, no bundler, no runtime dependencies. Node (for unit tests)
  and python-chess (for the course validator) are dev-only tools and never needed to run the app.
- Offline service worker: any new file the app loads goes into `APP_FILES` in `sw.js`.
- Must work in light and dark mode (CSS tokens in `css/style.css`) and on phones (single column
  below 900px, board above the panel). The app installs to the home screen, so phones are
  likely the main device.
- `tools/validate_courses.py` (python-chess) keeps its job (legal moves, one repertoire move per
  position) and must keep passing. The new course checks go in a Node test
  (`tests/courses.test.js`), so they use the app's own parsers instead of a Python copy that
  could drift.

## Approaches considered

1. **Hand-authored course map with inline mini-boards** *(chosen)*. Families are written by hand
   in the course data; each gets a small static board of its characteristic position with arrows.
   Hand-authoring lets families group lines by *idea* rather than by where the moves happen to
   split. Mini-boards inline let the learner compare structures side by side, which is the
   whole point of "key differences".
2. **Auto-generated move tree with notes at branch points.** Rejected: tree diagrams are hard
   for novices to read, the grouping that teaches best (e.g. Exchange + Panov as "trade the
   centre") does not always match the move tree, and the London reaches the same position by
   different move orders.
3. **Use the main board to show the selected family.** Rejected: on phones the main board is off
   screen while reading the map, and only one family is visible at a time, so there is no
   side-by-side comparison.

The user delegated the "how to teach it" choices; all choices below are Claude's calls.

## Design

### Course page

Two cards replace today's "Key ideas" and "Lines" cards:

- **"In every line"**: the course-wide ideas (today's `ideas`, rewritten). What stays true
  whatever the opponent does.
- **"How the lines differ"**: the map. It opens with the course's framing question, then one
  block per family:
  - family name with its defining move(s) (e.g. *"Push past it – 3.e5"*),
  - a mini-board of the family's characteristic position, with arrows,
  - 1–3 sentences on what that choice means,
  - its lines, each with the key idea under the name, progress, and the existing
    Study / Practice buttons.

The pairing teaches "what's constant" against "what changes". The summary at the top and
the "Drill all lines" button stay.

**On phones** (below 900px), the course list and course pages hide the main board, its
controls and the opening card. There they only show an idle start position, and they would
push the map about two screens down. They come back as soon as a Study/Practice/Drill session
starts. On wide screens the board stays put. *(Claude's call)*

Rough shape:

```
← All courses
┌ Caro-Kann Defense · You play black ─────────────────────┐
│ summary…                              [▶ Drill all lines]│
└──────────────────────────────────────────────────────────┘
┌ IN EVERY LINE ───────────────────────────────────────────┐
│ • ♟c6 prepares ♟d5 without locking in your ♝ …           │
└──────────────────────────────────────────────────────────┘
┌ HOW THE LINES DIFFER ────────────────────────────────────┐
│ Black attacks White's ♙e4 with ♟d5. What does White do?  │
│                                                          │
│ ┌──────┐ Defend it – 3.♘c3                                │
│ │ mini │ Black takes on e4 and the centre opens…          │
│ │ board│  ✓ Classical Variation (4…♝f5)  [Study][Practice]│
│ └──────┘    Key idea: bishop out first, then …♟e6         │
│ ┌──────┐ Push past it – 3.♙e5                             │
│ │ mini │ …                                                │
└──────────────────────────────────────────────────────────┘
```

### Per-line note

- `keyIdea` (one sentence) shows under the line on the map; in Study as a persistent line
  under the line name; and in the Practice completion overlay as "Remember: …".
  It is hidden during a Drill run until the run is finished.
- `contrast` (2–3 sentences) shows on the map under the key idea and in Study at ply 0, in
  place of today's generic "Step through the line…" text. It says where the line leaves its
  siblings and what that changes (pawn structure, plan, piece placement).

### Figurines

- **Move lists** (Learn session and the Explore move list / continuations, since the renderer is
  shared): the piece letter is replaced by its icon (`♘f3`, not `♘Nf3`). Pawn moves get a pawn
  icon. Castling gets a king icon. Move numbers and `…` stay. Icon colour = the side that moved.
- **Prose** (comments, key ideas, contrasts, family text, course ideas and summary):
  move-like tokens are rendered the same way.
  - Auto-detected, because they can only be moves: piece moves (`Nf3`, `Bxf3`, `Nbd2`), castling,
    and anything with a `...` prefix or a move number (`...d5`, `2...d5`, `4.c4`).
  - Colour: `...` or `N...` means Black; otherwise White (the usual book convention).
  - Bare pawn tokens like `e4` are ambiguous in prose (a move, the pawn on e4, or an empty square
    as in "the d4 hole"), so they are **not** auto-detected. Authors mark them with backticks:
    `` `c4` `` gives a white pawn icon, `` `...c6` `` a black one. Unmarked bare squares stay plain
    text.
- Icons reuse `assets/pieces/*.svg` (already cached offline), sized to the text line.
- Each icon's `alt` is the SAN letter (or empty for pawns), so copied text reads as normal
  notation and screen readers still get something sensible.

### Board annotations

- Comments may contain the standard PGN annotation commands used by Lichess/ChessBase:
  `[%cal Gc6d5,Rf5e4]` (arrows) and `[%csl Gd5]` (circled/highlighted squares). Colours are
  `G`, `R`, `Y`, `B`. Annotations are stripped from the displayed comment.
- Annotations of move N show whenever the board shows the position right after move N: when
  stepping through Study, after the learner's correct move in Practice, with the opponent's
  reply, and when reviewing a finished line.
- Colour meaning, used consistently across all content:
  - **G** = this move's idea or plan (where a piece or pawn is heading, what it prepares)
  - **R** = a threat or attack (by either side)
  - **B** = support or protection (e.g. ♟c6 → d5)
  - **Y** = an important square (outpost, hole, target)
- The comment text says what the drawing shows, so no legend is needed.
- **On/off toggle** (requested by the user): an "Arrows" toggle button in the board controls
  row, next to Flip, with keyboard shortcut `A`. It hides or shows move annotations on the main
  board in Study, Practice and Drill. It defaults to on and is remembered in `localStorage`.
  *(Claude's call)*: it does not affect the map's mini-boards, where the arrows are the
  explanation itself. It also does not affect arrows the learner asks for: the 💡 hint arrow
  and the Explore hover previews.
- **Practice/Drill timing** *(Claude's call)*: today the opponent replies 450 ms after a
  correct move, which would flash the learner's arrows for half a second. When the learner's
  move has annotations left after answer masking, the reply waits longer (about 1.5 s) so the
  drawing registers. Then the reply's annotations replace it, and those stay up during the
  learner's turn. Both sets are
  never shown at once, which would be too cluttered for a novice. Study is where the full
  picture is learned; Practice is recall. "Review" after a finished line steps through
  everything like Study.
- **Answer masking** *(Claude's call)*: in an unfinished Practice/Drill run, any notation
  token in the coach text or the line name that equals the learner's next move (same move,
  same colour) is shown as a "?" chip with no piece icon. So "Preparing …d5" reads
  "Preparing ?", which turns the comment into a recall prompt. Any arrow on screen with the
  same from and to squares as that move is left out. The next move is the one to find on the
  learner's turn, and the learner's move after the reply while the opponent's reply is
  pending (otherwise the learner's own comment would name it until the reply lands). Study
  and the Review of a finished line show everything unmasked. This lets the content be
  written naturally, with no special rules.
- The board needs circle/square-highlight support for `%csl` (new). It already supports arrows.

### Data model (Claude's call; exact field names are the builder's)

- `course.map = { question, families: [{ id, name, moves, arrows?, circles?, text }] }`.
  `moves` is PGN from the start position to the family's characteristic position (shown on the
  mini-board).
- Each line gains `family` (a family id), `keyIdea` and `contrast`. The `lines` array keeps its
  order.
- A family groups lines by idea, and lines can transpose. So the rule is **positional**: the
  family's characteristic position must occur somewhere in each of its lines. Example: the
  London "…e6/…c5 with …Nf6" line reaches the main-line position by a different move order.

### Validation and tests

- `tests/courses.test.js` (Node) checks the course data:
  - arrows and circles use valid squares and colours, in move comments and in families;
  - every line has a `family`, `keyIdea` and `contrast`, and every family id exists;
  - every family has at least one line;
  - each family's characteristic position occurs in every one of its lines.
- The pure notation logic gets unit tests with Node's built-in test runner (`node --test`, no
  dependency): prose token detection, colour inference, backtick markup, and `%cal`/`%csl`
  parsing. This means moving that logic into its own small script that works both as a browser
  global and under Node.
- No tests for styling or layout.

### Content guidance

- `keyIdea`: one sentence, about 20 words at most, the single thing to remember.
- `contrast`: 2–3 sentences, always relative to the sibling lines ("Unlike the Advance, …").
- Per-move comments: at most two short sentences. Say *why*, not just *what*. Not every move
  needs one.
- Arrows on the moves that carry an idea (pawn breaks, piece routes, threats, what a move
  supports). Usually one to three arrows per annotated move.
- Explain jargon in place. Prefer "the pawn on e4" to "the e4 point".
- Write naturally, including what a move prepares ("Preparing …d5"). Practice masks the
  upcoming answer automatically. Comments on the opponent's moves should explain *their* idea
  or threat; that is what makes the learner think.

### Proposed maps (draft wording; final text is the builder's)

**Caro-Kann**: *"Black attacks White's ♙e4 with …♟d5. What does White do about it?"*

| Family | Moves | Lines |
|---|---|---|
| Defend it – the centre opens | 3.Nc3 dxe4 4.Nxe4 | Classical |
| Push past it – a locked centre | 3.e5 | Short System, Van der Wiel |
| Trade it – balanced or isolated pawn (not symmetric: White keeps the c-pawn, Black the e-pawn) | 3.exd5 cxd5 | Exchange, Panov-Botvinnik |
| Prop it up with a pawn | 3.f3 | Fantasy |
| Don't play d4 at all | 2.Nc3 d5 3.Nf3 | Two Knights |

**King's Indian**: *"Black lets White build a big centre and hits it later. How does White use it?"*

| Family | Moves | Lines |
|---|---|---|
| Normal development – then a decision about …e5 | …5.Nf3 O-O 6.Be2 e5 | Mar del Plata, Bayonet, Petrosian, Exchange |
| Reinforce the centre, attack your king | …5.f3 | Sämisch |
| The biggest possible centre | …5.f4 | Four Pawns |
| Make …e5 awkward (6.Bg5 is not yet a pin: the e7-pawn blocks the diagonal) | …5.Be2 O-O 6.Bg5 | Averbakh |
| Quiet: White fianchettoes too | …4.Nf3 d6 5.g3 | Fianchetto |

**London**: *"You always build the same setup. Black's choice decides your one adjustment."*

| Family | Moves (characteristic position) | Lines |
|---|---|---|
| Black mirrors with …d5/…e6 – keep your bishop (Bg3) | main-line position after 8.Bd3 or 8.Nbd2 | Main line, Ne5 attack, …e6/…c5 with …Nf6 |
| Black's bishop comes out (…Bf5) – hit b7 | 3…Bf5 | vs …Bf5 |
| Early …c5 and …Qb6 – guard b2 | 2…c5 3.e3 Nc6 4.c3 Qb6 | vs …c5 and …Qb6 |
| King's Indian setup – make room with h3 | 1…Nf6 2.Bf4 g6 | vs King's Indian setup |

## Suggested delivery order

Small PRs, each usable on its own:

1. Figurines: renderer, move lists, prose detection and backtick markup, unit tests.
2. Board annotations (`%cal`/`%csl`, board circles, on/off toggle, answer masking, checks) with
   rewritten Caro-Kann comments and arrows.
3. Course map and line notes (UI and checks) with the Caro-Kann map, notes and course ideas.
   Annotations come before the map so the mini-boards have arrows from the start.
4. King's Indian content: map, notes, comments, arrows.
5. London content: map, notes, comments, arrows.

Update `README.md` (course format, markup, tests) and the header comment in `data/courses.js`
along the way.

## Left to the builder

- Exact field names and the shape of `map`/family data.
- Mini-board implementation (reusing `Board` statically vs. a small static renderer), its size,
  and the map's layout on wide vs. narrow screens.
- Exact arrow and circle colours in light and dark mode.
- Final wording of all content, within the guidance above.
