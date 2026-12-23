import React, { useCallback, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Layers } from "lucide-react";

const MotionArticle = motion.article;
const MotionSpan = motion.span;

export default function ProductCard({
  product,
  isSelected,
  index = 0,
  onSelect,
}) {
  const Icon = product.icon || Layers;
  const tags = (product.tags || product.features || []).slice(0, 3);
  const gradId = `prod-wave-${product.id}`;
  const cardRef = useRef(null);
  const rafRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const handlePointerMove = useCallback(
    (e) => {
      if (prefersReducedMotion || window.matchMedia?.("(pointer: coarse)")?.matches) return;
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        el.style.setProperty("--spot-x", `${x.toFixed(1)}px`);
        el.style.setProperty("--spot-y", `${y.toFixed(1)}px`);
      });
    },
    [prefersReducedMotion]
  );

  const handlePointerLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <MotionArticle
      ref={cardRef}
      className={`prod-card ${isSelected ? "is-selected" : ""}`}
      style={{
        "--card-accent": product.accentColor || "#087F8C",
        "--card-soft": product.accentSoft || "rgba(8, 127, 140, 0.14)",
        "--card-glow": product.accentGlow || "rgba(8, 127, 140, 0.3)",
        "--card-index": index,
      }}
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <span className="prod-card-spotlight" aria-hidden="true" />
      {/* Smooth diffused curved pastel glass wave */}
      <svg
        className="prod-card-wave-svg"
        viewBox="0 0 260 170"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="100%" x2="90%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="52%" stopColor="currentColor" stopOpacity="0.45" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path
          d="M20,0 L260,0 L260,158 C185,148 115,105 20,0 Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M92,0 L260,0 L260,115 C195,98 145,58 92,0 Z"
          fill={`url(#${gradId})`}
        />
      </svg>

      <button
        type="button"
        className="prod-card-btn"
        onClick={() => onSelect(product)}
        aria-pressed={isSelected}
        aria-label={`Preview ${product.name} — ${product.subtitle}`}
      >
        <div className="prod-card-top">
          <span
            className="prod-card-icon-tile"
            style={{ background: product.accentGradient }}
            aria-hidden="true"
          >
            <Icon size={27} color="#ffffff" strokeWidth={2} />
          </span>

          <AnimatePresence>
            {isSelected && (
              <MotionSpan
                className="prod-card-selected-badge"
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Check size={14} strokeWidth={3} color="#ffffff" />
              </MotionSpan>
            )}
          </AnimatePresence>
        </div>

        <div className="prod-card-copy">
          <h3 className="prod-card-title">{product.name}</h3>
          <p className="prod-card-subtitle">{product.subtitle}</p>
        </div>

        <div className="prod-card-tags">
          {tags.map((tag) => (
            <span key={tag} className="prod-card-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="prod-card-arrow-row">
          <span className="prod-card-arrow" aria-hidden="true">
            <ArrowRight size={15} />
          </span>
        </div>
      </button>
    </MotionArticle>
  );
}
