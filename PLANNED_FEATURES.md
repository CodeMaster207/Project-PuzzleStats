# PuzzleStats: planned features

Notes for picking the project back up (for example during the sem break).

Last updated: 2026-12-20. The design is considered settled; the work left is features.

## Where things stand

Done:
- Next.js 16 + React + Tailwind app, with the grey and red theme and PaySense-style cards.
- Collapsible sidebar with the PuzzleStats logo.
- **Lichess account linking:** enter a username, check it against the public Lichess API, save it in the browser (local storage). Switch between accounts, unlink them. The Stats header shows the username and puzzle rating.
- Stats page layout from the wireframe, using **sample data**: the puzzle table, the position picture box, the solutions box, the streak text, disabled export buttons and a placeholder where the calendar goes.

Not done: everything that needs real puzzle history. Lichess only gives that out with a personal token (see below), so the table, streaks, calendar and exports are all still static.

## Next: real puzzle history (do this first)

Everything else depends on it.

- Endpoint: `GET https://lichess.org/api/user/puzzle-activity` (streams NDJSON, newest first). It needs the `puzzle:read` scope. Each entry has the puzzle id, the date, whether it was won, the rating and the themes. Check the current response fields against the Lichess API docs before building, and use the `max` / `before` parameters to page.
- **How to get the token.** Two options:
  1. The user pastes a personal token. Simple, but the token would sit in the browser, which is a secret in local storage.
  2. "Sign in with Lichess" using OAuth with PKCE. No client secret is needed and it works from a static front end. This is the one to prefer.
- Store the fetched history locally (IndexedDB is better than local storage for thousands of rows) and only fetch what is new on each visit.
- Replace the sample row in `src/app/page.tsx` with the real list. Map `win` to Correct / Incorrect.
- Category: Lichess gives a list of themes per puzzle, not one "category". Decide how to show it (first theme, or all as small tags). The wireframe says "General Theme".
- Respect rate limits: one request at a time, stop on HTTP 429 and wait a minute.

## Puzzle details panel

- Click a row to select it; show the position and the solution in the right-hand box.
- `GET https://lichess.org/api/puzzle/{id}` returns the PGN, the initial ply and the solution moves. Render the board as an SVG (a small chessboard component) or use a library such as chessground (check its licence first).
- The "Solutions" box in the wireframe has a small table: show the solution moves there.

## Practice calendar

- A month grid built from the dates in the puzzle history. Shade days by how many puzzles were solved (light green to dark green, as in the wireframe).
- Click a day to list that day's puzzles. Month back / forward buttons. Use the user's local time zone for day boundaries.
- The wireframe shows only 3 rows; a real month needs up to 6.

## Streaks

- Current streak: consecutive days up to today (or yesterday, so it does not reset before the user has played today) with at least one puzzle.
- Longest streak: the longest such run in the history.
- Replace the hard-coded "3 days" text.

## Export

- Export the current account's puzzle list to **CSV** and **Excel (.xlsx)**.
- CSV can be written by hand (escape quotes and commas). For .xlsx, use a small library such as SheetJS or exceljs.
- Columns: puzzle code, category / themes, date solved, status, puzzle rating.

## Smaller things

- Refresh button for the rating and history, with a "last updated" time.
- Empty, loading and error states for the Stats page (no account linked, token expired, Lichess unreachable).
- Show the rating over time as a small chart (the puzzle activity gives the rating at each solve).
- Other chess sites (the wireframe has a "Chess websites icon" legend). Chess.com has a public API but no puzzle history, so it would only give the rating and daily puzzle info. Check what is actually available before promising it.
- Account details page (the "Account Details" button in the wireframe sidebar).
- Dark mode, if wanted. The ash scale is already in place.
- Tests: the streak and calendar logic are pure functions and easy to unit test.

## Decisions to make

- Token paste or OAuth sign-in (see above). Leaning to OAuth.
- Keep everything in the browser, or add a backend and database? A backend would let the history sync across devices, but it means storing tokens on a server. Browser-only is simpler and keeps the user's data with them.
- Where it will be hosted, if anywhere.

## Things to remember

- This is the same Next.js 16 as NSolve: `AGENTS.md` warns that APIs differ from older versions, so read the docs in `node_modules/next/dist/docs/` before writing framework code.
- Account data lives in local storage under the key `puzzlestats-accounts`.
- The Lichess knight logo is inline in `src/components/LichessIcon.tsx`.
