# 00 — Master Optimization Plan

**Project:** PIRNAV Website (`Frontend` React 19 + Vite 7, `Backend` ASP.NET Core 8 + MySQL, `Infrastructure` Nginx + Docker Compose)  
**Baseline Commit:** `eeff29c2a05ce4bef7a1eba0cf75a4ad6047de2e` (`main`)  
**Orchestration:** GSD + Phase-Gated Approval Checkpoints

---

## Objectives & Guardrails
- Optimize end-to-end performance (Core Web Vitals, bundle/asset payloads, animation efficiency, API latency, MySQL query efficiency, Nginx caching/compression) while **preserving** existing UI design, animations, accessibility, business logic, authentication, and security.
- **Evidence-First Rule:** Candidate optimizations (caching, response compression, database indexes, dependency consolidation, `AsNoTracking`) are applied **only after** Phase 02 baseline measurements confirm real bottlenecks.
- **Benchmarking Rule:** Benchmark production builds (`vite build` + `vite preview` / Nginx), not only the Vite dev server. Use at least 3 consistent runs for initial baselines and 5+ runs for final before/after comparisons, with sufficient API request samples for p50/p95/p99 percentiles.

---

## 10-Phase Roadmap Summary

| Phase | Name | Primary Gate / Deliverable |
|---|---|---|
| **00** | Ecosystem Discovery & Tool Selection | Approved discovery, tool matrix & roadmap *(Complete)* |
| **01** | Project Safety, Git Baseline & Regression Baseline | Clean Git baseline, architecture audit, build/lint & browser baseline *(Current)* |
| **02** | Performance Benchmarking | Lab CWV (Lighthouse), bundle treemap, `dotnet-counters` & SQL baseline (`04-performance-baseline.md`) |
| **03** | Frontend Asset & Bundle Optimization | WebP/AVIF asset optimization, icon/chunk audit (`>=30%` heavy asset reduction target) |
| **04** | Animation & Rendering Optimization | Audit & optimize 4 Lenis hooks, GSAP timelines, Framer Motion & rAFs (`05-animation-audit.md`) |
| **05** | Backend & API Optimization | Evidence-backed `ResponseCompression`, `AsNoTracking`, `OutputCache`/`IMemoryCache` |
| **06** | Database Optimization | EF Core SQL profiling, projections, pagination, MySQL indexes & non-blocking startup |
| **07** | Infrastructure Optimization | `nginx.conf` immutable asset caching, `webp`/`avif` headers, gzip/Brotli tuning |
| **08** | Full Regression & Performance Testing | Playwright smoke suite + Browser QA + 5-run benchmark comparison (`09-before-after-performance-report.md`) |
| **09** | Deployment, Rollback & Monitoring | Release checklist, verified rollback plan & ongoing monitoring setup |
