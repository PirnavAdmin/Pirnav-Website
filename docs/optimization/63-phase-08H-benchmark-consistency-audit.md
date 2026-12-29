# Phase 08H Benchmark Consistency Audit

**Date:** 2026-12-29  

## Root Causes of Phase 08 Inconsistency Identified
1. **Desktop Throttling Config Mismatch:**
   - Isolated 08A (`--preset=desktop`) ran with `1350×940`, `cpuSlowdownMultiplier: 1`, `rttMs: 40`, `throughputKbps: 10240` (`Score: 99, LCP: 748ms, TBT: 43ms`).
   - Node-script batches (`run-phase08-benchmarks.mjs`, plus Phase 02–04 Node scripts) passed `formFactor: "desktop"` **without** `throttling: desktopDense4G`, causing Lighthouse 13.9.1 to apply **4x CPU slowdown + 1.6 Mbps Mobile throttling** to Desktop runs (producing Mobile-like `~919ms` FCP and `~4.7s–5.9s` `mainThreadMs`).
2. **Concurrent Playwright Overlap on Phase 08 Batch:**
   - `task-8840` (Playwright Chromium workers) overlapped the first ~26s of `task-8849` (Lighthouse), inflating Mobile Runs 1–3 (`mainThreadMs: 4971–9303ms, TBT: 1038–1149ms`) before Runs 4–5 (after Playwright exited) returned to `Score: 87–92, TBT: 190–312ms`.

## Resolution
`run-phase08H-controlled.mjs` ran sequentially with **zero parallel tasks**, `3s` cooldowns between runs, host memory/load logging, and explicit standard Desktop (`1x CPU, 10240 kbps`) and Mobile (`4x CPU, 1638.4 kbps`) presets.
