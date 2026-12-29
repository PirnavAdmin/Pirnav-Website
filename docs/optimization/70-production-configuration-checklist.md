# Production Configuration Checklist — Phase 09A

**Date:** 2026-12-29 *(Sanitized — placeholders only; zero real credentials)*

| Configuration Key | Env Var Equivalent (`docker-compose` / Linux) | Purpose & Requirement |
|---|---|---|
| `ConnectionStrings:DefaultConnection` | `ConnectionStrings__DefaultConnection` | Remote MySQL `u819242402_Website` connection string |
| `JwtSettings:Key` | `JwtSettings__Key` | >=32-char HMAC-SHA256 signing secret |
| `JwtSettings:Issuer` / `Audience` / `DurationInMinutes` | `JwtSettings__Issuer` / `Audience` / `DurationInMinutes` | `PirnavAPI` / `PirnavClient` / `1440` |
| **`EmsSettings:BaseUrl`** *(New in `SEC-04`)* | **`EmsSettings__BaseUrl`** | Production EMS base URL (replaces hardcoded ngrok URL) |
| **`EmsSettings:Email`** *(New in `SEC-04`)* | **`EmsSettings__Email`** | Rotated EMS service account email |
| **`EmsSettings:Password`** *(New in `SEC-04`)* | **`EmsSettings__Password`** | Rotated EMS service account password |
| `EmailSettings:*` / `ContactEmailSettings:*` / `DemoEmailSettings:*` / `CareersEmailSettings:*` | `EmailSettings__*`, etc. | SMTP fallback & notification/outbox flags |
| `AWS` (`ap-south-2` `pirnav/production/smtp`) | IAM role / AWS env vars | Production SMTP secret in AWS Secrets Manager |
| `ASPNETCORE_ENVIRONMENT` | `ASPNETCORE_ENVIRONMENT` | `Production` |
| `ASPNETCORE_HTTP_PORTS` | `ASPNETCORE_HTTP_PORTS` | `5000` |
| `App:UseHttpsRedirection` | `App__UseHttpsRedirection` | `false` behind Nginx TLS termination |
| `Cors:AllowedOrigins` | `Cors__AllowedOrigins` | Production origin (`https://www.pirnav.com`) |
| Persistent Volumes | Compose volumes | `/root/.aspnet/DataProtection-Keys`, `/app/wwwroot/resumes`, `/app/wwwroot/uploads` |
