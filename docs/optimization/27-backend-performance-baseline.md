# Backend Performance Baseline — Phase 05B

**Date:** 2026-12-29  
**Runtime Status:** **BLOCKED AT ENVIRONMENT APPROVAL GATE** (Remote DB `u819242402_Website` must not be accessed without explicit isolated test DB setup; backend process not started).

## 1. Static Performance Audit Summary (Phase 05B.2)
All findings below are **static-code hypotheses** pending runtime verification once an isolated test DB is approved:

### EF Core
- **Synchronous DB Calls:** `JobsController` (`GetAll`, `GetPublicJobs`, `GetPublicJobById`, `Create`, `Update`, `Delete`), `ContactController` (`GetAllMessages`, `GetById`, `GetUnreadCount`, `Mark*`, `Delete`), `LeadController.ExportLeads`, `InterviewController.GetAll`, `InterviewFeedbackController.GetAllFeedbacks`, and `JobApplicationsController` (`ViewResume`, `DownloadResume`, `Dashboard`) execute synchronous `.ToList()`, `.FirstOrDefault()`, `.Count()`, and `.SaveChanges()` calls instead of `async`/`await` with `CancellationToken`.
- **Sequential Queries:** `AdminController.GetDashboardSummary` executes 4 sequential `CountAsync` queries (`ContactMessages`, `Jobs`, `JobApplications`, `Services`).
- **Unnecessary `Include`:** `AdminController.GetRecentApplications` calls `.Include(x => x.Job)` before `.Select(x => new { ..., position = x.Job.JobTitle })`.
- **Missing `AsNoTracking` & Pagination:** `LeadController.GetLeads` and `ExportLeads` load the entire `Leads` table without `.AsNoTracking()` or pagination; `ExportLeads` uses `csv += ...` string concatenation inside `foreach` (`O(N^2)` allocations).

### ASP.NET Core, Caching & Compression
- **No Public Response Caching:** `GET /api/Jobs/public`, `GET /api/Jobs/public/{id}`, and `GET /api/Demo/products` do not use `IMemoryCache` or `ResponseCache`.
- **No ASP.NET Response Compression:** `AddResponseCompression` is not configured (must be evaluated alongside Nginx gzip in Phase 07 to avoid double compression).
- **Redundant NuGet Providers:** `Pirnav.API.csproj` references `MySql.EntityFrameworkCore` (`8.0.22`), `Pomelo.EntityFrameworkCore.MySql` (`8.0.3`), and `Microsoft.EntityFrameworkCore.SqlServer` (`8.0.24`), though `Program.cs` only uses Pomelo.

### External Integrations
- `EmsService.cs` hardcodes an ngrok URL (`https://marian-undeported-shanon.ngrok-free.dev/`), credentials, mutates `_httpClient.DefaultRequestHeaders` on a typed client, and prints JWT tokens to `Console.WriteLine`.

## 2. Runtime, API & DB Baselines (Pending Approval)
- `dotnet-counters` runtime metrics: **PENDING** (awaiting isolated test DB approval).
- `GET /api/Jobs/public` & `GET /api/Jobs/public/{id}` latency baseline: **PENDING**.
- MySQL `EXPLAIN` & query timing diagnostics: **PENDING**.
