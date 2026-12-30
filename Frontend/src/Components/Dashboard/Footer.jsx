import { useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Briefcase,
  Layers,
  LayoutGrid,
  Mail,
  MapPin,
  Send,
  Users,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import logo from "../../assets/logo.png";
import { SERVICE_LINKS } from "../Services/serviceLinks";
import "./Dashboard.css";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "Who We Are", to: "/about", icon: Users },
  { label: "Services", to: "/services", icon: LayoutGrid },
  { label: "Our Products", to: "/products", icon: Layers },
  { label: "Careers", to: "/careers", icon: Briefcase },
  { label: "Get In Touch", to: "/contact#get-in-touch", icon: Send },
];

const leftServices = SERVICE_LINKS.slice(0, 10);
const rightServices = SERVICE_LINKS.slice(10);

const documentLinks = [
  { label: "Terms of Use", to: "/terms-of-use" },
  { label: "Privacy Policy", to: "/privacy-policy" },
];

const Footer = () => {
  const footerRef = useRef(null);
  const currentYear = new Date().getFullYear();
  const location = useLocation();

  useEffect(() => {
    const el = footerRef.current;
    const prefersReducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    if (!el || prefersReducedMotion) return undefined;

    let ctx = null;
    try {
      ctx = gsap.context(() => {
        const cols = el.querySelectorAll(".footer-col");
        if (cols.length) {
          gsap.fromTo(
            cols,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.06,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 95%",
                once: true,
              },
            }
          );
        }
      }, footerRef);
    } catch {
      // Keep footer links visible if GSAP fails
    }

    return () => ctx?.revert();
  }, []);

  const handleLinkClick = (to) => {
    const [targetPath, targetHash] = to.split("#");
    const nextPath = targetPath || location.pathname;
    const currentHash = location.hash.replace("#", "");

    if (location.pathname === nextPath) {
      if (targetHash) {
        if (currentHash === targetHash) {
          const section = document.getElementById(targetHash);
          if (section) {
            section.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
          }
        }
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="footer-section" ref={footerRef}>
      <div className="footer-main">
        <svg
          className="footer-main-wave-bg"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="footerMainWave1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0b7286" stopOpacity="0.22" />
              <stop offset="28%" stopColor="#14b8d4" stopOpacity="0.10" />
              <stop offset="50%" stopColor="#6dc7d3" stopOpacity="0.03" />
              <stop offset="72%" stopColor="#14b8d4" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#0b7286" stopOpacity="0.24" />
            </linearGradient>
            <linearGradient id="footerMainWave2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#14b8d4" stopOpacity="0.18" />
              <stop offset="35%" stopColor="#22d3ee" stopOpacity="0.07" />
              <stop offset="50%" stopColor="#6dc7d3" stopOpacity="0.02" />
              <stop offset="68%" stopColor="#22d3ee" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#14b8d4" stopOpacity="0.20" />
            </linearGradient>
            <linearGradient id="footerMainWave3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0fa3b1" stopOpacity="0.16" />
              <stop offset="32%" stopColor="#6dc7d3" stopOpacity="0.06" />
              <stop offset="50%" stopColor="#6dc7d3" stopOpacity="0.02" />
              <stop offset="70%" stopColor="#6dc7d3" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#0fa3b1" stopOpacity="0.18" />
            </linearGradient>
          </defs>
          <path
            d="M0,26 C210,82 440,104 720,102 C1000,100 1230,74 1440,22 L1440,120 L0,120 Z"
            fill="url(#footerMainWave1)"
          />
          <path
            d="M0,48 C240,94 490,112 720,108 C960,104 1210,86 1440,42 L1440,120 L0,120 Z"
            fill="url(#footerMainWave2)"
          />
          <path
            d="M0,72 C260,104 510,116 720,114 C940,112 1190,98 1440,66 L1440,120 L0,120 Z"
            fill="url(#footerMainWave3)"
          />
        </svg>

        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-col footer-brand-col">
              <img src={logo} alt="Pirnav Logo" className="footer-logo" />
              <div className="footer-brand-divider" aria-hidden="true" />
              <span className="footer-kicker">Since 2016</span>
              <p>
                Pirnav Software Solutions supports businesses with simple, reliable IT
                services, testing, cloud solutions and staffing support for everyday
                growth. We help teams build dependable digital products with practical
                guidance, quality delivery and long-term support.
              </p>
            </div>

            <div className="footer-col footer-company-col">
              <span className="footer-label">Company</span>
              <div className="footer-links">
                {navLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      end
                      className={({ isActive }) =>
                        `footer-nav-link${isActive ? " is-active" : ""}`
                      }
                      onClick={() => handleLinkClick(item.to)}
                    >
                      <Icon size={16} strokeWidth={1.85} className="footer-nav-icon" aria-hidden="true" />
                      <span className="footer-link-text">{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>

            <div className="footer-col footer-services-col">
              <span className="footer-label footer-label--centered">Highlights — Our Services</span>
              <div className="footer-services-columns">
                <div className="footer-text-list">
                  {leftServices.map((service) => (
                    <NavLink
                      key={service.slug}
                      to={service.detailRoute}
                      end
                      className={({ isActive }) =>
                        `footer-text-item${isActive ? " is-active" : ""}`
                      }
                      onClick={() => handleLinkClick(service.detailRoute)}
                    >
                      <span className="footer-service-dot" aria-hidden="true" />
                      <span className="footer-link-text">{service.title}</span>
                    </NavLink>
                  ))}
                </div>
                <div className="footer-text-list">
                  {rightServices.map((service) => (
                    <NavLink
                      key={service.slug}
                      to={service.detailRoute}
                      end
                      className={({ isActive }) =>
                        `footer-text-item${isActive ? " is-active" : ""}`
                      }
                      onClick={() => handleLinkClick(service.detailRoute)}
                    >
                      <span className="footer-service-dot" aria-hidden="true" />
                      <span className="footer-link-text">{service.title}</span>
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>

            <div className="footer-col footer-contact">
              <span className="footer-label">Contact</span>
              <div className="footer-contact-links">
                <a href="mailto:contact@pirnav.com" className="footer-contact-row">
                  <Mail size={15} className="footer-contact-icon" aria-hidden="true" />
                  <span>contact@pirnav.com</span>
                </a>
                <p className="footer-contact-row footer-contact-note">
                  <MapPin size={15} className="footer-contact-icon" aria-hidden="true" />
                  <span>Reach out for project discussions, support needs and business enquiries.</span>
                </p>
              </div>

              <div className="social-icons">
                <a
                  className="social-box"
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <FaFacebookF aria-hidden="true" />
                </a>
                <a
                  className="social-box"
                  href="https://www.linkedin.com/company/pirnav/posts/?feedView=all"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn aria-hidden="true" />
                </a>
                <a
                  className="social-box"
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <FaInstagram aria-hidden="true" />
                </a>
                <a
                  className="social-box"
                  href="https://x.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                >
                  <FaXTwitter aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <svg
          className="footer-wave-bg"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="footerWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0b7286" stopOpacity="0.14" />
              <stop offset="35%" stopColor="#14b8d4" stopOpacity="0.28" />
              <stop offset="68%" stopColor="#22d3ee" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#0b7286" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id="footerWaveGradSub" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#14b8d4" stopOpacity="0.08" />
              <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0b7286" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <path
            d="M0,78 C240,56 460,90 740,54 C1010,20 1230,24 1440,52 L1440,100 L0,100 Z"
            fill="url(#footerWaveGrad)"
          />
          <path
            d="M0,86 C290,72 520,96 810,66 C1060,40 1260,42 1440,68 L1440,100 L0,100 Z"
            fill="url(#footerWaveGradSub)"
          />
          <path
            d="M0,78 C240,56 460,90 740,54 C1010,20 1230,24 1440,52"
            fill="none"
            stroke="rgba(34, 211, 238, 0.20)"
            strokeWidth="4.5"
          />
          <path
            d="M0,78 C240,56 460,90 740,54 C1010,20 1230,24 1440,52"
            fill="none"
            stroke="rgba(34, 211, 238, 0.58)"
            strokeWidth="1.6"
          />
        </svg>

        <div className="footer-container">
          <div className="footer-bottom">
            <p>
              <span>{`© ${currentYear} Pirnav Software Solutions.`}</span>
              <span>All rights reserved.</span>
            </p>
            <div className="footer-document-links">
              {documentLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => handleLinkClick(item.to)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
