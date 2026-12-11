import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Compass,
  Eye,
  HelpCircle,
  Home,
  Layers,
  LayoutTemplate,
  Minus,
  Monitor,
  MousePointerClick,
  Palette,
  PenTool,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Sparkles,
} from "lucide-react";
import { FaCss3Alt, FaFigma, FaHtml5, FaReact } from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";
import {
  UIUX_BENEFITS_CONTENT,
  UIUX_CAPABILITIES,
  UIUX_CTA_CONTENT,
  UIUX_FAQS,
  UIUX_HERO_CONTENT,
  UIUX_INTRO_CONTENT,
  UIUX_PROCESS_STEPS,
  UIUX_SECTION_NAV,
  UIUX_SHOWCASE_ITEMS,
  UIUX_TOOLS,
} from "./ui-ux-design/uiUxDesignData.js";
import "./shared/ServiceOverviewCommon.css";
import "./ui-ux-design/UiUxDesignPage.css";

const NAV_ICON_MAP = {
  overview: Layers,
  capabilities: PenTool,
  process: Settings,
  showcase: Eye,
  benefits: Sparkles,
  faqs: HelpCircle,
};

const ICON_MAP = {
  monitor: Monitor,
  layout: LayoutTemplate,
  pen: PenTool,
  search: Search,
  layers: Layers,
  refresh: RefreshCw,
  compass: Compass,
  palette: Palette,
  mouse: MousePointerClick,
  check: CheckCircle2,
  figma: FaFigma,
  html5: FaHtml5,
  css3: FaCss3Alt,
  tailwind: SiTailwindcss,
  react: FaReact,
};

function renderIcon(key, size = 20) {
  const Icon = ICON_MAP[key] || Layers;
  return <Icon size={size} aria-hidden="true" />;
}

export default function UiUxDesign() {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  const subnavRef = useRef(null);
  const sentinelRef = useRef(null);

  const [navbarHeight, setNavbarHeight] = useState(64);
  const [subnavHeight, setSubnavHeight] = useState(54);
  const [isSubnavFixed, setIsSubnavFixed] = useState(false);
  const [activeSection, setActiveSection] = useState(UIUX_SECTION_NAV[0].id);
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
        setActiveSection(UIUX_SECTION_NAV[UIUX_SECTION_NAV.length - 1].id);
        return;
      }

      let currentId = UIUX_SECTION_NAV[0].id;
      for (const item of UIUX_SECTION_NAV) {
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

    const revealEls = root.querySelectorAll(".ux-reveal, .ux-timeline");
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealEls.forEach((el) => el.classList.add("ux-is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ux-is-visible");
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
    navigate(`/contact?subject=${encodeURIComponent("UI/UX Design")}#get-in-touch`);
  }, [navigate]);

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div
      ref={pageRef}
      className="ux-page"
      style={{
        "--ux-navbar-h": `${navbarHeight}px`,
        "--ux-subnav-h": `${subnavHeight}px`,
      }}
    >
      {/* 1. HERO SECTION */}
      <section className="ux-hero" aria-labelledby="ux-hero-heading">
        <div className="ux-container">
          <nav className="ux-breadcrumb" aria-label="Breadcrumb">
            {UIUX_HERO_CONTENT.breadcrumb.map((item, idx) => (
              <span key={item.label} className="ux-breadcrumb__item">
                {idx > 0 && (
                  <span className="ux-breadcrumb__sep" aria-hidden="true">
                    <ChevronRight size={14} />
                  </span>
                )}
                {item.to ? (
                  <Link to={item.to}>
                    {idx === 0 && <Home size={14} aria-hidden="true" />}
                    <span>{item.label}</span>
                  </Link>
                ) : (
                  <span className="ux-breadcrumb__current" aria-current="page">
                    {item.label}
                  </span>
                )}
              </span>
            ))}
          </nav>

          <div className="ux-hero__grid">
            <div>
              <div className="ux-hero__kicker">{UIUX_HERO_CONTENT.kicker}</div>
              <h1 id="ux-hero-heading" className="ux-hero__title">
                {UIUX_HERO_CONTENT.title}
              </h1>
              <p className="ux-hero__desc">{UIUX_HERO_CONTENT.description}</p>

              <div className="ux-hero__actions">
                <button
                  type="button"
                  className="ux-btn ux-btn--primary"
                  onClick={handleDiscussProject}
                >
                  <span>{UIUX_HERO_CONTENT.primaryCtaLabel}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  className="ux-btn ux-btn--secondary"
                  onClick={() => scrollToSection("uiux-capabilities")}
                >
                  <span>{UIUX_HERO_CONTENT.secondaryCtaLabel}</span>
                </button>
              </div>
            </div>

            <div className="ux-hero__media">
              <img
                src={UIUX_HERO_CONTENT.image.src}
                alt={UIUX_HERO_CONTENT.image.alt}
                className="ux-hero__img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. STICKY SECTION NAVIGATION */}
      <div ref={sentinelRef} className="ux-subnav-sentinel" aria-hidden="true" />
      {isSubnavFixed && (
        <div
          className="ux-subnav-spacer"
          style={{ height: `${subnavHeight}px` }}
          aria-hidden="true"
        />
      )}
      <nav
        ref={subnavRef}
        className={`ux-subnav ${isSubnavFixed ? "ux-subnav--fixed" : ""}`}
        aria-label="UI/UX Design page sections"
      >
        <div className="ux-container">
          <div className="ux-subnav__list">
            {UIUX_SECTION_NAV.map((item) => {
              const Icon = NAV_ICON_MAP[item.iconKey] || Layers;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`ux-subnav__item ${isActive ? "is-active" : ""}`}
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
        id="uiux-overview"
        className="ux-section"
        aria-labelledby="ux-intro-heading"
      >
        <div className="ux-container ux-intro__grid">
          <div className="ux-reveal">
            <span className="ux-kicker">{UIUX_INTRO_CONTENT.kicker}</span>
            <h2 id="ux-intro-heading" className="ux-section-title">
              {UIUX_INTRO_CONTENT.heading}
            </h2>
            <div className="ux-intro__paragraphs">
              {UIUX_INTRO_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="ux-intro__media ux-reveal" style={{ "--ux-delay": "90ms" }}>
            <img
              src={UIUX_INTRO_CONTENT.image.src}
              alt={UIUX_INTRO_CONTENT.image.alt}
              className="ux-intro__img"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* 4. OUR UI/UX DESIGN CAPABILITIES */}
      <section
        id="uiux-capabilities"
        className="ux-section ux-section--alt"
        aria-labelledby="ux-capabilities-heading"
      >
        <div className="ux-container">
          <div className="ux-section-header ux-reveal">
            <span className="ux-kicker">OUR CAPABILITIES</span>
            <h2 id="ux-capabilities-heading" className="ux-section-title">
              What We Can Design for Your Business
            </h2>
          </div>

          <div className="ux-cap__grid">
            {UIUX_CAPABILITIES.map((cap, index) => (
              <article
                key={cap.id}
                className="ux-cap-item ux-reveal"
                style={{ "--ux-delay": `${index * 60}ms` }}
              >
                <span className="ux-cap-item__icon" aria-hidden="true">
                  {renderIcon(cap.iconKey, 20)}
                </span>
                <h3 className="ux-cap-item__title">{cap.title}</h3>
                <p className="ux-cap-item__desc">{cap.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR DESIGN PROCESS */}
      <section
        id="uiux-process"
        className="ux-section"
        aria-labelledby="ux-process-heading"
      >
        <div className="ux-container">
          <div className="ux-section-header ux-section-header--center ux-reveal">
            <span className="ux-kicker">OUR DESIGN PROCESS</span>
            <h2 id="ux-process-heading" className="ux-section-title">
              From Understanding to Exceptional Experiences
            </h2>
          </div>

          <div className="ux-timeline">
            <div className="ux-timeline__track" aria-hidden="true">
              <div className="ux-timeline__progress" />
            </div>

            {UIUX_PROCESS_STEPS.map((item, index) => (
              <article
                key={item.step}
                className="ux-stage ux-reveal"
                style={{ "--ux-delay": `${index * 70}ms` }}
              >
                <div className="ux-stage__node" aria-hidden="true">
                  {renderIcon(item.iconKey, 21)}
                </div>
                <span className="ux-stage__num">{item.step}</span>
                <h3 className="ux-stage__title">{item.title}</h3>
                <p className="ux-stage__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DESIGN SHOWCASE */}
      <section
        id="uiux-showcase"
        className="ux-section ux-section--alt"
        aria-labelledby="ux-showcase-heading"
      >
        <div className="ux-container">
          <div className="ux-section-header ux-reveal">
            <span className="ux-kicker">DESIGN IN ACTION</span>
            <h2 id="ux-showcase-heading" className="ux-section-title">
              Digital Experiences Across Every Screen
            </h2>
          </div>

          <div className="ux-showcase__grid">
            {UIUX_SHOWCASE_ITEMS.map((item, index) => (
              <article
                key={item.id}
                className="ux-showcase-card ux-reveal"
                style={{ "--ux-delay": `${index * 80}ms` }}
              >
                <div className="ux-showcase-card__media">
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    className="ux-showcase-card__img"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="ux-showcase-card__tag">{item.label}</span>
                </div>
                <div className="ux-showcase-card__body">
                  <h3 className="ux-showcase-card__title">{item.title}</h3>
                  <p className="ux-showcase-card__desc">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BUSINESS BENEFITS */}
      <section
        id="uiux-benefits"
        className="ux-section"
        aria-labelledby="ux-benefits-heading"
      >
        <div className="ux-container ux-benefits__grid">
          <div className="ux-benefits__media ux-reveal">
            <img
              src={UIUX_BENEFITS_CONTENT.image.src}
              alt={UIUX_BENEFITS_CONTENT.image.alt}
              className="ux-benefits__img"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="ux-reveal" style={{ "--ux-delay": "90ms" }}>
            <span className="ux-kicker">BUSINESS BENEFITS</span>
            <h2 id="ux-benefits-heading" className="ux-section-title">
              {UIUX_BENEFITS_CONTENT.heading}
            </h2>

            <ul className="ux-benefits__list">
              {UIUX_BENEFITS_CONTENT.items.map((benefit) => (
                <li key={benefit} className="ux-benefit-item">
                  <Check
                    size={17}
                    strokeWidth={2.75}
                    className="ux-benefit-item__icon"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. DESIGN TOOLS & TECHNOLOGIES */}
      <section
        id="uiux-tools"
        className="ux-section ux-section--alt"
        aria-labelledby="ux-tools-heading"
      >
        <div className="ux-container">
          <div className="ux-section-header ux-section-header--center ux-reveal">
            <span className="ux-kicker">TOOLS &amp; TECHNOLOGIES</span>
            <h2 id="ux-tools-heading" className="ux-section-title">
              Design Tools &amp; Frontend Foundations
            </h2>
          </div>

          <div className="ux-tools__row ux-reveal">
            {UIUX_TOOLS.map((tool) => (
              <div key={tool.id} className="ux-tool-pill">
                <span
                  className="ux-tool-pill__icon"
                  style={{ color: tool.color }}
                  aria-hidden="true"
                >
                  {renderIcon(tool.iconKey, 20)}
                </span>
                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section
        id="uiux-faqs"
        className="ux-section"
        aria-labelledby="ux-faqs-heading"
      >
        <div className="ux-container">
          <div className="ux-faq-wrap">
            <div className="ux-section-header ux-section-header--center ux-reveal">
              <span className="ux-kicker">FAQS</span>
              <h2 id="ux-faqs-heading" className="ux-section-title">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="ux-faq-list ux-reveal">
              {UIUX_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const btnId = `ux-faq-btn-${faq.id}`;
                const panelId = `ux-faq-panel-${faq.id}`;
                return (
                  <div
                    key={faq.id}
                    className={`ux-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      id={btnId}
                      type="button"
                      className="ux-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(faq.id)}
                    >
                      <span>{faq.question}</span>
                      <span className="ux-faq-icon" aria-hidden="true">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="ux-faq-collapse"
                    >
                      <div className="ux-faq-collapse__inner">
                        <p className="ux-faq-answer">{faq.answer}</p>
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
      <section className="ux-cta-section" aria-labelledby="ux-cta-heading">
        <div className="ux-container">
          <div className="ux-cta-banner ux-reveal">
            <div className="ux-cta-banner__copy">
              <h2 id="ux-cta-heading" className="ux-cta-banner__title">
                {UIUX_CTA_CONTENT.heading}
              </h2>
              <p className="ux-cta-banner__desc">
                {UIUX_CTA_CONTENT.description}
              </p>
            </div>

            <button
              type="button"
              className="ux-btn ux-btn--light"
              onClick={handleDiscussProject}
            >
              <span>{UIUX_CTA_CONTENT.buttonLabel}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

