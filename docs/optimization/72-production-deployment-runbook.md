# Production Deployment Runbook — Phase 09A

**Date:** 2026-12-29 *(Administrator-executed only after Phase 09 approval and release gates)*

## 1. Pre-Deployment
1. Confirm actual production topology, reverse proxy/TLS termination, and currently deployed Git revision (`eeff29c` baseline).
2. Take and verify a full backup of `u819242402_Website` and confirm restore procedure.
3. Verify persistent Docker volumes (`backend_dataprotection`, `backend_resumes`, `backend_uploads`) exist and will be preserved (never `docker compose down -v`).
4. Complete `SEC-04` prerequisites: rotate exposed EMS password and set `EmsSettings__BaseUrl`, `EmsSettings__Email`, `EmsSettings__Password`.
5. Validate `docker compose config`, `nginx -t`, and image builds (`docker compose build`).

## 2. Deployment
1. Pull/checkout approved release revision on target host.
2. Build updated images: `docker compose build` *(admin-authorized)*.
3. Start services preserving volumes: `docker compose up -d --no-deps --build` *(admin-authorized)*.
4. Monitor startup logs (`docker compose logs -f --tail=100 backend frontend`) and confirm `/health/live` returns `200`.

## 3. Post-Deployment Verification
1. Public routes (`/`, `/about`, `/services`, `/products`, `/careers`, `/blogs`, `/contact`) load cleanly.
2. Admin login & `/api/JobApplications/dashboard` work; `GET /api/JobApplications/view/1` & `download/1` return `401` unauthenticated.
3. `GET /api/Jobs/public` and `GET /api/Demo/products` return `200`.
4. `/assets/*` returns `Cache-Control: public, max-age=31536000, immutable`; `/` returns `no-cache, must-revalidate`; `/resumes/*` returns `404`.

## 4. Environment & Shared Remote Database Notes
- Local `Development` connects directly to the configured remote MySQL database (`u819242402_Website`); no `DatabaseIsolationGuard` allowlist is enforced.
- In `Development` and `Testing`, startup schema DDL (`EnsureJobsSchemaColumns`, `EnsureFeedbackSchemaColumns`), `DemoEmailOutboxWorker`, real `EmailService`, and real `EmsService` are automatically disabled so local runs do not mutate schema or trigger external emails/integrations.
- Production deployments should still run with `ASPNETCORE_ENVIRONMENT=Production` so real `EmailService`, `EmsService`, `DemoEmailOutboxWorker`, and startup schema checks are active.
