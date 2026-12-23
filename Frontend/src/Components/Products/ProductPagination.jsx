import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MotionSpan = motion.span;

export default function ProductPagination({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
}) {
  const prefersReducedMotion = useReducedMotion();
  if (totalItems === 0) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(totalItems, currentPage * pageSize);

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="prod-pagination-bar">
      <p className="prod-result-count">
        Showing <strong>{startItem}–{endItem}</strong> of{" "}
        <strong>{totalItems}</strong> {totalItems === 1 ? "product" : "products"}
      </p>

      {totalPages > 1 && (
        <nav
          className="prod-page-controls"
          aria-label="Product directory pagination"
        >
          <button
            type="button"
            className="prod-page-btn"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>

          {pageNumbers.map((page) => (
            <button
              key={page}
              type="button"
              className={`prod-page-btn ${
                page === currentPage ? "is-active" : ""
              }`}
              onClick={() => onPageChange(page)}
              aria-current={page === currentPage ? "page" : undefined}
              aria-label={`Page ${page}`}
            >
              {page === currentPage && (
                <MotionSpan
                  layoutId={prefersReducedMotion ? undefined : "prod-page-pill"}
                  className="prod-page-pill-bg"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  aria-hidden="true"
                />
              )}
              <span className="prod-page-num">{page}</span>
            </button>
          ))}

          <button
            type="button"
            className="prod-page-btn"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Next page"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </nav>
      )}

      <label className="prod-pagesize-box">
        <span>Products per page:</span>
        <select
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
          aria-label="Products per page"
          className="prod-pagesize-select"
        >
          <option value={6}>6</option>
          <option value={9}>9</option>
          <option value={12}>12</option>
        </select>
      </label>
    </div>
  );
}
