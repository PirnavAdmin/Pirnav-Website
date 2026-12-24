import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Page-scoped Lenis smooth scrolling for /services, synchronized with
 * GSAP's ticker, ScrollTrigger, modal/nav scroll locks, and the orange
 * scroll-progress indicator below the shared navbar.
 */
export function useServicesLenis(
  progressRef,
  progressWrapRef,
  isModalOpen,
  layoutKey
) {
  const lenisInstanceRef = useRef(null);
  const updateProgressFnRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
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

    updateProgressFnRef.current = updateProgress;
    updateProgress();
    window.addEventListener("resize", updateProgress, { passive: true });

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
        updateProgressFnRef.current = null;
        window.removeEventListener("resize", updateProgress);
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
        autoRaf: false,
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenisInstanceRef.current = lenis;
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

      syncScrollLock();
      bodyObserver = new MutationObserver(syncScrollLock);
      bodyObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ["class"],
      });
    } catch {
      // Native scrolling fallback if Lenis fails
      window.addEventListener("scroll", updateProgress, { passive: true });
    }

    return () => {
      lenisInstanceRef.current = null;
      updateProgressFnRef.current = null;
      if (refreshTimer) window.clearTimeout(refreshTimer);
      window.cancelAnimationFrame(rafRefreshId);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("scroll", updateProgress);
      bodyObserver?.disconnect();
      if (tick) {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
      }
      if (lenis) {
        lenis.off("scroll", handleLenisScroll);
        lenis.destroy();
      }
    };
  }, [progressRef, progressWrapRef, prefersReducedMotion]);

  // Synchronize Lenis lock immediately when modal opens or closes
  useEffect(() => {
    const lenis = lenisInstanceRef.current;
    if (!lenis) return;
    const locked = Boolean(
      isModalOpen || document.body.classList.contains("nav-menu-open")
    );
    if (locked) lenis.stop();
    else lenis.start();
  }, [isModalOpen]);

  // Recalculate progress & ScrollTrigger bounds after category/expand changes
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        ScrollTrigger.refresh();
        updateProgressFnRef.current?.();
      } catch {
        // Fail-safe
      }
    }, 220);
    return () => window.clearTimeout(timer);
  }, [layoutKey]);
}
