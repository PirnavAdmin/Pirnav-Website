import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Cloud, Code2, Globe, Smartphone } from "lucide-react";
import { SERVICES_CATALOG } from "../Services/servicesCatalog";
import softwareImg from "../../assets/bento-services/software-development.jpg";
import webImg from "../../assets/bento-services/web-development.jpg";
import mobileImg from "../../assets/bento-services/mobile-app-development.jpg";
import cloudImg from "../../assets/bento-services/cloud-solutions.jpg";

gsap.registerPlugin(ScrollTrigger);

const FEATURED_SLUGS = [
  "software-development",
  "web-development",
  "mobile-app-development",
  "cloud-solutions",
];

const ICON_MAP = {
  Code2,
  Globe,
  Smartphone,
  Cloud,
};

const VISUAL_ASSETS = {
  "software-development": {
    src: softwareImg,
    alt: "Layered 3D code editor and software architecture visual",
  },
  "web-development": {
    src: webImg,
    alt: "Floating 3D browser and responsive web layout visual",
  },
  "mobile-app-development": {
    src: mobileImg,
    alt: "3D smartphone mockup with mobile application interface visual",
  },
  "cloud-solutions": {
    src: cloudImg,
    alt: "3D cloud infrastructure with connected servers and data paths",
  },
};

export default function FeaturedServicesBento({ prefersReducedMotion = false }) {
  const sectionRef = useRef(null);
  const rafMapRef = useRef(new Map());
  const [isInView, setIsInView] = useState(false);

  const featuredServices = FEATURED_SLUGS.map((slug) =>
    SERVICES_CATALOG.find((item) => item.slug === slug)
  ).filter(Boolean);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.12 }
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
        const maskHeading = el.querySelector(".cd-bento-mask-inner");
        const introItems = el.querySelectorAll(".cd-bento-intro-reveal");
        const cards = el.querySelectorAll(".cd-bento-card");
        const mediaWraps = el.querySelectorAll(".cd-bento-media-wrap");
        const footerCta = el.querySelector(".cd-bento-footer-reveal");

        if (maskHeading) {
          gsap.fromTo(
            maskHeading,
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 0.7,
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

        gsap.fromTo(
          cards,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.58,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el.querySelector(".cd-bento-grid"),
              start: "top 84%",
              once: true,
            },
          }
        );

        if (mediaWraps.length) {
          gsap.fromTo(
            mediaWraps,
            { clipPath: "inset(8% 0% 8% 0% round 12px)" },
            {
              clipPath: "inset(0% 0% 0% 0% round 12px)",
              duration: 0.7,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: el.querySelector(".cd-bento-grid"),
                start: "top 84%",
                once: true,
              },
            }
          );
        }

        if (footerCta) {
          gsap.fromTo(
            footerCta,
            { y: 18, opacity: 0 },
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
      });

      mm.add("(min-width: 769px)", () => {
        const visuals = el.querySelectorAll(".cd-bento-visual-stage");
        visuals.forEach((vis) => {
          gsap.fromTo(
            vis,
            { y: 7 },
            {
              y: -7,
              ease: "none",
              scrollTrigger: {
                trigger: vis,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        });
      });
    } catch {
      // Fail-safe: keep cards visible if GSAP fails
    }

    return () => mm?.revert();
  }, [prefersReducedMotion]);

  const handleCardPointerMove = useCallback(
    (event, slug) => {
      if (prefersReducedMotion) return;
      if (window.matchMedia?.("(pointer: coarse)")?.matches) return;

      const card = event.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rx = ((y / rect.height - 0.5) * -4.5).toFixed(2);
      const ry = ((x / rect.width - 0.5) * 4.5).toFixed(2);

      const pending = rafMapRef.current.get(slug);
      if (pending) cancelAnimationFrame(pending);

      const rafId = requestAnimationFrame(() => {
        card.style.setProperty("--mx", `${x.toFixed(1)}px`);
        card.style.setProperty("--my", `${y.toFixed(1)}px`);
        card.style.setProperty("--rx", `${rx}deg`);
        card.style.setProperty("--ry", `${ry}deg`);
      });
      rafMapRef.current.set(slug, rafId);
    },
    [prefersReducedMotion]
  );

  const handleCardPointerLeave = useCallback((event, slug) => {
    const pending = rafMapRef.current.get(slug);
    if (pending) cancelAnimationFrame(pending);
    const card = event.currentTarget;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  }, []);

  const isAnimating = isInView && !prefersReducedMotion;

  return (
    <section
      id="cd-services"
      ref={sectionRef}
      className="cd-section cd-bento-section"
      aria-labelledby="cd-services-heading"
    >
      <div className="cd-container">
        <div className="cd-bento-header">
          <div className="cd-bento-header-copy">
            <span className="cd-eyebrow cd-bento-intro-reveal">OUR SERVICES</span>
            <h2 id="cd-services-heading" className="cd-section-title cd-bento-mask-wrap">
              <span className="cd-bento-mask-inner">End-to-End Technology Services</span>
            </h2>
            <p className="cd-section-lead cd-bento-intro-reveal">
              From custom software to cloud and enterprise platforms, we deliver the right
              solutions for your business.
            </p>
          </div>
        </div>

        <div className="cd-bento-grid">
          {featuredServices.map((service) => {
            const Icon = ICON_MAP[service.iconName] || Code2;
            const visual = VISUAL_ASSETS[service.slug];
            const isDark =
              service.slug === "software-development" ||
              service.slug === "cloud-solutions";

            return (
              <Link
                key={service.slug}
                to={service.detailRoute}
                className={`cd-bento-card${isDark ? " is-dark" : ""}`}
                onPointerMove={(e) => handleCardPointerMove(e, service.slug)}
                onPointerLeave={(e) => handleCardPointerLeave(e, service.slug)}
              >
                <span className="cd-bento-spotlight" aria-hidden="true" />
                <span className="cd-bento-border-glow" aria-hidden="true" />

                <div
                  className={`cd-bento-visual-stage${isAnimating ? " is-animating" : ""}`}
                  aria-hidden="true"
                >
                  {visual && (
                    <div className="cd-bento-media-wrap">
                      <img
                        src={visual.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="cd-bento-media-img"
                      />
                      <span className="cd-bento-media-sheen" />
                    </div>
                  )}
                </div>

                <div className="cd-bento-card-body">
                  <div className="cd-bento-card-top">
                    <span className="cd-bento-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <span className="cd-bento-cat">{service.categoryLabel}</span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <span className="cd-bento-cta">
                    <span>Explore {service.title}</span>
                    <ArrowRight size={15} className="cd-bento-cta-arrow" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="cd-bento-footer cd-bento-footer-reveal">
          <Link to="/services" className="cd-bento-view-all cd-arrow-cta">
            <span>View All Services</span>
            <ArrowRight size={16} className="cd-arrow-icon" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
