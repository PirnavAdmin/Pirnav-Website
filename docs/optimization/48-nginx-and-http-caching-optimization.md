# Nginx & HTTP Caching Optimization Report — Phase 07

**Date:** 2026-12-29  
**Modified File:** `Frontend/nginx.conf`  
**Runtime Note:** Nginx is not installed locally; configuration changes are statically verified and runtime `curl -I` header verification is **BLOCKED** until container/server deployment.

## Key Changes Implemented
1. **Upstream Keepalive:** Added `upstream backend_upstream { server backend:5000; keepalive 32; }` with `proxy_set_header Connection "";` on `/api/`, `/Admin/`, and `/uploads/`.
2. **Upload Limit Alignment:** Added `client_max_body_size 10m;` (aligning with `FileUploadService`'s 5 MB resume limit) and `keepalive_timeout 65;`.
3. **Content-Hashed Vite Assets (`location ^~ /assets/`):** `Cache-Control "public, max-age=31536000, immutable" always;` (removed conflicting `expires` directive).
4. **HTML Revalidation (`location = /index.html` and `location /`):** `Cache-Control "no-cache, must-revalidate" always;`.
5. **Unhashed Static Assets:** `Cache-Control "public, max-age=86400, must-revalidate" always;` (added `webp` and `avif` extensions).
6. **Resume Defense-in-Depth:** Added `location ^~ /resumes/ { return 404; }`.
7. **Security Headers:** Added `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy` across server and `add_header`-overriding location blocks.
