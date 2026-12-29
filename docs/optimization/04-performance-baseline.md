# 04 — Performance Baseline

**Target:** Vite Production Preview (`http://localhost:4173`, `vite v7.3.8`)  
**Methodology:** 3 comparable Lighthouse `13.9.1` runs per core route (Desktop `1440×900` + Mobile) using Playwright Chromium `161.0.8219.4`; 1 Desktop run on secondary routes; CDP pass across 19 `/services/*` routes. *(Note: Lab metrics only — real-user INP/RUM not measured.)*

---

## 1. Core Routes — Desktop Medians (3 Runs Each)

| Route | Perf Score | FCP (ms) | LCP (ms) | CLS | TBT (ms) | SI (ms) | Main Thread (ms) | Long Tasks | Reqs | JS (kB) | CSS (kB) | Img (kB) | Unused JS (kB) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | **51** | 2324 | 5823 | 0.0044 | 221 | 4053 | 2373 | 7 | 37 | 243.8 | 37.2 | 1188.0 | 86.1 |
| `/products` | **50** | 1663 | 3320 | **0.3724** | 114 | 2423 | 1804 | 5 | 13 | 254.3 | 37.2 | 412.4 | 83.5 |
| `/services` | **41** | 1946 | 3814 | **0.3742** | 212 | 2399 | 1702 | 6 | 15 | 251.3 | 41.1 | 278.2 | 79.4 |
| `/about` | **58** | 1937 | 4429 | 0.0826 | 134 | 2960 | 1842 | 6 | 20 | 251.9 | 42.2 | 1119.1 | 86.9 |
| `/contact` | **53** | 1706 | 3300 | **0.3322** | 128 | 2204 | 1457 | 6 | 16 | 255.0 | 42.4 | 61.8 | 89.4 |

## 2. Core Routes — Mobile Medians (3 Runs Each)

| Route | Perf Score | FCP (ms) | LCP (ms) | CLS | TBT (ms) | SI (ms) | Main Thread (ms) | Img (kB) |
|---|---|---|---|---|---|---|---|---|
| `/` | **66** | 2936 | 5391 | 0 | 263 | 6642 | 2662 | 871.6 |
| `/products` | **92** | 1647 | 3143 | 0 | 100 | 1944 | 1833 | 412.4 |
| `/services` | **86** | 1973 | 3889 | 0 | 120 | 2979 | 1838 | 278.2 |
| `/about` | **86** | 1883 | 3819 | 0 | 140 | 2158 | 1786 | 941.3 |
| `/contact` | **90** | 1682 | 3293 | 0 | 102 | 2554 | 1621 | 61.8 |

## 3. Secondary Routes (Desktop, 1 Run)

| Route | Perf Score | FCP (ms) | LCP (ms) | CLS | TBT (ms) | Img (kB) |
|---|---|---|---|---|---|---|
| `/careers` | **40** | 2476 | 4794 | **0.3337** | 149 | 726.1 |
| `/blogs` | **55** | 1944 | 1944 | **0.4396** | 137 | 1001.6 |
| `/services/hr-payroll-solutions` | **34** | 1940 | 4583 | **0.4398** | 287 | 1530.6 |
| `/admin-login` | **72** | 2016 | 2716 | 0 | 26 | 36.5 |

## 4. Bundle Analysis (`rollup-plugin-visualizer` `7.3.0`)
Top packages by unminified rendered size (and gzip):
- `app-src`: `1522.0 kB` rendered (`321.1 kB` gzip)
- `react-dom`: `548.2 kB` (`95.9 kB` gzip)
- `gsap`: `437.1 kB` (`128.8 kB` gzip)
- `motion-dom` + `framer-motion` + `motion-utils`: `383.5 kB` (`129.1 kB` gzip)
- `react-router`: `88.1 kB` (`21.5 kB` gzip)
- `lucide-react` (`79.4 kB` / `49.4 kB` gzip) + `react-icons` (`49.3 kB` / `19.6 kB` gzip)
- `lenis`: `38.8 kB` (`9.7 kB` gzip)

## 5. Backend & Database Baseline Status
- **Status:** **BLOCKED (Safe Local Environment Unavailable)**
- Local MySQL (`localhost:3306`) and Backend (`localhost:5000`) are not running; `Backend` was not started against an unverified DB to avoid touching production databases or triggering real emails/AWS calls.
- **API Inventory Completed:** 11 Controllers inventoried (`Admin`, `Chat`, `Contact`, `Demo`, `Interview`, `InterviewFeedback`, `JobApplications`, `Jobs`, `Lead`, `Managers`, `Base`). Public read-only `GET` endpoints include `GET /api/Jobs/public` and `GET /api/Jobs/public/{id}`.


---

## Phase 05A/05B Backend Baseline Status (2026-12-29)
- **Runtime / API / MySQL Baseline:** **GATED** at Environment Approval Gate (`appsettings.json` points to remote `u819242402_Website` with `DemoEmailSettings:EnableOutboxDelivery = true`; backend not started until isolated test DB + safe overrides are approved).
- **Static Inventory Completed:** 11 controllers (`54` endpoints), startup safety matrix, and static EF Core/ASP.NET Core/security register (`26-api-endpoint-inventory.md`, `27-backend-performance-baseline.md`, `28-backend-bottleneck-register.md`).
