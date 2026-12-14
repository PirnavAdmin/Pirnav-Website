# PIRNAV Website — Stage 4 Defect Tracker

Use this log to record defects discovered during Stage 4A–4G testing. Do not fix unrelated defects during Stage 4.0.

## Severity Definitions
- **Critical:** Data loss/corruption, security/auth bypass, crash, production email/DB leak, or complete feature blocker.
- **High:** Major functional failure, broken API integration, invalid state transition allowed, or severe layout break with no workaround.
- **Medium:** Non-blocking UI/responsive/accessibility issue or minor validation mismatch with a workaround.
- **Low:** Cosmetic polish, minor spacing/copy inconsistency.

---

## Defect Log

| Bug ID | Module | Title | Environment | Viewport | Preconditions | Steps to Reproduce | Expected Result | Actual Result | Severity | Priority | Evidence | Root Cause | Fix Status | Retest Result |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| BUG-01 | Services | `/services/hr-payroll` renders blank `<main>` | Local Vite (`localhost:5173`) | `1440x900`, `390x844` | Frontend running | Navigate directly to `/services/hr-payroll` | HR & Payroll service page renders full content (or redirects to `/services/hr-payroll-solutions`) | `<main>` is completely empty (`0` headings/text) between header and footer | Critical | P0 | `step_48_shot_1.png`, `step_51_shot_4.png` | Route/component mismatch (`/services` links to `/services/hr-payroll-solutions`) | Open | Not Run |
| BUG-02 | Services | `/services/hr-payroll-solutions` `11.2px` mobile overflow & FAQ `aria-expanded` unchanged | Local Vite (`localhost:5173`) | `390x844` | Frontend running | Open `/services/hr-payroll-solutions` at `390x844`, scroll horizontally, and click first FAQ button | `0px` horizontal overflow and FAQ button toggles `aria-expanded="true"` | `11.2px` horizontal overflow (`xAfter: -11.2`) and `aria-expanded` stayed `"false"` | High | P1 | `step_51_shot_5.png` | Unconfirmed (pending Stage 4D/code check) | Open | Not Run |
| BUG-03 | Blogs | `/blogs` `32px` horizontal overflow on mobile | Local Vite (`localhost:5173`) | `390x844` | Frontend running | Open `/blogs` at `390x844` | `0px` horizontal overflow, heading and subtitle fully visible | `.blogs-shell` measures `407.2px` (`xAfter: -32`), clipping left edge of heading/subtitle | High | P1 | `step_87_shot_2_blogs_390_check.png` | Unconfirmed | Open | Not Run |
| BUG-04 | Legal Pages | `/privacy-policy` and `/terms-of-use` `36px` horizontal overflow on mobile | Local Vite (`localhost:5173`) | `390x844` | Frontend running | Open `/privacy-policy` or `/terms-of-use` at `390x844` | `0px` horizontal overflow, headings unclipped | `36px` horizontal overflow (`xAfter: -36`), clipping left edge of `h1` headings | High | P1 | `step_100_shot_5_privacy_390.png`, `step_100_shot_6_terms_390.png` | Unconfirmed | Open | Not Run |
| BUG-05 | Careers | `/careers` stays on skeleton loaders when `/api/Jobs/public` fails/times out | Local Vite (`localhost:5173`) | `1440x900`, `390x844` | Backend unreachable (`status=0`) | Open `/careers` while `GET /api/Jobs/public` is unreachable for >10s | Error state with `"Try Again"` button renders promptly | Remained on skeleton loader cards with `0` Retry buttons | Medium | P1 | `step_87_shot_1_careers_390_check.png` | Fetch timeout/proxy hang or pending promise | Open | Not Run |
| BUG-06 | Navbar & Home | `<header>` width `403.2px` & `/` hero arrows overlap subtitle on mobile | Local Vite (`localhost:5173`) | `390x844` | Frontend running | Open `/` at `390x844` and inspect `<header>` and hero slider | Header `<= 390px` and hero arrows clear subtitle text | `<header>` measures `403.2px` (clips hamburger right border) and hero arrows overlap subtitle | Medium | P1 | `step_15_shot_2.png`, `step_20_shot_1.png` | Unconfirmed | Open | Not Run |
| BUG-07 | Blogs & Legal | Nested `<main>` landmarks on `/blogs`, `/privacy-policy`, `/terms-of-use` | Local Vite (`localhost:5173`) | `1440x900`, `390x844` | Frontend running | Inspect DOM landmarks on `/blogs`, `/privacy-policy`, `/terms-of-use` | Single `<main>` landmark per page (`App.jsx` already wraps routes in `<main>`) | Page components render a second nested `<main>` | Low | P2 | DOM inspection (`b9aec6fa...`) | Duplicate `<main>` element in page JSX | Open | Not Run |
