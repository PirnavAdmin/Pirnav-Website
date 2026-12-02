import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUp,
  BarChart3,
  Bot,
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
import heroBuildingImg from "../../assets/services-hero-bg.jpg";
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

export default function OurService() {
  const navigate = useNavigate();
  const catalogSectionRef = useRef(null);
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

  useEffect(() => {
    if (!selectedService) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedService(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedService]);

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
    <main className="srv-page">
      {/* ================= HERO BANNER ================= */}
      <section className="srv-hero" aria-label="Our Services">
        <div
          className="srv-hero-bg-photo"
          style={{ backgroundImage: `url(${heroBuildingImg})` }}
          aria-hidden="true"
        />
        <div className="srv-hero-overlay" aria-hidden="true" />
        <svg
          className="srv-hero-wave"
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M660,260 C840,150 960,40 1200,0 L1250,0 C1015,65 890,170 725,260 Z"
            fill="rgba(45, 212, 191, 0.22)"
          />
          <path
            d="M720,260 C885,175 1015,85 1175,0"
            fill="none"
            stroke="rgba(94, 234, 212, 0.55)"
            strokeWidth="2.5"
          />
          <path
            d="M520,240 Q760,120 1040,210 T1440,95"
            fill="none"
            stroke="rgba(94, 234, 212, 0.35)"
            strokeWidth="2"
            strokeDasharray="3 8"
          />
          <path
            d="M540,255 Q780,145 1060,225 T1440,125"
            fill="none"
            stroke="rgba(56, 189, 248, 0.28)"
            strokeWidth="2"
            strokeDasharray="2 7"
          />
        </svg>

        <div className="srv-container srv-hero-inner">
          <div className="srv-hero-left">
            <div className="srv-eyebrow">
              <span className="srv-eyebrow-bar" aria-hidden="true" />
              <span>OUR SERVICES</span>
            </div>
            <h1 className="srv-hero-title">
              Comprehensive Solutions
              <br />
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
                    d="M4,10 Q130,1 256,8"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
          </div>

          <div className="srv-hero-divider" aria-hidden="true" />

          <p className="srv-hero-subtitle">
            A complete range of technology, professional and business support
            services to help you build, operate and grow efficiently.
          </p>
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
          <div className="srv-grid">
            {visibleServices.map((service) => (
              <article
                key={service.id}
                className="srv-card"
                style={{ "--card-corner-tint": service.cornerTint }}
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
      {selectedService && (
        <div
          className="srv-modal-backdrop"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="srv-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="srv-modal-title"
            onClick={(e) => e.stopPropagation()}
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
          </div>
        </div>
      )}
    </main>
  );
}
