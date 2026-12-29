# Backend Startup Safety Audit — Phase 05A.3

**Date:** 2026-12-29  
**Files Audited:** `Backend/Program.cs`, `appsettings.json`, `appsettings.Development.json`, `Properties/launchSettings.json`, `Services/AwsSecretService.cs`, `Services/DemoEmailOutboxWorker.cs`, `Services/InterviewReminderService.cs`, `Services/OutboundEmailGuard.cs`, `Services/EmsService.cs`, `Models/DbSeeder.cs`.

## Startup Operations & Side-Effect Matrix

| Component / Hook | Trigger | Observed Behavior & Risk | Required Safe Isolation |
|---|---|---|---|
| `ServerVersion.AutoDetect` (`Program.cs:48`) | App startup | Connects to `ConnectionStrings:DefaultConnection` (`u819242402_Website` remote host) | Override `DefaultConnection` via `dotnet user-secrets` to isolated test DB |
| `EnsureJobsSchemaColumns` (`Program.cs:332`) | App startup | Queries `INFORMATION_SCHEMA.COLUMNS` and runs `ALTER TABLE Jobs ADD COLUMN ...` if missing | Point to isolated test DB only |
| `EnsureFeedbackSchemaColumns` (`Program.cs:380`) | App startup | Queries `INFORMATION_SCHEMA.COLUMNS` and runs `ALTER TABLE InterviewFeedbacks/AdminUsers ADD COLUMN ...` if missing | Point to isolated test DB only |
| `DemoEmailOutboxWorker` (`Program.cs:201`) | `BackgroundService` (every 15s) | Polls `EmailOutboxes` and sends real SMTP emails when `DemoEmailSettings:EnableOutboxDelivery` is `true` (currently `true` in `appsettings.json`) | Set `DemoEmailSettings:EnableOutboxDelivery=false` in Development/user-secrets |
| `InterviewReminderService` | `BackgroundService` (every 30m) | Currently has `return;` at top of `CheckAndSendReminders()` (`// DISABLED FOR PRODUCTION`) | Safe as-is, keep disabled |
| `CareersEmailSettings` | `JobApplicationsController` | `SendCandidateConfirmation` is `true` in `appsettings.json` | Set `false` in Development/user-secrets; avoid `POST /api/JobApplications` during baseline |
| `AwsSecretService` (`Program.cs:26`) | On email send | Calls AWS Secrets Manager (`ap-south-2`, `"pirnav/production/smtp"`), caches 10m, falls back to `EmailSettings` | Avoid triggering email endpoints during baseline |
| `EmsService` (`Program.cs:222`) | Admin decision / feedback | Calls `https://marian-undeported-shanon.ngrok-free.dev/` (`api/Admin/login`, `api/Employees`) and logs token to `Console.WriteLine` | Do not invoke feedback/admin-decision endpoints during baseline |
| `DbSeeder.cs` | Static class (`EnsureCreated()`) | Not invoked in `Program.cs` | No startup risk |
| `wwwroot/resumes/` | `FileUploadService` | Stores uploaded candidate resumes locally on disk | Avoid upload endpoints during baseline |
