# PR 0 – Verify lines against master games

**Status:** ☑ · **Depends on:** – · **Spine:** [learn-ideas-plan.md](../in-progress/learn-ideas-plan.md)

Background:
- All course moves were written by Claude, not taken from a database.
- On 2026-12-01 every line was checked against the Lichess masters database. 20 of 21 lines end in a position reached in real master games (19 to ~2,900 games each).
- The Caro-Kann Fantasy line follows master practice until 6...dxe4, then plays **7.fxe4, which has 0 master games**. Masters play 7.Qe2 (36), 7.Nh3 (15) and 7.a4 (8). After 7.Qe2 the usual reply is 7...c5 (22 of 36).
- The user approved changing this line.

## Scope
- `tools/check_master_games.js`: a dev-only, network-needing check that every course line is real master practice.
- Fantasy line fix: 7.fxe4 e5 becomes 7.Qe2 c5, with a short comment saying how to punish 7.fxe4.
- Relabel the misleading opening-card status "Out of book since …" to "Past the named openings since …". The bundled list only *names* positions, so leaving it says nothing about whether a move is theory.
- README: document the new tool and what the opening-card status means.
- The spec and plan docs are already committed on this branch.

## Acceptance
- `node tools/check_master_games.js` reports every line as reached in at least 10 master games and exits 0.
- `python3 tools/validate_courses.py` and `node --test 'tests/*.test.js'` pass. (The tests folder doesn't exist until PR 1; skip that command if so.)
- In Study, the London main line's opening card says "Past the named openings since 2…Nf6" instead of "Out of book …".

## Out of scope
- Rewriting comments for novices (PR 2 rewrites all Caro-Kann comments, including this line's).
- Piece icons (PR 1).
- Adding the master-games check to the offline test suite. It needs the network, so it stays a manual tool.

---

### Task 1: Master-games check tool

**Files:** Create `tools/check_master_games.js`.

- [x] **Step 1: Branch.** You should already be on `learn/pr-00-verify-lines` (it holds the spec + plan commit). If not, run `git switch learn/pr-00-verify-lines`.
- [x] **Step 2: Implement `tools/check_master_games.js`** (Node ≥ 18, no dependencies):
  - **Loading.** Load `data/courses.js` with `vm.runInNewContext(source, { window: {} })`. Load chess with `require('../vendor/chess.js').Chess`, and convert each line's SAN to UCI.
  - **Requests.**
    - Use `https://explorer.lichess.ovh/masters?moves=0&topGames=0&play=<uci,uci,…>`.
    - Game count = `white + draws + black`.
    - Fetch with `curl` through `execFileSync`, not Node's `fetch`: `fetch` ignores `HTTPS_PROXY`, `curl` respects it.
    - Send requests one at a time, about 700 ms apart. On HTTP 429, wait 61 s and retry.
    - Cache results per position within the run.
  - **The check.**
    - Use `MIN_MASTER_GAMES = 10`.
    - For each line, count the games reaching its final position.
    - Below the threshold, binary-search for the last ply that still has ≥ 10 games, and report the first rare move in `3...e6`-style notation.
  - **Output.** Follow the user's script style: emoji and colour. Print `✅ <count> master games  <course> · <line>`, or `⚠️` plus the first rare move. Print a summary line at the end.
  - **Exit code.** 1 if any line is below the threshold, otherwise 0.
- [x] **Step 3: Run** `node tools/check_master_games.js`. Expected: exactly one ⚠️, for the Fantasy line, naming `7.fxe4` as the first rare move. Exit code 1.
- [x] **Step 4: Commit** `tools: check course lines against Lichess master games`.

### Task 2: Fix the Fantasy line

**Files:** Modify `data/courses.js` (only the Fantasy line's `pgn`; don't reorder `lines`).

- [x] **Step 1: Change the moves.**
  - Replace `7.fxe4 e5 {…}` with `7.Qe2 c5`.
  - You may extend by up to two more move pairs along the masters' most common moves, as long as the final position keeps ≥ 10 master games. Check with the tool.
  - Give the new moves short comments, and mention once (on 6...dxe4) that if White recaptures with `fxe4`, …e5! strikes at the centre while White's king is still in the middle.
- [x] **Step 2: Run the checks.**
  - `python3 tools/validate_courses.py`: no `!!` lines.
  - `node tools/check_master_games.js`: all ✅, exit 0.
- [x] **Step 3: Commit** `content: follow master practice in the Caro-Kann Fantasy line`.

### Task 3: Relabel the opening-card status

**Files:** Modify `js/app.js` (`renderOpeningCard`) and `README.md`.

- [x] **Step 1: Change the text.** Replace `Out of book since ${…}` with `Past the named openings since ${…}`. Leave the "In book" and "Unknown opening" states as they are.
- [x] **Step 2: README.**
  - Explain that the opening card follows the named-openings list.
  - Note that "past the named openings" does not mean "not theory".
  - Document `node tools/check_master_games.js` (needs internet) as the check to run whenever course moves change.
- [x] **Step 3: Browser check.** Study the London main line; at 2…Nf6 the card shows the new label. In Explore, playing 1.a3 still shows "Unknown opening"/"In book" as before. *(Done as a Node replay of app.js's own detect/label logic; the phone visual check is left to the user.)*
- [x] **Step 4: Commit** `fix: clarify that leaving the named openings is not leaving theory`. Tick PR 0 in the spine index. Ask the user before pushing and opening the PR. *(Push/PR awaits the user's go-ahead.)*
