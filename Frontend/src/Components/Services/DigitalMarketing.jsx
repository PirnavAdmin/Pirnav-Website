import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Compass,
  Eye,
  FileText,
  Headphones,
  HelpCircle,
  Home,
  Layers,
  Megaphone,
  Minus,
  Plus,
  Search,
  Settings,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import {
  DM_BENEFITS_CONTENT,
  DM_CAPABILITIES,
  DM_CTA_CONTENT,
  DM_FAQS,
  DM_HERO_CONTENT,
  DM_INTRO_CONTENT,
  DM_PLATFORMS,
  DM_PROCESS_STEPS,
  DM_SECTION_NAV,
  DM_SHOWCASE_TABS,
  DM_WHY_ITEMS,
} from "./digital-marketing/digitalMarketingData.js";
import "./shared/ServiceOverviewCommon.css";
import "./digital-marketing/DigitalMarketingPage.css";

const NAV_ICON_MAP = {
  overview: Layers,
  capabilities: Megaphone,
  showcase: Eye,
  process: Settings,
  benefits: Sparkles,
  faqs: HelpCircle,
};

const ICON_MAP = {
  search: Search,
  share: Share2,
  megaphone: Megaphone,
  fileText: FileText,
  compass: Compass,
  barChart: BarChart3,
  clipboard: ClipboardList,
  trending: TrendingUp,
  target: Target,
  headphones: Headphones,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
  facebook: FaFacebookF,
};

function renderIcon(key, size = 20) {
  const Icon = ICON_MAP[key] || Layers;
  return <Icon size={size} aria-hidden="true" />;
}

export default function DigitalMarketing() {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  const subnavRef = useRef(null);
  const sentinelRef = useRef(null);

  const [navbarHeight, setNavbarHeight] = useState(64);
  const [subnavHeight, setSubnavHeight] = useState(54);
  const [isSubnavFixed, setIsSubnavFixed] = useState(false);
  const [activeSection, setActiveSection] = useState(DM_SECTION_NAV[0].id);
  const [activeShowcaseId, setActiveShowcaseId] = useState(DM_SHOWCASE_TABS[0].id);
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
        setActiveSection(DM_SECTION_NAV[DM_SECTION_NAV.length - 1].id);
        return;
      }

      let currentId = DM_SECTION_NAV[0].id;
      for (const item of DM_SECTION_NAV) {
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

    const revealEls = root.querySelectorAll(".dm-reveal, .dm-timeline");
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealEls.forEach((el) => el.classList.add("dm-is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("dm-is-visible");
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
      `/contact?subject=${encodeURIComponent("Digital Marketing")}#get-in-touch`
    );
  }, [navigate]);

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const activeShowcase =
    DM_SHOWCASE_TABS.find((tab) => tab.id === activeShowcaseId) ||
    DM_SHOWCASE_TABS[0];

  return (
    <div
      ref={pageRef}
      className="dm-page"
      style={{
        "--dm-navbar-h": `${navbarHeight}px`,
        "--dm-subnav-h": `${subnavHeight}px`,
      }}
    >
      {/* 1. HERO SECTION */}
      <section className="dm-hero" aria-labelledby="dm-hero-heading">
        <div className="dm-container">
          <nav className="dm-breadcrumb" aria-label="Breadcrumb">
            {DM_HERO_CONTENT.breadcrumb.map((item, idx) => (
              <span key={item.label} className="dm-breadcrumb__item">
                {idx > 0 && (
                  <span className="dm-breadcrumb__sep" aria-hidden="true">
                    <ChevronRight size={14} />
                  </span>
                )}
                {item.to ? (
                  <Link to={item.to}>
                    {idx === 0 && <Home size={14} aria-hidden="true" />}
                    <span>{item.label}</span>
                  </Link>
                ) : (
                  <span className="dm-breadcrumb__current" aria-current="page">
                    {item.label}
                  </span>
                )}
              </span>
            ))}
          </nav>

          <div className="dm-hero__grid">
            <div>
              <div className="dm-hero__kicker">
                <span className="dm-hero__kicker-dot" aria-hidden="true" />
                <span>{DM_HERO_CONTENT.kicker}</span>
              </div>
              <h1 id="dm-hero-heading" className="dm-hero__title">
                {DM_HERO_CONTENT.title}
              </h1>

              <div className="dm-hero__copy-body">
                {DM_HERO_CONTENT.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="dm-hero__actions">
                <button
                  type="button"
                  className="dm-btn dm-btn--primary"
                  onClick={handleDiscussProject}
                >
                  <span>{DM_HERO_CONTENT.primaryCtaLabel}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  className="dm-btn dm-btn--secondary"
                  onClick={() => scrollToSection("dm-capabilities")}
                >
                  <span>{DM_HERO_CONTENT.secondaryCtaLabel}</span>
                </button>
              </div>
            </div>

            <div className="dm-hero__media">
              <img
                src={DM_HERO_CONTENT.image.src}
                alt={DM_HERO_CONTENT.image.alt}
                className="dm-hero__img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. STICKY SECTION NAVIGATION */}
      <div ref={sentinelRef} className="dm-subnav-sentinel" aria-hidden="true" />
      {isSubnavFixed && (
        <div
          className="dm-subnav-spacer"
          style={{ height: `${subnavHeight}px` }}
          aria-hidden="true"
        />
      )}
      <nav
        ref={subnavRef}
        className={`dm-subnav ${isSubnavFixed ? "dm-subnav--fixed" : ""}`}
        aria-label="Digital Marketing page sections"
      >
        <div className="dm-container">
          <div className="dm-subnav__list">
            {DM_SECTION_NAV.map((item) => {
              const Icon = NAV_ICON_MAP[item.iconKey] || Layers;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`dm-subnav__item ${isActive ? "is-active" : ""}`}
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

      {/* 3. ABOUT OUR DIGITAL MARKETING SERVICES */}
      <section
        id="dm-overview"
        className="dm-section"
        aria-labelledby="dm-intro-heading"
      >
        <div className="dm-container dm-intro__grid">
          <div className="dm-intro__media dm-reveal">
            <img
              src={DM_INTRO_CONTENT.image.src}
              alt={DM_INTRO_CONTENT.image.alt}
              className="dm-intro__img"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="dm-reveal" style={{ "--dm-delay": "90ms" }}>
            <span className="dm-kicker">{DM_INTRO_CONTENT.kicker}</span>
            <h2 id="dm-intro-heading" className="dm-section-title">
              {DM_INTRO_CONTENT.heading}
            </h2>
            <div className="dm-intro__paragraphs">
              {DM_INTRO_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR DIGITAL MARKETING CAPABILITIES */}
      <section
        id="dm-capabilities"
        className="dm-section dm-section--alt"
        aria-labelledby="dm-capabilities-heading"
      >
        <div className="dm-container">
          <div className="dm-section-header dm-reveal">
            <span className="dm-kicker">OUR CAPABILITIES</span>
            <h2 id="dm-capabilities-heading" className="dm-section-title">
              Comprehensive Digital Marketing Solutions
            </h2>
          </div>

          <div className="dm-cap-list">
            {DM_CAPABILITIES.map((cap, index) => (
              <article
                key={cap.id}
                className="dm-cap-row dm-reveal"
                style={{ "--dm-delay": `${index * 55}ms` }}
              >
                <span className="dm-cap-row__icon" aria-hidden="true">
                  {renderIcon(cap.iconKey, 20)}
                </span>
                <div>
                  <h3 className="dm-cap-row__title">{cap.title}</h3>
                  <p className="dm-cap-row__desc">{cap.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE MARKETING SHOWCASE */}
      <section
        id="dm-showcase"
        className="dm-section"
        aria-labelledby="dm-showcase-heading"
      >
        <div className="dm-container">
          <div className="dm-section-header dm-reveal">
            <span className="dm-kicker">MARKETING IN ACTION</span>
            <h2 id="dm-showcase-heading" className="dm-section-title">
              Turning Marketing Insights into Action
            </h2>
          </div>

          <div
            className="dm-showcase-tabs dm-reveal"
            role="tablist"
            aria-label="Digital marketing showcase views"
          >
            {DM_SHOWCASE_TABS.map((tab) => {
              const isSelected = tab.id === activeShowcase.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`dm-showcase-tab ${isSelected ? "is-active" : ""}`}
                  onClick={() => setActiveShowcaseId(tab.id)}
                >
                  {tab.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="dm-showcase-panel dm-reveal" role="tabpanel">
            <div className="dm-showcase-panel__media">
              <img
                key={activeShowcase.id}
                src={activeShowcase.image.src}
                alt={activeShowcase.image.alt}
                className="dm-showcase-panel__img"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div>
              <span className="dm-showcase-panel__badge">
                {activeShowcase.badge}
              </span>
              <h3 className="dm-showcase-panel__title">{activeShowcase.title}</h3>
              <p className="dm-showcase-panel__desc">{activeShowcase.description}</p>

              <ul className="dm-showcase-panel__points">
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

      {/* 6. OUR DIGITAL MARKETING PROCESS */}
      <section
        id="dm-process"
        className="dm-section dm-section--alt"
        aria-labelledby="dm-process-heading"
      >
        <div className="dm-container">
          <div className="dm-section-header dm-section-header--center dm-reveal">
            <span className="dm-kicker">MARKETING PROCESS</span>
            <h2 id="dm-process-heading" className="dm-section-title">
              From Strategy to Execution
            </h2>
          </div>

          <div className="dm-timeline">
            <div className="dm-timeline__track" aria-hidden="true">
              <div className="dm-timeline__progress" />
            </div>

            {DM_PROCESS_STEPS.map((item, index) => (
              <article
                key={item.step}
                className="dm-stage dm-reveal"
                style={{ "--dm-delay": `${index * 70}ms` }}
              >
                <div className="dm-stage__node" aria-hidden="true">
                  {renderIcon(item.iconKey, 21)}
                </div>
                <span className="dm-stage__num">{item.step}</span>
                <h3 className="dm-stage__title">{item.title}</h3>
                <p className="dm-stage__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BUSINESS BENEFITS */}
      <section
        id="dm-benefits"
        className="dm-section"
        aria-labelledby="dm-benefits-heading"
      >
        <div className="dm-container dm-benefits__grid">
          <div className="dm-reveal">
            <span className="dm-kicker">{DM_BENEFITS_CONTENT.kicker}</span>
            <h2 id="dm-benefits-heading" className="dm-section-title">
              {DM_BENEFITS_CONTENT.heading}
            </h2>

            <ul className="dm-benefits__list">
              {DM_BENEFITS_CONTENT.items.map((benefit) => (
                <li key={benefit} className="dm-benefit-item">
                  <Check
                    size={17}
                    strokeWidth={2.75}
                    className="dm-benefit-item__icon"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="dm-benefits__media dm-reveal" style={{ "--dm-delay": "90ms" }}>
            <img
              src={DM_BENEFITS_CONTENT.image.src}
              alt={DM_BENEFITS_CONTENT.image.alt}
              className="dm-benefits__img"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* 8. PLATFORMS & 9. WHY CHOOSE PIRNAV */}
      <section
        id="dm-platforms"
        className="dm-section dm-section--alt"
        aria-labelledby="dm-platforms-heading"
      >
        <div className="dm-container">
          <div className="dm-section-header dm-section-header--center dm-reveal">
            <span className="dm-kicker">SUPPORTED CHANNELS</span>
            <h2 id="dm-platforms-heading" className="dm-section-title">
              Platforms That Power Digital Marketing
            </h2>
          </div>

          <div className="dm-platforms__row dm-reveal">
            {DM_PLATFORMS.map((platform) => (
              <div key={platform.id} className="dm-platform-pill">
                <span
                  className="dm-platform-pill__icon"
                  style={{ color: platform.color }}
                  aria-hidden="true"
                >
                  {renderIcon(platform.iconKey, 20)}
                </span>
                <span>{platform.name}</span>
              </div>
            ))}
          </div>

          <div
            className="dm-section-header dm-section-header--center dm-reveal"
            style={{ marginTop: "3.5rem" }}
          >
            <span className="dm-kicker">WHY CHOOSE PIRNAV</span>
            <h2 className="dm-section-title">
              A Practical Approach to Digital Marketing
            </h2>
          </div>

          <div className="dm-why__grid">
            {DM_WHY_ITEMS.map((item, index) => (
              <article
                key={item.id}
                className="dm-why-item dm-reveal"
                style={{ "--dm-delay": `${index * 60}ms` }}
              >
                <span className="dm-why-item__icon" aria-hidden="true">
                  {renderIcon(item.iconKey, 20)}
                </span>
                <h3 className="dm-why-item__title">{item.title}</h3>
                <p className="dm-why-item__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FREQUENTLY ASKED QUESTIONS */}
      <section
        id="dm-faqs"
        className="dm-section"
        aria-labelledby="dm-faqs-heading"
      >
        <div className="dm-container">
          <div className="dm-faq-wrap">
            <div className="dm-section-header dm-section-header--center dm-reveal">
              <span className="dm-kicker">FAQS</span>
              <h2 id="dm-faqs-heading" className="dm-section-title">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="dm-faq-list dm-reveal">
              {DM_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const btnId = `dm-faq-btn-${faq.id}`;
                const panelId = `dm-faq-panel-${faq.id}`;
                return (
                  <div
                    key={faq.id}
                    className={`dm-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      id={btnId}
                      type="button"
                      className="dm-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(faq.id)}
                    >
                      <span>{faq.question}</span>
                      <span className="dm-faq-icon" aria-hidden="true">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="dm-faq-collapse"
                    >
                      <div className="dm-faq-collapse__inner">
                        <p className="dm-faq-answer">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 11. FINAL CALL TO ACTION */}
      <section className="dm-cta-section" aria-labelledby="dm-cta-heading">
        <div className="dm-container">
          <div className="dm-cta-banner dm-reveal">
            <div className="dm-cta-banner__copy">
              <h2 id="dm-cta-heading" className="dm-cta-banner__title">
                {DM_CTA_CONTENT.heading}
              </h2>
              <p className="dm-cta-banner__desc">{DM_CTA_CONTENT.description}</p>
            </div>

            <button
              type="button"
              className="dm-btn dm-btn--light"
              onClick={handleDiscussProject}
            >
              <span>{DM_CTA_CONTENT.buttonLabel}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
