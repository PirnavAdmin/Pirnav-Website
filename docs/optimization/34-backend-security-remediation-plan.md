# Backend Security Remediation Plan — Phase 05 (Awaiting Separate Approval)

**Date:** 2026-12-29  
**Note:** Separate track from performance optimization. Do **not** implement without explicit approval.

| ID | Remediation Proposal | Regression Risk | Required Approval | Verification Strategy |
|---|---|---|---|---|
| **SEC-01** | Add `[Authorize(Roles = "Admin,SuperAdmin")]` to `ViewResume(int id)` and `DownloadResume(int id)` in `JobApplicationsController.cs`. *(Frontend `Applications.jsx` already sends `Bearer` token.)* | **Low** — admin UI already authenticates | Code edit approval | `WebApplicationFactory` tests: unauthenticated → `401`, non-admin → `403`, admin → `200`/`404` |
| **SEC-02** | Add `Development` fail-closed DB guard in `Program.cs` (reject `u819242402_Website` in `IsDevelopment()`), configure `dotnet user-secrets`, and add `Development` no-op email/EMS doubles. | **Low** — scoped to `Development` | Code edit + `user-secrets` approval | Startup test with production-like DB string throws `InvalidOperationException` in `Development` |
| **SEC-03** | Confirm whether `GET /api/Interview/details/{id}` is legacy/unused; if unused, restrict with `[Authorize(Roles = "Admin,SuperAdmin")]` (keeping `[AllowAnonymous]` on `details-by-token` with non-empty token check). | **Low** — `details-by-token` preserved | Business workflow confirmation + code edit approval | Test `details/{id}` returns `401` unauthenticated; `details-by-token` works with valid token and `400` on invalid/empty token |
| **SEC-04** | Remove hardcoded EMS credentials/URL from `EmsService.cs` (move to `IConfiguration` / `user-secrets` / AWS Secrets Manager), remove `Console.WriteLine` token/response logging, use per-request `HttpRequestMessage`, and ask admin to rotate the exposed EMS password. | **Medium** — requires EMS config in production env | Admin credential rotation + config + code edit approval | Unit test verifying `EmsService` reads config and does not log tokens |
