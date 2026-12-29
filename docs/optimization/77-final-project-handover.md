# Final Project & Administrator Handover Checklist — Phase 09A

**Date:** 2026-12-29  

## External Administrator Actions Required Before Production Release
1. **Verify Production Topology & Revision:** Confirm hosting architecture, reverse proxy/TLS, and deployed commit (`eeff29c`).
2. **Backup & Recovery:** Take and verify a full backup of `u819242402_Website` and confirm restore steps.
3. **Security Hotfix & Credential Rotation (`SEC-01`–`SEC-04`):**
   - Rotate the previously committed EMS password and revoke active EMS tokens if supported.
   - Configure `EmsSettings__BaseUrl`, `EmsSettings__Email`, `EmsSettings__Password` in production env/Secrets Manager.
   - Deploy urgent `SEC-01`–`SEC-04` hotfix (or full release) and verify `401` on unauthenticated `/api/JobApplications/view/{id}` & `download/{id}` and `404` on `/resumes/*`.
4. **Infrastructure & Runtime Validation (`71-administrator-validation-runbook.md`):**
   - Run `docker compose config`, `docker compose build`, `nginx -t`, `/health/live`, and `curl -I` cache/gzip header checks.
   - Verify `GET /api/Jobs/public`, `GET /api/Demo/products`, `GET /api/JobApplications/dashboard`, and `dotnet-counters` against target MySQL.
5. **Optional Phase 06 Indexes (`45-database-optimization-proposals.md`):** Review existing indexes & `EXPLAIN` plans before applying any `CREATE INDEX`.
6. **Git Hygiene (`68-final-release-change-inventory.md`):** Exclude `Frontend/test-results/`, `dist/`, `bin/`, `obj/`, and `scratch/` when staging commits.
