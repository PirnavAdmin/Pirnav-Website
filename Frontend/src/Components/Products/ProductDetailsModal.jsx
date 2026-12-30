import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  X,
} from "lucide-react";
import { useModalFocus } from "../../hooks/useModalFocus";
import ProductDeviceMockup from "./ProductDeviceMockup";
import ProductBrandMark from "./ProductBrandMark";

const MotionDiv = motion.div;

export default function ProductDetailsModal({
  product,
  isOpen,
  selectedEditionId,
  onSelectEdition,
  onBookDemo,
  onClose,
}) {
  const prefersReducedMotion = useReducedMotion();
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);
  const scrollBodyRef = useRef(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [prevProductId, setPrevProductId] = useState(product?.id || null);

  if ((product?.id || null) !== prevProductId) {
    setPrevProductId(product?.id || null);
    setIsDetailsOpen(false);
  }

  useModalFocus({
    isOpen: Boolean(isOpen && product),
    onClose,
    modalRef,
    initialFocusRef: closeBtnRef,
    lockScroll: true,
  });

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [product?.id, selectedEditionId]);

  const editions = Array.isArray(product?.editions) ? product.editions : null;
  const activeEdition = editions
    ? editions.find((ed) => ed.id === selectedEditionId) || editions[0]
    : null;

  const activeDeployedUrl = activeEdition
    ? activeEdition.deployedUrl
    : product?.deployedUrl;
  const activeDescription = activeEdition
    ? activeEdition.description
    : product?.description;
  const activeFeatures = activeEdition
    ? activeEdition.features
    : product?.features || [];
  const activeStatusLabel = activeEdition
    ? activeEdition.statusLabel
    : product?.statusLabel;
  const activeDemoTarget = activeEdition
    ? {
        ...product,
        title: activeEdition.demoTitle || product.title,
        deployedUrl: activeEdition.deployedUrl,
      }
    : product;

  return (
    <AnimatePresence>
      {isOpen && product && (
        <MotionDiv
          className="prod-modal-overlay"
          data-lenis-prevent
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: "easeOut" }}
          onClick={onClose}
        >
          <MotionDiv
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="prod-modal-title"
            className="prod-modal-dialog"
            style={{ "--preview-accent": product.accentColor || "#087F8C" }}
            initial={
              prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              className="prod-modal-close"
              onClick={onClose}
              aria-label={`Close ${product.name} details`}
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div ref={scrollBodyRef} className="prod-modal-scroll" data-lenis-prevent>
              <div className="prod-modal-grid">
                {/* Left Column — Product Web Image */}
                <div className="prod-modal-media-col">
                  <div className="prod-modal-media-frame">
                    <ProductDeviceMockup
                      product={product}
                      activeEdition={activeEdition}
                      variant="panel"
                    />
                  </div>
                </div>

                {/* Right Column — Product Information */}
                <div className="prod-modal-info-col">
                  <div className="prod-modal-head">
                    <ProductBrandMark
                      product={product}
                      className="prod-modal-icon"
                      iconSize={24}
                    />
                    <div className="prod-modal-title-wrap">
                      <h2 id="prod-modal-title" className="prod-modal-title">
                        {product.name}
                      </h2>
                      <p className="prod-modal-subtitle">
                        {product.subtitle || product.category}
                      </p>
                    </div>
                  </div>

                  {editions && editions.length > 0 && (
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
                        {editions.map((ed) => {
                          const isEdActive = activeEdition?.id === ed.id;
                          return (
                            <button
                              key={ed.id}
                              type="button"
                              role="tab"
                              aria-selected={isEdActive}
                              className={`prod-edition-tab ${
                                isEdActive ? "is-active" : ""
                              }`}
                              onClick={() => onSelectEdition?.(product.id, ed.id)}
                            >
                              {ed.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <p className="prod-modal-desc">{activeDescription}</p>

                  {activeFeatures.length > 0 && (
                    <ul className="prod-modal-feature-pills">
                      {activeFeatures.map((feature) => (
                        <li key={feature} className="prod-modal-feature-pill">
                          <Check size={13} strokeWidth={2.6} aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="prod-modal-actions">
                    <button
                      type="button"
                      className="prod-modal-demo-btn"
                      onClick={() => onBookDemo?.(activeDemoTarget)}
                    >
                      <Calendar size={16} aria-hidden="true" />
                      <span>Book a Demo</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>

                    {activeDeployedUrl && (
                      <a
                        href={activeDeployedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="prod-modal-live-btn"
                      >
                        <ExternalLink size={15} aria-hidden="true" />
                        <span>Visit Live Site</span>
                      </a>
                    )}
                  </div>

                  {/* Expandable Project Details */}
                  <div className="prod-modal-details-wrap">
                    <button
                      type="button"
                      className={`prod-modal-details-toggle ${
                        isDetailsOpen ? "is-open" : ""
                      }`}
                      aria-expanded={isDetailsOpen}
                      aria-controls="prod-modal-details-panel"
                      onClick={() => setIsDetailsOpen((prev) => !prev)}
                    >
                      {isDetailsOpen ? (
                        <ChevronUp size={16} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={16} aria-hidden="true" />
                      )}
                      <span>Project Details</span>
                    </button>

                    {isDetailsOpen && (
                      <div
                        id="prod-modal-details-panel"
                        className="prod-modal-details-panel"
                      >
                        <div className="prod-modal-details-rows">
                          {activeStatusLabel && (
                            <div className="prod-modal-details-row">
                              <span className="prod-modal-details-key">
                                CURRENT STATUS
                              </span>
                              <span className="prod-modal-details-val">
                                {activeStatusLabel}
                              </span>
                            </div>
                          )}

                          {activeFeatures.length > 0 && (
                            <div className="prod-modal-details-row">
                              <span className="prod-modal-details-key">
                                KEY FEATURES
                              </span>
                              <span className="prod-modal-details-val">
                                {activeFeatures.join(" • ")}
                              </span>
                            </div>
                          )}
                        </div>

                        {Array.isArray(product.tags) && product.tags.length > 0 && (
                          <div className="prod-modal-tags">
                            {product.tags.map((tag) => (
                              <span key={tag} className="prod-modal-tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </MotionDiv>
        </MotionDiv>
      )}
    </AnimatePresence>
  );
}
