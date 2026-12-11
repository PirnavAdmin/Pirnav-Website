import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Compass,
  GraduationCap,
  HelpCircle,
  Home,
  Laptop,
  Layers,
  MonitorPlay,
  Presentation,
  Search,
  Settings,
  SlidersHorizontal,
  Target,
  TrendingUp,
  Users,
  Wrench,
  Minus,
  Plus,
} from "lucide-react";
import {
  TD_BENEFITS,
  TD_CAPABILITY_TABS,
  TD_CTA_CONTENT,
  TD_DELIVERY_FORMATS,
  TD_DELIVERY_STAGES,
  TD_DETAILED_SERVICES,
  TD_FAQS,
  TD_HERO_CONTENT,
  TD_INTRO_CONTENT,
  TD_SECTION_NAV,
  TD_WHY_HIGHLIGHTS,
} from "./training-development/trainingDevelopmentData.js";
import "./shared/ServiceOverviewCommon.css";
import "./training-development/TrainingDevelopmentPage.css";

const ICON_MAP = {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  Laptop,
  MonitorPlay,
  Presentation,
  Search,
  SlidersHorizontal,
  Target,
  TrendingUp,
  Users,
  Wrench,
};

const NAV_ICON_MAP = {
  overview: Layers,
  services: GraduationCap,
  capabilities: Compass,
  approach: Settings,
  benefits: Award,
  faqs: HelpCircle,
};

export default function TrainingDevelopment() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("overview");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [isSubnavFixed, setIsSubnavFixed] = useState(false);
  const [activeTabId, setActiveTabId] = useState(TD_CAPABILITY_TABS[0].id);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeFormatTitle, setActiveFormatTitle] = useState(TD_DELIVERY_FORMATS[0].title);

  const pageRef = useRef(null);
  const subnavSentinelRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl) return undefined;

    const revealEls = pageEl.querySelectorAll(".td-reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("td-is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("td-is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sentinel = subnavSentinelRef.current;
      if (sentinel) {
        const rect = sentinel.getBoundingClientRect();
        setIsSubnavFixed(rect.top <= 64);
      }

      const scrollOffset = window.scrollY + 180;
      let currentId = TD_SECTION_NAV[0].id;
      for (const item of TD_SECTION_NAV) {
        const sectionEl = document.getElementById(item.id);
        if (sectionEl && sectionEl.offsetTop <= scrollOffset) {
          currentId = item.id;
        }
      }
      setActiveNav(currentId);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 122;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    setActiveNav(sectionId);
  }, []);

  const handleDiscussTraining = useCallback(() => {
    navigate(`/contact?subject=${encodeURIComponent("Training & Development")}#get-in-touch`);
  }, [navigate]);

  const activeTab =
    TD_CAPABILITY_TABS.find((tab) => tab.id === activeTabId) || TD_CAPABILITY_TABS[0];

  return (
    <div className="td-page" ref={pageRef}>
      {/* 1. Hero Section */}
      <section className="td-hero" aria-label="Training & Development Hero">
        <div className="td-container">
          <nav className="td-breadcrumb" aria-label="Breadcrumb">
            <span className="td-breadcrumb__item">
              <Home size={13} aria-hidden="true" />
              <Link to="/">Home</Link>
            </span>
            <ChevronRight size={13} className="td-breadcrumb__sep" aria-hidden="true" />
            <span className="td-breadcrumb__item">
              <Link to="/services">Services</Link>
            </span>
            <ChevronRight size={13} className="td-breadcrumb__sep" aria-hidden="true" />
            <span className="td-breadcrumb__current" aria-current="page">
              Training &amp; Development
            </span>
          </nav>

          <div className="td-hero__grid">
            <div>
              <span className="td-hero__kicker">{TD_HERO_CONTENT.eyebrow}</span>
              <h1 className="td-hero__title">{TD_HERO_CONTENT.heading}</h1>
              <p className="td-hero__desc">{TD_HERO_CONTENT.description}</p>
              <div className="td-hero__actions">
                <button
                  type="button"
                  className="td-btn td-btn--primary"
                  onClick={handleDiscussTraining}
                >
                  {TD_HERO_CONTENT.primaryCtaLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="td-btn td-btn--secondary"
                  onClick={() => scrollToSection("services")}
                >
                  {TD_HERO_CONTENT.secondaryCtaLabel}
                  <ArrowDown size={15} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="td-hero__media">
              <img
                src={TD_HERO_CONTENT.image}
                alt={TD_HERO_CONTENT.imageAlt}
                className="td-hero__img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Section Navigation */}
      <div ref={subnavSentinelRef} className="td-subnav-sentinel" aria-hidden="true" />
      {isSubnavFixed && <div className="td-subnav-spacer" aria-hidden="true" />}
      <nav
        className={`td-subnav${isSubnavFixed ? " td-subnav--fixed" : ""}`}
        aria-label="Training & Development page sections"
      >
        <div className="td-container">
          <div className="td-subnav__list">
            {TD_SECTION_NAV.map((item) => {
              const NavIcon = NAV_ICON_MAP[item.id] || Layers;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`td-subnav__item${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "location" : undefined}
                >
                  <NavIcon size={14} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 3. Service Introduction */}
      <section id="overview" className="td-section">
        <div className="td-container">
          <div className="td-split">
            <div className="td-split__media td-reveal">
              <img
                src={TD_INTRO_CONTENT.image}
                alt={TD_INTRO_CONTENT.imageAlt}
                className="td-split__img"
                loading="lazy"
              />
            </div>

            <div className="td-reveal" style={{ "--td-delay": "80ms" }}>
              <span className="td-kicker">{TD_INTRO_CONTENT.kicker}</span>
              <h2 className="td-section-title">{TD_INTRO_CONTENT.heading}</h2>
              <div className="td-paragraphs">
                {TD_INTRO_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Training & Development Services (3 Detailed Alternating Sections) */}
      <section id="services" className="td-section td-section--alt">
        <div className="td-container">
          <div className="td-section-header td-reveal">
            <span className="td-kicker">OUR TRAINING SERVICES</span>
            <h2 className="td-section-title">Focused Programmes for Technical &amp; Workplace Growth</h2>
            <p className="td-section-desc">
              Practical, structured training tracks designed around hands-on technical skills,
              corporate readiness and continuous employee development.
            </p>
          </div>

          <div className="td-service-blocks">
            {TD_DETAILED_SERVICES.map((service, index) => {
              const isReverse = index % 2 === 1;
              return (
                <article
                  key={service.num}
                  className={`td-service-block td-reveal${
                    isReverse ? " td-service-block--reverse" : ""
                  }`}
                  style={{ "--td-delay": `${index * 60}ms` }}
                >
                  <div className="td-service-block__media">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="td-service-block__img"
                      loading="lazy"
                    />
                  </div>

                  <div>
                    <span className="td-service-block__num">
                      {service.num} — Core Training Track
                    </span>
                    <h3 className="td-service-block__title">{service.title}</h3>
                    <p className="td-service-block__desc">{service.description}</p>
                    <ul className="td-cap-bullets">
                      {service.capabilities.map((cap) => (
                        <li key={cap}>
                          <CheckCircle2 size={15} aria-hidden="true" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Interactive Training Capabilities */}
      <section id="capabilities" className="td-section">
        <div className="td-container">
          <div className="td-section-header td-reveal">
            <span className="td-kicker">TRAINING CAPABILITIES</span>
            <h2 className="td-section-title">Learning That Connects Knowledge with Practice</h2>
          </div>

          <div className="td-tabs td-reveal" role="tablist" aria-label="Training capabilities">
            {TD_CAPABILITY_TABS.map((tab) => {
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`td-tab${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveTabId(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="td-tab-panel" role="tabpanel" key={activeTab.id}>
            <div className="td-tab-panel__media">
              <img
                src={activeTab.image}
                alt={activeTab.imageAlt}
                className="td-tab-panel__img"
              />
            </div>

            <div>
              <span className="td-kicker">{activeTab.label}</span>
              <h3 className="td-tab-panel__title">{activeTab.title}</h3>
              <p className="td-tab-panel__desc">{activeTab.description}</p>
              <ul className="td-cap-bullets">
                {activeTab.points.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Our Training Delivery Approach */}
      <section id="approach" className="td-section td-section--alt">
        <div className="td-container">
          <div className="td-section-header td-reveal">
            <span className="td-kicker">DELIVERY APPROACH</span>
            <h2 className="td-section-title">A Structured Approach to Effective Learning</h2>
          </div>

          <div className="td-timeline td-reveal">
            <div className="td-timeline__track" aria-hidden="true">
              <div className="td-timeline__progress" />
            </div>

            {TD_DELIVERY_STAGES.map((stage, index) => {
              const StageIcon = ICON_MAP[stage.iconName] || Search;
              const isActive = activeStageIdx === index;
              return (
                <button
                  key={stage.num}
                  type="button"
                  className={`td-stage${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveStageIdx(index)}
                  aria-expanded={isActive}
                >
                  <div className="td-stage__node" aria-hidden="true">
                    <StageIcon size={15} />
                  </div>
                  <div>
                    <span className="td-stage__num">Stage {stage.num}</span>
                    <h3 className="td-stage__title">{stage.title}</h3>
                    <p className="td-stage__desc">{stage.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Business Benefits */}
      <section id="benefits" className="td-section">
        <div className="td-container">
          <div className="td-section-header td-reveal">
            <span className="td-kicker">BUSINESS VALUE</span>
            <h2 className="td-section-title">
              Investing in People. Strengthening Business Performance.
            </h2>
          </div>

          <div className="td-benefits-grid">
            {TD_BENEFITS.map((benefit, index) => {
              const BenIcon = ICON_MAP[benefit.iconName] || Award;
              return (
                <article
                  key={benefit.title}
                  className="td-benefit-item td-reveal"
                  style={{ "--td-delay": `${(index % 3) * 55}ms` }}
                >
                  <div className="td-benefit-item__icon" aria-hidden="true">
                    <BenIcon size={19} />
                  </div>
                  <h3 className="td-benefit-item__title">{benefit.title}</h3>
                  <p className="td-benefit-item__desc">{benefit.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Training Delivery Formats */}
      <section className="td-section td-section--alt">
        <div className="td-container">
          <div className="td-section-header td-reveal">
            <span className="td-kicker">DELIVERY FORMATS</span>
            <h2 className="td-section-title">Flexible Learning for Different Business Needs</h2>
            <p className="td-section-desc">
              Delivery formats can be configured based on team size, project timelines and
              learning objectives.
            </p>
          </div>

          <div className="td-formats-grid td-reveal">
            {TD_DELIVERY_FORMATS.map((format) => {
              const FmtIcon = ICON_MAP[format.iconName] || Presentation;
              const isActive = format.title === activeFormatTitle;
              return (
                <button
                  key={format.title}
                  type="button"
                  className={`td-format-panel${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveFormatTitle(format.title)}
                  aria-pressed={isActive}
                >
                  <div className="td-format-panel__icon" aria-hidden="true">
                    <FmtIcon size={18} />
                  </div>
                  <h3 className="td-format-panel__title">{format.title}</h3>
                  <p className="td-format-panel__desc">{format.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Why PIRNAV */}
      <section className="td-section">
        <div className="td-container">
          <div className="td-why-grid">
            <div className="td-reveal">
              <span className="td-kicker">WHY PIRNAV</span>
              <h2 className="td-section-title">Your Partner in Workforce Development</h2>
              <p className="td-section-desc">
                PIRNAV brings together technology knowledge, practical learning approaches and
                business-focused training to help organisations develop capable teams. Our training
                services are designed around real workplace requirements, with an emphasis on
                relevant skills, practical application and continuous improvement.
              </p>
            </div>

            <ul className="td-why-list td-reveal" style={{ "--td-delay": "80ms" }}>
              {TD_WHY_HIGHLIGHTS.map((item) => (
                <li key={item} className="td-why-pill">
                  <CheckCircle2 size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 10. Frequently Asked Questions */}
      <section id="faqs" className="td-section td-section--alt"><div className="td-container"><div className="td-faq-wrap"><div className="td-section-header td-section-header--center td-reveal"><span className="td-kicker">FAQS</span><h2 className="td-section-title">Frequently Asked Questions</h2></div><div className="td-faq-list td-reveal">{TD_FAQS.map((faq, index) => { const isOpen = openFaqIndex === index; return <div key={faq.question} className={`td-faq-item${isOpen ? " is-open" : ""}`}><button type="button" className="td-faq-trigger" aria-expanded={isOpen} onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}><span>{faq.question}</span><span className="td-faq-icon" aria-hidden="true">{isOpen ? <Minus size={14} /> : <Plus size={14} />}</span></button><div className="td-faq-collapse"><div className="td-faq-collapse__inner"><p className="td-faq-answer">{faq.answer}</p></div></div></div>; })}</div></div></div></section>

      {/* 11. Final CTA Section */}
      <section className="td-cta-section">
        <div className="td-container">
          <div className="td-cta-banner td-reveal">
            <div className="td-cta-banner__copy">
              <h2 className="td-cta-banner__title">{TD_CTA_CONTENT.heading}</h2>
              <p className="td-cta-banner__desc">{TD_CTA_CONTENT.description}</p>
            </div>

            <div className="td-hero__actions">
              <button
                type="button"
                className="td-btn td-btn--light"
                onClick={handleDiscussTraining}
              >
                {TD_CTA_CONTENT.primaryCtaLabel}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <Link to="/services" className="td-btn td-btn--secondary">
                {TD_CTA_CONTENT.secondaryCtaLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
