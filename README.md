# Happy New Year 2027, Bhakti ✨ (90-File Modular Edition)

A deeply romantic, 10-page interactive New Year 2027 surprise built in pure modular HTML, CSS, and ES Module JavaScript—with zero external audio/image dependencies and zero build step required.

## Quick Customization (2 Minutes)
All personalized names, card messages, constellation notes, Polaroid captions, compliment jar notes, lantern defaults, promises, and the final midnight letter live inside `js/data/`:
- `js/data/profile.js` — Recipient name (`Bhakti`), sign-off, and target midnight timestamp
- `js/data/page01Data.js` through `js/data/page10Data.js` — Copy for each of the 10 pages

## How to Run Locally
Because the app uses native ES Modules (`<script type="module">`), open it via any local HTTP server:
- **VS Code Live Server:** Right-click `index.html` → *Open with Live Server*
- **Node (`npx`):** `npx serve .`
- **Python:** `python -m http.server 5173`

Then open `http://localhost:5173` in your browser.

## Project Structure (90 Files Total)
- `index.html`, `README.md` (2)
- `styles/` — 15 modular stylesheets
- `js/main.js` (1)
- `js/audio/` — 5 Web Audio API synth & firework audio modules
- `js/core/` — 8 state, router, transition, clock, typewriter & chrome modules
- `js/data/` — 12 customizable text & configuration modules
- `js/effects/` — 10 canvas starfield, confetti, lantern, fireworks & dodge modules
- `js/icons/` — 14 inline SVG icon modules
- `js/pages/registry.js` + `js/pages/page01/`..`page10/` — 24 page view & controller modules
