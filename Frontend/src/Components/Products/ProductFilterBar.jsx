import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  Code2,
  GraduationCap,
  HeartPulse,
  Layers,
  LayoutGrid,
  Plane,
  Utensils,
} from "lucide-react";

const CATEGORY_ICONS = {
  LayoutGrid,
  Building2,
  HeartPulse,
  GraduationCap,
  Code2,
  Plane,
  Utensils,
  Layers,
};

export default function ProductFilterBar({
  categories = [],
  selectedCategory,
  onSelectCategory,
}) {
  const prefersReducedMotion = useReducedMotion();
  const MotionSpan = motion.span;

  return (
    <div className="prod-toolbar">
      <div
        className="prod-filter-tabs"
        role="tablist"
        aria-label="Filter products by category"
      >
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          const IconComponent = CATEGORY_ICONS[cat.iconName] || Layers;

          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`prod-filter-tab ${isActive ? "is-active" : ""}`}
              onClick={() => onSelectCategory(cat.id)}
            >
              {isActive && (
                <MotionSpan
                  layoutId={prefersReducedMotion ? undefined : "prod-filter-pill"}
                  className="prod-filter-pill-bg"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  aria-hidden="true"
                />
              )}
              <IconComponent size={16} aria-hidden="true" />
              <span>{cat.label}</span>
              <span className="prod-filter-count">({cat.count})</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
