# Production Read-Only Diagnostics Mode — Safety Design & Assessment

**Date:** 2026-12-29  
**Status:** **DESIGNED — NOT ENABLED (Blocked on Read-Only DB Credentials)**

## 1. Safety Assessment
- `Backend/appsettings.json` currently holds read/write credentials for `u819242402_Website`.
- **Application-level restrictions alone are NOT equivalent to database-level read-only permissions.** Because no dedicated database-level read-only MySQL user is available, the backend was **not** started against `u819242402_Website`, and `DatabaseIsolationGuard` remains intact.

## 2. Required Controls Before Enabling `ProductionReadOnlyDiagnostics`
1. **Database-Level Read-Only User:** MySQL user granted `SELECT` only on `u819242402_Website.*` (zero `INSERT`, `UPDATE`, `DELETE`, `ALTER`, `CREATE`, `DROP`, `TRUNCATE`).
2. **Explicit Opt-In & Fail-Closed Guard:** Separate `ProductionReadOnlyDiagnostics:Enabled=true` flag + `DatabaseIsolationGuard` allowlist check + EF Core `SaveChangesInterceptor` that throws on any write attempt.
3. **Startup Side-Effects Disabled:** Skip `EnsureJobsSchemaColumns`, `EnsureFeedbackSchemaColumns`, `DbSeeder`, `EnsureCreated`, `Database.Migrate`, `DemoEmailOutboxWorker`, `InterviewReminderService`, `EmailService`, `AwsSecretService`, and `EmsService`.
4. **Localhost-Only & Endpoint Allowlist:** Bind Kestrel to `http://127.0.0.1:5000` only and permit only `GET /api/Jobs/public`, `GET /api/Jobs/public/{id}`, and `GET /api/Demo/products` (rejecting all mutating/upload/auth/admin routes).
