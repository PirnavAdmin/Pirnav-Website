# API Endpoint Inventory — Phase 05B.1

**Date:** 2026-12-29  
**Controllers Audited:** 11 (`Admin`, `Base`, `Chat`, `Contact`, `Demo`, `Interview`, `InterviewFeedback`, `JobApplications`, `Jobs`, `Lead`, `Managers`)  
**Total Endpoints:** 54  

| Controller | Method & Route | Auth / Role | Rate Limit | Classification | Benchmark Safe? |
|---|---|---|---|---|---|
| **Jobs** | `GET /api/Jobs/public` | `[AllowAnonymous]` | None | Public read-only | **YES (Priority)** |
| **Jobs** | `GET /api/Jobs/public/{id}` | `[AllowAnonymous]` | None | Public read-only | **YES (Priority)** |
| **Jobs** | `GET /api/Jobs` | `Admin, SuperAdmin` | None | Authenticated read-only | Yes (with test token) |
| **Jobs** | `POST/PUT/DELETE /api/Jobs` | `Admin, SuperAdmin` | None | Mutating / Admin | No (mutating) |
| **Demo** | `GET /api/Demo/products` | `[AllowAnonymous]` | None | Public read-only | **YES** |
| **Demo** | `POST /api/Demo` | `[AllowAnonymous]` | `demoLimiter` (5/hr/IP) | Mutating + EmailOutbox | No |
| **Demo** | `GET /api/Demo`, `GET /api/Demo/{id}`, `GET /api/Demo/{id}/activities` | `Admin, SuperAdmin` | None | Authenticated read-only | Yes (with test token) |
| **Demo** | `PUT .../status`, `.../assign`, `bulk-*`, `POST .../activities`, `.../retry-emails` | `Admin, SuperAdmin` | None | Mutating / Email trigger | No |
| **Admin** | `POST /api/Admin/login` | `[AllowAnonymous]` | None | Auth | No (auth mutation) |
| **Admin** | `POST /api/Admin/send-otp` | `[AllowAnonymous]` | `contactLimiter` (5/hr/IP) | Mutating + SMTP | No |
| **Admin** | `POST /api/Admin/reset-password` | `[AllowAnonymous]` | None | Mutating | No |
| **Admin** | `GET /api/Admin/admins`, `dashboard-summary`, `recent-applications`, `recent-messages`, `profile` | `Admin, SuperAdmin` | None | Authenticated read-only | Yes (with test token) |
| **Admin** | `POST register`, `PUT update-admin/{id}`, `admin-reset-password/{id}`, `PATCH toggle-status/{id}`, `DELETE delete-admin/{id}`, `PUT update-profile`, `POST change-password` | `SuperAdmin` / `Admin` | None | Administrative / Mutating | No |
| **Chat** | `POST /api/Chat` | Public | `chatLimiter` (20/min) | Mutating + Email | No |
| **Contact** | `POST /api/Contact` | Public | `contactLimiter` (5/hr/IP) | Mutating + SMTP | No |
| **Contact** | `GET /api/Contact`, `GET /api/Contact/{id}`, `GET /api/Contact/unread-count` | `Admin, SuperAdmin` | None | Authenticated read-only | Yes (with test token) |
| **Contact** | `PUT mark-read/{id}`, `mark-replied/{id}`, `mark-all-read`, `bulk-status`, `DELETE {id}` | `Admin, SuperAdmin` | None | Mutating / Admin | No |
| **Interview** | `GET /api/Interview` | `Admin, SuperAdmin` | None | Authenticated read-only | Yes (with test token) |
| **Interview** | `GET /api/Interview/details/{id}`, `details-by-token` | `[AllowAnonymous]` | None | Public/Token read-only *(Note: IDOR review on `details/{id}`)* | Caution |
| **Interview** | `POST`, `PUT {id}`, `PATCH {id}/status`, `POST {id}/send-reminder`, `DELETE {id}` | `Admin, SuperAdmin` | None | Mutating / Email trigger | No |
| **InterviewFeedback** | `GET /api/InterviewFeedback/all` | `Admin, SuperAdmin` | None | Authenticated read-only | Yes (with test token) |
| **InterviewFeedback** | `POST admin-save`, `PUT admin-decision/{id}`, `DELETE {id}` | `Admin, SuperAdmin` | None | Mutating + **EMS external call** | No |
| **InterviewFeedback** | `POST /api/InterviewFeedback/submit` | `[AllowAnonymous]` (token) | None | Mutating | No |
| **JobApplications** | `POST /api/JobApplications` | `[AllowAnonymous]` | `jobApplyLimiter` (5/hr/IP) | File upload + Mutating + SMTP | No |
| **JobApplications** | `GET /api/JobApplications`, `GET /api/JobApplications/dashboard` | `Admin, SuperAdmin` | None | Authenticated read-only | Yes (with test token) |
| **JobApplications** | `GET /api/JobApplications/view/{id}`, `download/{id}` | **Missing `[Authorize]`** *(Security finding)* | None | File read/download | No (security finding) |
| **JobApplications** | `PUT {id}/status`, `DELETE {id}` | `Admin, SuperAdmin` | None | Mutating / Admin | No |
| **Lead** | `GET /api/Lead` | `Admin, SuperAdmin` | None | Authenticated read-only | Yes (with test token) |
| **Lead** | `GET /api/Lead/export` | `SuperAdmin` | None | Authenticated CSV export | Caution |
| **Lead** | `PUT {id}`, `DELETE {id}` | `Admin` / `SuperAdmin` | None | Mutating / Admin | No |
| **Managers** | `GET /api/Managers` | `Admin, SuperAdmin` | None | Authenticated read-only | Yes (with test token) |
| **Base** | *(Helper base class, no routes)* | — | — | Base controller | — |
