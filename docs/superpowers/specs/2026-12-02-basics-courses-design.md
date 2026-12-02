# Basics courses: less is more

## Intent

The learner plays around 478 rapid (700–800 daily, 1389 puzzles). At that level both players
leave known moves early, so learning lines to move 10–12 is overwhelming more than useful. The
learner wants a clear split between **the basic book moves** of each opening and **the deeper
material**, which comes later. Basics should be small enough to finish, so mastery comes early.
"A bit above my level" is fine. Bare-minimum is not the goal.

Success: the Learn tab opens with three short Basics courses. Each can be fully learned (every
line ✓) in a few sessions. The current courses are still there, clearly marked as the next step.

## Goals

1. **Three new Basics courses**, one per opening: Caro-Kann Basics, King's Indian Basics,
   London Basics. 3–4 lines each (10 in total, versus 21 today). Each line stops when the
   setup is complete and the first real decision is reached, around move 5–8.
2. **Every Basics line is the start of a line in its Advanced course.** Basics never teaches a
   move the Advanced course contradicts, and going deeper means continuing the same line. A
   test enforces this.
3. **Each Basics line ends with "the plan from here"**: a last comment in plain words saying
   what to do once the opponent leaves the line or the line ends.
4. **The course list is split into two sections**: "Basics – start here" on top, "Advanced – go
   deeper once the basics are learned" below, holding today's three courses unchanged.
5. **Learn mode stops saying "Past the named openings since …"** on course lines (my call,
   flagged). That label made sound theory look like non-book moves, which started this
   discussion. In Learn mode a course line shows as "Course line" instead. Explore keeps the
   label.

## Non-goals

- No changes to the existing courses' lines, moves or text. They become "Advanced" by section
  only.
- No locking. Advanced courses stay open at any time.
- No new lines for club-level deviations (e.g. the London played against your King's Indian).
  Possible later, not now.
- No Lichess club-rating data. Cut points are chosen by judgment (no token).

## Anti-goals

- **Basics that are just shorter copies with the same density of text.** Comments in Basics are
  short and say what matters for a beginner.
- **Breaking saved progress.** New courses get new ids. Existing course ids and line order stay
  untouched.
- **Wrong chess.** Every Basics line is a prefix of a line already verified against master games,
  and `tools/check_master_games.js` is run on the new lines.

## Approaches considered

- **A. Basics/Advanced levels inside each course:** a switch per course, lines cut at a
  per-line depth. No duplicated text, but a new UI concept and per-level progress.
- **B. Separate Basics courses** *(chosen by the user)*. The clearest split, and a small course
  can be finished, so mastery comes early. Cost: the first moves' comments exist in two places
  and can drift. The moves themselves cannot drift (goal 2's test).
- **C. Depth cut only:** shorter Practice/Drill, no lines hidden. Rejected: the four King's Indian
  Classical lines collapse to the same six moves, and all 21 lines stay on screen.

## Content (chess calls by Claude)

| Course | Line | Moves (stop point) | Prefix of |
|---|---|---|---|
| Caro-Kann Basics | Classical | 1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng3 Bg6 6.h4 h6 7.Nf3 Nd7 | Classical (4...Bf5) |
| | Advance | 1.e4 c6 2.d4 d5 3.e5 Bf5 4.Nf3 e6 5.Be2 c5 | Advance – Short System |
| | Exchange | 1.e4 c6 2.d4 d5 3.exd5 cxd5 4.Bd3 Nc6 5.c3 Nf6 6.Bf4 Bg4 | Exchange Variation |
| | Two Knights | 1.e4 c6 2.Nc3 d5 3.Nf3 Bg4 4.h3 Bxf3 5.Qxf3 e6 | Two Knights Variation |
| King's Indian Basics | Classical | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 | all four Classical lines |
| | Four Pawns | … 4.e4 d6 5.f4 O-O 6.Nf3 c5 | Four Pawns Attack |
| | Fianchetto | 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.g3 O-O 6.Bg2 Nbd7 7.O-O e5 | Fianchetto Variation |
| London Basics | vs ...d5 | 1.d4 d5 2.Bf4 Nf6 3.e3 c5 4.c3 Nc6 5.Nd2 e6 6.Ngf3 Bd6 7.Bg3 | Main line vs ...d5, ...e6, ...c5 |
| | vs ...c5 and ...Qb6 | 1.d4 d5 2.Bf4 c5 3.e3 Nc6 4.c3 Qb6 5.Qb3 | vs ...c5 and ...Qb6 |
| | vs King's Indian setup | 1.d4 Nf6 2.Bf4 g6 3.e3 Bg7 4.Nf3 O-O 5.Be2 d6 6.h3 | vs King's Indian setup |

Why these lines:
- **Caro-Kann**: the four answers to "what does White do about ...d5?" a beginner meets most.
  Advanced only: Van der Wiel (5.g4), Panov (4.c4) and Fantasy (3.f3).
- **King's Indian**: the setup is the same every time. The basics question is when to strike
  with ...e5 (calm White: Classical, Fianchetto) or ...c5 (an overextended White: Four Pawns).
  Advanced only: the Classical branches (Mar del Plata, Bayonet, Petrosian, Exchange), plus the
  Sämisch and the Averbakh.
- **London**: the London is a setup, so the basics are the setup plus the two dangers a
  beginner meets: ...Qb6 hitting b2, and a bishop with no retreat (h3 gives it one).
  Advanced only: the ...Bf5/Qb3 idea, the Ne5 attack and the ...Nf6-first move order.

Each Basics course has the same fields as today's courses (summary, "in every line" ideas, map
with families, keyIdea and contrast per line). Its families are a subset of the Advanced course's
families, with texts trimmed to the Basics lines.

## Data and UI

- Each course gets `"level": "basics"` or `"level": "advanced"`. A Basics course names its
  Advanced course with `"advancedCourse": "<id>"`.
- New ids: `caro-kann-basics`, `kings-indian-basics`, `london-basics`. Progress is keyed by
  course id, so it starts fresh and existing progress is untouched.
- The course list renders two sections by `level`. Course cards look the same as today.
- Explore's "📘 In your course" hint lists both courses when a position is in both. That's
  accurate, and good enough.

## Tests

- Every course has a `level`. Every Basics course names an existing Advanced course of the same
  side.
- Every Basics line's moves are a prefix of at least one line in its Advanced course.
- The existing checks (legal moves, families, annotations, validator, master games) cover the
  new courses unchanged.

## Left to the builder

- Wording of Basics comments, ideas, family texts and the "plan from here" endings, within the
  content guidance of the learn-ideas design (short, novice language, arrows on key moves, no
  answer leaks).
- Exact section headings and spacing in the course list.
