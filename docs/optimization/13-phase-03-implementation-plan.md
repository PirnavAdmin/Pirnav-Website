# 13 — Phase 03 Implementation Plan

**Branch:** `perf/optimization` (Parent Baseline: `perf-baseline-eeff29c` @ `eeff29c2a05ce4bef7a1eba0cf75a4ad6047de2e`)  
**Scope:** Layout Stability (`B-01`), Image Optimization (`B-02`), Fonts/Critical CSS (`03.3`), and JS Bundle Optimization (`B-03`) — preserving existing UI, animations, business logic, and security.

---

## Incremental Execution Groups
1. **Group 1 (`B-01` + `03.3`):** Replace `<Suspense fallback={null}>` in `App.jsx` with `<div className="route-loading-shell" aria-hidden="true" />` styled in `src/styles/theme.css`; remove unused render-blocking FontAwesome CDN `<link>` from `index.html`.
2. **Group 2 (`B-02`):** Optimize all 37 referenced heavy JPEG assets (`>250 kB`) via `.NET System.Drawing` JPEG encoder (`Quality = 78`, original dimensions preserved, originals backed up to `scratch/phase02-checkpoint/assets-bak/`).
3. **Group 3 (`B-03`):** Lazy-load `ChatWidget` in `App.jsx` to defer `5.63 kB` + `formValidation` out of the critical initial `index` chunk.
4. **Verification Gate:** `npm run lint`, `npm run build -- --mode analyze`, `npx playwright test` (5/5), and 3x Desktop + 3x Mobile Lighthouse re-benchmarks against `vite preview` (`http://localhost:4173`).
