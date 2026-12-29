# Final Release Change Inventory — Phase 09A

**Date:** 2026-12-29  
**Branch:** `perf/optimization` | **Baseline:** `perf-baseline-eeff29c` (`eeff29c2a05ce4bef7a1eba0cf75a4ad6047de2e`)  
**Sanitized Final Checkpoint:** `scratch/phase09A-final-checkpoint/` (`159` files + `SHA256-FINAL-CHECKPOINT.txt`)

## 1. Categorized Change Inventory (vs. Baseline `eeff29c`)
- **Frontend Performance & Animation:**
  - `Frontend/index.html` (removed unused FontAwesome CDN stylesheet)
  - `Frontend/src/App.jsx`, `Frontend/src/styles/theme.css` (`Suspense` height shells + lazy `ChatWidget`)
  - `Frontend/src/Components/Dashboard/Dashboard.jsx` (below-the-fold `React.lazy`, `LazyMotion` `domAnimation`, `AnimatePresence initial={false}`, `hasMountedHeroRef`, `decoding="sync"`, explicit dimensions)
  - `Frontend/src/Components/Dashboard/about.jsx` (hero `sculpture` `opacity: 1` initial paint, `decoding="sync"`, `loading="lazy"` on capability frame, `LazyMotion`)
  - `Frontend/src/Components/Dashboard/InteractiveProductSpotlight.jsx`, `ClientsSection.jsx` (`loading="lazy"` on below-the-fold images)
  - `Frontend/src/Components/Dashboard/useHomeLenis.js`, `Frontend/src/Components/Products/useProductsLenis.js`, `Frontend/src/Components/Services/useServicesLenis.js` (removed global `ScrollTrigger.config` mutation; `lagSmoothing(500, 33)` cleanup)
- **Image Assets:**
  - 37 heavy JPEGs compressed in Phase 03 (`25.1 MB → 4.3 MB`) + 7 JPEGs resized/compressed in Phase 08 (`1169.0 KB → 389.5 KB`) across `bento-services/`, `products-live/`, `about-team.jpg`, `careers-hero-team.jpg`, `innovation.jpg`, and `/services/*`.
- **Backend Performance:**
  - `Backend/Controllers/JobsController.cs` (async EF Core + `AsNoTracking` + `IMemoryCache` `2m` TTL & invalidation)
  - `Backend/Controllers/ContactController.cs` (async EF Core + `AsNoTracking`)
  - `Backend/Controllers/JobApplicationsController.cs` (async `ReadAllBytesAsync` + single-query `GroupBy` `Dashboard`)
  - `Backend/Controllers/AdminController.cs` (removed redundant `.Include(x => x.Job)` in `GetRecentApplications`)
  - `Backend/Controllers/LeadController.cs` (`AsNoTracking` + `StringBuilder` CSV export)
  - `Backend/Pirnav.API.csproj` (removed unused `Microsoft.EntityFrameworkCore.SqlServer` & `MySql.EntityFrameworkCore`)
- **Security Remediation & Isolation:**
  - `Backend/Controllers/JobApplicationsController.cs` (`SEC-01`: `[Authorize(Roles = "Admin,SuperAdmin")]` on `ViewResume`/`DownloadResume`)
  - `Backend/Security/DatabaseIsolationGuard.cs` (`SEC-02`: fail-closed test DB allowlist)
  - `Backend/Controllers/InterviewController.cs` (`SEC-03`: `[Authorize(Roles = "Admin,SuperAdmin")]` on `details/{id}`)
  - `Backend/Services/EmsService.cs` (`SEC-04`: externalized `EmsSettings:*`, removed raw JWT/response `Console.WriteLine`, per-request `HttpRequestMessage`)
  - `Backend/Services/EmailIsolation.cs` (`IEmailService`, `FakeEmailCapture`, `NoOpEmailService`) + 8 consumer updates
  - `Backend/Program.cs` (`DatabaseIsolationGuard`, DI test doubles in `Development`/`Testing`, `/resumes` static-file `404` guard, `/health/live`)
- **Automated Tests & Tooling:**
  - `Backend.Tests/` (`Pirnav.API.Tests.csproj`, `SecurityAndIsolationTests.cs`, `AuthorizationAndRoutingTests.cs`, `OptimizationAndCacheTests.cs`, `SchemaAndMySqlGateTests.cs`)
  - `Frontend/playwright.config.js`, `Frontend/tests/smoke/` (`4` specs), `Frontend/package.json` / `package-lock.json`, `Frontend/vite.config.js`, `Backend/.config/dotnet-tools.json`
- **Infrastructure & Documentation:**
  - `Frontend/nginx.conf`, `Backend/Dockerfile`, `Backend/.dockerignore`, `Frontend/.dockerignore`, `docker-compose.yml`
  - `docs/optimization/*` (`00`–`78` + `schema-u819242402_Website_perf.sql`), `.planning/STATE.md`

## 2. Files Excluded From Release Commit
- **Do NOT commit:** `Frontend/test-results/` (ephemeral Playwright output — `.gitignore` currently only ignores `**/.vs/`, `**/bin/`, `**/obj/`), `Frontend/dist/`, `Backend/bin/`, `Backend/obj/`, local `dotnet user-secrets`, or `scratch/` artifacts.
- **Recommended Commit / PR Strategy:** Separate **(1)** Urgent Security Hotfix PR onto `main`, **(2)** Frontend + Optimization PR, **(3)** Infrastructure PR (or staged together after Phase 09 admin verification).
