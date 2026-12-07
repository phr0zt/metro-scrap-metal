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

## Deploy

Railway (Railpack) builds with `npm ci && npm run build` and starts with `npm start`; see `railway.json`.
