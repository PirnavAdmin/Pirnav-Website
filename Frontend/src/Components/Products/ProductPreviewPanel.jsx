import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Calendar, Check, ExternalLink, Layers, X } from "lucide-react";
import ProductDeviceMockup from "./ProductDeviceMockup";

const MotionDiv = motion.div;

export function ProductPreviewContent({
  product,
  selectedEditionId,
  onSelectEdition,
  onBookDemo,
  onClose,
}) {
  const prefersReducedMotion = useReducedMotion();
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [product?.id, selectedEditionId]);

  if (!product) return null;

  const Icon = product.icon || Layers;
  const activeEdition = Array.isArray(product.editions)
    ? product.editions.find((ed) => ed.id === selectedEditionId) ||
      product.editions[0]
    : null;

  const activeDeployedUrl = activeEdition
    ? activeEdition.deployedUrl
    : product.deployedUrl;
  const activeDescription = activeEdition
    ? activeEdition.description
    : product.description;
  const activeFeatures = activeEdition
    ? activeEdition.features
    : product.features;
  const activeDemoTarget = activeEdition
    ? {
        ...product,
        title: activeEdition.demoTitle || product.title,
        deployedUrl: activeEdition.deployedUrl,
      }
    : product;

  return (
    <AnimatePresence mode="wait">
      <MotionDiv
        key={`${product.id}-${activeEdition?.id || "base"}`}
        className="prod-preview-body"
        style={{ "--preview-accent": product.accentColor || "#087F8C" }}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
      <div className="prod-preview-head">
        <div className="prod-preview-identity">
          <span
            className="prod-preview-icon-tile"
            style={{ background: product.accentGradient }}
            aria-hidden="true"
          >
            <Icon size={24} color="#ffffff" strokeWidth={2} />
          </span>
          <div>
            <h2 className="prod-preview-title">{product.name}</h2>
            <p className="prod-preview-subtitle">{product.subtitle}</p>
          </div>
        </div>

        <button
          type="button"
          className="prod-preview-close"
          onClick={onClose}
          aria-label="Close product preview"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Middle Content */}
      <div ref={scrollRef} className="prod-preview-scroll">
        {/* Interactive Laptop Preview */}
        <div className="prod-preview-device-wrap">
        <ProductDeviceMockup
          product={product}
          activeEdition={activeEdition}
          variant="panel"
        />
      </div>

      {/* Preserved Academic Track Switcher for Pupil Scholar */}
      {Array.isArray(product.editions) && product.editions.length > 0 && (
        <div className="prod-edition-box">
          <div className="prod-edition-head">
            <span className="prod-edition-label">Academic Tracks</span>
            <span className="prod-edition-tagline">
              {activeEdition?.tagline}
            </span>
          </div>
          <div
            className="prod-edition-tabs"
            role="tablist"
            aria-label={`${product.name} academic tracks`}
          >
            {product.editions.map((ed) => {
              const isEdActive = activeEdition?.id === ed.id;
              return (
                <button
                  key={ed.id}
                  type="button"
                  role="tab"
                  aria-selected={isEdActive}
                  className={`prod-edition-tab ${isEdActive ? "is-active" : ""}`}
                  onClick={() => onSelectEdition?.(product.id, ed.id)}
                >
                  {ed.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <p className="prod-preview-desc">{activeDescription}</p>

      <ul className="prod-preview-features">
        {activeFeatures.map((feature) => (
          <li key={feature}>
            <span className="prod-preview-check-dot" aria-hidden="true">
              <Check size={11} strokeWidth={3} color="#ffffff" />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      </div>

      <div className="prod-preview-actions">
        {activeDeployedUrl && (
          <a
            href={activeDeployedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="prod-preview-visit-btn"
          >
            <span>Visit Live Site</span>
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        )}

        <button
          type="button"
          className={`prod-preview-demo-btn ${
            activeDeployedUrl ? "" : "is-primary-only"
          }`}
          onClick={() => onBookDemo?.(activeDemoTarget)}
        >
          <Calendar size={16} aria-hidden="true" />
          <span>Book a Demo</span>
        </button>
      </div>
      </MotionDiv>
    </AnimatePresence>
  );
}

export default function ProductPreviewPanel({
  product,
  selectedEditionId,
  onSelectEdition,
  onBookDemo,
  onClose,
}) {
  if (!product) return null;

  return (
    <div className="prod-preview-slot">
      <aside
        className="prod-preview-panel"
        aria-label={`${product.name} preview details`}
      >
        <ProductPreviewContent
          product={product}
          selectedEditionId={selectedEditionId}
          onSelectEdition={onSelectEdition}
          onBookDemo={onBookDemo}
          onClose={onClose}
        />
      </aside>
    </div>
  );
}
