# Casino Aneta24 — Front-End

React single-page app for **Casino Aneta24**, a virtual-currency casino built as
a small multi-service system. This repo is the web client; it talks to the
[login service](https://github.com/naftpink-archives/ca24-ums) and the
[games service](https://github.com/naftpink-archives/ca24-egs).

> AnetaCoin is a virtual currency. No real money is involved.

## Features

- Registration, login and profile editing
- User dashboard: balance, rounds played, win rate, net result and recent rounds
- Roulette and Hash Dice, played over a websocket to the games service; the
  server pushes balance changes and bans, so the balance stays live and a ban
  signs you out at once (the app falls back to polling if the socket is down)
- Admin dashboard: 24-hour and all-time stats (players, rounds, wagered, paid out, house profit) and active bans
- User manager: searchable, paginated player list with balance, ban controls and round history
- A banned player's session ends immediately and a notice explains why
- Responsive layout: header and pill navigation collapse on phones, game tiles
  reflow from five columns down to two
- Dark and light theme, remembered between visits
- English and Polish (i18next, language auto-detection)

## Stack

React 19 · TypeScript · React Router 7 · Tailwind CSS 3 · i18next · Rsbuild

## Getting started

Needs Node.js 20+ and [pnpm](https://pnpm.io).

```bash
pnpm install
cp .env.example .env.development
pnpm start             # http://localhost:3000
```

Run the login and games services too (see their READMEs) to sign in and play.

| Script                    | What it does                                  |
| ------------------------- | --------------------------------------------- |
| `start`                   | dev server                                    |
| `build` / `preview`       | production build / serve it locally           |
| `typecheck`               | `tsc --noEmit`                                |
| `format` / `format:check` | prettier (also run on commit via lint-staged) |

## Configuration

| Variable           | Description                   |
| ------------------ | ----------------------------- |
| `PUBLIC_API_URL`   | base URL of the login service |
| `PUBLIC_GAMES_URL` | base URL of the games service |

## How it fits together

- `src/utils/api.ts` is the only place that calls the backends. It adds the
  `Bearer` token and turns error responses into a typed `ApiError`.
- `src/contexts/UserContext.tsx` owns the session. Only the token is stored in
  the browser; the user (balance, profile) is always loaded from the server, on
  startup and every 15 seconds while the tab is visible. An expired token signs
  you out, a network blip does not. Signing in or out in one tab updates the
  others.
- `src/hooks/useApi.ts` loads data for a component and exposes loading, error
  and reload, so dashboards show the same states everywhere.
- `src/hooks/useGameRound.ts` runs one round for any game and exposes a small
  state machine (`idle`, `playing`, `won`, `lost`, `insufficient`, `error`).
- Colours are CSS variables (`src/main.css`), which is what the theme toggle
  switches.

Features that are designed but not built yet (Free wheel, Blackjack, Poker,
Bingo, favourites, balance top-up) are shown as disabled or "Coming soon".
