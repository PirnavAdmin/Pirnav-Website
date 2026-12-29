# Backend Test Implementation Report

**Date:** 2026-12-29  
**Project:** `Backend.Tests/Pirnav.API.Tests.csproj` (`net8.0`)  

## 1. Installed Packages
- `Microsoft.NET.Test.Sdk` (`17.11.1`)
- `Microsoft.AspNetCore.Mvc.Testing` (`8.0.24`)
- `Microsoft.EntityFrameworkCore.InMemory` (`8.0.24` — used strictly for mocked `WebApplicationFactory` HTTP/authorization tests, **not** as proof of MySQL SQL behavior)
- `xunit` (`2.9.2`)
- `xunit.runner.visualstudio` (`2.8.2`)

## 2. Test Suites & Results (`dotnet test --no-restore`)
- **Total:** `25` | **Passed:** `24` | **Skipped (Blocked):** `1` | **Failed:** `0` | **Warnings:** `0`
- `SecurityAndIsolationTests.cs`: `DatabaseIsolationGuard` (null/empty, prod DB rejection, secret-free exceptions, allowlist), `OutboundEmailGuard` hourly limit, `NoOpEmailService`/`NoOpEmsService` capture, `EmsService` config validation & per-request `Bearer` header.
- `AuthorizationAndRoutingTests.cs` (`WebApplicationFactory<Program>` in `Testing` env): `SEC-01` (`401` unauth, `401` expired JWT, `403` non-admin, `200` + PDF/octet-stream headers for `Admin`, `404` nonexistent & `/resumes/*` static guard), `SEC-02` fail-closed `Development` startup rejection, `SEC-03` (`401` on `/api/Interview/details/1`, `400` on empty `details-by-token`).
- `SchemaAndMySqlGateTests.cs`: `AppDbContext.Database.GenerateCreateScript()` table verification (**Passed**); `RealMySqlIntegration_BlockedUntilRemoteTestDbProvisioned` (**Skipped / BLOCKED** until `u819242402_Website_perf` is provisioned).
