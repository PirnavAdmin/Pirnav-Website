import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Briefcase,
  CalendarRange,
  Check,
  CheckCircle2,
  ChevronRight,
  Compass,
  Factory,
  FileCheck2,
  FileText,
  Flag,
  GraduationCap,
  HeartPulse,
  HelpCircle,
  Home,
  Kanban,
  Laptop,
  Layers,
  Network,
  PlayCircle,
  Settings,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Target,
  Users,
  Wrench,
  Minus,
  Plus,
} from "lucide-react";
import {
  PM_BENEFITS_CONTENT,
  PM_CAPABILITIES,
  PM_CTA_CONTENT,
  PM_DELIVERABLES,
  PM_ECOSYSTEM_NODES,
  PM_FAQS,
  PM_FEATURED_CAPABILITIES,
  PM_HERO_CONTENT,
  PM_INDUSTRIES,
  PM_INTRO_CONTENT,
  PM_METHODOLOGIES,
  PM_PROCESS_STEPS,
  PM_SECTION_NAV,
  PM_SHOWCASE_TABS,
  PM_TOOLS,
  PM_WHY_ITEMS,
} from "./project-management/projectManagementData.js";
import "./shared/ServiceOverviewCommon.css";
import "./project-management/ProjectManagementPage.css";

const ICON_MAP = {
  AlertTriangle,
  BarChart3,
  Briefcase,
  CalendarRange,
  CheckCircle2,
  Compass,
  Factory,
  FileCheck2,
  Flag,
  GraduationCap,
  HeartPulse,
  Kanban,
  Laptop,
  Layers,
  PlayCircle,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Target,
  Users,
};

const NAV_ICON_MAP = {
  overview: Layers,
  capabilities: Kanban,
  showcase: BarChart3,
  process: Settings,
  methodologies: Compass,
  ecosystem: Network,
  faqs: HelpCircle,
};

export default function ProjectManagementServices() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState("overview");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [isSubnavFixed, setIsSubnavFixed] = useState(false);
  const [activeShowcaseId, setActiveShowcaseId] = useState(PM_SHOWCASE_TABS[0].id);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeMethodId, setActiveMethodId] = useState(PM_METHODOLOGIES[0].id);
  const [activeEcoId, setActiveEcoId] = useState(PM_ECOSYSTEM_NODES[0].id);

  const pageRef = useRef(null);
  const subnavSentinelRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl) return undefined;

    const revealEls = pageEl.querySelectorAll(".pm-reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("pm-is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("pm-is-visible");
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
      let currentId = PM_SECTION_NAV[0].id;
      for (const item of PM_SECTION_NAV) {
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

  const handleDiscussProject = useCallback(() => {
    navigate(
      `/contact?subject=${encodeURIComponent("Project Management Services")}#get-in-touch`
    );
  }, [navigate]);

  const activeShowcase =
    PM_SHOWCASE_TABS.find((tab) => tab.id === activeShowcaseId) || PM_SHOWCASE_TABS[0];

  const activeMethod =
    PM_METHODOLOGIES.find((m) => m.id === activeMethodId) || PM_METHODOLOGIES[0];

  const activeEcoNode =
    PM_ECOSYSTEM_NODES.find((node) => node.id === activeEcoId) || PM_ECOSYSTEM_NODES[0];

  return (
    <div className="pm-page" ref={pageRef}>
      {/* 1. Hero Section */}
      <section className="pm-hero" aria-label="Project Management Services Hero">
        <div className="pm-container">
          <nav className="pm-breadcrumb" aria-label="Breadcrumb">
            <span className="pm-breadcrumb__item">
              <Home size={13} aria-hidden="true" />
              <Link to="/">Home</Link>
            </span>
            <ChevronRight size={13} className="pm-breadcrumb__sep" aria-hidden="true" />
            <span className="pm-breadcrumb__item">
              <Link to="/services">Services</Link>
            </span>
            <ChevronRight size={13} className="pm-breadcrumb__sep" aria-hidden="true" />
            <span className="pm-breadcrumb__current" aria-current="page">
              Project Management Services
            </span>
          </nav>

          <div className="pm-hero__grid">
            <div>
              <span className="pm-hero__kicker">{PM_HERO_CONTENT.kicker}</span>
              <h1 className="pm-hero__title">{PM_HERO_CONTENT.heading}</h1>
              <div className="pm-hero__copy-body">
                {PM_HERO_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="pm-hero__actions">
                <button
                  type="button"
                  className="pm-btn pm-btn--primary"
                  onClick={handleDiscussProject}
                >
                  {PM_HERO_CONTENT.primaryCtaLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="pm-btn pm-btn--secondary"
                  onClick={() => scrollToSection("capabilities")}
                >
                  {PM_HERO_CONTENT.secondaryCtaLabel}
                </button>
              </div>
            </div>

            <div className="pm-hero__visual">
              <div className="pm-hero__media">
                <img
                  src={PM_HERO_CONTENT.image}
                  alt={PM_HERO_CONTENT.imageAlt}
                  className="pm-hero__img"
                />
                <span className="pm-hero__status-pill">
                  <span className="pm-pulse-dot" aria-hidden="true" />
                  Milestone Tracking Active
                </span>
              </div>

              <div className="pm-hero__mini-board" aria-label="Illustrative project progress">
                <div className="pm-hero__mini-head">
                  <span>{PM_HERO_CONTENT.miniBoardTitle}</span>
                  <span>{PM_HERO_CONTENT.miniBoardTag}</span>
                </div>
                <div className="pm-hero__gantt-bars">
                  {PM_HERO_CONTENT.miniBars.map((bar) => (
                    <div key={bar.label} className="pm-hero__gantt-item">
                      <span>{bar.label}</span>
                      <div className="pm-hero__bar-track">
                        <div className="pm-hero__bar-fill" style={{ width: `${bar.pct}%` }} />
                      </div>
                      <span>{bar.progress}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Section Navigation */}
      <div ref={subnavSentinelRef} className="pm-subnav-sentinel" aria-hidden="true" />
      {isSubnavFixed && <div className="pm-subnav-spacer" aria-hidden="true" />}
      <nav
        className={`pm-subnav${isSubnavFixed ? " pm-subnav--fixed" : ""}`}
        aria-label="Project Management page sections"
      >
        <div className="pm-container">
          <div className="pm-subnav__list">
            {PM_SECTION_NAV.map((item) => {
              const NavIcon = NAV_ICON_MAP[item.id] || Layers;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`pm-subnav__item${isActive ? " is-active" : ""}`}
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

      {/* 3. About Our Project Management Services */}
      <section id="overview" className="pm-section">
        <div className="pm-container">
          <div className="pm-intro__grid">
            <div className="pm-intro__media pm-reveal">
              <img
                src={PM_INTRO_CONTENT.image}
                alt={PM_INTRO_CONTENT.imageAlt}
                className="pm-intro__img"
                loading="lazy"
              />
            </div>

            <div className="pm-reveal" style={{ "--pm-delay": "80ms" }}>
              <span className="pm-kicker">{PM_INTRO_CONTENT.kicker}</span>
              <h2 className="pm-section-title">{PM_INTRO_CONTENT.heading}</h2>
              <div className="pm-intro__paragraphs">
                {PM_INTRO_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Project Management Capabilities */}
      <section id="capabilities" className="pm-section pm-section--alt">
        <div className="pm-container">
          <div className="pm-section-header pm-reveal">
            <span className="pm-kicker">WHAT WE OFFER</span>
            <h2 className="pm-section-title">Comprehensive Support Across the Project Lifecycle</h2>
          </div>

          <div className="pm-cap-featured">
            {PM_FEATURED_CAPABILITIES.map((cap, index) => {
              const CapIcon = ICON_MAP[cap.iconName] || CalendarRange;
              return (
                <article
                  key={cap.num}
                  className="pm-cap-pillar pm-reveal"
                  style={{ "--pm-delay": `${index * 60}ms` }}
                >
                  <div className="pm-cap-pillar__head">
                    <div className="pm-cap-row__icon" aria-hidden="true">
                      <CapIcon size={20} />
                    </div>
                    <div>
                      <span className="pm-cap-row__num">Core Capability {cap.num}</span>
                      <h3 className="pm-cap-row__title">{cap.title}</h3>
                    </div>
                  </div>
                  <p className="pm-cap-row__desc">{cap.description}</p>
                </article>
              );
            })}
          </div>

          <div className="pm-cap-list">
            {PM_CAPABILITIES.map((cap, index) => {
              const CapIcon = ICON_MAP[cap.iconName] || Compass;
              return (
                <article
                  key={cap.num}
                  className="pm-cap-row pm-reveal"
                  style={{ "--pm-delay": `${(index % 4) * 55}ms` }}
                >
                  <div className="pm-cap-row__icon" aria-hidden="true">
                    <CapIcon size={19} />
                  </div>
                  <div>
                    <span className="pm-cap-row__num">{cap.num}</span>
                    <h3 className="pm-cap-row__title">{cap.title}</h3>
                    <p className="pm-cap-row__desc">{cap.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Interactive Project Management Showcase */}
      <section id="showcase" className="pm-section">
        <div className="pm-container">
          <div className="pm-section-header pm-reveal">
            <span className="pm-kicker">PROJECT MANAGEMENT IN ACTION</span>
            <h2 className="pm-section-title">Complete Visibility Across Your Projects</h2>
            <p className="pm-section-desc">
              Bring project plans, team activities, milestones and delivery information together
              through structured management workflows.
            </p>
          </div>

          <div
            className="pm-showcase-tabs pm-reveal"
            role="tablist"
            aria-label="Project management dashboard views"
          >
            {PM_SHOWCASE_TABS.map((tab) => {
              const isActive = tab.id === activeShowcase.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`pm-showcase-tab${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveShowcaseId(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="pm-showcase-panel" role="tabpanel" key={activeShowcase.id}>
            <div className="pm-demo-window">
              <div className="pm-demo-window__bar">
                <span className="pm-demo-window__tag">{activeShowcase.badge}</span>
                <span>Illustrative Demonstration Data</span>
              </div>

              <div className="pm-demo-window__body">
                {activeShowcase.type === "gantt" && (
                  <div className="pm-gantt-list">
                    {activeShowcase.items.map((item) => (
                      <div key={item.phase} className="pm-gantt-row">
                        <div className="pm-gantt-row__top">
                          <span>{item.phase}</span>
                          <span className="pm-gantt-row__dates">{item.dates}</span>
                        </div>
                        <div className="pm-gantt-track">
                          <div
                            className="pm-gantt-bar"
                            style={{ left: item.left, width: item.width }}
                          />
                        </div>
                        <div className="pm-gantt-row__meta">{item.meta}</div>
                      </div>
                    ))}
                  </div>
                )}

                {activeShowcase.type === "kanban" && (
                  <div className="pm-kanban-grid">
                    {activeShowcase.columns.map((col) => (
                      <div key={col.title} className="pm-kanban-col">
                        <div className="pm-kanban-col__title">
                          <span>{col.title}</span>
                          <span>{col.count}</span>
                        </div>
                        {col.cards.map((card) => (
                          <div key={card.name} className="pm-kanban-card">
                            <div className="pm-kanban-card__name">{card.name}</div>
                            <div className="pm-kanban-card__meta">{card.meta}</div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}

                {activeShowcase.type === "table" && (
                  <>
                    <div className="pm-demo-metrics">
                      {activeShowcase.metrics.map((metric) => (
                        <div key={metric.label} className="pm-demo-metric">
                          <div className="pm-demo-metric__label">{metric.label}</div>
                          <div className="pm-demo-metric__val">{metric.value}</div>
                        </div>
                      ))}
                    </div>
                    <div className="pm-demo-rows">
                      {activeShowcase.rows.map((row) => (
                        <div key={row.col1} className="pm-demo-row">
                          <span className="pm-demo-row__primary">{row.col1}</span>
                          <span className="pm-demo-row__secondary">{row.col2}</span>
                          <span
                            className={`pm-demo-row__status${
                              row.warn ? " pm-demo-row__status--warn" : ""
                            }`}
                          >
                            {row.col3}
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div>
              <span className="pm-showcase-panel__badge">{activeShowcase.badge}</span>
              <h3 className="pm-showcase-panel__title">{activeShowcase.heading}</h3>
              <p className="pm-showcase-panel__desc">{activeShowcase.description}</p>
              <ul className="pm-showcase-panel__points">
                {activeShowcase.highlights.map((point) => (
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

      {/* 6. Our Project Management Process */}
      <section id="process" className="pm-section pm-section--alt">
        <div className="pm-container">
          <div className="pm-section-header pm-reveal">
            <span className="pm-kicker">HOW WE WORK</span>
            <h2 className="pm-section-title">A Structured Approach from Initiation to Delivery</h2>
            <p className="pm-section-desc">
              Select any lifecycle stage to highlight how planning, coordination and governance
              progress from project initiation through operational handover.
            </p>
          </div>

          <div className="pm-timeline pm-reveal">
            <div className="pm-timeline__track" aria-hidden="true">
              <div className="pm-timeline__progress" />
            </div>

            {PM_PROCESS_STEPS.map((step, index) => {
              const StepIcon = ICON_MAP[step.iconName] || Flag;
              const isActive = activeStageIdx === index;
              return (
                <button
                  key={step.num}
                  type="button"
                  className={`pm-stage${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveStageIdx(index)}
                  aria-expanded={isActive}
                >
                  <div className="pm-stage__node" aria-hidden="true">
                    <StepIcon size={15} />
                  </div>
                  <div>
                    <span className="pm-stage__num">Stage {step.num}</span>
                    <h3 className="pm-stage__title">{step.title}</h3>
                    <p className="pm-stage__desc">{step.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Project Delivery Methodologies */}
      <section id="methodologies" className="pm-section">
        <div className="pm-container">
          <div className="pm-section-header pm-reveal">
            <span className="pm-kicker">FLEXIBLE DELIVERY APPROACH</span>
            <h2 className="pm-section-title">The Right Management Approach for Every Project</h2>
            <p className="pm-section-desc">
              Different projects require different management approaches. PIRNAV supports delivery
              planning based on project complexity, business requirements, stakeholder expectations
              and operational needs.
            </p>
          </div>

          <div className="pm-method-tabs pm-reveal" role="tablist" aria-label="Delivery methodologies">
            {PM_METHODOLOGIES.map((method) => {
              const isActive = method.id === activeMethod.id;
              return (
                <button
                  key={method.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`pm-method-tab${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveMethodId(method.id)}
                >
                  <span className="pm-method-tab__title">{method.title}</span>
                  <span className="pm-method-tab__sub">{method.subtitle}</span>
                </button>
              );
            })}
          </div>

          <div className="pm-method-panel pm-reveal" role="tabpanel">
            <div>
              <span className="pm-showcase-panel__badge">{activeMethod.subtitle}</span>
              <h3 className="pm-showcase-panel__title">{activeMethod.title}</h3>
              <p className="pm-showcase-panel__desc">{activeMethod.description}</p>
              <ul className="pm-showcase-panel__points">
                {activeMethod.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pm-method-diagram">
              <div className="pm-method-diagram__label">{activeMethod.diagramLabel}</div>
              <div className="pm-method-steps">
                {activeMethod.diagramSteps.map((step) => (
                  <div key={step.title} className="pm-method-step">
                    <strong>{step.title}</strong>
                    <span>{step.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Connected Project Management Ecosystem */}
      <section id="ecosystem" className="pm-section pm-section--alt">
        <div className="pm-container">
          <div className="pm-section-header pm-section-header--center pm-reveal">
            <span className="pm-kicker">CONNECTED LIFECYCLE</span>
            <h2 className="pm-section-title">Connecting People, Processes and Project Delivery</h2>
            <p className="pm-section-desc">
              Hover, focus or select any discipline around the central Project Management hub to see
              how activities connect throughout delivery.
            </p>
          </div>

          <div className="pm-eco-wrap pm-reveal">
            <div className="pm-eco-hub-grid">
              <div className="pm-eco-col">
                {PM_ECOSYSTEM_NODES.slice(0, 4).map((node) => {
                  const NodeIcon = ICON_MAP[node.iconName] || Target;
                  const isActive = node.id === activeEcoNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      className={`pm-eco-node${isActive ? " is-active" : ""}`}
                      onMouseEnter={() => setActiveEcoId(node.id)}
                      onFocus={() => setActiveEcoId(node.id)}
                      onClick={() => setActiveEcoId(node.id)}
                      aria-pressed={isActive}
                    >
                      <div className="pm-eco-node__icon" aria-hidden="true">
                        <NodeIcon size={17} />
                      </div>
                      <div>
                        <strong>{node.title}</strong>
                        <span>{node.shortDesc}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pm-eco-center">
                <Network size={28} aria-hidden="true" />
                <span>Central Hub</span>
                <strong>Project Management</strong>
              </div>

              <div className="pm-eco-col">
                {PM_ECOSYSTEM_NODES.slice(4).map((node) => {
                  const NodeIcon = ICON_MAP[node.iconName] || ShieldCheck;
                  const isActive = node.id === activeEcoNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      className={`pm-eco-node${isActive ? " is-active" : ""}`}
                      onMouseEnter={() => setActiveEcoId(node.id)}
                      onFocus={() => setActiveEcoId(node.id)}
                      onClick={() => setActiveEcoId(node.id)}
                      aria-pressed={isActive}
                    >
                      <div className="pm-eco-node__icon" aria-hidden="true">
                        <NodeIcon size={17} />
                      </div>
                      <div>
                        <strong>{node.title}</strong>
                        <span>{node.shortDesc}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pm-eco-detail" aria-live="polite">
              <h3 className="pm-eco-detail__title">{activeEcoNode.title}</h3>
              <p className="pm-eco-detail__desc">{activeEcoNode.detail}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Business Benefits */}
      <section className="pm-section">
        <div className="pm-container">
          <div className="pm-benefits__grid">
            <div className="pm-reveal">
              <span className="pm-kicker">{PM_BENEFITS_CONTENT.kicker}</span>
              <h2 className="pm-section-title">{PM_BENEFITS_CONTENT.heading}</h2>
              <p className="pm-section-desc">{PM_BENEFITS_CONTENT.description}</p>

              <ul className="pm-benefits__list">
                {PM_BENEFITS_CONTENT.benefits.map((benefit) => (
                  <li key={benefit} className="pm-benefit-item">
                    <span className="pm-benefit-item__icon" aria-hidden="true">
                      <Check size={14} />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pm-benefits__media pm-reveal" style={{ "--pm-delay": "90ms" }}>
              <img
                src={PM_BENEFITS_CONTENT.image}
                alt={PM_BENEFITS_CONTENT.imageAlt}
                className="pm-benefits__img"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 10. Project Management Tools & Technologies */}
      <section className="pm-section pm-section--alt">
        <div className="pm-container">
          <div className="pm-section-header pm-reveal">
            <span className="pm-kicker">TOOLS &amp; PLATFORMS</span>
            <h2 className="pm-section-title">Supporting Collaborative and Organised Project Delivery</h2>
            <p className="pm-section-desc">
              Project management tools help teams organise tasks, monitor timelines, communicate
              effectively and maintain visibility across project activities. Tool selection depends
              on project requirements and the organisation&apos;s existing technology environment.
            </p>
          </div>

          <div className="pm-tools-grid pm-reveal">
            {PM_TOOLS.map((tool) => (
              <div key={tool.name} className="pm-tool-item">
                <Wrench size={16} color="#0b7286" aria-hidden="true" />
                <div>
                  <div className="pm-tool-item__name">{tool.name}</div>
                  <div className="pm-tool-item__cat">{tool.category}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Industries We Support */}
      <section className="pm-section">
        <div className="pm-container">
          <div className="pm-section-header pm-reveal">
            <span className="pm-kicker">POTENTIAL APPLICATION AREAS</span>
            <h2 className="pm-section-title">Project Management Across Business Environments</h2>
            <p className="pm-section-desc">
              Structured coordination and milestone tracking practices applicable across varied
              organisational environments.
            </p>
          </div>

          <div className="pm-industries__grid">
            {PM_INDUSTRIES.map((industry, index) => {
              const IndIcon = ICON_MAP[industry.iconName] || Briefcase;
              return (
                <article
                  key={industry.title}
                  className="pm-industry-item pm-reveal"
                  style={{ "--pm-delay": `${(index % 3) * 55}ms` }}
                >
                  <div className="pm-industry-item__icon" aria-hidden="true">
                    <IndIcon size={19} />
                  </div>
                  <div>
                    <h3 className="pm-industry-item__title">{industry.title}</h3>
                    <p className="pm-industry-item__desc">{industry.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. Project Deliverables */}
      <section className="pm-section pm-section--alt">
        <div className="pm-container">
          <div className="pm-section-header pm-reveal">
            <span className="pm-kicker">WHAT YOU CAN EXPECT</span>
            <h2 className="pm-section-title">Clear Documentation Throughout the Project Lifecycle</h2>
          </div>

          <div className="pm-deliverables-grid">
            {PM_DELIVERABLES.map((item, index) => (
              <article
                key={item.title}
                className="pm-deliverable-item pm-reveal"
                style={{ "--pm-delay": `${(index % 4) * 45}ms` }}
              >
                <div className="pm-deliverable-item__icon" aria-hidden="true">
                  <FileText size={18} />
                </div>
                <div>
                  <h3 className="pm-deliverable-item__title">{item.title}</h3>
                  <p className="pm-deliverable-item__desc">{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="pm-deliverables-note">
            Note: Actual project deliverables and documentation depth depend on the agreed project
            scope and engagement structure.
          </p>
        </div>
      </section>

      {/* 13. Why Choose PIRNAV? */}
      <section className="pm-section">
        <div className="pm-container">
          <div className="pm-section-header pm-reveal">
            <span className="pm-kicker">WHY PIRNAV</span>
            <h2 className="pm-section-title">
              A Practical and Collaborative Approach to Project Delivery
            </h2>
          </div>

          <div className="pm-why__grid">
            {PM_WHY_ITEMS.map((item, index) => {
              const WhyIcon = ICON_MAP[item.iconName] || Compass;
              return (
                <article
                  key={item.title}
                  className="pm-why-item pm-reveal"
                  style={{ "--pm-delay": `${(index % 3) * 55}ms` }}
                >
                  <div className="pm-why-item__icon" aria-hidden="true">
                    <WhyIcon size={19} />
                  </div>
                  <h3 className="pm-why-item__title">{item.title}</h3>
                  <p className="pm-why-item__desc">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 14. Frequently Asked Questions */}
      <section id="faqs" className="pm-section pm-section--alt"><div className="pm-container"><div className="pm-faq-wrap"><div className="pm-section-header pm-section-header--center pm-reveal"><span className="pm-kicker">FAQS</span><h2 className="pm-section-title">Frequently Asked Questions</h2></div><div className="pm-faq-list pm-reveal">{PM_FAQS.map((faq, index) => { const isOpen = openFaqIndex === index; return <div key={faq.question} className={`pm-faq-item${isOpen ? " is-open" : ""}`}><button type="button" className="pm-faq-trigger" aria-expanded={isOpen} onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}><span>{faq.question}</span><span className="pm-faq-icon" aria-hidden="true">{isOpen ? <Minus size={14} /> : <Plus size={14} />}</span></button><div className="pm-faq-collapse"><div className="pm-faq-collapse__inner"><p className="pm-faq-answer">{faq.answer}</p></div></div></div>; })}</div></div></div></section>

      {/* 15. Final Call to Action */}
      <section className="pm-cta-section">
        <div className="pm-container">
          <div className="pm-cta-banner pm-reveal">
            <div className="pm-cta-banner__copy">
              <h2 className="pm-cta-banner__title">{PM_CTA_CONTENT.heading}</h2>
              <p className="pm-cta-banner__desc">{PM_CTA_CONTENT.description}</p>
            </div>

            <div className="pm-hero__actions">
              <button
                type="button"
                className="pm-btn pm-btn--light"
                onClick={handleDiscussProject}
              >
                {PM_CTA_CONTENT.primaryCtaLabel}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <Link to="/services" className="pm-btn pm-btn--secondary">
                {PM_CTA_CONTENT.secondaryCtaLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
