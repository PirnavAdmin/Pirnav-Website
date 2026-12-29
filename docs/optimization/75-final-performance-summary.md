# Final Performance Summary — Phase 09A

**Date:** 2026-12-29 *(Laboratory measurements on `vite preview`; backend & Nginx runtime gains remain unmeasured locally.)*

## 1. Comparable Mobile Improvements (`412×823, 4x CPU, 1638.4 kbps`)
- **Homepage (`/`):** Lighthouse **`66 → 92`**, LCP **`5391 ms → 3002 ms`** (`-44.3%`), TBT **`263 ms → 184 ms`** (`-30.0%`), Image transfer **`871.6 KB → 278.9 KB`** (`-68.0%`), CLS **`0`**.
- **About (`/about`):** Lighthouse **`86 → 92`**, LCP **`3819 ms → 3301 ms`** (`-13.6%`), Image transfer **`941.3 KB → 288.0 KB`** (`-69.4%`), CLS **`0`**.

## 2. Controlled Desktop Final Measurements (`1350×940, 1x CPU, 10240 kbps`)
- **All 5 Core Routes (`/`, `/about`, `/products`, `/services`, `/contact`):** Lighthouse **`100`**, LCP **`675–805 ms`**, TBT **`0–15 ms`**, Home Image transfer **`489.3 KB`**.
- *(Note: Phase 02–04 Desktop runs used 4x CPU throttling by omission of `desktopDense4G` and are not directly comparable.)*

## 3. Asset, Bundle, Backend & Infrastructure Summary
- **Bundles & Assets:** `index-*.js` **`127.67 KB → 56.30 KB`** (`18.10 KB` gzip); 37 Phase 03 JPEGs **`25.1 MB → 4.3 MB`**; 7 Phase 08 JPEGs **`1169.0 KB → 389.5 KB`**.
- **Backend (Code-Complete, Live Latency Unmeasured):** Async EF Core, `AsNoTracking`, `IMemoryCache` + invalidation on `JobsController`, 6-to-1 `GroupBy` in `Dashboard`, `StringBuilder` CSV export, unused provider removal.
- **Infrastructure (Config-Complete, Runtime Unmeasured):** Nginx `/assets/*` immutable caching, `index.html` `no-cache`, single-layer gzip, `upstream` `keepalive 32`, `10m` upload limit, `/resumes/` `404`, Docker layer caching, log rotation, `/health/live`.
