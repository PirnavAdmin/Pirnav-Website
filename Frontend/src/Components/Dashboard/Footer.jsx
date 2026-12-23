import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import logo from "../../assets/logo.png";
import "./Dashboard.css";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "Who We Are", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Our Products", to: "/products" },
  { label: "Careers", to: "/careers" },
  { label: "Get In Touch", to: "/contact#get-in-touch" },
];

const highlightItems = [
  { label: "Software Development", to: "/services/application-development" },
  { label: "Web Development", to: "/services/web-development" },
  { label: "Mobile App Development", to: "/services/mobile-app-development" },
  { label: "Software Testing & QA", to: "/services/testing-automation" },
  { label: "SAP Solutions", to: "/services/sap-solutions" },
];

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
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-col footer-brand-col">
            <img src={logo} alt="Pirnav Logo" className="footer-logo" />
            <span className="footer-kicker">Since 2016</span>
            <p>
              Pirnav Software Solutions supports businesses with simple, reliable IT
              services, testing, cloud solutions and staffing support for everyday
              growth. We help teams build dependable digital products with practical
              guidance, quality delivery and long-term support.
            </p>
          </div>

          <div className="footer-col">
            <span className="footer-label">Company</span>
            <div className="footer-links">
              {navLinks.map((item) => (
                <Link key={item.label} to={item.to} onClick={() => handleLinkClick(item.to)}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <span className="footer-label">Highlights</span>
            <div className="footer-text-list">
              {highlightItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className="footer-text-item"
                  onClick={() => handleLinkClick(item.to)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-col footer-contact">
            <span className="footer-label">Contact</span>
            <div className="footer-contact-links">
              <a href="mailto:contact@pirnav.com">contact@pirnav.com</a>
              {/* <div className="footer-sales-office">
                <span className="footer-sales-badge">Sales Office</span>
                <Link
                  to="/contact?office=sales"
                  className="footer-sales-address"
                  onClick={() => handleLinkClick("/contact?office=sales")}
                >
                  Herndon, Virginia 20171, United States
                </Link>
                <a href="tel:9949160464" className="footer-sales-phone">
                  9949160464
                </a>
              </div> */}
              <p>Reach out for project discussions, support needs and business enquiries.</p>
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
    </footer>
  );
};

export default Footer;
