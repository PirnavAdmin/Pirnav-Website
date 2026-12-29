# 15 — Image Optimization Report (`B-02`)

## Summary
- **Tool Used:** Built-in `.NET System.Drawing` JPEG Encoder (`Quality = 78`, exact original pixel dimensions preserved, zero new dependencies).
- **Originals Preserved:** Backed up to `scratch/phase02-checkpoint/assets-bak/` before optimization.
- **Files Optimized:** **37** referenced heavy JPEG assets (`>250 kB`) across `careers-hero-team.jpg`, `about-team.jpg`, `innovation.jpg`, and 34 `/services/*` subpage assets (`cloud-solutions/`, `digital-marketing/`, `ecommerce-solutions/`, `maintenance-support/`, `mobile-development/`, `oracle-solutions/`, `project-management/`, `sap-solutions/`, `software-development/`, `ui-ux-design/`, `web-development/`).
- **Total Size Before:** **`25,128.1 kB`** (`24.54 MB`)
- **Total Size After:** **`4,340.1 kB`** (`4.24 MB`)
- **Total Saved:** **`20,788.0 kB`** (`20.30 MB` — **82.7% reduction**)

## Key Highlights
| Asset | Original (kB) | Optimized (kB) | Saved |
|---|---:|---:|---:|
| `ui-ux-design/benefits-uiux.jpg` | 831.9 | 169.0 | -79.7% |
| `cloud-solutions/overview-cloud.jpg` | 810.2 | 165.7 | -79.5% |
| `digital-marketing/approach-marketing.jpg` | 801.7 | 158.0 | -80.3% |
| `careers-hero-team.jpg` | 689.4 | 114.4 | -83.4% |
| `software-development/hero-workspace.jpg` | 644.8 | 93.5 | -85.5% |
| `software-development/related-qa.jpg` | 598.7 | 105.3 | -82.4% |
| `mobile-development/benefits-mobile.jpg` | 594.1 | 65.5 | -89.0% |
| `ecommerce-solutions/hero-ecommerce.jpg` | 584.6 | 100.0 | -82.9% |
| `mobile-development/hero-mobile.jpg` | 584.9 | 101.7 | -82.6% |

*(Unused assets `security1.png` 1718 kB and `about-banner.png` 525.9 kB remain unbundled by Vite tree-shaking and were left untouched.)*


## Phase 04 Below-the-Fold Image Deferral (`/`)
- Changed `InteractiveProductSpotlight.jsx` (`img.cd-ps-browser-img`, `peoplehrsync-live.jpg` `202.3 kB`) and `ClientsSection.jsx` (42 marquee client logo `<img>` elements) from `loading="eager"` to `loading="lazy"`.
- Added explicit `width={1048} height={650} decoding="sync"` to `img.h1-hero-enterprise-img` in `Dashboard.jsx`.
- Result on `/`: Mobile image transfer dropped from `871.6 kB` to `457.7 kB` (`-47.5%`); Desktop image transfer dropped from `1188.0 kB` to `1013.8 kB`.
