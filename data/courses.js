// Opening courses. Each line is a PGN-like string: move numbers are optional,
// {comments} attach to the move before them. Validate with:
//   python3 tools/validate_courses.py
// In prose (summary, ideas, line names, comments, map question, family names and texts,
// keyIdea, contrast) pieces and prefixed moves such as 1.e4, 1...c6 or Nf3 are detected
// automatically. Bare pawn moves are not: wrap them in backticks, e.g. `d4` (white) or
// `...c5` (black). Plain squares stay unmarked.
// Comments and family texts draw with [%cal Gc6d5] and [%csl Yd4] (colours: README.md).
// When moves change, also run `node tools/check_master_games.js` (needs internet).
window.COURSES = [
  {
    "id": "caro-kann-basics",
    "name": "Caro-Kann Basics",
    "level": "basics",
    "advancedCourse": "caro-kann",
    "side": "black",
    "eco": "B10–B19",
    "summary": "The first moves of the Caro-Kann and the plan behind them. ...c6 and ...d5 attack White's centre, the c8-bishop gets out before ...e6, and Black ends up with a solid position that is hard to break. Four short lines cover White's most common answers.",
    "ideas": [
      "1...c6 prepares 2...d5, which attacks White's pawn on e4. How White deals with that attack decides the line.",
      "Get the c8-bishop out – to f5 or g4 – before ...e6, which would shut it in.",
      "Then ...e6, knights out, the f8-bishop out, and castle. Black's pawns stay healthy, so White has no weak pawn to aim at."
    ],
    "map": {
      "question": "Black attacks White's `e4` with ...d5. What does White do about it?",
      "families": [
        {
          "id": "defend",
          "name": "Defend it – 3.Nc3",
          "moves": "1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4",
          "text": "White guards e4 with a knight (3.Nc3, or 3.Nd2 – same idea), Black takes anyway, and the centre opens up. Black gets the bishop out to ...Bf5 before ...e6 and keeps a sound pawn structure, while White keeps a bit more space. [%cal Gc8f5]"
        },
        {
          "id": "push",
          "name": "Push past it – 3.e5",
          "moves": "1.e4 c6 2.d4 d5 3.e5",
          "text": "The centre locks and White gains space. Black gets the bishop out to ...Bf5, plays ...e6, then hits d4 – the base of White's pawn chain – with ...c5. [%cal Gc8f5,Gc6c5] [%csl Yd4]"
        },
        {
          "id": "trade",
          "name": "Trade it – 3.exd5 cxd5",
          "moves": "1.e4 c6 2.d4 d5 3.exd5 cxd5",
          "text": "The centre pawns swap off and the d-pawns end up face to face: nobody has a weak pawn, and the game stays calm. Black's knight comes to c6 to press on d4, and the c8-bishop gets out before ...e6. [%cal Gb8c6] [%csl Yd4]"
        },
        {
          "id": "no-d4",
          "name": "Don't play `d4` – 2.Nc3 d5 3.Nf3",
          "moves": "1.e4 c6 2.Nc3 d5 3.Nf3",
          "text": "White develops both knights and keeps the d-pawn back, so there is no big centre to hit. Black pins the f3-knight with ...Bg4, trades it off, and puts the pawns on light squares. [%cal Gc8g4]"
        }
      ]
    },
    "lines": [
      {
        "name": "Classical (3.Nc3)",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.d4 {White takes the centre with two pawns.} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.Nc3 {White defends e4 with the knight. 3.Nd2 does the same job and usually leads to the same position. [%cal Bc3e4]} dxe4 {Black trades the d-pawn for White's e-pawn, and the centre opens up.} 4.Nxe4 {The knight takes back. White keeps a little more space, thanks to the pawn on d4.} Bf5 {The bishop gets out before the e-pawn moves and shuts it in. It also hits the knight on e4. [%cal Rf5e4]} 5.Ng3 {The knight steps away and attacks the bishop in return. [%cal Rg3f5]} Bg6 {The bishop drops back but keeps its open diagonal.} 6.h4 {White threatens `h5`: the bishop on g6 would be attacked with no safe square left. [%cal Rh4h5]} h6 {Giving the bishop a retreat square on h7. [%cal Gg6h7]} 7.Nf3 {The knight wants to jump to e5, where it would hit the bishop on g6. [%cal Gf3e5]} Nd7 {The knight covers e5, so if White's knight jumps there, Black can take it. That's the basics. The plan from here: when `h5` comes, the bishop drops back to h7, and if White offers a bishop trade with Bd3, take it. Then ...e6, ...Ngf6, the f8-bishop out, and castle. [%cal Bd7e5]}",
        "family": "defend",
        "keyIdea": "Get the bishop out to ...Bf5 before ...e6, and give it a home on h7 when White's h-pawn chases it.",
        "contrast": "Unlike the Advance, the centre opens: Black swaps the d-pawn for White's e-pawn and gets a sound structure with no weak pawns. White uses the h-pawn to chase Black's bishop, and ...h6 gives it a safe square on h7."
      },
      {
        "name": "Advance (3.e5)",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.d4 {White takes the centre with two pawns.} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.e5 {The Advance: White pushes past and locks the centre. The pawn on e5 grabs space and keeps Black's knight off f6. [%cal Re5f6]} Bf5 {The bishop gets out before ...e6 shuts it in.} 4.Nf3 {The knight supports the pawns on d4 and e5. [%cal Bf3d4,Bf3e5]} e6 {Now ...e6 is safe, because the bishop is already outside its pawns. The pawn backs up d5. [%cal Be6d5]} 5.Be2 {White simply develops and gets ready to castle.} c5 {The key pawn strike: ...c5 hits the pawn on d4, the base of White's pawn chain that holds up the pawn on e5. That's the basics. The plan from here: bring the knights to c6 and e7 and keep hitting d4. Once d4 falls or is traded, the pawn on e5 has no pawn to protect it. [%cal Rc5d4,Bd4e5]}",
        "family": "push",
        "keyIdea": "Bishop out to ...Bf5, then ...e6 and ...c5 to hit d4, the base of White's pawn chain.",
        "contrast": "Unlike the Classical, the centre stays locked and White keeps extra space. Black doesn't fight White's pawns head-on: ...c5 attacks the base of the chain on d4 instead."
      },
      {
        "name": "Exchange (3.exd5)",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.d4 {White takes the centre with two pawns.} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.exd5 {White trades pawns in the centre.} cxd5 {Black takes back towards the centre. The d-pawns now face each other and neither side has a weak pawn: a calm, balanced structure.} 4.Bd3 {The bishop covers f5, so Black's bishop can't come out there without being traded. [%cal Rd3f5]} Nc6 {Developing and putting pressure on d4. [%cal Rc6d4]} 5.c3 {A pawn now supports d4. [%cal Bc3d4]} Nf6 6.Bf4 {White's other bishop takes an active diagonal.} Bg4 {Out comes the c8-bishop before the e-pawn shuts it in, and it attacks the queen on d1. That's the basics. The plan from here: ...e6, the f8-bishop to d6, and castle. If White's queen goes to b3 to hit the pawn on b7, guard it with ...Qd7. [%cal Rg4d1]}",
        "family": "trade",
        "keyIdea": "Calm and balanced: get the bishop out to ...Bg4 before ...e6, then develop and castle.",
        "contrast": "Unlike the Classical, Black keeps a pawn on d5, face to face with White's pawn on d4, and nobody has a weak pawn. The bishop comes out to g4 instead of f5, because White's bishop on d3 guards f5."
      },
      {
        "name": "Two Knights (2.Nc3, 3.Nf3)",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.Nc3 {White develops and guards e4, keeping the d-pawn at home for now. [%cal Bc3e4]} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.Nf3 {The Two Knights: White develops fast and skips `d4`, so there is no big pawn centre to attack.} Bg4 {The bishop gets out before the e-pawn moves, and it pins the knight on f3: if the knight moves, Black takes the queen on d1. [%cal Rg4d1]} 4.h3 {White asks the bishop to decide: take the knight or retreat. [%cal Rh3g4]} Bxf3 {Black gives up the bishop for the knight. In return, Black gets an easy, solid set-up.} 5.Qxf3 {White now has both bishops. They like open lines, so Black wants to keep the centre closed.} e6 {With the light-squared bishop gone, Black puts pawns on light squares (c6, d5, e6), so they guard the squares the bishop used to cover. That's the basics. The plan from here: ...Nf6, ...Nbd7, the f8-bishop out, and castle. Keep the pawns on c6, d5 and e6 and the centre stays closed. [%csl Yc6,Yd5,Ye6]}",
        "family": "no-d4",
        "keyIdea": "Pin with ...Bg4, trade it for the f3-knight, then put your pawns on light squares.",
        "contrast": "Unlike every other line, White never plays `d4`, so there is no big pawn centre to attack. Instead Black swaps the light-squared bishop for the f3-knight and builds a solid wall of pawns on c6, d5 and e6."
      }
    ]
  },
  {
    "id": "kings-indian-basics",
    "name": "King's Indian Basics",
    "level": "basics",
    "advancedCourse": "kings-indian",
    "side": "black",
    "eco": "E60–E99",
    "summary": "The King's Indian setup and when to hit back. Black lets White build a big pawn centre, castles behind the bishop on g7, then strikes at d4 with ...e5 or ...c5. Three short lines show which strike fits which White set-up.",
    "ideas": [
      "The setup never changes: ...Nf6, ...g6, ...Bg7, ...d6 and ...O-O. Black lets White take the centre on purpose, to hit it later.",
      "Hit back at d4 with a pawn: ...e5 when White develops calmly, ...c5 when White's pawns rush ahead of the pieces.",
      "The bishop on g7 is Black's best piece: it guards the castled king and aims down the long diagonal at d4 and b2. Don't swap it off lightly."
    ],
    "map": {
      "question": "Black always strikes at White's pawn on d4. Which pawn does the job – ...e5 or ...c5?",
      "families": [
        {
          "id": "classical",
          "name": "Develop normally – 5.Nf3 and 6.Be2",
          "moves": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5",
          "text": "The Classical: White just develops and gets ready to castle, so Black strikes with ...e5, backed by the pawn on d6. What White does about it next is where the Advanced course takes over. [%cal Re5d4,Bd6e5]"
        },
        {
          "id": "four-pawns",
          "name": "The biggest possible centre – 5.f4",
          "moves": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4",
          "text": "Four pawns side by side make a huge centre, but they are far ahead of White's pieces and hard to keep guarded. Black strikes at the base, the pawn on d4, with ...c5 as soon as possible. [%cal Gc7c5] [%csl Yd4]"
        },
        {
          "id": "fianchetto",
          "name": "Quiet: White fianchettoes too – 5.g3",
          "moves": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.g3",
          "text": "White holds back `e4` and puts the bishop on g2, behind the pawn on g3 – a mirror of Black's bishop on g7. The game is slower: Black brings the knight to d7 first, then strikes with ...e5. [%cal Gf1g2,Ge7e5]"
        }
      ]
    },
    "lines": [
      {
        "name": "Classical (5.Nf3, 6.Be2)",
        "pgn": "1.d4 Nf6 2.c4 g6 {Preparing ...Bg7.} 3.Nc3 Bg7 {From g7 the bishop guards Black's king and aims at the centre.} 4.e4 {White takes the whole centre with pawns on c4, d4 and e4. Black allows it on purpose, planning to hit it later. [%csl Yc4,Yd4,Ye4]} d6 {Guards e5, so White can't simply push `e5` to chase the knight. [%cal Bd6e5]} 5.Nf3 O-O 6.Be2 {The Classical: White simply develops and gets ready to castle.} e5 {The key strike, backed by the pawn on d6: the pawn hits d4. That's the basics. The plan from here: if White castles, ...Nc6 adds a second attacker on d4. If White pushes past with `d5`, the centre locks and Black attacks on the kingside with ...f5, while White attacks on the queenside. If White takes on e5, take back – the queens usually come off and the game is level. [%cal Re5d4,Bd6e5]}",
        "family": "classical",
        "keyIdea": "Set up, castle, then strike at d4 with ...e5.",
        "contrast": "Unlike the Four Pawns, White develops calmly and keeps the centre guarded, so ...e5 – backed by the pawn on d6 – is the right strike. Unlike the Fianchetto, White has already put a pawn on e4."
      },
      {
        "name": "Four Pawns (5.f4)",
        "pgn": "1.d4 Nf6 2.c4 g6 {Preparing ...Bg7.} 3.Nc3 Bg7 {From g7 the bishop guards Black's king and aims at the centre.} 4.e4 {White takes the whole centre with pawns on c4, d4 and e4. Black allows it on purpose, planning to hit it later. [%csl Yc4,Yd4,Ye4]} d6 {Guards e5, so White can't simply push `e5` to chase the knight. [%cal Bd6e5]} 5.f4 {The Four Pawns: White grabs as much of the centre as possible. It looks scary, but the pawns are far ahead of White's pieces and hard to keep guarded. [%csl Yc4,Yd4,Ye4,Yf4]} O-O 6.Nf3 {The knight develops and guards the pawn on d4. [%cal Bf3d4]} c5 {Strike at once: the pawn hits d4, the base of White's centre, before White's pieces catch up. That's the basics. The plan from here: if White pushes `d5`, challenge it with ...e6 and trade on d5. That opens the e-file, and a rook on e8 hits the pawn on e4. [%cal Rc5d4]}",
        "family": "four-pawns",
        "keyIdea": "Against the huge centre, hit d4 with ...c5 at once.",
        "contrast": "Unlike the Classical, White's pawns rush ahead of the pieces with `f4`. They are hard to keep guarded, so Black strikes at d4 with ...c5 straight away instead of ...e5."
      },
      {
        "name": "Fianchetto (4.Nf3, 5.g3)",
        "pgn": "1.d4 Nf6 2.c4 g6 {Preparing ...Bg7.} 3.Nc3 Bg7 {From g7 the bishop guards Black's king and aims at the centre.} 4.Nf3 d6 {Guards e5, so White's knight on f3 can't safely jump there. [%cal Bd6e5]} 5.g3 {White fianchettoes too: the bishop goes to g2, behind the pawn on g3, mirroring Black's bishop on g7. A quiet, positional choice. [%cal Gf1g2]} O-O 6.Bg2 Nbd7 {The knight backs up ...e5. [%cal Bd7e5]} 7.O-O e5 {The usual strike: the pawn hits d4. That's the basics. The plan from here: ...c6 and the queen to b6 press on d4 and b2. The game is slower than in the other lines, so there is no rush. [%cal Re5d4]}",
        "family": "fianchetto",
        "keyIdea": "Against the quiet fianchetto, Black still strikes with ...e5, prepared by ...Nbd7.",
        "contrast": "The only line without 4.e4: White puts the bishop on g2 and builds slowly. Black still strikes with ...e5, but first brings the knight to d7 to back it up."
      }
    ]
  },
  {
    "id": "london-basics",
    "name": "London Basics",
    "level": "basics",
    "advancedCourse": "london",
    "side": "white",
    "eco": "D02 / A46 / A48",
    "summary": "The London setup and the dangers to watch. You play `d4`, Bf4, `e3`, `c3`, the knights out and castle against almost anything Black does. Three short lines show the setup and the one adjustment each of Black's plans needs.",
    "ideas": [
      "Your first two moves are always `d4` and Bf4: the bishop gets out before `e3` would shut it in behind your own pawn.",
      "When Black hits d4 with ...c5, build the pawn triangle: `e3` first, then `c3`. With pawns on c3 and e3 both guarding d4, your centre stays rock solid.",
      "With your bishop gone from c1, nothing guards b2. Keep an eye on it whenever Black's queen can reach b6.",
      "Don't trade off your bishop on f4 yourself. When Black challenges or chases it, step back and keep it."
    ],
    "map": {
      "question": "You always build the same setup. Black's choice decides your one adjustment.",
      "families": [
        {
          "id": "mirror",
          "name": "Black mirrors you – ...e6 and ...Bd6",
          "moves": "1.d4 d5 2.Bf4 Nf6 3.e3 c5 4.c3 Nc6 5.Nd2 e6 6.Ngf3 Bd6 7.Bg3",
          "text": "Black copies your d- and e-pawns, which shuts in Black's own bishop on c8. Your adjustment: answer ...Bd6 with Bg3 and keep your bishop. Then Bd3, castle, and pick a plan. [%cal Bg3e5,Gf1d3]"
        },
        {
          "id": "queen-b6",
          "name": "Early attack – ...c5 and ...Qb6",
          "moves": "1.d4 d5 2.Bf4 c5 3.e3 Nc6 4.c3 Qb6",
          "text": "Black attacks at once: ...c5 hits d4, and the queen hits b2, which your bishop stopped guarding when it left c1. Your adjustment: Qb3, guarding b2 and offering a queen trade. [%cal Rb6b2,Gd1b3]"
        },
        {
          "id": "kings-indian",
          "name": "King's Indian setup – 2...g6",
          "moves": "1.d4 Nf6 2.Bf4 g6",
          "text": "Black heads for ...Bg7 and ...d6 instead of ...d5, letting you have the centre and hitting it later with ...c5 or ...e5. Your adjustment: `h3`, so your bishop can retreat to h2 when ...Nh5 chases it. Expect a slower, calmer game. [%cal Rf6h5,Gh2h3]"
        }
      ]
    },
    "lines": [
      {
        "name": "vs ...d5 – the main setup",
        "pgn": "1.d4 d5 2.Bf4 {Bishop out first, while its road is open. Now `e3` can follow without shutting it in. [%cal Ge2e3]} Nf6 3.e3 c5 {Black attacks your pawn on d4. [%cal Rc5d4]} 4.c3 {The pawn triangle c3–d4–e3 is complete: the pawns on c3 and e3 both protect d4, so it stays rock solid. [%cal Bc3d4,Be3d4]} Nc6 {More pressure on d4. [%cal Rc6d4]} 5.Nd2 {Your pawn stands on c3, so this knight comes out on d2 instead, where it covers e4. [%cal Bd2e4]} e6 {Black supports d5, but this shuts in Black's own bishop on c8 – the problem your early Bf4 avoided. [%cal Be6d5]} 6.Ngf3 {The other knight comes out, covering e5. [%cal Bf3e5]} Bd6 {Black's bishop challenges yours on f4 and offers a trade. [%cal Rd6f4]} 7.Bg3 {Keep your bishop: from g3 it still watches e5, the square Black needs for ...e5. If Black takes with ...Bxg3, `hxg3` opens the h-file for your rook. That's the basics. The plan from here: Bd3 and castle – the full London setup. Then attack with Ne5 and `f4`, or open the centre with `e4`. Against most other Black set-ups, aim for this same setup. [%cal Bg3e5]}",
        "family": "mirror",
        "keyIdea": "Build the c3–d4–e3 triangle, and keep your bishop with Bg3 when Black offers a trade.",
        "contrast": "This is the London's home position: Black copies your d- and e-pawns, which shuts in Black's own bishop on c8. Unlike the ...Qb6 line, nothing needs a quick answer: you build the full setup and keep your bishop."
      },
      {
        "name": "vs ...c5 and ...Qb6",
        "pgn": "1.d4 d5 2.Bf4 c5 {An aggressive reply: Black attacks d4 at once. [%cal Rc5d4]} 3.e3 {The pawn on e3 backs up d4. [%cal Be3d4]} Nc6 {A second attacker on d4. [%cal Rc6d4]} 4.c3 {The pawn triangle: d4 is now held by two pawns. [%cal Bc3d4,Be3d4]} Qb6 {The queen hits b2, which your bishop stopped guarding when it left c1. [%cal Rb6b2]} 5.Qb3 {Your queen guards b2 and offers a trade. If ...Qxb3, `axb3` opens the a-file for your rook. That's the basics. The plan from here: if Black chases your queen, step back to a square that still guards b2 – c2, then c1. Then finish the setup: knights out, the other bishop out, and castle. [%cal Bb3b2,Rb3b6]}",
        "family": "queen-b6",
        "keyIdea": "Your bishop left b2 unguarded: when ...Qb6 attacks it, Qb3 guards it and offers a queen trade.",
        "contrast": "Unlike the other lines, Black attacks at once with ...c5 and ...Qb6 instead of developing first. Your one adjustment is the queen: it guards b2, which your bishop left unguarded."
      },
      {
        "name": "vs King's Indian setup",
        "pgn": "1.d4 Nf6 2.Bf4 {Same start against ...Nf6: bishop out before `e3`.} g6 {Black prepares ...Bg7, a King's Indian setup: Black lets you have the centre now and attacks it later with pawns. [%cal Gf8g7]} 3.e3 Bg7 4.Nf3 {Your knight and bishop both watch e5, the square Black needs for ...e5. [%cal Bf3e5,Bf4e5]} O-O 5.Be2 {The bishop goes to e2, not d3: on d3, a later ...e5-e4 would hit it and your knight at once.} d6 {Black prepares ...e5, and ...Nh5 could chase your bishop from f4. [%cal Ge7e5,Rf6h5]} 6.h3 {Now your bishop can retreat to h2 if ...Nh5 comes, and from h2 it still watches e5. That's the basics. The plan from here: `c3`, Nbd2 and castle. When Black hits d4 with ...c5, the c3–d4–e3 triangle holds it. Keep an eye on b2. [%cal Gf4h2]}",
        "family": "kings-indian",
        "keyIdea": "Against ...g6, play `h3` so your bishop can retreat to h2 when ...Nh5 attacks it.",
        "contrast": "Unlike the other lines, Black never puts a pawn on d5. Black hits back later with ...c5 or ...e5, and `h3` keeps your bishop safe from ...Nh5. Your other bishop goes to e2 instead of d3, and the game is slower and calmer."
      }
    ]
  },
  {
    "id": "traps-black",
    "name": "Traps as Black",
    "level": "traps",
    "side": "black",
    "eco": "A00, C20–C23",
    "summary": "Here you answer 1.e4 with 1...e5, not your usual 1...c6, because that is where these tricks live – so in this course 1...c6 counts as a mistake. White brings the queen out early and aims at f7, the square only your king guards. You practise the answer to each trick and see the quick mates, Scholar's mate and Fool's mate, so you never fall for them.",
    "ideas": [
      "Against Qh5, block with ...g6. Against Qf3, block with ...Nf6. Then develop your pieces and kick the queen.",
      "At the start, f7 is your weak spot: only your king guards it. When White's queen and bishop both aim at it, stop Qxf7 before anything else.",
      "Kick White's queen with moves that also bring out a piece. Every time she has to move again, you gain time.",
      "Don't push both your f- and g-pawns early: they shield the diagonal next to your king, and a queen on h5 could mate you."
    ],
    "map": {
      "question": "White aims at f7, the square only your king guards. How?",
      "families": [
        {
          "id": "queen-h5",
          "name": "Queen to h5 – 2.Qh5",
          "moves": "1.e4 e5 2.Qh5",
          "text": "The queen comes out on move two and attacks e5 while eyeing f7. Guard e5 first. When the bishop joins on c4, block with ...g6, which also kicks the queen. [%cal Rh5e5,Rh5f7]"
        },
        {
          "id": "queen-f3",
          "name": "Queen to f3 – 3.Qf3",
          "moves": "1.e4 e5 2.Bc4 Nc6 3.Qf3",
          "text": "The bishop comes out first, then the queen lines up with it against f7, down the f-file. Block the file with ...Nf6, which also brings out a knight. [%cal Rf3f7,Bc4f7]"
        },
        {
          "id": "fools-mate",
          "name": "Fool's mate – 1.f3 and 2.g4",
          "moves": "1.f3 e5 2.g4",
          "text": "White pushes the f- and g-pawns, so nothing can block the diagonal from h4 to e1. Your queen ends the game at once. [%cal Gd8h4,Rh4e1]"
        }
      ]
    },
    "lines": [
      {
        "name": "Queen to h5 – 2.Qh5",
        "pgn": "1.e4 {In this course you meet 1.e4 with ...e5, where the cheap tricks live.} e5 {Your pawn takes a share of the centre and opens lines for your queen and bishop.} 2.Qh5 {White's queen comes out early. She attacks your pawn on e5 and eyes f7, the square only your king guards. [%cal Rh5e5,Rh5f7]} Nc6 {The knight guards e5 and comes out at the same time. [%cal Bc6e5]} 3.Bc4 {Now the bishop joins the queen against f7: Qxf7 would be checkmate. That's Scholar's mate. Kicking the queen with ...Nf6?? fails: 4.Qxf7#. [%cal Rh5f7,Bc4f7] [%csl Rf7]} g6 {The pawn blocks the queen's path to f7 and attacks her at the same time. [%cal Rg6h5]} 4.Qf3 {The queen steps back but still aims at f7, this time down the f-file. Qxf7 would be mate again. [%cal Rf3f7,Bc4f7]} Nf6 {The knight blocks the f-file and comes out at the same time.} 5.Ne2 {White finally brings out a knight. It goes to e2, because White's own queen stands on f3.} Bg7 {Your bishop comes out on the long diagonal, and you're ready to castle. You stopped every trick, and your position is already slightly better. The plan from here: castle, play ...d6, and kick White's queen whenever a move also brings out a piece. [%cal Ge8g8]}",
        "family": "queen-h5",
        "keyIdea": "Against Qh5, guard e5 with ...Nc6, then block f7 with ...g6, which also kicks the queen.",
        "contrast": "The classic Scholar's mate attempt: queen and bishop team up against f7. You guard e5, block with ...g6, and when the queen moves to f3, block again with ...Nf6. White gives up the attack and develops."
      },
      {
        "name": "The queen keeps going – 5.Qb3",
        "pgn": "1.e4 {In this course you meet 1.e4 with ...e5, where the cheap tricks live.} e5 {Your pawn takes a share of the centre and opens lines for your queen and bishop.} 2.Qh5 {White's queen comes out early. She attacks your pawn on e5 and eyes f7, the square only your king guards. [%cal Rh5e5,Rh5f7]} Nc6 {The knight guards e5 and comes out at the same time. [%cal Bc6e5]} 3.Bc4 {Now the bishop joins the queen against f7: Qxf7 would be checkmate. That's Scholar's mate. Kicking the queen with ...Nf6?? fails: 4.Qxf7#. [%cal Rh5f7,Bc4f7] [%csl Rf7]} g6 {The pawn blocks the queen's path to f7 and attacks her at the same time. [%cal Rg6h5]} 4.Qf3 {The queen steps back but still aims at f7, this time down the f-file. Qxf7 would be mate again. [%cal Rf3f7,Bc4f7]} Nf6 {The knight blocks the f-file and comes out at the same time.} 5.Qb3 {The queen moves a third time and lines up behind the bishop. Both aim at f7: Bxf7+ would win a pawn and chase your king. Don't just defend – your pieces are out, so hit back. [%cal Rc4f7,Bb3c4]} Nd4 {The knight attacks White's queen and eyes c2, where it would check the king and attack the rook on a1. If 6.Bxf7+ Ke7, the bishop is trapped: the queen must protect it and escape your attacks at the same time. 7.Qc4 b5! 8.Qd3 Kxf7 wins the bishop. White's queen has moved three times, and you are winning. [%cal Rd4b3,Rd4c2]}",
        "family": "queen-h5",
        "keyIdea": "When White's queen keeps moving, hit back: ...Nd4 attacks her and eyes c2.",
        "contrast": "Same start as Queen to h5, but White's queen moves a third time, to b3, and lines up with the bishop against f7. Instead of defending, you hit back with ...Nd4. If the bishop grabs f7 now, it gets trapped."
      },
      {
        "name": "Queen to f3 – 3.Qf3",
        "pgn": "1.e4 {In this course you meet 1.e4 with ...e5, where the cheap tricks live.} e5 {Your pawn takes a share of the centre and opens lines for your queen and bishop.} 2.Bc4 {The bishop aims straight at f7, the square only your king guards. [%cal Rc4f7]} Nc6 {The knight comes out towards the centre and guards e5. [%cal Bc6e5]} 3.Qf3 {The queen joins the bishop: Qxf7 would be checkmate, Scholar's mate down the f-file. A careless ...d6?? loses at once to 4.Qxf7#. [%cal Rf3f7,Bc4f7] [%csl Rf7]} Nf6 {The knight blocks the f-file, so the queen no longer sees f7, and it comes out at the same time. You stopped the trick, and the game is level. The plan from here: bring out your other bishop, castle, and kick White's queen whenever a move also brings out a piece.}",
        "family": "queen-f3",
        "keyIdea": "Against Qf3 and Bc4, block the f-file with ...Nf6.",
        "contrast": "Here the bishop comes out before the queen, and the queen aims at f7 down the f-file from f3 instead of from h5. One move, ...Nf6, blocks the file and brings out a piece."
      },
      {
        "name": "Fool's mate – 1.f3 and 2.g4",
        "pgn": "1.f3 {A weak first move: the pawn on f2 used to shield White's king along the diagonal from h4. Reply with the move this course plays against 1.e4, not your Caro-Kann move. [%cal Rh4e1]} e5 {Your pawn takes a share of the centre and opens lines for your queen and bishop.} 2.g4 {A blunder: White's king is wide open, and no pawn can step in front of it anymore. Find the move that ends the game. [%csl Re1]} Qh4# {Checkmate! Your queen checks along the diagonal, and White can't block it, take your queen, or move the king. This is Fool's mate, the fastest mate in chess. Watch your own king too: 1.e4 f6? 2.d4 g5?? 3.Qh5# is the same mistake made by Black. Never push your f- and g-pawns early. [%cal Rh4e1]}",
        "family": "fools-mate",
        "keyIdea": "When White pushes `f3` and `g4`, ...Qh4# ends the game. Never push your own f- and g-pawns early.",
        "contrast": "The only line where White doesn't bring the queen out. White pushes the f- and g-pawns instead, and your queen mates on move two. The same mate can happen to you if you push your own f- and g-pawns."
      }
    ]
  },
  {
    "id": "traps-white",
    "name": "Traps as White",
    "level": "traps",
    "side": "white",
    "eco": "A40",
    "summary": "Some players answer 1.d4 with the Englund Gambit, 1...e5: Black gives away a pawn to set traps. You take the pawn and guard it with Nf3 and 4.Bf4, the London's own move. Black's queen then checks and grabs b2, and two short lines show Black's next trick and the calm answer that leaves you clearly better.",
    "ideas": [
      "Take the gambit pawn and guard it: Nf3 and Bf4, the London's own bishop move, both protect e5.",
      "When ...Qb4+ checks, block with Bd2: the bishop escapes from f4 and attacks the queen at the same time.",
      "After ...Qxb2, bring out the knight with Nc3, not the bishop to c3: the bishop must stay on d2 to guard c1.",
      "Black's queen is far from home on b2. Moves that attack her gain you time to bring out your pieces."
    ],
    "map": {
      "question": "Black gave up a pawn, then took b2 with the queen. What is Black's next trick?",
      "families": [
        {
          "id": "pin",
          "name": "Pin the knight – 6...Bb4",
          "moves": "1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7 4.Bf4 Qb4+ 5.Bd2 Qxb2 6.Nc3 Bb4",
          "text": "Black's bishop pins your knight on c3 and attacks it a second time. Hit the queen first with Rb1, so Black has to look after her. [%cal Rb4c3,Ga1b1]"
        },
        {
          "id": "jump",
          "name": "Jump at c2 – 6...Nb4",
          "moves": "1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7 4.Bf4 Qb4+ 5.Bd2 Qxb2 6.Nc3 Nb4",
          "text": "Black's knight heads for c2, where ...Nxc2+ would fork your king and rook. Guard c2 with Nd4, then chase the queen with Rb1. [%cal Rb4c2,Gf3d4]"
        }
      ]
    },
    "lines": [
      {
        "name": "Englund Gambit – 6...Bb4",
        "pgn": "1.d4 {Your usual first move.} e5 {The Englund Gambit: Black offers a pawn, hoping you fall into a trap. Taking it is fine, as long as you know the tricks.} 2.dxe5 {You win a pawn. Now hold on to it.} Nc6 {The knight attacks your pawn on e5. [%cal Rc6e5]} 3.Nf3 {Your knight guards e5 and comes out at the same time. [%cal Bf3e5]} Qe7 {The queen adds a second attacker on e5, and from e7 she can jump to b4 with check. [%cal Re7e5]} 4.Bf4 {The London's own move: the bishop comes out and guards e5 a second time. But with the bishop gone from c1, nothing guards b2. [%cal Bf4e5]} Qb4+ {Check! The queen also attacks your bishop on f4 and the pawn on b2. [%cal Rb4e1,Rb4f4,Rb4b2]} 5.Bd2 {The bishop steps back to block the check, and it attacks the queen too. [%cal Rd2b4]} Qxb2 {Black grabs b2 and attacks your rook on a1. Here comes the trap: 6.Bc3?? hits the queen, but runs into 6...Bb4! 7.Qd2 Bxc3 8.Qxc3 Qc1#. [%cal Rb2a1,Rb2c1]} 6.Nc3 {The knight comes out, and with b1 empty your queen now guards the rook on a1. Your bishop stays on d2 and guards c1, so Black's queen can't mate you there. [%cal Bd1a1,Bd2c1]} Bb4 {The bishop pins your knight to the bishop behind it. Your knight is attacked twice and guarded once, so ...Bxc3 is coming. Before you defend, look at Black's queen. [%cal Rb4c3,Rb2c3]} 7.Rb1 {The rook attacks Black's queen, which has few squares left, so Black has to look after her before grabbing your knight. Your pieces are coming out fast while Black's queen is far from home: you're clearly better. The plan from here: keep developing with threats. If the queen runs to a3, Nd5 jumps in, hitting the bishop on b4 and eyeing c7 for a fork. Then castle. [%cal Rb1b2]}",
        "family": "pin",
        "keyIdea": "Against the pin ...Bb4, attack the queen with Rb1 instead of defending the knight.",
        "contrast": "Black's bishop pins your knight on c3 and attacks it twice. Instead of defending it, you attack the queen with Rb1, and Black has to look after her first."
      },
      {
        "name": "Englund Gambit – 6...Nb4",
        "pgn": "1.d4 {Your usual first move.} e5 {The Englund Gambit: Black offers a pawn, hoping you fall into a trap. Taking it is fine, as long as you know the tricks.} 2.dxe5 {You win a pawn. Now hold on to it.} Nc6 {The knight attacks your pawn on e5. [%cal Rc6e5]} 3.Nf3 {Your knight guards e5 and comes out at the same time. [%cal Bf3e5]} Qe7 {The queen adds a second attacker on e5, and from e7 she can jump to b4 with check. [%cal Re7e5]} 4.Bf4 {The London's own move: the bishop comes out and guards e5 a second time. But with the bishop gone from c1, nothing guards b2. [%cal Bf4e5]} Qb4+ {Check! The queen also attacks your bishop on f4 and the pawn on b2. [%cal Rb4e1,Rb4f4,Rb4b2]} 5.Bd2 {The bishop steps back to block the check, and it attacks the queen too. [%cal Rd2b4]} Qxb2 {Black grabs b2 and attacks your rook on a1. Here comes the trap: 6.Bc3?? hits the queen, but runs into 6...Bb4! 7.Qd2 Bxc3 8.Qxc3 Qc1#. [%cal Rb2a1,Rb2c1]} 6.Nc3 {The knight comes out, and with b1 empty your queen now guards the rook on a1. Your bishop stays on d2 and guards c1, so Black's queen can't mate you there. [%cal Bd1a1,Bd2c1]} Nb4 {The knight jumps toward c2. Your pawn there is attacked twice, by the knight and the queen, and guarded only by your queen: ...Nxc2+ would fork your king and rook. A natural move like 7.e4?? loses to exactly that. [%cal Rb4c2,Rb2c2]} 7.Nd4 {The knight guards c2, so the fork is off. Your pieces are coming out fast while Black's queen is far from home: you're clearly better. The plan from here: Rb1 to chase the queen, then move your e-pawn, bring out your other bishop, and castle. [%cal Bd4c2,Ga1b1]}",
        "family": "jump",
        "keyIdea": "Against ...Nb4, guard c2 with Nd4, so the knight can't fork your king and rook.",
        "contrast": "Here Black's knight, not the bishop, comes to b4. It aims at c2 to fork your king and rook, so you guard c2 with Nd4 first. Chasing the queen with Rb1 comes next."
      }
    ]
  },
  {
    "id": "caro-kann",
    "name": "Caro-Kann Defense",
    "level": "advanced",
    "side": "black",
    "eco": "B10–B19",
    "summary": "A rock-solid reply to 1.e4: ...c6 prepares ...d5, which attacks White's centre at once, and Black keeps a healthy pawn structure that often pays off in the endgame. The lines differ in how White deals with the attack on e4.",
    "ideas": [
      "1...c6 prepares 2...d5: Black attacks White's pawn on e4 at once, with the c6-pawn as back-up. How White deals with that attack decides the line.",
      "Unlike the French (1...e6), the c8-bishop isn't shut in from the start. When it can, it comes out to ...Bf5 or ...Bg4 before ...e6; in the Panov and the Fantasy, ...e6 comes first and the bishop waits.",
      "...e6 arrives in every line: it guards d5 and opens the road for the f8-bishop. What changes is only when it comes."
    ],
    "map": {
      "question": "Black attacks White's `e4` with ...d5. What does White do about it?",
      "families": [
        {
          "id": "defend",
          "name": "Defend it – 3.Nc3",
          "moves": "1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4",
          "text": "White guards e4 with a knight (3.Nc3, or 3.Nd2 – same idea), Black takes anyway, and the centre opens up. Black gets the bishop out to ...Bf5 before ...e6 and keeps a sound pawn structure, while White keeps a bit more space. [%cal Gc8f5]"
        },
        {
          "id": "push",
          "name": "Push past it – 3.e5",
          "moves": "1.e4 c6 2.d4 d5 3.e5",
          "text": "The centre locks and White gains space. Black gets the bishop out to ...Bf5, plays ...e6, then hits d4 – the base of White's pawn chain – with ...c5. [%cal Gc8f5,Gc6c5] [%csl Yd4]"
        },
        {
          "id": "trade",
          "name": "Trade it – 3.exd5 cxd5",
          "moves": "1.e4 c6 2.d4 d5 3.exd5 cxd5",
          "text": "The centre pawns swap off, and Black's knight comes to c6 to press on d4, White's last centre pawn. If White adds `c4` (the Panov), the pawn on d4 ends up isolated – no White pawns on the files next to it; if not (the Exchange), the d-pawns stay face to face and the game stays calm. [%cal Gb8c6] [%csl Yd4]"
        },
        {
          "id": "prop",
          "name": "Prop it up – 3.f3",
          "moves": "1.e4 c6 2.d4 d5 3.f3",
          "text": "White guards e4 with a pawn, so if Black takes on e4, a pawn takes back and White keeps a pawn in the centre. The cost: the g1-knight loses f3, and White's kingside is a little looser. Black answers with ...e6 and ...Bb4, then takes on e4 and hits d4 with ...c5. [%cal Bf3e4,Ge7e6,Gf8b4]"
        },
        {
          "id": "no-d4",
          "name": "Don't play `d4` – 2.Nc3 d5 3.Nf3",
          "moves": "1.e4 c6 2.Nc3 d5 3.Nf3",
          "text": "White develops both knights and keeps the d-pawn back, so there is no big centre to hit. Black pins the f3-knight with ...Bg4, trades it off, and puts the pawns on light squares. [%cal Gc8g4]"
        }
      ]
    },
    "lines": [
      {
        "name": "Classical Variation (4...Bf5)",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.d4 {White takes the centre with two pawns.} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.Nc3 {White defends e4 with the knight. 3.Nd2 does the same job and usually leads to the same position. [%cal Bc3e4]} dxe4 {Black trades the d-pawn for White's e-pawn, and the centre opens up.} 4.Nxe4 {The knight takes back. White keeps a little more space, thanks to the pawn on d4.} Bf5 {The bishop gets out before the e-pawn moves and shuts it in. It also hits the knight on e4. [%cal Rf5e4]} 5.Ng3 {The knight steps away and attacks the bishop in return. [%cal Rg3f5]} Bg6 {The bishop drops back but keeps its open diagonal.} 6.h4 {White threatens `h5`: the bishop on g6 would be attacked with no safe square left. [%cal Rh4h5]} h6 {Giving the bishop a retreat square on h7. [%cal Gg6h7]} 7.Nf3 {The knight wants to jump to e5, where it would hit the bishop on g6. [%cal Gf3e5]} Nd7 {The knight covers e5, so if White's knight jumps there, Black can take it. [%cal Bd7e5]} 8.h5 {The pawn attacks the bishop again. [%cal Rh5g6]} Bh7 {The bishop uses the square that ...h6 made for it.} 9.Bd3 {White offers to trade bishops. [%cal Rd3h7]} Bxd3 10.Qxd3 {The queen takes back. White's next steps: develop the c1-bishop and castle queenside.} e6 {Only now does the e-pawn move: the c8-bishop got out before it could be shut in.} 11.Bd2 {White gets ready to castle queenside. [%cal Ge1c1]} Ngf6 12.O-O-O {White's king goes queenside, and the pawns on d4 and h5 give White a bit more space.} Be7 {Black is ready to castle, usually kingside. Black's pawns have no weaknesses, and ...c5 later hits White's pawn on d4. [%cal Ge8g8,Gc6c5]}",
        "family": "defend",
        "keyIdea": "Get the bishop out to ...Bf5 before ...e6, and give it a home on h7 when White's h-pawn chases it.",
        "contrast": "Unlike the Advance lines, the centre opens: Black swaps the d-pawn for White's e-pawn and gets a sound structure with no weak pawns. The price is a little less space, and White uses the h-pawn to harass Black's bishop. Compare the Exchange, where pawns are traded too but Black keeps a pawn on d5."
      },
      {
        "name": "Advance Variation – Short System (5.Be2)",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.d4 {White takes the centre with two pawns.} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.e5 {The Advance: White pushes past and locks the centre. The pawn on e5 grabs space and keeps Black's knight off f6. [%cal Re5f6]} Bf5 {The bishop gets out before ...e6 shuts it in.} 4.Nf3 {The knight supports the pawns on d4 and e5. [%cal Bf3d4,Bf3e5]} e6 {Now ...e6 is safe, because the bishop is already outside its pawns. The pawn backs up d5. [%cal Be6d5]} 5.Be2 {The Short System: White simply develops and gets ready to castle.} c5 {The key pawn strike: ...c5 hits the pawn on d4. That pawn is the base of White's pawn chain – it holds up the pawn on e5. [%cal Rc5d4,Bd4e5]} 6.Be3 {White adds a defender to d4. [%cal Be3d4]} cxd4 {Black trades on d4, so White's pawn on e5 loses its pawn support. [%csl Ye5]} 7.Nxd4 {The knight takes back and now eyes the bishop on f5. [%cal Rd4f5]} Ne7 {The knight guards the bishop, so Nxf5 can be met by ...Nxf5 without damage to Black's pawns. [%cal Be7f5]} 8.O-O Nbc6 {Black has caught up in development. The knight hits both the knight on d4 and the pawn on e5, which no White piece defends. [%cal Rc6d4,Rc6e5]}",
        "family": "push",
        "keyIdea": "Bishop out to ...Bf5, then ...e6 and ...c5 to hit d4, the base of White's pawn chain.",
        "contrast": "Unlike the Classical, the centre stays locked and White keeps extra space. Here White develops quietly, so Black has time for ...c5 and piece pressure on d4 and e5. In the Van der Wiel, White chases the bishop with pawns instead."
      },
      {
        "name": "Advance – Van der Wiel Attack (4.Nc3 e6 5.g4)",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.d4 {White takes the centre with two pawns.} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.e5 {The Advance: White pushes past and locks the centre. The pawn on e5 grabs space and keeps Black's knight off f6. [%cal Re5f6]} Bf5 {The bishop gets out before ...e6 shuts it in.} 4.Nc3 {White develops the knight and gets ready to chase the bishop with pawns.} e6 {Now ...e6 is safe, because the bishop is already outside its pawns. The pawn backs up d5. [%cal Be6d5]} 5.g4 {The Van der Wiel: White's kingside pawns chase the bishop. [%cal Rg4f5]} Bg6 {The bishop steps back and keeps its open diagonal.} 6.Nge2 {White plans `h4` and `h5` to hunt the bishop, and the knight can jump to f4 to help. [%cal Gh2h4,Ge2f4]} c5 {When White attacks on the side of the board, strike back in the centre. ...c5 hits d4, the base of White's pawn chain. [%cal Rc5d4]} 7.h4 {White threatens `h5`, chasing the bishop off g6 with almost no good square left. [%cal Rh4h5]} h5 {Black puts a pawn on h5 first, so White can never push `h5`. White's h-pawn is blocked, and the pawn on g4 is under attack. [%cal Rh5g4]} 8.Nf4 {The knight attacks the bishop on g6 and the pawn on h5. [%cal Rf4g6,Rf4h5]} Bh7 {The bishop steps out of the knight's reach and keeps its diagonal.} 9.Nxh5 {White grabs the pawn on h5. The price: the knight has wandered to the edge of the board, far from the centre.} cxd4 {Black strikes in the centre while White is busy on the kingside. Next comes ...Nc6, and Black's quick development makes up for the pawn. [%cal Gb8c6]}",
        "family": "push",
        "keyIdea": "Meet White's g- and h-pawn attack with ...c5 in the centre, and stop White's `h5` with ...h5.",
        "contrast": "Same locked centre as the Short System, but White throws the g- and h-pawns at the bishop instead of developing quietly. Black tucks the bishop away on h7, strikes in the centre with ...c5, and lets the h-pawn go in return for quick development."
      },
      {
        "name": "Exchange Variation",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.d4 {White takes the centre with two pawns.} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.exd5 {White trades pawns in the centre.} cxd5 {Black takes back towards the centre. The d-pawns now face each other and neither side has a weak pawn: a calm, balanced structure.} 4.Bd3 {The bishop covers f5, so Black's bishop can't come out there without being traded. [%cal Rd3f5]} Nc6 {Developing and putting pressure on d4. [%cal Rc6d4]} 5.c3 {A pawn now supports d4. [%cal Bc3d4]} Nf6 6.Bf4 {White's other bishop takes an active diagonal.} Bg4 {Out comes the c8-bishop before the e-pawn shuts it in, and it attacks the queen on d1. [%cal Rg4d1]} 7.Qb3 {The queen steps away and attacks the pawn on b7. [%cal Rb3b7]} Qd7 {The queen guards b7. [%cal Bd7b7]} 8.Nd2 e6 {Now ...e6 is fine: the bishop is already out. The pawn backs up d5. [%cal Be6d5]} 9.Ngf3 {The knight eyes e5, a strong square in Black's half. [%cal Gf3e5]} Bxf3 {Black's centre pawns stand on light squares (d5, e6), which makes this bishop the less useful one in the long run. So Black happily trades it for a knight.} 10.Nxf3 Bd6 {Black challenges White's active bishop, offering a trade. The long-term plan is the 'minority attack': ...b5 and ...b4 against the pawn on c3, using two queenside pawns to break up White's three. [%cal Rd6f4,Gb7b4] [%csl Yc3]}",
        "family": "trade",
        "keyIdea": "Calm and balanced: get the bishop out to ...Bg4 before ...e6, then aim for ...b5 and ...b4.",
        "contrast": "Unlike the Panov, White doesn't play `c4`, so the d-pawns stay face to face and nobody has a weak pawn. Black's c8-bishop gets out freely, and the long-term plan is the 'minority attack': ...b5 and ...b4 against the pawn on c3, two queenside pawns against White's three."
      },
      {
        "name": "Panov-Botvinnik Attack",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.d4 {White takes the centre with two pawns.} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.exd5 {White trades pawns in the centre.} cxd5 {Black takes back towards the centre.} 4.c4 {The Panov: White attacks d5 and is willing to end up with an isolated pawn on d4 – a pawn with no friendly pawns on the files next to it. In return, White gets active pieces. [%cal Rc4d5]} Nf6 {Developing and defending d5. [%cal Bf6d5]} 5.Nc3 {White piles up on d5. [%cal Rc3d5,Rc4d5]} e6 {The pawn backs up d5. It shuts in the c8-bishop for now, but holding d5 matters more here. [%cal Be6d5]} 6.Nf3 Be7 7.cxd5 {White trades on d5. The pawn on d4 is now isolated: no White pawns are left on the c- or e-file to protect it. [%csl Yd4]} Nxd5 {The knight blockades: it sits right in front of the isolated pawn, where no White pawn can ever chase it away. [%csl Yd5]} 8.Bd3 {White's pieces aim at Black's kingside. Attacking chances are what White gets in return for the isolated pawn. [%cal Gd3h7]} Nc6 {Developing and putting pressure on d4. [%cal Rc6d4]} 9.O-O O-O 10.Re1 {The rook lines up against the pawn on e6. Black's plan: ...Bf6 to hit d4, keep a piece on d5, and trade pieces – the fewer pieces left, the weaker the isolated pawn. [%cal Re1e6,Ge7f6] [%csl Yd4]}",
        "family": "trade",
        "keyIdea": "White takes an isolated d-pawn for active play: blockade it with a knight on d5 and trade pieces.",
        "contrast": "Unlike the Exchange, White plays `c4` and ends up with an isolated pawn on d4 – a pawn with no friendly pawns on the files next to it. That gives White active pieces and attacking chances now, but it is a weakness in an endgame. So Black parks a knight on d5, right in front of it, and trades pieces."
      },
      {
        "name": "Two Knights Variation",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.Nc3 {White develops and guards e4, keeping the d-pawn at home for now. [%cal Bc3e4]} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.Nf3 {The Two Knights: White develops fast and skips `d4`, so there is no big pawn centre to attack.} Bg4 {The bishop gets out before the e-pawn moves, and it pins the knight on f3: if the knight moves, Black takes the queen on d1. [%cal Rg4d1]} 4.h3 {White asks the bishop to decide: take the knight or retreat. [%cal Rh3g4]} Bxf3 {Black gives up the bishop for the knight. In return, Black gets an easy, solid set-up.} 5.Qxf3 {White now has both bishops. They like open lines, so Black wants to keep the centre closed.} e6 {With the light-squared bishop gone, Black puts pawns on light squares (c6, d5, e6), so they guard the squares the bishop used to cover. [%csl Yc6,Yd5,Ye6]} 6.d3 {A pawn supports e4, and the c1-bishop can now come out. [%cal Bd3e4]} Nf6 7.Bd2 {White develops and keeps the option of castling queenside. [%cal Ge1c1]} Nbd7 {Black only needs to develop the f8-bishop and castle, and Black's pawns have no weaknesses. White's usual plan is `g4`, grabbing space on the kingside.}",
        "family": "no-d4",
        "keyIdea": "Pin with ...Bg4, trade it for the f3-knight, then put your pawns on light squares.",
        "contrast": "Unlike every other line, White never plays `d4`, so there is no big pawn centre to attack. Instead Black swaps the light-squared bishop for the f3-knight and builds a solid wall of pawns on c6, d5 and e6."
      },
      {
        "name": "Fantasy / Maróczy Variation (3.f3)",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.d4 {White takes the centre with two pawns.} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.f3 {The Fantasy: White props up e4 with a pawn, so if Black takes on e4, a pawn takes back and White keeps a pawn in the centre. The price: the g1-knight loses f3, its best square. [%cal Bf3e4]} e6 {Solid: ...e6 backs up d5 and prepares ...Bb4. The c8-bishop has to wait, because White's pawns on e4 and f3 cover f5 and g4. [%cal Be6d5,Gf8b4]} 4.Nc3 {The knight adds a second defender to e4. [%cal Bc3e4]} Bb4 {The pin: the knight can't move without exposing White's king, so it no longer really defends e4. [%cal Rb4e1]} 5.a3 {White asks the bishop: take the knight or retreat? [%cal Ra3b4]} Bxc3+ {Black removes a defender of e4, and White's c-pawns will be doubled – two pawns on one file. [%csl Ye4]} 6.bxc3 {White takes back towards the centre. Now only the pawn on f3 guards e4. [%cal Bf3e4]} dxe4 {Black takes on e4, opening lines while White's kingside pieces are still at home.} 7.Qe2 {White doesn't take back at once: the queen attacks e4, ready to win the pawn back. [%cal Re2e4]} c5 {Black hits White's weakened centre at d4 instead of clinging to the extra pawn. And if White ever takes back on e4 with the f-pawn, ...e5 strikes while White's king is still in the centre. [%cal Rc5d4]}",
        "family": "prop",
        "keyIdea": "Pin the c3-knight with ...Bb4, take on e4, then hit d4 with ...c5.",
        "contrast": "Unlike the Classical, White defends e4 with a pawn (`f3`) rather than a piece, which loosens White's kingside. Here ...e6 comes first and the f8-bishop does the work: ...Bb4 pins the knight and trades it, doubling White's c-pawns. Then Black opens the centre while White's king is still on e1."
      }
    ]
  },
  {
    "id": "kings-indian",
    "name": "King's Indian Defense",
    "level": "advanced",
    "side": "black",
    "eco": "E60–E99",
    "summary": "A fighting defence to 1.d4. Black lets White build a big pawn centre, castles behind the bishop on g7, and then hits back with ...e5 or ...c5 – often leading to races on opposite wings.",
    "ideas": [
      "The setup never changes: ...Nf6, ...g6, ...Bg7, ...d6 and ...O-O. Black lets White take the centre on purpose, to hit it later.",
      "Hit back at the centre with a pawn: ...e5 or ...c5 against the pawn on d4, or ...b5 against the pawn on c4.",
      "The bishop on g7 is Black's best piece: it guards the castled king and aims down the long diagonal at d4 and b2. Don't swap it off lightly.",
      "When White answers ...e5 by locking the centre with `d5`, each side attacks where its pawns point: Black on the kingside with ...f5, White on the queenside with `c5` and `b4`."
    ],
    "map": {
      "question": "Black lets White build a big centre and hits it later. How does White use it?",
      "families": [
        {
          "id": "classical",
          "name": "Develop normally – 5.Nf3 and 6.Be2",
          "moves": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5",
          "text": "The Classical: White just develops and gets ready to castle. Black's ...e5 hits d4, and sooner or later White must choose: lock the centre with `d5` and race on opposite wings, or trade on e5 and swap queens. [%cal Re5d4,Gd4d5]"
        },
        {
          "id": "samisch",
          "name": "Reinforce the centre, attack your king – 5.f3",
          "moves": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3",
          "text": "The pawn on f3 props up e4 and keeps Black's knight off g4. White follows with Be3, Qd2 and a pawn storm with `h4`, so Black must hit back fast on the queenside with ...b5. [%cal Bf3e4,Gh2h4,Gb7b5]"
        },
        {
          "id": "four-pawns",
          "name": "The biggest possible centre – 5.f4",
          "moves": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4",
          "text": "Four pawns side by side make a huge centre, but they are far ahead of White's pieces and hard to keep guarded. Black strikes at the base, the pawn on d4, with ...c5 as soon as possible. [%cal Gc7c5] [%csl Yd4]"
        },
        {
          "id": "averbakh",
          "name": "Make ...e5 awkward – 6.Bg5",
          "moves": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5",
          "text": "Once the pawn on e7 moves, the bishop on g5 pins the knight on f6 to the queen, which makes ...e5 awkward. So Black strikes at d4 with ...c5 instead. [%cal Rg5d8,Gc7c5]"
        },
        {
          "id": "fianchetto",
          "name": "Quiet: White fianchettoes too – 5.g3",
          "moves": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.g3",
          "text": "White holds back `e4` and puts the bishop on g2, behind the pawn on g3 – a mirror of Black's bishop on g7. The game is slower: Black still strikes with ...e5, then adds ...c6 and the queen on b6 to press on d4 and b2. [%cal Gf1g2,Ge7e5]"
        }
      ]
    },
    "lines": [
      {
        "name": "Classical – Mar del Plata (9.Ne1)",
        "pgn": "1.d4 Nf6 2.c4 g6 {Preparing ...Bg7.} 3.Nc3 Bg7 {From g7 the bishop guards Black's king and aims at the centre.} 4.e4 {White takes the whole centre with pawns on c4, d4 and e4. Black allows it on purpose, planning to hit it later. [%csl Yc4,Yd4,Ye4]} d6 {Guards e5, so White can't simply push `e5` to chase the knight. [%cal Bd6e5]} 5.Nf3 O-O 6.Be2 {The Classical: White simply develops and gets ready to castle.} e5 {The key strike, backed by the pawn on d6: the pawn hits d4. Sooner or later White must defend it, trade it, or push past with `d5`. [%cal Re5d4,Bd6e5]} 7.O-O {White castles and leaves the pawns facing each other: the knight and the queen guard the pawn on d4. [%cal Bf3d4,Bd1d4]} Nc6 {A second attacker on d4, asking White what to do about the pawn. [%cal Rc6d4]} 8.d5 {White pushes past, gaining space and kicking the knight. With the centre locked, a race begins: Black attacks the kingside, White the queenside. [%cal Rd5c6]} Ne7 {The knight steps back toward the kingside, where Black's attack will come with ...f5. [%cal Gf7f5]} 9.Ne1 {The knight heads for d3 to support the `c5` push, and makes room for `f3` to hold the pawn on e4. [%cal Ge1d3,Gc4c5]} Nd7 {Clears the f-pawn's path for ...f5. The knight also watches c5, slowing White's push. [%cal Gf7f5] [%csl Yc5]} 10.Be3 {The bishop develops and adds support for the `c5` push. [%cal Be3c5]} f5 {Black hits the pawn on e4: the kingside attack starts. [%cal Rf5e4]} 11.f3 {White props up the pawn on e4 with another pawn, so a pawn stays on e4 even after a trade. [%cal Bf3e4]} f4 {Gains kingside space and kicks the bishop on e3. Then ...g5 and ...g4 follow, to break open the pawns in front of White's king. [%cal Rf4e3,Gg6g4]} 12.Bf2 {The bishop steps back but still eyes c5, backing up White's queenside push. [%cal Bf2c5]} g5 {The famous pawn storm, heading for ...g4. Meanwhile White prepares `c5` on the queenside – it's a race! [%cal Gg5g4,Rc4c5]}",
        "family": "classical",
        "keyIdea": "After `d5` locks the centre it's a race: Black storms the kingside with ...f5-f4 and ...g5-g4, White pushes `c5`.",
        "contrast": "White castles and only locks the centre with 8.d5 after ...Nc6, then spends a move on Ne1 to prepare `f3` and `c5`. Unlike the Bayonet's quick 9.b4, that gives Black time for the classic kingside storm with ...f5, ...f4 and ...g5."
      },
      {
        "name": "Classical – Bayonet Attack (9.b4)",
        "pgn": "1.d4 Nf6 2.c4 g6 {Preparing ...Bg7.} 3.Nc3 Bg7 {From g7 the bishop guards Black's king and aims at the centre.} 4.e4 {White takes the whole centre with pawns on c4, d4 and e4. Black allows it on purpose, planning to hit it later. [%csl Yc4,Yd4,Ye4]} d6 {Guards e5, so White can't simply push `e5` to chase the knight. [%cal Bd6e5]} 5.Nf3 O-O 6.Be2 {The Classical: White simply develops and gets ready to castle.} e5 {The key strike, backed by the pawn on d6: the pawn hits d4. Sooner or later White must defend it, trade it, or push past with `d5`. [%cal Re5d4,Bd6e5]} 7.O-O {White castles and leaves the pawns facing each other: the knight and the queen guard the pawn on d4. [%cal Bf3d4,Bd1d4]} Nc6 {A second attacker on d4, asking White what to do about the pawn. [%cal Rc6d4]} 8.d5 {White pushes past, gaining space and kicking the knight. With the centre locked, a race begins: Black attacks the kingside, White the queenside. [%cal Rd5c6]} Ne7 {The knight steps back toward the kingside, where Black's attack will come with ...f5. [%cal Gf7f5]} 9.b4 {The Bayonet: White starts the queenside race at once. The pawn on b4 backs up `c5`, which will open lines against Black's queenside. [%cal Gc4c5,Bb4c5]} Nh5 {The knight jumps to the edge to clear the f-pawn's path for ...f5. [%cal Gf7f5]} 10.Re1 {The rook frees f1, so the bishop on e2 has a safe square to drop back to if Black's knight attacks it. [%cal Ge2f1]} f5 {Black hits the pawn on e4: the kingside counterattack is under way. [%cal Rf5e4]} 11.Ng5 {Two ideas: the bishop on e2 now hits the knight on h5, and the knight on g5 eyes e6, a square ...f5 weakened. [%cal Re2h5,Rg5e6]} Nf6 {The knight steps out of the bishop's line and returns to the centre, adding pressure on the pawn on e4. [%cal Rf6e4]}",
        "family": "classical",
        "keyIdea": "White starts the queenside race at once with 9.b4; Black's ...Nh5 clears the way for ...f5.",
        "contrast": "The same as the Mar del Plata until move 9, but White skips Ne1 and pushes 9.b4 to prepare `c5` straight away. Black's knight goes to h5 instead of d7, which clears the f-pawn's path for ...f5 just as fast."
      },
      {
        "name": "Petrosian System (7.d5)",
        "pgn": "1.d4 Nf6 2.c4 g6 {Preparing ...Bg7.} 3.Nc3 Bg7 {From g7 the bishop guards Black's king and aims at the centre.} 4.e4 {White takes the whole centre with pawns on c4, d4 and e4. Black allows it on purpose, planning to hit it later. [%csl Yc4,Yd4,Ye4]} d6 {Guards e5, so White can't simply push `e5` to chase the knight. [%cal Bd6e5]} 5.Nf3 O-O 6.Be2 {The Classical: White simply develops and gets ready to castle.} e5 {The key strike, backed by the pawn on d6: the pawn hits d4. Sooner or later White must defend it, trade it, or push past with `d5`. [%cal Re5d4,Bd6e5]} 7.d5 {The Petrosian: White locks the centre at once, before castling, and plans to expand on the queenside with `b4` and `c5`. [%cal Gb2b4,Gc4c5]} a5 {Slows White's plan: now `b4` can be met by ...axb4. [%cal Ra5b4]} 8.Bg5 {Pins the knight: it can't move without exposing the queen behind it. That makes ...f5 hard to prepare, since the knight has to leave f6 first. [%cal Rg5d8]} h6 {Asking the bishop to decide: trade itself for the knight, or step back. [%cal Rh6g5]} 9.Bh4 {White keeps the pin. [%cal Rh4d8]} Na6 {Later this knight goes to c5, an outpost – a square where no White pawn can easily chase it away. From c5 it will also hit the pawn on e4. [%cal Ga6c5] [%csl Yc5]} 10.Nd2 {The knight steps back to guard the pawn on e4. Black's knight on f6 is still pinned, though. [%cal Bd2e4,Rh4d8]} Qe8 {The queen steps out of the pin, so the knight on f6 can move – usually to h7 – and make way for ...f5. [%cal Gf6h7,Gf7f5]}",
        "family": "classical",
        "keyIdea": "White locks the centre at once with 7.d5; ...a5 slows `b4`, so a knight can settle on c5.",
        "contrast": "Unlike the Mar del Plata and Bayonet, White locks the centre with 7.d5 before castling and before ...Nc6. So the knight from b8 heads for c5 via a6 instead of going to the kingside, and the Bg5 pin must be broken with ...h6 and ...Qe8 before ...f5."
      },
      {
        "name": "Exchange Variation (7.dxe5)",
        "pgn": "1.d4 Nf6 2.c4 g6 {Preparing ...Bg7.} 3.Nc3 Bg7 {From g7 the bishop guards Black's king and aims at the centre.} 4.e4 {White takes the whole centre with pawns on c4, d4 and e4. Black allows it on purpose, planning to hit it later. [%csl Yc4,Yd4,Ye4]} d6 {Guards e5, so White can't simply push `e5` to chase the knight. [%cal Bd6e5]} 5.Nf3 O-O 6.Be2 {The Classical: White simply develops and gets ready to castle.} e5 {The key strike: the pawn hits d4. Sooner or later White must defend it, trade it, or push past with `d5`. [%cal Re5d4]} 7.dxe5 {White trades in the centre, and the queens can come off next. White hopes for a small, safe edge in a quiet game.} dxe5 {Taking back keeps a Black pawn on e5. Now the queens face each other on the open d-file.} 8.Qxd8 Rxd8 {With the queens gone, neither king is in danger. The fight is now about good squares for the pieces.} 9.Bg5 {Pins the knight on f6 to the rook on d8, and Nd5 next would attack it a second time. [%cal Rg5d8,Gc3d5]} Re8 {The rook leaves the pin and guards the pawn on e5. Later a knight can use d4 – a hole, since no White pawn can easily attack it. [%cal Be8e5] [%csl Yd4]}",
        "family": "classical",
        "keyIdea": "Queens come off early; Black is comfortable, keeps the pawn on e5 guarded and eyes the d4 hole.",
        "contrast": "Unlike the other Classical lines, White doesn't lock the centre: 7.dxe5 trades pawns and then queens. With no queens there is no race against the kings; the fight is about squares, and d4 is a hole – no White pawn can easily attack it – that suits Black's knights."
      },
      {
        "name": "Sämisch Variation – Panno (6...Nc6)",
        "pgn": "1.d4 Nf6 2.c4 g6 {Preparing ...Bg7.} 3.Nc3 Bg7 {From g7 the bishop guards Black's king and aims at the centre.} 4.e4 {White takes the whole centre with pawns on c4, d4 and e4. Black allows it on purpose, planning to hit it later. [%csl Yc4,Yd4,Ye4]} d6 {Guards e5, so White can't simply push `e5` to chase the knight. [%cal Bd6e5]} 5.f3 {The Sämisch: the pawn on f3 props up e4 and makes the centre rock solid. White plans Be3, Qd2 and a pawn storm against Black's king. [%cal Bf3e4,Gh2h4]} O-O 6.Be3 {Thanks to the pawn on f3, Black's knight can't use g4 to chase this bishop. [%cal Bf3g4]} Nc6 {The Panno: the knight hits d4, and Black prepares a pawn attack on the queenside, where it can open lines against White. [%cal Rc6d4]} 7.Nge2 {With f3 taken by a pawn, this knight develops to e2, where it guards d4. [%cal Be2d4]} a6 {A first step toward ...b5, but not enough on its own: after `cxb5` ...axb5 the knight on c3 could take the pawn on b5. [%cal Ba6b5,Rc3b5]} 8.Qd2 {The queen lines up behind the bishop. White's usual attack: Bh6 to trade off the bishop on g7, then `h4` and `h5` against Black's king. [%cal Ge3h6,Gh2h4]} Rb8 {The rook backs up the b-pawn, so ...b5 is ready. Black's counterplay must come fast, before White's attack does. [%cal Gb7b5]}",
        "family": "samisch",
        "keyIdea": "5.f3 makes the centre solid for a kingside attack, so Black hits back fast on the queenside with ...b5.",
        "contrast": "Like the Four Pawns, White pushes the f-pawn, but `f3` is solid, not ambitious: it guards the pawn on e4 and keeps Black's knight off g4. White plans Be3, Qd2 and a kingside attack, so Black starts queenside counterplay at once with ...Nc6, ...a6 and ...b5."
      },
      {
        "name": "Four Pawns Attack",
        "pgn": "1.d4 Nf6 2.c4 g6 {Preparing ...Bg7.} 3.Nc3 Bg7 {From g7 the bishop guards Black's king and aims at the centre.} 4.e4 {White takes the whole centre with pawns on c4, d4 and e4. Black allows it on purpose, planning to hit it later. [%csl Yc4,Yd4,Ye4]} d6 {Guards e5, so White can't simply push `e5` to chase the knight. [%cal Bd6e5]} 5.f4 {The Four Pawns: White grabs as much of the centre as possible. It looks scary, but the pawns are far ahead of White's pieces and hard to keep guarded. [%csl Yc4,Yd4,Ye4,Yf4]} O-O 6.Nf3 {The knight develops and guards the pawn on d4. [%cal Bf3d4]} c5 {Strike at once: the pawn hits d4, the base of White's centre, before White's pieces catch up. [%cal Rc5d4]} 7.d5 {White pushes past and grabs even more space. Now the pawn on d5 is the one to challenge. [%csl Yd5]} e6 {Challenging d5 to open the e-file, where White's pawn on e4 will be exposed. [%cal Re6d5]} 8.Be2 exd5 9.cxd5 {White keeps the pawn on e4, but now no Black pawn stands in front of it on the e-file. [%csl Ye4]} Re8 {The rook and the knight both hit the pawn on e4, which only the knight on c3 guards. White usually pushes it at once or guards it again. [%cal Re8e4,Rf6e4,Bc3e4]}",
        "family": "four-pawns",
        "keyIdea": "Against the huge centre, hit d4 with ...c5 at once, then open the e-file against the pawn on e4.",
        "contrast": "Like the Sämisch, White pushes the f-pawn, but `f4` is ambitious: the pawns are overextended – pushed further than White's pieces can support. So Black strikes at d4 with ...c5 at once instead of ...e5, then opens the e-file. Unlike the Averbakh, White takes back on d5 with the c-pawn, so the pawn on e4 stays as a target."
      },
      {
        "name": "Fianchetto Variation",
        "pgn": "1.d4 Nf6 2.c4 g6 {Preparing ...Bg7.} 3.Nc3 Bg7 {From g7 the bishop guards Black's king and aims at the centre.} 4.Nf3 d6 {Guards e5, so White's knight on f3 can't safely jump there. [%cal Bd6e5]} 5.g3 {White fianchettoes too: the bishop goes to g2, behind the pawn on g3, mirroring Black's bishop on g7. A quiet, positional choice. [%cal Gf1g2]} O-O 6.Bg2 Nbd7 {The knight backs up ...e5. [%cal Bd7e5]} 7.O-O e5 {The usual strike: the pawn hits d4. [%cal Re5d4]} 8.e4 {White builds the big centre after all, with pawns on c4, d4 and e4.} c6 {Takes d5 away from White's pieces and prepares ...Qb6. [%cal Bc6d5,Gd8b6]} 9.h3 {A useful quiet move: it takes g4 away from Black's knight.} Qb6 {The queen hits d4 and b2 at once, so White must keep both guarded. [%cal Rb6d4,Rb6b2]}",
        "family": "fianchetto",
        "keyIdea": "Against the quiet fianchetto, Black still strikes with ...e5, then ...c6 and ...Qb6 press on d4 and b2.",
        "contrast": "The only line without 4.e4: White puts the bishop on g2 and builds the centre slowly, so neither side attacks early. Black still strikes with ...e5, but the plan is steady pressure – ...c6 and the queen on b6 against d4 and b2 – rather than a kingside race."
      },
      {
        "name": "Averbakh Variation (6.Bg5)",
        "pgn": "1.d4 Nf6 2.c4 g6 {Preparing ...Bg7.} 3.Nc3 Bg7 {From g7 the bishop guards Black's king and aims at the centre.} 4.e4 {White takes the whole centre with pawns on c4, d4 and e4. Black allows it on purpose, planning to hit it later. [%csl Yc4,Yd4,Ye4]} d6 {Guards e5, so White can't simply push `e5` to chase the knight. [%cal Bd6e5]} 5.Be2 {White develops the bishop first and holds back Nf3, keeping the f-pawn free to advance later.} O-O 6.Bg5 {The Averbakh. Once the pawn on e7 moves, the knight on f6 can't move without exposing the queen – a pin – which makes ...e5 awkward. [%cal Rg5d8]} c5 {So Black hits the centre with ...c5 instead, striking at d4 from the side. [%cal Rc5d4]} 7.d5 {White pushes past and grabs space. [%csl Yd5]} e6 {Challenging d5 to open the e-file. [%cal Re6d5]} 8.Qd2 {The queen backs up the bishop on g5, which now pins the knight on f6 to Black's queen. [%cal Bd2g5,Rg5d8]} exd5 9.exd5 {White takes back with the e-pawn, so the e-file is now fully open. Black's usual plans: ...Re8 on the open file, or ...Qb6 against b2. [%cal Gf8e8,Gd8b6]}",
        "family": "averbakh",
        "keyIdea": "6.Bg5 makes ...e5 awkward, so Black strikes with ...c5 instead and plays on the open e-file.",
        "contrast": "Unlike the Classical, White plays Be2 and Bg5 before Nf3, and the bishop makes ...e5 awkward. So Black strikes with ...c5, as in the Four Pawns, but here White takes back on d5 with the e-pawn and the e-file opens completely. Both this and the Four Pawns lead to Benoni-like play (the Benoni is another 1.d4 defence): White's pawn on d5 against Black's pawns on c5 and d6."
      }
    ]
  },
  {
    "id": "london",
    "name": "London System",
    "level": "advanced",
    "side": "white",
    "eco": "D02 / A46 / A48",
    "summary": "A reliable system for White: `d4`, Bf4, `e3`, `c3`, Nf3, Nbd2 and Bd3, then castle. You build the same setup against almost anything Black plays, so you learn plans instead of long move sequences.",
    "ideas": [
      "Your first two moves are always `d4` and Bf4: the bishop gets out before `e3` would shut it in behind your own pawn.",
      "When Black hits d4 with ...c5, build the pawn triangle: `e3` first, then `c3`. With pawns on c3 and e3 both guarding d4, your centre stays rock solid.",
      "With your bishop gone from c1, nothing guards b2. Keep an eye on it whenever Black's queen can reach b6.",
      "Don't trade off your bishop on f4 yourself. When Black challenges or chases it, step back and keep it."
    ],
    "map": {
      "question": "You always build the same setup. Black's choice decides your one adjustment.",
      "families": [
        {
          "id": "mirror",
          "name": "Black mirrors you – ...e6 and ...Bd6",
          "moves": "1.d4 d5 2.Bf4 Nf6 3.e3 c5 4.c3 Nc6 5.Nd2 e6 6.Ngf3 Bd6 7.Bg3 O-O 8.Bd3",
          "text": "Black copies your d- and e-pawns, which shuts in Black's own bishop on c8. Your adjustment: answer ...Bd6 with Bg3 and keep your bishop. Then pick a plan: Ne5 and `f4` to attack the king, or the `e4` break to open the centre. [%cal Gf3e5,Gf2f4,Ge3e4]"
        },
        {
          "id": "bishop-f5",
          "name": "Black's bishop comes out – 3...Bf5",
          "moves": "1.d4 d5 2.Bf4 Nf6 3.e3 Bf5",
          "text": "Black gets the bishop from c8 out before ...e6, so nothing guards the pawn on b7 any more. Your adjustment: `c4` instead of `c3`, then Qb3 to attack b7. [%cal Gc2c4,Gd1b3] [%csl Yb7]"
        },
        {
          "id": "queen-b6",
          "name": "Early attack – ...c5 and ...Qb6",
          "moves": "1.d4 d5 2.Bf4 c5 3.e3 Nc6 4.c3 Qb6",
          "text": "Black attacks at once: ...c5 hits d4, and the queen hits b2, which your bishop stopped guarding when it left c1. Your adjustment: Qb3, guarding b2 and offering a queen trade. [%cal Rb6b2,Gd1b3]"
        },
        {
          "id": "kings-indian",
          "name": "King's Indian setup – 2...g6",
          "moves": "1.d4 Nf6 2.Bf4 g6",
          "text": "Black heads for ...Bg7 and ...d6 instead of ...d5, letting you have the centre and hitting it later with ...c5 or ...e5. Your adjustment: `h3`, so your bishop can retreat to h2 when ...Nh5 chases it. Expect a slower, calmer game. [%cal Rf6h5,Gh2h3]"
        }
      ]
    },
    "lines": [
      {
        "name": "Main line vs ...d5, ...e6, ...c5",
        "pgn": "1.d4 d5 2.Bf4 {Bishop out first, while its road is open. Now `e3` can follow without shutting it in. [%cal Ge2e3]} Nf6 3.e3 c5 {Black attacks your pawn on d4. [%cal Rc5d4]} 4.c3 {The pawn triangle c3–d4–e3 is complete: the pawns on c3 and e3 both protect d4, so it stays rock solid. [%cal Bc3d4,Be3d4]} Nc6 {More pressure on d4. [%cal Rc6d4]} 5.Nd2 {Your pawn stands on c3, so this knight comes out on d2 instead, where it covers e4. [%cal Bd2e4]} e6 {Black supports d5, but this shuts in Black's own bishop on c8 – the problem your early Bf4 avoided. [%cal Be6d5]} 6.Ngf3 {The other knight comes out, covering e5. [%cal Bf3e5]} Bd6 {Black's bishop challenges yours on f4 and offers a trade. [%cal Rd6f4]} 7.Bg3 {Keep your bishop: from g3 it still watches e5, the square Black needs for ...e5. If Black takes with ...Bxg3, `hxg3` opens the h-file for your rook. [%cal Bg3e5]} O-O 8.Bd3 {The full London setup, with your bishop aimed at h7. Now pick a plan: Ne5 and `f4` to attack the king, or the `e4` break to open the centre. [%cal Gd3h7,Gf3e5,Ge3e4]}",
        "family": "mirror",
        "keyIdea": "Build the c3–d4–e3 triangle, keep your bishop with Bg3, then attack with Ne5 and `f4` or break with `e4`.",
        "contrast": "This is the London's home position: Black copies your d- and e-pawns, which shuts in Black's own bishop on c8. Unlike the ...Bf5 and ...Qb6 lines, nothing needs a quick answer: you finish the full setup, keep your bishop with Bg3 and then pick a plan. The Ne5 attack and the ...Nf6 move order reach this same position."
      },
      {
        "name": "vs ...e6 and ...Bd6 (Ne5 attack)",
        "pgn": "1.d4 d5 2.Bf4 Nf6 3.e3 e6 {Black supports d5 and shuts in the bishop on c8 early. [%cal Be6d5]} 4.Nf3 Bd6 {Black's bishop challenges yours on f4 straight away. [%cal Rd6f4]} 5.Bg3 {Keep your bishop, as always against ...Bd6: from g3 it still watches e5. [%cal Bg3e5]} O-O 6.Bd3 {Your bishop aims at h7, next to Black's king. [%cal Gd3h7]} c5 {Black strikes at d4. [%cal Rc5d4]} 7.c3 {The pawn triangle again: d4 is held by two pawns. [%cal Bc3d4,Be3d4]} Nc6 8.Nbd2 {This is the main-line position, reached in a different order.} b6 {Black's most common move here: it prepares ...Bb7 to free the bishop shut in on c8. [%cal Gc8b7]} 9.Ne5 {The knight jumps to e5, and `f4` will back it up for a kingside attack. If ...Nxe5, `dxe5` hits the bishop on d6 and the knight on f6 at once. [%cal Gf2f4] [%csl Ye5]}",
        "family": "mirror",
        "keyIdea": "From the main-line position, choose the attack: plant your knight on e5 and back it up with `f4`.",
        "contrast": "You reach the main-line position by playing Nf3 before Nbd2. Where the main line leaves the choice open, this line takes the attacking plan: Ne5 and `f4` against Black's king rather than the `e4` break."
      },
      {
        "name": "vs ...Bf5 (the Qb3 idea)",
        "pgn": "1.d4 d5 2.Bf4 Nf6 3.e3 Bf5 {Black copies your idea: the bishop comes out before ...e6. But now nothing guards the pawn on b7. [%csl Yb7]} 4.c4 {Here `c4` instead of `c3`: the pawn attacks d5 at once. [%cal Rc4d5]} e6 {Black supports d5. [%cal Be6d5]} 5.Nc3 {A second attacker on d5. Next, Qb3 can hit b7. [%cal Rc3d5,Gd1b3]} c6 {Black holds d5 with a second pawn. [%cal Bc6d5]} 6.Qb3 {Now the queen hits b7. [%cal Rb3b7]} Qb6 {Black guards b7 and offers a queen trade. [%cal Bb6b7,Rb6b3]} 7.c5 {The pawn hits Black's queen and grabs space on the queenside. [%cal Rc5b6]} Qxb3 8.axb3 {The a-file opens for your rook, and your b-pawns can roll forward later with `b4` and `b5`. [%cal Ga1a7,Gb3b4]}",
        "family": "bishop-f5",
        "keyIdea": "Black's bishop left c8, so nothing guards b7: play `c4` and Qb3 to attack it.",
        "contrast": "Unlike the mirror lines, Black's bishop from c8 gets out before ...e6, so it isn't shut in. The price is the pawn on b7, which loses its defender, so you play `c4` instead of `c3` and bring your queen to b3. Here the queens come off early, and you keep more space on the queenside."
      },
      {
        "name": "vs ...c5 and ...Qb6",
        "pgn": "1.d4 d5 2.Bf4 c5 {An aggressive reply: Black attacks d4 at once. [%cal Rc5d4]} 3.e3 {The pawn on e3 backs up d4. [%cal Be3d4]} Nc6 {A second attacker on d4. [%cal Rc6d4]} 4.c3 {The pawn triangle: d4 is now held by two pawns. [%cal Bc3d4,Be3d4]} Qb6 {The queen hits b2, which your bishop stopped guarding when it left c1. [%cal Rb6b2]} 5.Qb3 {Your queen guards b2 and offers a trade. If ...Qxb3, `axb3` opens the a-file for your rook. [%cal Bb3b2,Rb3b6]} c4 {Black avoids the trade by attacking your queen, and grabs space. But this pawn no longer presses on d4. [%cal Rc4b3]} 6.Qc2 {The queen steps back and still guards b2. [%cal Bc2b2]} Bf5 {The bishop attacks your queen, and Black's queen still eyes b2. [%cal Rf5c2,Rb6b2]} 7.Qc1 {Qxf5 wins the bishop and is the main line, but after ...Qxb2 you must give up your rook on a1 – sharp theory. Qc1 keeps it simple: b2 stays guarded, and later `e4` or `b3` can hit Black's pawns on d5 and c4. [%cal Bc1b2]}",
        "family": "queen-b6",
        "keyIdea": "Your bishop left b2 unguarded: when ...Qb6 attacks it, Qb3 guards it and offers a queen trade.",
        "contrast": "Unlike the other lines, Black attacks at once with ...c5 and ...Qb6 instead of developing first. Your one adjustment is the queen: it guards b2 from b3, and from c2 and c1 when Black chases it. After ...c4 Black no longer presses on d4, so your centre is safe."
      },
      {
        "name": "vs King's Indian setup",
        "pgn": "1.d4 Nf6 2.Bf4 {Same start against ...Nf6: bishop out before `e3`.} g6 {Black prepares ...Bg7, a King's Indian setup: Black lets you have the centre now and attacks it later with pawns. [%cal Gf8g7]} 3.e3 Bg7 4.Nf3 {Your knight and bishop both watch e5, the square Black needs for ...e5. [%cal Bf3e5,Bf4e5]} O-O 5.Be2 {The bishop goes to e2, not d3: on d3, a later ...e5-e4 would hit it and your knight at once.} d6 {Black prepares ...e5, and ...Nh5 could chase your bishop from f4. [%cal Ge7e5,Rf6h5]} 6.h3 {Now your bishop can retreat to h2 if ...Nh5 comes, and from h2 it still watches e5. [%cal Gf4h2]} c5 {Black hits d4 from the side. [%cal Rc5d4]} 7.c3 {The pawn triangle again: d4 holds. [%cal Bc3d4,Be3d4]} Nc6 {More pressure on d4. [%cal Rc6d4]} 8.O-O {Castled and safe. With no black pawn on d5 to aim at, the game is slower: finish with Nbd2 and keep an eye on b2.}",
        "family": "kings-indian",
        "keyIdea": "Against ...g6, play `h3` so your bishop can retreat to h2 when ...Nh5 attacks it.",
        "contrast": "Unlike every other line, Black never puts a pawn on d5, so there is no black pawn on d5 for you to aim at. Black hits back later with ...c5 or ...e5, and `h3` keeps your bishop safe from ...Nh5. Your other bishop goes to e2 instead of d3, and the game is slower and calmer."
      },
      {
        "name": "vs ...e6/...c5 with ...Nf6",
        "pgn": "1.d4 Nf6 2.Bf4 {Bishop out before `e3`, just as against ...d5.} e6 3.e3 c5 {Black hits d4 before deciding where the d-pawn goes. [%cal Rc5d4]} 4.c3 {Same triangle as always: you don't need to know Black's plan to play it. [%cal Bc3d4,Be3d4]} Nc6 5.Nd2 d5 {Black's pawns now stand exactly as in the main line.} 6.Ngf3 Bd6 {The usual challenge to your bishop. [%cal Rd6f4]} 7.Bg3 {Keep the bishop, as always: from g3 it still watches e5. [%cal Bg3e5]} O-O 8.Bd3 {This is exactly the main-line position, reached in a different order – a transposition. Same setup, same plans: Ne5 and `f4`, or the `e4` break. [%cal Gf3e5,Gf2f4,Ge3e4]}",
        "family": "mirror",
        "keyIdea": "Different move order, same position: keep building your usual setup and you reach the main line.",
        "contrast": "Black starts with ...Nf6 and ...e6 and holds back ...d5, but you play the same moves as always. By move 8 the position is exactly the main line, so the same plans apply. The London doesn't care about move order."
      }
    ]
  }
];
