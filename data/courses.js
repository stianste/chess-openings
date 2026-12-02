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
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.d4 {White takes the centre with two pawns.} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.Nc3 {White defends e4 with the knight. 3.Nd2 does the same job and usually leads to the same position. [%cal Bc3e4]} dxe4 {Black trades the d-pawn for White's e-pawn, and the centre opens up.} 4.Nxe4 {The knight takes back. White keeps a little more space, thanks to the pawn on d4.} Bf5 {The bishop gets out before the e-pawn moves and shuts it in. It also hits the knight on e4. [%cal Rf5e4]} 5.Ng3 {The knight steps away and attacks the bishop in return. [%cal Rg3f5]} Bg6 {The bishop drops back but keeps its open diagonal.} 6.h4 {White threatens `h5`: the bishop on g6 would be attacked with no safe square left. [%cal Rh4h5]} h6 {Giving the bishop a retreat square on h7. [%cal Gg6h7]} 7.Nf3 {The knight wants to jump to e5, where it would hit the bishop on g6. [%cal Gf3e5]} Nd7 {The knight covers e5, so if White's knight jumps there, Black can take it. [%cal Bd7e5]} 8.h5 {The pawn attacks the bishop again. [%cal Rh5g6]} Bh7 {The bishop uses the square that ...h6 made for it.} 9.Bd3 {White offers to trade bishops. [%cal Rd3h7]} Bxd3 10.Qxd3 {The queen takes back. White's next steps: develop the c1-bishop and castle queenside.} e6 {Only now does the e-pawn move: the c8-bishop got out before it could be shut in.} 11.Bd2 {White gets ready to castle queenside. [%cal Ge1c1]} Ngf6 12.O-O-O {White's king goes queenside, and the pawns on d4 and h5 give White a bit more space.} Be7 {Black is ready to castle, usually kingside. Black's pawns have no weaknesses, and ...c5 later hits White's pawn on d4. [%cal Ge8g8,Gc6c5]}"
      },
      {
        "name": "Advance Variation – Short System (5.Be2)",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.d4 {White takes the centre with two pawns.} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.e5 {The Advance: White pushes past and locks the centre. The pawn on e5 grabs space and keeps Black's knight off f6. [%cal Re5f6]} Bf5 {The bishop gets out before ...e6 shuts it in.} 4.Nf3 {The knight supports the pawns on d4 and e5. [%cal Bf3d4,Bf3e5]} e6 {Now ...e6 is safe, because the bishop is already outside its pawns. The pawn backs up d5. [%cal Be6d5]} 5.Be2 {The Short System: White simply develops and gets ready to castle.} c5 {The key pawn strike: ...c5 hits the pawn on d4. That pawn is the base of White's pawn chain – it holds up the pawn on e5. [%cal Rc5d4,Bd4e5]} 6.Be3 {White adds a defender to d4. [%cal Be3d4]} cxd4 {Black trades on d4, so White's pawn on e5 loses its pawn support. [%csl Ye5]} 7.Nxd4 {The knight takes back and now eyes the bishop on f5. [%cal Rd4f5]} Ne7 {The knight guards the bishop, so Nxf5 can be met by ...Nxf5 without damage to Black's pawns. [%cal Be7f5]} 8.O-O Nbc6 {Black has caught up in development. The knight hits both the knight on d4 and the pawn on e5, which no White piece defends. [%cal Rc6d4,Rc6e5]}"
      },
      {
        "name": "Advance – Van der Wiel Attack (4.Nc3 e6 5.g4)",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.d4 {White takes the centre with two pawns.} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.e5 {The Advance: White pushes past and locks the centre. The pawn on e5 grabs space and keeps Black's knight off f6. [%cal Re5f6]} Bf5 {The bishop gets out before ...e6 shuts it in.} 4.Nc3 {White develops the knight and gets ready to chase the bishop with pawns.} e6 {Now ...e6 is safe, because the bishop is already outside its pawns. The pawn backs up d5. [%cal Be6d5]} 5.g4 {The Van der Wiel: White's kingside pawns chase the bishop. [%cal Rg4f5]} Bg6 {The bishop steps back and keeps its open diagonal.} 6.Nge2 {White plans `h4` and `h5` to hunt the bishop, and the knight can jump to f4 to help. [%cal Gh2h4,Ge2f4]} c5 {When White attacks on the side of the board, strike back in the centre. ...c5 hits d4, the base of White's pawn chain. [%cal Rc5d4]} 7.h4 {White threatens `h5`, chasing the bishop off g6 with almost no good square left. [%cal Rh4h5]} h5 {Black puts a pawn on h5 first, so White can never push `h5`. White's h-pawn is blocked, and the pawn on g4 is under attack. [%cal Rh5g4]} 8.Nf4 {The knight attacks the bishop on g6 and the pawn on h5. [%cal Rf4g6,Rf4h5]} Bh7 {The bishop steps out of the knight's reach and keeps its diagonal.} 9.Nxh5 {White grabs the pawn on h5. The price: the knight has wandered to the edge of the board, far from the centre.} cxd4 {Black strikes in the centre while White is busy on the kingside. Next comes ...Nc6, and Black's quick development makes up for the pawn. [%cal Gb8c6]}"
      },
      {
        "name": "Exchange Variation",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.d4 {White takes the centre with two pawns.} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.exd5 {White trades pawns in the centre.} cxd5 {Black takes back towards the centre. The d-pawns now face each other and neither side has a weak pawn: a calm, balanced structure.} 4.Bd3 {The bishop covers f5, so Black's bishop can't come out there without being traded. [%cal Rd3f5]} Nc6 {Developing and putting pressure on d4. [%cal Rc6d4]} 5.c3 {A pawn now supports d4. [%cal Bc3d4]} Nf6 6.Bf4 {White's other bishop takes an active diagonal.} Bg4 {Out comes the c8-bishop before the e-pawn shuts it in, and it attacks the queen on d1. [%cal Rg4d1]} 7.Qb3 {The queen steps away and attacks the pawn on b7. [%cal Rb3b7]} Qd7 {The queen guards b7. [%cal Bd7b7]} 8.Nd2 e6 {Now ...e6 is fine: the bishop is already out. The pawn backs up d5. [%cal Be6d5]} 9.Ngf3 {The knight eyes e5, a strong square in Black's half. [%cal Gf3e5]} Bxf3 {Black's centre pawns stand on light squares (d5, e6), which makes this bishop the less useful one in the long run. So Black happily trades it for a knight.} 10.Nxf3 Bd6 {Black challenges White's active bishop, offering a trade. The long-term plan is the 'minority attack': ...b5 and ...b4 against the pawn on c3, using two queenside pawns to break up White's three. [%cal Rd6f4,Gb7b4] [%csl Yc3]}"
      },
      {
        "name": "Panov-Botvinnik Attack",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.d4 {White takes the centre with two pawns.} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.exd5 {White trades pawns in the centre.} cxd5 {Black takes back towards the centre.} 4.c4 {The Panov: White attacks d5 and is willing to end up with an isolated pawn on d4 – a pawn with no friendly pawns on the files next to it. In return, White gets active pieces. [%cal Rc4d5]} Nf6 {Developing and defending d5. [%cal Bf6d5]} 5.Nc3 {White piles up on d5. [%cal Rc3d5,Rc4d5]} e6 {The pawn backs up d5. It shuts in the c8-bishop for now, but holding d5 matters more here. [%cal Be6d5]} 6.Nf3 Be7 7.cxd5 {White trades on d5. The pawn on d4 is now isolated: no White pawns are left on the c- or e-file to protect it. [%csl Yd4]} Nxd5 {The knight blockades: it sits right in front of the isolated pawn, where no White pawn can ever chase it away. [%csl Yd5]} 8.Bd3 {White's pieces aim at Black's kingside. Attacking chances are what White gets in return for the isolated pawn. [%cal Gd3h7]} Nc6 {Developing and putting pressure on d4. [%cal Rc6d4]} 9.O-O O-O 10.Re1 {The rook lines up against the pawn on e6. Black's plan: ...Bf6 to hit d4, keep a piece on d5, and trade pieces – the fewer pieces left, the weaker the isolated pawn. [%cal Re1e6,Ge7f6] [%csl Yd4]}"
      },
      {
        "name": "Two Knights Variation",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.Nc3 {White develops and guards e4, keeping the d-pawn at home for now. [%cal Bc3e4]} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.Nf3 {The Two Knights: White develops fast and skips `d4`, so there is no big pawn centre to attack.} Bg4 {The bishop gets out before the e-pawn moves, and it pins the knight on f3: if the knight moves, Black takes the queen on d1. [%cal Rg4d1]} 4.h3 {White asks the bishop to decide: take the knight or retreat. [%cal Rh3g4]} Bxf3 {Black gives up the bishop for the knight. In return, Black gets an easy, solid set-up.} 5.Qxf3 {White now has both bishops. They like open lines, so Black wants to keep the centre closed.} e6 {With the light-squared bishop gone, Black puts pawns on light squares (c6, d5, e6), so they guard the squares the bishop used to cover. [%csl Yc6,Yd5,Ye6]} 6.d3 {A pawn supports e4, and the c1-bishop can now come out. [%cal Bd3e4]} Nf6 7.Bd2 {White develops and keeps the option of castling queenside. [%cal Ge1c1]} Nbd7 {Black only needs to develop the f8-bishop and castle, and Black's pawns have no weaknesses. White's usual plan is `g4`, grabbing space on the kingside.}"
      },
      {
        "name": "Fantasy / Maróczy Variation (3.f3)",
        "pgn": "1.e4 c6 {Preparing ...d5, which the pawn on c6 will back up. Moving the c-pawn (not the e-pawn) keeps the road open for the c8-bishop. [%cal Gd7d5,Bc6d5]} 2.d4 {White takes the centre with two pawns.} d5 {The point: ...d5 attacks the pawn on e4. What will White do about it? [%cal Rd5e4,Bc6d5]} 3.f3 {The Fantasy: White props up e4 with a pawn, so if Black takes on e4, a pawn takes back and White keeps a pawn in the centre. The price: the g1-knight loses f3, its best square. [%cal Bf3e4]} e6 {Solid: ...e6 backs up d5 and prepares ...Bb4. The c8-bishop has to wait, because White's pawns on e4 and f3 cover f5 and g4. [%cal Be6d5,Gf8b4]} 4.Nc3 {The knight adds a second defender to e4. [%cal Bc3e4]} Bb4 {The pin: the knight can't move without exposing White's king, so it no longer really defends e4. [%cal Rb4e1]} 5.a3 {White asks the bishop: take the knight or retreat? [%cal Ra3b4]} Bxc3+ {Black removes a defender of e4, and White's c-pawns will be doubled – two pawns on one file. [%csl Ye4]} 6.bxc3 {White takes back towards the centre. Now only the pawn on f3 guards e4. [%cal Bf3e4]} dxe4 {Black takes on e4, opening lines while White's kingside pieces are still at home.} 7.Qe2 {White doesn't take back at once: the queen attacks e4, ready to win the pawn back. [%cal Re2e4]} c5 {Black hits White's weakened centre at d4 instead of clinging to the extra pawn. And if White ever takes back on e4 with the f-pawn, ...e5 strikes while White's king is still in the centre. [%cal Rc5d4]}"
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
