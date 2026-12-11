# PIRNAV Website — Stage 4 Master Test Plan

**Repository:** `C:/Users/Latitude/Desktop/Pirnav-Website` (`main` @ `f4f6f38` + uncommitted Stage 1–3B changes)  
**Scope:** End-to-end automated & manual QA across Public Website, Admin Portal, Backend APIs, Responsive/Typography, Accessibility, Security, and Regression.  
**Tracking:**
- Test Cases: [TEST_CASE_TRACKER.csv](./TEST_CASE_TRACKER.csv)
- Defects: [DEFECT_TRACKER.md](./DEFECT_TRACKER.md)

---

## Environment & Safety Prerequisites

1. **Database Isolation (Mandatory before Stage 4B/4C/4F):**
   - Current `Backend/appsettings.json` points to remote MySQL `195.35.61.25` (`u819242402_Website`).
   - State-changing tests MUST NOT run against remote/production data.
   - Configure an isolated local/test MySQL database in `Backend/appsettings.Development.json` (or environment override) and disable `DemoEmailOutboxWorker` / real SMTP (`smtp.gmail.com`) before running backend mutations.
2. **Authentication:**
   - Legitimate Admin & SuperAdmin test accounts on the isolated test database; user completes `/admin-login` + CAPTCHA in the isolated Chrome session.
3. **Synthetic Test Data Only:**
   - Use `[QA-TEST]` prefixed names/subjects and `@example.invalid` / isolated sink addresses; clean up via authorized endpoints after test completion.

---

## Stage Inventory

### Stage 4A — Public Website UI Testing
- **Routes:** `/`, `/about`, `/services`, `/products`, `/careers`, `/careers/:id`, `/blogs`, `/blogs/:slug`, `/contact`, `/terms-of-use`, `/privacy-policy`, and all 19 `/services/*` detail pages (including the 6 consolidated `ServiceOverviewCommon.css` pages).
- **Focus:** Navbar & mobile drawer, hero sections, Our Clients infinite marquee & hover border, service cards & modals, Public Notice modal, Product Demo modal, ChatWidget, footer links, console errors.

### Stage 4B — Admin Portal UI Testing
- **Routes:** `/admin-login`, `/admin-forgot-password`, `/admin` (Dashboard), `/admin/demo-leads`, `/admin/messages`, `/admin/jobs`, `/admin/applications`, `/admin/interviews`, `/admin/interview-feedback`, `/admin/users`, `/admin/profile`, `/admin/change-password`.
- **Focus:** KPI cards, tables, search/filter/date controls, row detail panels/modals, bulk toolbars, loading/empty/error states, SuperAdmin vs Admin UI visibility.

### Stage 4C — Functional and Validation Testing
- **Public Forms:** Contact form, Product Demo request, Job Application upload, ChatWidget.
- **Admin CRUD & Bulk Actions (Stages 3A & 3B):**
  - **Demo Leads (`PUT api/Demo/bulk-status`, `PUT api/Demo/bulk-assign`):** Empty selection, individual selection, select all, indeterminate state, selection reset on page/filter/search change, hidden/stale selection guard, exact `100` unique IDs, `101+` unique IDs rejection, duplicate IDs deduplication, invalid IDs (`<=0`), missing IDs (`404`), invalid status/inactive assignee rejection, transaction rollback, concurrent updates, duplicate submission guard, CSV formula-injection neutralization & field authorization, KPI/table refresh, `EmailOutbox` behavior.
  - **Contact Messages (`PUT api/Contact/bulk-status`):** Empty selection, individual/select-all/indeterminate, filter/search reset, `100`/`101+` batch limit, duplicate/invalid/missing IDs, valid `Unread → Read` and `Unread/Read → Replied`, invalid `Replied → Read` rejection (`400`), transaction rollback, duplicate submission guard, CSV formula-injection neutralization, KPI/table refresh, confirmation that **no email is sent** and `Reply via Email` (`mailto:`) remains separate.

### Stage 4D — Responsive and Typography Testing
- **Viewports:** `320px`, `375px`, `390×844` (Mobile), `480px`, `767px`, `768×1024` (Tablet), `769px`, `1024px`, `1280px`, `1440×900` (Desktop), `1920px`.
- **Focus:** Zero unintended horizontal page overflow, functional table scrolling, responsive bulk toolbars, Admin.css layout & token consistency, and audit of the 63 remaining sub-12px typography declarations.

### Stage 4E — Accessibility Testing
- **Focus:** Keyboard-only navigation (`Tab`/`Shift+Tab`/`Enter`/`Space`), visible `:focus-visible` outlines, accessible checkbox/button labels, `useModalFocus` runtime behavior (initial focus, focus trap, `Escape` handling including `disableEscape` when busy, focus restoration), `prefers-reduced-motion`, color contrast, and browser 200% zoom / text reflow.

### Stage 4F — Security and Permission Testing (Non-Destructive, Isolated Test Env Only)
- **Focus:** Unauthenticated API `401` enforcement, Admin vs SuperAdmin role enforcement, record-level validation, invalid/expired JWT handling, `clearAdminSession` preserving `pirnav-public-notice-accepted`, mass-assignment prevention, CSV export field authorization.

### Stage 4G — Regression Testing
- **Focus:** Stage 1 ESLint/modal fixes, Stage 2A `ServiceOverviewCommon.css` across all 6 consolidated service pages, Stage 2B `Admin.css` cleanup & mobile fixes, Stage 2C breakpoints, Stage 2D public typography, Stage 3A/3B bulk features alongside existing single-record workflows.
