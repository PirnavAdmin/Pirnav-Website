# 10 — Prioritized Bottleneck Register (Updated Post-Phase 03)

| ID | Priority | Page / Module | Status | Measured Before → After | Assigned Phase |
|---|---|---|---|---|---|
| **B-01** | **P0** | Lazy Route CLS (`App.jsx`, `theme.css`) | **RESOLVED** | Desktop CLS `0.33–0.44` → **`0.0003–0.0711`** | **03** *(Done)* |
| **B-02** | **P0** | Heavy Service/About/Careers Images | **RESOLVED (37 Assets)** | `25,128 kB` → **`4,340 kB`** (`-82.7%`); `/about` Img `-49.3%`, `/careers` Img `-79.2%`, `/services/hr-payroll-solutions` Img `-74.8%` | **03** *(Done)* |
| **B-03a** | **P0** | Unused Render-Blocking FontAwesome CDN | **RESOLVED** | FCP `1.6s–2.9s` → **`917–925ms`** across all routes | **03** *(Done)* |
| **B-03b** | **P1** | Initial JS Animation Execution & Hero LCP (`/`) | **RESOLVED** | `/` Desktop LCP `5463ms → 3206ms` (`-41.3%`), Score `55 → 69`, TBT `327ms → 215ms`; `/` Mobile LCP `4516ms → 3007ms`, Score `79 → 91`; `index-*.js` `117.55 kB → 56.30 kB` | **04** *(Done)* |
| **B-04** | **P1** | Backend API & EF Core (`Controllers/*.cs`, `Program.cs`) | **BLOCKED** | Local MySQL (`:3306`) & Backend (`:5000`) offline | **05–06** |
| **B-05** | **P2** | Nginx Static Caching (`nginx.conf`) | **OPEN** | `expires 7d` (target `1y, immutable` on `/assets/*`) | **07** |
| **B-06** | **P3** | Backend Build Debt (`83` compiler warnings) | **OPEN** | `dotnet build --no-restore`: `83` warnings | **05** |


## Remaining Frontend Items (Retained for Phase 08 Verification)
- **Home Desktop Lighthouse Score:** `69` (LCP `3206ms`, TBT `215ms`, Img Transfer `1013.8 kB`).
- **Home Mobile LCP:** `3007ms`.
- **About Desktop LCP:** `4077ms`.
- **Warm-Cache Home TBT (Single-Run):** Desktop `573ms`, Mobile `391ms`.
- **Icon Consolidation:** Unverified (`vendor-icons` `85.31 kB` / `32.15 kB` gzip).
- **Initial Hero Reveal Behavior:** Modified in Phase 04 (`initial={false}` + `hasMountedHeroRef`); requires user visual acceptance.


## Security Findings Confirmed in Phase 05 Review
- **SEC-01 (P0 / Critical-High):** `JobApplicationsController` `view/{id}` and `download/{id}` lack `[Authorize]` (`Applications.jsx` already sends Bearer token).
- **SEC-02 (P1 / High):** `appsettings.Development.json` does not override remote `u819242402_Website` DB or email worker flags.
- **SEC-03 (P1 / Medium):** `InterviewController.GetInterviewDetails(int id)` is `[AllowAnonymous]` with sequential integer ID.
- **SEC-04 (P2 / High):** `EmsService.cs` contains hardcoded ngrok URL/credentials and `Console.WriteLine` JWT token logging.


## Phase 05 Local Security & Isolation Status (2026-12-29)
- **SEC-01, SEC-02, SEC-03, SEC-04:** Implemented & verified locally via `Backend.Tests` (`24 passed, 1 skipped [MySQL gate], 0 failed`); production hotfix & EMS password rotation remain administrator-controlled.


## Phase 05 Database-Independent Backend Optimizations (2026-12-29)
- **BE-01 (`JobsController`), BE-02 (`ContactController`, `JobApplicationsController`), BE-03 (`AdminController`), BE-04 (`LeadController`), Unused EF Providers:** **CODE-COMPLETE** (verified via `dotnet build` `0` errors + `28/29` xUnit tests passing; live MySQL runtime measurement remains pending DB read-only credentials).
- **Phase 06 Index Proposals (`45-database-optimization-proposals.md`):** **PENDING ADMIN APPROVAL** (4 composite indexes on `Jobs`, `JobApplications`, `ContactMessages`, `EmailOutbox`).


## Phase 07 Infrastructure Updates (2026-12-29)
- **B-05 (`nginx.conf` Static Caching & Compression):** **CODE-COMPLETE** (Vite `/assets/*` `max-age=31536000, immutable`, `index.html` `no-cache`, `upstream` `keepalive 32`, `client_max_body_size 10m`, `gzip_vary`/`comp_level 5`, `/resumes/` `404`, security headers; live Nginx `curl -I` check **BLOCKED** locally).
- **Retained Phase 05 Items for Phase 08:** Cache race/invalidation & multi-instance consistency, MySQL `GroupBy` translation & status equivalence, large resume streaming, unbounded lead reads, fresh NuGet restore, and live MySQL runtime baseline.
- **Deferred Phase 06 (`45-database-optimization-proposals.md`):** 4 composite indexes remain pending admin approval & backup verification.


## Phase 08 Closure Summary (2026-12-29)
- **Home & About Image Transfer:** **RESOLVED** (`/` Desktop `489.3 KB`, Mobile `324.9 KB`; `/about` Desktop `465.9 KB`, Mobile `288.0 KB`).
- **About Page LCP & Animation:** **IMPROVED** (Mobile Score `91`, LCP `3328ms`; Desktop LCP `3820ms`).
- **Retained External Blockers:** Live MySQL profiling, Phase 06 index execution, Nginx/Docker runtime validation, and production security hotfix deployment + EMS credential rotation.
