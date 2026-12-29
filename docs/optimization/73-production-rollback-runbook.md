# Production Rollback Runbook — Phase 09A

**Date:** 2026-12-29  

## 1. Decision Criteria
Trigger rollback immediately if any of the following occur post-deployment:
- Sustained HTTP `5xx` errors on `/api/*` or frontend SPA routes.
- Backend fails `/health/live` or enters crash-restart loop.
- Authentication (`401`/`403` on valid Admin JWT) or `Jobs`/`JobApplications` API contract regression.
- Static asset 404s or broken MIME/compression behavior.

## 2. Safe Rollback Procedures (Preserving Volumes & DB Data)
- **Frontend-Only / Nginx / Compose Rollback:** Redeploy previous known-good frontend image tag or restore previous `Frontend/nginx.conf` / `docker-compose.yml` from release backup, then run `docker compose up -d --no-deps frontend`.
- **Backend Rollback:** Redeploy previous known-good `Pirnav.API` image tag (`docker compose up -d --no-deps backend`) and restore previous environment config if needed. **Keep `SEC-01`–`SEC-04` security hotfix if rolling back only performance changes.**
- **Complete Release Rollback:** Redeploy previous known-good release artifact/tag for both `frontend` and `backend` while preserving `backend_dataprotection`, `backend_resumes`, and `backend_uploads` volumes.
- **Database Policy:** Phase 09A code requires **zero** schema changes. Never restore a DB backup automatically without administrator review of post-deployment transactions.
