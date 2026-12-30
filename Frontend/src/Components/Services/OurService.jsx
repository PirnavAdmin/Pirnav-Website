import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { useModalFocus } from "../../hooks/useModalFocus";
import { useServicesLenis } from "./useServicesLenis";
import {
  ArrowRight,
  ArrowUp,
  BarChart3,
  Bot,
  BrainCircuit,
  Briefcase,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Cloud,
  Code2,
  Compass,
  Database,
  ExternalLink,
  Globe,
  GraduationCap,
  Grid2x2,
  Headphones,
  Kanban,
  Layers,
  LayoutGrid,
  Lightbulb,
  Lock,
  Megaphone,
  MessageSquare,
  PenTool,
  Plug,
  RefreshCw,
  Rocket,
  Server,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  UserCheck,
  Users,
  Workflow,
  Wrench,
  X,
} from "lucide-react";
import servicesGlobeHeroImg from "../../assets/services-globe-hero.jpg";
import ctaLaptopImg from "../../assets/services-cta-laptop.png";
import {
  SERVICE_CATEGORIES,
  SERVICES_CATALOG,
  VALUE_PILLARS,
} from "./servicesCatalog";
import "./Service.css";

const ICON_MAP = {
  LayoutGrid,
  Code2,
  Cloud,
  BrainCircuit,
  Users,
  BarChart3,
  GraduationCap,
  Rocket,
  Layers,
  ShieldCheck,
  Headphones,
  Globe,
  Smartphone,
  Grid2x2,
  Lightbulb,
  Briefcase,
  UserCheck,
  PenTool,
  Megaphone,
  Workflow,
  Database,
  Compass,
  Server,
  Lock,
  Bot,
  Plug,
  ShoppingBag,
  Wrench,
  Calculator,
  ClipboardList,
  Kanban,
  RefreshCw,
  Settings,
};

function renderIcon(name, size = 24, className = "") {
  const IconComponent = ICON_MAP[name] || Layers;
  return <IconComponent size={size} className={className} strokeWidth={2} />;
}

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const MotionDiv = motion.div;
const MotionSpan = motion.span;

export default function OurService() {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const orbitTimelineRef = useRef(null);
  const catalogSectionRef = useRef(null);
  const serviceModalRef = useRef(null);
  const progressRef = useRef(null);
  const progressWrapRef = useRef(null);
  const spotlightRafRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [isHeroOffscreen, setIsHeroOffscreen] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(() =>
    typeof document !== "undefined" ? document.visibilityState === "hidden" : false
  );
  const [activeCategory, setActiveCategory] = useState("all");
  const [showAllServices, setShowAllServices] = useState(false);
  const [selectedService, setSelectedService] = useState(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    return slug
      ? SERVICES_CATALOG.find((item) => item.slug === slug) || null
      : null;
  });

  const featuredServices = useMemo(
    () =>
      SERVICES_CATALOG.filter((s) => s.featuredOrder !== null).sort(
        (a, b) => a.featuredOrder - b.featuredOrder
      ),
    []
  );

  const visibleServices = useMemo(() => {
    if (activeCategory === "all") {
      return showAllServices ? SERVICES_CATALOG : featuredServices;
    }
    return SERVICES_CATALOG.filter((s) => s.category === activeCategory);
  }, [activeCategory, showAllServices, featuredServices]);

  useModalFocus({
    isOpen: Boolean(selectedService),
    onClose: () => setSelectedService(null),
    modalRef: serviceModalRef,
  });

  useServicesLenis(
    progressRef,
    progressWrapRef,
    Boolean(selectedService),
    `${activeCategory}-${showAllServices ? "all" : "featured"}`
  );

  useLayoutEffect(() => {
    const el = catalogSectionRef.current;
    const reduced =
      prefersReducedMotion ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (!el || reduced) return undefined;

    let ctx = null;
    try {
      ctx = gsap.context(() => {
        const filterBar = el.querySelector(".srv-filter-bar");
        const gridReveal = el.querySelector(".srv-grid-reveal");
        const toggleWrap = el.querySelector(".srv-toggle-wrap");
        const pillarsBox = el.querySelector(".srv-pillars-box");
        const pillarItems = el.querySelectorAll(".srv-pillar-item");
        const ctaBanner = el.querySelector(".srv-cta-banner");

        if (filterBar) {
          gsap.fromTo(
            filterBar,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.46,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: filterBar, start: "top 94%", once: true },
            }
          );
        }

        if (gridReveal) {
          gsap.fromTo(
            gridReveal,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: gridReveal, start: "top 92%", once: true },
            }
          );
        }

        if (toggleWrap) {
          gsap.fromTo(
            toggleWrap,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: toggleWrap, start: "top 95%", once: true },
            }
          );
        }

        if (pillarsBox && pillarItems.length) {
          gsap.fromTo(
            pillarItems,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.48,
              stagger: 0.07,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: pillarsBox, start: "top 90%", once: true },
            }
          );
        }

        if (ctaBanner) {
          gsap.fromTo(
            ctaBanner,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: ctaBanner, start: "top 90%", once: true },
            }
          );
        }
      }, catalogSectionRef);
    } catch {
      // Fail-safe: keep sections visible if ScrollTrigger throws
    }

    return () => ctx?.revert();
  }, [prefersReducedMotion]);

  useLayoutEffect(() => {
    const el = heroRef.current;
    const reduced =
      prefersReducedMotion ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (!el || reduced) return undefined;

    let ctx = null;
    try {
      ctx = gsap.context(() => {
        const eyebrow = el.querySelector(".srv-eyebrow");
        const titleLines = el.querySelectorAll(".srv-hero-title-line");
        const underlinePath = el.querySelector(".srv-hero-underline-path");
        const subtitle = el.querySelector(".srv-hero-subtitle");
        const globe = el.querySelector(".srv-hero-globe-img");

        if (eyebrow) {
          gsap.fromTo(
            eyebrow,
            { x: -12, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.45,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }

        if (titleLines.length) {
          gsap.fromTo(
            titleLines,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.58,
              stagger: 0.08,
              delay: 0.06,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }

        if (underlinePath) {
          gsap.fromTo(
            underlinePath,
            { strokeDashoffset: 260 },
            {
              strokeDashoffset: 0,
              duration: 0.65,
              delay: 0.28,
              ease: "power3.out",
              clearProps: "strokeDashoffset",
            }
          );
        }

        if (subtitle) {
          gsap.fromTo(
            subtitle,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.52,
              delay: 0.22,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }

        if (globe) {
          gsap.fromTo(
            globe,
            { scale: 0.98, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.7,
              delay: 0.12,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }
      }, heroRef);
    } catch {
      // Fail-safe: keep hero visible if GSAP throws
    }

    return () => ctx?.revert();
  }, [prefersReducedMotion]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroOffscreen(!entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabHidden(document.visibilityState === "hidden");
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useLayoutEffect(() => {
    const el = heroRef.current;
    const reduced =
      prefersReducedMotion ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (!el || reduced) return undefined;

    let ctx = null;
    try {
      ctx = gsap.context(() => {
        const orbitPath = el.querySelector("#srv-orange-orbit-path");
        const trailOuter = el.querySelector(".srv-orbit-trail-outer");
        const trailMid = el.querySelector(".srv-orbit-trail-mid");
        const trailCore = el.querySelector(".srv-orbit-trail-core");
        const sparkHead = el.querySelector(".srv-orbit-spark-head");

        if (!orbitPath || !trailOuter || !trailMid || !trailCore || !sparkHead) {
          return;
        }

        const tl = gsap.timeline({ repeat: -1 });
        tl.fromTo(
          trailOuter,
          { strokeDashoffset: 170 },
          { strokeDashoffset: -830, duration: 5, ease: "none" },
          0
        )
          .fromTo(
            trailMid,
            { strokeDashoffset: 105 },
            { strokeDashoffset: -895, duration: 5, ease: "none" },
            0
          )
          .fromTo(
            trailCore,
            { strokeDashoffset: 42 },
            { strokeDashoffset: -958, duration: 5, ease: "none" },
            0
          )
          .to(
            sparkHead,
            {
              motionPath: {
                path: orbitPath,
                align: orbitPath,
                alignOrigin: [0.5, 0.5],
              },
              duration: 5,
              ease: "none",
            },
            0
          );

        orbitTimelineRef.current = tl;
      }, heroRef);
    } catch {
      // Fail-safe: keep stationary globe visible if orbital timeline fails
    }

    return () => {
      orbitTimelineRef.current = null;
      ctx?.revert();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const tl = orbitTimelineRef.current;
    if (!tl) return;
    if (isHeroOffscreen || isTabHidden || prefersReducedMotion) {
      tl.pause();
    } else {
      tl.play();
    }
  }, [isHeroOffscreen, isTabHidden, prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (spotlightRafRef.current) cancelAnimationFrame(spotlightRafRef.current);
    };
  }, []);

  const handleCardPointerMove = useCallback(
    (e) => {
      if (
        prefersReducedMotion ||
        window.matchMedia?.("(pointer: coarse)")?.matches
      ) {
        return;
      }
      const card = e.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (spotlightRafRef.current) cancelAnimationFrame(spotlightRafRef.current);
      spotlightRafRef.current = requestAnimationFrame(() => {
        card.style.setProperty("--mx", `${x.toFixed(1)}px`);
        card.style.setProperty("--my", `${y.toFixed(1)}px`);
      });
    },
    [prefersReducedMotion]
  );

  const handleCardPointerLeave = useCallback((e) => {
    if (spotlightRafRef.current) cancelAnimationFrame(spotlightRafRef.current);
    e.currentTarget.style.removeProperty("--mx");
    e.currentTarget.style.removeProperty("--my");
  }, []);

  const handleCategorySelect = (categoryId) => {
    setActiveCategory(categoryId);
    setShowAllServices(false);
  };

  const handleToggleShowAll = () => {
    if (showAllServices) {
      setShowAllServices(false);
      requestAnimationFrame(() => {
        const target = catalogSectionRef.current;
        if (target) {
          const y = target.getBoundingClientRect().top + window.scrollY - 76;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        }
      });
    } else {
      setShowAllServices(true);
    }
  };

  const handleDiscussService = (serviceTitle) => {
    setSelectedService(null);
    navigate(`/contact?subject=${encodeURIComponent(serviceTitle)}#get-in-touch`);
  };

  const handleOpenDedicatedPage = (route) => {
    setSelectedService(null);
    navigate(route);
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="srv-page">
      <div
        ref={progressWrapRef}
        className="srv-scroll-progress-wrap"
        aria-hidden="true"
      >
        <div ref={progressRef} className="srv-scroll-progress-bar" />
      </div>

      {/* ================= HERO BANNER ================= */}
      <section
        ref={heroRef}
        className={`srv-hero ${isHeroOffscreen ? "is-hero-offscreen" : ""}`}
        aria-label="Our Services"
      >
        <div className="srv-hero-overlay" aria-hidden="true" />

        <div className="srv-container srv-hero-inner">
          <div className="srv-hero-left">
            <div className="srv-eyebrow">
              <span className="srv-eyebrow-bar" aria-hidden="true" />
              <span>OUR SERVICES</span>
            </div>
            <h1 className="srv-hero-title">
              <span className="srv-hero-title-line">
                Comprehensive Solutions
              </span>
              <span className="srv-hero-title-line">
                for{" "}
                <span className="srv-hero-highlight">
                  Your Business
                  <svg
                    className="srv-hero-underline"
                    viewBox="0 0 260 14"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      className="srv-hero-underline-path"
                      d="M4,10 Q130,1 256,8"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray="260"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p className="srv-hero-subtitle">
              A complete range of technology, professional and business support
              services to help you build, operate and grow efficiently.
            </p>
          </div>

          <div className="srv-hero-visual" aria-hidden="true">
            <div className="srv-hero-globe-aura" />
            <div className="srv-hero-globe-stage">
              <img
                src={servicesGlobeHeroImg}
                alt=""
                width={1774}
                height={887}
                className="srv-hero-globe-img"
                decoding="async"
                fetchPriority="high"
              />
              {!prefersReducedMotion && (
                <svg
                  className="srv-hero-orbit-svg"
                  viewBox="0 0 1774 887"
                  preserveAspectRatio="xMidYMid meet"
                  aria-hidden="true"
                >
                  <defs>
                    <filter
                      id="srv-orbit-blur"
                      x="-20%"
                      y="-20%"
                      width="140%"
                      height="140%"
                    >
                      <feGaussianBlur stdDeviation="5" />
                    </filter>
                    <radialGradient id="srv-spark-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#fffbeb" stopOpacity="1" />
                      <stop offset="35%" stopColor="#fbbf24" stopOpacity="0.88" />
                      <stop offset="70%" stopColor="#f97316" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                    </radialGradient>
                    <mask id="srv-orbit-depth-mask">
                      <rect x="0" y="0" width="1774" height="887" fill="#ffffff" />
                      {/* Occlude back pass behind upper globe hemisphere */}
                      <path
                        d="M 642 440 A 243 243 0 0 1 1128 440 L 1128 190 L 642 190 Z"
                        fill="#000000"
                      />
                      {/* Occlude back pass behind the 5 floating glass category panels */}
                      <rect x="455" y="120" width="218" height="185" rx="26" fill="#000000" />
                      <rect x="975" y="55" width="250" height="200" rx="26" fill="#000000" />
                      <rect x="1265" y="245" width="260" height="205" rx="26" fill="#000000" />
                      <rect x="405" y="425" width="240" height="195" rx="26" fill="#000000" />
                      <rect x="1125" y="475" width="250" height="200" rx="26" fill="#000000" />
                    </mask>
                  </defs>

                  <g mask="url(#srv-orbit-depth-mask)">
                    <path
                      id="srv-orange-orbit-path"
                      d="M 1298.26 247.14 A 425 190 -24 1 1 521.74 592.86 A 425 190 -24 1 1 1298.26 247.14 Z"
                      fill="none"
                    />
                    <path
                      className="srv-orbit-trail-outer"
                      d="M 1298.26 247.14 A 425 190 -24 1 1 521.74 592.86 A 425 190 -24 1 1 1298.26 247.14 Z"
                      fill="none"
                      stroke="#f97316"
                      strokeWidth="14"
                      strokeLinecap="round"
                      strokeDasharray="170 830"
                      pathLength="1000"
                      opacity="0.28"
                      filter="url(#srv-orbit-blur)"
                    />
                    <path
                      className="srv-orbit-trail-mid"
                      d="M 1298.26 247.14 A 425 190 -24 1 1 521.74 592.86 A 425 190 -24 1 1 1298.26 247.14 Z"
                      fill="none"
                      stroke="#fb923c"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray="105 895"
                      pathLength="1000"
                      opacity="0.62"
                    />
                    <path
                      className="srv-orbit-trail-core"
                      d="M 1298.26 247.14 A 425 190 -24 1 1 521.74 592.86 A 425 190 -24 1 1 1298.26 247.14 Z"
                      fill="none"
                      stroke="#fde68a"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeDasharray="42 958"
                      pathLength="1000"
                      opacity="0.92"
                    />
                    <g className="srv-orbit-spark-head">
                      <circle cx="0" cy="0" r="18" fill="url(#srv-spark-glow)" />
                      <circle cx="0" cy="0" r="4.2" fill="#fffbeb" />
                    </g>
                  </g>
                </svg>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <section ref={catalogSectionRef} className="srv-catalog-section">
        <div className="srv-container">
          {/* Category Filter Pills */}
          <div
            className="srv-filter-bar"
            role="tablist"
            aria-label="Service Categories"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`srv-filter-pill ${isActive ? "is-active" : ""}`}
                  onClick={() => handleCategorySelect(cat.id)}
                >
                  {isActive && (
                    <MotionSpan
                      layoutId="srv-active-pill"
                      className="srv-filter-pill-bg"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="srv-filter-pill-icon" aria-hidden="true">
                    {renderIcon(cat.iconName, 17)}
                  </span>
                  <span className="srv-filter-pill-label">{cat.label}</span>
                  <span className="srv-filter-pill-count">({cat.count})</span>
                </button>
              );
            })}
          </div>

          {/* Service Cards Grid */}
          <div className="srv-grid-reveal">
            <AnimatePresence mode="wait">
              <MotionDiv
                key={`${activeCategory}-${showAllServices ? "all" : "featured"}`}
                className="srv-grid"
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
              {visibleServices.map((service) => (
                <article
                  key={service.id}
                  className="srv-card"
                  style={{ "--card-corner-tint": service.cornerTint }}
                  onMouseMove={handleCardPointerMove}
                  onMouseLeave={handleCardPointerLeave}
                >
                <button
                  type="button"
                  className="srv-card-btn"
                  onClick={() => setSelectedService(service)}
                  aria-label={`${service.title} - View service details`}
                >
                  <div
                    className="srv-card-icon-wrap"
                    style={{ background: service.gradient }}
                    aria-hidden="true"
                  >
                    {renderIcon(service.iconName, 26, "srv-card-icon")}
                  </div>

                  <div className="srv-card-body">
                    <h2 className="srv-card-title">{service.title}</h2>
                    <p className="srv-card-desc">{service.description}</p>
                  </div>

                  <span className="srv-card-arrow" aria-hidden="true">
                    <ArrowRight size={16} />
                  </span>
                </button>
              </article>
              ))}
              </MotionDiv>
            </AnimatePresence>
          </div>

          {/* Toggle All / Featured */}
          {activeCategory === "all" &&
            SERVICES_CATALOG.length > featuredServices.length && (
              <div className="srv-toggle-wrap">
                <button
                  type="button"
                  className="srv-toggle-all-btn"
                  onClick={handleToggleShowAll}
                  aria-expanded={showAllServices}
                >
                  <LayoutGrid size={18} aria-hidden="true" />
                  <span>
                    {showAllServices
                      ? `Show Featured Services (${featuredServices.length})`
                      : `View All ${SERVICES_CATALOG.length} Services`}
                  </span>
                  {showAllServices ? (
                    <ArrowUp size={17} aria-hidden="true" />
                  ) : (
                    <ArrowRight size={17} aria-hidden="true" />
                  )}
                </button>
              </div>
            )}

          {/* 4 Value Pillars */}
          <div className="srv-pillars-box" aria-label="Why Choose PIRNAV">
            {VALUE_PILLARS.map((pillar) => (
              <div key={pillar.id} className="srv-pillar-item">
                <div className="srv-pillar-icon" aria-hidden="true">
                  {renderIcon(pillar.iconName, 28)}
                </div>
                <div className="srv-pillar-text">
                  <h3 className="srv-pillar-title">{pillar.title}</h3>
                  <p className="srv-pillar-desc">{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA Banner */}
          <div className="srv-cta-banner">
            <div className="srv-cta-glow" aria-hidden="true" />
            <div className="srv-cta-visual">
              <img
                src={ctaLaptopImg}
                alt="PIRNAV Enterprise Solutions Preview"
                className="srv-cta-laptop-img"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="srv-cta-copy">
              <h2 className="srv-cta-heading">
                Let’s Build the Right Solution for You
              </h2>
              <p className="srv-cta-subtext">
                Discuss your requirements with our experts and get a customized
                service approach.
              </p>
            </div>

            <div className="srv-cta-action">
              <button
                type="button"
                className="srv-cta-button"
                onClick={() => navigate("/contact#get-in-touch")}
              >
                <MessageSquare size={18} aria-hidden="true" />
                <span>Talk to Our Team</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICE DETAIL MODAL ================= */}
      <AnimatePresence>
        {selectedService && (
          <MotionDiv
            key="srv-modal-backdrop"
            className="srv-modal-backdrop"
            onClick={() => setSelectedService(null)}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <MotionDiv
              ref={serviceModalRef}
              className="srv-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="srv-modal-title"
              onClick={(e) => e.stopPropagation()}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 8 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.98, y: 6 }
              }
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
            <button
              type="button"
              className="srv-modal-close"
              onClick={() => setSelectedService(null)}
              aria-label="Close service details"
            >
              <X size={20} />
            </button>

            <div className="srv-modal-header">
              <div
                className="srv-modal-icon"
                style={{ background: selectedService.gradient }}
                aria-hidden="true"
              >
                {renderIcon(selectedService.iconName, 28)}
              </div>
              <div>
                <div className="srv-modal-badges">
                  <span className="srv-modal-cat-badge">
                    {selectedService.categoryLabel}
                  </span>
                  <span className="srv-modal-num-badge">
                    Service #{String(selectedService.id).padStart(2, "0")}
                  </span>
                </div>
                <h2 id="srv-modal-title" className="srv-modal-title">
                  {selectedService.title}
                </h2>
              </div>
            </div>

            <p className="srv-modal-desc">{selectedService.description}</p>

            <div className="srv-modal-section">
              <h3 className="srv-modal-section-title">Included Sub-Services</h3>
              <div className="srv-modal-chips">
                {selectedService.subServices.map((sub) => (
                  <span key={sub} className="srv-modal-chip">
                    {sub}
                  </span>
                ))}
              </div>
            </div>

            <div className="srv-modal-section">
              <h3 className="srv-modal-section-title">What You Get with PIRNAV</h3>
              <ul className="srv-modal-list">
                {selectedService.highlights.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="srv-modal-footer">
              {selectedService.detailRoute && (
                <button
                  type="button"
                  className="srv-modal-btn-secondary"
                  onClick={() =>
                    handleOpenDedicatedPage(selectedService.detailRoute)
                  }
                >
                  <span>Full Service Overview</span>
                  <ExternalLink size={16} aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                className="srv-modal-btn-primary"
                onClick={() => handleDiscussService(selectedService.title)}
              >
                <span>Discuss This Service</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
            </MotionDiv>
          </MotionDiv>
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}
