# Phase 05 Implementation Plan — Backend Environment Readiness & Performance Baseline

**Date:** 2026-12-29  
**Branch:** `perf/optimization` (Baseline tag: `perf-baseline-eeff29c`)  
**Phase Status:** Phase 05A & 05B Preparation Complete — **STOPPED AT ENVIRONMENT APPROVAL GATE**  

## 1. Objective
Establish a safe, isolated, reproducible backend testing environment for PIRNAV's ASP.NET Core 8 + Pomelo MySQL API, complete the controller/endpoint inventory and static performance audit, and prepare for Phase 05B.3–05B.5 runtime/API/database baseline measurements without touching production data or triggering external emails/workflows.

## 2. Phased Execution Structure
- **Phase 05A (Environment Readiness & Startup Safety):** Completed read-only inspection of Windows/.NET/MySQL/Docker/WSL environment, `Program.cs` startup hooks, `appsettings*.json` key structure (redacted), AWS Secrets Manager fallback, hosted background workers, and EMS integration.
- **Phase 05B.1–05B.2 (Architecture, Endpoint Inventory & Static Perf Audit):** Completed full 11-controller endpoint inventory (`54` endpoints) and static EF Core / ASP.NET Core / caching / compression / security audit.
- **Phase 05B.3–05B.5 (Runtime, API & DB Baseline):** **GATED** pending user approval of an isolated test database (either a dedicated non-production schema on the remote MySQL server or a local container/MySQL instance) and a safe `appsettings.Development.json` / user-secrets override that disables `DemoEmailSettings:EnableOutboxDelivery`, `CareersEmailSettings:SendCandidateConfirmation`, and `EmsService`.
- **Phase 05C (Backend Optimization):** **NOT STARTED** — awaits Phase 05B runtime baseline and explicit approval.
