import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Page-scoped Lenis smooth scrolling for /products, synchronized with
 * GSAP ScrollTrigger and a dedicated scroll-progress bar ref.
 */
export function useProductsLenis(progressRef, progressWrapRef) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    const syncNavbarTop = () => {
      if (!progressWrapRef?.current) return;
      const navbar = document.querySelector("header.navbar");
      const bottom = navbar ? navbar.getBoundingClientRect().bottom : 0;
      progressWrapRef.current.style.top = `${Math.max(0, Math.round(bottom))}px`;
    };

    const updateProgress = () => {
      syncNavbarTop();
      if (!progressRef?.current) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    updateProgress();
    window.addEventListener("resize", syncNavbarTop, { passive: true });

    let refreshTimer = null;
    const scheduleRefresh = () => {
      if (refreshTimer) window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        try {
          ScrollTrigger.refresh();
          updateProgress();
        } catch {
          // Fail-safe
        }
      }, 120);
    };

    try {
      ScrollTrigger.config({ ignoreMobileResize: true });
    } catch {
      // Ignore
    }

    const rafRefreshId = window.requestAnimationFrame(scheduleRefresh);

    if (prefersReducedMotion) {
      window.addEventListener("scroll", updateProgress, { passive: true });
      return () => {
        window.removeEventListener("resize", syncNavbarTop);
        window.removeEventListener("scroll", updateProgress);
        if (refreshTimer) window.clearTimeout(refreshTimer);
        window.cancelAnimationFrame(rafRefreshId);
      };
    }

    let lenis = null;
    let tick = null;
    let bodyObserver = null;

    const handleLenisScroll = () => {
      ScrollTrigger.update();
      updateProgress();
    };

    try {
      lenis = new Lenis({
        duration: 1.0,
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
        const locked = Boolean(
          document.querySelector('[aria-modal="true"]') ||
            document.body.classList.contains("nav-menu-open")
        );
        if (locked) lenis.stop();
        else lenis.start();
      };

      bodyObserver = new MutationObserver(syncScrollLock);
      bodyObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ["class"],
      });
    } catch {
      // Fallback to native scrolling if Lenis fails
      window.addEventListener("scroll", updateProgress, { passive: true });
    }

    return () => {
      if (refreshTimer) window.clearTimeout(refreshTimer);
      window.cancelAnimationFrame(rafRefreshId);
      window.removeEventListener("resize", syncNavbarTop);
      window.removeEventListener("scroll", updateProgress);
      bodyObserver?.disconnect();
      if (tick) gsap.ticker.remove(tick);
      if (lenis) {
        lenis.off("scroll", handleLenisScroll);
        lenis.destroy();
      }
    };
  }, [progressRef, progressWrapRef]);
}
