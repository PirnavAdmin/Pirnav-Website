import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Headphones,
  Mail,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import "./Contact.css";
import ContactForm from "../Common/ContactForm.jsx";
import charminarImg from "../../assets/contact/charminar-india.jpg";
import statueLibertyImg from "../../assets/contact/statue-of-liberty-usa.jpg";

gsap.registerPlugin(ScrollTrigger);

const MotionLinearGradient = motion.linearGradient;

const DIRECT_CONTACT = {
  email: "contact@pirnav.com",
  phone: "040-35339312",
  tel: "tel:04035339312",
};

const TRUST_HIGHLIGHTS = [
  { label: "Fast Support", icon: Headphones },
  { label: "Dedicated Team", icon: Users },
  { label: "Trusted Partner", icon: ShieldCheck },
];

const OFFICES = [
  {
    id: "india",
    country: "INDIA",
    badge: "Corporate Office",
    city: "Madhapur, Hyderabad",
    address: "Madhapur, Hyderabad, Telangana, India",
    image: charminarImg,
    imageAlt: "Decorative Charminar landmark in Hyderabad, India",
  },
  {
    id: "usa",
    country: "USA",
    badge: "Sales Office",
    city: "West Hartford, Connecticut",
    address: "29 S Main St, 4th Floor, West Hartford, CT 06107, USA",
    image: statueLibertyImg,
    imageAlt: "Decorative Statue of Liberty landmark for USA",
  },
];

function CountryFlag({ officeId }) {
  if (officeId === "india") {
    return (
      <svg className="ct-office-flag-svg" viewBox="0 0 24 16" aria-hidden="true">
        <rect width="24" height="5.33" fill="#FF9933" />
        <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
        <rect y="10.67" width="24" height="5.33" fill="#138808" />
        <circle cx="12" cy="8" r="2" fill="none" stroke="#000080" strokeWidth="0.7" />
        <circle cx="12" cy="8" r="0.5" fill="#000080" />
      </svg>
    );
  }

  return (
    <svg className="ct-office-flag-svg" viewBox="0 0 24 16" aria-hidden="true">
      <rect width="24" height="16" fill="#FFFFFF" />
      <rect y="0" width="24" height="1.23" fill="#B22234" />
      <rect y="2.46" width="24" height="1.23" fill="#B22234" />
      <rect y="4.92" width="24" height="1.23" fill="#B22234" />
      <rect y="7.38" width="24" height="1.23" fill="#B22234" />
      <rect y="9.84" width="24" height="1.23" fill="#B22234" />
      <rect y="12.3" width="24" height="1.23" fill="#B22234" />
      <rect y="14.77" width="24" height="1.23" fill="#B22234" />
      <rect width="10.5" height="8.6" fill="#3C3B6E" />
      <circle cx="2.2" cy="2" r="0.55" fill="#FFFFFF" />
      <circle cx="5.2" cy="2" r="0.55" fill="#FFFFFF" />
      <circle cx="8.2" cy="2" r="0.55" fill="#FFFFFF" />
      <circle cx="3.7" cy="4.2" r="0.55" fill="#FFFFFF" />
      <circle cx="6.7" cy="4.2" r="0.55" fill="#FFFFFF" />
      <circle cx="2.2" cy="6.4" r="0.55" fill="#FFFFFF" />
      <circle cx="5.2" cy="6.4" r="0.55" fill="#FFFFFF" />
      <circle cx="8.2" cy="6.4" r="0.55" fill="#FFFFFF" />
    </svg>
  );
}

function PaperPlaneTrail() {
  return (
    <svg className="ct-paper-plane-svg" viewBox="0 0 116 64" fill="none" aria-hidden="true">
      <path
        d="M 8 52 C 26 56, 40 48, 44 37 C 47 28, 37 24, 34 32 C 31 40, 44 46, 66 36"
        stroke="#0B7286"
        strokeOpacity="0.45"
        strokeWidth="1.6"
        strokeDasharray="3 4"
        strokeLinecap="round"
      />
      <g className="ct-paper-plane-glyph">
        <path
          d="M 68 28 L 106 11 L 94 42 L 82 32 L 68 28 Z"
          fill="#E6F6F8"
          stroke="#0B7286"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M 106 11 L 79 31 L 82 40 L 87 34"
          fill="#BFEAF0"
          stroke="#0B7286"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

const WORLD_MAP_BANDS = [
  // North America
  [48, 22, 16], [56, 16, 28], [64, 18, 34], [72, 22, 32], [80, 26, 26], [88, 30, 16],
  // South America
  [104, 34, 12], [112, 36, 18], [120, 38, 16], [128, 40, 12], [136, 42, 8], [144, 42, 5],
  // Europe
  [48, 66, 16], [56, 64, 22], [64, 62, 20],
  // Africa
  [80, 62, 18], [88, 60, 24], [96, 64, 22], [104, 68, 18], [112, 72, 14], [120, 74, 10], [128, 76, 6],
  // Asia & India
  [48, 86, 42], [56, 84, 52], [64, 86, 48], [72, 88, 44], [80, 92, 38], [88, 96, 28], [96, 102, 16],
  // Australia
  [116, 124, 16], [124, 122, 20], [132, 126, 14],
];

const WORLD_DOTS = (() => {
  const pts = [];
  WORLD_MAP_BANDS.forEach(([y, xStart, width]) => {
    for (let x = xStart; x <= xStart + width; x += 4) {
      pts.push([x * 6, y * 1.9]);
    }
  });
  return pts;
})();

function DottedWorldMap() {
  return (
    <svg
      className="ct-world-map-svg"
      viewBox="0 0 960 320"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {WORLD_DOTS.map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="2.1" fill="#0B7286" />
      ))}
    </svg>
  );
}

const ContactUs = () => {
  const location = useLocation();
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const rafRef = useRef(null);
  const beamId = useId().replace(/:/g, "");

  const [copiedKey, setCopiedKey] = useState("");
  const [isHeroInView, setIsHeroInView] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window === "undefined"
      ? false
      : window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const handleCopy = useCallback(async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? "" : current));
      }, 1800);
    } catch {
      setCopiedKey("");
    }
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event) => setPrefersReducedMotion(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const search = new URLSearchParams(location.search);
    const shouldScroll =
      search.get("type") === "demo" ||
      Boolean(search.get("product")) ||
      location.hash === "#get-in-touch" ||
      location.state?.scrollToForm;
    if (!shouldScroll) return undefined;

    const timer = window.setTimeout(() => {
      const target = document.getElementById("get-in-touch");
      if (!target) return;
      const top = Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - 88);
      window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
      target.classList.add("contact-form-glow-highlight");
      window.setTimeout(() => target.classList.remove("contact-form-glow-highlight"), 2400);
    }, 180);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search, location.hash, location.state?.scrollToForm, prefersReducedMotion]);

  useEffect(() => {
    const rootEl = pageRef.current;
    if (!rootEl || prefersReducedMotion) return undefined;

    let ctx = null;
    try {
      ctx = gsap.context(() => {
        const maskHeading = rootEl.querySelector(".ct-hero-mask-inner");
        const heroReveals = rootEl.querySelectorAll(".ct-hero-reveal");
        const formCard = rootEl.querySelector(".ct-form-card");
        const officeCards = rootEl.querySelectorAll(".ct-office-card");

        if (maskHeading) {
          gsap.fromTo(
            maskHeading,
            { yPercent: 105 },
            { yPercent: 0, duration: 0.7, ease: "power3.out", clearProps: "transform" }
          );
        }

        if (heroReveals.length) {
          gsap.fromTo(
            heroReveals,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }

        if (formCard) {
          gsap.fromTo(
            formCard,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.62,
              delay: 0.1,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );
        }

        if (officeCards.length) {
          gsap.fromTo(
            officeCards,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.38,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: rootEl.querySelector(".ct-offices"),
                start: "top 92%",
                once: true,
              },
            }
          );
        }
      }, pageRef);
    } catch {
      // Fail-safe: ensure contact page remains visible if GSAP fails
    }

    return () => ctx?.revert();
  }, [prefersReducedMotion]);

  const handleHeroPointerMove = useCallback(
    (event) => {
      if (prefersReducedMotion || window.matchMedia?.("(pointer: coarse)")?.matches) return;
      const el = heroRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        el.style.setProperty("--ct-mx", `${x.toFixed(1)}px`);
        el.style.setProperty("--ct-my", `${y.toFixed(1)}px`);
      });
    },
    [prefersReducedMotion]
  );

  const isAnimating = isHeroInView && !prefersReducedMotion;

  return (
    <div className="ct-page" ref={pageRef}>
      {/* ================= INTEGRATED SPLIT-LAYOUT HERO & ENQUIRY FORM ================= */}
      <section
        ref={heroRef}
        className="ct-hero"
        aria-labelledby="ct-hero-heading"
        onPointerMove={handleHeroPointerMove}
      >
        <div className="ct-hero-dots" aria-hidden="true" />
        <div className="ct-hero-cursor-glow" aria-hidden="true" />

        <svg
          className="ct-hero-beams"
          viewBox="0 0 1440 680"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <MotionLinearGradient
              id={`ct-beam-${beamId}`}
              gradientUnits="userSpaceOnUse"
              initial={{ x1: -200, x2: 140, y1: 0, y2: 0 }}
              animate={
                isAnimating
                  ? { x1: [-200, 1440], x2: [140, 1780] }
                  : { x1: 220, x2: 560 }
              }
              transition={
                isAnimating
                  ? { duration: 5.2, ease: "linear", repeat: Infinity }
                  : { duration: 0 }
              }
            >
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
              <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#0fa3b1" stopOpacity="0" />
            </MotionLinearGradient>
          </defs>
          <path
            d="M 590 -20 C 500 220, 510 440, 635 700"
            stroke="rgba(34, 211, 238, 0.16)"
            strokeWidth="8"
            fill="none"
          />
          <path
            d="M 590 -20 C 500 220, 510 440, 635 700"
            stroke="rgba(34, 211, 238, 0.38)"
            strokeWidth="2.2"
            fill="none"
          />
          <path
            d="M 590 -20 C 500 220, 510 440, 635 700"
            stroke={`url(#ct-beam-${beamId})`}
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M -40 520 C 260 440, 480 570, 820 420"
            stroke="rgba(109, 199, 211, 0.16)"
            strokeWidth="1.5"
            fill="none"
          />
        </svg>

        <div className="ct-container ct-hero-grid">
          <div className="ct-hero-left">
            <span className="ct-eyebrow ct-hero-reveal">
              <span className="ct-eyebrow-line" aria-hidden="true" />
              GET IN TOUCH
            </span>

            <h1 id="ct-hero-heading" className="ct-hero-title ct-hero-mask-wrap">
              <span className="ct-hero-mask-inner">
                Let&apos;s Build Something Great{" "}
                <span className="ct-hero-accent">Together.</span>
              </span>
            </h1>

            <p className="ct-hero-desc ct-hero-reveal">
              Have a project idea, need a custom solution, or want to explore a partnership?
              We&apos;re here to listen and help you move forward.
            </p>

            <div className="ct-direct-list ct-hero-reveal">
              <div className="ct-direct-item">
                <a href={`mailto:${DIRECT_CONTACT.email}`} className="ct-direct-link">
                  <span className="ct-direct-icon" aria-hidden="true">
                    <Mail size={16} />
                  </span>
                  <span>{DIRECT_CONTACT.email}</span>
                </a>
                <button
                  type="button"
                  className="ct-direct-copy"
                  onClick={() => handleCopy("hero-email", DIRECT_CONTACT.email)}
                  aria-label="Copy contact email address"
                >
                  {copiedKey === "hero-email" ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedKey === "hero-email" ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="ct-direct-item">
                <a href={DIRECT_CONTACT.tel} className="ct-direct-link">
                  <span className="ct-direct-icon" aria-hidden="true">
                    <Phone size={16} />
                  </span>
                  <span>{DIRECT_CONTACT.phone}</span>
                </a>
                <button
                  type="button"
                  className="ct-direct-copy"
                  onClick={() => handleCopy("hero-phone", DIRECT_CONTACT.phone)}
                  aria-label="Copy phone number"
                >
                  {copiedKey === "hero-phone" ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedKey === "hero-phone" ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            <div className="ct-highlights ct-hero-reveal">
              {TRUST_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="ct-highlight-item">
                    <Icon size={17} aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="ct-hero-right" id="contact-form-section">
            <div className="ct-form-card" id="get-in-touch">
              <div className="ct-form-card-head">
                <div>
                  <h2>Tell Us What You Need</h2>
                  <p>Fill in the details below and our team will get back to you shortly.</p>
                </div>
                <PaperPlaneTrail />
              </div>

              <ContactForm
                className="ct-contact-form"
                formId="get-in-touch-form"
                title=""
                description=""
                showSendIcon
                showRightArrow
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= OUR OFFICE LOCATIONS ================= */}
      <section className="ct-offices" aria-labelledby="office-section-title">
        <div className="ct-offices-pattern" aria-hidden="true">
          <DottedWorldMap />
        </div>
        <div className="ct-container ct-offices-inner">
          <header className="ct-offices-head">
            <span className="ct-offices-eyebrow">
              <span className="ct-offices-dash" aria-hidden="true" />
              OUR GLOBAL PRESENCE
              <span className="ct-offices-dash" aria-hidden="true" />
            </span>
            <h2 id="office-section-title">Our Office Locations</h2>
            <p>We&apos;re present in key regions to serve our global clients.</p>
          </header>

          <div className="ct-offices-grid">
            {OFFICES.map((office) => {
              const isCopied = copiedKey === `office-${office.id}`;
              return (
                <article key={office.id} className="ct-office-card">
                  <div className="ct-office-thumb">
                    <img
                      src={office.image}
                      alt={office.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="ct-office-thumb-img"
                    />
                  </div>

                  <div className="ct-office-body">
                    <div className="ct-office-meta">
                      <CountryFlag officeId={office.id} />
                      <strong>{office.country}</strong>
                      <span className="ct-office-dot" aria-hidden="true">
                        ·
                      </span>
                      <span>{office.badge}</span>
                    </div>

                    <h3>{office.city}</h3>
                    <p>{office.address}</p>
                  </div>

                  <button
                    type="button"
                    className={`ct-office-copy${isCopied ? " is-copied" : ""}`}
                    onClick={() => handleCopy(`office-${office.id}`, office.address)}
                    aria-label={`Copy ${office.city} address`}
                  >
                    {isCopied ? <Check size={15} /> : <Copy size={15} />}
                    <span>{isCopied ? "Copied" : "Copy"}</span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
