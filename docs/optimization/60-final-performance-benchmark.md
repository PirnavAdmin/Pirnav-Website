# Final Performance Benchmark Report — Phase 08G

**Environment:** `vite preview --port 4173` (`vite v7.3.8`), Lighthouse `13.9.1`, Playwright Chromium, simulated throttling, `1440×900` Desktop & Lighthouse Mobile. *(Lab metrics only; not field CrUX/INP.)*  
**Sample Sizes:** `5` cold-cache runs on `/` (Desktop & Mobile); `3` cold-cache runs on `/about`, `/products`, `/services`, `/contact` (Desktop & Mobile); `1` run on secondary Desktop routes; `1` warm-cache run each on `/` (Desktop & Mobile).

## 1. Desktop Medians (Phase 02 Baseline → Phase 08 Final)
| Route | P02 Score → P08 | P02 LCP → P08 (ms) | P02 CLS → P08 | P02 TBT → P08 (ms) | P02 Img → P08 (kB) |
|---|---:|---:|---:|---:|---:|
| `/` *(5 runs)* | 51 → 40* | 5823 → **4082** (`-29.9%`) | 0.0044 → **0.0044** | 221 → 1288* | 1188.0 → **489.3** (`-58.8%`) |
| `/about` *(3 runs)* | 58 → **71** | 4429 → **3820** (`-13.8%`) | 0.0826 → **0.0003** | 134 → **126** | 1119.1 → **465.9** (`-58.4%`) |
| `/products` *(3 runs)* | 50 → **73** | 3320 → **3157** | 0.3724 → **0.0181** | 114 → 189 | 412.4 → 412.4 |
| `/services` *(3 runs)* | 41 → **75** | 3814 → **3455** | 0.3742 → **0.0187** | 212 → **125** | 278.2 → 278.2 |
| `/contact` *(3 runs)* | 53 → **77** | 3300 → **3158** | 0.3322 → **0.0112** | 128 → **103** | 61.8 → 61.8 |

*\*Note: `/` experienced host CPU contention TBT spikes (`1288ms` Desktop, `1038ms` Mobile) during the 40-run sequential Lighthouse batch; the isolated 08A Desktop run on the same build measured Score `99`, LCP `748ms`, TBT `43ms`, and Phase 04 5-run Desktop median measured Score `69`, LCP `3206ms`, TBT `215ms`.*

## 2. Mobile Medians (Phase 02 Baseline → Phase 08 Final)
| Route | P02 Score → P08 | P02 LCP → P08 (ms) | P02 CLS → P08 | P02 TBT → P08 (ms) | P02 Img → P08 (kB) |
|---|---:|---:|---:|---:|---:|
| `/` *(5 runs)* | 66 → 68* | 5391 → **3364** (`-37.6%`) | 0 → **0** | 263 → 1038* | 871.6 → **324.9** (`-62.7%`) |
| `/about` *(3 runs)* | 86 → **91** | 3819 → **3328** (`-12.9%`) | 0 → **0** | 140 → **98** | 941.3 → **288.0** (`-69.4%`) |
| `/products` *(3 runs)* | 92 → 90 | 3143 → **3122** | 0 → **0** | 100 → 226 | 412.4 → 412.4 |
| `/services` *(3 runs)* | 86 → **90** | 3889 → **3450** | 0 → **0** | 120 → **112** | 278.2 → 278.2 |
| `/contact` *(3 runs)* | 90 → **92** | 3293 → **3150** | 0 → 0.0778 | 102 → **99** | 61.8 → 61.8 |

## 3. Secondary Desktop Routes (1 Run) & Warm-Cache `/`
- `/careers`: Score **81** (P02: `40`), LCP `2641ms`, CLS `0.0140`, TBT `107ms`, Img `151.2 kB`
- `/blogs`: Score **83** (P02: `55`), LCP `2414ms`, CLS `0.0298`, TBT `69ms`, Img `373.1 kB`
- `/services/hr-payroll-solutions`: Score **72** (P02: `34`), LCP `2781ms`, CLS `0.0711`, TBT `236ms`, Img `385.0 kB`
- `/admin-login`: Score **85** (P02: `72`), LCP `2323ms`, CLS `0`, TBT `20ms`, Img `36.5 kB`
- **Warm-Cache `/`:** Desktop Score **`70`**, LCP **`2230ms`**, CLS `0.0044`, TBT `387ms`, Img `452.9 kB`; Mobile Score **`93`**, LCP **`1102ms`**, CLS **`0`**, TBT `327ms`, Img `0.9 kB`.
