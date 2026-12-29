# Backend Bottleneck & Security Register — Phase 05B

**Date:** 2026-12-29  

## 1. Confirmed Security & Safety Findings
| ID | Priority | Endpoint / File | Symptom / Finding | Root Cause | Recommended Fix | Phase |
|---|---|---|---|---|---|---|
| **SEC-01** | **P0** | `JobApplicationsController.cs` (`view/{id}`, `download/{id}`) | Resume view/download endpoints lack `[Authorize]` | Missing `[Authorize(Roles = "Admin,SuperAdmin")]` on `ViewResume` and `DownloadResume` | Add `[Authorize(Roles = "Admin,SuperAdmin")]` | **05C** |
| **SEC-02** | **P1** | `appsettings.json`, `appsettings.Development.json` | Local `Development` run connects to remote `u819242402_Website` DB and enables `DemoEmailOutboxWorker` + `SendCandidateConfirmation` | `appsettings.Development.json` does not override DB/email settings | Configure `dotnet user-secrets` + safe `Development` overrides | **05A/05C** |
| **SEC-03** | **P1** | `InterviewController.cs` (`details/{id}`) | `[AllowAnonymous]` integer ID lookup | Unauthenticated access by sequential `id` | Verify if `details-by-token` supersedes `details/{id}` or enforce auth/token | **05C** |
| **SEC-04** | **P2** | `EmsService.cs` | Hardcoded ngrok URL & credentials; logs JWT token to `Console.WriteLine`; mutates `DefaultRequestHeaders` | Non-externalized integration config | Move to `IConfiguration` / `HttpRequestMessage`, remove token logging | **05C** |

## 2. Suspected Performance Bottlenecks (Static-Code Hypotheses)
| ID | Priority | Controller / File | Hypothesis | Expected Impact | Verification | Phase |
|---|---|---|---|---|---|---|
| **BE-01** | **P1** | `JobsController.cs` (`GetPublicJobs`, `GetPublicJobById`, `GetAll`) | Synchronous EF Core calls + no `IMemoryCache` | Thread-pool blocking under concurrency + repeated DB round-trips | `dotnet-counters` + sequential/k6 baseline | **05C** |
| **BE-02** | **P1** | `ContactController.cs`, `JobApplicationsController.cs` | Synchronous `.ToList()`, `.FirstOrDefault()`, `.Count()`, `.SaveChanges()` | Thread-pool blocking | Async conversion + `CancellationToken` | **05C** |
| **BE-03** | **P2** | `AdminController.cs` (`GetDashboardSummary`, `GetRecentApplications`) | 4 sequential `CountAsync` queries; redundant `.Include(x => x.Job)` with `.Select(...)` | Extra round-trips / query plan overhead | SQL log + response latency | **05C** |
| **BE-04** | **P2** | `LeadController.cs` (`GetLeads`, `ExportLeads`) | Missing `.AsNoTracking()` & pagination; `O(N^2)` CSV string concatenation | High memory/GC churn as leads grow | `dotnet-counters` allocation rate | **05C** |
| **BE-05** | **P2** | `Program.cs` | Synchronous `ServerVersion.AutoDetect` + startup `INFORMATION_SCHEMA`/`ALTER TABLE` checks | Slow startup / remote DB DDL risk | Startup timing log | **05C** |

## 3. Technical Debt & Infrastructure
- **83 compiler warnings** in `dotnet build --no-restore` (including unreachable code in `InterviewReminderService.cs`).
- Redundant EF providers in `Pirnav.API.csproj` (`MySql.EntityFrameworkCore`, `Microsoft.EntityFrameworkCore.SqlServer`).
- `nginx.conf` static/API caching (`B-05`, Phase 07).
