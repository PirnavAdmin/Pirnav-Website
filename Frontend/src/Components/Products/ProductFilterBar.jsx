import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpDown,
  Building2,
  Compass,
  GraduationCap,
  HeartPulse,
  Layers,
  LayoutGrid,
  Search,
  X,
} from "lucide-react";

const CATEGORY_ICONS = {
  LayoutGrid,
  Building2,
  HeartPulse,
  GraduationCap,
  Compass,
  Layers,
};

export default function ProductFilterBar({
  categories = [],
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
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

      <div className="prod-toolbar-controls">
        <div className="prod-search-box">
          <Search size={16} className="prod-search-icon" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
            className="prod-search-input"
          />
          {searchQuery && (
            <button
              type="button"
              className="prod-search-clear"
              onClick={() => onSearchChange("")}
              aria-label="Clear search query"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>

        <label className="prod-sort-box">
          <ArrowUpDown size={15} className="prod-sort-icon" aria-hidden="true" />
          <span className="prod-sort-label">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort products"
            className="prod-sort-select"
          >
            <option value="featured">Featured</option>
            <option value="az">Name: A–Z</option>
            <option value="za">Name: Z–A</option>
          </select>
        </label>
      </div>
    </div>
  );
}
