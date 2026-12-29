# Post-Deployment Monitoring Plan — Phase 09A

**Date:** 2026-12-29 *(Uses existing Nginx logs, ASP.NET Core logging, Docker stats, and browser/Lighthouse checks; no new monitoring platforms installed.)*

| Window | Checks & Signals | Rollback Trigger |
|---|---|---|
| **First 15 Minutes** | `/health/live` (`200`), container restart count (`0`), Nginx `error.log`, HTTP `5xx` rate, public routes & `/api/Jobs/public`, `SEC-01` (`401` on unauth `/view/{id}`) | Any `5xx` spike, `/health/live` failure, auth regression, or restart loop |
| **First Hour** | `docker stats` (CPU/memory), Nginx `access.log` status codes, cache headers (`/assets/*` `immutable`, `/` `no-cache`), `EmailOutbox` / `Demo` / `Contact` logs | Sustained CPU/memory anomaly or `4xx`/`5xx` upstream errors |
| **First 24 Hours** | MySQL connection errors in backend logs, `DemoEmailOutboxWorker` health, frontend browser console errors, admin workflow checks | Unhandled DB exceptions or broken admin workflows |
| **First 7 Days** | Repeat Lighthouse lab checks against live URL, real-user Core Web Vitals (if available via Search Console/CrUX), log rotation (`10m × 3`) | Sustained regression vs Phase 08H baseline |
