# Metro Scrap Metal Inc. — website

Marketing site for Metro Scrap Metal (Ottawa East & West scrap yards).
React 19 + Vite + TypeScript, React Three Fiber / drei / postprocessing for the 3D hero and material previews, Lenis smooth scroll, Motion for reveals.

## Develop

```bash
npm install
npm run dev
```

## Build & serve

```bash
npm run build     # tsc -b && vite build → dist/
npm start         # serve -s dist on $PORT (what Railway runs)
```

## Content

All copy lives in `src/data/content.ts`. Every fact is sourced (site, Google Business Profile, directories, CBC).
The pricing table is **indicative market data**, not the yard's posted rates — replace the rows when the client supplies a list.

## Generated imagery (`public/gen/`)

Concept renders produced with Higgsfield on 2026-12-07 (board-authorised, 9.54 credits total):

- `hero-yard.jpg` + `hero-yard.mp4` / `hero-yard-720.mp4` — Soul Location still (0.12) animated with Kling 3.0 `--mode pro --sound off --duration 5` (7.5), encoded as a 10 s ping-pong loop. Used as the plate behind the 3D hero.
- `materials/<id>.jpg` (8) and `services/<id>.jpg` (6) — Soul Location / Soul 2 stills at 0.12 each (two service shots re-rendered to remove hallucinated lettering).

They are illustrative, not photos of Metro's yards; the UI labels them "Concept render". Real yard photos live in `public/photos/`.

## Deploy

Railway (Railpack) builds with `npm ci && npm run build` and starts with `npm start`; see `railway.json`.
