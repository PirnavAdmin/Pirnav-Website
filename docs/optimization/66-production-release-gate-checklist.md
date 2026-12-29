# Production Release Gate Checklist — Phase 08H

**Date:** 2026-12-29  

## Mandatory Production Release Gates (Must Complete Before Phase 09 / Prod Deploy)
- [ ] Verify actual production deployment topology & deployed revision (`eeff29c`)
- [ ] Take and verify full backup & recovery procedure for `u819242402_Website`
- [ ] Deploy urgent `SEC-01`–`SEC-04` security hotfix and rotate exposed EMS password + configure `EmsSettings:*`
- [ ] Run `Backend.Tests` (`RequiresMySql`) & `dotnet-counters` runtime baseline against authorized read-only/isolated DB
- [ ] Run `docker compose config`, `docker compose build`, `nginx -t`, and live `curl -I` header/gzip checks on target host
- [ ] Administrator review & approved execution of Phase 06 composite indexes (`45-database-optimization-proposals.md`)

## Optional Future Improvements (Non-Blocking)
- Stream candidate resumes via `PhysicalFile` instead of `ReadAllBytesAsync`
- Add CSV formula-injection neutralization / quoting in `LeadController.ExportLeads`
- Evaluate SSR/prerendering if Mobile cold-cache LCP `< 2500ms` is required without removing GSAP/Framer Motion/Lenis
