import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronRight,
  ClipboardList,
  Cloud,
  Code2,
  Cpu,
  Database,
  FlaskConical,
  Headphones,
  HelpCircle,
  Home,
  Laptop,
  Layers,
  Minus,
  Plug,
  Plus,
  RefreshCw,
  Rocket,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  FaDatabase,
  FaJsSquare,
  FaMicrosoft,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";
import { SiDotnet, SiPostgresql, SiTypescript } from "react-icons/si";
import {
  SD_BENEFITS_CONTENT,
  SD_CAPABILITIES,
  SD_FAQS,
  SD_HERO_CONTENT,
  SD_OVERVIEW_CONTENT,
  SD_PROCESS_STEPS,
  SD_RELATED_SERVICES,
  SD_SECTION_NAV,
  SD_TECHNOLOGIES,
} from "./software-development/softwareDevelopmentData";
import "./software-development/SoftwareDevelopmentPage.css";

const NAV_ICON_MAP = {
  overview: Layers,
  capabilities: Cpu,
  process: Settings,
  technologies: Code2,
  benefits: Sparkles,
  faqs: HelpCircle,
};

const PILLAR_ICON_MAP = {
  rocket: Rocket,
  layers: Layers,
  shield: ShieldCheck,
  support: Headphones,
};

const CAPABILITY_ICON_MAP = {
  code: Code2,
  layers: Layers,
  settings: Settings,
  plug: Plug,
  refresh: RefreshCw,
  headphones: Headphones,
};

const PROCESS_ICON_MAP = {
  search: Search,
  clipboard: ClipboardList,
  code: Code2,
  qa: FlaskConical,
  rocket: Rocket,
  headphones: Headphones,
};

const TECH_ICON_MAP = {
  react: FaReact,
  dotnet: SiDotnet,
  nodejs: FaNodeJs,
  javascript: FaJsSquare,
  typescript: SiTypescript,
  sqlserver: FaDatabase,
  postgresql: SiPostgresql,
  azure: FaMicrosoft,
};

function Application() {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  const subnavRef = useRef(null);
  const sentinelRef = useRef(null);

  const [navbarHeight, setNavbarHeight] = useState(64);
  const [subnavHeight, setSubnavHeight] = useState(54);
  const [isSubnavFixed, setIsSubnavFixed] = useState(false);
  const [activeSection, setActiveSection] = useState(SD_SECTION_NAV[0].id);
  const [openFaqId, setOpenFaqId] = useState(null);

  // Measure fixed website navbar & section subnav heights dynamically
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

  // Toggle fixed subnav right below navbar when sentinel scrolls past navbar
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

  // Highlight active section while scrolling
  useEffect(() => {
    const updateActiveSection = () => {
      const offset = navbarHeight + subnavHeight + 36;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (nearBottom) {
        setActiveSection(SD_SECTION_NAV[SD_SECTION_NAV.length - 1].id);
        return;
      }

      let currentId = SD_SECTION_NAV[0].id;
      for (const item of SD_SECTION_NAV) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          currentId = item.id;
        }
      }
      setActiveSection(currentId);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, [navbarHeight, subnavHeight]);

  // Scroll-triggered reveal animations
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const revealEls = root.querySelectorAll(".sd-reveal, .sd-timeline");
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealEls.forEach((el) => el.classList.add("sd-is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("sd-is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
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
    navigate(`/contact?subject=${encodeURIComponent("Software Development")}#get-in-touch`);
  }, [navigate]);

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div
      ref={pageRef}
      className="sd-page"
      style={{
        "--sd-navbar-h": `${navbarHeight}px`,
        "--sd-subnav-h": `${subnavHeight}px`,
      }}
    >
      {/* 1. HERO SECTION */}
      <section className="sd-hero" aria-labelledby="sd-hero-heading">
        <div className="sd-container sd-hero__inner">
          <nav className="sd-breadcrumb" aria-label="Breadcrumb">
            {SD_HERO_CONTENT.breadcrumb.map((item, idx) => (
              <span key={item.label} style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
                {idx > 0 && (
                  <span className="sd-breadcrumb__sep" aria-hidden="true">
                    <ChevronRight size={14} />
                  </span>
                )}
                {item.to ? (
                  <Link to={item.to}>
                    {idx === 0 && <Home size={14} aria-hidden="true" />}
                    <span>{item.label}</span>
                  </Link>
                ) : (
                  <span className="sd-breadcrumb__current" aria-current="page">
                    {item.label}
                  </span>
                )}
              </span>
            ))}
          </nav>

          <div className="sd-hero__grid">
            <div className="sd-hero__copy">
              <div className="sd-hero__kicker">{SD_HERO_CONTENT.kicker}</div>
              <h1 id="sd-hero-heading" className="sd-hero__title">
                {SD_HERO_CONTENT.titlePrefix}{" "}
                <span className="sd-hero__highlight">
                  {SD_HERO_CONTENT.titleHighlight}
                  <svg
                    className="sd-hero__underline"
                    viewBox="0 0 220 14"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10.5C58 3.5 148 2.5 217 9.5"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="sd-hero__desc">{SD_HERO_CONTENT.description}</p>

              <div className="sd-hero__actions">
                <button
                  type="button"
                  className="sd-btn sd-btn--primary"
                  onClick={handleDiscussProject}
                >
                  <span>{SD_HERO_CONTENT.primaryCtaLabel}</span>
                  <ArrowRight size={17} className="sd-btn__arrow" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  className="sd-btn sd-btn--secondary"
                  onClick={() => scrollToSection("sd-capabilities")}
                >
                  <span>{SD_HERO_CONTENT.secondaryCtaLabel}</span>
                </button>
              </div>
            </div>

            <div className="sd-hero__visual">
              <div className="sd-hero__frame">
                <img
                  src={SD_HERO_CONTENT.image.src}
                  alt={SD_HERO_CONTENT.image.alt}
                  className="sd-hero__img"
                />
              </div>

              <span className="sd-float-badge sd-float-badge--code" aria-hidden="true">
                <Code2 size={21} />
              </span>
              <span className="sd-float-badge sd-float-badge--db" aria-hidden="true">
                <Database size={20} />
              </span>
              <span className="sd-float-badge sd-float-badge--cloud" aria-hidden="true">
                <Cloud size={21} />
              </span>
              <span className="sd-float-badge sd-float-badge--analytics" aria-hidden="true">
                <BarChart3 size={20} />
              </span>
              <span className="sd-float-badge sd-float-badge--gear" aria-hidden="true">
                <Settings size={20} />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STICKY SECTION NAVIGATION */}
      <div ref={sentinelRef} className="sd-subnav-sentinel" aria-hidden="true" />
      {isSubnavFixed && (
        <div
          className="sd-subnav-spacer"
          style={{ height: `${subnavHeight}px` }}
          aria-hidden="true"
        />
      )}
      <nav
        ref={subnavRef}
        className={`sd-subnav ${isSubnavFixed ? "sd-subnav--fixed" : ""}`}
        aria-label="Software Development page sections"
      >
        <div className="sd-container">
          <div className="sd-subnav__list">
            {SD_SECTION_NAV.map((item) => {
              const Icon = NAV_ICON_MAP[item.iconKey] || Layers;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`sd-subnav__item ${isActive ? "is-active" : ""}`}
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

      {/* 3. SERVICE OVERVIEW SECTION */}
      <section
        id="sd-overview"
        className="sd-section sd-section--surface"
        aria-labelledby="sd-overview-heading"
      >
        <div className="sd-container sd-overview__grid">
          <div className="sd-overview__media sd-reveal">
            <img
              src={SD_OVERVIEW_CONTENT.image.src}
              alt={SD_OVERVIEW_CONTENT.image.alt}
              className="sd-overview__img"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="sd-reveal" style={{ "--sd-delay": "90ms" }}>
            <span className="sd-kicker">{SD_OVERVIEW_CONTENT.kicker}</span>
            <h2 id="sd-overview-heading" className="sd-section-title">
              {SD_OVERVIEW_CONTENT.heading}
            </h2>
            <p className="sd-section-desc">{SD_OVERVIEW_CONTENT.description}</p>

            <div className="sd-overview__pillars">
              {SD_OVERVIEW_CONTENT.pillars.map((pillar) => {
                const Icon = PILLAR_ICON_MAP[pillar.iconKey] || Layers;
                return (
                  <div key={pillar.id} className="sd-pillar">
                    <span className="sd-pillar__icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <span className="sd-pillar__label">{pillar.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR CORE CAPABILITIES */}
      <section
        id="sd-capabilities"
        className="sd-section sd-section--tinted"
        aria-labelledby="sd-capabilities-heading"
      >
        <div className="sd-container">
          <div className="sd-section-header sd-section-header--center sd-reveal">
            <h2 id="sd-capabilities-heading" className="sd-section-title">
              Our Core Capabilities
            </h2>
            <p className="sd-section-desc">
              Explore our software development capabilities designed to simplify complex
              business requirements and deliver dependable digital solutions.
            </p>
          </div>

          <div className="sd-capabilities__grid">
            {SD_CAPABILITIES.map((cap, index) => {
              const Icon = CAPABILITY_ICON_MAP[cap.iconKey] || Code2;
              return (
                <article
                  key={cap.id}
                  className="sd-cap-card sd-reveal"
                  style={{ "--sd-delay": `${index * 70}ms` }}
                >
                  <div className="sd-cap-card__head">
                    <span className="sd-cap-card__icon" aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <h3 className="sd-cap-card__title">{cap.title}</h3>
                  </div>
                  <p className="sd-cap-card__desc">{cap.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. DEVELOPMENT PROCESS – ANIMATED TIMELINE */}
      <section
        id="sd-process"
        className="sd-section sd-section--surface"
        aria-labelledby="sd-process-heading"
      >
        <div className="sd-container">
          <div className="sd-section-header sd-section-header--center sd-reveal">
            <span className="sd-kicker">FROM IDEA TO IMPLEMENTATION</span>
            <h2 id="sd-process-heading" className="sd-section-title">
              How we deliver your solution
            </h2>
          </div>

          <div className="sd-timeline">
            <div className="sd-timeline__track" aria-hidden="true">
              <div className="sd-timeline__progress" />
            </div>

            {SD_PROCESS_STEPS.map((item, index) => {
              const Icon = PROCESS_ICON_MAP[item.iconKey] || Code2;
              return (
                <article
                  key={item.step}
                  className="sd-step sd-reveal"
                  style={{ "--sd-delay": `${index * 80}ms` }}
                >
                  <div className="sd-step__circle" aria-hidden="true">
                    <Icon size={24} />
                  </div>
                  <span className="sd-step__num">{item.step}</span>
                  <h3 className="sd-step__title">{item.title}</h3>
                  <p className="sd-step__desc">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. BUSINESS BENEFITS */}
      <section
        id="sd-benefits"
        className="sd-section sd-section--tinted"
        aria-labelledby="sd-benefits-heading"
      >
        <div className="sd-container sd-benefits__grid">
          <div className="sd-benefits__media sd-reveal">
            <img
              src={SD_BENEFITS_CONTENT.image.src}
              alt={SD_BENEFITS_CONTENT.image.alt}
              className="sd-benefits__img"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="sd-reveal" style={{ "--sd-delay": "90ms" }}>
            <span className="sd-kicker">{SD_BENEFITS_CONTENT.kicker}</span>
            <h2 id="sd-benefits-heading" className="sd-section-title">
              {SD_BENEFITS_CONTENT.heading}
            </h2>
            <p className="sd-section-desc">{SD_BENEFITS_CONTENT.description}</p>

            <ul className="sd-benefits__list">
              {SD_BENEFITS_CONTENT.items.map((benefit) => (
                <li key={benefit} className="sd-benefit-item">
                  <span className="sd-benefit-item__icon" aria-hidden="true">
                    <Check size={18} strokeWidth={2.75} />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. TECHNOLOGIES WE WORK WITH */}
      <section
        id="sd-technologies"
        className="sd-section sd-section--surface"
        aria-labelledby="sd-tech-heading"
      >
        <div className="sd-container">
          <div className="sd-section-header sd-section-header--center sd-reveal">
            <h2 id="sd-tech-heading" className="sd-section-title">
              Technologies We Work With
            </h2>
            <p className="sd-section-desc">
              We select suitable technologies based on business requirements, application
              architecture, performance, integration needs, and long-term maintainability.
            </p>
          </div>

          <div className="sd-tech__grid">
            {SD_TECHNOLOGIES.map((tech, index) => {
              const Icon = TECH_ICON_MAP[tech.iconKey] || Code2;
              return (
                <div
                  key={tech.id}
                  className="sd-tech-card sd-reveal"
                  style={{ "--sd-delay": `${index * 45}ms` }}
                >
                  <span
                    className="sd-tech-card__icon"
                    style={{ color: tech.color }}
                    aria-hidden="true"
                  >
                    <Icon />
                  </span>
                  <span className="sd-tech-card__name">{tech.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FAQS & RELATED SERVICES */}
      <section
        id="sd-faqs"
        className="sd-section sd-section--tinted"
        aria-labelledby="sd-faqs-heading"
      >
        <div className="sd-container sd-faq-related__grid">
          {/* FAQs */}
          <div className="sd-reveal">
            <h2 id="sd-faqs-heading" className="sd-panel-title">
              Frequently Asked Questions
            </h2>
            <div className="sd-faq-list">
              {SD_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const btnId = `sd-faq-btn-${faq.id}`;
                const panelId = `sd-faq-panel-${faq.id}`;
                return (
                  <div
                    key={faq.id}
                    className={`sd-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      id={btnId}
                      type="button"
                      className="sd-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(faq.id)}
                    >
                      <span>{faq.question}</span>
                      <span className="sd-faq-icon" aria-hidden="true">
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="sd-faq-collapse"
                    >
                      <div className="sd-faq-collapse__inner">
                        <p className="sd-faq-answer">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Related Services */}
          <div className="sd-reveal" style={{ "--sd-delay": "90ms" }}>
            <h2 className="sd-panel-title">Related Services</h2>
            <div className="sd-related-grid">
              {SD_RELATED_SERVICES.map((service) => (
                <Link
                  key={service.id}
                  to={service.to}
                  className="sd-related-card"
                >
                  <div className="sd-related-card__media">
                    <img
                      src={service.image.src}
                      alt={service.image.alt}
                      className="sd-related-card__img"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="sd-related-card__body">
                    <h3 className="sd-related-card__title">{service.title}</h3>
                    <p className="sd-related-card__desc">{service.description}</p>
                    <span className="sd-related-card__link">
                      <span>Explore Service</span>
                      <ArrowRight
                        size={15}
                        className="sd-related-card__arrow"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CALL-TO-ACTION BANNER */}
      <section className="sd-cta-section" aria-labelledby="sd-cta-heading">
        <div className="sd-container">
          <div className="sd-cta-banner sd-reveal">
            <div className="sd-cta-banner__visual" aria-hidden="true">
              <Laptop size={40} strokeWidth={1.75} />
            </div>

            <div className="sd-cta-banner__copy">
              <h2 id="sd-cta-heading" className="sd-cta-banner__title">
                Ready to transform your business with software?
              </h2>
              <p className="sd-cta-banner__desc">
                Tell us about your requirements. Let&apos;s explore the right software
                solution for your business.
              </p>
            </div>

            <div className="sd-cta-banner__action">
              <button
                type="button"
                className="sd-btn sd-btn--light"
                onClick={handleDiscussProject}
              >
                <span>Discuss Your Project</span>
                <ArrowRight size={17} className="sd-btn__arrow" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Application;
