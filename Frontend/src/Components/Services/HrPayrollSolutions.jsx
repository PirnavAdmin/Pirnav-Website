import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Database,
  ExternalLink,
  Factory,
  FileCheck2,
  FolderKey,
  GraduationCap,
  Headphones,
  HeartPulse,
  HelpCircle,
  History,
  Home,
  Laptop,
  Layers,
  Lock,
  Network,
  Settings,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  UserCheck,
  UserPlus,
  Users,
  Wallet,
  Minus,
  Plus,
} from "lucide-react";
import {
  HR_BENEFITS_CONTENT,
  HR_CAPABILITIES,
  HR_CTA_CONTENT,
  HR_ECOSYSTEM_MODULES,
  HR_FAQS,
  HR_HERO_CONTENT,
  HR_INDUSTRIES,
  HR_INTRO_CONTENT,
  HR_PROCESS_STEPS,
  HR_PRODUCT_SPOTLIGHT,
  HR_SECTION_NAV,
  HR_SECURITY_ITEMS,
  HR_SHOWCASE_TABS,
  HR_WHY_ITEMS,
} from "./hr-payroll/hrPayrollData.js";
import "./shared/ServiceOverviewCommon.css";
import "./hr-payroll/HrPayrollPage.css";

const CAPABILITY_ICON_MAP = {
  Users,
  Wallet,
  Clock,
  CalendarCheck,
  UserPlus,
  UserCheck,
  BarChart3,
};

const INDUSTRY_ICON_MAP = {
  Laptop,
  HeartPulse,
  GraduationCap,
  Factory,
  ShoppingBag,
  Briefcase,
};

const SECURITY_ICON_MAP = {
  ShieldCheck,
  Lock,
  FileCheck2,
  FolderKey,
  History,
  Database,
};

const WHY_ICON_MAP = {
  Compass,
  Layers,
  SlidersHorizontal,
  Headphones,
};

const ECO_ICON_MAP = {
  "employee-records": Users,
  "attendance-shifts": Clock,
  "leave-management": CalendarCheck,
  "payroll-processing": Wallet,
  "employee-self-service": UserCheck,
  "reports-analytics": BarChart3,
};

const NAV_ICON_MAP = {
  overview: Layers,
  capabilities: Users,
  showcase: BarChart3,
  process: Settings,
  ecosystem: Network,
  faqs: HelpCircle,
};

export default function HrPayrollSolutions() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("overview");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [isSubnavFixed, setIsSubnavFixed] = useState(false);
  const [activeShowcaseId, setActiveShowcaseId] = useState(HR_SHOWCASE_TABS[0].id);
  const [activeEcoId, setActiveEcoId] = useState(HR_ECOSYSTEM_MODULES[0].id);

  const pageRef = useRef(null);
  const subnavSentinelRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl) return undefined;

    const revealEls = pageEl.querySelectorAll(".hr-reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("hr-is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("hr-is-visible");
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
      let currentId = HR_SECTION_NAV[0].id;
      for (const item of HR_SECTION_NAV) {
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

  const handleDiscussHr = useCallback(() => {
    navigate(`/contact?subject=${encodeURIComponent("HR & Payroll Solutions")}#get-in-touch`);
  }, [navigate]);

  const handleBookDemo = useCallback(() => {
    navigate(`/contact?type=demo&product=${encodeURIComponent(HR_PRODUCT_SPOTLIGHT.productTitle)}`, {
      state: {
        product: HR_PRODUCT_SPOTLIGHT.productTitle,
        productId: HR_PRODUCT_SPOTLIGHT.productId,
        deployedUrl: HR_PRODUCT_SPOTLIGHT.deployedUrl,
        type: "demo",
        scrollToForm: true,
      },
    });
  }, [navigate]);

  const activeShowcase =
    HR_SHOWCASE_TABS.find((tab) => tab.id === activeShowcaseId) || HR_SHOWCASE_TABS[0];

  const activeEcoModule =
    HR_ECOSYSTEM_MODULES.find((mod) => mod.id === activeEcoId) || HR_ECOSYSTEM_MODULES[0];

  return (
    <div className="hr-page" ref={pageRef}>
      {/* 1. Hero Section */}
      <section className="hr-hero" aria-label="HR & Payroll Solutions Hero">
        <div className="hr-container">
          <nav className="hr-breadcrumb" aria-label="Breadcrumb">
            <span className="hr-breadcrumb__item">
              <Home size={13} aria-hidden="true" />
              <Link to="/">Home</Link>
            </span>
            <ChevronRight size={13} className="hr-breadcrumb__sep" aria-hidden="true" />
            <span className="hr-breadcrumb__item">
              <Link to="/services">Services</Link>
            </span>
            <ChevronRight size={13} className="hr-breadcrumb__sep" aria-hidden="true" />
            <span className="hr-breadcrumb__current" aria-current="page">
              HR &amp; Payroll Solutions
            </span>
          </nav>

          <div className="hr-hero__grid">
            <div>
              <span className="hr-hero__kicker">{HR_HERO_CONTENT.kicker}</span>
              <h1 className="hr-hero__title">{HR_HERO_CONTENT.heading}</h1>
              <div className="hr-hero__copy-body">
                {HR_HERO_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="hr-hero__actions">
                <button
                  type="button"
                  className="hr-btn hr-btn--primary"
                  onClick={handleDiscussHr}
                >
                  {HR_HERO_CONTENT.primaryCtaLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="hr-btn hr-btn--secondary"
                  onClick={() => scrollToSection("capabilities")}
                >
                  {HR_HERO_CONTENT.secondaryCtaLabel}
                </button>
              </div>
            </div>

            <div className="hr-hero__media">
              <img
                src={HR_HERO_CONTENT.image}
                alt={HR_HERO_CONTENT.imageAlt}
                className="hr-hero__img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Section Navigation */}
      <div ref={subnavSentinelRef} className="hr-subnav-sentinel" aria-hidden="true" />
      {isSubnavFixed && <div className="hr-subnav-spacer" aria-hidden="true" />}
      <nav
        className={`hr-subnav${isSubnavFixed ? " hr-subnav--fixed" : ""}`}
        aria-label="HR & Payroll page sections"
      >
        <div className="hr-container">
          <div className="hr-subnav__list">
            {HR_SECTION_NAV.map((item) => {
              const NavIcon = NAV_ICON_MAP[item.id] || Layers;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`hr-subnav__item${isActive ? " is-active" : ""}`}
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

      {/* 3. About Our HR & Payroll Solutions */}
      <section id="overview" className="hr-section">
        <div className="hr-container">
          <div className="hr-intro__grid">
            <div className="hr-intro__media hr-reveal">
              <img
                src={HR_INTRO_CONTENT.image}
                alt={HR_INTRO_CONTENT.imageAlt}
                className="hr-intro__img"
              />
            </div>

            <div className="hr-reveal" style={{ "--hr-delay": "80ms" }}>
              <span className="hr-kicker">{HR_INTRO_CONTENT.kicker}</span>
              <h2 className="hr-section-title">{HR_INTRO_CONTENT.heading}</h2>
              <div className="hr-intro__paragraphs">
                {HR_INTRO_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our HR & Payroll Capabilities */}
      <section id="capabilities" className="hr-section hr-section--alt">
        <div className="hr-container">
          <div className="hr-section-header hr-reveal">
            <span className="hr-kicker">WHAT WE OFFER</span>
            <h2 className="hr-section-title">Comprehensive Solutions for Your Workforce</h2>
            <p className="hr-section-desc">
              Practical modules designed to organise employee records, simplify daily attendance and
              leave workflows, and support dependable monthly payroll processing.
            </p>
          </div>

          <div className="hr-cap-list">
            {HR_CAPABILITIES.map((cap, index) => {
              const CapIcon = CAPABILITY_ICON_MAP[cap.iconName] || Users;
              const isWide = index === HR_CAPABILITIES.length - 1;
              return (
                <article
                  key={cap.id}
                  className={`hr-cap-row hr-reveal${isWide ? " hr-cap-row--wide" : ""}`}
                  style={{ "--hr-delay": `${(index % 4) * 55}ms` }}
                >
                  <div className="hr-cap-row__icon" aria-hidden="true">
                    <CapIcon size={20} />
                  </div>
                  <div>
                    <h3 className="hr-cap-row__title">
                      {cap.num} — {cap.title}
                    </h3>
                    <p className="hr-cap-row__desc">{cap.description}</p>
                    <ul className="hr-showcase-panel__points" style={{ marginTop: "0.75rem" }}>
                      {cap.highlights.map((point) => (
                        <li key={point}>
                          <CheckCircle2 size={14} aria-hidden="true" />
                          <span>{point}</span>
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

      {/* 5. Interactive HR Management Showcase */}
      <section id="showcase" className="hr-section">
        <div className="hr-container">
          <div className="hr-section-header hr-reveal">
            <span className="hr-kicker">HR SOLUTIONS IN ACTION</span>
            <h2 className="hr-section-title">Everything Your HR Team Needs, Connected</h2>
            <p className="hr-section-desc">
              Explore illustrative workflow views across employee records, payroll runs, attendance,
              self-service and operational reporting.
            </p>
          </div>

          <div
            className="hr-showcase-tabs hr-reveal"
            role="tablist"
            aria-label="HR management views"
          >
            {HR_SHOWCASE_TABS.map((tab) => {
              const isActive = tab.id === activeShowcase.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`hr-showcase-tab${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveShowcaseId(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="hr-showcase-panel hr-reveal" role="tabpanel">
            <div className="hr-demo-window">
              <div className="hr-demo-window__bar">
                <span className="hr-demo-window__tag">{activeShowcase.badge}</span>
                <span className="hr-demo-metric__label">Sample UI Preview</span>
              </div>

              <div className="hr-demo-window__body">
                <div className="hr-demo-metrics">
                  {activeShowcase.metrics.map((metric) => (
                    <div key={metric.label} className="hr-demo-metric">
                      <div className="hr-demo-metric__label">{metric.label}</div>
                      <div className="hr-demo-metric__val">{metric.value}</div>
                    </div>
                  ))}
                </div>

                <div className="hr-demo-rows" role="table" aria-label={activeShowcase.label}>
                  <div
                    className="hr-demo-row"
                    role="row"
                    style={{ background: "rgba(11, 114, 134, 0.05)", fontWeight: 700 }}
                  >
                    <span className="hr-demo-metric__label">{activeShowcase.headers[0]}</span>
                    <span className="hr-demo-metric__label">{activeShowcase.headers[1]}</span>
                    <span className="hr-demo-metric__label">{activeShowcase.headers[2]}</span>
                  </div>
                  {activeShowcase.rows.map((row) => (
                    <div key={row.col1} className="hr-demo-row" role="row">
                      <span className="hr-demo-row__primary">{row.col1}</span>
                      <span className="hr-demo-row__secondary">{row.col2}</span>
                      <span
                        className="hr-demo-row__status"
                        style={
                          row.status === "pending"
                            ? {
                                background: "rgba(217, 119, 6, 0.12)",
                                color: "#b45309",
                              }
                            : undefined
                        }
                      >
                        {row.col3}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <span className="hr-showcase-panel__badge">{activeShowcase.shortLabel} Module</span>
              <h3 className="hr-showcase-panel__title">{activeShowcase.label}</h3>
              <p className="hr-showcase-panel__desc">{activeShowcase.summary}</p>
              <ul className="hr-showcase-panel__points">
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{activeShowcase.note}</span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Configured around your company policies, roles and approval steps.</span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Connected with attendance, leave and payroll records to prevent duplicate entry.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Implementation Process */}
      <section id="process" className="hr-section hr-section--alt">
        <div className="hr-container">
          <div className="hr-section-header hr-reveal">
            <span className="hr-kicker">IMPLEMENTATION PROCESS</span>
            <h2 className="hr-section-title">From Requirements to Everyday Operations</h2>
            <p className="hr-section-desc">
              A structured rollout approach that validates payroll rules, leave policies and team
              workflows before going live.
            </p>
          </div>

          <div className="hr-timeline hr-reveal">
            <div className="hr-timeline__track" aria-hidden="true">
              <div className="hr-timeline__progress" />
            </div>

            {HR_PROCESS_STEPS.map((step) => (
              <div key={step.num} className="hr-stage">
                <div className="hr-stage__node" aria-hidden="true" />
                <div>
                  <span className="hr-stage__num">Stage {step.num}</span>
                  <h3 className="hr-stage__title">{step.title}</h3>
                  <p className="hr-stage__desc">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Business Benefits */}
      <section className="hr-section">
        <div className="hr-container">
          <div className="hr-benefits__grid">
            <div className="hr-reveal">
              <span className="hr-kicker">{HR_BENEFITS_CONTENT.kicker}</span>
              <h2 className="hr-section-title">{HR_BENEFITS_CONTENT.heading}</h2>
              <p className="hr-section-desc">{HR_BENEFITS_CONTENT.description}</p>

              <ul className="hr-benefits__list">
                {HR_BENEFITS_CONTENT.benefits.map((benefit) => (
                  <li key={benefit} className="hr-benefit-item">
                    <span className="hr-benefit-item__icon" aria-hidden="true">
                      <Check size={14} />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="hr-benefits__media hr-reveal" style={{ "--hr-delay": "90ms" }}>
              <img
                src={HR_BENEFITS_CONTENT.image}
                alt={HR_BENEFITS_CONTENT.imageAlt}
                className="hr-benefits__img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Connected HR & Payroll Ecosystem */}
      <section id="ecosystem" className="hr-section hr-section--alt">
        <div className="hr-container">
          <div className="hr-section-header hr-section-header--center hr-reveal">
            <span className="hr-kicker">CONNECTED WORKFLOWS</span>
            <h2 className="hr-section-title">Bringing Your Workforce Operations Together</h2>
            <p className="hr-section-desc">
              Select or hover over any module to see how it connects within the central HR &amp;
              Payroll Management hub.
            </p>
          </div>

          <div className="hr-eco-wrap hr-reveal">
            <div className="hr-eco-hub-grid">
              {HR_ECOSYSTEM_MODULES.slice(0, 3).map((mod) => {
                const ModIcon = ECO_ICON_MAP[mod.id] || Users;
                const isActive = mod.id === activeEcoModule.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    className={`hr-eco-node${isActive ? " is-active" : ""}`}
                    onMouseEnter={() => setActiveEcoId(mod.id)}
                    onFocus={() => setActiveEcoId(mod.id)}
                    onClick={() => setActiveEcoId(mod.id)}
                    aria-pressed={isActive}
                  >
                    <div className="hr-eco-node__icon" aria-hidden="true">
                      <ModIcon size={17} />
                    </div>
                    <div>
                      <strong>{mod.title}</strong>
                      <span>{mod.shortDesc}</span>
                    </div>
                  </button>
                );
              })}

              <div className="hr-eco-center">
                <Network size={28} aria-hidden="true" />
                <span>Core Hub</span>
                <strong>HR &amp; Payroll Management</strong>
              </div>

              {HR_ECOSYSTEM_MODULES.slice(3).map((mod) => {
                const ModIcon = ECO_ICON_MAP[mod.id] || Users;
                const isActive = mod.id === activeEcoModule.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    className={`hr-eco-node${isActive ? " is-active" : ""}`}
                    onMouseEnter={() => setActiveEcoId(mod.id)}
                    onFocus={() => setActiveEcoId(mod.id)}
                    onClick={() => setActiveEcoId(mod.id)}
                    aria-pressed={isActive}
                  >
                    <div className="hr-eco-node__icon" aria-hidden="true">
                      <ModIcon size={17} />
                    </div>
                    <div>
                      <strong>{mod.title}</strong>
                      <span>{mod.shortDesc}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="hr-eco-detail" aria-live="polite">
              <h3 className="hr-eco-detail__title">{activeEcoModule.title}</h3>
              <p className="hr-eco-detail__desc">{activeEcoModule.detail}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Explore PIRNAV's HRMS Product */}
      <section className="hr-section">
        <div className="hr-container">
          <div className="hr-product-box hr-reveal">
            <div>
              <span className="hr-kicker">{HR_PRODUCT_SPOTLIGHT.kicker}</span>
              <h2 className="hr-section-title">{HR_PRODUCT_SPOTLIGHT.heading}</h2>
              <p className="hr-section-desc">{HR_PRODUCT_SPOTLIGHT.description}</p>

              <div className="hr-product-actions">
                <a
                  href={HR_PRODUCT_SPOTLIGHT.deployedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hr-btn hr-btn--primary"
                >
                  {HR_PRODUCT_SPOTLIGHT.exploreLabel}
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="hr-btn hr-btn--outline-dark"
                  onClick={handleBookDemo}
                >
                  {HR_PRODUCT_SPOTLIGHT.demoLabel}
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div>
              <span className="hr-showcase-panel__badge">{HR_PRODUCT_SPOTLIGHT.productTitle}</span>
              <ul className="hr-product-features" style={{ marginTop: "0.9rem" }}>
                {HR_PRODUCT_SPOTLIGHT.features.map((feature) => (
                  <li key={feature}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Industries We Support */}
      <section className="hr-section hr-section--alt">
        <div className="hr-container">
          <div className="hr-section-header hr-reveal">
            <span className="hr-kicker">INDUSTRY APPLICATIONS</span>
            <h2 className="hr-section-title">HR Solutions for Different Business Environments</h2>
            <p className="hr-section-desc">
              Adaptable workforce workflows suited to organisations with office-based, multi-shift,
              or distributed teams.
            </p>
          </div>

          <div className="hr-industries__grid">
            {HR_INDUSTRIES.map((industry, index) => {
              const IndIcon = INDUSTRY_ICON_MAP[industry.iconName] || Briefcase;
              return (
                <article
                  key={industry.title}
                  className="hr-industry-item hr-reveal"
                  style={{ "--hr-delay": `${(index % 3) * 55}ms` }}
                >
                  <div className="hr-industry-item__icon" aria-hidden="true">
                    <IndIcon size={19} />
                  </div>
                  <div>
                    <h3 className="hr-industry-item__title">{industry.title}</h3>
                    <p className="hr-industry-item__desc">{industry.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Data Security & Access Management */}
      <section className="hr-section">
        <div className="hr-container">
          <div className="hr-section-header hr-reveal">
            <span className="hr-kicker">RESPONSIBLE WORKFORCE MANAGEMENT</span>
            <h2 className="hr-section-title">Protecting Sensitive Employee Information</h2>
            <p className="hr-section-desc">
              Employee records and payroll details require clear boundaries. We design HR workflows
              with practical access controls and organised record handling.
            </p>
          </div>

          <div className="hr-security__grid">
            {HR_SECURITY_ITEMS.map((item, index) => {
              const SecIcon = SECURITY_ICON_MAP[item.iconName] || ShieldCheck;
              return (
                <article
                  key={item.title}
                  className="hr-security-item hr-reveal"
                  style={{ "--hr-delay": `${(index % 3) * 55}ms` }}
                >
                  <SecIcon size={20} aria-hidden="true" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. Why Choose PIRNAV? */}
      <section className="hr-section hr-section--alt">
        <div className="hr-container">
          <div className="hr-section-header hr-reveal">
            <span className="hr-kicker">WHY PIRNAV</span>
            <h2 className="hr-section-title">A Practical Approach to HR &amp; Payroll Management</h2>
          </div>

          <div className="hr-why__grid">
            {HR_WHY_ITEMS.map((item, index) => {
              const WhyIcon = WHY_ICON_MAP[item.iconName] || Compass;
              return (
                <article
                  key={item.title}
                  className="hr-why-item hr-reveal"
                  style={{ "--hr-delay": `${index * 60}ms` }}
                >
                  <div className="hr-why-item__icon" aria-hidden="true">
                    <WhyIcon size={20} />
                  </div>
                  <h3 className="hr-why-item__title">{item.title}</h3>
                  <p className="hr-why-item__desc">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. Frequently Asked Questions */}
      <section id="faqs" className="hr-section"><div className="hr-container"><div className="hr-faq-wrap"><div className="hr-section-header hr-section-header--center hr-reveal"><span className="hr-kicker">FAQS</span><h2 className="hr-section-title">Frequently Asked Questions</h2></div><div className="hr-faq-list hr-reveal">{HR_FAQS.map((faq, index) => { const isOpen = openFaqIndex === index; return <div key={faq.question} className={`hr-faq-item${isOpen ? " is-open" : ""}`}><button type="button" className="hr-faq-trigger" aria-expanded={isOpen} onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}><span>{faq.question}</span><span className="hr-faq-icon" aria-hidden="true">{isOpen ? <Minus size={14} /> : <Plus size={14} />}</span></button><div className="hr-faq-collapse"><div className="hr-faq-collapse__inner"><p className="hr-faq-answer">{faq.answer}</p></div></div></div>; })}</div></div></div></section>

      {/* 14. Final Call to Action */}
      <section className="hr-cta-section">
        <div className="hr-container">
          <div className="hr-cta-banner hr-reveal">
            <div className="hr-cta-banner__copy">
              <h2 className="hr-cta-banner__title">{HR_CTA_CONTENT.heading}</h2>
              <p className="hr-cta-banner__desc">{HR_CTA_CONTENT.description}</p>
            </div>

            <div className="hr-hero__actions">
              <button type="button" className="hr-btn hr-btn--light" onClick={handleDiscussHr}>
                {HR_CTA_CONTENT.primaryCtaLabel}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="hr-btn hr-btn--secondary"
                onClick={() => scrollToSection("capabilities")}
              >
                {HR_CTA_CONTENT.secondaryCtaLabel}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
