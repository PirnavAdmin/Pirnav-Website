import { Link } from "react-router-dom";
import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import enterpriseHeroExtracted from "../../assets/hero/enterprise-hero-extracted.jpg";
import cloudHeroApproved from "../../assets/hero/cloud-hero-approved.jpg";
import productEngineeringHeroApproved from "../../assets/hero/product-engineering-hero-approved.jpg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, LazyMotion, domAnimation, m } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Pause,
  Play,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  FaAws,
  FaCss3Alt,
  FaDocker,
  FaHtml5,
  FaJsSquare,
  FaNodeJs,
  FaPython,
  FaReact,
} from "react-icons/fa";
import { SiTypescript } from "react-icons/si";
import "../Products/Products.css";
import "./Dashboard.css";
import ClientsSection from "./ClientsSection.jsx";
import AboutGlobe from "./AboutGlobe.jsx";
import MagneticButton from "./MagneticButton.jsx";
import { useHomeLenis } from "./useHomeLenis";

const ApproachJourney = lazy(() => import("./ApproachJourney.jsx"));
const FeaturedServicesBento = lazy(() => import("./FeaturedServicesBento.jsx"));
const InteractiveProductSpotlight = lazy(() =>
  import("./InteractiveProductSpotlight.jsx")
);
const SnapshotBlogsSection = lazy(() => import("./SnapshotBlogsSection.jsx"));
const FinalCtaSection = lazy(() => import("./FinalCtaSection.jsx"));

gsap.registerPlugin(ScrollTrigger);

const HERO_AUTOPLAY_MS = 3000;
const MotionDiv = m.div;

const heroSlides = [
  {
    id: "enterprise",
    number: "01",
    shortTitle: "Enterprise Applications",
    eyebrow: "ENTERPRISE SOFTWARE ENGINEERING",
    titleStart: "Enterprise Application",
    titleAccent: "Development.",
    description:
      "We build business software that makes daily work easier and supports growth.",
    image: "/images/hero-v2/enterprise.jpg",
    alt: "Modern enterprise software engineering studio and workstation environment",
    primaryCta: { label: "Explore Products", to: "/products" },
    secondaryCta: { label: "Our Services", to: "/services" },
  },
  {
    id: "cloud",
    number: "02",
    shortTitle: "Cloud & Digital",
    eyebrow: "CLOUD & ENTERPRISE SOLUTIONS",
    titleStart: "Cloud & Digital",
    titleAccent: "Transformation.",
    description:
      "Move to the cloud with simple, secure and scalable digital solutions.",
    image: "/images/hero-v2/cloud.jpg",
    alt: "3D visualization of interconnected enterprise cloud infrastructure and glass layers",
    primaryCta: { label: "Explore Products", to: "/products" },
    secondaryCta: { label: "Our Services", to: "/services" },
  },
  {
    id: "engineering",
    number: "03",
    shortTitle: "Product Engineering",
    eyebrow: "END-TO-END PRODUCT ENGINEERING",
    titleStart: "End-to-End Software",
    titleAccent: "Development.",
    description:
      "From planning to launch, we build software that is simple, strong and ready to use.",
    image: "/images/hero-v2/product.jpg",
    alt: "Digital product engineering visualization with modern devices and layered interfaces",
    primaryCta: { label: "Explore Products", to: "/products" },
    secondaryCta: { label: "Our Services", to: "/services" },
  },
];

const aboutCapabilities = [
  {
    label: "Enterprise Application Development",
    sub: "Tailored business software",
    icon: Code2,
  },
  {
    label: "Cloud Transformation",
    sub: "Scalable infrastructure",
    icon: Cloud,
  },
  {
    label: "Professional IT Staffing",
    sub: "Dedicated engineering talent",
    icon: Users,
  },
  {
    label: "Automation Testing & QA",
    sub: "Reliable quality assurance",
    icon: ShieldCheck,
  },
];

const aboutStatement =
  "Pirnav Software Solutions is a trusted technology partner helping businesses grow with simple and reliable technology services.";

const techStack = [
  { label: "React", icon: FaReact, color: "#61dafb" },
  { label: "Node.js", icon: FaNodeJs, color: "#68a063" },
  { label: "AWS", icon: FaAws, color: "#ff9900" },
  { label: "Python", icon: FaPython, color: "#3776ab" },
  { label: "Docker", icon: FaDocker, color: "#2496ed" },
  { label: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { label: "HTML5", icon: FaHtml5, color: "#e34f26" },
  { label: "CSS3", icon: FaCss3Alt, color: "#1572b6" },
  { label: "JavaScript", icon: FaJsSquare, color: "#f7df1e" },
];

export default function Dashboard() {
  useHomeLenis();

  const pageRef = useRef(null);
  const scrollProgressRef = useRef(null);
  const heroSectionRef = useRef(null);
  const heroParallaxRef = useRef(null);
  const heroTextRef = useRef(null);
  const parallaxRafRef = useRef(null);
  const aboutSectionRef = useRef(null);
  const touchStartXRef = useRef(null);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHeroHovered, setIsHeroHovered] = useState(false);
  const [isHeroFocused, setIsHeroFocused] = useState(false);
  const [isHeroInView, setIsHeroInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === "undefined" ? true : !document.hidden
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window === "undefined"
      ? false
      : window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const isAutoplayActive =
    !isUserPaused &&
    !isHeroHovered &&
    !isHeroFocused &&
    isHeroInView &&
    isTabVisible &&
    !prefersReducedMotion;

  const goToNextSlide = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const goToPrevSlide = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionChange = (event) => setPrefersReducedMotion(event.matches);
    const handleVisibility = () => setIsTabVisible(!document.hidden);

    mq.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      mq.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  useEffect(() => {
    const heroEl = heroSectionRef.current;
    if (!heroEl) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isAutoplayActive) return undefined;
    const timer = window.setInterval(goToNextSlide, HERO_AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [isAutoplayActive, goToNextSlide, activeSlide]);

  const hasMountedHeroRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion || !heroTextRef.current) return undefined;
    if (!hasMountedHeroRef.current) {
      hasMountedHeroRef.current = true;
      return undefined;
    }

    const ctx = gsap.context(() => {
      const items = heroTextRef.current.querySelectorAll(".cd-hero-reveal");
      gsap.fromTo(
        items,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }, heroTextRef);

    return () => ctx.revert();
  }, [activeSlide, prefersReducedMotion]);

  useEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl) return undefined;

    const updateNavOffset = () => {
      const navEl = document.querySelector(".navbar");
      const navBottom = navEl ? Math.round(navEl.getBoundingClientRect().bottom) : 65;
      pageEl.style.setProperty("--cd-nav-bottom", `${navBottom}px`);
    };

    updateNavOffset();
    window.addEventListener("resize", updateNavOffset, { passive: true });

    if (prefersReducedMotion) {
      return () => {
        window.removeEventListener("resize", updateNavOffset);
      };
    }

    let mm = null;
    try {
      mm = gsap.matchMedia();

      mm.add("(min-width: 1px)", () => {
        if (scrollProgressRef.current) {
          gsap.set(scrollProgressRef.current, { scaleX: 0 });
          ScrollTrigger.create({
            trigger: pageEl,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.12,
            onUpdate: (self) => {
              if (scrollProgressRef.current) {
                scrollProgressRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
              }
            },
          });
        }

        if (aboutSectionRef.current) {
          const aboutMask = aboutSectionRef.current.querySelector(".cd-about-mask-inner");
          const revealEls = aboutSectionRef.current.querySelectorAll(".cd-about-reveal");
          const featureIcons = aboutSectionRef.current.querySelectorAll(".cd-about-feature-icon");

          if (aboutMask) {
            gsap.fromTo(
              aboutMask,
              { yPercent: 105 },
              {
                yPercent: 0,
                duration: 0.72,
                ease: "power3.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: aboutSectionRef.current,
                  start: "top 82%",
                  once: true,
                },
              }
            );
          }

          gsap.fromTo(
            revealEls,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.58,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: aboutSectionRef.current,
                start: "top 82%",
                once: true,
              },
            }
          );

          if (featureIcons.length) {
            gsap.fromTo(
              featureIcons,
              { scale: 0.78, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.5,
                stagger: 0.08,
                ease: "back.out(1.4)",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: aboutSectionRef.current,
                  start: "top 80%",
                  once: true,
                },
              }
            );
          }
        }
      });

      mm.add("(min-width: 769px)", () => {
        if (heroSectionRef.current) {
          const heroGridBg = heroSectionRef.current.querySelector(".h1-hero-grid-bg");
          const heroStage = heroSectionRef.current.querySelector(".h1-hero-stage-3d");

          if (heroGridBg) {
            gsap.fromTo(
              heroGridBg,
              { y: 0 },
              {
                y: 36,
                ease: "none",
                scrollTrigger: {
                  trigger: heroSectionRef.current,
                  start: "top top",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          }

          if (heroStage) {
            gsap.fromTo(
              heroStage,
              { y: 0 },
              {
                y: -22,
                ease: "none",
                scrollTrigger: {
                  trigger: heroSectionRef.current,
                  start: "top top",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          }
        }

        if (aboutSectionRef.current) {
          const globeCol = aboutSectionRef.current.querySelector(".cd-about-globe-col");
          if (globeCol) {
            gsap.fromTo(
              globeCol,
              { y: 16 },
              {
                y: -14,
                ease: "none",
                scrollTrigger: {
                  trigger: aboutSectionRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              }
            );
          }
        }
      });
    } catch {
      // Fail-safe: ensure page remains visible if GSAP initialization fails
    }

    return () => {
      window.removeEventListener("resize", updateNavOffset);
      mm?.revert();
    };
  }, [prefersReducedMotion]);

  const handleHeroMouseMove = useCallback(
    (e) => {
      if (prefersReducedMotion || !heroParallaxRef.current || !heroSectionRef.current) return;
      if (window.matchMedia("(pointer: coarse)").matches) return;
      const rect = heroSectionRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      if (parallaxRafRef.current) window.cancelAnimationFrame(parallaxRafRef.current);
      parallaxRafRef.current = window.requestAnimationFrame(() => {
        if (heroParallaxRef.current) {
          heroParallaxRef.current.style.transform = `perspective(1200px) rotateY(${(-nx * 5).toFixed(2)}deg) rotateX(${(ny * 4).toFixed(2)}deg) translate3d(${(-nx * 10).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 0)`;
        }
      });
    },
    [prefersReducedMotion]
  );

  const handleHeroMouseLeave = useCallback(() => {
    if (heroParallaxRef.current) {
      heroParallaxRef.current.style.transform =
        "perspective(1200px) rotateY(0deg) rotateX(0deg) translate3d(0, 0, 0)";
    }
  }, []);

  useEffect(() => {
    return () => {
      if (parallaxRafRef.current) window.cancelAnimationFrame(parallaxRafRef.current);
    };
  }, []);

  const handleHeroTouchStart = (e) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleHeroTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(diff) > 48) {
      if (diff < 0) goToNextSlide();
      else goToPrevSlide();
    }
  };

  const currentSlide = heroSlides[activeSlide];
  const isStaticHeroSlide =
    currentSlide.id === "enterprise" ||
    currentSlide.id === "cloud" ||
    currentSlide.id === "engineering";
  const staticHeroImage =
    currentSlide.id === "cloud"
      ? cloudHeroApproved
      : currentSlide.id === "engineering"
      ? productEngineeringHeroApproved
      : enterpriseHeroExtracted;

  return (
    <LazyMotion features={domAnimation}>
      <div className="cd-home-page" ref={pageRef}>
      <div className="cd-scroll-progress" aria-hidden="true">
        <span className="cd-scroll-progress-bar" ref={scrollProgressRef} />
      </div>

      {/* ================= 02. HERO V3 — CINEMATIC ENTERPRISE ================= */}
      <section
        ref={heroSectionRef}
        className="h1-hero"
        aria-label="Featured Enterprise Solutions"
        aria-roledescription="carousel"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        onTouchStart={handleHeroTouchStart}
        onTouchEnd={handleHeroTouchEnd}
      >
        <div className="h1-hero-grid-bg" aria-hidden="true" />

        {/* Flowing cyan particle waves */}
        <svg className="h1-hero-waves" viewBox="0 0 1440 360" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="h1-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(34, 211, 238, 0.55)" />
              <stop offset="45%" stopColor="rgba(11, 114, 134, 0.35)" />
              <stop offset="100%" stopColor="rgba(34, 211, 238, 0.1)" />
            </linearGradient>
          </defs>
          <path d="M-40,260 C240,140 460,340 780,220 C1040,125 1260,290 1480,195" fill="none" stroke="url(#h1-wave-grad)" strokeWidth="1.6" strokeDasharray="2 5" />
          <path d="M-40,276 C255,158 475,352 795,234 C1055,140 1275,302 1480,210" fill="none" stroke="rgba(34, 211, 238, 0.32)" strokeWidth="1.3" strokeDasharray="1.5 4.5" />
          <path d="M-40,292 C270,176 490,364 810,248 C1070,155 1290,314 1480,225" fill="none" stroke="rgba(109, 199, 211, 0.24)" strokeWidth="1.1" strokeDasharray="1.5 4" />
          <path d="M-40,308 C285,194 505,376 825,262 C1085,170 1305,326 1480,240" fill="none" stroke="rgba(34, 211, 238, 0.18)" strokeWidth="1" strokeDasharray="1 4" />
          <path d="M-40,324 C300,212 520,388 840,276 C1100,185 1320,338 1480,255" fill="none" stroke="rgba(11, 114, 134, 0.2)" strokeWidth="1" strokeDasharray="1 5" />
        </svg>

        {/* Rounded angled glass clipPath definition */}
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <defs>
            <clipPath id="h1-glass-clip" clipPathUnits="objectBoundingBox">
              <path d="M 0.17,0.03 Q 0.185,0 0.215,0 L 1,0 L 1,1 L 0.045,1 Q 0.008,1 0.018,0.955 L 0.16,0.06 Z" />
            </clipPath>
          </defs>
        </svg>

        <div className="cd-container h1-hero-inner">
          <div className="h1-hero-grid">
            <div className="h1-hero-copy" ref={heroTextRef}>
              <span className="h1-hero-eyebrow h1-hero-reveal">{currentSlide.eyebrow}</span>

              <h1 className="h1-hero-title h1-hero-reveal">
                {currentSlide.titleStart}{" "}
                <span className="h1-hero-title-accent">{currentSlide.titleAccent}</span>
              </h1>

              <p className="h1-hero-desc h1-hero-reveal">{currentSlide.description}</p>

              <div className="h1-hero-actions h1-hero-reveal">
                <MagneticButton>
                  <Link to={currentSlide.primaryCta.to} className="h1-btn-primary">
                    <span>{currentSlide.primaryCta.label}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </MagneticButton>
                <Link to={currentSlide.secondaryCta.to} className="h1-btn-outline">
                  {currentSlide.secondaryCta.label}
                </Link>
              </div>
            </div>

            <div className={`h1-hero-stage${isStaticHeroSlide ? " is-enterprise-static" : ""}`}>
              <div className="h1-hero-ambient-glow" aria-hidden="true" />
              {isStaticHeroSlide ? (
                <div className="h1-hero-enterprise-wrap">
                  <AnimatePresence mode="wait" initial={false}>
                    <MotionDiv
                      key={currentSlide.id}
                      initial={prefersReducedMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeOut" }}
                      className="h1-hero-enterprise-slide"
                    >
                      <img
                        src={staticHeroImage}
                        alt={currentSlide.alt}
                        width={1048}
                        height={650}
                        className="h1-hero-enterprise-img"
                        loading="eager"
                        fetchPriority="high"
                        decoding="sync"
                      />
                    </MotionDiv>
                  </AnimatePresence>
                </div>
              ) : (
                <div className="h1-hero-stage-3d" ref={heroParallaxRef}>
                  <div className="h1-hero-glass-back" aria-hidden="true" />
                  <div className="h1-hero-glass-rim" aria-hidden="true" />
                  <div className="h1-hero-frame">
                    <AnimatePresence mode="sync">
                      <MotionDiv
                        key={currentSlide.id}
                        initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        className="h1-hero-slide"
                      >
                        <img
                          src={currentSlide.image}
                          alt={currentSlide.alt}
                          className="h1-hero-img"
                          loading="eager"
                          fetchPriority="high"
                          decoding="async"
                        />
                        <div className="h1-hero-glass-sheen" aria-hidden="true" />
                      </MotionDiv>
                    </AnimatePresence>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div
            className="h1-hero-dock-row"
            onMouseEnter={() => setIsHeroHovered(true)}
            onMouseLeave={() => setIsHeroHovered(false)}
            onFocusCapture={(e) => {
              if (e.target?.matches?.(":focus-visible")) {
                setIsHeroFocused(true);
              }
            }}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setIsHeroFocused(false);
              }
            }}
          >
            <div className="h1-hero-dock" role="tablist" aria-label="Hero slides">
              {heroSlides.map((slide, index) => {
                const isActive = index === activeSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`h1-dock-tab${isActive ? " is-active" : ""}`}
                    onClick={() => setActiveSlide(index)}
                  >
                    <span className="h1-dock-num">{slide.number}</span>
                    <span className="h1-dock-label">{slide.shortTitle}</span>
                    <span className="h1-dock-progress-track" aria-hidden="true">
                      {isActive && (
                        <span
                          key={`${slide.id}-${activeSlide}`}
                          className="h1-dock-progress-fill"
                          style={{
                            animationDuration: `${HERO_AUTOPLAY_MS}ms`,
                            animationPlayState: isAutoplayActive ? "running" : "paused",
                          }}
                        />
                      )}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                className="h1-dock-pause"
                onClick={() => setIsUserPaused((prev) => !prev)}
                aria-label={isUserPaused ? "Resume hero slideshow" : "Pause hero slideshow"}
                aria-pressed={isUserPaused}
              >
                {isUserPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              </button>
            </div>

            <div className="h1-hero-arrows">
              <button
                type="button"
                className="h1-arrow-btn"
                onClick={goToPrevSlide}
                aria-label="Previous hero slide"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="h1-arrow-btn"
                onClick={goToNextSlide}
                aria-label="Next hero slide"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="h1-hero-dots" aria-hidden="true">
            {heroSlides.map((slide, index) => (
              <span
                key={slide.id}
                className={`h1-dot${index === activeSlide ? " is-active" : ""}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= 04. ABOUT PIRNAV (EDITORIAL INTRO + 3D GLOBAL NETWORK) ================= */}
      <section className="cd-about" ref={aboutSectionRef} aria-labelledby="home-about-heading">
        <div className="cd-container cd-about-grid">
          <div className="cd-about-copy">
            <span className="cd-kicker cd-about-reveal">ABOUT PIRNAV</span>
            <h2 id="home-about-heading" className="cd-section-title cd-about-mask-wrap">
              <span className="cd-about-mask-inner">
                Innovative IT Solutions &amp; Staffing Services for Modern Businesses
              </span>
            </h2>
            <p className="cd-section-lead cd-about-reveal">{aboutStatement}</p>

            <div className="cd-about-features cd-about-reveal">
              {aboutCapabilities.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="cd-about-feature">
                    <span className="cd-about-feature-icon" aria-hidden="true">
                      <Icon size={17} />
                    </span>
                    <div>
                      <strong>{item.label}</strong>
                      <span>{item.sub}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="cd-about-cta cd-about-reveal">
              <Link to="/about" className="cd-btn-primary cd-arrow-cta">
                <span>Learn More About Pirnav</span>
                <ArrowRight size={16} className="cd-arrow-icon" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="cd-about-globe-col cd-about-reveal">
            <AboutGlobe prefersReducedMotion={prefersReducedMotion} />
          </div>
        </div>
      </section>

      {/* ================= 05. OUR APPROACH (3D CONNECTED DELIVERY JOURNEY) ================= */}
      <Suspense fallback={<div style={{ minHeight: "520px" }} aria-hidden="true" />}>
        <ApproachJourney prefersReducedMotion={prefersReducedMotion} />
      </Suspense>

      {/* ================= 06. FEATURED SERVICES BENTO GRID ================= */}
      <Suspense fallback={<div style={{ minHeight: "480px" }} aria-hidden="true" />}>
        <FeaturedServicesBento prefersReducedMotion={prefersReducedMotion} />
      </Suspense>

      {/* ================= TRUSTED CLIENTS ================= */}
      <ClientsSection />

      {/* ================= 07. PRODUCTS SHOWCASE ================= */}
      <Suspense fallback={<div style={{ minHeight: "560px" }} aria-hidden="true" />}>
        <InteractiveProductSpotlight prefersReducedMotion={prefersReducedMotion} />
      </Suspense>

      {/* ================= 08. TECHNOLOGY STACK ================= */}
      <section className="cd-tech" aria-labelledby="tech-heading">
        <div className="cd-container cd-tech-shell">
          <div className="cd-tech-intro">
            <span className="cd-kicker cd-kicker--light">TECHNOLOGY STACK</span>
            <h2 id="tech-heading" className="cd-tech-title">
              Modern Tools for Real-World Impact
            </h2>
          </div>

          <div className="cd-tech-marquee">
            <div className="cd-tech-track" role="list" aria-label="Technology stack">
              {[...techStack, ...techStack].map((item, index) => {
                const Icon = item.icon;
                const isDuplicate = index >= techStack.length;
                return (
                  <div
                    key={`${item.label}-${index}`}
                    className="cd-tech-tile"
                    role={isDuplicate ? undefined : "listitem"}
                    aria-hidden={isDuplicate ? "true" : undefined}
                    style={{ "--tech-brand": item.color }}
                    title={item.label}
                  >
                    <Icon className="cd-tech-icon" aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 09 & 10. COMPANY SNAPSHOT + BLOGS & INSIGHTS ================= */}
      <Suspense fallback={<div style={{ minHeight: "520px" }} aria-hidden="true" />}>
        <SnapshotBlogsSection prefersReducedMotion={prefersReducedMotion} />
      </Suspense>

      {/* ================= 11. FINAL CTA ================= */}
      <Suspense fallback={<div style={{ minHeight: "260px" }} aria-hidden="true" />}>
        <FinalCtaSection prefersReducedMotion={prefersReducedMotion} />
      </Suspense>
      </div>
    </LazyMotion>
  );
}
