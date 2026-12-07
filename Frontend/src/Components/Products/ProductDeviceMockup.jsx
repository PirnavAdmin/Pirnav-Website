import React from "react";
import { Globe, Layers } from "lucide-react";

/**
 * Renders a crisp, resolution-independent laptop mockup showing the selected
 * product's verified module interface without relying on placeholder stock images.
 */
export default function ProductDeviceMockup({
  product,
  activeEdition = null,
  variant = "hero",
}) {
  if (!product) return null;

  const Icon = product.icon || Layers;
  const ui = product.previewUi || {};
  const modules = ui.modules || [];
  const navItems = ui.navItems || [];
  const bars = ui.bars || [65, 78, 72, 85, 90];
  const domainText =
    activeEdition && !activeEdition.deployedUrl
      ? `${activeEdition.label} Track Preview`
      : ui.domain || "Module Preview";

  return (
    <div
      className={`pdm-shell pdm-${variant}`}
      style={{
        "--pdm-accent": product.accentColor || "#087F8C",
        "--pdm-soft": product.accentSoft || "rgba(8, 127, 140, 0.14)",
      }}
    >
      <div className="pdm-lid">
        <div className="pdm-camera-dot" aria-hidden="true" />
        <div className="pdm-screen">
          {/* Browser Chrome */}
          <div className="pdm-topbar">
            <div className="pdm-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="pdm-url-pill">
              <Globe size={11} aria-hidden="true" />
              <span>{domainText}</span>
            </div>
            <span className="pdm-status-chip">
              {activeEdition ? activeEdition.label : product.logoText}
            </span>
          </div>

          {/* App Workspace */}
          <div className="pdm-workspace">
            <aside className="pdm-sidebar" aria-hidden="true">
              <div className="pdm-brand-row">
                <span
                  className="pdm-brand-icon"
                  style={{ background: product.accentGradient }}
                >
                  <Icon size={12} color="#ffffff" />
                </span>
                <span className="pdm-brand-name">{product.name}</span>
              </div>
              {navItems.slice(0, 5).map((nav, idx) => (
                <div
                  key={nav}
                  className={`pdm-nav-item ${idx === 0 ? "is-active" : ""}`}
                >
                  <span className="pdm-nav-dot" />
                  <span>{nav}</span>
                </div>
              ))}
            </aside>

            <div className="pdm-main">
              <div className="pdm-main-head">
                <div>
                  <span className="pdm-eyebrow">
                    {activeEdition ? activeEdition.tagline : product.category}
                  </span>
                  <strong>{ui.heading || product.subtitle}</strong>
                </div>
                <span className="pdm-pill-badge">
                  {activeEdition ? activeEdition.statusLabel : product.statusLabel}
                </span>
              </div>

              <div className="pdm-module-grid">
                {modules.slice(0, 4).map((mod) => (
                  <div key={mod.label} className="pdm-module-tile">
                    <span className="pdm-module-title">{mod.label}</span>
                    <span className="pdm-module-tag">{mod.tag}</span>
                  </div>
                ))}
              </div>

              <div className="pdm-chart-strip" aria-hidden="true">
                {bars.map((height, idx) => (
                  <span
                    key={`${product.id}-bar-${idx}`}
                    className="pdm-chart-bar"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Unibody Silver Aluminum Base */}
      <div className="pdm-base" aria-hidden="true">
        <div className="pdm-base-notch" />
      </div>
    </div>
  );
}
