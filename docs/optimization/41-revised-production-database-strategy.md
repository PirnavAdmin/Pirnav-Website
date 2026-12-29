# Revised Production Database Strategy — Phase 05

**Date:** 2026-12-29  
**Configured Database:** `u819242402_Website` (treated as live production; remote MySQL hosting admin panel unavailable for separate DB provisioning).

## 1. Revised Task Classification
1. **Database-Independent Code Optimization (Completed in Phase 05):**
   - Async EF Core conversion, `.AsNoTracking()` on read-only queries, `IMemoryCache` + invalidation on `JobsController`, single-query `GroupBy` in `JobApplicationsController.Dashboard`, redundant `.Include` removal in `AdminController.GetRecentApplications`, `StringBuilder` CSV generation in `LeadController.ExportLeads`, and removal of unused `SqlServer` / `MySql.EntityFrameworkCore` NuGet packages.
2. **Authorized Production Read-Only Diagnostics (GATED):**
   - Requires a dedicated database-level read-only MySQL user and explicit `ProductionReadOnlyDiagnostics` authorization before running `dotnet-counters`, sequential `GET /api/Jobs/public` baselines, or MySQL `EXPLAIN`.
3. **Database Schema / Index Changes (Pending Admin Approval — Phase 06 Proposals):**
   - Forward/rollback `CREATE INDEX` scripts prepared in `45-database-optimization-proposals.md`; zero DDL executed automatically.
4. **Tests Unsafe Against Production (Explicitly Blocked):**
   - Write-based MySQL integration tests (`POST`/`PUT`/`DELETE`) remain blocked (`RealMySqlIntegration_BlockedUntilRemoteTestDbProvisioned` skipped).
