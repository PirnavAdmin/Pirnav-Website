# Phase 04 Implementation Plan — Animation & Rendering Optimization

**Date:** 2026-12-29  
**Branch:** `perf/optimization` (Baseline tag: `perf-baseline-eeff29c`)  
**Phase Status:** In Progress — Verification Pending  

## 1. Objective
Improve Home (`/`) Largest Contentful Paint (LCP), initial JavaScript execution, Total Blocking Time (TBT), and animation/scroll lifecycle hygiene across the PIRNAV frontend while preserving 100% of existing visual design, animations, interactions, accessibility, and business logic.

## 2. Incremental Implementation Groups

### Group 1 — Hero LCP Render-Delay Elimination & Home Lenis Cleanup
- **`Frontend/src/Components/Dashboard/Dashboard.jsx`:**
  - Set `initial={false}` on `<AnimatePresence mode="wait" initial={false}>` for the hero visual stage so slide 1 (`enterprise-hero-extracted.jpg`) renders immediately at `opacity: 1` on first paint while subsequent slide transitions retain their crossfade/scale animation.
  - Add explicit `width={1048} height={650} decoding="sync"` on `img.h1-hero-enterprise-img` to avoid delayed async decode and reserve intrinsic aspect ratio.
- **`Frontend/src/Components/Dashboard/useHomeLenis.js`:**
  - Remove global `ScrollTrigger.config({ ignoreMobileResize: true })` mutation to avoid side-effects across route transitions.

### Group 2 — Below-the-Fold Deferred Rendering, Lazy Images, `LazyMotion`, & Lenis Lifecycle Parity
- **`Frontend/src/Components/Dashboard/Dashboard.jsx`:**
  - Guard `heroTextRef` GSAP `fromTo` (`{ y: 18, opacity: 0 }`) with `hasMountedHeroRef` so initial mount paints hero headline and CTAs immediately without `opacity: 0` delay, while keeping the reveal animation on slide switches.
  - Lazy-load below-the-fold sections (`ApproachJourney`, `FeaturedServicesBento`, `InteractiveProductSpotlight`, `SnapshotBlogsSection`, `FinalCtaSection`) via `React.lazy` + `<Suspense>` with reserved `minHeight` placeholders to prevent CLS.
  - Switch `Dashboard.jsx` from full `motion` to `<LazyMotion features={domAnimation}>` and `m.div`.
- **`Frontend/src/Components/Dashboard/InteractiveProductSpotlight.jsx`:**
  - Change below-the-fold `img.cd-ps-browser-img` from `loading="eager"` to `loading="lazy"` (deferring `peoplehrsync-live.jpg`, `202.3 kB`).
- **`Frontend/src/Components/Dashboard/ClientsSection.jsx`:**
  - Change below-the-fold marquee client logo `<img>` elements from `loading="eager"` to `loading="lazy"`.
- **`Frontend/src/Components/Products/useProductsLenis.js` & `Frontend/src/Components/Services/useServicesLenis.js`:**
  - Remove global `ScrollTrigger.config({ ignoreMobileResize: true })` mutation.
  - Restore `gsap.ticker.lagSmoothing(500, 33)` on unmount in `useProductsLenis.js`.

## 3. Rollback Plan
- Recoverable Phase 03 checkpoint stored in `scratch/phase03-checkpoint/` with SHA-256 manifest, plus Git branch `perf/optimization` / tag `perf-baseline-eeff29c`.
- Each group can be reverted independently via `git checkout -- <file>`.
