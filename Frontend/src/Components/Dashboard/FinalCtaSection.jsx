import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MagneticButton from "./MagneticButton.jsx";

gsap.registerPlugin(ScrollTrigger);

const MotionLinearGradient = motion.linearGradient;

export default function FinalCtaSection({ prefersReducedMotion = false }) {
  const sectionRef = useRef(null);
  const rafRef = useRef(null);
  const gradId = useId().replace(/:/g, "");
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion) return undefined;

    let mm = null;
    try {
      mm = gsap.matchMedia();

      mm.add("(min-width: 1px)", () => {
        const heading = el.querySelector(".cd-final-cta-heading-inner");
        const lead = el.querySelector(".cd-final-cta-copy p");
        const action = el.querySelector(".cd-final-cta-action");

        if (heading) {
          gsap.fromTo(
            heading,
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 0.72,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        if (lead) {
          gsap.fromTo(
            lead,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.58,
              delay: 0.12,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            }
          );
        }

        if (action) {
          gsap.fromTo(
            action,
            { scale: 0.92, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.55,
              delay: 0.18,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            }
          );
        }
      });

      mm.add("(min-width: 769px)", () => {
        const beams = el.querySelector(".cd-final-cta-beams");
        if (beams) {
          gsap.fromTo(
            beams,
            { y: 12 },
            {
              y: -12,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        }
      });
    } catch {
      // Fail-safe: keep Final CTA visible if GSAP fails
    }

    return () => mm?.revert();
  }, [prefersReducedMotion]);

  const handlePointerMove = useCallback(
    (event) => {
      if (prefersReducedMotion) return;
      if (window.matchMedia?.("(pointer: coarse)")?.matches) return;

      const card = event.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        card.style.setProperty("--cta-mx", `${x.toFixed(1)}px`);
        card.style.setProperty("--cta-my", `${y.toFixed(1)}px`);
      });
    },
    [prefersReducedMotion]
  );

  const isAnimating = isInView && !prefersReducedMotion;

  return (
    <section
      ref={sectionRef}
      className="cd-final-cta-wrap"
      aria-labelledby="home-cta-heading"
    >
      <div className="cd-container">
        <div
          className={`cd-final-cta${isAnimating ? " is-animating" : ""}`}
          onPointerMove={handlePointerMove}
        >
          <span className="cd-final-cta-gradient" aria-hidden="true" />
          <span className="cd-final-cta-cursor-glow" aria-hidden="true" />

          <svg
            className="cd-final-cta-beams"
            viewBox="0 0 1200 260"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <MotionLinearGradient
                id={`cta-beam-${gradId}`}
                gradientUnits="userSpaceOnUse"
                initial={{ x1: -260, x2: 40, y1: 0, y2: 0 }}
                animate={
                  isAnimating
                    ? { x1: [-260, 1220], x2: [40, 1520] }
                    : { x1: 200, x2: 520 }
                }
                transition={
                  isAnimating
                    ? { duration: 4.5, ease: "linear", repeat: Infinity }
                    : { duration: 0 }
                }
              >
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
                <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#6dc7d3" stopOpacity="0" />
              </MotionLinearGradient>
            </defs>
            <path
              d="M -40 210 C 260 120, 560 250, 1240 60"
              stroke="rgba(109, 199, 211, 0.14)"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M -40 210 C 260 120, 560 250, 1240 60"
              stroke={`url(#cta-beam-${gradId})`}
              strokeWidth="2.2"
              fill="none"
            />
            <path
              d="M -40 70 C 360 180, 740 40, 1240 190"
              stroke="rgba(109, 199, 211, 0.12)"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M -40 70 C 360 180, 740 40, 1240 190"
              stroke={`url(#cta-beam-${gradId})`}
              strokeWidth="2"
              fill="none"
            />
          </svg>

          <div className="cd-final-cta-copy">
            <h2 id="home-cta-heading" className="cd-final-cta-heading-wrap">
              <span className="cd-final-cta-heading-inner">Start Your Next Build.</span>
            </h2>
            <p>
              Reliable IT services with fast support. Work with a team that supports
              development, cloud, testing and staffing.
            </p>
          </div>

          <div className="cd-final-cta-action">
            <MagneticButton>
              <Link to="/contact#get-in-touch" className="cd-btn-white cd-arrow-cta">
                <span>Get in Touch</span>
                <ArrowRight size={16} className="cd-arrow-icon" aria-hidden="true" />
              </Link>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
