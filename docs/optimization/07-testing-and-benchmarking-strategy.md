# 07 — Testing & Benchmarking Strategy

## 1. Automated Playwright Smoke Testing Plan (Pending Approval)

Playwright (`@playwright/test`, Apache-2.0) is **100% compatible with React 19.2.4 and Vite 7.3.8** because it drives the real built application (`vite preview`) or dev server in Chromium via standard DOM APIs.

### Required Packages & Browser Binaries (Do Not Install Until Approved)
- **DevDependency:** `@playwright/test` (`npm install -D @playwright/test` in `Frontend/`)
- **Browser Binary:** `npx playwright install chromium` (Chromium only to minimize disk footprint)

### Proposed Directory & Config Structure
- `Frontend/playwright.config.js` (`webServer` targeting `npm run preview -- --port 4173`, `baseURL: http://localhost:4173`)
- `Frontend/tests/smoke/`
  - `public-routes.spec.js` — `/` (Home + 3-slide carousel), `/products` (filter + preview), `/services` (filter + 19 subpage route checks), `/about` (6 capability tabs + Operating Model + progress bar), `/contact`, `/careers`, `/blogs`, `/privacy-policy`, `/terms-of-use`
  - `navigation-and-layout.spec.js` — Desktop (`1440×900`) & Mobile (`375×812`) overflow check (`scrollWidth <= innerWidth`), hamburger menu toggle, ChatWidget open/close (mocked/non-mutating), `0` console errors
  - `admin-guards.spec.js` — `/admin-login`, `/admin-forgot-password`, `/admin` unauthenticated redirect to `/admin-login`
- **Test Data Requirements:** Zero live DB writes; static route assertions + optional route interception (`page.route("**/api/**")`) for deterministic offline smoke runs.
- **Reuse Across Phases 03–08:** Run `npx playwright test` after every optimization commit as an automated regression gate before Browser Subagent visual QA.

---

## 2. Benchmarking Methodology (Phase 02 & Phase 08)

- **Target Environment:** Production Vite build (`npm run build && npm run preview`) + ASP.NET Core 8 `Release` / local API (`http://localhost:5000`) when benchmarking API/DB.
- **Run Counts:** **3+ consistent runs** (median) for Phase 02 initial baseline; **5+ runs** (median + p95) for Phase 08 before/after comparisons.
- **Lab vs. RUM Distinction:**
  - **Lab Metrics (Lighthouse / Chrome DevTools):** FCP, LCP, CLS, TBT, Speed Index, JS/CSS/Image transfer bytes, long tasks (`>50ms`).
  - **API & SQL Metrics (`dotnet-counters`, MiniProfiler, k6):** p50/p95/p99 latency with sufficient request samples, SQL query counts & durations.
  - **RUM Metrics (`web-vitals`):** Real-user LCP/INP/CLS only if `web-vitals` is approved in Phase 09 (never conflated with lab scores).

---

## 3. Phase 01 Regression Baseline Summary (`http://localhost:5173`)
- **Public Routes (9/9) & Service Subpages (19/19):** All returned HTTP `200`, visible `<h1>`, `0` console errors.
- **Admin Guards (`/admin-login`, `/admin-forgot-password`, `/admin`):** Rendered cleanly and `/admin` redirected to `/admin-login` (`0` errors).
- **Responsive (`375×812` & `1440×900`):** `0` horizontal overflow on `/` and `/about`; mobile drawer opened/closed cleanly.
- **Backend Proxy Note:** `POST /api/Chat` and `GET /api/Jobs/public` returned HTTP `500` because `Backend` (`:5000`) was not running during the frontend-only baseline check.
