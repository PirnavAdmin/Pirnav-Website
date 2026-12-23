import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes a single Home-only Lenis smooth scroll instance synchronized
 * with GSAP ScrollTrigger, while respecting prefers-reduced-motion,
 * preserving native mobile touch scrolling, and pausing when modals or
 * navigation drawers lock body scroll.
 */
export function useHomeLenis() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let refreshTimer = null;
    let rafRefreshId = null;

    const scheduleRefresh = () => {
      if (refreshTimer) window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        try {
          ScrollTrigger.refresh();
        } catch {
          // Keep page interactive if ScrollTrigger refresh fails
        }
      }, 120);
    };

    try {
      ScrollTrigger.config({ ignoreMobileResize: true });
    } catch {
      // Ignore config errors in unsupported environments
    }

    window.addEventListener("load", scheduleRefresh);
    document.fonts?.ready?.then(scheduleRefresh).catch(() => {});
    rafRefreshId = window.requestAnimationFrame(scheduleRefresh);

    if (prefersReducedMotion) {
      return () => {
        window.removeEventListener("load", scheduleRefresh);
        if (refreshTimer) window.clearTimeout(refreshTimer);
        if (rafRefreshId) window.cancelAnimationFrame(rafRefreshId);
      };
    }

    let lenis = null;
    let bodyObserver = null;
    let htmlObserver = null;
    let tick = null;

    const handleLenisScroll = () => {
      ScrollTrigger.update();
    };

    try {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on("scroll", handleLenisScroll);

      tick = (time) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const syncScrollLock = () => {
        if (!lenis) return;
        const hasOpenModal = Boolean(
          document.querySelector('[aria-modal="true"]') ||
            document.body.classList.contains("nav-menu-open") ||
            document.body.classList.contains("nav-drawer-open")
        );
        const isBodyLocked =
          document.body.style.overflow === "hidden" ||
          document.documentElement.style.overflow === "hidden";

        if (hasOpenModal || isBodyLocked) {
          lenis.stop();
        } else {
          lenis.start();
        }
      };

      // Observe only top-level body/html lock states and direct body portal mounts (no subtree)
      bodyObserver = new MutationObserver(syncScrollLock);
      bodyObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ["style", "class"],
        childList: true,
        subtree: false,
      });

      htmlObserver = new MutationObserver(syncScrollLock);
      htmlObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["style", "class"],
      });

      syncScrollLock();
    } catch {
      // Fail-safe: native scrolling continues if Lenis fails to initialize
    }

    return () => {
      window.removeEventListener("load", scheduleRefresh);
      if (refreshTimer) window.clearTimeout(refreshTimer);
      if (rafRefreshId) window.cancelAnimationFrame(rafRefreshId);
      bodyObserver?.disconnect();
      htmlObserver?.disconnect();
      if (lenis) {
        lenis.off("scroll", handleLenisScroll);
        lenis.destroy();
      }
      if (tick) {
        gsap.ticker.remove(tick);
      }
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, []);
}
