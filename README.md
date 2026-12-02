# Opening Lab

A self-contained web page for exploring and learning chess openings. No build step,
no server: open `index.html` in a browser.

**Live:** https://stianste.github.io/chess-openings/ – served by GitHub Pages from the
root of `main`. Every push to `main` redeploys within a minute or two.

## Offline / home screen

The page installs as an app ("Add to Home Screen") and works offline – everything except
the Lichess explorer. `sw.js` caches the app files on first visit, then always serves
from cache while refreshing it in the background. So after a deploy, the change shows
up the **second** time the app is opened.

When adding a new file the app loads, add it to `APP_FILES` in `sw.js` so it is
available offline from the very first visit. The icons in `assets/icons/` are rendered
from `icon.svg`.

## Features

- **Explore** – free board (drag or click to move, both colours). Shows the current
  opening + variation (ECO code) from the bundled named-openings list, and where the moves
  left that list. "Past the named openings" only means the position has no name there – it
  does not mean the moves are not theory.
  Lists all book continuations from the current position (hover to preview, click to play).
  Transpositions are detected because lookups are by position, not move order.
- **Lichess explorer (optional, online)** – win/draw/loss stats from Lichess or Masters
  games. Lichess may require a personal API token (no scopes needed):
  https://lichess.org/account/oauth/token
- **Find an opening** – search ~3,900 named lines by name or ECO and load them.
- **Learn** – courses for the Caro-Kann, King's Indian and London System, plus traps against
  cheap tricks, in three sections.
  *Basics* courses are short (3–4 lines, about move 5–8 deep) and end each line with the
  plan from there; *Traps* courses play a cheap trick for the opponent, such as Scholar's
  mate, and you practise the move that punishes it; *Advanced* courses go deeper and cover
  more lines.
  *Study* steps through annotated lines; *Practice* makes you play your side while the
  app plays the opponent; *Drill* picks lines at random, favouring ones you haven't
  mastered. Progress is stored in `localStorage`. A course page shows what is true in
  every line, then a map of how the lines differ: one mini-board per family of lines.

## Notation in course text

Course summaries, ideas, the map, line names, line notes and comments show moves with
piece icons. The text is scanned automatically for:

- moves with a number prefix: `1.e4`, `1...c6`, `...d5`, `…d5`
- piece moves and castling: `Nf3`, `Bxc6+`, `O-O`
- Black's reply directly after a numbered White move: `3.exd5 cxd5`

A bare pawn move such as `d4` is never detected, because it looks like a square. Wrap
it in backticks to mark it as a move: `` `d4` `` is White's, `` `...c5` `` is Black's.
Anything else in backticks that is not a move is shown as plain text without the
backticks.

## Board annotations

Comments can draw on the board with the standard Lichess/ChessBase PGN commands, for
example `{Black hits the centre. [%cal Gc6d5,Rf5e4] [%csl Yd4]}`:

- `[%cal Gc6d5,Rf5e4]` – arrows, each a colour letter plus from- and to-square
- `[%csl Yd4]` – a highlighted square, a colour letter plus the square

Colour meanings: **G** a plan, **R** a threat, **B** support, **Y** a key square. The
drawings appear on the board right after the move they are attached to, and the commands
are stripped from the comment text. They can be turned off with the **Arrows** button or
the `A` key (the choice is remembered). The toggle only affects the main board in Learn
mode: the map's mini-boards, the 💡 hint arrow and Explore's previews always show.

In *Practice* and *Drill* the learner's next repertoire move shows as "?" in the comments
and the line name, and its arrow is left out. On the learner's turn that is the move to
find; while the opponent's reply is pending, it is the learner's move after that reply.
*Study* and reviewing a finished line show everything.

## Data

| File | Source |
|------|--------|
| `data/openings.js` | Generated from [lichess-org/chess-openings](https://github.com/lichess-org/chess-openings) (CC0) by `tools/build_openings.py` |
| `data/courses.js`  | Hand-written course content |
| `vendor/chess.js`  | [chess.js](https://github.com/jhlywa/chess.js) v0.10.3 (BSD-2) |
| `assets/pieces/`   | cburnett pieces (CC BY-SA 3.0), via lichess |

## Adding / editing courses

Edit `data/courses.js`. Each line is a PGN-ish string; `{comments}` attach to the
preceding move.

### Course format

A course has:

- `id`, `name`, `side` (`white` or `black`), `eco`, `summary`
- `level` – `basics`, `traps` or `advanced`: which section of the course list it is shown in.
  A Basics course also has `advancedCourse`, the `id` of the Advanced course it leads to.
  Every Basics line must be the start of a line in that course (same moves, same order),
  and must end on your own move with a comment saying what the plan is from there.
  A Traps line plays the trick for the opponent and the answer for you, and ends on your
  move with a comment. A blunder (the move that gets mated) only appears in a comment,
  with a red arrow, never as a move you practise. Traps lines leave master theory on
  purpose, so they are exempt from the master-games rule (see below).
- `ideas` – what stays true whatever the opponent does, shown as "In every line"
- `lines` – each with a `name` and a `pgn`. Never reorder them: saved progress is keyed
  by a line's position in this list. Spell every move exactly as chess.js writes it,
  `+` and `#` included (`Qb4+`, `Qh4#`): Practice compares your move to the line by its
  exact notation, so a missing mark would reject a correct move.
- `map` (required) – "How the lines differ": a framing `question` and the `families`,
  the main choices the opponent can make. Each family has:
  - `id` – lines name their family with this
  - `name` – the choice with its defining move, e.g. `Push past it – 3.e5`
  - `moves` – PGN up to the family's characteristic position, without comments. It is
    shown as a mini-board from your side.
  - `text` – 1–3 sentences on what the choice means. Arrows and circles in it
    (`[%cal …]`, `[%csl …]`) are drawn on the mini-board.

Every line also has:

- `family` – the `id` of its family
- `keyIdea` – one short sentence, shown under the line on the map, in Study, and as
  "Remember: …" when a Practice or Drill run ends
- `contrast` – 2–3 sentences on where the line leaves its siblings and what that
  changes, shown on the map and at the start of Study

A family's characteristic position (after its `moves`) must occur somewhere in every one
of its lines. Positions are compared, not move orders, so transpositions count. The tests
(see below) check these rules.

### Validating and tests

Validate after every edit. This checks that the moves are legal and that your side never
has two different repertoire moves in the same position:

```sh
pip install chess
python3 tools/validate_courses.py
```

Without a global install: `uv run --no-project --with chess python3 tools/validate_courses.py`.

Then run the tests. They cover the notation and annotation logic and the course rules
above: legal moves and their spelling, your own piece moves shown in your colour, families
and their positions, annotations that parse cleanly, and the Basics and Traps rules.

```sh
node --test 'tests/*.test.js'
```

Also check that every line ends in a position reached in at least 10 Lichess master
games (needs internet; run it whenever course moves change). Traps lines are checked
differently: each must end in checkmate, or in a position the Lichess cloud engine rates
at −0.3 or better for you. A position without a cloud evaluation counts as ⚠️.

```sh
node tools/check_master_games.js
```

To refresh the opening database: `python3 tools/build_openings.py`.
