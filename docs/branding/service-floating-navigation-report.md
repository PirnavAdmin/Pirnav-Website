# PIRNAV Website — Floating Service Navigation Dock Report

## 1. Summary
Replaced the secondary sticky section navigation bar across all 19 service detail pages with a centralized, capsule-shaped floating bottom navigation dock (`ServiceFloatingNav`).

## 2. Modified & Created Files
- **Created**:
  - `Frontend/src/Components/Services/shared/ServiceFloatingNav.jsx`
  - `Frontend/src/Components/Services/shared/ServiceFloatingNav.css`
  - `Frontend/tests/smoke/service-floating-nav.spec.js`
- **Modified**:
  - `Frontend/src/Components/Services/shared/ServiceDetailLayout.jsx` (11 shared service detail pages)
  - `Frontend/src/Components/Services/ServicePageTemplate.jsx` (`Testing & Automation`)
  - `Frontend/src/Components/Services/Applicationdevelopment.jsx`
  - `Frontend/src/Components/Services/DigitalMarketing.jsx`
  - `Frontend/src/Components/Services/EcommerceSolutions.jsx`
  - `Frontend/src/Components/Services/HrPayrollSolutions.jsx`
  - `Frontend/src/Components/Services/ProjectManagementServices.jsx`
  - `Frontend/src/Components/Services/TrainingDevelopment.jsx`
  - `Frontend/src/Components/Services/UiUxDesign.jsx`

## 3. Architecture & Behaviour
- **Visual Design**: Dark navy-to-teal capsule (`#062131` → `#083747` → `#0a4d5c`), `border-radius: 999px`, cyan border (`rgba(56, 217, 216, 0.36)`), teal active pill (`#0b7286` → `#0fa3b1`), `Explore This Page` prefix + divider, section items with Lucide icons, and collapse/expand chevron button.
- **Scroll-Spy & Lenis Compatibility**: Reuses each page's existing scroll-spy and `window.scrollTo({ behavior: "smooth" })` offset (adjusted for the main navbar height without the removed secondary sticky bar). No extra Lenis instances were added.
- **Footer & Chatbot Awareness**: Uses `IntersectionObserver` on `footer, .footer` and `MutationObserver` on `.global-chat-widget` (`global-chat-widget-open`) to hide the dock when the footer enters the viewport or the chatbot is expanded.
- **Responsive**:
  - Desktop (`>= 1024px`): Expanded horizontal capsule by default, collapsible to compact capsule.
  - Tablet (`768px–1023px`): Compact horizontal capsule (prefix hidden to fit cleanly).
  - Mobile (`< 768px`): Collapsed capsule by default, opens upward compact menu, closes on selection or `Escape`, respects `env(safe-area-inset-bottom)` and leaves clearance for the bottom-right chatbot.

## 4. Verification & Limitations
- **ESLint**: Verified on all modified files (`npm run lint`).
- **Vite Build / Playwright / Lighthouse / Screenshots**: Production build (`npm run build`) and Playwright preview server are blocked by a pre-existing missing package in `Frontend/vite.config.js` (`rollup-plugin-visualizer`), and Chrome DevTools remote debugging was unavailable for live screenshot capture.
