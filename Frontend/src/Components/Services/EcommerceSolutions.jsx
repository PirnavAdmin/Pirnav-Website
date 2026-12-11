import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Boxes,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  CreditCard,
  Eye,
  Headphones,
  HelpCircle,
  Home,
  Layers,
  Minus,
  Package,
  Plug,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Tags,
  Truck,
} from "lucide-react";
import { FaNodeJs, FaReact } from "react-icons/fa";
import { SiDotnet, SiPostgresql } from "react-icons/si";
import {
  EC_BENEFITS_CONTENT,
  EC_CAPABILITIES,
  EC_CTA_CONTENT,
  EC_FAQS,
  EC_HERO_CONTENT,
  EC_INTRO_CONTENT,
  EC_SECTION_NAV,
  EC_SHOWCASE_TABS,
  EC_TECHNOLOGIES,
  EC_WORKFLOW_STEPS,
} from "./ecommerce-solutions/ecommerceSolutionsData.js";
import "./shared/ServiceOverviewCommon.css";
import "./ecommerce-solutions/EcommerceSolutionsPage.css";

const NAV_ICON_MAP = {
  overview: Layers,
  capabilities: ShoppingBag,
  workflow: Settings,
  showcase: Eye,
  benefits: Sparkles,
  faqs: HelpCircle,
};

const ICON_MAP = {
  store: ShoppingBag,
  boxes: Boxes,
  clipboard: ClipboardList,
  creditCard: CreditCard,
  tags: Tags,
  plug: Plug,
  search: Search,
  package: Package,
  cart: ShoppingCart,
  truck: Truck,
  headphones: Headphones,
  react: FaReact,
  nodejs: FaNodeJs,
  dotnet: SiDotnet,
  postgresql: SiPostgresql,
};

function renderIcon(key, size = 20) {
  const Icon = ICON_MAP[key] || Layers;
  return <Icon size={size} aria-hidden="true" />;
}

export default function EcommerceSolutions() {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  const subnavRef = useRef(null);
  const sentinelRef = useRef(null);

  const [navbarHeight, setNavbarHeight] = useState(64);
  const [subnavHeight, setSubnavHeight] = useState(54);
  const [isSubnavFixed, setIsSubnavFixed] = useState(false);
  const [activeSection, setActiveSection] = useState(EC_SECTION_NAV[0].id);
  const [activeShowcaseId, setActiveShowcaseId] = useState(EC_SHOWCASE_TABS[0].id);
  const [openFaqId, setOpenFaqId] = useState(null);

  useEffect(() => {
    const updateHeights = () => {
      const navbarEl = document.querySelector(".navbar");
      if (navbarEl) {
        const nextNavH = Math.round(navbarEl.getBoundingClientRect().height);
        if (nextNavH > 0) setNavbarHeight(nextNavH);
      }
      if (subnavRef.current) {
        const nextSubH = Math.round(subnavRef.current.getBoundingClientRect().height);
        if (nextSubH > 0) setSubnavHeight(nextSubH);
      }
    };

    updateHeights();

    let resizeObserver;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(updateHeights);
      const navbarEl = document.querySelector(".navbar");
      if (navbarEl) resizeObserver.observe(navbarEl);
      if (subnavRef.current) resizeObserver.observe(subnavRef.current);
    }

    window.addEventListener("resize", updateHeights);
    return () => {
      window.removeEventListener("resize", updateHeights);
      resizeObserver?.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleSubnavPin = () => {
      if (!sentinelRef.current) return;
      const top = sentinelRef.current.getBoundingClientRect().top;
      setIsSubnavFixed(top <= navbarHeight);
    };

    handleSubnavPin();
    window.addEventListener("scroll", handleSubnavPin, { passive: true });
    return () => window.removeEventListener("scroll", handleSubnavPin);
  }, [navbarHeight]);

  useEffect(() => {
    const updateActiveSection = () => {
      const offset = navbarHeight + subnavHeight + 36;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (nearBottom) {
        setActiveSection(EC_SECTION_NAV[EC_SECTION_NAV.length - 1].id);
        return;
      }

      let currentId = EC_SECTION_NAV[0].id;
      for (const item of EC_SECTION_NAV) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          currentId = item.id;
        }
      }
      setActiveSection(currentId);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [navbarHeight, subnavHeight]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const revealEls = root.querySelectorAll(".ec-reveal, .ec-timeline");
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealEls.forEach((el) => el.classList.add("ec-is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ec-is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback(
    (sectionId) => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      const totalOffset = navbarHeight + subnavHeight + 12;
      const y = target.getBoundingClientRect().top + window.scrollY - totalOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      setActiveSection(sectionId);
    },
    [navbarHeight, subnavHeight]
  );

  const handleDiscussProject = useCallback(() => {
    navigate(
      `/contact?subject=${encodeURIComponent("E-Commerce Solutions")}#get-in-touch`
    );
  }, [navigate]);

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const activeShowcase =
    EC_SHOWCASE_TABS.find((tab) => tab.id === activeShowcaseId) ||
    EC_SHOWCASE_TABS[0];

  return (
    <div
      ref={pageRef}
      className="ec-page"
      style={{
        "--ec-navbar-h": `${navbarHeight}px`,
        "--ec-subnav-h": `${subnavHeight}px`,
      }}
    >
      {/* 1. HERO SECTION */}
      <section className="ec-hero" aria-labelledby="ec-hero-heading">
        <div className="ec-container">
          <nav className="ec-breadcrumb" aria-label="Breadcrumb">
            {EC_HERO_CONTENT.breadcrumb.map((item, idx) => (
              <span key={item.label} className="ec-breadcrumb__item">
                {idx > 0 && (
                  <span className="ec-breadcrumb__sep" aria-hidden="true">
                    <ChevronRight size={14} />
                  </span>
                )}
                {item.to ? (
                  <Link to={item.to}>
                    {idx === 0 && <Home size={14} aria-hidden="true" />}
                    <span>{item.label}</span>
                  </Link>
                ) : (
                  <span className="ec-breadcrumb__current" aria-current="page">
                    {item.label}
                  </span>
                )}
              </span>
            ))}
          </nav>

          <div className="ec-hero__grid">
            <div>
              <div className="ec-hero__kicker">{EC_HERO_CONTENT.kicker}</div>
              <h1 id="ec-hero-heading" className="ec-hero__title">
                {EC_HERO_CONTENT.title}
              </h1>

              <div className="ec-hero__copy-body">
                {EC_HERO_CONTENT.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="ec-hero__actions">
                <button
                  type="button"
                  className="ec-btn ec-btn--primary"
                  onClick={handleDiscussProject}
                >
                  <span>{EC_HERO_CONTENT.primaryCtaLabel}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  className="ec-btn ec-btn--secondary"
                  onClick={() => scrollToSection("ec-capabilities")}
                >
                  <span>{EC_HERO_CONTENT.secondaryCtaLabel}</span>
                </button>
              </div>
            </div>

            <div className="ec-hero__media">
              <img
                src={EC_HERO_CONTENT.image.src}
                alt={EC_HERO_CONTENT.image.alt}
                className="ec-hero__img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. STICKY SECTION NAVIGATION */}
      <div ref={sentinelRef} className="ec-subnav-sentinel" aria-hidden="true" />
      {isSubnavFixed && (
        <div
          className="ec-subnav-spacer"
          style={{ height: `${subnavHeight}px` }}
          aria-hidden="true"
        />
      )}
      <nav
        ref={subnavRef}
        className={`ec-subnav ${isSubnavFixed ? "ec-subnav--fixed" : ""}`}
        aria-label="E-Commerce Solutions page sections"
      >
        <div className="ec-container">
          <div className="ec-subnav__list">
            {EC_SECTION_NAV.map((item) => {
              const Icon = NAV_ICON_MAP[item.iconKey] || Layers;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`ec-subnav__item ${isActive ? "is-active" : ""}`}
                  onClick={() => scrollToSection(item.id)}
                  aria-current={isActive ? "true" : undefined}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 3. SERVICE INTRODUCTION */}
      <section
        id="ec-overview"
        className="ec-section"
        aria-labelledby="ec-intro-heading"
      >
        <div className="ec-container ec-intro__grid">
          <div className="ec-intro__media ec-reveal">
            <img
              src={EC_INTRO_CONTENT.image.src}
              alt={EC_INTRO_CONTENT.image.alt}
              className="ec-intro__img"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="ec-reveal" style={{ "--ec-delay": "90ms" }}>
            <span className="ec-kicker">{EC_INTRO_CONTENT.kicker}</span>
            <h2 id="ec-intro-heading" className="ec-section-title">
              {EC_INTRO_CONTENT.heading}
            </h2>
            <div className="ec-intro__paragraphs">
              {EC_INTRO_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR E-COMMERCE CAPABILITIES */}
      <section
        id="ec-capabilities"
        className="ec-section ec-section--alt"
        aria-labelledby="ec-capabilities-heading"
      >
        <div className="ec-container">
          <div className="ec-section-header ec-reveal">
            <span className="ec-kicker">OUR CAPABILITIES</span>
            <h2 id="ec-capabilities-heading" className="ec-section-title">
              Complete Solutions for Modern Commerce
            </h2>
          </div>

          <div className="ec-cap-list">
            {EC_CAPABILITIES.map((cap, index) => (
              <article
                key={cap.id}
                className="ec-cap-row ec-reveal"
                style={{ "--ec-delay": `${index * 55}ms` }}
              >
                <span className="ec-cap-row__icon" aria-hidden="true">
                  {renderIcon(cap.iconKey, 20)}
                </span>
                <div>
                  <h3 className="ec-cap-row__title">{cap.title}</h3>
                  <p className="ec-cap-row__desc">{cap.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE COMMERCE WORKFLOW */}
      <section
        id="ec-workflow"
        className="ec-section"
        aria-labelledby="ec-workflow-heading"
      >
        <div className="ec-container">
          <div className="ec-section-header ec-section-header--center ec-reveal">
            <span className="ec-kicker">COMMERCE WORKFLOW</span>
            <h2 id="ec-workflow-heading" className="ec-section-title">
              From Product Discovery to Order Delivery
            </h2>
          </div>

          <div className="ec-timeline">
            <div className="ec-timeline__track" aria-hidden="true">
              <div className="ec-timeline__progress" />
            </div>

            {EC_WORKFLOW_STEPS.map((item, index) => (
              <article
                key={item.step}
                className="ec-stage ec-reveal"
                style={{ "--ec-delay": `${index * 70}ms` }}
              >
                <div className="ec-stage__node" aria-hidden="true">
                  {renderIcon(item.iconKey, 21)}
                </div>
                <span className="ec-stage__num">{item.step}</span>
                <h3 className="ec-stage__title">{item.title}</h3>
                <p className="ec-stage__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. E-COMMERCE SHOWCASE (TAB-BASED) */}
      <section
        id="ec-showcase"
        className="ec-section ec-section--alt"
        aria-labelledby="ec-showcase-heading"
      >
        <div className="ec-container">
          <div className="ec-section-header ec-reveal">
            <span className="ec-kicker">COMMERCE IN ACTION</span>
            <h2 id="ec-showcase-heading" className="ec-section-title">
              A Connected Digital Shopping Experience
            </h2>
          </div>

          <div
            className="ec-showcase-tabs ec-reveal"
            role="tablist"
            aria-label="E-Commerce showcase views"
          >
            {EC_SHOWCASE_TABS.map((tab) => {
              const isSelected = tab.id === activeShowcase.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`ec-showcase-tab ${isSelected ? "is-active" : ""}`}
                  onClick={() => setActiveShowcaseId(tab.id)}
                >
                  {tab.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="ec-showcase-panel ec-reveal" role="tabpanel">
            <div className="ec-showcase-panel__media">
              <img
                key={activeShowcase.id}
                src={activeShowcase.image.src}
                alt={activeShowcase.image.alt}
                className="ec-showcase-panel__img"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div>
              <span className="ec-showcase-panel__badge">
                {activeShowcase.badge}
              </span>
              <h3 className="ec-showcase-panel__title">{activeShowcase.title}</h3>
              <p className="ec-showcase-panel__desc">{activeShowcase.description}</p>

              <ul className="ec-showcase-panel__points">
                {activeShowcase.points.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BUSINESS BENEFITS */}
      <section
        id="ec-benefits"
        className="ec-section"
        aria-labelledby="ec-benefits-heading"
      >
        <div className="ec-container ec-benefits__grid">
          <div className="ec-reveal">
            <span className="ec-kicker">BUSINESS BENEFITS</span>
            <h2 id="ec-benefits-heading" className="ec-section-title">
              {EC_BENEFITS_CONTENT.heading}
            </h2>

            <ul className="ec-benefits__list">
              {EC_BENEFITS_CONTENT.items.map((benefit) => (
                <li key={benefit} className="ec-benefit-item">
                  <Check
                    size={17}
                    strokeWidth={2.75}
                    className="ec-benefit-item__icon"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ec-benefits__media ec-reveal" style={{ "--ec-delay": "90ms" }}>
            <img
              src={EC_BENEFITS_CONTENT.image.src}
              alt={EC_BENEFITS_CONTENT.image.alt}
              className="ec-benefits__img"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* 8. PLATFORMS & TECHNOLOGIES */}
      <section
        id="ec-technologies"
        className="ec-section ec-section--alt"
        aria-labelledby="ec-tech-heading"
      >
        <div className="ec-container">
          <div className="ec-section-header ec-section-header--center ec-reveal">
            <span className="ec-kicker">PLATFORMS &amp; TECHNOLOGIES</span>
            <h2 id="ec-tech-heading" className="ec-section-title">
              Verified Engineering Foundations
            </h2>
          </div>

          <div className="ec-tech__row ec-reveal">
            {EC_TECHNOLOGIES.map((tech) => (
              <div key={tech.id} className="ec-tech-pill">
                <span
                  className="ec-tech-pill__icon"
                  style={{ color: tech.color }}
                  aria-hidden="true"
                >
                  {renderIcon(tech.iconKey, 20)}
                </span>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section
        id="ec-faqs"
        className="ec-section"
        aria-labelledby="ec-faqs-heading"
      >
        <div className="ec-container">
          <div className="ec-faq-wrap">
            <div className="ec-section-header ec-section-header--center ec-reveal">
              <span className="ec-kicker">FAQS</span>
              <h2 id="ec-faqs-heading" className="ec-section-title">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="ec-faq-list ec-reveal">
              {EC_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const btnId = `ec-faq-btn-${faq.id}`;
                const panelId = `ec-faq-panel-${faq.id}`;
                return (
                  <div
                    key={faq.id}
                    className={`ec-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      id={btnId}
                      type="button"
                      className="ec-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(faq.id)}
                    >
                      <span>{faq.question}</span>
                      <span className="ec-faq-icon" aria-hidden="true">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="ec-faq-collapse"
                    >
                      <div className="ec-faq-collapse__inner">
                        <p className="ec-faq-answer">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 10. FINAL CALL TO ACTION */}
      <section className="ec-cta-section" aria-labelledby="ec-cta-heading">
        <div className="ec-container">
          <div className="ec-cta-banner ec-reveal">
            <div className="ec-cta-banner__copy">
              <h2 id="ec-cta-heading" className="ec-cta-banner__title">
                {EC_CTA_CONTENT.heading}
              </h2>
              <p className="ec-cta-banner__desc">{EC_CTA_CONTENT.description}</p>
            </div>

            <button
              type="button"
              className="ec-btn ec-btn--light"
              onClick={handleDiscussProject}
            >
              <span>{EC_CTA_CONTENT.buttonLabel}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
