# PuzzleStats

A web app that tracks your progress in solving chess puzzles.

## Features

The list below is the target. See [Status](#status) for what works so far.

- **Linked accounts** – connect chess accounts (e.g. Lichess) from the sidebar with "+ Add Account", and switch between them. Each account shows its name and rating.
- **Puzzle history** – a list of solved puzzles with:
  - Puzzle code (e.g. `#LRBtg`)
  - Category / theme (e.g. General Theme)
  - Date solved
  - Status (Correct / Incorrect)
- **Puzzle details** – select a puzzle to see a picture of the position setup and its solutions.
- **Practice calendar** – a calendar showing which days you practiced. Click a day to see which puzzles you solved on it.
- **Streaks** – current streak and longest streak, in days.
- **Export** – download your puzzle data as Excel or CSV.

## Design

Wireframes are in [Drafts/Project PuzzleStats.drawio](Drafts/Project%20PuzzleStats.drawio) (open with [draw.io](https://www.drawio.com/)). They cover two screens:

1. **Navigation bar** – app title, linked accounts, "+ Add Account", and account details.
2. **Stats page** – account header, puzzle list, position/solution panel, calendar, streaks and export buttons.

### Visual style

The look follows the other projects: the chunky card style from Project PaySense, in the grey and red theme from Project NSolve.

| Token | Value | Use |
| --- | --- | --- |
| `ash-50` | `#f5f5f6` | Page background |
| `ash-200` | `#d4d6da` | Card border and shadow, input borders |
| `ash-500` / `ash-700` | `#6a6e76` / `#3d4047` | Secondary text, ghost buttons |
| `ash-900` | `#1b1c20` | Main text, title icon tile |
| `ember-500` | `#d92d26` | Primary button, accents |
| `ember-400` / `ember-900` | `#ef4a42` / `#5a0f0c` | Hover, focus ring, button border and shadow |
| `ember-100` | `#fde3e1` | Incorrect-status and danger backgrounds |
| `ok-500` / `ok-100` | `#2f8f4e` / `#dcf1e2` | Correct status and the streak calendar |

Cards are `rounded-2xl`, with a 2px `ash-200` border on a white background and a solid 4px offset shadow in the same colour (`shadow-[0_4px_0_0_var(--color-ash-200)]`). The primary button is red with a 3px dark-red shadow that presses down on click. The font is Nunito.

## Getting started

```
pnpm install
pnpm dev
```

Then open http://localhost:3000. Built with Next.js, React and Tailwind CSS, the same stack as Project NSolve.

## Status

Early development. Working today:

- The layout, theme and collapsible sidebar.
- **Linking Lichess accounts**: enter a username, it is checked against Lichess and saved in your browser. You can switch between accounts and unlink them. The Stats header shows the account name and puzzle rating.

Still sample data for now: the puzzle table, streaks, calendar and exports. These need your puzzle history from Lichess, which requires signing in to Lichess.

See [PLANNED_FEATURES.md](PLANNED_FEATURES.md) for what is next.
