# Backend Optimization Implementation Report — Phase 05

**Date:** 2026-12-29  
**Pre-Optimization Checkpoint:** `scratch/phase05-pre-opt-checkpoint/`

## Implemented Optimizations (Database-Independent)
1. **`Backend/Controllers/JobsController.cs`:**
   - Converted `GetAll`, `Create`, `Update`, `Delete`, `GetPublicJobs`, and `GetPublicJobById` to `async Task<IActionResult>` with `CancellationToken`.
   - Added `.AsNoTracking()` on `GetAll`, `GetPublicJobs`, and `GetPublicJobById`.
   - Added `IMemoryCache` caching (`2 min` TTL) on `GET /api/Jobs/public` (`"jobs:public:list"`) and `GET /api/Jobs/public/{id}` (`"jobs:public:item:{id}"`) with explicit invalidation in `Create`, `Update`, and `Delete`.
2. **`Backend/Controllers/ContactController.cs`:**
   - Converted `GetAllMessages`, `GetById`, `MarkAsRead`, `MarkAsReplied`, `MarkAllAsRead`, `Delete`, and `GetUnreadCount` to `async Task<IActionResult>` with `CancellationToken` and `.AsNoTracking()` on `GetAllMessages`/`GetById`.
3. **`Backend/Controllers/JobApplicationsController.cs`:**
   - Converted `ViewResume`, `DownloadResume`, and `Dashboard` to `async Task<IActionResult>` with `CancellationToken` and `System.IO.File.ReadAllBytesAsync`.
   - Replaced **6** separate sequential `Count()` queries in `Dashboard()` with **1** `GroupBy(x => x.Status)` query, preserving the exact `{ total, pending, reviewed, shortlisted, rejected, selected }` contract.
4. **`Backend/Controllers/AdminController.cs`:**
   - Removed redundant `.Include(x => x.Job)` from `GetRecentApplications()` (already using `.Select(...)`).
5. **`Backend/Controllers/LeadController.cs`:**
   - Added `.AsNoTracking()` + `CancellationToken` to `GetLeads` and `ExportLeads`.
   - Replaced `O(N^2)` `csv += ...` string concatenation in `ExportLeads` with `StringBuilder`.
6. **`Backend/Pirnav.API.csproj`:**
   - Verified `Microsoft.EntityFrameworkCore.SqlServer` (`8.0.24`) and `MySql.EntityFrameworkCore` (`8.0.22`) had zero usages in `Backend/*.cs` and removed both unused `<PackageReference>` entries.

*Note: Runtime latency improvements are not claimed without live MySQL measurements.*
