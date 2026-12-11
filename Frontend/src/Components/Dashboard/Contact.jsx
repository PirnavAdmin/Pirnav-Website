import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  Building2,
  Check,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import "./Contact.css";
import ContactForm from "../Common/ContactForm.jsx";

const OFFICE_LOCATIONS = [
  {
    id: "hyderabad",
    tabLabel: "Madhapur, Hyderabad",
    badge: "Corporate Office",
    country: "India",
    postalCode: "500081",
    city: "Madhapur, Hyderabad",
    office: "Madhapur, Hyderabad, Telangana, India",
    addressLine: "Madhapur, Hyderabad, Telangana",
    regionLine: "India",
    phone: "040-35339312",
    telHref: "tel:04035339312",
    email: "contact@pirnav.com",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Madhapur,+Hyderabad,+Telangana,+India",
    description:
      "Meet the team, discuss your requirements and plan the next step with clarity.",
  },
  {
    id: "sales",
    tabLabel: "Sales Office • Herndon, VA",
    badge: "Sales Office",
    country: "United States",
    postalCode: "20171",
    city: "Herndon, Virginia",
    office: "Herndon, Virginia 20171, United States",
    addressLine: "Herndon, Virginia 20171",
    regionLine: "United States",
    phone: "9949160464",
    telHref: "tel:9949160464",
    email: "contact@pirnav.com",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Herndon,+Virginia+20171,+United+States",
    description:
      "Connect with our sales team for project inquiries, service estimates, and enterprise partnerships.",
  },
];

const ContactUs = () => {
  const location = useLocation();
  const urlOffice =
    new URLSearchParams(location.search).get("office") === "sales"
      ? "sales"
      : "hyderabad";
  const [tabOverride, setTabOverride] = useState(null);
  const [copiedField, setCopiedField] = useState("");

  const selectedOfficeId =
    tabOverride && tabOverride.search === location.search
      ? tabOverride.id
      : urlOffice;

  const activeOffice =
    OFFICE_LOCATIONS.find((loc) => loc.id === selectedOfficeId) ||
    OFFICE_LOCATIONS[0];

  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-animate");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const isDemo =
      searchParams.get("type") === "demo" ||
      Boolean(searchParams.get("product"));
    const shouldScroll =
      isDemo ||
      location.hash === "#get-in-touch" ||
      location.state?.scrollToForm;

    if (!shouldScroll) {
      window.scrollTo(0, 0);
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const timer = setTimeout(() => {
      const target =
        document.getElementById("get-in-touch") ||
        document.querySelector(".contact-section");

      if (target) {
        const navOffset = 100;
        const elementPosition =
          target.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = Math.max(0, elementPosition - navOffset);

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });

        target.classList.add("contact-form-glow-highlight");
        setTimeout(() => {
          target.classList.remove("contact-form-glow-highlight");
        }, 3000);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [location.pathname, location.search, location.hash, location.state?.scrollToForm]);

  const handleCopy = async (fieldKey, value) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      }
      setCopiedField(fieldKey);
      setTimeout(() => {
        setCopiedField((current) => (current === fieldKey ? "" : current));
      }, 2000);
    } catch {
      // Clipboard write may be unavailable in restricted contexts
    }
  };

  return (
    <div className="page-fade">
      <section className="contact-hero">
        <div className="overlay"></div>
        <div className="contact-hero-glow contact-hero-glow-one" />
        <div className="contact-hero-glow contact-hero-glow-two" />

        <div className="contact-hero-content">
          <div className="contact-hero-copy">
            <span className="contact-eyebrow">Let's start a conversation</span>
            <h1>Connect with our team.</h1>
            <p>
              Tell us about your requirements, questions or next project.
            </p>

            <div className="contact-hero-badges">
              <span>Fast responses</span>
              <span>Clear communication</span>
              <span>Real project support</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-intro scroll-animate hidden">
          <h2>Send us your message.</h2>
          <p>Share your details and our team will get back to you.</p>
        </div>

        <div className="contact-left scroll-animate hidden">
          <div className="left-image">
            <img
              src="/images/contact-2.png"
              alt="Pirnav office contact support"
            />
            <div className="left-image-overlay">
              <div className="office-card-top">
                <span className="contact-chip">
                  <Building2 size={13} aria-hidden="true" />
                  <span>{activeOffice.badge}</span>
                </span>
                <span className="office-country-pill">
                  <Globe size={13} aria-hidden="true" />
                  <span>{activeOffice.country}</span>
                </span>
              </div>

              <div
                className="office-location-tabs"
                role="tablist"
                aria-label="Pirnav Office Locations"
              >
                {OFFICE_LOCATIONS.map((office) => {
                  const isActive = office.id === activeOffice.id;
                  return (
                    <button
                      key={office.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`office-location-tab ${
                        isActive ? "office-location-tab-active" : ""
                      }`}
                      onClick={() =>
                        setTabOverride({ search: location.search, id: office.id })
                      }
                    >
                      {office.tabLabel}
                    </button>
                  );
                })}
              </div>

              <div className="office-heading-block">
                <h3>{activeOffice.city}</h3>
                <p>{activeOffice.description}</p>
              </div>

              <div className="image-contact-list">
                <div className="image-contact-item">
                  <div className="image-contact-item-head">
                    <span className="image-contact-label">
                      <MapPin size={13} aria-hidden="true" />
                      <span>{activeOffice.badge} Address</span>
                    </span>
                    <div className="image-contact-actions">
                      <button
                        type="button"
                        className="office-action-btn"
                        onClick={() =>
                          handleCopy(
                            `address-${activeOffice.id}`,
                            activeOffice.office
                          )
                        }
                        aria-label={`Copy ${activeOffice.city} address`}
                      >
                        {copiedField === `address-${activeOffice.id}` ? (
                          <>
                            <Check size={13} aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                      <a
                        href={activeOffice.mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="office-action-btn"
                        aria-label={`Open ${activeOffice.city} in Google Maps`}
                      >
                        <span>Map</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                  <strong>{activeOffice.office}</strong>
                  {activeOffice.id === "sales" && (
                    <div className="office-meta-pills">
                      <span className="office-meta-pill">ZIP Code: 20171</span>
                      <span className="office-meta-pill">United States</span>
                    </div>
                  )}
                </div>

                <div className="image-contact-item">
                  <div className="image-contact-item-head">
                    <span className="image-contact-label">
                      <Phone size={13} aria-hidden="true" />
                      <span>Phone</span>
                    </span>
                    <button
                      type="button"
                      className="office-action-btn"
                      onClick={() =>
                        handleCopy(
                          `phone-${activeOffice.id}`,
                          activeOffice.phone
                        )
                      }
                      aria-label={`Copy ${activeOffice.city} phone number`}
                    >
                      {copiedField === `phone-${activeOffice.id}` ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={activeOffice.telHref}
                    className="image-contact-link"
                  >
                    <strong>{activeOffice.phone}</strong>
                  </a>
                </div>

                <div className="image-contact-item">
                  <div className="image-contact-item-head">
                    <span className="image-contact-label">
                      <Mail size={13} aria-hidden="true" />
                      <span>Email</span>
                    </span>
                    <button
                      type="button"
                      className="office-action-btn"
                      onClick={() =>
                        handleCopy(
                          `email-${activeOffice.id}`,
                          activeOffice.email
                        )
                      }
                      aria-label="Copy email address"
                    >
                      {copiedField === `email-${activeOffice.id}` ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${activeOffice.email}`}
                    className="image-contact-link"
                  >
                    <strong>{activeOffice.email}</strong>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <ContactForm
          className="contact-form-wrapper scroll-animate hidden show-form"
          formId="get-in-touch"
        />
      </section>
    </div>
  );
};

export default ContactUs;
