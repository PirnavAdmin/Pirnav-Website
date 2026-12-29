# 14 — Layout Stability Report (`B-01`)

## 1. Root Cause Confirmed via CDP `layout-shift` Trace
Using Chromium `PerformanceObserver({ type: 'layout-shift', buffered: true })` at `1440×900` on `vite preview`:
- **Root Cause:** `<Suspense fallback={null}>` in `Frontend/src/App.jsx` rendered `0px` inside `<main className="app-main">` while lazy route chunks loaded, causing `<footer className="footer-section">` to render at the top of the viewport and then shift down by `~800px` once the route mounted (`0.30–0.41` CLS).
- **Secondary Shift (`0.0324`):** Removed unused third-party `<link>` (`cdnjs.cloudflare.com/.../font-awesome/6.5.0/css/all.min.css`) from `Frontend/index.html`.

## 2. Implemented Fix
- Replaced `<Suspense fallback={null}>` with `<Suspense fallback={<div className="route-loading-shell" aria-hidden="true" />}>` in `Frontend/src/App.jsx`.
- Added `.route-loading-shell { width: 100%; min-height: calc(100vh - 64px); background: linear-gradient(180deg, #041526 0%, #06253b 46%, #f8fbfc 46%); }` in `Frontend/src/styles/theme.css` (imported by `main.jsx`).

## 3. Before-and-After CDP `layout-shift` Comparison (`1440×900`)

| Route | Phase 02 CLS | Phase 03 CLS | Reduction |
|---|---:|---:|---:|
| `/products` | `0.3727` | **`0.0184`** | **-95.1%** |
| `/services` | `0.3744` | **`0.0187`** | **-95.0%** |
| `/contact` | `0.3328` | **`0.0112`** | **-96.6%** |
| `/careers` | `0.3337` | **`0.0113`** | **-96.6%** |
| `/blogs` | `0.4396` | **`0.0298`** | **-93.2%** |
| `/services/hr-payroll-solutions` | `0.4397` | **`0.0711`** | **-83.8%** |
| `/about` | `0.0826` | **`0.0003`** | **-99.6%** |

All measured routes now pass the **CLS ≤ 0.1** target.
