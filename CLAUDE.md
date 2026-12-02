# Opening Lab – working agreement

This is a personal hobby project, and we vibe-code it. Optimise for shipping, not ceremony.

## How we ship

- **Merge and push to `main` without asking.** No PRs, no waiting for review, unless the user asks
  for one. Small focused commits are still nice.
- `main` deploys to https://stianste.github.io/chess-openings/ (GitHub Pages) within a couple of
  minutes. The user checks the change there afterwards. The service worker serves the cached app
  first, so a change shows up the **second** time the page is opened.
- Before pushing, run the checks below. Push only when they pass.
- Never use Chrome or any other browser (extension or headless) to verify. Use Node scripts and
  code reading, and list what the user should look at on the hosted site.
- Still ask before adding a library, and before force-pushing or rewriting `main`'s history.

## Checks

```sh
node --test 'tests/*.test.js'                                              # unit + course data tests
uv run --no-project --with chess python3 tools/validate_courses.py        # every line legal, no "!!" lines
node tools/check_master_games.js                                           # needs internet; only when course moves change
```

## Rules that break things if forgotten

- Static site: no build step, no `package.json`, no runtime dependencies.
- Every file the app loads goes into `APP_FILES` in `sw.js` and gets a `<script>`/`<link>` in `index.html`.
- `data/courses.js` must stay JSON after `window.COURSES =` (the validator parses it).
- Never reorder a course's `lines`. Progress is stored by line index.
- Real lines only: each line's final position must appear in at least 10 master games.
  Traps courses (`level: "traps"`) are exempt. Instead, each Traps line must end in checkmate
  or in a position the Lichess cloud engine rates ≥ −0.3 for the learner (checked by
  `tools/check_master_games.js`). Every mate shown in a comment is verified with chess.js.
- The user is a chess novice and leaves chess and teaching calls to Claude. Keep theory real and
  verified (Lichess masters explorer), and explain choices in plain words.
- Plans live in `docs/plan/in-progress/` and move to `docs/plan/completed/` when done. Keep their
  status up to date.
