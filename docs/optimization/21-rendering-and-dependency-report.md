# Rendering, Code Splitting & Dependency Report — Phase 04

**Date:** 2026-12-29  

## 1. Home Entry Chunk Reduction (`Dashboard.jsx`)
Lazy-loading 5 below-the-fold sections (`ApproachJourney`, `FeaturedServicesBento`, `InteractiveProductSpotlight`, `SnapshotBlogsSection`, `FinalCtaSection`) with `<Suspense>` and reserved `minHeight` shells reduced the Home entry bundle without changing any rendered UI or animations:

| Build Stage | `index-*.js` Raw | `index-*.js` Gzip |
|---|---|---|
| Phase 03 / Group 1 Baseline | 117.55 kB | 35.43 kB |
| Group 2a (4 lazy sections) | 75.07 kB | 23.43 kB |
| Group 2b (+ `FeaturedServicesBento` lazy + `LazyMotion`) | **56.30 kB** | **18.10 kB** |

- **Entry JS Reduction:** `-61.25 kB` raw (`-52.1%`), `-17.33 kB` gzip (`-48.9%`).
- **Eager Image Deferral:** Removed `peoplehrsync-live.jpg` (`202.3 kB`) and 42 `ClientsSection` marquee logo requests from initial `/` load via `loading="lazy"`.

## 2. Dependency & Bundle Notes
- `framer-motion` remains in `vendor-motion` (`125.62 kB` raw / `41.38 kB` gzip) because secondary routes (`/about`, `/products`, `/services`, `/contact`) still import `motion`; `Dashboard.jsx` now uses `LazyMotion` (`domAnimation`).
- No new npm dependencies were added in Phase 04.
