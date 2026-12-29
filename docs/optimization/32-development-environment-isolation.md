# Development Environment Isolation Strategy — Phase 05

**Date:** 2026-12-29  

## 1. ASP.NET Core Configuration Resolution Order
`WebApplication.CreateBuilder(args)` loads configuration in ascending precedence:
1. `appsettings.json` *(currently contains remote `u819242402_Website` DB, JWT key, and SMTP settings)*
2. `appsettings.{Environment}.json` (`appsettings.Development.json` currently overrides `Logging` only)
3. **`dotnet user-secrets`** *(enabled in `Pirnav.API.csproj` via `<UserSecretsId>a788b98f-482c-4c15-9273-cbda1c566edc</UserSecretsId>`)*
4. Environment variables & command-line arguments

## 2. Verified Configuration Flags vs. Uncovered Side Effects
| Setting / Integration | Verified Behavior in Code | Covered by Flag? |
|---|---|---|
| `ConnectionStrings:DefaultConnection` | Used by `Program.cs:40` (`ServerVersion.AutoDetect` + `AddDbContext`) | **Yes** — must be overridden in `user-secrets` |
| `DemoEmailSettings:EnableOutboxDelivery` | Checked by `DemoEmailOutboxWorker.cs:64` and `DemoService.cs:38` | **Yes** — set to `false` |
| `CareersEmailSettings:SendCandidateConfirmation` | Checked by `JobApplicationsController.cs:170` | **Yes** — set to `false` |
| `EmailSettings:SendAutoReplies` | Checked by `ContactController.cs:307` | **Yes** — set to `false` |
| Internal notification / OTP emails (`Contact`, `JobApplications`, `Chat`, `Admin/send-otp`) | Calls `EmailService.SendEmailAsync` directly | **NO** — not disabled by flags |
| `AwsSecretService` (`pirnav/production/smtp`) | Calls AWS Secrets Manager `ap-south-2` on first email send | **NO** — triggered if `EmailService` runs |
| `EmsService` (`ngrok-free.dev`) | Posts to hardcoded external ngrok URL on `InterviewFeedback` admin save/decision | **NO** — not gated by config flag |
| `Startup DDL` (`EnsureJobsSchemaColumns`, `EnsureFeedbackSchemaColumns`) | Runs `INFORMATION_SCHEMA` + `ALTER TABLE` on `DefaultConnection` at startup | **NO** — targets whatever `DefaultConnection` points to |
| `FileUploadService` | Writes to `wwwroot/resumes/` | Safe if upload endpoints are not called |
| `DataProtection` | No custom `AddDataProtection()` in `Program.cs` (uses default ephemeral/local key ring) | Safe |

## 3. Proposed Fail-Closed Guard & Isolation (Awaiting Approval Before Editing Code)
1. **Fail-Closed Startup Guard (Development Only):** In `Program.cs` when `app.Environment.IsDevelopment()`, reject startup (`throw InvalidOperationException`) if `DefaultConnection` targets `u819242402_Website` (must contain `_perf` or `localhost`/`127.0.0.1`), preventing accidental fallback to production.
2. **Development Test Doubles (on Approval):** Register a no-op `IEmailSender` / `EmailService` guard and mocked `EmsService` in `Development` (or `WebApplicationFactory` test host) so zero SMTP, AWS Secrets Manager, or ngrok calls can occur.
3. **Never Store Secrets in Git:** Store the isolated test DB connection string and dummy `JwtSettings:Key` in `dotnet user-secrets` only.
