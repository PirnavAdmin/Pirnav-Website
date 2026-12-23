import { useEffect, useId, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Layers, Rocket, Search } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const APPROACH_STAGES = [
  {
    number: "01",
    title: "Business Discovery",
    description: "Understand goals, needs and key priorities.",
    icon: Search,
  },
  {
    number: "02",
    title: "Rapid Planning",
    description: "Set the scope, timeline and next steps.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Build & Validate",
    description: "Build, test and improve the solution.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Scalable Delivery",
    description: "Launch with support and room to grow.",
    icon: Rocket,
  },
];

const STAGE_INTERVAL_MS = 2800;
const MotionLinearGradient = motion.linearGradient;

export default function ApproachJourney({ prefersReducedMotion = false }) {
  const sectionRef = useRef(null);
  const resumeTimerRef = useRef(null);
  const beamId = useId().replace(/:/g, "");

  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isPausedByUser, setIsPausedByUser] = useState(false);

  // Pause continuous animations & progression when off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Sequential GSAP entrance & desktop scroll-linked depth
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion) return undefined;

    let mm = null;
    try {
      mm = gsap.matchMedia();

      mm.add("(min-width: 1px)", () => {
        const items = el.querySelectorAll(".cd-journey-reveal");
        const icons = el.querySelectorAll(".cd-journey-icon");

        gsap.fromTo(
          items,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              once: true,
            },
          }
        );

        if (icons.length) {
          gsap.fromTo(
            icons,
            { scale: 0.78, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.5,
              stagger: 0.1,
              ease: "back.out(1.4)",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 80%",
                once: true,
              },
            }
          );
        }
      });

      mm.add("(min-width: 769px)", () => {
        const grid = el.querySelector(".cd-journey-grid");
        const beamSvg = el.querySelector(".cd-journey-beam-svg");

        if (beamSvg) {
          gsap.fromTo(
            beamSvg,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                end: "top 42%",
                scrub: 0.45,
              },
            }
          );
        }

        if (grid) {
          gsap.fromTo(
            grid,
            { y: 12 },
            {
              y: -10,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.75,
              },
            }
          );
        }
      });
    } catch {
      // Fail-safe: keep stages visible if GSAP fails
    }

    return () => mm?.revert();
  }, [prefersReducedMotion]);

  // Automatic sequential stage progression
  useEffect(() => {
    if (!isInView || isPausedByUser || prefersReducedMotion) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % APPROACH_STAGES.length);
    }, STAGE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isInView, isPausedByUser, prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const handleSelectStage = (index) => {
    setActiveIndex(index);
    setIsPausedByUser(true);
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPausedByUser(false);
    }, 4500);
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (index + 1) % APPROACH_STAGES.length;
      handleSelectStage(next);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (index - 1 + APPROACH_STAGES.length) % APPROACH_STAGES.length;
      handleSelectStage(prev);
    }
  };

  const progressRatio = activeIndex / (APPROACH_STAGES.length - 1);
  const animateBeam = isInView && !prefersReducedMotion;

  return (
    <section
      className="cd-journey-section"
      ref={sectionRef}
      aria-labelledby="home-approach-heading"
    >
      <div className="cd-journey-ambient" aria-hidden="true" />

      <div className="cd-container cd-journey-container">
        <div className="cd-journey-header cd-journey-reveal">
          <span className="cd-kicker cd-kicker--light">OUR APPROACH</span>
          <h2 id="home-approach-heading" className="cd-section-title cd-section-title--light">
            Our Simple Approach to IT Delivery
          </h2>
          <p className="cd-journey-lead">
            A proven, focused and collaborative process that turns your
            business goals into reliable technology solutions.
          </p>
        </div>

        <div
          className="cd-journey-stage-wrap"
          onMouseLeave={() => setIsPausedByUser(false)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setIsPausedByUser(false);
            }
          }}
        >
          {/* Desktop Horizontal SVG Animated Beam */}
          <svg
            className="cd-journey-beam-svg"
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`beam-base-${beamId}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(109, 199, 211, 0.14)" />
                <stop offset="50%" stopColor="rgba(34, 211, 238, 0.28)" />
                <stop offset="100%" stopColor="rgba(109, 199, 211, 0.14)" />
              </linearGradient>

              <MotionLinearGradient
                id={`beam-pulse-${beamId}`}
                gradientUnits="userSpaceOnUse"
                initial={{ x1: -180, x2: 0, y1: 0, y2: 0 }}
                animate={
                  animateBeam
                    ? { x1: [-180, 1020], x2: [0, 1200] }
                    : { x1: 0, x2: 180 }
                }
                transition={
                  animateBeam
                    ? {
                        duration: 3.4,
                        ease: "linear",
                        repeat: Infinity,
                        repeatDelay: 0.4,
                      }
                    : { duration: 0 }
                }
              >
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
                <stop offset="40%" stopColor="#22d3ee" stopOpacity="0.95" />
                <stop offset="65%" stopColor="#6dc7d3" stopOpacity="1" />
                <stop offset="100%" stopColor="#0b7286" stopOpacity="0" />
              </MotionLinearGradient>
            </defs>

            {/* Connecting curved conduit across all 4 platforms */}
            <path
              d="M 125 60 C 210 26, 290 94, 375 60 C 460 26, 540 94, 625 60 C 710 26, 790 94, 875 60"
              fill="none"
              stroke={`url(#beam-base-${beamId})`}
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Active progress highlight along path */}
            <path
              d="M 125 60 C 210 26, 290 94, 375 60 C 460 26, 540 94, 625 60 C 710 26, 790 94, 875 60"
              fill="none"
              stroke="rgba(34, 211, 238, 0.55)"
              strokeWidth="2.5"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray={`${Math.max(0.04, progressRatio)} 1`}
              style={{ transition: prefersReducedMotion ? "none" : "stroke-dasharray 0.45s ease" }}
            />

            {/* Traveling Animated Beam Light Pulse */}
            <path
              d="M 125 60 C 210 26, 290 94, 375 60 C 460 26, 540 94, 625 60 C 710 26, 790 94, 875 60"
              fill="none"
              stroke={`url(#beam-pulse-${beamId})`}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Four 3D Floating Stage Platforms */}
          <div className="cd-journey-grid" role="tablist" aria-label="IT Delivery Approach Stages">
            {APPROACH_STAGES.map((stage, index) => {
              const Icon = stage.icon;
              const isActive = index === activeIndex;
              const isPassed = index <= activeIndex;

              return (
                <div key={stage.number} className="cd-journey-slot cd-journey-reveal">
                  {index > 0 && (
                    <span
                      className={`cd-journey-vbeam${isPassed ? " is-lit" : ""}`}
                      aria-hidden="true"
                    />
                  )}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`cd-journey-platform${isActive ? " is-active" : ""}${
                      isPassed ? " is-passed" : ""
                    }`}
                    onMouseEnter={() => handleSelectStage(index)}
                    onFocus={() => handleSelectStage(index)}
                    onClick={() => handleSelectStage(index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                  >
                    <span className="cd-journey-platform-base" aria-hidden="true" />
                    <div className="cd-journey-platform-top">
                      <span className="cd-journey-node-icon" aria-hidden="true">
                        <Icon size={20} />
                      </span>
                      <span className="cd-journey-stage-num">{stage.number}</span>
                    </div>
                    <h3 className="cd-journey-stage-title">{stage.title}</h3>
                    <p className="cd-journey-stage-desc">{stage.description}</p>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
