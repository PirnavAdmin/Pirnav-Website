import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  Check,
  ChevronRight,
  ClipboardList,
  Cloud,
  CloudUpload,
  Code2,
  Cpu,
  FlaskConical,
  Globe,
  Headphones,
  HelpCircle,
  Home,
  Laptop,
  Layers,
  LayoutTemplate,
  Lock,
  Minus,
  Monitor,
  Network,
  Palette,
  Plug,
  Plus,
  RefreshCw,
  Rocket,
  Search,
  Server,
  Settings,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  FaAndroid,
  FaAngular,
  FaApple,
  FaAws,
  FaCss3Alt,
  FaDatabase,
  FaDocker,
  FaHtml5,
  FaJsSquare,
  FaMicrosoft,
  FaNodeJs,
  FaReact,
  FaWordpress,
} from "react-icons/fa";
import {
  SiDotnet,
  SiFirebase,
  SiFlutter,
  SiKubernetes,
  SiNextdotjs,
  SiSap,
  SiTypescript,
} from "react-icons/si";
import "./ServiceDetailLayout.css";

const SECTION_NAV = [
  { id: "sdl-overview", label: "Overview", icon: Layers },
  { id: "sdl-capabilities", label: "Capabilities", icon: Cpu },
  { id: "sdl-process", label: "Process", icon: Settings },
  { id: "sdl-technologies", label: "Technologies", icon: Code2 },
  { id: "sdl-benefits", label: "Benefits", icon: Sparkles },
  { id: "sdl-faqs", label: "FAQs", icon: HelpCircle },
];

const ICON_MAP = {
  android: FaAndroid,
  apple: FaApple,
  flutter: SiFlutter,
  react: FaReact,
  angular: FaAngular,
  nextjs: SiNextdotjs,
  javascript: FaJsSquare,
  typescript: SiTypescript,
  html5: FaHtml5,
  css3: FaCss3Alt,
  dotnet: SiDotnet,
  nodejs: FaNodeJs,
  wordpress: FaWordpress,
  firebase: SiFirebase,
  aws: FaAws,
  azure: FaMicrosoft,
  sap: SiSap,
  kubernetes: SiKubernetes,
  docker: FaDocker,
  database: FaDatabase,
  code: Code2,
  globe: Globe,
  layout: LayoutTemplate,
  cart: ShoppingCart,
  analytics: BarChart3,
  smartphone: Smartphone,
  laptop: Laptop,
  monitor: Monitor,
  palette: Palette,
  layers: Layers,
  plug: Plug,
  cloudUpload: CloudUpload,
  cloud: Cloud,
  settings: Settings,
  headphones: Headphones,
  shield: ShieldCheck,
  rocket: Rocket,
  search: Search,
  clipboard: ClipboardList,
  qa: FlaskConical,
  trending: TrendingUp,
  sparkles: Sparkles,
  exchange: ArrowLeftRight,
  network: Network,
  refresh: RefreshCw,
  server: Server,
  sliders: SlidersHorizontal,
  lock: Lock,
};

function renderIcon(key, size = 20) {
  const Icon = ICON_MAP[key] || Layers;
  return <Icon size={size} aria-hidden="true" />;
}

export default function ServiceDetailLayout({ config }) {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  const subnavRef = useRef(null);
  const sentinelRef = useRef(null);

  const [navbarHeight, setNavbarHeight] = useState(64);
  const [subnavHeight, setSubnavHeight] = useState(54);
  const [isSubnavFixed, setIsSubnavFixed] = useState(false);
  const [activeSection, setActiveSection] = useState(SECTION_NAV[0].id);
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

  // Pin subnav below navbar once sentinel scrolls above navbar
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
        setActiveSection(SECTION_NAV[SECTION_NAV.length - 1].id);
        return;
      }

      let currentId = SECTION_NAV[0].id;
      for (const item of SECTION_NAV) {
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

  // Scroll-triggered reveal animations
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

    const revealEls = root.querySelectorAll(".sdl-reveal, .sdl-timeline");
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealEls.forEach((el) => el.classList.add("sdl-is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("sdl-is-visible");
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
    navigate(`/contact?subject=${encodeURIComponent(config.contactSubject)}#get-in-touch`);
  }, [navigate, config.contactSubject]);

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const techCols =
    config.technologies.length === 5 || config.technologies.length === 10
      ? 5
      : 8;

  return (
    <div
      ref={pageRef}
      className="sdl-page"
      style={{
        "--sdl-navbar-h": `${navbarHeight}px`,
        "--sdl-subnav-h": `${subnavHeight}px`,
        "--sdl-tech-cols": techCols,
      }}
    >
      {/* 1. HERO SECTION */}
      <section className="sdl-hero" aria-labelledby="sdl-hero-heading">
        <div className="sdl-container sdl-hero__inner">
          <nav className="sdl-breadcrumb" aria-label="Breadcrumb">
            {config.hero.breadcrumb.map((item, idx) => (
              <span key={item.label} className="sdl-breadcrumb__item">
                {idx > 0 && (
                  <span className="sdl-breadcrumb__sep" aria-hidden="true">
                    <ChevronRight size={14} />
                  </span>
                )}
                {item.to ? (
                  <Link to={item.to}>
                    {idx === 0 && <Home size={14} aria-hidden="true" />}
                    <span>{item.label}</span>
                  </Link>
                ) : (
                  <span className="sdl-breadcrumb__current" aria-current="page">
                    {item.label}
                  </span>
                )}
              </span>
            ))}
          </nav>

          <div className="sdl-hero__grid">
            <div className="sdl-hero__copy">
              <div className="sdl-hero__kicker">{config.hero.kicker}</div>
              <h1 id="sdl-hero-heading" className="sdl-hero__title">
                {config.hero.titlePrefix}{" "}
                <span className="sdl-hero__highlight">
                  {config.hero.titleHighlight}
                  <svg
                    className="sdl-hero__underline"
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

              <p className="sdl-hero__desc">{config.hero.description}</p>

              <div className="sdl-hero__actions">
                <button
                  type="button"
                  className="sdl-btn sdl-btn--primary"
                  onClick={handleDiscussProject}
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight size={17} className="sdl-btn__arrow" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  className="sdl-btn sdl-btn--secondary"
                  onClick={() => scrollToSection("sdl-capabilities")}
                >
                  <span>Explore Our Capabilities</span>
                </button>
              </div>
            </div>

            <div className="sdl-hero__visual">
              <div className="sdl-hero__frame">
                <img
                  src={config.hero.image.src}
                  alt={config.hero.image.alt}
                  className="sdl-hero__img"
                />
              </div>

              {config.hero.badges.map((badge, index) => (
                <span
                  key={badge}
                  className={`sdl-float-badge sdl-float-badge--${index}`}
                  aria-hidden="true"
                >
                  {renderIcon(badge, 21)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. STICKY SECTION NAVIGATION */}
      <div ref={sentinelRef} className="sdl-subnav-sentinel" aria-hidden="true" />
      {isSubnavFixed && (
        <div
          className="sdl-subnav-spacer"
          style={{ height: `${subnavHeight}px` }}
          aria-hidden="true"
        />
      )}
      <nav
        ref={subnavRef}
        className={`sdl-subnav ${isSubnavFixed ? "sdl-subnav--fixed" : ""}`}
        aria-label={`${config.serviceName} page sections`}
      >
        <div className="sdl-container">
          <div className="sdl-subnav__list">
            {SECTION_NAV.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`sdl-subnav__item ${isActive ? "is-active" : ""}`}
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
        id="sdl-overview"
        className="sdl-section sdl-section--surface"
        aria-labelledby="sdl-overview-heading"
      >
        <div className="sdl-container sdl-overview__grid">
          <div className="sdl-overview__media sdl-reveal">
            <img
              src={config.overview.image.src}
              alt={config.overview.image.alt}
              className="sdl-overview__img"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="sdl-reveal" style={{ "--sdl-delay": "90ms" }}>
            <span className="sdl-kicker">SERVICE OVERVIEW</span>
            <h2 id="sdl-overview-heading" className="sdl-section-title">
              {config.overview.heading}
            </h2>
            <p className="sdl-section-desc">{config.overview.description}</p>

            <div className="sdl-overview__pillars">
              {config.overview.pillars.map((pillar) => (
                <div key={pillar.id} className="sdl-pillar">
                  <span className="sdl-pillar__icon" aria-hidden="true">
                    {renderIcon(pillar.iconKey, 20)}
                  </span>
                  <span className="sdl-pillar__label">{pillar.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR CORE CAPABILITIES */}
      <section
        id="sdl-capabilities"
        className="sdl-section sdl-section--tinted"
        aria-labelledby="sdl-capabilities-heading"
      >
        <div className="sdl-container">
          <div className="sdl-section-header sdl-section-header--center sdl-reveal">
            <h2 id="sdl-capabilities-heading" className="sdl-section-title">
              Our Core Capabilities
            </h2>
            <p className="sdl-section-desc">{config.capabilitiesDescription}</p>
          </div>

          <div className="sdl-capabilities__grid">
            {config.capabilities.map((cap, index) => (
              <article
                key={cap.id}
                className="sdl-cap-card sdl-reveal"
                style={{ "--sdl-delay": `${index * 70}ms` }}
              >
                <div className="sdl-cap-card__head">
                  <span className="sdl-cap-card__icon" aria-hidden="true">
                    {renderIcon(cap.iconKey, 22)}
                  </span>
                  <h3 className="sdl-cap-card__title">{cap.title}</h3>
                </div>
                <p className="sdl-cap-card__desc">{cap.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DEVELOPMENT PROCESS – ANIMATED TIMELINE */}
      <section
        id="sdl-process"
        className="sdl-section sdl-section--surface"
        aria-labelledby="sdl-process-heading"
      >
        <div className="sdl-container">
          <div className="sdl-section-header sdl-section-header--center sdl-reveal">
            <span className="sdl-kicker">FROM IDEA TO IMPLEMENTATION</span>
            <h2 id="sdl-process-heading" className="sdl-section-title">
              {config.processHeading}
            </h2>
          </div>

          <div className="sdl-timeline">
            <div className="sdl-timeline__track" aria-hidden="true">
              <div className="sdl-timeline__progress" />
            </div>

            {config.processSteps.map((item, index) => (
              <article
                key={item.step}
                className="sdl-step sdl-reveal"
                style={{ "--sdl-delay": `${index * 80}ms` }}
              >
                <div className="sdl-step__circle" aria-hidden="true">
                  {renderIcon(item.iconKey, 24)}
                </div>
                <span className="sdl-step__num">{item.step}</span>
                <h3 className="sdl-step__title">{item.title}</h3>
                <p className="sdl-step__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BUSINESS BENEFITS */}
      <section
        id="sdl-benefits"
        className="sdl-section sdl-section--tinted"
        aria-labelledby="sdl-benefits-heading"
      >
        <div className="sdl-container sdl-benefits__grid">
          <div className="sdl-benefits__media-wrap sdl-reveal">
            <div className="sdl-benefits__media">
              <img
                src={config.benefits.image.src}
                alt={config.benefits.image.alt}
                className="sdl-benefits__img"
                loading="lazy"
                decoding="async"
              />
            </div>

            {config.benefits.visualBadges?.map((badge, index) => (
              <span
                key={badge.label}
                className={`sdl-benefits__pill sdl-benefits__pill--${index}`}
                aria-hidden="true"
              >
                <span className="sdl-benefits__pill-icon">
                  {renderIcon(badge.iconKey, 15)}
                </span>
                <span>{badge.label}</span>
              </span>
            ))}
          </div>

          <div className="sdl-reveal" style={{ "--sdl-delay": "90ms" }}>
            <span className="sdl-kicker">BUSINESS BENEFITS</span>
            <h2 id="sdl-benefits-heading" className="sdl-section-title">
              Delivering real business value.
            </h2>
            <p className="sdl-section-desc">{config.benefits.description}</p>

            <ul className="sdl-benefits__list">
              {config.benefits.items.map((benefit) => (
                <li key={benefit} className="sdl-benefit-item">
                  <span className="sdl-benefit-item__icon" aria-hidden="true">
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
        id="sdl-technologies"
        className="sdl-section sdl-section--surface"
        aria-labelledby="sdl-tech-heading"
      >
        <div className="sdl-container">
          <div className="sdl-section-header sdl-section-header--center sdl-reveal">
            <h2 id="sdl-tech-heading" className="sdl-section-title">
              Technologies We Work With
            </h2>
            <p className="sdl-section-desc">{config.technologiesDescription}</p>
          </div>

          <div className="sdl-tech__grid">
            {config.technologies.map((tech, index) => (
              <div
                key={tech.id}
                className="sdl-tech-card sdl-reveal"
                style={{ "--sdl-delay": `${index * 45}ms` }}
              >
                <span
                  className="sdl-tech-card__icon"
                  style={{ color: tech.color }}
                  aria-hidden="true"
                >
                  {renderIcon(tech.iconKey, 30)}
                </span>
                <span className="sdl-tech-card__name">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQS & RELATED SERVICES */}
      <section
        id="sdl-faqs"
        className="sdl-section sdl-section--tinted"
        aria-labelledby="sdl-faqs-heading"
      >
        <div className="sdl-container sdl-faq-related__grid">
          <div className="sdl-reveal">
            <h2 id="sdl-faqs-heading" className="sdl-panel-title">
              Frequently Asked Questions
            </h2>
            <div className="sdl-faq-list">
              {config.faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const btnId = `sdl-faq-btn-${faq.id}`;
                const panelId = `sdl-faq-panel-${faq.id}`;
                return (
                  <div
                    key={faq.id}
                    className={`sdl-faq-item ${isOpen ? "is-open" : ""}`}
                  >
                    <button
                      id={btnId}
                      type="button"
                      className="sdl-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(faq.id)}
                    >
                      <span>{faq.question}</span>
                      <span className="sdl-faq-icon" aria-hidden="true">
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="sdl-faq-collapse"
                    >
                      <div className="sdl-faq-collapse__inner">
                        <p className="sdl-faq-answer">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="sdl-reveal" style={{ "--sdl-delay": "90ms" }}>
            <h2 className="sdl-panel-title">Related Services</h2>
            <div className="sdl-related-grid">
              {config.relatedServices.map((service) => (
                <Link
                  key={service.id}
                  to={service.to}
                  className="sdl-related-card"
                >
                  <div className="sdl-related-card__media">
                    <img
                      src={service.image.src}
                      alt={service.image.alt}
                      className="sdl-related-card__img"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="sdl-related-card__body">
                    <h3 className="sdl-related-card__title">{service.title}</h3>
                    <p className="sdl-related-card__desc">{service.description}</p>
                    <span className="sdl-related-card__link">
                      <span>Explore Service</span>
                      <ArrowRight
                        size={15}
                        className="sdl-related-card__arrow"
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
      <section className="sdl-cta-section" aria-labelledby="sdl-cta-heading">
        <div className="sdl-container">
          <div className="sdl-cta-banner sdl-reveal">
            <div className="sdl-cta-banner__visual" aria-hidden="true">
              {renderIcon(config.cta.iconKey, 40)}
            </div>

            <div className="sdl-cta-banner__copy">
              <h2 id="sdl-cta-heading" className="sdl-cta-banner__title">
                {config.cta.heading}
              </h2>
              <p className="sdl-cta-banner__desc">{config.cta.description}</p>
            </div>

            <div className="sdl-cta-banner__action">
              <button
                type="button"
                className="sdl-btn sdl-btn--light"
                onClick={handleDiscussProject}
              >
                <span>Discuss Your Project</span>
                <ArrowRight size={17} className="sdl-btn__arrow" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
