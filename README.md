# Casino Aneta24 — Front-End

React single-page app for **Casino Aneta24**, a play-money casino built as a small
multi-service system. This repo is the web client; it talks to the
[login/user service](https://github.com/naftpink-archives/ca24-ums) and the
[games service](https://github.com/naftpink-archives/ca24-egs).

## Features

- Registration, login/logout and a user dashboard with profile updates
- Provably-fair style games: **Roulette** and **Hash Dice**
- Admin dashboard with user management
- Internationalisation (i18next, language auto-detection)
- Error pages for 403 / 404 / service-unavailable states

## Stack

React 18 · TypeScript · React Router 6 · Tailwind CSS · i18next · Rsbuild (Rspack)

## Getting started

```bash
bun install            # or pnpm install
cp .env.example .env.development
bun run start          # dev server
```

Other scripts:

| Script | What it does |
| --- | --- |
| `build` | production build |
| `preview` | serve the production build locally |
| `typecheck` | `tsc --noEmit` |
| `prettier` | format the codebase |

## Configuration

| Variable | Description |
| --- | --- |
| `PUBLIC_API_URL` | base URL of the login/user service |
| `PUBLIC_GAMES_URL` | base URL of the games service |
