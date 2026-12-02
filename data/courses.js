// Opening courses. Each line is a PGN-like string: move numbers are optional,
// {comments} attach to the move before them. Validate with:
//   python3 tools/validate_courses.py
// In prose (summary, ideas, line names, comments) pieces and prefixed moves such as 1.e4,
// 1...c6 or Nf3 are detected automatically. Bare pawn moves are not: wrap them in
// backticks, e.g. `d4` (white) or `...c5` (black). Plain squares stay unmarked.
// When moves change, also run `node tools/check_master_games.js` (needs internet).
window.COURSES = [
  {
    "id": "caro-kann",
    "name": "Caro-Kann Defense",
    "side": "black",
    "eco": "B10–B19",
    "summary": "A rock-solid reply to 1.e4. Black supports ...d5 with ...c6, gets the light-squared bishop out before playing ...e6, and aims for a healthy pawn structure and a good endgame.",
    "ideas": [
      "1...c6 prepares 2...d5, challenging e4 without blocking the c8-bishop (unlike the French).",
      "Develop the light-squared bishop to f5 or g4 BEFORE locking it in with ...e6.",
      "Against the Advance (3.e5), strike back at White's centre with ...c5 and ...Nc6/...Ne7.",
      "In the Classical, Black accepts a little less space for a structure with no weaknesses. ...Nd7 stops Ne5 and prepares ...Ngf6.",
      "Black often castles queenside or keeps the king in the centre when White has castled long – don't rush.",
      "Typical plans: ...c5 or ...e5 pawn breaks, and trading pieces into a favourable endgame."
    ],
    "lines": [
      {
        "name": "Classical Variation (4...Bf5)",
        "pgn": "1.e4 c6 {Preparing ...d5.} 2.d4 d5 {The point: challenge e4 immediately.} 3.Nc3 {3.Nd2 usually transposes.} dxe4 4.Nxe4 Bf5 {The Classical: the bishop develops actively and hits the knight.} 5.Ng3 Bg6 6.h4 {White threatens `h5`, trapping the bishop.} h6 {Giving the bishop a retreat square on h7.} 7.Nf3 Nd7 {Stops Ne5 and prepares ...Ngf6 without allowing Ne5 tricks.} 8.h5 Bh7 9.Bd3 Bxd3 10.Qxd3 e6 {Only now does the e-pawn move – the bishop is already outside the chain.} 11.Bd2 Ngf6 12.O-O-O Be7 {Solid. Black will castle (often short) and play for ...c5 or ...Qc7 and ...O-O-O.}"
      },
      {
        "name": "Advance Variation – Short System (5.Be2)",
        "pgn": "1.e4 c6 2.d4 d5 3.e5 {The Advance: White grabs space.} Bf5 {Again, the bishop comes out first.} 4.Nf3 e6 5.Be2 c5 {The thematic break: attack the base of White's chain.} 6.Be3 cxd4 7.Nxd4 Ne7 {Heading for c6 or g6, and keeping f5 protected.} 8.O-O Nbc6 {Black has completed development and exerts pressure on e5 and d4.}"
      },
      {
        "name": "Advance – Van der Wiel Attack (4.Nc3 e6 5.g4)",
        "pgn": "1.e4 c6 2.d4 d5 3.e5 Bf5 4.Nc3 e6 5.g4 {White chases the bishop aggressively.} Bg6 6.Nge2 c5 {Counter-attack in the centre is the answer to flank aggression.} 7.h4 h5 {Stopping `h5` and fixing White's kingside pawns.} 8.Nf4 Bh7 9.Nxh5 {The main line continues sharply; know that ...cxd4 and ...Nc6 are coming.} cxd4"
      },
      {
        "name": "Exchange Variation",
        "pgn": "1.e4 c6 2.d4 d5 3.exd5 cxd5 {Symmetric pawns, but Black's light-squared bishop is free.} 4.Bd3 Nc6 5.c3 Nf6 6.Bf4 Bg4 {Developing actively before ...e6.} 7.Qb3 {Hitting b7.} Qd7 {Simple protection.} 8.Nd2 e6 9.Ngf3 Bxf3 {Removing a defender of e5/d4.} 10.Nxf3 Bd6 {Trade off White's good bishop. Black plans the minority attack with ...b5-`...b4`.}"
      },
      {
        "name": "Panov-Botvinnik Attack",
        "pgn": "1.e4 c6 2.d4 d5 3.exd5 cxd5 4.c4 {White accepts an isolated queen's pawn for active play.} Nf6 5.Nc3 e6 6.Nf3 Be7 7.cxd5 Nxd5 {Blockading on d5 – the square in front of the IQP.} 8.Bd3 Nc6 9.O-O O-O 10.Re1 {Black will play ...Bf6, ...b6 and ...Bb7, aiming at the d4 pawn and trading pieces.}"
      },
      {
        "name": "Two Knights Variation",
        "pgn": "1.e4 c6 2.Nc3 d5 3.Nf3 {The Two Knights.} Bg4 {Pin, and be ready to give the bishop for the knight.} 4.h3 Bxf3 5.Qxf3 e6 {Solid: Black's pawns are on light squares, matching the trade of the light bishop.} 6.d3 Nf6 7.Bd2 Nbd7 {Black will play ...Bd6/...Be7, castle, and aim for ...d4 or ...e5.}"
      },
      {
        "name": "Fantasy / Maróczy Variation (3.f3)",
        "pgn": "1.e4 c6 2.d4 d5 3.f3 {The Fantasy: supporting e4 with a pawn.} e6 {Solid, preparing ...Bb4 and ...dxe4 when the knight on c3 is pinned.} 4.Nc3 Bb4 5.a3 Bxc3+ 6.bxc3 dxe4 {If White simply takes back with 7.fxe4, ...e5! strikes at the centre while White's king is still in the middle.} 7.Qe2 {Instead, White attacks e4 again, ready to win the pawn back with Qxe4 or `fxe4`. Taking with ...exf3 keeps the extra pawn, but gives White a lead in development.} c5 {Black hits White's centre at d4 straight away instead of clinging to the extra pawn.}"
      }
    ]
  },
  {
    "id": "kings-indian",
    "name": "King's Indian Defense",
    "side": "black",
    "eco": "E60–E99",
    "summary": "A fighting defence to 1.d4. Black lets White build a big centre, fianchettoes the king's bishop, and then hits back with ...e5 (or ...c5), often leading to opposite-side attacks.",
    "ideas": [
      "Setup: ...Nf6, ...g6, ...Bg7, ...d6 and ...O-O – then strike with ...e5 or ...c5.",
      "When White closes the centre with `d5`, Black's knight goes to e8 or d7 and Black plays ...f5, attacking on the kingside.",
      "White's plan is usually queenside expansion (`c5`, `b4`). The KID is a race: Black's kingside attack vs White's queenside play.",
      "The g7-bishop is Black's best piece. Keep it! Even when it looks 'blocked' by the e5 pawn it defends the king and springs to life later.",
      "Against the Exchange (`dxe5`) the position becomes an endgame-like middlegame; Black is fine if they use the d4 hole.",
      "Against the Sämisch (`f3`) or Four Pawns (`f4`) Black should counter quickly in the centre with ...c5 or ...e5 before White consolidates."
    ],
    "lines": [
      {
        "name": "Classical – Mar del Plata (9.Ne1)",
        "pgn": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 {The King's Indian setup.} 5.Nf3 O-O 6.Be2 e5 {The key break.} 7.O-O Nc6 {Pressure on d4 – asking White to decide.} 8.d5 Ne7 {Now the knight heads to the kingside.} 9.Ne1 {Preparing `f3` and a queenside expansion with `c5`.} Nd7 {Clearing the way for ...f5.} 10.Be3 f5 11.f3 f4 {Gaining space and preparing ...g5-`...g4`.} 12.Bf2 g5 {The famous kingside pawn storm. White attacks on the queenside – it's a race!}"
      },
      {
        "name": "Classical – Bayonet Attack (9.b4)",
        "pgn": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.O-O Nc6 8.d5 Ne7 9.b4 {The Bayonet: White races on the queenside immediately.} Nh5 {Preparing ...f5 by moving the knight out of the f-pawn's way.} 10.Re1 f5 11.Ng5 Nf6 {Black keeps the `...f5`-`...f4` plan ready and contests e4.}"
      },
      {
        "name": "Petrosian System (7.d5)",
        "pgn": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.d5 {Closing the centre right away.} a5 {Slowing down White's `b4` queenside expansion.} 8.Bg5 {Pinning the knight to make ...f5 harder.} h6 9.Bh4 Na6 {The knight eyes c5 – a great outpost.} 10.Nd2 Qe8 {Unpinning, and preparing ...Nh7 and ...f5.}"
      },
      {
        "name": "Exchange Variation (7.dxe5)",
        "pgn": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5 7.dxe5 {White trades queens hoping for a small endgame edge.} dxe5 8.Qxd8 Rxd8 9.Bg5 Re8 {Black is solid. Ideas: ...c6, ...Na6-c5, and the d4 hole for a knight.}"
      },
      {
        "name": "Sämisch Variation – Panno (6...Nc6)",
        "pgn": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f3 {The Sämisch: solid centre, prepares Be3, Qd2 and a kingside pawn storm.} O-O 6.Be3 Nc6 {The Panno: Black aims for ...a6 and ...b5, opening the queenside where White's king often goes.} 7.Nge2 a6 8.Qd2 Rb8 {Black is ready for ...b5. Don't wait – counterplay must come fast.}"
      },
      {
        "name": "Four Pawns Attack",
        "pgn": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.f4 {The Four Pawns: a huge but overextended centre.} O-O 6.Nf3 c5 {Strike immediately at the base of the centre.} 7.d5 e6 {Open the e-file to pressure White's pawns.} 8.Be2 exd5 9.cxd5 Re8 {Pressure on e4. Black's ideas include ...b5 and ...Bg4.}"
      },
      {
        "name": "Fianchetto Variation",
        "pgn": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.g3 {White fianchettoes too: a positional approach.} O-O 6.Bg2 Nbd7 7.O-O e5 8.e4 c6 {Supporting ...exd4 and ...Qb6/...Qa5 ideas.} 9.h3 Qb6 {Pressure on d4 and b2.}"
      },
      {
        "name": "Averbakh Variation (6.Bg5)",
        "pgn": "1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Be2 O-O 6.Bg5 {The Averbakh: the bishop discourages ...e5.} c5 {So Black hits the centre with ...c5 instead.} 7.d5 e6 8.Qd2 exd5 9.exd5 {Benoni-like play: Black uses the e-file and the long diagonal.}"
      }
    ]
  },
  {
    "id": "london",
    "name": "London System",
    "side": "white",
    "eco": "D02 / A46 / A48",
    "summary": "A reliable system for White: `d4`, Bf4, `e3`, `c3`, Nf3, Nbd2 and Bd3. The same setup works against almost anything, letting you focus on plans rather than memorising theory.",
    "ideas": [
      "Setup: `d4`, Bf4 (early!), `e3`, Nf3, `c3`, Nbd2, Bd3, O-O. Get the bishop out to f4 BEFORE playing `e3`.",
      "The pawn triangle c3-d4-e3 is very solid; the dark-squared bishop sits outside it.",
      "Kingside attack plan: Ne5, `f4`, and sometimes Qf3/Rf3 or `g4` with a pawn storm.",
      "If Black plays ...Bd6, retreat Bg3: keep the bishop and let Black trade if they want (opening the h-file for your rook).",
      "Watch b2! Against ...c5 and ...Qb6, answer with Qb3 or Qc2/Qb3 ideas – or the Nc3 pawn sacrifice if you know it.",
      "The central break `e3`-`e4` is a key freeing idea once you're developed."
    ],
    "lines": [
      {
        "name": "Main line vs ...d5, ...e6, ...c5",
        "pgn": "1.d4 d5 2.Bf4 {Bishop out first – before `e3` shuts it in.} Nf6 3.e3 c5 4.c3 {Completing the solid pawn triangle.} Nc6 5.Nd2 {Nd2 supports e4 and keeps the c3 pawn mobile.} e6 6.Ngf3 Bd6 7.Bg3 {Don't trade! If ...Bxg3 then `hxg3` opens the h-file.} O-O 8.Bd3 {The classic London setup. Next: O-O, Ne5, Qe2/`f4` or `e4`.}"
      },
      {
        "name": "vs ...e6 and ...Bd6 (Ne5 attack)",
        "pgn": "1.d4 d5 2.Bf4 Nf6 3.e3 e6 4.Nf3 Bd6 5.Bg3 {Keeping the bishop.} O-O 6.Bd3 c5 7.c3 Nc6 8.Nbd2 b6 9.Ne5 {The attacking plan: Ne5 followed by `f4`, Rf3 and Qf3/`h4` ideas.}"
      },
      {
        "name": "vs ...Bf5 (the Qb3 idea)",
        "pgn": "1.d4 d5 2.Bf4 Nf6 3.e3 Bf5 {Black copies White's bishop.} 4.c4 {Against ...Bf5, `c4` targets b7, which the bishop has left.} e6 5.Nc3 c6 6.Qb3 {Hitting b7.} Qb6 7.c5 {Gaining space and offering the queen trade on White's terms.} Qxb3 8.axb3 {The doubled b-pawns support the queenside and the a-file opens for the rook.}"
      },
      {
        "name": "vs ...c5 and ...Qb6",
        "pgn": "1.d4 d5 2.Bf4 c5 {An aggressive reply.} 3.e3 Nc6 4.c3 Qb6 {Black hits b2.} 5.Qb3 {The simplest answer: defend b2 and offer a trade.} c4 {Black avoids the trade and grabs space.} 6.Qc2 {White will play Nd2, `e4` to break open the centre where Black's queenside play doesn't help.} Bf5 7.Qc1 {The queen tucks away safely; b2 is covered and Black's bishop on f5 can be challenged.}"
      },
      {
        "name": "vs King's Indian setup",
        "pgn": "1.d4 Nf6 2.Bf4 {The Accelerated London.} g6 3.e3 Bg7 4.Nf3 O-O 5.Be2 d6 6.h3 {A useful luft and a safe retreat for the f4-bishop against ...Nh5.} c5 7.c3 Nc6 8.O-O {White is solid; ideas include Nbd2, `a4` and Qb3, or `dxc5` to target d6.}"
      },
      {
        "name": "vs ...e6/...c5 with Nf6",
        "pgn": "1.d4 Nf6 2.Bf4 e6 3.e3 c5 4.c3 {Same triangle as always.} Nc6 5.Nd2 d5 6.Ngf3 Bd6 7.Bg3 O-O 8.Bd3 {Transposing to the main London setup.}"
      }
    ]
  }
];
