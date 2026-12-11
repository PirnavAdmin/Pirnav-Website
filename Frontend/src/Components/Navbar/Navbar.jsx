// src/components/Navbar.jsx
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Home,
  Users,
  Briefcase,
  Package,
  UserPlus,
  Phone,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";

const Navbar = () => {
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpenPath, setMenuOpenPath] = useState(null);
  const menuButtonRef = useRef(null);
  const isMenuOpen = menuOpenPath === location.pathname;
  const isServicesRoute = location.pathname.startsWith("/services");
  const isProductsRoute = location.pathname.startsWith("/products");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") {
      return undefined;
    }

    document.body.classList.toggle("nav-menu-open", isMenuOpen);

    if (!isMenuOpen) {
      return () => {
        document.body.classList.remove("nav-menu-open");
      };
    }

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setMenuOpenPath(null);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.classList.remove("nav-menu-open");
    };
  }, [isMenuOpen]);

  const handleLinkClick = (to) => {
    setMenuOpenPath(null);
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
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo" aria-label="Pirnav home" onClick={() => handleLinkClick("/")}>
          <img src={logo} alt="Pirnav Logo" />
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className="nav-menu-button"
          aria-expanded={isMenuOpen}
          aria-controls="pirnav-primary-nav"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() =>
            setMenuOpenPath((current) =>
              current === location.pathname ? null : location.pathname
            )
          }
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav
          id="pirnav-primary-nav"
          aria-label="Primary navigation"
          className={`nav-links ${isMenuOpen ? "nav-links-open" : ""}`}
        >
          <NavLink to="/" className={({ isActive }) => (isActive ? "nav-item-active" : "")} onClick={() => handleLinkClick("/")}>
            <Home size={18} /> Home
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-item-active" : "")} onClick={() => handleLinkClick("/about")}>
            <Users size={18} /> Who We Are
          </NavLink>

          <NavLink
            to="/services"
            className={isServicesRoute ? "nav-item-active" : ""}
            onClick={() => handleLinkClick("/services")}
          >
            <Briefcase size={18} /> Services
          </NavLink>

          <NavLink
            to="/products"
            className={isProductsRoute ? "nav-item-active" : ""}
            onClick={() => handleLinkClick("/products")}
          >
            <Package size={18} /> Our Products
          </NavLink>

          <NavLink to="/careers" className={({ isActive }) => (isActive ? "nav-item-active" : "")} onClick={() => handleLinkClick("/careers")}>
            <UserPlus size={18} /> Careers
          </NavLink>

          <Link to="/contact" className="nav-btn" onClick={() => handleLinkClick("/contact")}>
            <Phone size={18} /> Get In Touch
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
