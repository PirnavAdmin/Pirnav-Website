# Backend Security Findings — Phase 05

**Date:** 2026-12-29  
**Note:** No real credentials, tokens, or candidate records are reproduced in this report.

---

## SEC-01 — Unauthenticated Candidate Resume Access (`CONFIRMED — CRITICAL / HIGH`)
- **Status:** **Confirmed**
- **Severity:** **Critical / High** (Unauthenticated PII / Sensitive Document Exposure via IDOR)
- **Affected Files:** `Backend/Controllers/JobApplicationsController.cs` (`ViewResume` L405, `DownloadResume` L445), `Backend/Program.cs`
- **Sanitized Evidence:**
  - `JobApplicationsController` has **no** class-level `[Authorize]`.
  - `Program.cs` configures `app.UseAuthentication()` + `app.UseAuthorization()` with **no** global `AuthorizeFilter` or `FallbackPolicy`.
  - `GET /api/JobApplications/view/{id}` and `GET /api/JobApplications/download/{id}` have **no** `[Authorize]` attribute, unlike sibling admin methods (`GetApplications`, `UpdateStatus`, `DeleteApplication`, `Dashboard`) which have `[Authorize(Roles = "Admin,SuperAdmin")]`.
  - `Frontend/src/Components/Admin/Applications.jsx` (L398, L416) already sends `Authorization: Bearer <token>` headers when calling `/view/{id}` and `/download/{id}`.
- **Business Impact:** Any unauthenticated party can enumerate sequential integer IDs (`1, 2, 3...`) and download candidate resumes containing PII.

## SEC-02 — Unsafe Local Development Configuration (`CONFIRMED — HIGH`)
- **Status:** **Confirmed**
- **Severity:** **High**
- **Affected Files:** `Backend/appsettings.json`, `Backend/appsettings.Development.json`, `Backend/Program.cs`
- **Sanitized Evidence:** `appsettings.json` points `DefaultConnection` to remote `u819242402_Website` with `DemoEmailSettings:EnableOutboxDelivery = true` and `CareersEmailSettings:SendCandidateConfirmation = true`; `appsettings.Development.json` only overrides `Logging`.
- **Business Impact:** Running `dotnet run` locally connects to the live database, runs startup `ALTER TABLE` checks, and polls/sends real outbox emails.

## SEC-03 — Anonymous Sequential Interview Details Endpoint (`CONFIRMED — MEDIUM`)
- **Status:** **Confirmed**
- **Severity:** **Medium** (IDOR / Information Disclosure)
- **Affected Files:** `Backend/Controllers/InterviewController.cs` (`GetInterviewDetails` L290–308 vs `GetDetailsByToken` L310–329)
- **Sanitized Evidence:** `[AllowAnonymous] [HttpGet("details/{id}")]` returns `{ candidateName, jobTitle }` by sequential integer `id`, whereas `details-by-token` already gates access behind `FeedbackToken` (`string token`). Frontend `src/` contains zero references to `Interview/details/{id}`.
- **Business Impact:** Sequential ID enumeration discloses candidate names and applied job titles without authentication or token validation.

## SEC-04 — Hardcoded EMS Credentials, URL & JWT Token Console Logging (`CONFIRMED — HIGH`)
- **Status:** **Confirmed**
- **Severity:** **High**
- **Affected Files:** `Backend/Services/EmsService.cs` (L17–65), `Backend/Controllers/InterviewFeedbackController.cs`
- **Sanitized Evidence:** `EmsService.cs` hardcodes an external ngrok URL (`https://marian-undeported-shanon.ngrok-free.dev/`), embeds static admin login credentials in source code, mutates `_httpClient.DefaultRequestHeaders` on a typed client, and writes the raw login response and JWT bearer token to `Console.WriteLine`.
- **Business Impact:** Credential exposure in source control, token leakage into container/stdout logs, and fragile external dependency coupling.
