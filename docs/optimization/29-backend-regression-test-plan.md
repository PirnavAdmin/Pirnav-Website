# Backend Regression Testing Strategy — Phase 05B.6

**Date:** 2026-12-29  
**Current Baseline:** `0` backend automated tests.

## 1. Proposed Test Project Architecture
- **Project:** `Backend.Tests/Pirnav.API.Tests.csproj` (`net8.0`, outside `Pirnav.API.csproj` so production build/deploy is untouched).
- **Packages (Approval Required Before Installation):**
  - `xunit` (`2.9.x`) & `xunit.runner.visualstudio` (`2.8.x`)
  - `Microsoft.NET.Test.Sdk` (`17.11.x`)
  - `Microsoft.AspNetCore.Mvc.Testing` (`8.0.24` — matches `Microsoft.AspNetCore.App` / EF Core `8.0.24`)
- **Test Doubles:** Fake `EmailService` / `OutboundEmailGuard` / `EmsService` (via `WebApplicationFactory<Program>.WithWebHostBuilder`) to guarantee zero real SMTP or external HTTP calls.

## 2. Test Layers & Coverage Scope
1. **Unit Tests:** `OutboundEmailGuard`, `formValidation` / FluentValidation validators (`AdminRegisterValidator`, `ContactValidator`), CSV escaping in `LeadController`.
2. **Mocked Integration Tests (`WebApplicationFactory`):**
   - Auth/authorization guards (`401`/`403` on `/api/Admin/*`, `/api/Lead/*`, `/api/JobApplications/*` including `view/{id}` and `download/{id}` once fixed).
   - Request validation (`400` contract `{ success: false, errors }`).
   - Rate-limiting (`429` behavior on `chatLimiter`, `contactLimiter`, `demoLimiter`, `jobApplyLimiter`).
3. **Real Isolated MySQL Integration Tests:**
   - Run **only** against an approved isolated test schema (`u819242402_Website_perf` or local MySQL container), never `EF Core InMemory` as a substitute for Pomelo MySQL SQL translation.
   - Verify `GET /api/Jobs/public`, `GET /api/Jobs/public/{id}`, and cache invalidation on `POST`/`PUT`/`DELETE /api/Jobs`.
