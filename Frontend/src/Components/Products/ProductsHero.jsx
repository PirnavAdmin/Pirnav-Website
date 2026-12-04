import React from "react";
import { Boxes, Globe, Layers } from "lucide-react";
import FeaturedProductCarousel from "./FeaturedProductCarousel";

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

  return (
    <section className="prod-hero" aria-label="Our Products">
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
          <div className="prod-eyebrow">
            <span>OUR PRODUCTS</span>
            <span className="prod-eyebrow-line" aria-hidden="true" />
          </div>

          <h1 className="prod-hero-title">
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
          </h1>

          <p className="prod-hero-desc">
            A diverse portfolio of business products designed to streamline
            operations, enhance productivity and drive digital transformation.
          </p>

          {stats.length > 0 && (
            <div className="prod-hero-stats" aria-label="Product portfolio overview">
              {stats.map((stat) => {
                const StatIcon = stat.icon;
                return (
                  <div key={stat.id} className="prod-stat-item">
                    <span className="prod-stat-icon" aria-hidden="true">
                      <StatIcon size={20} strokeWidth={1.8} />
                    </span>
                    <div className="prod-stat-text">
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="prod-hero-showcase">
          <FeaturedProductCarousel
            products={featuredProducts}
            onExploreProduct={onExploreProduct}
          />
        </div>
      </div>
    </section>
  );
}
