# 05 — Animation & Rendering Audit

**Scope:** `GSAP 3.15.1`, `Lenis 1.3.30` (`useHomeLenis.js`, `useProductsLenis.js`, `useServicesLenis.js`, `useAboutLenis.js`), `Framer Motion 12.35.2`, `Smooothy 0.0.35`, `useModalFocus.js`.

---

## 1. Measured Runtime Findings
- **5-Cycle Route Memory Check (`/about → / → /products → /services → /about` × 5):**
  - `performance.memory.usedJSHeapSize`: **`12.11 MB` start → `12.11 MB` end** (`0.00 MB` net heap growth across 20 route transitions + wheel scrolling).
- **Main-Thread Long Tasks (Lighthouse):**
  - `5–7` long tasks (`>50ms`) on initial load across core routes (`TBT`: `114–221ms` desktop, `100–263ms` mobile), driven primarily by initial JS bundle parse/hydration (`vendor-react` + `vendor-scroll` + `vendor-motion`) rather than steady-state animation leaks.
- **Desktop CLS (`0.33–0.44`) on Lazy Routes:**
  - `/products` (`0.3724`), `/services` (`0.3742`), `/contact` (`0.3322`), `/careers` (`0.3337`), `/blogs` (`0.4396`), `/services/hr-payroll-solutions` (`0.4398`) exhibit high Desktop CLS because `<Suspense fallback={null}>` in `App.jsx` collapses `<main>` height while the lazy route chunk loads, shifting `<Footer />` down upon mount.

## 3. Phase 04 Resolution Summary
- **Lenis Hooks Unified:** Removed global `ScrollTrigger.config({ ignoreMobileResize: true })` mutations from `useHomeLenis.js`, `useProductsLenis.js`, and `useServicesLenis.js`, and added `gsap.ticker.lagSmoothing(500, 33)` unmount cleanup to `useProductsLenis.js` (matching `useHomeLenis`, `useServicesLenis`, `useAboutLenis`).
- **Hero Render-Delay Eliminated (`Dashboard.jsx`):** Added `initial={false}` on `<AnimatePresence mode="wait">` and guarded `heroTextRef` GSAP `fromTo` with `hasMountedHeroRef` so slide 1 paints immediately without `opacity: 0` delay.
- **Framer Motion (`Dashboard.jsx`):** Converted `Dashboard.jsx` to `<LazyMotion features={domAnimation}>` + `m.div`.
- **20-Cycle Lifecycle Check:** `12.78 MB` start → `12.78 MB` end (`0 MB` net heap delta), `0` console/page errors.
