import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Layers } from "lucide-react";
import "./ServiceFloatingNav.css";

/**
 * Shared floating bottom navigation dock for all service detail pages.
 * Replaces the secondary sticky subnav without creating extra Lenis instances.
 */
export default function ServiceFloatingNav({
  sections = [],
  activeSection,
  onSelectSection,
}) {
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );
  const [isExpanded, setIsExpanded] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );
  const [isEntered, setIsEntered] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 40 : false
  );
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const dockRef = useRef(null);

  // Track viewport breakpoint for mobile collapsed default
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(max-width: 767px)");
    const handleViewportChange = (e) => {
      setIsMobileViewport(e.matches);
      setIsExpanded(!e.matches);
    };
    mq.addEventListener("change", handleViewportChange);
    return () => mq.removeEventListener("change", handleViewportChange);
  }, []);

  // Show dock once user scrolls past hero into service content
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const checkScroll = () => {
      setIsEntered(window.scrollY > 40);
    };
    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  // Hide dock when footer enters viewport so footer links/CTAs stay unobstructed
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return undefined;
    const footerEl = document.querySelector("footer, .footer");
    if (!footerEl) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsFooterVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.02 }
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, []);

  // Hide dock when global chatbot panel is expanded
  useEffect(() => {
    if (typeof MutationObserver === "undefined") return undefined;
    const chatEl = document.querySelector(".global-chat-widget");
    if (!chatEl) return undefined;

    const syncChatState = () => {
      setIsChatOpen(chatEl.classList.contains("global-chat-widget-open"));
    };
    syncChatState();

    const observer = new MutationObserver(syncChatState);
    observer.observe(chatEl, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  // Close mobile expanded menu on Escape key
  useEffect(() => {
    if (!isMobileViewport || !isExpanded) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsExpanded(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileViewport, isExpanded]);

  if (!sections.length) return null;

  const currentSection =
    sections.find((item) => item.id === activeSection) || sections[0];
  const CurrentIcon = currentSection?.icon || Layers;

  const isHidden = !isEntered || isFooterVisible || isChatOpen;

  const handleItemClick = (sectionId) => {
    onSelectSection?.(sectionId);
    if (isMobileViewport) {
      setIsExpanded(false);
    }
  };

  return (
    <div
      ref={dockRef}
      className={`sfn-dock-wrap ${isHidden ? "is-hidden" : "is-visible"} ${
        isExpanded ? "is-expanded" : "is-collapsed"
      }`}
      aria-hidden={isHidden}
    >
      {/* Mobile expanded menu popover */}
      {isMobileViewport && isExpanded && (
        <nav
          id="sfn-mobile-menu"
          className="sfn-mobile-menu"
          aria-label="Service page sections"
        >
          <div className="sfn-mobile-menu-header">
            <Layers size={15} className="sfn-brand-icon" aria-hidden="true" />
            <span>Explore This Page</span>
          </div>
          <div className="sfn-mobile-menu-list">
            {sections.map((item) => {
              const Icon = item.icon || Layers;
              const isActive = item.id === activeSection;
              return (
                <button
                  key={item.id}
                  type="button"
                  tabIndex={isHidden ? -1 : 0}
                  className={`sfn-mobile-item ${isActive ? "is-active" : ""}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => handleItemClick(item.id)}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Main Floating Capsule */}
      {isExpanded && !isMobileViewport ? (
        <nav
          className="sfn-capsule sfn-capsule--expanded"
          aria-label="Service page sections"
        >
          <div className="sfn-brand" aria-hidden="true">
            <Layers size={18} className="sfn-brand-icon" />
            <span className="sfn-brand-text">
              Explore
              <br />
              This Page
            </span>
          </div>

          <span className="sfn-divider" aria-hidden="true" />

          <div className="sfn-nav-list">
            {sections.map((item) => {
              const Icon = item.icon || Layers;
              const isActive = item.id === activeSection;
              return (
                <button
                  key={item.id}
                  type="button"
                  tabIndex={isHidden ? -1 : 0}
                  className={`sfn-nav-item ${isActive ? "is-active" : ""}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => handleItemClick(item.id)}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            tabIndex={isHidden ? -1 : 0}
            className="sfn-toggle-btn"
            aria-expanded={isExpanded}
            aria-label="Collapse section navigation"
            onClick={() => setIsExpanded(false)}
          >
            <ChevronUp size={16} className="sfn-chevron is-up" aria-hidden="true" />
          </button>
        </nav>
      ) : (
        <div className="sfn-capsule sfn-capsule--collapsed">
          <button
            type="button"
            tabIndex={isHidden ? -1 : 0}
            className="sfn-collapsed-trigger"
            aria-expanded={isExpanded}
            aria-controls={isMobileViewport ? "sfn-mobile-menu" : undefined}
            aria-label={
              isExpanded
                ? "Collapse section navigation"
                : `Expand section navigation (current: ${currentSection?.label})`
            }
            onClick={() => setIsExpanded((prev) => !prev)}
          >
            <span className="sfn-collapsed-current">
              <CurrentIcon size={16} className="sfn-brand-icon" aria-hidden="true" />
              <span className="sfn-collapsed-label">{currentSection?.label}</span>
            </span>
            <span className="sfn-toggle-btn sfn-toggle-btn--inline" aria-hidden="true">
              {isExpanded ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
