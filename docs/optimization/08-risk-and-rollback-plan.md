# 08 — Risk & Rollback Plan

## Key Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| **Visual or animation regression** from asset/Lenis/GSAP optimization | Medium | High | Preserve existing UI/animations; verify every phase with Browser Subagent + Playwright smoke suite across 8 viewports (`320px`–`1920px`). |
| **Stale cached data** from API `OutputCache` or `IMemoryCache` | Medium | Medium | Cache only read-only public `GET` endpoints with short TTLs or explicit invalidation on admin mutations; never cache admin/auth responses. |
| **Aggressive Nginx `immutable` caching** breaking HTML entry | Low | High | Keep `Cache-Control: no-store, no-cache` on `/` and `/index.html`; apply `1y, immutable` **only** to Vite content-hashed `/assets/*`. |
| **EF Core `AsNoTracking()` breaking unintended entity updates** | Low | Medium | Apply `AsNoTracking()` strictly to read-only `GET` queries; keep tracked queries for `POST`/`PUT`/`PATCH`/`DELETE`. |
| **Database index migration lock** on live MySQL tables | Low | Medium | Test index DDL on staging/local backup first; use `ALGORITHM=INPLACE, LOCK=NONE` where supported by MySQL 8. |

## Rollback Strategy
1. **Git Baseline Tag & Branch:** Before Phase 02/03 code edits, tag `perf-baseline-eeff29c` on `main` and work on an isolated branch (`perf/optimization`). Any phase can be reverted cleanly via `git revert <commit>` or `git checkout perf-baseline-eeff29c`.
2. **Manifest Backups:** Keep `package.json.bak` / `package-lock.json.bak` before any devDependency changes.
3. **Config Feature Flags:** Keep ASP.NET response compression, caching, and MiniProfiler behind environment/configuration toggles (`appsettings.*.json`).


## Phase 05 Backend Security & Isolation Rollback
- Pre-backend checkpoint archived at `scratch/phase05-pre-backend-checkpoint/`.
- Production hotfix (`SEC-01`, `SEC-03`, `SEC-04`) can be applied/reverted independently on `main` (`eeff29c`) via `git revert <hotfix-commit>`.


## Phase 05 Code Optimization Rollback
- Pre-optimization controller/csproj checkpoint archived in `scratch/phase05-pre-opt-checkpoint/`.
- Individual controller optimizations can be reverted independently via `git checkout -- Backend/Controllers/<File>.cs`.


## Phase 07 Infrastructure Rollback
- Pre-Phase-07 checkpoint archived in `scratch/phase07-pre-infra-checkpoint/` (`SHA256-PRE-PHASE07.txt`).
- Revert individual infrastructure files via `Copy-Item` from `scratch/phase07-pre-infra-checkpoint/` or `git checkout -- Frontend/nginx.conf Backend/Dockerfile Backend/.dockerignore Frontend/.dockerignore docker-compose.yml`.


## Phase 09A Final Release & Handover Reference
- Complete production deployment and rollback runbooks are documented in `72-production-deployment-runbook.md` and `73-production-rollback-runbook.md`.
- Sanitized 159-file final working-tree checkpoint archived at `scratch/phase09A-final-checkpoint/SHA256-FINAL-CHECKPOINT.txt`.
