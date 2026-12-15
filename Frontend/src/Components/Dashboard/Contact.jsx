import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, Building2, Check, Copy, ExternalLink, Globe, Mail, MapPin, Phone } from "lucide-react";
import "./Contact.css";
import ContactForm from "../Common/ContactForm.jsx";
import contactHeroTeamImg from "../../assets/contact-hero-team.jpg";

const OFFICES = [
  {
    id: "india",
    badge: "Corporate Office",
    country: "India",
    city: "Madhapur, Hyderabad",
    description: "Meet the team, discuss your requirements and plan the next step with clarity.",
    address: "Madhapur, Hyderabad, Telangana, India",
    phone: "040-35339312",
    tel: "tel:04035339312",
    email: "contact@pirnav.com",
  },
  {
    id: "usa",
    badge: "Sales Office",
    country: "USA",
    city: "West Hartford, Connecticut",
    description: "Connect with our US team for business inquiries and collaboration opportunities.",
    address: "29 S Main St, 4th Floor, West Hartford, CT 06107, USA",
  },
];

function OfficeLandmarkArt({ officeId }) {
  if (officeId === "india") {
    return (
      <svg
        className="office-landmark-art"
        viewBox="0 0 180 120"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 112V92H36V56H44V34L48 22L52 34V56H74V46H106V56H128V34L132 22L136 34V56H144V92H160V112M58 112V82C58 70 72 62 90 62C108 62 122 70 122 82V112M44 56H136M44 74H60M120 74H136M72 46V36C72 30 80 26 90 26C100 26 108 30 108 36V46"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      className="office-landmark-art"
      viewBox="0 0 200 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14 112V74H34V112M38 112V48H62V112M68 112V28L80 18L92 28V112M98 112V54H122V112M128 112V38H154V112M160 112V64H186V112M45 60H55M45 72H55M45 84H55M76 40H84M76 52H84M76 64H84M76 76H84M136 50H146M136 62H146M136 74H146"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function OfficeCard({ office }) {
  const [copied, setCopied] = useState("");
  const copyValue = async (kind, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied((current) => (current === kind ? "" : current)), 1800);
    } catch {
      setCopied("");
    }
  };
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`;
  const addressLabel = office.id === "india" ? "Corporate Office Address" : "Sales Office Address";

  return (
    <article className={`office-location-card office-location-card-${office.id}`}>
      <OfficeLandmarkArt officeId={office.id} />
      <div className="office-card-top">
        <span className="contact-chip">
          <Building2 size={14} aria-hidden="true" />
          {office.badge}
        </span>
        <span className="office-country-pill">
          <span aria-hidden="true">{office.id === "india" ? "🇮🇳" : "🇺🇸"}</span>
          <Globe size={14} aria-hidden="true" />
          {office.country}
        </span>
      </div>
      <div className="office-heading-block">
        <h3>{office.city}</h3>
        <p>{office.description}</p>
      </div>
      <div className="image-contact-list">
        <div className="image-contact-item">
          <div className="image-contact-item-head">
            <span className="image-contact-label">
              <MapPin size={14} aria-hidden="true" />
              {addressLabel}
            </span>
            <div className="image-contact-actions">
              <button
                type="button"
                className="office-action-btn"
                onClick={() => copyValue("address", office.address)}
                aria-label={`Copy ${office.city} address`}
              >
                {copied === "address" ? <Check size={14} /> : <Copy size={14} />}
                {copied === "address" ? "Copied" : "Copy"}
              </button>
              <a
                className="office-action-btn"
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${office.city} in Google Maps`}
              >
                Map <ExternalLink size={13} />
              </a>
            </div>
          </div>
          <strong>{office.address}</strong>
        </div>
        {office.phone && (
          <div className="image-contact-item">
            <div className="image-contact-item-head">
              <span className="image-contact-label">
                <Phone size={14} aria-hidden="true" />
                Phone
              </span>
              <button
                type="button"
                className="office-action-btn"
                onClick={() => copyValue("phone", office.phone)}
                aria-label={`Copy ${office.city} phone number`}
              >
                {copied === "phone" ? <Check size={14} /> : <Copy size={14} />}
                {copied === "phone" ? "Copied" : "Copy"}
              </button>
            </div>
            <a href={office.tel} className="image-contact-link">
              <strong>{office.phone}</strong>
            </a>
          </div>
        )}
        {office.email && (
          <div className="image-contact-item">
            <div className="image-contact-item-head">
              <span className="image-contact-label">
                <Mail size={14} aria-hidden="true" />
                Email
              </span>
              <button
                type="button"
                className="office-action-btn"
                onClick={() => copyValue("email", office.email)}
                aria-label={`Copy ${office.city} email address`}
              >
                {copied === "email" ? <Check size={14} /> : <Copy size={14} />}
                {copied === "email" ? "Copied" : "Copy"}
              </button>
            </div>
            <a href={`mailto:${office.email}`} className="image-contact-link">
              <strong>{office.email}</strong>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

const ContactUs = () => {
  const location = useLocation();

  const scrollToForm = () => {
    const target = document.getElementById("contact-form-section") || document.getElementById("get-in-touch");
    if (!target) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const top = Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - 96);
    window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  useEffect(() => {
    const search = new URLSearchParams(location.search);
    const shouldScroll =
      search.get("type") === "demo" ||
      Boolean(search.get("product")) ||
      location.hash === "#get-in-touch" ||
      location.state?.scrollToForm;
    if (!shouldScroll) return;
    const timer = setTimeout(() => {
      const target = document.getElementById("get-in-touch");
      if (!target) return;
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - 100),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      target.classList.add("contact-form-glow-highlight");
      setTimeout(() => target.classList.remove("contact-form-glow-highlight"), 3000);
    }, 250);
    return () => clearTimeout(timer);
  }, [location.pathname, location.search, location.hash, location.state?.scrollToForm]);

  return (
    <div className="page-fade contact-redesign-page">
      <section className="contact-hero">
        <div className="contact-hero-photo">
          <img
            src={contactHeroTeamImg}
            alt="PIRNAV consultants collaborating with clients in a modern office"
          />
        </div>
        <div className="contact-hero-overlay" aria-hidden="true" />
        <div className="contact-hero-curve" aria-hidden="true" />

        <div className="contact-hero-content">
          <div className="contact-hero-copy">
            <span className="contact-eyebrow">
              <span className="contact-accent-dash" aria-hidden="true" />
              GET IN TOUCH
            </span>
            <h1>
              Let&apos;s Build Something
              <span className="contact-hero-accent">Great Together</span>
            </h1>
            <p>
              Have a question, a project idea, or a partnership opportunity? We&apos;re here to
              listen, discuss and help you move forward.
            </p>
            <div className="contact-hero-actions">
              <button type="button" className="contact-hero-cta" onClick={scrollToForm}>
                <span>Send Us a Message</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="contact-content-shell">
        <section className="office-section" aria-labelledby="office-section-title">
          <header className="office-section-heading">
            <span>OUR GLOBAL PRESENCE</span>
            <h2 id="office-section-title">Our Office Locations</h2>
            <p>We&apos;re present in key regions to serve our global clients.</p>
          </header>
          <div className="office-locations-grid">
            {OFFICES.map((office) => (
              <OfficeCard key={office.id} office={office} />
            ))}
          </div>
        </section>

        <section
          id="contact-form-section"
          className="contact-form-section"
          aria-label="Get in touch"
        >
          <div className="contact-form-intro">
            <span className="contact-form-icon">
              <Mail size={34} aria-hidden="true" />
            </span>
            <div>
              <h2>Get In Touch</h2>
              <p>Share your details and our team will get back to you.</p>
            </div>
          </div>
          <div className="contact-form-content">
            <ContactForm
              className="contact-form-wrapper"
              formId="get-in-touch"
              title=""
              description=""
              showSendIcon
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactUs;
