import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Building2, Check, Copy, ExternalLink, Globe, Mail, MapPin, Phone } from "lucide-react";
import "./Contact.css";
import ContactForm from "../Common/ContactForm.jsx";

const OFFICES = [
  {
    id: "india", badge: "Corporate Office", country: "India", city: "Madhapur, Hyderabad",
    description: "Meet the team, discuss your requirements and plan the next step with clarity.",
    address: "Madhapur, Hyderabad, Telangana, India", phone: "040-35339312", tel: "tel:04035339312", email: "contact@pirnav.com",
  },
  {
    id: "usa", badge: "Sales Office", country: "USA", city: "West Hartford, Connecticut",
    description: "Connect with our US team for business inquiries and collaboration opportunities.",
    address: "29 S Main St, 4th Floor, West Hartford, CT 06107, USA",
  },
];

function OfficeCard({ office }) {
  const [copied, setCopied] = useState("");
  const copyValue = async (kind, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      window.setTimeout(() => setCopied((current) => current === kind ? "" : current), 1800);
    } catch {
      setCopied("");
    }
  };
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`;
  const addressLabel = office.id === "india" ? "Corporate Office Address" : "Sales Office Address";

  return (
    <article className={`office-location-card office-location-card-${office.id}`}>
      <div className="office-card-top">
        <span className="contact-chip"><Building2 size={14} aria-hidden="true" />{office.badge}</span>
        <span className="office-country-pill"><span aria-hidden="true">{office.id === "india" ? "🇮🇳" : "🇺🇸"}</span><Globe size={14} aria-hidden="true" />{office.country}</span>
      </div>
      <div className="office-heading-block"><h3>{office.city}</h3><p>{office.description}</p></div>
      <div className="image-contact-list">
        <div className="image-contact-item">
          <div className="image-contact-item-head">
            <span className="image-contact-label"><MapPin size={14} aria-hidden="true" />{addressLabel}</span>
            <div className="image-contact-actions">
              <button type="button" className="office-action-btn" onClick={() => copyValue("address", office.address)} aria-label={`Copy ${office.city} address`}>
                {copied === "address" ? <Check size={14} /> : <Copy size={14} />}{copied === "address" ? "Copied" : "Copy"}
              </button>
              <a className="office-action-btn" href={mapUrl} target="_blank" rel="noreferrer" aria-label={`Open ${office.city} in Google Maps`}>Map <ExternalLink size={13} /></a>
            </div>
          </div>
          <strong>{office.address}</strong>
        </div>
        {office.phone && <div className="image-contact-item">
          <div className="image-contact-item-head"><span className="image-contact-label"><Phone size={14} />Phone</span>
            <button type="button" className="office-action-btn" onClick={() => copyValue("phone", office.phone)}>{copied === "phone" ? <Check size={14} /> : <Copy size={14} />}{copied === "phone" ? "Copied" : "Copy"}</button>
          </div><a href={office.tel} className="image-contact-link"><strong>{office.phone}</strong></a>
        </div>}
        {office.email && <div className="image-contact-item">
          <div className="image-contact-item-head"><span className="image-contact-label"><Mail size={14} />Email</span>
            <button type="button" className="office-action-btn" onClick={() => copyValue("email", office.email)}>{copied === "email" ? <Check size={14} /> : <Copy size={14} />}{copied === "email" ? "Copied" : "Copy"}</button>
          </div><a href={`mailto:${office.email}`} className="image-contact-link"><strong>{office.email}</strong></a>
        </div>}
      </div>
    </article>
  );
}

const ContactUs = () => {
  const location = useLocation();
  useEffect(() => {
    const search = new URLSearchParams(location.search);
    const shouldScroll = search.get("type") === "demo" || Boolean(search.get("product")) || location.hash === "#get-in-touch" || location.state?.scrollToForm;
    if (!shouldScroll) return;
    const timer = setTimeout(() => {
      const target = document.getElementById("get-in-touch");
      if (!target) return;
      window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - 100), behavior: "smooth" });
      target.classList.add("contact-form-glow-highlight");
      setTimeout(() => target.classList.remove("contact-form-glow-highlight"), 3000);
    }, 250);
    return () => clearTimeout(timer);
  }, [location.pathname, location.search, location.hash, location.state?.scrollToForm]);

  return <div className="page-fade contact-redesign-page">
    <section className="contact-hero">
      <div className="overlay" />
      <div className="contact-hero-content"><div className="contact-hero-copy">
        <span className="contact-eyebrow">Let’s start a conversation</span>
        <h1>Get in Touch</h1>
        <p>Have a question, a project idea, or a partnership opportunity? We’d love to hear from you.</p>
      </div></div>
    </section>

    <div className="contact-content-shell">
    <section className="office-section" aria-labelledby="office-section-title">
      <header className="office-section-heading"><span>Our Locations</span><h2 id="office-section-title">Our Office Locations</h2><p>We're present in key regions to serve our global clients.</p></header>
      <div className="office-locations-grid">{OFFICES.map((office) => <OfficeCard key={office.id} office={office} />)}</div>
    </section>

    <section className="contact-form-section" aria-label="Get in touch">
      <div className="contact-form-intro"><span className="contact-form-icon"><Mail size={36} aria-hidden="true" /></span><div><h2>Get In Touch</h2><p>Share your details and our team will get back to you.</p></div></div>
      <div className="contact-form-content"><ContactForm className="contact-form-wrapper" formId="get-in-touch" title="" description="" showSendIcon /></div>
    </section>
    </div>
  </div>;
};

export default ContactUs;
