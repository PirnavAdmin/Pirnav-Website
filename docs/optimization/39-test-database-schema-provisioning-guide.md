# Test Database Schema & Provisioning Guide (`u819242402_Website_perf`)

**Date:** 2026-12-29  
**Generated Schema Script:** `docs/optimization/schema-u819242402_Website_perf.sql` (generated via `AppDbContext.Database.GenerateCreateScript()` using Pomelo `MySqlServerVersion(8, 0, 36)` — **not executed**).

## 1. Administrator Provisioning Steps (Remote MySQL Server)
1. Create database `u819242402_Website_perf` (`utf8mb4_unicode_ci`).
2. Create restricted user `u819242402_perf_usr` with a strong generated password and **zero** privileges on `u819242402_Website.*`.
3. Grant temporary DDL (`CREATE, ALTER, INDEX`) + DML (`SELECT, INSERT, UPDATE, DELETE`) on `u819242402_Website_perf.*` for initial schema load, then revoke DDL if desired for runtime-only testing.
4. Restrict remote IP allowlist to the developer's IP and require TLS (`SslMode=Required`).
5. Review and execute `docs/optimization/schema-u819242402_Website_perf.sql` against `u819242402_Website_perf` only, and insert synthetic-only `Jobs` and test `AdminUsers` rows (no production data cloning).

## 2. Schema Caveats
- `Backend/Migrations/` does not exist; `schema-u819242402_Website_perf.sql` reflects `AppDbContext` mappings and may differ in minor column/index details from the live `u819242402_Website` schema.
- `Program.cs` startup helpers (`EnsureJobsSchemaColumns`, `EnsureFeedbackSchemaColumns`) verify `Jobs.Department`, `Jobs.ApplicationDeadline`, `InterviewFeedbacks.*`, and `AdminUsers.IsActive` at startup when `Testing:SkipStartupDdl` is `false`.
