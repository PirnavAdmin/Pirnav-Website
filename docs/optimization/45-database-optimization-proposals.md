# Database Optimization Proposals — Phase 06 (Pending Admin Approval)

**Date:** 2026-12-29  
**Target Schema:** `u819242402_Website` *(Zero DDL executed; awaiting backup verification & admin approval)*  
**Compatibility:** MySQL `8.0.x` (`ALGORITHM=INPLACE, LOCK=NONE` where supported).

## Proposed Composite Indexes

| Table | Proposed Index | Target Query / Controller | Expected Benefit | Write / Storage Impact | Locking Risk |
|---|---|---|---|---|---|
| `Jobs` | `IX_Jobs_Status_IsActive_CreatedDate` `(Status, IsActive, CreatedDate DESC)` | `JobsController.GetPublicJobs` (`Where(Status=="open" && IsActive)` + `OrderByDescending(CreatedDate)`) | Eliminates full-table scan + filesort | Negligible (`Jobs` is low-write) | Low (`LOCK=NONE` on MySQL 8.0) |
| `JobApplications` | `IX_JobApplications_IsDeleted_Status_AppliedDate` `(IsDeleted, Status, AppliedDate DESC)` | `JobApplicationsController.Dashboard` & `AdminController.GetRecentApplications` | Covers `GroupBy(Status)` & recent list | Small B-tree overhead on inserts | Low (`LOCK=NONE`) |
| `ContactMessages` | `IX_ContactMessages_Status_CreatedDate` `(Status, CreatedDate DESC)` | `ContactController.GetUnreadCount`, `MarkAllAsRead`, `AdminController.GetDashboardSummary` | Fast unread count & recent sort | Small overhead on contact submit | Low (`LOCK=NONE`) |
| `EmailOutbox` | `IX_EmailOutbox_DeliveryStatus_NextRetryAt_CreatedAt` `(DeliveryStatus, NextRetryAt, CreatedAt)` | `DemoEmailOutboxWorker.ProcessPendingBatchAsync` (runs every 15s) | Prevents 15s polling table scan | Small overhead on outbox updates | Low (`LOCK=NONE`) |

## Forward & Rollback SQL (Require Full Backup First)
```sql
-- Forward (after verified backup & maintenance window):
CREATE INDEX IX_Jobs_Status_IsActive_CreatedDate ON Jobs (Status, IsActive, CreatedDate DESC);
CREATE INDEX IX_JobApplications_IsDeleted_Status_AppliedDate ON JobApplications (IsDeleted, Status, AppliedDate DESC);
CREATE INDEX IX_ContactMessages_Status_CreatedDate ON ContactMessages (Status, CreatedDate DESC);
CREATE INDEX IX_EmailOutbox_DeliveryStatus_NextRetryAt_CreatedAt ON EmailOutbox (DeliveryStatus, NextRetryAt, CreatedAt);

-- Rollback:
DROP INDEX IX_Jobs_Status_IsActive_CreatedDate ON Jobs;
DROP INDEX IX_JobApplications_IsDeleted_Status_AppliedDate ON JobApplications;
DROP INDEX IX_ContactMessages_Status_CreatedDate ON ContactMessages;
DROP INDEX IX_EmailOutbox_DeliveryStatus_NextRetryAt_CreatedAt ON EmailOutbox;
```
