# Administrator Validation Runbook — Phase 09A

**Date:** 2026-12-29 *(Run by authorized server administrator on staging/target host; do not run without backup & approval)*

## 1. Infrastructure & Container Validation
```bash
docker compose config
docker compose build frontend backend
docker compose run --rm --no-deps frontend nginx -t
```
After starting containers in an authorized staging/validation window:
```bash
curl -sS -o /dev/null -w "%{http_code}\n" http://127.0.0.1:5000/health/live   # Expect 200
curl -I http://127.0.0.1:8080/assets/<hashed-asset>.js                        # Expect max-age=31536000, immutable
curl -I http://127.0.0.1:8080/                                                # Expect Cache-Control: no-cache, must-revalidate
curl -I -H "Accept-Encoding: gzip" http://127.0.0.1:8080/assets/<hashed-asset>.js  # Expect Content-Encoding: gzip, Vary: Accept-Encoding
curl -sS -o /dev/null -w "%{http_code}\n" http://127.0.0.1:8080/resumes/test.pdf   # Expect 404
```

## 2. Database & Backend Runtime Verification
1. Verify full backup & restore capability of `u819242402_Website` before any test or deployment.
2. Verify `GET /api/Jobs/public`, `GET /api/Jobs/public/{id}`, `GET /api/Demo/products`, and admin `GET /api/JobApplications/dashboard` against the target MySQL 8.0 instance.
3. Verify `GET /api/JobApplications/view/1` and `download/1` return `401` unauthenticated and `200` with Admin JWT.
4. Capture `dotnet-counters monitor --process-id <PID>` during normal traffic.
5. **Optional Phase 06 Indexes (`45-database-optimization-proposals.md`):** Not required for code deployment; apply only after checking `SHOW INDEX` + `EXPLAIN` + verified backup.
