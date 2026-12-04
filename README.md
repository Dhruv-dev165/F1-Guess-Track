# GridGuess — F1 Track Challenge

A responsive, playable Formula-inspired circuit guessing game built with React and Vite.

## Features
- 30 circuit questions across five difficulty tiers
- Four randomized multiple-choice answers per round
- Difficulty-weighted scoring, elapsed timer and personal best
- Progress and best score persisted in browser local storage
- Mobile-responsive dark racing UI
- 30 real Grand Prix circuit silhouettes using the latest matching F1-era layouts
- Circuit SVG attribution: F1DB / f1-circuits-svg, licensed CC BY 4.0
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

## Circuit map attribution
The circuit outline SVGs are sourced from [f1db/f1-circuits-svg](https://github.com/f1db/f1-circuits-svg), licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Layout versions are selected to match the latest Formula 1 season represented by the dataset; some historic venues use their last Formula 1 Grand Prix layout. The game is an unofficial fan project.

## Disclaimer
Unofficial fan-made quiz. Not affiliated with Formula 1, FIA, or any racing team. Circuit outlines are third-party historical/current layout references and are not official Formula 1 promotional assets.