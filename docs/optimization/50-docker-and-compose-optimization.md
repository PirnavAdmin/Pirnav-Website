# Docker & Compose Optimization Report — Phase 07

**Date:** 2026-12-29  
**Modified Files:** `Backend/Dockerfile`, `Backend/.dockerignore`, `Frontend/.dockerignore`, `docker-compose.yml`  
**Runtime Note:** Docker is not installed locally; `docker build` and image size measurements are **BLOCKED**.

## Key Changes
1. **`Backend/Dockerfile`:** Separated `COPY Pirnav.API.csproj ./` + `RUN dotnet restore` before `COPY . .` + `RUN dotnet publish Pirnav.API.csproj --no-restore -c Release -o /app/publish /p:UseAppHost=false` for layer caching.
2. **`.dockerignore` Files:** Added `.git`, `.config`, `.env*`, `Pirnav.API.http` (`Backend/.dockerignore`) and `tests`, `test-results`, `playwright.config.js` (`Frontend/.dockerignore`).
3. **`docker-compose.yml`:**
   - Bound backend host port to `${BACKEND_BIND:-127.0.0.1}:${BACKEND_PORT:-5000}:5000`.
   - Aligned EMS env vars to `EmsSettings__BaseUrl`, `EmsSettings__Email`, `EmsSettings__Password` (no hardcoded secrets).
   - Added `json-file` log rotation (`max-size: "10m"`, `max-file: "3"`) and `stop_grace_period` (`15s` frontend, `30s` backend).
