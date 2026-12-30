import React, { useCallback, useEffect, useState } from "react";
import { Code2, Layers } from "lucide-react";
import ServiceFloatingNav from "./shared/ServiceFloatingNav";

const SPT_SECTIONS = [
  { id: "spt-overview", label: "Overview", icon: Layers },
  { id: "spt-technologies", label: "Technologies", icon: Code2 },
];

function ServicePageTemplate({ service }) {
  const [activeSection, setActiveSection] = useState(SPT_SECTIONS[0].id);

  useEffect(() => {
    const updateActive = () => {
      const navbar = document.querySelector(".navbar");
      const navH = navbar ? Math.round(navbar.getBoundingClientRect().height) : 64;
      const offset = navH + 36;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection(SPT_SECTIONS[SPT_SECTIONS.length - 1].id);
        return;
      }
      let current = SPT_SECTIONS[0].id;
      for (const item of SPT_SECTIONS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  const scrollToSection = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const navbar = document.querySelector(".navbar");
    const navH = navbar ? Math.round(navbar.getBoundingClientRect().height) : 64;
    const y = target.getBoundingClientRect().top + window.scrollY - (navH + 16);
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    setActiveSection(sectionId);
  }, []);
  return (
    <div className="service-page">
      <section className="service-page__hero service-page__section-shell">
        <div className="service-page__hero-copy">
          <h1>{service.title}</h1>
          <p className="service-page__hero-intro">{service.description}</p>
        </div>

        <div className="service-page__hero-media">
          <img src={service.image.src} alt={service.image.alt} />
        </div>
      </section>

      <section id="spt-overview" className="service-page__section service-page__section-shell">
        <div className="service-page__section-header">
          <span className="service-page__section-kicker">Service Overview</span>
          <h2>Capabilities and outcomes built on the same delivery model.</h2>
          <p>
            Each service page follows the same structure, spacing and component
            sizing so the experience stays consistent while the content stays specific.
          </p>
        </div>

        <div className="service-page__grid">
          {service.overviewCards.map((card) => (
            <article key={card.title} className="service-page__card">
              <h3>{card.title}</h3>

              <ul className="service-page__feature-list">
                {card.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <li key={item.text} className="service-page__feature-item">
                      <span className="service-page__feature-icon">
                        <Icon aria-hidden="true" />
                      </span>
                      <span>{item.text}</span>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="spt-technologies" className="service-page__section service-page__section-shell service-page__section--accent">
        <div className="service-page__section-header">
          <span className="service-page__section-kicker">Related Technologies</span>
          <h2>{service.technologiesTitle || "Platforms and technologies we use in delivery."}</h2>
          <p>
            {service.technologiesDescription ||
              "Technology choices are aligned to business context, integration needs, security requirements and long-term maintainability."}
          </p>
        </div>

        <div className="service-page__tech-grid">
          {service.technologies.map((item) => (
            <div key={item} className="service-page__tech-chip">
              {item}
            </div>
          ))}
        </div>
      </section>

      <ServiceFloatingNav
        sections={SPT_SECTIONS}
        activeSection={activeSection}
        onSelectSection={scrollToSection}
      />
    </div>
  );
}

export default ServicePageTemplate;
