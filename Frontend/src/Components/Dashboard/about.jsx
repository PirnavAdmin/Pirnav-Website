import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, LazyMotion, domAnimation, m } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useAboutLenis } from "./useAboutLenis";

gsap.registerPlugin(ScrollTrigger);

const MotionDiv = m.div;
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  Code2,
  Compass,
  Globe,
  Handshake,
  Layers,
  Lightbulb,
  Rocket,
  Search,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
  Zap,
} from "lucide-react";
import "./about.css";

import heroSculptureImg from "../../assets/about-hero-p-sculpture.jpg";
import introIllustrationImg from "../../assets/bento-services/software-development.jpg";
import workspaceImg from "../../assets/software-development/hero-workspace.jpg";
import qaImg from "../../assets/software-development/related-qa.jpg";
import cloudImg from "../../assets/bento-services/cloud-solutions.jpg";
import webMobileImg from "../../assets/bento-services/web-development.jpg";
import aiEnterpriseImg from "../../assets/hero/enterprise-hero-extracted.jpg";
import staffingImg from "../../assets/careers-hero-team.jpg";
import researchImg from "../../assets/research.jpg";
import creativeTeamImg from "../../assets/creative-team.jpg";

const capabilityStats = [
  { id: "projects", target: 10, suffix: "+", label: "Projects completed", icon: Layers },
  { id: "clients", target: 10, suffix: "+", label: "Clients supported", icon: Users },
  { id: "team", target: 100, suffix: "+", label: "Team members", icon: UserCheck },
  { id: "founded", staticValue: "2016", label: "Started in", icon: Calendar },
];

const valueCards = [
  {
    icon: Rocket,
    tone: "teal",
    title: "Build For Momentum",
    text: "We help teams move from idea to launch with clear planning and simple communication.",
  },
  {
    icon: ShieldCheck,
    tone: "warm",
    title: "Engineer With Confidence",
    text: "We keep quality and security in mind from the start.",
  },
  {
    icon: Handshake,
    tone: "teal",
    title: "Partner For The Long Run",
    text: "We stay with teams after launch with support, staffing and improvements.",
  },
];

const operatingModel = [
  {
    step: "01",
    icon: Search,
    title: "Discover",
    text: "We understand your needs, goals and project priorities.",
  },
  {
    step: "02",
    icon: Compass,
    title: "Design",
    text: "We plan the solution, team and process to fit your needs.",
  },
  {
    step: "03",
    icon: Code2,
    title: "Deliver",
    text: "We build in simple steps with clear progress and regular feedback.",
  },
  {
    step: "04",
    icon: BarChart3,
    title: "Scale",
    text: "We support growth with updates, maintenance and extra team support.",
  },
];

const focusAreas = [
  {
    id: "enterprise",
    label: "Enterprise Application Development",
    image: workspaceImg,
    alt: "Enterprise application engineering workstation",
    caption: "Custom enterprise systems engineered for reliability and scale.",
  },
  {
    id: "qa",
    label: "Automation Testing and QA",
    image: qaImg,
    alt: "Automated QA testing dashboard",
    caption: "Automated test suites and continuous quality verification.",
  },
  {
    id: "cloud",
    label: "Cloud and Platform Modernization",
    image: cloudImg,
    alt: "Cloud infrastructure and platform modernization",
    caption: "Resilient cloud architecture, migration and platform operations.",
  },
  {
    id: "web-mobile",
    label: "Mobile and Web Product Engineering",
    image: webMobileImg,
    alt: "Responsive web and mobile product interfaces",
    caption: "Responsive web platforms and native mobile applications.",
  },
  {
    id: "ai-ml",
    label: "AI & Machine Learning Solutions",
    image: aiEnterpriseImg,
    alt: "Intelligent software and analytics architecture",
    caption: "Practical AI workflows and data-driven automation.",
  },
  {
    id: "staffing",
    label: "Professional IT Staffing",
    image: staffingImg,
    alt: "Collaborative technology team workspace",
    caption: "Dedicated engineering, QA and platform specialists.",
  },
];

const strengthCards = [
  {
    id: "innovation",
    icon: Lightbulb,
    label: "Innovation",
    title: "We turn ideas into plans that teams can actually build.",
    text: "Good planning works best when it connects with timelines and real work.",
    image: workspaceImg,
    alt: "Software engineering workspace representing practical innovation",
  },
  {
    id: "insight",
    icon: TrendingUp,
    label: "Insight",
    title: "We use research and business needs to make better decisions.",
    text: "We turn findings into practical choices that support goals, timelines and delivery.",
    image: researchImg,
    alt: "Research and analytics charts representing business insight",
  },
  {
    id: "teamwork",
    icon: Zap,
    label: "Teamwork",
    title: "Our team brings development, testing, staffing and support together.",
    text: "This helps the work stay clear and smooth from scratch to finish.",
    image: creativeTeamImg,
    alt: "Cross-functional team collaborating around a shared workspace",
  },
];

function About() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const introRef = useRef(null);
  const snapshotRef = useRef(null);
  const valuesRef = useRef(null);
  const howWeWorkRef = useRef(null);
  const operatingModelRef = useRef(null);
  const strengthsRef = useRef(null);
  const ctaRef = useRef(null);
  const progressRef = useRef(null);
  const progressWrapRef = useRef(null);
  const spotlightRafRef = useRef(null);
  const [activeCapabilityIndex, setActiveCapabilityIndex] = useState(0);
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [isOperatingOffscreen, setIsOperatingOffscreen] = useState(false);
  const [isHeroOffscreen, setIsHeroOffscreen] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(() =>
    typeof document !== "undefined" ? document.visibilityState === "hidden" : false
  );

  const { prefersReducedMotion, scrollToElement } = useAboutLenis(
    progressRef,
    progressWrapRef
  );

  useLayoutEffect(() => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion) return undefined;

    let ctx = null;
    try {
      ctx = gsap.context(() => {
        const eyebrow = el.querySelector(".about-hero-eyebrow");
        const title = el.querySelector(".about-hero-title");
        const underlinePath = el.querySelector(".about-hero-underline-path");
        const desc = el.querySelector(".about-hero-text");
        const cta = el.querySelector(".about-hero-cta-wrap");
        const sculpture = el.querySelector(".about-hero-sculpture-img");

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

        if (title) {
          gsap.fromTo(
            title,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.58,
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

        if (desc) {
          gsap.fromTo(
            desc,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              delay: 0.2,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }

        if (cta) {
          gsap.fromTo(
            cta,
            { y: 10, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.46,
              delay: 0.28,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }

        if (sculpture) {
          gsap.fromTo(
            sculpture,
            { scale: 0.97, y: 10 },
            {
              scale: 1,
              y: 0,
              duration: 0.85,
              delay: 0.08,
              ease: "power3.out",
              clearProps: "transform",
            }
          );
        }
      }, heroRef);
    } catch {
      // Fail-safe: keep hero visible if GSAP fails
    }

    return () => ctx?.revert();
  }, [prefersReducedMotion]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroOffscreen(!entry.isIntersecting),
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

  useEffect(() => {
    const el = snapshotRef.current;
    if (!el || prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    let ctx = null;
    let hasRun = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasRun) return;
        hasRun = true;
        observer.disconnect();
        try {
          ctx = gsap.context(() => {
            const nodes = el.querySelectorAll("[data-ticker-target]");
            nodes.forEach((node) => {
              const target = Number(node.getAttribute("data-ticker-target") || 0);
              const suffix = node.getAttribute("data-ticker-suffix") || "";
              if (target <= 0) return;
              const counter = { val: 0 };
              gsap.to(counter, {
                val: target,
                duration: 1.0,
                ease: "power2.out",
                onUpdate: () => {
                  node.textContent = `${Math.round(counter.val)}${suffix}`;
                },
              });
            });
          }, snapshotRef);
        } catch {
          // Fail-safe: static values remain intact
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      ctx?.revert();
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    const el = operatingModelRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsOperatingOffscreen(!entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = operatingModelRef.current;
    if (
      !el ||
      prefersReducedMotion ||
      isOperatingOffscreen ||
      isTabHidden
    ) {
      return undefined;
    }

    let ctx = null;
    try {
      ctx = gsap.context(() => {
        const pulseDesktop = el.querySelector(".about-beam-pulse-desktop");
        const pulseMobile = el.querySelector(".about-beam-pulse-mobile");
        const tl = gsap.timeline({
          repeat: -1,
          defaults: { ease: "none" },
        });

        if (pulseDesktop) {
          tl.fromTo(
            pulseDesktop,
            { xPercent: -120 },
            { xPercent: 420, duration: 5.2 },
            0
          );
        }

        if (pulseMobile) {
          tl.fromTo(
            pulseMobile,
            { yPercent: -120 },
            { yPercent: 420, duration: 5.2 },
            0
          );
        }

        [0, 1, 2, 3].forEach((idx) => {
          tl.call(() => setActiveStageIndex(idx), null, idx * 1.25 + 0.25);
        });
      }, operatingModelRef);
    } catch {
      // Fail-safe: static beam and cards remain visible
    }

    return () => ctx?.revert();
  }, [prefersReducedMotion, isOperatingOffscreen, isTabHidden]);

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

  const activeCapability = focusAreas[activeCapabilityIndex] || focusAreas[0];

  const handleCapabilityKeyDown = useCallback((e) => {
    const count = focusAreas.length;
    let nextIndex = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIndex = (activeCapabilityIndex + 1) % count;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIndex = (activeCapabilityIndex - 1 + count) % count;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = count - 1;
    }
    if (nextIndex === null) return;
    e.preventDefault();
    setActiveCapabilityIndex(nextIndex);
    const nextTab = document.getElementById(
      `about-cap-tab-${focusAreas[nextIndex].id}`
    );
    nextTab?.focus();
  }, [activeCapabilityIndex]);

  useLayoutEffect(() => {
    const rootEl = pageRef.current;
    if (!rootEl || prefersReducedMotion) return undefined;

    let ctx = null;
    try {
      ctx = gsap.context(() => {
        if (introRef.current) {
          const media = introRef.current.querySelector(".about-intro-media");
          const heading = introRef.current.querySelector(".about-intro-main h2");
          const desc = introRef.current.querySelector(".about-intro-main > p");
          const notes = introRef.current.querySelectorAll(".about-mini-note");

          if (media) {
            gsap.fromTo(
              media,
              { opacity: 0, clipPath: "inset(0 0 8% 0 round 16px)" },
              {
                opacity: 1,
                clipPath: "inset(0 0 0% 0 round 16px)",
                duration: 0.6,
                ease: "power3.out",
                clearProps: "opacity,clipPath",
                scrollTrigger: { trigger: introRef.current, start: "top 86%", once: true },
              }
            );
          }

          if (heading || desc) {
            gsap.fromTo(
              [heading, desc].filter(Boolean),
              { y: 16, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.52,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: { trigger: introRef.current, start: "top 86%", once: true },
              }
            );
          }

          if (notes.length) {
            gsap.fromTo(
              notes,
              { y: 12, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.48,
                stagger: 0.08,
                delay: 0.14,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: { trigger: introRef.current, start: "top 84%", once: true },
              }
            );
          }
        }

        if (snapshotRef.current) {
          gsap.fromTo(
            snapshotRef.current,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: snapshotRef.current, start: "top 88%", once: true },
            }
          );
        }

        if (valuesRef.current) {
          const vHead = valuesRef.current.querySelector(".about-values-header");
          const vCards = valuesRef.current.querySelectorAll(".about-value-card-wrap");
          if (vHead) {
            gsap.fromTo(
              vHead,
              { y: 14, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.48,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: { trigger: valuesRef.current, start: "top 86%", once: true },
              }
            );
          }
          if (vCards.length) {
            gsap.fromTo(
              vCards,
              { y: 16, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: { trigger: valuesRef.current, start: "top 85%", once: true },
              }
            );
          }
        }

        if (howWeWorkRef.current) {
          const hCopy = howWeWorkRef.current.querySelector(".about-operating-copy");
          const hVisual = howWeWorkRef.current.querySelector(".about-operating-visual");
          const targets = [hCopy, hVisual].filter(Boolean);
          if (targets.length) {
            gsap.fromTo(
              targets,
              { y: 16, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                stagger: 0.1,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: { trigger: howWeWorkRef.current, start: "top 86%", once: true },
              }
            );
          }
        }

        if (operatingModelRef.current) {
          const opHead = operatingModelRef.current.querySelector(".about-timeline-header");
          const opCards = operatingModelRef.current.querySelectorAll(".about-timeline-card-wrap");
          if (opHead) {
            gsap.fromTo(
              opHead,
              { y: 14, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: { trigger: operatingModelRef.current, start: "top 86%", once: true },
              }
            );
          }
          if (opCards.length) {
            gsap.fromTo(
              opCards,
              { y: 16, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: { trigger: operatingModelRef.current, start: "top 84%", once: true },
              }
            );
          }
        }

        if (strengthsRef.current) {
          const sHead = strengthsRef.current.querySelector(".about-feature-header");
          const sCards = strengthsRef.current.querySelectorAll(".about-feature-card-wrap");
          if (sHead) {
            gsap.fromTo(
              sHead,
              { y: 14, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.48,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: { trigger: strengthsRef.current, start: "top 86%", once: true },
              }
            );
          }
          if (sCards.length) {
            gsap.fromTo(
              sCards,
              { y: 16, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: { trigger: strengthsRef.current, start: "top 85%", once: true },
              }
            );
          }
        }

        if (ctaRef.current) {
          const ctaShell = ctaRef.current.querySelector(".about-cta-shell");
          if (ctaShell) {
            gsap.fromTo(
              ctaShell,
              { y: 16, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.55,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: { trigger: ctaRef.current, start: "top 88%", once: true },
              }
            );
          }
        }
      }, pageRef);
    } catch {
      // Fail-safe: keep sections visible if ScrollTrigger throws
    }

    return () => ctx?.revert();
  }, [prefersReducedMotion]);

  const handleScrollToIntro = () => {
    scrollToElement(introRef.current);
  };

  return (
    <LazyMotion features={domAnimation}>
      <div ref={pageRef} className="about-page">
      <div
        ref={progressWrapRef}
        className="about-scroll-progress-wrap"
        aria-hidden="true"
      >
        <div ref={progressRef} className="about-scroll-progress-bar" />
      </div>
      <section
        ref={heroRef}
        className={`about-hero-section ${isHeroOffscreen ? "is-hero-offscreen" : ""} ${isTabHidden ? "is-tab-hidden" : ""}`}
        aria-label="Who We Are"
      >
        <div className="about-hero-overlay" aria-hidden="true" />
        <div className="about-hero-inner">
          <div className="about-hero-copy">
            <div className="about-hero-eyebrow">
              <span className="about-hero-eyebrow-bar" aria-hidden="true" />
              <span>WHO WE ARE</span>
            </div>

            <h1 className="about-hero-title">
              Technology partnerships that keep{" "}
              <span className="about-hero-highlight">
                business moving.
                <svg
                  className="about-hero-underline"
                  viewBox="0 0 260 14"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    className="about-hero-underline-path"
                    d="M4,10 Q130,1 256,8"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="260"
                  />
                </svg>
              </span>
            </h1>

            <p className="about-hero-text">
              Pirnav Software Solutions helps businesses build, launch and
              improve digital systems with the right team and simple support.
            </p>

            <div className="about-hero-cta-wrap">
              <button
                type="button"
                className="about-hero-cta-btn"
                onClick={handleScrollToIntro}
              >
                <span>Get to Know Pirnav</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="about-hero-visual" aria-hidden="true">
            <div className="about-hero-sculpture-aura" />
            <div className="about-hero-stage">
              <img
                src={heroSculptureImg}
                alt=""
                width={1344}
                height={756}
                className="about-hero-sculpture-img"
                decoding="sync"
                fetchPriority="high"
              />
              {!prefersReducedMotion && (
                <div className="about-hero-glass-sweep" aria-hidden="true" />
              )}
            </div>
          </div>
        </div>
      </section>

      <section
        id="about-pirnav-intro"
        ref={introRef}
        className="about-intro-section"
        aria-labelledby="about-intro-heading"
      >
        <div className="about-intro-media">
          <img
            src={introIllustrationImg}
            alt="Enterprise software engineering and digital delivery illustration"
            width={1024}
            height={576}
            className="about-intro-img"
            loading="lazy"
            decoding="async"
          />
          <div className="about-intro-badge">
            <span className="about-intro-badge-icon" aria-hidden="true">
              <Users size={16} />
            </span>
            <span className="about-intro-badge-text">A Technology Partner</span>
            <CheckCircle2
              size={16}
              className="about-intro-badge-check"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="about-intro-main">
          <span className="about-section-label">About PIRNAV</span>
          <h2 id="about-intro-heading">
            Simple IT support for businesses that want steady growth.
          </h2>
          <p>
            From development and testing to staffing and support, we help teams
            move faster and work with more confidence.
          </p>

          <div className="about-intro-notes">
            <div className="about-mini-note">
              <span className="about-mini-note-icon" aria-hidden="true">
                <Globe size={18} />
              </span>
              <span>
                Pirnav team focusing on practical business technology support
              </span>
            </div>
            <div className="about-mini-note">
              <span className="about-mini-note-icon" aria-hidden="true">
                <Users size={18} />
              </span>
              <span>Teams for development, platform work and support</span>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={snapshotRef}
        className="about-snapshot-strip"
        aria-label="Company Snapshot"
      >
        <div className="about-snapshot-head">
          <span className="about-snapshot-eyebrow">OUR COMPANY SNAPSHOT</span>
          <h2>A quick look at Pirnav today.</h2>
        </div>

        <div className="about-snapshot-metrics">
          {capabilityStats.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.label} className="about-snapshot-item">
                <span className="about-snapshot-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                {item.staticValue ? (
                  <strong className="about-snapshot-value">
                    {item.staticValue}
                  </strong>
                ) : (
                  <strong
                    className="about-snapshot-value"
                    data-ticker-target={item.target}
                    data-ticker-suffix={item.suffix}
                  >
                    {item.target}
                    {item.suffix}
                  </strong>
                )}
                <span className="about-snapshot-label">{item.label}</span>
              </article>
            );
          })}
        </div>
      </section>

      <section
        ref={valuesRef}
        className="about-values-section"
        aria-labelledby="about-values-heading"
      >
        <div className="about-values-header">
          <span className="about-section-label">What Shapes Our Work</span>
          <h2 id="about-values-heading">
            Our values support real work and simple progress.
          </h2>
        </div>

        <div className="about-values-grid">
          {valueCards.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="about-value-card-wrap">
                <article
                  className={`about-value-card about-value-card--${item.tone} about-spotlight-card`}
                  onPointerMove={handleCardPointerMove}
                  onPointerLeave={handleCardPointerLeave}
                >
                  <span className="about-value-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </div>
            );
          })}
        </div>
      </section>

      <section
        ref={howWeWorkRef}
        className="about-operating-section"
        aria-labelledby="about-how-heading"
      >
        <div className="about-operating-copy">
          <span className="about-section-label">How We Work</span>
          <h2 id="about-how-heading">
            A simple work model that helps teams move forward.
          </h2>
          <p>
            We use clear planning, steady work and simple communication from start to support.
          </p>

          <div
            className="about-focus-list"
            role="tablist"
            aria-label="PIRNAV capabilities"
            onKeyDown={handleCapabilityKeyDown}
          >
            {focusAreas.map((item, idx) => {
              const isSelected = idx === activeCapabilityIndex;
              return (
                <button
                  key={item.id}
                  id={`about-cap-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="about-capability-panel"
                  tabIndex={isSelected ? 0 : -1}
                  className={`about-focus-pill ${isSelected ? "is-active" : ""}`}
                  onClick={() => setActiveCapabilityIndex(idx)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="about-operating-visual">
          <div
            id="about-capability-panel"
            className="about-capability-stage"
            role="tabpanel"
            aria-labelledby={`about-cap-tab-${activeCapability.id}`}
            tabIndex={0}
          >
            <AnimatePresence mode="wait" initial={false}>
              <MotionDiv
                key={activeCapability.id}
                className="about-capability-frame"
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: "easeOut" }}
              >
                <img
                  src={activeCapability.image}
                  alt={activeCapability.alt}
                  loading="lazy"
                  className="about-capability-img"
                  decoding="async"
                />
                <div className="about-capability-caption">
                  <span className="about-capability-badge">
                    {activeCapability.label}
                  </span>
                  <p>{activeCapability.caption}</p>
                </div>
              </MotionDiv>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section
        ref={operatingModelRef}
        className={`about-timeline-section ${isOperatingOffscreen || isTabHidden ? "is-beam-paused" : ""}`}
        aria-labelledby="about-operating-heading"
      >
        <div className="about-timeline-inner">
          <div className="about-timeline-header">
            <span className="about-timeline-eyebrow">OPERATING MODEL</span>
            <h2 id="about-operating-heading">
              How we turn needs into useful results.
            </h2>
          </div>

          <div className="about-timeline-stage">
            <div className="about-beam-track-desktop" aria-hidden="true">
              <span className="about-beam-base" />
              {!prefersReducedMotion && (
                <span className="about-beam-pulse-desktop" />
              )}
            </div>
            <div className="about-beam-track-mobile" aria-hidden="true">
              <span className="about-beam-base-mobile" />
              {!prefersReducedMotion && (
                <span className="about-beam-pulse-mobile" />
              )}
            </div>

            <div className="about-timeline-grid">
              {operatingModel.map((item, idx) => {
                const Icon = item.icon;
                const isLit = !prefersReducedMotion && idx === activeStageIndex;

                return (
                  <div key={item.step} className="about-timeline-card-wrap">
                    <article
                      className={`about-timeline-card ${isLit ? "is-beam-active" : ""}`}
                    >
                      <div className="about-timeline-card-top">
                        <span className="about-timeline-corner-icon" aria-hidden="true">
                          <Icon size={18} strokeWidth={2} />
                        </span>
                        <span className="about-timeline-step">{item.step}</span>
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        ref={strengthsRef}
        className="about-feature-showcase"
        aria-labelledby="about-strengths-heading"
      >
        <div className="about-feature-header">
          <span className="about-section-label">Built Around Capability</span>
          <h2 id="about-strengths-heading">
            Three strengths that help us do good work.
          </h2>
        </div>

        <div className="about-feature-grid">
          {strengthCards.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.id} className="about-feature-card-wrap">
                <article
                  className="about-feature-card about-spotlight-card"
                  onPointerMove={handleCardPointerMove}
                  onPointerLeave={handleCardPointerLeave}
                >
                  <div className="about-feature-thumb">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="about-feature-copy">
                    <span className="about-feature-kicker">
                      <Icon size={15} strokeWidth={2.2} aria-hidden="true" />
                      {item.label}
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </section>

      <section
        ref={ctaRef}
        className="about-cta-section"
        aria-labelledby="about-cta-heading"
      >
        <div className="about-cta-shell">
          <svg
            className="about-cta-wave"
            viewBox="0 0 1200 220"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M360,190 C540,115 720,210 920,120 C1040,65 1130,85 1220,40"
              fill="none"
              stroke="rgba(45, 212, 191, 0.35)"
              strokeWidth="2"
              strokeDasharray="3 7"
            />
            <path
              d="M420,210 C610,145 780,220 980,140 C1080,100 1150,120 1220,85"
              fill="none"
              stroke="rgba(56, 189, 248, 0.24)"
              strokeWidth="1.6"
              strokeDasharray="2 6"
            />
          </svg>

          <div className="about-cta-copy">
            <h2 id="about-cta-heading">Build better with Pirnav.</h2>
            <p>
              Whether you need a dedicated build partner, a stronger QA motion,
              or scalable staffing support, we can help you move with more
              clarity and confidence.
            </p>
          </div>

          <Link to="/contact#get-in-touch" className="about-cta-link">
            <span>Talk to Pirnav</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      </div>
    </LazyMotion>
  );
}

export default About;
