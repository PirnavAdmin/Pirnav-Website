# Remote Database Provisioning Plan — Phase 05

**Date:** 2026-12-29  
**Configured Database:** `u819242402_Website` *(treated as production-sensitive; remote host)*  
**Proposed Isolated Test Database:** `u819242402_Website_perf` *(subject to Hostinger/hosting-panel naming rules)*  

## 1. Hosting & Server Requirements
- **Hosting Environment:** Hostinger-style MySQL database naming (`u819242402_*`), managed via the hosting control panel (hPanel / phpMyAdmin / Remote MySQL access list).
- **MySQL Version Compatibility:** `Program.cs` configures Pomelo EF Core MySQL `8.0.3` with `ServerVersion.AutoDetect` and a fallback of `MySqlServerVersion(new Version(8, 0, 36))`. Target MySQL `8.0.x` (or MariaDB/MySQL version matching the existing remote server).
- **Shared Server Constraint:** Even as a separate schema on the same remote MySQL server, `u819242402_Website_perf` shares CPU, RAM, disk I/O, and connection limits with `u819242402_Website`. **Concurrent load or stress testing is strictly prohibited** on the shared server; only sequential low-volume requests (`N <= 10`–`20`) are permitted.

## 2. Administrator Provisioning Actions Required
1. **Create Database:** `u819242402_Website_perf` (UTF-8 / `utf8mb4_unicode_ci`).
2. **Create Dedicated Restricted User:** e.g. `u819242402_perf_usr` with a strong generated password.
3. **Grant Privileges (Scoped Strictly to `u819242402_Website_perf.*`):**
   - `SELECT, INSERT, UPDATE, DELETE` (plus `CREATE, ALTER, INDEX` **only** if one-time schema initialization is performed via EF Core DDL; revoke DDL or use read-only + `INSERT/UPDATE/DELETE` as needed for integration tests).
   - **Zero privileges** on `u819242402_Website.*` or global `*.*`.
4. **Network & TLS Restrictions:**
   - Restrict Remote MySQL allowlist to the developer's authorized IP only.
   - Require `SslMode=Required` (or `VerifyCA` if server CA is configured) in the test connection string.

## 3. Schema Initialization & Synthetic Data Strategy
- **No EF Migrations Folder:** `Backend/Migrations/` does not exist.
- **Schema Creation:** Generate reviewed SQL DDL from `AppDbContext` (`GenerateCreateScript()`) or run `EnsureCreated()` once against the empty `u819242402_Website_perf` database, followed by the `Department`, `ApplicationDeadline`, `InterviewFeedbacks`, and `AdminUsers.IsActive` columns if not already in `AppDbContext`.
- **Synthetic Data Only:** Insert a small synthetic dataset (e.g., 5–10 synthetic `Jobs` with `Status = 'open'`, `IsActive = true`; 1 synthetic test `AdminUser`; 0 real candidate resumes/PII). **Never copy production data.**

## 4. Cleanup & Rollback
- After Phase 05–08 verification completes, the server administrator can `DROP USER 'u819242402_perf_usr'@'...'` and `DROP DATABASE u819242402_Website_perf;` with zero impact on `u819242402_Website`.
- **Fallback if Hostinger restricts separate DB/user creation:** Provision a disposable local MySQL 8.0 instance inside `wsl.exe` or Docker.
