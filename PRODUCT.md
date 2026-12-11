# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Prospective Enterprise Clients & Demo Buyers (Public Website):** Business leaders, IT decision-makers, and evaluators exploring Pirnav's services, proprietary SaaS products, and booking live product demos or submitting contact inquiries.
- **Job Seekers & Candidates (Public Website):** Engineering and business applicants browsing open roles, reviewing role details, and submitting resumes/applications.
- **Internal HR, Interviewers & Admin Operators (Admin Portal):** Pirnav HR coordinators, interviewers, and SuperAdmins managing open jobs, reviewing applications, scheduling interviews, recording structured interview feedback, tracking demo leads, responding to contact inquiries, and administering admin accounts.

## Product Purpose

Deliver a unified web platform for **Pirnav Software Solutions Pvt. Ltd.** that:
1. Showcases Pirnav's IT consulting/services and proprietary enterprise software suite cleanly and credibly to convert visitors into demo leads, service inquiries, and job applicants.
2. Powers an integrated internal Admin Recruitment & Operations Workspace (`/admin/*`) for end-to-end hiring (Jobs → Applications → Interviews → Structured Feedback) and lead/inquiry operations (Demo Leads, Contact Messages, Admin Users).

## Positioning

End-to-end enterprise IT consulting & SAP/cloud delivery paired with Pirnav's own proprietary SaaS product portfolio (including PeopleHRSync, CureCode, Kini, PulseLeef, and Pupil Scholar).

## Operating Context

- **Tech Stack:** React 19 + Vite frontend (`Frontend/`) communicating with an ASP.NET Core 8 Web API (`Backend/`) backed by MySQL.
- **Admin Workflows:** Role-based JWT auth (`Admin`, `SuperAdmin`) governing Jobs, Applications, Interviews (Calendar, List, Details, Email Reminders), Interview Feedback (gated to `Completed` interviews), Demo Leads (lifecycle tracking, owner assignment, email outbox), Contact Messages (`Unread`/`Read`/`Replied`), and Admin User management.
- **Public Workflows:** Service detail pages (Web, Mobile, Cloud, UI/UX, SAP, Cybersecurity, AI/ML, Data Science, etc.), interactive Our Products showcase (`/products`), Careers & Job Details, and public Contact / Book a Demo forms with validation and duplicate/spam protection.

## Capabilities and Constraints

- **No Fabricated Metrics or Claims:** Never invent company statistics, customer counts, testimonials, benchmarks, or unverified product claims; compute dynamic counts from real backend/catalog data and hide unavailable metrics rather than fabricating values.
- **Preserve Existing Contracts:** UI redesigns and refinements must preserve existing product catalog entries, form validations, routing, and backend API contracts unless explicitly expanded.
- **Dual-Surface Consistency:** Public marketing/showcase pages follow `Persuade` clarity and visual craft, while `/admin/*` workflows prioritize `Operate` scanability, fast task completion, single-screen fit on desktop/laptop, and clean mobile responsiveness.

## Brand Commitments

- **Company Name:** Pirnav Software Solutions Pvt. Ltd.
- **Contact:** `contact@pirnav.com` (`pirnav.com`)
- **Typography & Palette Continuity:** Scoped module stylesheets use `"Segoe UI", Arial, sans-serif` across admin workspaces with Pirnav's deep navy (`#062B3D` / `#0F2544`) and primary teal (`#0B7286` / `#0D9488`) identity.

## Evidence on Hand

- Existing live product catalog in `Frontend/src/Components/Common/ContactForm.jsx` (`PIRNAV_PRODUCTS`) and `Backend/Services/DemoProductCatalog.cs`.
- Live database-backed Admin APIs (`Jobs`, `JobApplications`, `Interview`, `InterviewFeedback`, `Demo`, `Contact`, `Admin`).
- No fabricated testimonials, third-party press quotes, or unverified active-user benchmarks are authorized.

## Product Principles

1. **Truth Over Filler:** Only display verified product capabilities, real counts, and confirmed company facts.
2. **Operational Precision in Admin:** Keep tables, filters, split detail panels, and modals fast, scannable, and clutter-free with clear validation feedback.
3. **End-to-End Workflow Integrity:** Enforce real business rules across stages (e.g., excluding already-scheduled candidates from new interview scheduling; gating interview feedback strictly to `Completed` interviews).
4. **Preserve & Enhance:** Maintain existing backend compatibility and unrelated pages untouched when refining or redesigning individual modules.
