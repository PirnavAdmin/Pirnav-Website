---
name: Pirnav Enterprise Platform
description: Deep navy and coastal teal enterprise design system powering Pirnav's public showcase website and Admin Operations Portal.
colors:
  primary-teal: "#0b7286"
  primary-teal-bright: "#0d9488"
  primary-teal-deep: "#074c59"
  accent-cyan: "#00b8b0"
  accent-sky: "#69c7d3"
  secondary-amber: "#ffb020"
  navy-ink: "#0f2544"
  navy-sidebar: "#061426"
  hero-navy: "#062b3d"
  surface-white: "#ffffff"
  surface-canvas: "#f4f8fa"
  surface-admin: "#f6f8fb"
  surface-soft: "#eef8fa"
  text-body: "#334155"
  text-muted: "#64748b"
  border-subtle: "#dde8f0"
  border-input: "#d4e1ec"
  status-success: "#15803d"
  status-warning: "#b45309"
  status-danger: "#dc2626"
typography:
  display:
    fontFamily: "\"Segoe UI\", Arial, sans-serif"
    fontSize: "clamp(2.3rem, 4.2vw, 3.6rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "\"Segoe UI\", Arial, sans-serif"
    fontSize: "clamp(21px, 1.9vw, 26px)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "\"Segoe UI\", Arial, sans-serif"
    fontSize: "15.5px"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "0em"
  body:
    fontFamily: "\"Segoe UI\", Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "\"Segoe UI\", Arial, sans-serif"
    fontSize: "11.5px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.02em"
rounded:
  xs: "8px"
  sm: "10px"
  md: "14px"
  lg: "18px"
  xl: "24px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "36px"
components:
  button-primary:
    backgroundColor: "{colors.primary-teal}"
    textColor: "{colors.surface-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.primary-teal-bright}"
  button-outline:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.navy-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "36px"
  card-surface:
    backgroundColor: "{colors.surface-white}"
    rounded: "{rounded.lg}"
    padding: "18px 20px"
  input-field:
    backgroundColor: "{colors.surface-white}"
    textColor: "{colors.navy-ink}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "36px"
---

# Design System: Pirnav Enterprise Platform

## Overview

**Creative North Star: "Precision Coastal Enterprise"**

Pirnav Software Solutions Pvt. Ltd. bridges two distinct digital surfaces—a high-trust public showcase (`Persuade` mode) and a high-density recruitment and operations workspace (`Operate` mode)—under a unified coastal-teal and deep-navy visual language. Public pages pair expansive hero bands, subtle radial atmospheric washes, and interactive product carousels with clear conversion actions. The Admin Portal pairs a fixed deep-navy sidebar and white topbar with crisp white floating cards, pastel KPI summary tiles, split-view master-detail tables, and sticky inspection panels engineered for single-screen scanning.

**Key Characteristics:**
- **Dual-Surface Harmony:** Expressive gradients and generous vertical rhythm on public pages; compact, single-screen master-detail layouts with subtle shadows inside `/admin/*`.
- **Teal-Led Action Hierarchy:** A disciplined teal gradient anchors every primary CTA, active navigation pill, and selected card border while muted slate neutrals carry data density.
- **Tonal Pastel Status System:** Semantic KPI cards and pill badges use low-saturation pastel tints (`#f3fbfd`, `#f3fcf6`, `#fffcf3`, `#fff6f7`) rather than heavy saturated fills.
- **Native Windows Clarity:** `"Segoe UI"` system typography across admin workspaces paired with `"Inter"` fallback on newer product/service showcases.

## Colors

The palette pairs deep maritime navy anchors with luminous coastal teal accents, reserving warm amber (`#ffb020`) and semantic pastels strictly for highlights, KPI summaries, and status feedback.

### Primary
- **Primary Teal** (`#0b7286`): Core brand accent used for primary CTAs, active filter tabs, interactive icons, and gradient starts (`#0b7286` → `#0d9488`).
- **Bright Coastal Teal** (`#0d9488`): Gradient endpoint for primary buttons, active calendar cells, and interactive hover highlights.
- **Deep Teal** (`#074c59`): Dark teal anchor used in hero gradients, button depth, and high-contrast text accents.
- **Accent Cyan** (`#00b8b0`): Luminous highlight reserved for hero keyword emphasis (`Solutions` accent), progress bars, and radial hero glows.
- **Sky Teal** (`#69c7d3`): Secondary light accent for dark-background highlights, gradient stops, and subtle borders.

### Secondary
- **Warm Amber** (`#ffb020`): Secondary accent used selectively for hero underlines, warning/rescheduled states, and highlighted calls-to-action.
- **Semantic Status Accents**: Emerald (`#15803d`) for `Completed`/`Active`/`Converted`, Amber (`#b45309`) for `Rescheduled`/`Hold`/`Inactive`, Cobalt (`#2563eb`) for `Contacted`/`Reviewed`, and Crimson (`#dc2626`) for `Cancelled`/`Reject`/`Delete`.

### Neutral
- **Navy Ink** (`#0f2544`): Primary heading color, table strong text, and active input text.
- **Sidebar Midnight Navy** (`#061426`): Fixed admin sidebar gradient base (`#061426` → `#0b1e33` → `#08182a`) with subtle radial teal glow.
- **Hero Deep Navy** (`#062b3d`): Public showcase hero gradient base (`#041d2b` → `#062b3d` → `#085c67`).
- **Surface White** (`#ffffff`): Elevated cards, tables, modals, top navigation bar, and input backgrounds.
- **Public Canvas** (`#f4f8fa`) & **Admin Canvas** (`#f6f8fb`): Cool off-white page backgrounds providing contrast behind crisp white cards.
- **Soft Teal Tint** (`#eef8fa`): Active row hover states, subtle icon badges, and secondary surface highlights.
- **Body Slate** (`#334155`) & **Muted Slate** (`#64748b`): Primary copy, table metadata, subtitles, and placeholder text.
- **Subtle Borders** (`#dde8f0` / `#d4e1ec`): Hairline card, table divider, and form input borders.

### Named Rules
**The Pastel KPI Rule.** Summary KPI cards and status pills always use soft pastel backgrounds (`5–10%` tint) paired with saturated icon/text foregrounds—never solid neon blocks.
**The Focused Teal Rule.** Reserve the `#0b7286 → #0d9488` gradient strictly for primary actions, active sidebar navigation, and active filter tabs so interactive focal points remain unmistakable.

## Typography

**Display Font:** `"Segoe UI"`, Arial, sans-serif (`"Inter"`, `"Segoe UI"`, system-ui on `/products` and `/services`)
**Body Font:** `"Segoe UI"`, Arial, sans-serif
**Character:** Crisp, high-legibility geometric humanist sans-serif tuned for tabular metrics (`font-variant-numeric: tabular-nums`), multi-column tables, and enterprise marketing copy.

### Hierarchy
- **Display** (`800`, `clamp(2.3rem, 4.2vw, 3.6rem)`, `1.1`): Public hero headlines with tight `-0.02em` tracking.
- **Headline** (`800`, `clamp(21px, 1.9vw, 26px)`, `1.15`): Admin module headers (`Demo Leads`, `Interviews`, `Contact Messages`, `Admin Users`) and section headings.
- **Title** (`800`, `14.5px–16px`, `1.3`): Card titles, modal headers, and candidate/lead names.
- **Body** (`500`–`600`, `12.5px–14px`, `1.45–1.55`): Table cells, form fields, notes, and descriptive paragraphs.
- **Label** (`700`, `11px–12.5px`, `1.2`, `+0.02em–0.04em` on uppercase headers): Status pills, KPI labels, table column headers, and button captions.

### Named Rules
**The Button Font Inheritance Rule.** Scoped admin pages must declare `font-family: "Segoe UI", Arial, sans-serif` on their root container and `font-family: inherit` on `button` descendants because native buttons otherwise fall back to `Arial` on Windows.

## Layout

- **Public Website:** Centered container (`max-width: 1240px–1360px`, horizontal gutter `clamp(1rem, 2.5vw, 1.5rem)`) with fixed top navbar offset (`64px–88px`) and generous vertical section rhythm (`clamp(2.5rem, 5vw, 4rem)`). The `/products` showcase uses a `70% / 30%` split directory grid (4 cards per row on wide desktop) paired with a sticky product preview panel.
- **Admin Portal Shell:** Fixed `188px` left sidebar (`68px` collapsed) and fixed `78px` topbar (`Admin.css`), with `.admin-main` offset `padding: calc(78px + 16px) 36px 32px`.
- **Admin Module Grids:**
  - **Split Master-Detail Workspaces:** 3-column grid on Interviews (`24.5% / 1.44fr / 33%`), 2-column split on Demo Leads (`1fr / 330px`) and Contact Messages (`1fr / 365px`), and `380px / 1fr` 2-column form+table layout on Admin Users.
  - **Viewport-Adaptive Single-Screen Fit:** Desktop admin views use `clamp(..., vh, ...)` heights and internal scrollable containers (`overflow-y: scroll`) to prevent awkward outer page scrolling on `1366×690` laptop viewports.
- **Responsive Breakpoints:**
  - `1240px` / `1180px`: Multi-column workspaces collapse sticky side panels below the main table/list.
  - `900px`: Admin sidebar transitions into a slide-out drawer with backdrop; public navbar switches to mobile menu (`900px` / `760px`).
  - `760px` / `640px` / `560px`: KPI rows wrap from 4 columns to 2×2 grids; split form rows stack to `1fr`; mobile preview drawers replace side panels.
- **Motion & Reduced Motion:** Subtle `140ms–260ms ease` transitions on hover lifts (`translateY(-1px)` to `-2px`), border focus glows, and toast/modal entrances (`prodHeroFadeUp`, `prodCardReveal`, `appToastSlideIn`), respecting `@media (prefers-reduced-motion: reduce)`.

## Elevation & Depth

Pirnav uses a **hybrid hairline-and-ambient-shadow** depth model: surfaces sit cleanly on cool off-white canvases separated by `1px` crisp borders (`#dde8f0`) and soft, diffused navy-tinted shadows rather than harsh black drop shadows.

### Shadow Vocabulary
- **KPI Subtle Rest** (`0 6px 18px rgba(15, 37, 68, 0.04)`): Resting elevation for pastel summary cards.
- **Card Surface** (`0 10px 26px rgba(15, 37, 68, 0.05)`): Standard admin workspace cards, tables, and sticky detail panels.
- **Hover Lift / Floating Popover** (`0 18px 36px rgba(15, 37, 68, 0.14)`): Interactive hover states, custom time/candidate dropdown menus, and filter popovers.
- **Modal Overlay** (`0 24px 56px rgba(15, 23, 42, 0.22)`): Centered dialogs over `rgba(15, 23, 42, 0.48)` blurred backdrops (`backdrop-filter: blur(4px)`).
- **Primary CTA Glow** (`0 6px 14px rgba(11, 114, 134, 0.22)`): Subtle teal lift beneath primary gradient pill buttons.

### Named Rules
**The Clean Container Overflow Rule.** Data table scroll wrappers use `overflow-x: auto` on narrow screens and `overflow: visible` at desktop widths (`>= 1181px`) so floating `•••` row action menus never clip inside table edges.

## Shapes

- **Cards & Panels:** Generously rounded containers (`16px`–`18px` in Admin, `16px`–`22px` on `/products` cards) paired with `1px solid #dde8f0` hairline borders.
- **Controls & Inputs:** Consistently rounded `9px`–`10px` form inputs, search fields, filter buttons, and secondary outline buttons.
- **Pills & Badges:** Full pill geometry (`999px`) for primary action CTAs (`+ Schedule Interview`, `+ Add Demo Lead`, `+ Add Admin User`), status tags, and filter tabs.
- **Avatars & Icon Badges:** Circular `50%` initials avatars (`32px–48px`) for candidates, senders, and admins; squircle `11px–14px` teal gradient badges (`38px–46px`) for module header icons.

## Components

### Buttons
- **Shape:** Full pill (`999px`) for top-level creation CTAs; softly rounded (`9px`–`10px`) for secondary/form/modal buttons.
- **Primary:** Teal gradient (`linear-gradient(135deg, #0b7286 0%, #0d9488 100%)`), white `700`-weight text, `34px–38px` height, `0 15px–22px` horizontal padding, subtle teal shadow.
- **Hover / Focus:** `translateY(-1px)` or `brightness(1.05)` on hover; `3px` translucent teal focus ring (`rgba(11, 124, 143, 0.14)`).
- **Secondary / Outline / Danger:** Crisp white `#ffffff` fill with `1px solid #cfe0ec` border (`#0f2544` text, `#eef8fa` + teal border on hover); Danger variants use `#fff8f8` background, `#fecaca` border, and `#dc2626` text.

### Chips & Status Pills
- **Style:** `999px` pill radius, `4px 10px` padding, `11.5px` `700`-weight label; Admin Users pairs this with a `6px` status dot indicator.
- **State:** Soft tonal variants for `New`/`Scheduled`/`Unread` (`#e1f4f8` / `#0b7286`), `Completed`/`Active`/`Converted`/`Read` (`#dcfce7` / `#15803d`), `Rescheduled`/`Hold`/`Inactive` (`#fef3c7` / `#b45309`), `Replied` (`#ede9fe` / `#6d28d9`), and `Cancelled`/`Reject` (`#fee2e2` / `#dc2626`).

### Cards / Containers
- **Corner Style:** `16px–18px` rounded white cards (`#ffffff`) with `1px solid #dde8f0`.
- **KPI Summary Cards:** `13px–16px` radius, pastel linear gradients, left icon squircle, tabular numeral, and optional low-opacity (`0.09`) right-edge watermark icon.
- **Internal Padding:** `14px 16px` to `18px 20px` depending on workspace density.

### Tables
- **Header:** `#f8fbfd` subtle cool header background, `1px solid #e7eff5` bottom border, `12px` `700`-weight `#475569` labels.
- **Rows:** `11px–12px 14px` cell padding, `#eef4f8` dividers, `#f7fbfd` hover state, `#eff9fb` selected row highlight, and right-aligned `•••` action trigger opening a `12px`-radius floating menu.

### Inputs / Fields
- **Style:** `34px–36px` height, `9px–10px` radius, `1px solid #d4e1ec` stroke, `#ffffff` fill, `12.5px–13px` `#0f2544` text.
- **Focus:** Border shifts to `#0b7c8f` with `0 0 0 3px rgba(11, 124, 143, 0.12)` outer ring.
- **Custom Pickers:** Interactive popovers replace plain native controls where precision matters (`InterviewTimePicker` quick slots + custom AM/PM bar, searchable `CandidateSwitcherDropdown`, and `StageSelector` with `Others` custom text entry).

### Navigation
- **Public Navbar:** Fixed translucent header (`#ffffff` / `rgba`), `PIRNAV` brand mark, inline dropdown menus, and teal pill CTA.
- **Admin Sidebar & Topbar:** Fixed `188px` midnight-navy sidebar (`#061426` gradient) with `40px`-high nav pills (`linear-gradient(135deg, #0793a8, #0aa7b8)` active pill with cyan glow) paired with a fixed `78px` white topbar showing brand mark and admin profile menu.

### Signature Components
- **Split Master-Detail Workspace:** Left filterable/searchable table or list paired with a sticky right inspection card (`Lead Details`, `Message Details`, `Interview Details`) so operators inspect and act without losing list context.
- **Pastel KPI Filter Strip:** Clickable 4-card summary strip at the top of every operations page that both reports real counts and toggles list filtering.

## Do's and Don'ts

### Do:
- **Do** use scoped CSS files (`ModuleName.css`) with `.admin-<mod>-*` prefixes and explicit `font-family: "Segoe UI", Arial, sans-serif` + `button { font-family: inherit }` so admin pages match across every control.
- **Do** keep master-detail panels sticky (`top: 94px`) and viewport-balanced so desktop and laptop screens stay uncluttered.
- **Do** validate forms cleanly, close blocking modals on API errors when appropriate, and surface readable error messages in the top page alert banner.

### Don't:
- **Don't** modify `Admin.css` or global `theme.css` tokens for a single module's layout adjustment—keep adjustments scoped.
- **Don't** leave native `<select>` or `<input type="time">` popovers where custom searchable or auto-closing Pirnav pickers are established.
- **Don't** display fabricated metrics, placeholder counts, or heavy saturated status badges instead of the established pastel KPI and pill system.
