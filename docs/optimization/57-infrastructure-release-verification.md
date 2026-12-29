# Infrastructure Release Verification — Phase 08E

**Date:** 2026-12-29  

## 1. Static Verification Summary
- **`Frontend/nginx.conf`:** Content-hashed `/assets/` (`max-age=31536000, immutable`), `index.html` & `/` (`no-cache, must-revalidate`), unhashed assets (`max-age=86400, must-revalidate`), `upstream backend_upstream` (`keepalive 32`), `client_max_body_size 10m`, `gzip_vary on` + `gzip_comp_level 5` (excluding binary images/fonts), `/resumes/` `404`, security headers repeated in `add_header` locations.
- **`Backend/Dockerfile` & `docker-compose.yml`:** NuGet restore layer caching, `.dockerignore` secret/test exclusions, `${BACKEND_BIND:-127.0.0.1}:5000:5000`, `EmsSettings__*` env vars, `json-file` log rotation (`10m × 3`), `stop_grace_period`, `/health/live` liveness endpoint (distinct from DB readiness).

## 2. Blocked Runtime Commands (For Target Host Execution)
```bash
docker compose config
docker compose build
nginx -t
curl -I https://www.pirnav.com/assets/<hashed-file>.js
curl -I https://www.pirnav.com/
```
*(Docker and Nginx are not installed locally; Vite preview results are not used as proof of Nginx runtime behavior.)*
