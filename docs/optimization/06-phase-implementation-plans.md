# 06 — Phase Implementation Plans

Each phase requires explicit user approval before execution and updates `.planning/STATE.md`.

## Phase 01 — Project Safety, Git Baseline & Regression Baseline
- Verify clean Git working tree (`main` @ `eeff29c`), propose dedicated branch & tag.
- Run `npm run lint`, `npm run build`, and `dotnet build --no-restore`.
- Run non-mutating Browser Subagent baseline across all public routes, 19 service pages, and admin guards.
- Produce `03-architecture-audit.md`, Playwright smoke plan, and initial planning docs.

## Phase 02 — Performance Benchmarking *(Pending Tool Approvals)*
- Install approved benchmarking tools (`lighthouse`, `rollup-plugin-visualizer`, `dotnet-counters`, optional `MiniProfiler` / Playwright).
- Measure production Vite build (`vite preview`) across 3+ runs (cold/warm cache, desktop/mobile).
- Capture API p50/p95/p99 and EF Core SQL baselines. Populate `04-performance-baseline.md`.

## Phase 03 — Frontend Asset & Bundle Optimization
- Convert oversized PNG/JPEG assets (`>500 kB`) to optimized WebP/AVIF while preserving visual quality.
- Audit `vendor-icons` (`lucide-react` + `react-icons`), font loading, and `App.jsx` chunk boundaries.

## Phase 04 — Animation & Rendering Optimization
- Audit `useHomeLenis.js`, `useProductsLenis.js`, `useServicesLenis.js`, `useAboutLenis.js`, `useModalFocus.js`, GSAP ScrollTriggers, and Framer Motion transitions.
- Document findings in `05-animation-audit.md` and fix only measured leaks/thrashing.

## Phase 05 — Backend & API Optimization
- Based on Phase 02 measurements, evaluate `AddResponseCompression`, `AsNoTracking()`, `OutputCache`/`IMemoryCache` on read-only endpoints, and `EmsService`/CORS hardening.

## Phase 06 — Database Optimization
- Based on SQL profiler evidence, add EF Core `Select` projections, pagination, MySQL composite indexes, and non-blocking startup schema checks.

## Phase 07 — Infrastructure Optimization
- Tune `Frontend/nginx.conf` (`expires 1y, immutable` for hashed `/assets/`, `webp`/`avif` MIME/caching, gzip/Brotli and proxy buffer settings).

## Phase 08 — Full Regression & Performance Testing
- Execute Playwright smoke suite + Antigravity Browser 8-viewport QA + 5-run before/after benchmarks (`09-before-after-performance-report.md`).

## Phase 09 — Deployment, Rollback & Monitoring
- Finalize deployment checklist, verify rollback procedure, and document optional `web-vitals` / `dotnet-counters` monitoring.
