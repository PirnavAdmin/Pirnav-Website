# Controlled Final Performance Results — Phase 08H

**Environment:** `vite preview --port 4173` (`vite v7.3.8`), Lighthouse `13.9.1`, Playwright Chromium, zero parallel tasks, `3s` cooldowns.  
**Presets:** Desktop (`1350×940, 1x CPU, 10240 kbps`), Mobile (`412×823, 4x CPU, 1638.4 kbps`). *(Lab metrics only.)*

## 1. Individual Controlled Homepage (`/`) Runs
- **Desktop (5 runs):**
  - Run 1: Score `100`, LCP `719ms`, TBT `12ms`, FCP `270ms`, CLS `0.0270`, FreeMem `988 MB`
  - Run 2: Score `99`, LCP `834ms`, TBT `18ms`, FCP `264ms`, CLS `0.0270`, FreeMem `1055 MB`
  - Run 3: Score `100`, LCP `719ms`, TBT `8ms`, FCP `269ms`, CLS `0.0270`, FreeMem `1116 MB`
  - Run 4: Score `99`, LCP `874ms`, TBT `16ms`, FCP `423ms`, CLS `0.0270`, FreeMem `1116 MB`
  - Run 5: Score `100`, LCP `708ms`, TBT `15ms`, FCP `263ms`, CLS `0.0270`, FreeMem `1054 MB`
  - **Medians:** Score **`100`** `[99–100]`, LCP **`719ms`** `[708–874ms]`, TBT **`15ms`** `[8–18ms]`, CLS **`0.0270`**, Img **`489.3 KB`**.
- **Mobile (5 runs):**
  - Run 1: Score `90`, LCP `3094ms`, TBT `232ms`, FCP `921ms`, CLS `0`, FreeMem `1059 MB`
  - Run 2: Score `89`, LCP `3328ms`, TBT `184ms`, FCP `1477ms`, CLS `0`, FreeMem `1035 MB`
  - Run 3: Score `92`, LCP `3002ms`, TBT `167ms`, FCP `918ms`, CLS `0`, FreeMem `1069 MB`
  - Run 4: Score `92`, LCP `2999ms`, TBT `185ms`, FCP `919ms`, CLS `0`, FreeMem `1103 MB`
  - Run 5: Score `93`, LCP `3001ms`, TBT `160ms`, FCP `920ms`, CLS `0`, FreeMem `1093 MB`
  - **Medians:** Score **`92`** `[89–93]`, LCP **`3002ms`** `[2999–3328ms]`, TBT **`184ms`** `[160–232ms]`, CLS **`0`**, Img **`278.9 KB`**.
- **Warm-Cache `/`:** Desktop Score **`100`**, LCP **`331ms`**, TBT `78ms`; Mobile Score **`93`**, LCP **`1108ms`**, CLS **`0`**.

## 2. All Priority Route Medians (Phase 08H)
| Route | Desktop Med (Score / LCP / TBT / CLS) | Mobile Med (Score / LCP / TBT / CLS) |
|---|---|---|
| `/` *(5 runs)* | **100** / **719ms** / **15ms** / 0.0270 | **92** / **3002ms** / **184ms** / 0 |
| `/about` *(3 runs)* | **100** / **805ms** / **0ms** / 0.0003 | **92** / **3301ms** / **97ms** / 0 |
| `/products` *(3 runs)* | **100** / **677ms** / **0ms** / 0.0186 | **91** / **3076ms** / **148ms** / 0 |
| `/services` *(3 runs)* | **100** / **719ms** / **0ms** / 0.0171 | **91** / **3444ms** / **101ms** / 0 |
| `/contact` *(3 runs)* | **100** / **675ms** / **0ms** / 0.0094 | **92** / **3153ms** / **95ms** / 0.0778 |
| `/careers` *(1 run D)* | **100** / **596ms** / **0ms** / 0.0135 | — |
| `/blogs` *(1 run D)* | **100** / **536ms** / **0ms** / 0.0261 | — |
| `/services/hr-payroll-solutions` *(1 run D)* | **99** / **627ms** / **0ms** / 0.0681 | — |
| `/admin-login` *(1 run D)* | **100** / **522ms** / **0ms** / 0 | — |

*(Note: Phase 02–04 Desktop runs used 4x CPU throttling by omission of `desktopDense4G` and are not directly comparable to Phase 08H 1x CPU Desktop medians; Mobile runs used identical 4x CPU / 1638.4 kbps throttling across all phases.)*
