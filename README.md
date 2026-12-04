# GridGuess — F1 Track Challenge

A responsive, playable Formula-inspired circuit guessing game built with React and Vite.

## Features
- 30 circuit questions across five difficulty tiers
- Four randomized multiple-choice answers per round
- Difficulty-weighted scoring, elapsed timer and personal best
- Progress and best score persisted in browser local storage
- Mobile-responsive dark racing UI
- No API keys required for the web-game prototype

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy on Render
Create a **Static Site** connected to this repository:
- Build command: `npm install && npm run build`
- Publish directory: `dist`

## Roadmap
This first commit is the playable web MVP. Authentication, cloud leaderboard, MongoDB persistence, admin tools, Android and iOS packaging, and automated tests are not included yet.

## Disclaimer
Unofficial fan-made quiz. Not affiliated with Formula 1, FIA, or any racing team. Circuit outlines in this prototype are stylized quiz artwork, not official track maps.