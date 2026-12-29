# 03 — Architecture Audit

**Baseline Commit:** `eeff29c2a05ce4bef7a1eba0cf75a4ad6047de2e`  
**Audit Method:** Read-only inspection of `Frontend/`, `Backend/`, `docker-compose.yml`, `nginx.conf`, and `Ponytail Audit` / `Archify` / `Agency Backend Architect` guidelines.

---

## 1. System & Deployment Architecture

```mermaid
flowchart LR
    Browser["Client Browser (React 19 + Vite 7 SPA)"] -->|"HTTP :8080"| Nginx["Nginx Container (Frontend/nginx.conf)"]
    Nginx -->|"Static /assets/* (7d cache) & / (no-store)"| SPA["Built dist/ (HTML/JS/CSS/Images)"]
    Nginx -->|"/api/*, /Admin/*, /uploads/*"| API["ASP.NET Core 8 Web API (:5000)"]
    API -->|"EF Core 8 + Pomelo MySqlConnector"| MySQL[("MySQL 8 Database")]
    API -->|"AWS SDK SecretsManager"| AWS["AWS Secrets Manager (ap-south-2)"]
    API -->|"MailKit SMTP + Outbox Worker"| SMTP["SMTP / Email Outbox"]
    API -->|"HttpClient (EmsService)"| EMS["External EMS Endpoint"]
```

---

## 2. Frontend Architecture
- **Entry & Shell (`App.jsx`):** Eagerly loads `Navbar`, `Dashboard` (`/`), `Footer`, `ChatWidget`, `PublicNoticeModal`; lazy-loads 10 public routes, **19 `/services/*` sub-pages**, and **12 `/admin*` routes**.
- **Chunking (`vite.config.js`):** Manual vendor splits:
  - `vendor-react` (`232.86 kB` / `74.75 kB` gzip)
  - `vendor-scroll` (`157.55 kB` / `60.48 kB` gzip — GSAP + Lenis)
  - `vendor-motion` (`125.20 kB` / `41.25 kB` gzip — Framer Motion)
  - `vendor-icons` (`85.31 kB` / `32.16 kB` gzip — Lucide React + React Icons)
  - `index` (`127.61 kB` / `39.00 kB` gzip)
- **Animation & Scroll Hooks:** 4 page-scoped Lenis hooks (`useHomeLenis.js`, `useProductsLenis.js`, `useServicesLenis.js`, `useAboutLenis.js`), `useModalFocus.js` (`requestAnimationFrame` focus management), GSAP `3.15.1` + `ScrollTrigger`, Framer Motion `12.35.2`, `smooothy@0.0.35` (installed, unused in current bundle).

---

## 3. Backend & Data Architecture (`Backend/`)
- **API Surface (11 Controllers):** `AdminController`, `BaseController`, `ChatController`, `ContactController`, `DemoController`, `InterviewController`, `InterviewFeedbackController`, `JobApplicationsController`, `JobsController`, `LeadController`, `ManagersController`.
- **Services (15):** `AuthService`, `AwsSecretService` (uses `IMemoryCache`), `ChatService`, `DbSeeder`, `DemoEmailOutboxWorker` (`IHostedService`), `DemoService`, `EmailService`, `EmsService`, `FileUploadService`, `JobApplicationService`, `OutboundEmailGuard`, `InterviewReminderService`, `CareersEmailTemplateService`, `DemoProductCatalog`.
- **Auth & Rate Limiting:** JWT Bearer (`JwtSettings`, `ValidateIssuer`, `ValidateAudience`, `ValidateLifetime`, `ValidateIssuerSigningKey`), IP-partitioned `RateLimiter` (`chatLimiter`: 20/min; `jobApplyLimiter`, `contactLimiter`, `demoLimiter`: 5/hr).
- **Database (`AppDbContext.cs`):** 13 DbSets (`AdminUsers`, `ContactMessages`, `Jobs`, `JobApplications`, `Services`, `Interviews`, `Managers`, `Leads`, `DemoRequests`, `EmailOutbox`, `DemoActivities`, `InterviewFeedbacks`, `ChatLogs`) with existing indexes on `ChatLog(SessionId, CreatedDate)`, `Lead(Email)`, `ContactMessage(Email)`, `JobApplication(JobId+Email, AppliedDate)`, `Job(IsActive)`, `DemoRequest(ReferenceNumber, ProductId, Status, Email, CreatedAt)`, `EmailOutbox(DeliveryStatus+NextRetryAt)`, `DemoActivity(DemoRequestId)`.

---

## 4. Measured Findings vs. Suspected Bottlenecks & Technical Debt

### Measured Baseline Findings
1. **Frontend Lint & Build:** `npm run lint` (`0` errors, `0` warnings); `npm run build` (`vite v7.3.8`, `✓ built in 9.39s`).
2. **Backend Build:** `dotnet build --no-restore --nologo` (`0` errors, **`83` compiler warnings** — CS8618/CS8602 nullable warnings across DTOs/Controllers + `CS0162` unreachable code in `InterviewReminderService.cs:35`).
3. **Heavy Unoptimized Image Assets:** Vite build output shows multiple `>500 kB` images (`hero-ecommerce.jpg` 598.65 kB, `hero-mobile.jpg` 598.95 kB, `related-qa.jpg` 613.05 kB, `benefits-*`/`overview-*` 608–671 kB, `picknbook-live.png` 534.42 kB).
4. **Zero Automated Tests:** `0` unit, integration, or E2E test files in `Frontend` or `Backend`.

### Suspected Bottlenecks (Hypotheses Requiring Phase 02 Measurement)
1. **EF Core Query Tracking & Controller Coupling:** `144` `_context.` calls in `Controllers/*.cs` vs. only `19` `AsNoTracking()` usages across `Controllers` + `Services`.
2. **No Backend HTTP Response Compression / Output Caching:** `Program.cs` has no `AddResponseCompression` or `AddOutputCache` for `/api/*` JSON responses.
3. **Startup Synchronous DDL:** `EnsureJobsSchemaColumns` and `EnsureFeedbackSchemaColumns` query `INFORMATION_SCHEMA.COLUMNS` synchronously at startup.
4. **Nginx Static Asset Headers (`nginx.conf`):** `expires 7d` instead of `1y, immutable` for hashed `/assets/*`, `webp`/`avif` omitted from static regex, no Brotli.
5. **Dual Icon Libraries:** Both `lucide-react` and `react-icons` are bundled (`vendor-icons` `85.31 kB`).
6. **Config Debt:** `AllowAll` CORS (`SetIsOriginAllowed(_ => true)`) and hardcoded ngrok URL in `EmsService` `BaseAddress` (`Program.cs:225`).
