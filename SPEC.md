# 718labs — landing page SPEC

Live: https://718labs.github.io/ (repo `718labs/718labs.github.io`, local source `~/workspace/718labs-home/`)

## Purpose / audience
Front door for everything under 718labs. Name chosen by Akito Dec 19, 2026: generic, short, explicitly not his company. No personal identifiers or company names anywhere on the page. All Queens references removed at Akito's order. Never call Willets Point the last stop on the 7 train — the terminus is Flushing.

## Feature set (as built)
- Static page linking sibling sites with relative paths:
  - Interview Prep: DP Grid, Algo Grid, Design Grid, Behavioral Grid, Regex Grid, Kana Grid.
  - Data & Stories: Willets Point Digest, Draw Night. (The Legislated Majority card removed from landing Dec 21, 2026 at Akito's request; site itself unchanged and still live at its URL.)
  - Tools (added Dec 19, 2026, after Data & Stories — utilities are a distinct category from prep and stories, and the section is built to grow): Scansmith (QR/barcode generator; tagline "Every code, generated in your browser. Nothing uploaded.").
  - Games (added Dec 21, 2026, after Tools): Five Dice and Five Letters. Five Dice card names Digital Dice, Real Dice Scorekeeper, and Printable Score Sheets in standard, large print, and multiplayer (1–6 players; separate Digital/Real Top 10 boards). Five Letters supports Solo Run and 2–6 player Local Pass & Play with a local Top 10.
- Dark theme matching the Grid family (near-black, amber/blue/green accents), phone-first responsive, `prefers-reduced-motion` respected, reveal-on-scroll only JS.
- Keep cards/counts current when sites change materially (e.g. Algo Grid module count).

## Design / UX rules (718labs family)
- Responsive, modern, clean design; phone-first.
- Dark Grid family look where applicable; PNG favicon/apple-touch-icon (Safari ignores SVG-only favicons).
- No horizontal scrolling for code/content on a 360px phone; short code lines (<=41 chars) where code is shown.
- Content voice: plain, specific, no AI tells. Banned: "wearing a costume", "wearing [x]'s clothes", "in disguise" and that cute-metaphor family; verbal tics ("here's the thing", "the whole ___", "sit with that"); em-dash overuse; antithesis as a default move.

## Tech constraints
- Static site, vanilla JS, no build step, zero external requests.
- Deploy: GitHub Pages from `main` root under 718labs; relative paths only.
- Asset cache-busting: `index.html` loads `style.css` and `app.js` with a shared `?v=YYYYMMDD-<short-sha>` query (currently `?v=20261223-3593788`). **Bump that version in `index.html` whenever `style.css` or `app.js` changes**, so browsers never serve stale CSS/JS.

## Monetization stance
None; it is a directory. No tracking.

## Open / next
- Add cards here as new 718labs sites ship; keep counts current (Algo Grid card updated to 56 modules Dec 21, 2026).
