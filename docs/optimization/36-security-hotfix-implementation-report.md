# Security Hotfix Implementation Report (`SEC-01`, `SEC-03`, `SEC-04`)

**Date:** 2026-12-29  
**Deployed Production Baseline Identified:** `eeff29c` (`eeff29c2a05ce4bef7a1eba0cf75a4ad6047de2e`, branch `main`, tag `perf-baseline-eeff29c`).

## 1. Urgent Hotfix Release Strategy (Independent of Optimization Branch)
- **Scope:** Can be cherry-picked or applied directly onto `main` (`eeff29c`) as an isolated security hotfix without deploying Phase 02–04 frontend or Phase 05+ performance work.
- **Minimal Hotfix Files:**
  1. `Backend/Controllers/JobApplicationsController.cs` (`SEC-01`: `[Authorize(Roles = "Admin,SuperAdmin")]` on `ViewResume` & `DownloadResume`)
  2. `Backend/Program.cs` (`SEC-01` defense-in-depth: block static `/resumes` requests with `404` before `app.UseStaticFiles()`)
  3. `Backend/Controllers/InterviewController.cs` (`SEC-03`: `[Authorize(Roles = "Admin,SuperAdmin")]` on `GetInterviewDetails(int id)` + empty-token guard on `GetDetailsByToken`)
  4. `Backend/Services/EmsService.cs` & `Program.cs` (`SEC-04`: externalize `EmsSettings:BaseUrl`/`Email`/`Password`, remove raw `Console.WriteLine` JWT/response logs, use per-request `HttpRequestMessage`)
- **Production Prerequisites:** Set `EmsSettings:BaseUrl`, `EmsSettings:Email`, `EmsSettings:Password` in production configuration/Secrets Manager and rotate the previously committed EMS password before deploying `SEC-04`.
- **Rollback Procedure:** `git revert <hotfix-commit>` on the release branch and redeploy previous `Pirnav.API` container/binary.

## 2. Implemented Fixes & Verification
- **`SEC-01`:** Verified `AuthService.cs` issues `ClaimTypes.Role` (`"Admin"`, `"SuperAdmin"`), and `Applications.jsx` already sends `Authorization: Bearer ...` headers for `view/{id}` and `download/{id}`. Added `[Authorize(Roles = "Admin,SuperAdmin")]` to both actions and blocked `/resumes/*` static-file access in `Program.cs`. Verified via `AuthorizationAndRoutingTests` (`401` unauthenticated, `401` expired JWT, `403` non-admin role, `200` + expected headers/bytes for `Admin`, `404` for nonexistent ID & `/resumes/...`).
- **`SEC-03`:** Restricted `GET /api/Interview/details/{id}` to `[Authorize(Roles = "Admin,SuperAdmin")]`; preserved `[AllowAnonymous]` on `details-by-token` with `string.IsNullOrWhiteSpace(token)` check. Verified (`401` unauthenticated on `details/1`, `400` on empty token).
- **`SEC-04`:** Removed hardcoded credentials/URL and `Console.WriteLine` token/response logging from `EmsService.cs`; moved config to `EmsSettings:*` and used per-request `HttpRequestMessage`. Verified via `SecurityAndIsolationTests`.
