# Phase 08 Residual Performance Audit

**Date:** 2026-12-29  

## 1. Residual Bottlenecks Identified in 08A
- **Homepage (`/`):** `bento-services/*.jpg` (`1672×941`, `595.8 KB` total) and `products-live/peoplehrsync-live.jpg` (`1900×876`, `202.1 KB`) were oversized for their rendered container widths (`~230–250px` bento cards and `~680px` spotlight frame) and prefetched on Desktop due to Chromium's lazy-load viewport margin.
- **About Page (`/about`):**
  1. `about.jsx` `useLayoutEffect` animated `.about-hero-sculpture-img` from `opacity: 0`, delaying LCP (`596ms` Desktop / `460ms` Mobile element render delay).
  2. `heroSculptureImg` used `decoding="async"` instead of `decoding="sync"`.
  3. `activeCapability.image` (`workspaceImg`, `94 KB`) lacked `loading="lazy"`.
  4. `software-development.jpg` (`157.7 KB` at `1672×941`) was oversized for the `about-intro-media` container.
- **Bundle Visualizer (`vite build --mode analyze`):** Verified `index-*.js` (`56.30 kB` / `18.10 kB` gzip) and `vendor-icons` (`85.31 kB` / `32.15 kB` gzip across `lucide-react` + `react-icons`); no duplicate icon rewrite required.
