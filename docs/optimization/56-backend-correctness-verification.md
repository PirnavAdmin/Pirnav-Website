# Backend Correctness & Security Regression Verification — Phase 08D

**Date:** 2026-12-29  

## 1. Fresh Dependency Restore & Build
- `dotnet restore --force` (`Backend.Tests`): **PASS** (`2.41 s`). Verified `Microsoft.EntityFrameworkCore.SqlServer` and `MySql.EntityFrameworkCore` removal did not break build, EF Core, Pomelo MySQL, or tests.
- `dotnet build --no-restore` (`Backend`): **`0` Error(s)**, `83` pre-existing warning(s) (`0` new warnings).

## 2. Automated Test Suite (`dotnet test --no-restore`)
- **Total:** `30` | **Passed:** **`29`** | **Skipped (Blocked):** `1` (`RealMySqlIntegration_BlockedUntilRemoteTestDbProvisioned`) | **Failed:** `0` (`4 s`).
- Verified:
  - `JobsController` `IMemoryCache` (`2 min` TTL), invalidation on `POST`/`PUT`/`DELETE`, and `404` resilience (`PublicJobsCache_DoesNotBreakOn404Delete_AndInvalidatesOnCreate`).
  - `JobApplicationsController.Dashboard` single `GroupBy` equivalence (`total: 1, pending: 1`).
  - `LeadController.ExportLeads` `StringBuilder` CSV contract.
  - `SEC-01`–`SEC-04` security & isolation checks + `/health/live` (`200 OK`).
  - Source scan for hardcoded `Admin@123`, `ngrok-free.dev`, `SuperSecret`: `0` matches.

## 3. Limitations Retained
- Multi-instance cache consistency, MySQL `GroupBy` SQL execution, resume streaming (`PhysicalFile`), and live MySQL integration remain pending live DB/runtime access.
