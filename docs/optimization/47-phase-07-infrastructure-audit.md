# Phase 07 Infrastructure Audit

**Date:** 2026-12-29  
**Files Audited:** `Frontend/nginx.conf`, `Frontend/Dockerfile`, `Frontend/.dockerignore`, `Backend/Dockerfile`, `Backend/.dockerignore`, `docker-compose.yml`, `Frontend/vite.config.js`, `Backend/Program.cs`.

## 1. Existing Architecture & Confirmed Bottlenecks
- **Frontend Serving (`Frontend/Dockerfile` + `nginx.conf`):** Multi-stage `node:22-alpine` → `nginx:1.27-alpine` serving Vite SPA (`/usr/share/nginx/html`) and proxying `/api/`, `/Admin/`, and `/uploads/` to `backend:5000`.
- **Backend Hosting (`Backend/Dockerfile`):** `mcr.microsoft.com/dotnet/sdk:8.0` → `aspnet:8.0` listening on port `5000`, with persistent Docker volumes for DataProtection keys, resumes, and uploads.
- **Confirmed Bottlenecks & Risks:**
  1. `nginx.conf` applied `expires 7d` + `public, no-transform` to all static assets instead of `max-age=31536000, immutable` for Vite content-hashed `/assets/*`.
  2. `nginx.conf` lacked `upstream` `keepalive`, `gzip_vary on`, `gzip_comp_level`, `image/svg+xml` gzip, `client_max_body_size 10m` (default `1m` breaks 5 MB resume uploads), and `/resumes/` block.
  3. `Backend/Dockerfile` ran `COPY . .` before `dotnet restore`, busting NuGet layer cache on every code change.
  4. `docker-compose.yml` mapped `Ems__BaseUrl` instead of `EmsSettings__BaseUrl`/`Email`/`Password`, exposed `:5000` on `0.0.0.0`, and lacked container log rotation and `stop_grace_period`.
  5. No `/health/live` endpoint existed on `Pirnav.API`.
