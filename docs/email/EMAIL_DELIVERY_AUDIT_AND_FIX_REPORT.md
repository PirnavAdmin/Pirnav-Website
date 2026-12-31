# PIRNAV — Complete End-to-End Email Delivery Audit, Bug Fix & Verification Report

**Date:** 2026-12-30  
**Branch:** `main`  
**Scope:** End-to-end backend email architecture, AWS Secrets Manager, SMTP/DNS deliverability, `EmailOutbox` & worker lifecycle, `From`/`To`/`Reply-To` routing, template branding, and reliability.

---

## 1. Complete Email Workflow Inventory

| Workflow | Trigger / Endpoint | Recipient (`To`) | Sender (`From`) | `Reply-To` | Delivery Mechanism | Config Flags | Expected Result |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Product Demo (Internal)** | `POST /api/Demo` | `DemoEmailSettings:InternalNotificationEmail` (`contact@pirnav.com` in prod) | `"{CustomerName} via PIRNAV" <smtpSender>` | Customer email | `EmailOutbox` immediate + `DemoEmailOutboxWorker` retry | `DemoEmailSettings:EnableOutboxDelivery` (`true`) | Internal team receives lead & Reply goes to customer |
| **Product Demo (Customer)** | `POST /api/Demo` | Customer email | `"PIRNAV Software Solutions" <smtpSender>` | `contact@pirnav.com` | `EmailOutbox` immediate + `DemoEmailOutboxWorker` retry | `DemoEmailSettings:EnableOutboxDelivery` (`true`) | Customer receives confirmation |
| **Product Demo (Assigned)** | `POST /api/Demo/admin/{id}/assign` | Assigned admin email | `"PIRNAV Product Demos" <smtpSender>` | `contact@pirnav.com` | `EmailOutbox` (`EmployeeAssignment`) | `DemoEmailSettings:EnableOutboxDelivery` | Assignee notified |
| **Career Application (Internal)** | `POST /api/JobApplications` | `CareersEmailSettings:InternalNotificationEmail` (`contact@pirnav.com` in prod) | `"{ApplicantName} via PIRNAV" <smtpSender>` | Applicant email | Direct `IEmailService.SendEmailAsync` + resume attachment | Always on (unless `NoOpEmailService`) | Recruitment team receives resume & Reply goes to applicant |
| **Career Application (Candidate)** | `POST /api/JobApplications` | Applicant email | `"PIRNAV Software Solutions" <smtpSender>` | `contact@pirnav.com` / `career@pirnav.com` | Direct `IEmailService.SendEmailAsync` (rate-guarded) | `CareersEmailSettings:SendCandidateConfirmation` (`true`) | Candidate receives acknowledgement |
| **Contact Us (Internal)** | `POST /api/Contact` | `EmailSettings:ContactEmail` (`contact@pirnav.com`) | `"{VisitorName} via PIRNAV" <smtpSender>` | Visitor email | Direct `IEmailService.SendEmailAsync` | Always on | PIRNAV receives enquiry & Reply goes to visitor |
| **Contact Us (Visitor)** | `POST /api/Contact` | Visitor email | `"PIRNAV Software Solutions" <smtpSender>` | `contact@pirnav.com` | Direct `IEmailService.SendEmailAsync` (rate-guarded) | `EmailSettings:SendAutoReplies` (**fixed `false` -> `true`**) | Visitor receives confirmation |
| **Chat Lead (Internal)** | `POST /api/Chat` | `EmailSettings:ContactEmail` | `"{VisitorName} via PIRNAV" <smtpSender>` | Visitor email | Direct `IEmailService.SendEmailAsync` | `OutboundEmailGuard.TryAllowNotification()` | PIRNAV receives chat lead & Reply goes to visitor |
| **Admin OTP** | `POST /api/Admin/forgot-password` | Admin email | Default SMTP sender | Default | Direct `IEmailService.SendEmailAsync` | `OutboundEmailGuard.TryAllow` | Admin receives OTP |
| **Interview Lifecycle** | `InterviewController` (`POST`/reschedule/cancel/remind) & `InterviewReminderService` | Candidate / Manager | Default SMTP sender | Default | Direct `IEmailService.SendEmailAsync` | Auth-protected admin actions | Candidate & manager notified |

---

## 2. Root Causes Identified (With Evidence)

1. **Local `Development` Email Isolation (`Program.cs`) — By Design:**
   - In `Backend/Program.cs`, `ASPNETCORE_ENVIRONMENT=Development` or `Testing` registers `NoOpEmailService` and disables `DemoEmailOutboxWorker`. Any form submission against a local `Development` backend records to `FakeEmailCapture` in memory and **never connects to SMTP**.
2. **Contact Us Auto-Replies Globally Disabled (`Backend/appsettings.json`):**
   - `EmailSettings:SendAutoReplies` was hardcoded to `false` in `Backend/appsettings.json` and not overridden in `docker-compose.yml`, silently disabling Contact Us visitor confirmations even in `Production`. **Fixed to `true`** (while `PirnavTestWebAppFactory` explicitly sets it to `false` in `Testing`).
3. **Provider Outbound Block Recorded in Live `EmailOutbox` (`u819242402_Website`):**
   - Read-only `SELECT` on `EmailOutbox` revealed `Superseded` rows with `SampleError = SmtpCommandException: 5.7.1 Outbound sending is disabled for this account`, proving Hostinger had previously blocked outbound sending on the account. (5 subsequent `CustomerAcknowledgement` and 5 `InternalNotification` rows are marked `Sent`.)
4. **`EmailService.cs` Overwrote `Reply-To` (Fixed in `ccc765b`):**
   - When `customSenderEmail` differed from `smtp.EMAIL_SENDER_EMAIL` (from AWS Secrets Manager), `EmailService.cs` set `ReplyTo` to `fromEmail` and skipped `replyToEmail`, causing replies to go to `contact@pirnav.com` / `career@pirnav.com`.
5. **`DemoService.cs` & `DemoEmailOutboxWorker.cs` Passed `CustomerReplyToEmail` for Internal Notifications (Fixed in `ccc765b`):**
   - Both immediate dispatch and background retry passed `DemoEmailSettings:CustomerReplyToEmail` instead of the submitted `DemoRequest.Email`.

---

## 3. Development vs Production Behaviour

| Aspect | `Development` / `Testing` | `Production` (`docker-compose.yml`) |
| :--- | :--- | :--- |
| **`IEmailService`** | `NoOpEmailService` (records to `FakeEmailCapture`, no SMTP) | `EmailService` (MailKit/MimeKit over TLS) |
| **`IEmsService`** | `NoOpEmsService` | `EmsService` |
| **`DemoEmailOutboxWorker`** | Not registered (safe for shared remote DB) | Registered, polls `EmailOutbox` every 15s |
| **Startup DDL** | Disabled | `EnsureJobsSchemaColumns` & `EnsureFeedbackSchemaColumns` |

---

## 4. Effective Configuration, AWS Secrets Manager & SMTP Diagnostics (Secrets Redacted)

- **AWS Secrets Manager (`pirnav/production/smtp`, region `ap-south-2`):**
  - Local diagnostic returned `AmazonClientException` (no local AWS credentials/IAM role), confirming local runs fall back to `EmailSettings` in `appsettings.json`. In AWS/EC2 production with an IAM role, `AwsSecretService` caches `pirnav/production/smtp` for 10 minutes.
- **SMTP Connectivity & Auth Diagnostic (`smtp.hostinger.com:465`, TLS 1.3, Aes256):**
  - TCP connect: **PASS**
  - TLS handshake: **PASS** (`Tls13`, `Aes256`, banner `220 smtp.hostinger.com ESMTP ready.`)
  - SMTP `Authenticate` (`career@pirnav.com`): **PASS** (no test email sent).
- **DNS Deliverability (`pirnav.com`):**
  - **MX:** `mx1.hostinger.com` (5), `mx2.hostinger.com` (10)
  - **SPF:** `v=spf1 include:_spf.mail.hostinger.com ~all` (**PASS**)
  - **DKIM:** `hostingermail-a._domainkey.pirnav.com` -> `hostingermail-a.dkim.mail.hostinger.com` (valid RSA key present); `hostingermail-b` / `hostingermail-c` have empty `p=` keys.
  - **DMARC:** `_dmarc.pirnav.com` -> `v=DMARC1; p=none` (monitoring mode; consider `p=quarantine` after verifying DKIM alignment).

---

## 5. Email Outbox & Worker Findings (Read-Only)
- `EmailOutbox` summary from `u819242402_Website`:
  - `CustomerAcknowledgement | Sent | Count=5 | MaxAttempts=2`
  - `CustomerAcknowledgement | Superseded | Count=1 | MaxAttempts=5 | SmtpCommandException: 5.7.1 Outbound sending is disabled for this account`
  - `InternalNotification | Sent | Count=5 | MaxAttempts=2`
  - `InternalNotification | Superseded | Count=1 | MaxAttempts=5 | SmtpCommandException: 5.7.1 Outbound sending is disabled for this account`
- Worker uses exponential backoff (`2^attempt` minutes, max 5 attempts) and marks `Processing` during immediate dispatch to prevent duplicate sends.

---

## 6. Implemented Fixes & Template Branding
- **Routing & Branding (committed in `ccc765b` + current uncommitted refinements):**
  - `EmailService.BuildMimeMessage`: preserves `From` on the authenticated SMTP domain, sets `"{Visitor/Applicant Name} via PIRNAV"` for internal notifications, preserves explicit `Reply-To` with `TryParseSafeAddress` CR/LF header-injection protection, sets `SmtpClient.Timeout = 15000`, and logs `MessageId` + `SmtpResponse` on SMTP acceptance.
  - `DemoService` & `DemoEmailOutboxWorker`: resolve `DemoRequest.Email` / `DemoRequest.Name` via `RelatedDemoRequestId` for `InternalNotification` (including retries) without schema changes.
  - `JobApplicationsController`, `ContactController`, `ChatService`: pass `"{Name} via PIRNAV"` and visitor `Reply-To` on internal notifications; `"PIRNAV Software Solutions"` and business `Reply-To` on confirmations.
  - `appsettings.json`: changed `EmailSettings:SendAutoReplies` from `false` to `true`.
  - Standardized sign-offs to `Best regards,\nPIRNAV Software Solutions`.

---

## 7. Build & Focused Test Results
- **`dotnet test --no-restore` (`Backend` + `Backend.Tests`):** **31/31 passed** (`0` failed, `0` skipped), including all 7 MIME routing, header-injection, and outbox-retry tests in `Backend.Tests/EmailRoutingTests.cs`.

---

## 8. Actual Delivery Verification & Remaining Blockers
- **Verified (Real Mailbox Delivery):** Controlled candidate confirmation email (`CareersEmailTemplateService.BuildCandidateConfirmationEmail` via `EmailService`) sent to `challadevivaraprasad7@gmail.com` without DB writes:
  - SMTP accepted: `2.0.0 OK ids=9a9213fb043c11f28664bc2411761c95` (`smtp.hostinger.com:465`, TLS 1.3)
  - Receipt confirmed by user in Gmail inbox.
- **Verified (MIME & Routing):** DNS (MX/SPF/DKIM/DMARC), `EmailOutbox` read-only state, MIME header construction for Product Demo, Career Application, and Contact Us, and `11/11` focused email/security tests (`31/31` full backend suite).
- **Pending (Requires Explicit Approval Before Sending):** Controlled real-email sends for Product Demo customer confirmation and Contact Us customer acknowledgement to `challadevivaraprasad7@gmail.com`.
- **Configuration Updated:** `CareersEmailSettings:InternalNotificationEmail`, `DemoEmailSettings:InternalNotificationEmail`, and `DemoEmailSettings:CustomerReplyToEmail` set to `contact@pirnav.com` in `Backend/appsettings.json` while preserving `career@pirnav.com` as the authenticated SMTP sender.
- **Administrator Checks Required on Production Server:**
  1. Verify AWS Secrets Manager `pirnav/production/smtp` contains active, non-suspended Hostinger credentials and that Hostinger outbound sending is enabled (no `5.7.1` block).
  2. Confirm `EmailSettings__ContactEmail=contact@pirnav.com` and `CareersEmailSettings__InternalNotificationEmail=contact@pirnav.com` in production `.env`.

---

## 9. Final Git Status
- Branch: `main` (uncommitted changes: `Backend/appsettings.json`, `Backend/Services/EmailService.cs`, `docs/email/EMAIL_DELIVERY_AUDIT_AND_FIX_REPORT.md`; untracked: `Frontend/src/assets/logo-dark.png`).
