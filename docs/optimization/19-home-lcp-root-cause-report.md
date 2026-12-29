# Home LCP Root Cause Report — Phase 04

**Date:** 2026-12-29  
**Target Route:** `/` (`http://localhost:4173/`)  
**Phase 03 Baseline:** Desktop Score `55` (LCP `5463ms`, TBT `327ms`, CLS `0.0044`); Mobile Score `79` (LCP `4516ms`, TBT `220ms`, CLS `0`)

## 1. Root Cause Findings (Lighthouse `13.9.1` Profiling)
- **LCP Element (Desktop & Mobile):** `div.h1-hero-enterprise-slide > img.h1-hero-enterprise-img` (`src="/assets/enterprise-hero-extracted-96zNxEDK.jpg"`, `118 kB` transfer).
- **Primary Bottleneck — Element Render Delay (not network download):**
  - Desktop LCP breakdown: TTFB `43.2ms`, Resource load delay `272.2ms`, Resource load duration `22.8ms`, **Element render delay `1229.8ms`**.
  - Mobile LCP breakdown: TTFB `8.9ms`, Resource load delay `175.9ms`, Resource load duration `17.6ms`, **Element render delay `689.8ms`**.
- **Causes Identified in Source:**
  1. `<AnimatePresence mode="wait">` in `Dashboard.jsx` initialized the first hero slide at `opacity: 0`, delaying LCP paint until Framer Motion hydrated and completed its entrance transition.
  2. `heroTextRef` GSAP `fromTo` (`{ y: 18, opacity: 0 }`) hid hero copy/CTAs on initial mount.
  3. Main-thread contention from eager below-the-fold sections (`ApproachJourney`, `FeaturedServicesBento`, `InteractiveProductSpotlight`, `SnapshotBlogsSection`, `FinalCtaSection`) and `vendor-react` (`874ms` scripting Desktop / `534ms` Mobile) + `vendor-scroll` (`473ms` long task Desktop).
  4. Below-the-fold `loading="eager"` images competing for initial bandwidth and decode: `peoplehrsync-live.jpg` (`202.3 kB` in `InteractiveProductSpotlight.jsx`) and 42 marquee `<img>` tags in `ClientsSection.jsx`.

## 2. Measured Impact by Optimization Group

| Stage | Desktop Score | Desktop LCP | Desktop TBT | Desktop CLS | Mobile Score | Mobile LCP | Mobile FCP | Mobile CLS |
|---|---|---|---|---|---|---|---|---|
| Phase 03 Baseline (3x median) | 55 | 5463ms | 327ms | 0.0044 | 79 | 4516ms | — | 0.0000 |
| Group 1 (`initial={false}`, `decoding="sync"`, `width/height`) | 97 | 1065ms | 64ms | 0.0270 | 77 | 4947ms | 2234ms | 0.0000 |
| Group 2b (+ lazy sections, `loading="lazy"`, `LazyMotion`) | **100** | **732ms** | **32ms** | 0.0270 | **87** | **3365ms** | **1457ms** | **0.0000** |

*Note: Single-run Group 1 & Group 2b diagnostic measurements above; final multi-run medians across all 5 core routes are recorded in `22-phase-04-verification-report.md`.*
