import React, { useLayoutEffect, useRef } from "react";
import { Boxes, Globe, Layers } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FeaturedProductCarousel from "./FeaturedProductCarousel";

gsap.registerPlugin(ScrollTrigger);

export default function ProductsHero({
  totalProducts,
  livePlatforms,
  industriesServed,
  featuredProducts,
  onExploreProduct,
}) {
  const stats = [
    {
      id: "total-products",
      icon: Boxes,
      value: `${totalProducts}`,
      label: "Products",
    },
    {
      id: "live-platforms",
      icon: Globe,
      value: `${livePlatforms}`,
      label: "Live Platforms",
    },
    {
      id: "industries",
      icon: Layers,
      value: `${industriesServed}`,
      label: "Industries",
    },
  ].filter((stat) => Number(stat.value) > 0);

  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const el = heroRef.current;
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    if (!el || prefersReducedMotion) return undefined;

    let ctx = null;
    try {
      ctx = gsap.context(() => {
        const titleInner = el.querySelector(".prod-hero-title-inner");
        const reveals = el.querySelectorAll(".prod-hero-reveal");
        const statValues = el.querySelectorAll(".prod-stat-value");
        const waves = el.querySelector(".prod-hero-waves");
        const showcase = el.querySelector(".prod-hero-parallax-wrap");

        if (titleInner) {
          gsap.fromTo(
            titleInner,
            { yPercent: 100, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.65,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }

        if (reveals.length) {
          gsap.fromTo(
            reveals,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.08,
              delay: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }

        statValues.forEach((node) => {
          const target = Number(node.getAttribute("data-target") || 0);
          if (target > 0) {
            const counter = { val: 0 };
            gsap.to(counter, {
              val: target,
              duration: 0.9,
              delay: 0.2,
              ease: "power2.out",
              onUpdate: () => {
                node.textContent = String(Math.round(counter.val));
              },
            });
          }
        });

        if (waves) {
          gsap.to(waves, {
            y: 32,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        }

        if (showcase) {
          gsap.to(showcase, {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        }
      }, heroRef);
    } catch {
      // Fail-safe: keep hero visible if GSAP fails
    }

    return () => ctx?.revert();
  }, []);

  return (
    <section ref={heroRef} className="prod-hero" aria-label="Our Products">
      <div className="prod-hero-glow prod-hero-glow-left" aria-hidden="true" />
      <div className="prod-hero-glow prod-hero-glow-right" aria-hidden="true" />

      <svg
        className="prod-hero-waves"
        viewBox="0 0 1440 340"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,295 C260,220 520,335 840,250 C1120,175 1290,235 1440,180 L1440,340 L0,340 Z"
          fill="rgba(0, 184, 176, 0.08)"
        />
        <path
          d="M0,255 Q360,175 720,250 T1440,155"
          fill="none"
          stroke="rgba(0, 184, 176, 0.28)"
          strokeWidth="1.5"
        />
        <path
          d="M320,330 Q680,190 1080,290 T1440,210"
          fill="none"
          stroke="rgba(105, 199, 211, 0.18)"
          strokeWidth="1.5"
          strokeDasharray="3 7"
        />
      </svg>

      <div className="prod-container prod-hero-inner">
        <div className="prod-hero-copy">
          <div className="prod-eyebrow prod-hero-reveal">
            <span>OUR PRODUCTS</span>
            <span className="prod-eyebrow-line" aria-hidden="true" />
          </div>

          <h1 className="prod-hero-title" style={{ overflow: "hidden" }}>
            <span className="prod-hero-title-inner" style={{ display: "inline-block" }}>
              A Growing Suite of
              <br />
              Enterprise{" "}
              <span className="prod-hero-highlight">
                Solutions
                <svg
                  className="prod-hero-underline"
                  viewBox="0 0 220 14"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4,10 Q110,1 216,9"
                    fill="none"
                    stroke="#FFB020"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p className="prod-hero-desc prod-hero-reveal">
            A diverse portfolio of business products designed to streamline
            operations, enhance productivity and drive digital transformation.
          </p>

          {stats.length > 0 && (
            <div className="prod-hero-stats prod-hero-reveal" aria-label="Product portfolio overview">
              {stats.map((stat) => {
                const StatIcon = stat.icon;
                return (
                  <div key={stat.id} className="prod-stat-item">
                    <span className="prod-stat-icon" aria-hidden="true">
                      <StatIcon size={20} strokeWidth={1.8} />
                    </span>
                    <div className="prod-stat-text">
                      <strong className="prod-stat-value" data-target={stat.value}>
                        {stat.value}
                      </strong>
                      <span>{stat.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="prod-hero-showcase">
          <div className="prod-hero-parallax-wrap">
            <FeaturedProductCarousel
              products={featuredProducts}
              onExploreProduct={onExploreProduct}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
