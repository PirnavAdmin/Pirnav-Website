import React from "react";
import { AlertCircle, RotateCcw, SearchX } from "lucide-react";
import ProductCard from "./ProductCard";

export default function ProductGrid({
  products = [],
  selectedProductId,
  onSelectProduct,
  isExpandedWidth,
  isLoading = false,
  errorMessage = "",
  onRetry,
  onClearFilters,
}) {
  if (errorMessage) {
    return (
      <div className="prod-state-card" role="alert">
        <span className="prod-state-icon is-error" aria-hidden="true">
          <AlertCircle size={26} />
        </span>
        <h3>Unable to load products</h3>
        <p>{errorMessage}</p>
        {onRetry && (
          <button
            type="button"
            className="prod-state-btn"
            onClick={onRetry}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>Retry</span>
          </button>
        )}
      </div>
    );
  }

  if (isLoading) {
    return (
      <div
        className={`prod-card-grid ${isExpandedWidth ? "is-expanded" : ""}`}
        aria-busy="true"
        aria-label="Loading products"
      >
        {Array.from({ length: 6 }, (_, idx) => (
          <div key={idx} className="prod-card-skeleton" aria-hidden="true">
            <div className="prod-skel-icon" />
            <div className="prod-skel-line is-title" />
            <div className="prod-skel-line is-sub" />
            <div className="prod-skel-tags">
              <span />
              <span />
              <span />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="prod-state-card">
        <span className="prod-state-icon" aria-hidden="true">
          <SearchX size={28} />
        </span>
        <h3>No products match your search</h3>
        <p>
          Try adjusting your search keywords or switching back to all product
          categories.
        </p>
        <button
          type="button"
          className="prod-state-btn"
          onClick={onClearFilters}
        >
          <RotateCcw size={16} aria-hidden="true" />
          <span>Clear Filters</span>
        </button>
      </div>
    );
  }

  return (
    <div className={`prod-card-grid ${isExpandedWidth ? "is-expanded" : ""}`}>
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          isSelected={product.id === selectedProductId}
          index={index}
          onSelect={onSelectProduct}
        />
      ))}
    </div>
  );
}
