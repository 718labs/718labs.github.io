# 718labs — landing page

The front door for everything under 718labs, deployed to the root of
https://718labs.github.io/ (the `718labs.github.io` repo).

Static, dependency-free: `index.html`, `style.css`, `app.js` (reveal-on-scroll
only), `favicon.svg`. Zero external requests, no tracking.

Links are relative to sibling project sites:

- Interview prep: `dp-grid/`, `algo-grid/`, `design-grid/`, `behavioral-grid/`,
  `regex-grid/`, `kana-grid/`
- Data & stories: `willets-point-digest/`, `draw-night/`
- Tools: `scansmith/`
- Games: `five-dice/`, `five-letters/`

Dark theme matching the Grid family (near-black, amber/blue/green accents),
phone-first responsive, `prefers-reduced-motion` respected.

Deploy: push to the `718labs.github.io` repo, GitHub Pages from `main` / root.
Note: Safari ignores SVG favicons — add PNG data-URI icons at deploy time,
as with the sibling sites.
