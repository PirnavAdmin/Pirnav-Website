# 09 — Before & After Performance Report (Phase 02 Baseline → Phase 03)

**Environment:** `vite preview --port 4173` (`vite v7.3.8`), Lighthouse `13.9.1`, Chromium `161.0.8219.4` (3 runs per core route; 1 run on secondary routes). *(Lab metrics only.)*

## Desktop Medians (Before → After)
| Route | Score | FCP (ms) | LCP (ms) | CLS | TBT (ms) | Img Transfer (kB) |
|---|---:|---:|---:|---:|---:|---:|
| `/` | 51 → **55** | 2324 → **918** | 5823 → **5463** | 0.0044 → **0.0044** | 221 → 327 | 1188.0 → 1188.0 |
| `/products` | 50 → **76** | 1663 → **918** | 3320 → **3299** | 0.3724 → **0.0184** | 114 → 124 | 412.4 → 412.4 |
| `/services` | 41 → **74** | 1946 → **920** | 3814 → **3533** | 0.3742 → **0.0187** | 212 → **121** | 278.2 → 278.2 |
| `/about` | 58 → **72** | 1937 → **918** | 4429 → **4045** | 0.0826 → **0.0003** | 134 → **97** | 1119.1 → **567.8** |
| `/contact` | 53 → **77** | 1706 → **918** | 3300 → **3238** | 0.3322 → **0.0112** | 128 → **106** | 61.8 → 61.8 |

## Mobile Medians (Before → After)
| Route | Score | FCP (ms) | LCP (ms) | CLS | TBT (ms) | Img Transfer (kB) |
|---|---:|---:|---:|---:|---:|---:|
| `/` | 66 → **79** | 2936 → **919** | 5391 → **4516** | 0 → 0 | 263 → **220** | 871.6 → 871.6 |
| `/products` | 92 → **92** | 1647 → **919** | 3143 → 3151 | 0 → 0 | 100 → 115 | 412.4 → 412.4 |
| `/services` | 86 → **88** | 1973 → **925** | 3889 → **3545** | 0 → 0.0006 | 120 → 180 | 278.2 → 278.2 |
| `/about` | 86 → **89** | 1883 → **917** | 3819 → **3518** | 0 → 0 | 140 → 142 | 941.3 → **389.9** |
| `/contact` | 90 → **91** | 1682 → **917** | 3293 → **3219** | 0 → 0.0778 | 102 → 106 | 61.8 → 61.8 |

## Secondary Desktop Routes (1 Run)
- `/careers`: Score **40 → 82**, LCP `4794 → 2636ms`, CLS `0.3337 → 0.0113`, Img `726.1 → 151.2 kB` (`-79.2%`)
- `/blogs`: Score **55 → 84**, CLS `0.4396 → 0.0298`, Img `1001.6 → 373.1 kB` (`-62.8%`)
- `/services/hr-payroll-solutions`: Score **34 → 78**, LCP `4583 → 2848ms`, CLS `0.4398 → 0.0711`, TBT `287 → 121ms`, Img `1530.6 → 385.0 kB` (`-74.8%`)
- `/admin-login`: Score **72 → 84**, LCP `2716 → 2402ms`, CLS `0 → 0`


---

## Phase 04 Update (Phase 03 → Phase 04 Medians on Core Routes)
- **Home `/` Desktop (5 runs):** Score `55 → 69`, LCP `5463ms → 3206ms` (`-41.3%`), TBT `327ms → 215ms` (`-34.3%`), CLS `0.0044 → 0.0044`, Img Transfer `1188.0 kB → 1013.8 kB`.
- **Home `/` Mobile (5 runs):** Score `79 → 91`, LCP `4516ms → 3007ms` (`-33.4%`), TBT `220ms → 191ms`, CLS `0 → 0`, Img Transfer `871.6 kB → 457.7 kB` (`-47.5%`).
- **Warm-Cache Home `/`:** Desktop LCP `2307ms`; Mobile LCP `1109ms` (Score `91`).
- **Secondary Core Routes (3-run medians):** `/products` (D: `75`, LCP `3081ms`; M: `93`, LCP `3069ms`), `/services` (D: `76`, LCP `3446ms`; M: `89`, LCP `3452ms`), `/about` (D: `71`, LCP `4077ms`; M: `88`, LCP `3526ms`), `/contact` (D: `77`, LCP `3153ms`; M: `91`, LCP `3143ms`).


---

## Phase 05 Backend Optimization Update (2026-12-29)
- **Code-Level Optimizations Completed:** Async EF Core + `AsNoTracking` (`Jobs`, `Contact`, `JobApplications`, `Lead`), `IMemoryCache` + invalidation on `JobsController`, 6-to-1 `GroupBy` query in `JobApplicationsController.Dashboard`, redundant `.Include` removal in `AdminController.GetRecentApplications`, `StringBuilder` CSV export in `LeadController.ExportLeads`, and removal of unused `SqlServer`/`MySql.EntityFrameworkCore` packages.
- **Runtime Metrics:** Still **BLOCKED** (no dedicated read-only MySQL user for `u819242402_Website`; backend not started against production).


---

## Phase 07 Infrastructure & Container Update (2026-12-29)
- **Nginx (`Frontend/nginx.conf`):** Configured `max-age=31536000, immutable` for `/assets/*`, `no-cache` for `index.html`, `upstream backend_upstream` (`keepalive 32`), `client_max_body_size 10m`, `gzip_vary on` + `gzip_comp_level 5`, `/resumes/` `404`, and security headers.
- **Containers & Health:** Optimized `Backend/Dockerfile` restore layer caching, `.dockerignore` exclusions, `docker-compose.yml` localhost port binding & log rotation, and added `/health/live` in `Backend/Program.cs`.
- **Runtime Container/Nginx Verification:** **BLOCKED** (Docker and Nginx not installed locally).


---

## Phase 08 Final Benchmark Update (2026-12-29)
- **Home `/` Image Transfer:** Desktop `1188.0 KB → 489.3 KB` (`-58.8%`); Mobile `871.6 KB → 324.9 KB` (`-62.7%`).
- **About `/about`:** Desktop Score `58 → 71`, LCP `4429ms → 3820ms`, Img `1119.1 KB → 465.9 KB` (`-58.4%`); Mobile Score `86 → 91`, LCP `3819ms → 3328ms`, TBT `140ms → 98ms`, Img `941.3 KB → 288.0 KB` (`-69.4%`).
- **Warm-Cache Home `/`:** Desktop Score `70`, LCP `2230ms`; Mobile Score `93`, LCP `1102ms`, CLS `0`.
*(Full tables & methodology notes in `60-final-performance-benchmark.md`.)*


---

## Phase 08H Controlled Revalidation (2026-12-29)
- **Desktop (`1350×940, 1x CPU, 10240 kbps`):** `/` Score **100** (LCP `719ms`, TBT `15ms`, Img `489.3 KB`); `/about` Score **100** (LCP `805ms`, TBT `0ms`, Img `465.9 KB`); `/products`, `/services`, `/contact` all Score **100** (LCP `675–719ms`, TBT `0ms`). Warm-cache `/` Score **100** (LCP `331ms`).
- **Mobile (`412×823, 4x CPU, 1638.4 kbps`):** `/` Score **92** (LCP `3002ms`, TBT `184ms`, CLS `0`, Img `278.9 KB`); `/about` Score **92** (LCP `3301ms`, TBT `97ms`, CLS `0`, Img `288.0 KB`). Warm-cache `/` Score **93** (LCP `1108ms`, CLS `0`).
*(Full individual run tables in `64-controlled-final-performance-results.md`.)*


---

## Phase 09A Final Scope-Frozen Summary
- See [75-final-performance-summary.md](file:///c:/Users/Dell/Desktop/Pirnav%20Website/Pirnav%20Website/docs/optimization/75-final-performance-summary.md) for the management-ready summary and [77-final-project-handover.md](file:///c:/Users/Dell/Desktop/Pirnav%20Website/Pirnav%20Website/docs/optimization/77-final-project-handover.md) for administrator release gates.
