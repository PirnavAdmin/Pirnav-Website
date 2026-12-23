import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Globe } from "lucide-react";
import { productCatalog } from "../Products/productData";
import peoplehrsyncImg from "../../assets/products-live/peoplehrsync-live.jpg";
import pulseleefImg from "../../assets/products-live/pulseleef-live.jpg";
import pupilscholarImg from "../../assets/products-live/pupilscholar-live.jpg";

gsap.registerPlugin(ScrollTrigger);

const MotionDiv = motion.div;
const MotionSpan = motion.span;
const MotionLi = motion.li;
const FEATURED_PRODUCTS = productCatalog.slice(0, 3);
const PRODUCT_AUTOPLAY_MS = 4000;

const PRODUCT_SCREENSHOTS = {
  peoplehrsync: {
    src: peoplehrsyncImg,
    alt: "PeopleHRSync live HRMS SaaS platform interface",
  },
  pulseleef: {
    src: pulseleefImg,
    alt: "PulseLeef live Healthcare and Clinical Suite interface",
  },
  "pupil-scholar": {
    src: pupilscholarImg,
    alt: "Pupil Scholar live Education and Campus ERP interface",
  },
};

export default function InteractiveProductSpotlight({ prefersReducedMotion = false }) {
  const sectionRef = useRef(null);
  const visualRafRef = useRef(null);
  const tabRefs = useRef([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [timerEpoch, setTimerEpoch] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isKeyboardPaused, setIsKeyboardPaused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(
    typeof document === "undefined" ? true : document.visibilityState === "visible"
  );

  const activeProduct = FEATURED_PRODUCTS[activeIndex] || FEATURED_PRODUCTS[0];
  const isAutoplayActive =
    !isKeyboardPaused &&
    isInView &&
    isTabVisible &&
    !prefersReducedMotion;

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    if (!isAutoplayActive) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FEATURED_PRODUCTS.length);
    }, PRODUCT_AUTOPLAY_MS);

    return () => window.clearInterval(intervalId);
  }, [isAutoplayActive, timerEpoch]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const maskHeading = el.querySelector(".cd-ps-mask-inner");
      const introItems = el.querySelectorAll(".cd-ps-intro-reveal");
      const tabs = el.querySelectorAll(".cd-ps-tab");
      const mockupStage = el.querySelector(".cd-ps-mockup-frame");
      const floatLayers = el.querySelectorAll(".cd-ps-float-layer");
      const footerCta = el.querySelector(".cd-ps-footer-reveal");

      if (maskHeading) {
        gsap.fromTo(
          maskHeading,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
              once: true,
            },
          }
        );
      }

      if (introItems.length) {
        gsap.fromTo(
          introItems,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      if (tabs.length) {
        gsap.fromTo(
          tabs,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el.querySelector(".cd-ps-tablist"),
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      if (mockupStage) {
        gsap.fromTo(
          mockupStage,
          { opacity: 0, scale: 0.94, rotateX: 8, y: 24 },
          {
            opacity: 1,
            scale: 1,
            rotateX: 0,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el.querySelector(".cd-ps-stage"),
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      floatLayers.forEach((layer, idx) => {
        gsap.fromTo(
          layer,
          { y: idx % 2 === 0 ? 12 : -10 },
          {
            y: idx % 2 === 0 ? -12 : 10,
            ease: "none",
            scrollTrigger: {
              trigger: el.querySelector(".cd-ps-stage"),
              start: "top bottom",
              end: "bottom top",
              scrub: 0.85,
            },
          }
        );
      });

      if (footerCta) {
        gsap.fromTo(
          footerCta,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: footerCta,
              start: "top 92%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleVisualPointerMove = useCallback(
    (event) => {
      if (prefersReducedMotion) return;
      if (window.matchMedia?.("(pointer: coarse)")?.matches) return;

      const stage = event.currentTarget;
      const rect = stage.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rx = ((y / rect.height - 0.5) * -6).toFixed(2);
      const ry = ((x / rect.width - 0.5) * 7).toFixed(2);

      if (visualRafRef.current) cancelAnimationFrame(visualRafRef.current);
      visualRafRef.current = requestAnimationFrame(() => {
        stage.style.setProperty("--ps-rx", `${rx}deg`);
        stage.style.setProperty("--ps-ry", `${ry}deg`);
      });
    },
    [prefersReducedMotion]
  );

  const handleVisualPointerLeave = useCallback((event) => {
    if (visualRafRef.current) cancelAnimationFrame(visualRafRef.current);
    const stage = event.currentTarget;
    stage.style.setProperty("--ps-rx", "0deg");
    stage.style.setProperty("--ps-ry", "0deg");
  }, []);

  const selectProduct = useCallback((idx) => {
    setActiveIndex(idx);
    setTimerEpoch((prev) => prev + 1);
  }, []);

  const handleTabKeyDown = useCallback(
    (event, index) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        const next = (index + 1) % FEATURED_PRODUCTS.length;
        selectProduct(next);
        tabRefs.current[next]?.focus();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        const prev = (index - 1 + FEATURED_PRODUCTS.length) % FEATURED_PRODUCTS.length;
        selectProduct(prev);
        tabRefs.current[prev]?.focus();
      }
    },
    [selectProduct]
  );

  if (!activeProduct) return null;

  const isAnimating = isInView && !prefersReducedMotion;
  const ActiveIcon = activeProduct.icon;
  const ui = activeProduct.previewUi || {};
  const activeScreenshot = PRODUCT_SCREENSHOTS[activeProduct.id];

  return (
    <section
      id="cd-products"
      ref={sectionRef}
      className="cd-section cd-ps-section"
      aria-labelledby="home-products-heading"
      style={{
        "--ps-accent": activeProduct.accentColor,
        "--ps-soft": activeProduct.accentSoft,
        "--ps-glow": activeProduct.accentGlow,
        "--ps-gradient": activeProduct.accentGradient,
      }}
    >
      <div className="cd-container">
        <div className="cd-ps-header">
          <span className="cd-eyebrow cd-ps-intro-reveal">OUR PRODUCTS</span>
          <h2 id="home-products-heading" className="cd-section-title cd-ps-mask-wrap">
            <span className="cd-ps-mask-inner">Purpose-Built Business Solutions</span>
          </h2>
          <p className="cd-section-lead cd-ps-intro-reveal">
            Proprietary platforms that streamline operations, enhance productivity and drive
            smarter outcomes.
          </p>
        </div>

        <div className="cd-ps-interactive-area">
          <div className="cd-ps-controls-row">
            <div className="cd-ps-tabs-group">
              <button
                type="button"
                className="cd-ps-sr-pause"
                onClick={() => setIsKeyboardPaused((prev) => !prev)}
                aria-pressed={isKeyboardPaused}
              >
                {isKeyboardPaused
                  ? "Resume automatic product switching"
                  : "Pause automatic product switching"}
              </button>

              <LayoutGroup id="cd-product-tabs">
                <div className="cd-ps-tablist" role="tablist" aria-label="Featured PIRNAV Products">
                  {FEATURED_PRODUCTS.map((product, idx) => {
                    const TabIcon = product.icon;
                    const isSelected = idx === activeIndex;

                    return (
                      <button
                        key={product.id}
                        ref={(el) => {
                          tabRefs.current[idx] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`cd-ps-tab-${product.id}`}
                        aria-selected={isSelected}
                        aria-controls={`cd-ps-panel-${product.id}`}
                        tabIndex={isSelected ? 0 : -1}
                        className={`cd-ps-tab${isSelected ? " is-active" : ""}`}
                        style={{ "--tab-accent": product.accentColor }}
                        onClick={() => selectProduct(idx)}
                        onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      >
                        {isSelected && (
                          <MotionSpan
                            layoutId="cd-ps-tab-pill"
                            className="cd-ps-tab-pill"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 380, damping: 32 }
                            }
                          />
                        )}
                        <span className="cd-ps-tab-inner">
                          <span className="cd-ps-tab-icon" aria-hidden="true">
                            <TabIcon size={16} />
                          </span>
                          <span className="cd-ps-tab-text">
                            <strong>{product.name}</strong>
                            <small>{product.shortLabel}</small>
                          </span>
                        </span>
                        {isSelected && !prefersReducedMotion && (
                          <span
                            key={`${product.id}-${timerEpoch}`}
                            className={`cd-ps-tab-progress${isAutoplayActive ? " is-running" : ""}`}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>
            </div>

            <Link to="/products" className="cd-ps-view-all cd-arrow-cta cd-ps-footer-reveal">
              <span>Explore All Products</span>
              <ArrowRight size={16} className="cd-arrow-icon" aria-hidden="true" />
            </Link>
          </div>

          <div
            className={`cd-ps-stage${isAnimating ? " is-animating" : ""}`}
            role="tabpanel"
            id={`cd-ps-panel-${activeProduct.id}`}
            aria-labelledby={`cd-ps-tab-${activeProduct.id}`}
          >
            <span className="cd-ps-ambient-glow" aria-hidden="true" />

            <div className="cd-ps-info">
              <AnimatePresence mode="wait">
                <MotionDiv
                  key={activeProduct.id}
                  className="cd-ps-info-inner"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -14 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: "easeOut" }}
                >
                  <div className="cd-ps-badges">
                    <span className="cd-ps-cat-badge">
                      <ActiveIcon size={14} aria-hidden="true" />
                      <span>{activeProduct.category}</span>
                    </span>
                    <span className="cd-ps-status-badge">{activeProduct.statusLabel}</span>
                  </div>

                  <h3 className="cd-ps-product-title">{activeProduct.title}</h3>
                  <p className="cd-ps-product-desc">{activeProduct.description}</p>

                  <ul className="cd-ps-features" aria-label={`${activeProduct.name} key features`}>
                    {activeProduct.features.map((feat, idx) => (
                      <MotionLi
                        key={feat}
                        className="cd-ps-feature-item"
                        initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.22,
                          delay: prefersReducedMotion ? 0 : idx * 0.05,
                          ease: "easeOut",
                        }}
                      >
                        <CheckCircle2 size={15} className="cd-ps-feature-icon" aria-hidden="true" />
                        <span>{feat}</span>
                      </MotionLi>
                    ))}
                  </ul>

                  <div className="cd-ps-actions">
                    <Link
                      to={`/products?product=${activeProduct.id}`}
                      className="cd-ps-explore-link cd-arrow-cta"
                    >
                      <span>Explore {activeProduct.name}</span>
                      <ArrowRight size={15} className="cd-arrow-icon" aria-hidden="true" />
                    </Link>
                  </div>
                </MotionDiv>
              </AnimatePresence>
            </div>

            <div
              className="cd-ps-visual"
              onPointerMove={handleVisualPointerMove}
              onPointerLeave={handleVisualPointerLeave}
            >
              <div className="cd-ps-mockup-frame">
                <AnimatePresence mode="wait">
                  <MotionDiv
                    key={activeProduct.id}
                    className="cd-ps-browser-frame"
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, x: 20, scale: 0.97, rotateY: 4 }
                    }
                    animate={{ opacity: 1, x: 0, scale: 1, rotateY: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: -16, scale: 0.98, rotateY: -3 }
                    }
                    transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: "easeOut" }}
                  >
                    <div className="cd-ps-browser-bar" aria-hidden="true">
                      <div className="cd-ps-browser-dots">
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="cd-ps-browser-url">
                        <Globe size={11} />
                        <span>{ui.domain || activeProduct.shortLabel}</span>
                      </div>
                      <span className="cd-ps-browser-chip">{activeProduct.statusLabel}</span>
                    </div>

                    <div className="cd-ps-browser-viewport">
                      {activeScreenshot && (
                        <img
                          src={activeScreenshot.src}
                          alt={activeScreenshot.alt}
                          loading="eager"
                          decoding="async"
                          className="cd-ps-browser-img"
                        />
                      )}
                    </div>
                  </MotionDiv>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
