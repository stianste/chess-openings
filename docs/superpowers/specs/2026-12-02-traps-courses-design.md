# Traps courses: punish the cheap tricks

## Intent

The learner (around 478 rapid) keeps meeting quick tricks like Scholar's mate. They have seen
them in videos, but they learn by moving the pieces, not by watching. They want to practise the
right answer by hand, and see the mating patterns (Scholar's mate, Fool's mate) so they never
fall for them.

Success: a "Traps" section in the Learn tab with two short courses. In Practice the app plays the
trick and the learner plays the answer. Each course can be fully learned in one sitting.

## Goals

1. **A new course section, "Traps – punish the cheap tricks"**, between Basics and Advanced.
2. **Two courses:** *Traps as Black* (4 lines) and *Traps as White* (2 lines).
3. **The opponent plays the trick; the learner plays the answer.** A blunder (the move that
   gets mated) is only shown in a comment with a red arrow, never as a move the learner
   practises. Practising a bad move would train it.
4. **Every line ends on the learner's move**, with a last comment on what happens next.

## Non-goals

- **The Italian Game.** Deferred by the user: a second White opening next to the London would
  also need answers to the Sicilian, French, Caro-Kann and others.
- **The Fried Liver and the Traxler.** They need 1.e4 e5 2.Nf3 Nc6 3.Bc4 Nf6, which the
  learner's repertoire (Caro-Kann against 1.e4) never reaches.
- **Trap lines inside the Caro-Kann or King's Indian courses.** In the Caro-Kann, ...c6 and
  ...d5 already shut the f7 attacks down.
- No UI changes beyond the new section.

## Anti-goals

- **Practising a bad move.** See goal 3.
- **Wrong chess.** Trap lines leave master theory on purpose, so each one is checked against the
  Lichess cloud engine instead (see Checks), and every mate shown is a real checkmate.
- **Confusion about 1...e5.** The learner plays the Caro-Kann, but *Traps as Black* answers 1.e4
  with 1...e5, because that is where these tricks live. The course summary says so in its first
  sentence.

## Approaches considered

- **A. A Traps section with two small courses** *(chosen by the user)*. It reuses Study, Practice
  and Drill unchanged. Cost: a new `level`, and an exception to the 10-master-games rule.
- **B. Trap lines appended to the Basics courses.** Everything stays in the learner's own
  openings. Rejected: Scholar's mate after 1...e5 and Fool's mate fit no existing course, and the
  short Basics courses would grow.

## Content (chess calls by Claude)

### Traps as Black (`traps-black`, side black, ECO A00 · C20–C23)

Map question: *White aims at f7, the square only your king guards. How?*

| Family | Line | Moves | Checked |
|---|---|---|---|
| `queen-h5` – Queen to h5 | Queen to h5 – 2.Qh5 | 1.e4 e5 2.Qh5 Nc6 3.Bc4 g6 4.Qf3 Nf6 5.Ne2 Bg7 | 30 master games; engine −0.2 (Black slightly better) |
| `queen-h5` | The queen keeps going – 5.Qb3 | 1.e4 e5 2.Qh5 Nc6 3.Bc4 g6 4.Qf3 Nf6 5.Qb3 Nd4 | engine −3.4 (Black winning) |
| `queen-f3` – Queen to f3 | Queen to f3 – 3.Qf3 | 1.e4 e5 2.Bc4 Nc6 3.Qf3 Nf6 | 10 master games; engine 0.0 |
| `fools-mate` – Fool's mate | Fool's mate – 1.f3 and 2.g4 | 1.f3 e5 2.g4 Qh4# | checkmate |

The lesson in one line: **against Qh5, block with ...g6; against Qf3, block with ...Nf6. Then
develop and kick the queen.**

Showcases in comments (each one verified with chess.js):
- After 3.Bc4 (Queen to h5 lines): Qxf7 is mate unless Black stops it. That is Scholar's mate.
  3...Nf6?? 4.Qxf7#.
- After 3.Qf3: the same threat down the f-file. 3...d6?? 4.Qxf7#.
- After 5...Nd4: the knight hits the queen and c2. 6.Bxf7+ Ke7 traps the bishop: 7.Qc4 b5!
  8.Qd3 Kxf7.
- Fool's mate: the same mistake made by Black is 1.e4 f6? 2.d4 g5?? 3.Qh5#. Never open the
  diagonal next to your king by pushing the f- and g-pawns.
- **Not** taught as a blunder: 2.Qh5 Nf6 3.Qxe5+. The engine rates it level (−0.1); 2...Nc6
  is simply the cleaner answer.

### Traps as White (`traps-white`, side white, ECO A40)

The Englund Gambit (1.d4 e5) is aimed at 1.d4 players. White meets it with the London's own
4.Bf4.

Map question: *Black gave up a pawn, then took b2 with the queen. What is Black's next trick?*

| Family | Line | Moves | Checked |
|---|---|---|---|
| `pin` – Pin the knight – 6...Bb4 | Englund Gambit – 6...Bb4 | 1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7 4.Bf4 Qb4+ 5.Bd2 Qxb2 6.Nc3 Bb4 7.Rb1 | 10 master games; engine +2.2 |
| `jump` – Jump at c2 – 6...Nb4 | Englund Gambit – 6...Nb4 | … 5.Bd2 Qxb2 6.Nc3 Nb4 7.Nd4 | engine +2.7 |

Showcases in comments:
- At move 6, the trap: 6.Bc3?? Bb4! 7.Qd2 Bxc3 8.Qxc3 Qc1#. 6.Nc3 guards the queen's way in.
- After 6...Nb4: 7.e4?? Nxc2+ forks king and rook. 7.Nd4 guards c2, and Rb1 next chases the
  queen.

## Data, UI and checks

- New `level` value `"traps"`. The course list shows sections in this order: Basics, Traps,
  Advanced.
- Tests:
  - every course's `level` is `basics`, `traps` or `advanced`
  - every Traps line ends on the learner's move, with a non-empty last comment
  - for all courses: every move is spelled exactly as chess.js writes it, `+` and `#`
    included. A `#` that isn't mate fails, and so does a mate without `#`. Practice compares
    moves by exact SAN, so a missing mark would reject the learner's correct move.
- `tools/check_master_games.js` does not hold Traps lines to the 10-master-games rule. A Traps
  line passes instead if it ends in checkmate, or if the Lichess cloud engine rates its final
  position no worse than −0.3 for the learner. No cloud evaluation counts as ⚠️.
- `CLAUDE.md` ("Real lines only") and the README (Learn section, course format) record the
  exception and the `traps` level.
- No new files, so `sw.js` and `index.html` stay as they are.

## Left to the builder

- Wording of the summaries, "in every line" ideas, family texts, keyIdea/contrast and comments,
  within the content guidance of the earlier designs: short, novice language, arrows on key
  moves, no answer leaks.
- Exact arrow colours and squares in the showcases.
