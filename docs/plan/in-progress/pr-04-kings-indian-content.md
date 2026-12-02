# PR 4 – King's Indian content

**Status:** ◐ (built locally, awaiting push) · **Depends on:** PR 3 · **Spine:** [learn-ideas-plan.md](learn-ideas-plan.md)

## Scope
The King's Indian course in `data/courses.js` only:
- `map` (question and 5 families from the spec table);
- `family`/`keyIdea`/`contrast` on all 8 lines;
- `ideas` and `summary` rewritten;
- all per-move comments rewritten with arrows.

## Acceptance
- Both test commands pass (the course has a map, so the PR 3 family checks now cover it).
- The moves are unchanged (PR 2 Task 3 Step 4 command, run against `main`).
- A browser read-through shows every comment and arrow matching the position.

## Out of scope
- Code changes.
- London (PR 5).
- Any change to repertoire moves. Flag dubious ones to the user instead.

---

### Task 1: King's Indian map, notes and comments

**Files:** Modify `data/courses.js` (the `kings-indian` course only).

- [x] **Step 1: Branch** `learn/pr-04-kings-indian`.
- [x] **Step 2: Add the map.**
  - Question: *Black lets White build a big centre and hits it later. How does White use it?*
  - Families and their `moves`:
    - Classical: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.Be2 e5`
    - Sämisch: `…4.e4 d6 5.f3`
    - Four Pawns: `…5.f4`
    - Averbakh: `…4.e4 d6 5.Be2 O-O 6.Bg5`
    - Fianchetto: `1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.Nf3 d6 5.g3`
  - Write the family names and texts, with arrows showing each family's idea.
- [x] **Step 3: Add the line notes and rewrite the comments and arrows.** Teaching focus: *(Drafted in parallel by a content agent and chess-reviewed in two fix rounds; the review removed several Practice hints that named or tempted a move.)*
  - **Mar del Plata:**
    - White closes the centre with d5;
    - Black races on the kingside with …f5–f4 and …g5–g4;
    - White races on the queenside with c5.
  - **Bayonet:** White starts the queenside race at once with b4. …Nh5 clears the way for …f5.
  - **Petrosian:**
    - White closes the centre immediately with 7.d5;
    - …a5 slows b4;
    - …Na6 heads for the c5 outpost;
    - the Bg5 pin is met by …h6 and …Qe8.
  - **Exchange:** the queens come off early; Black is comfortable and uses the d4 hole.
  - **Sämisch:**
    - f3 makes the centre solid and prepares Be3/Qd2 and a kingside attack;
    - Black must counter fast on the queenside (Panno: …Nc6, …a6, …b5).
  - **Four Pawns:** a huge but overextended centre. Hit its base with …c5 at once, then open the e-file.
  - **Averbakh:** Bg5 makes …e5 awkward, so …c5 instead, leading to Benoni-like play.
  - **Fianchetto:** quiet. …e5 with …c6, and queen pressure on d4 and b2.
- [x] **Step 4: Run** both test commands, the moves-unchanged command and `node tools/check_master_games.js`. Expected: pass, `✅ moves unchanged`, all lines ✅.
- [x] **Step 5: Browser read-through** of the map and all 8 lines in Study. *(Done board by board with a Node script that prints every commented position and family board with its drawings; no browser.)*
- [x] **Step 6: Commit** `content: King's Indian map, notes and comments`. Tick PR 4 in the spine index. Ask the user before pushing and opening the PR. *(Pushing awaits the user.)*
