import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MotionSpan = motion.span;
const PRESET_PAGE_SIZES = [4, 8, 12];

export default function ProductPagination({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [isCustomSelected, setIsCustomSelected] = useState(
    () => !PRESET_PAGE_SIZES.includes(pageSize)
  );
  const [customValue, setCustomValue] = useState(() => String(pageSize));

  if (totalItems === 0) return null;

  const isCustomActive = isCustomSelected || !PRESET_PAGE_SIZES.includes(pageSize);
  const selectValue = isCustomActive ? "custom" : String(pageSize);

  const handleSelectChange = (e) => {
    const val = e.target.value;
    if (val === "custom") {
      setIsCustomSelected(true);
      setCustomValue(String(pageSize));
      return;
    }
    setIsCustomSelected(false);
    const num = Number(val);
    setCustomValue(String(num));
    onPageSizeChange(num);
  };

  const handleCustomInputChange = (e) => {
    const raw = e.target.value;
    setCustomValue(raw);
    const parsed = Math.floor(Number(raw));
    if (raw.trim() !== "" && Number.isFinite(parsed) && parsed >= 1) {
      onPageSizeChange(Math.min(100, parsed));
    }
  };

  const handleCustomInputBlur = () => {
    const parsed = Math.floor(Number(customValue));
    if (customValue.trim() === "" || !Number.isFinite(parsed) || parsed < 1) {
      setCustomValue(String(pageSize));
    } else {
      const clamped = Math.min(100, parsed);
      setCustomValue(String(clamped));
    }
  };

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

      <div className="prod-pagesize-box">
        <label htmlFor="prod-pagesize-select">Products per page:</label>
        <select
          id="prod-pagesize-select"
          value={selectValue}
          onChange={handleSelectChange}
          aria-label="Products per page"
          className="prod-pagesize-select"
        >
          <option value="4">4</option>
          <option value="8">8</option>
          <option value="12">12</option>
          <option value="custom">Custom</option>
        </select>

        {isCustomActive && (
          <input
            type="number"
            min={1}
            max={100}
            value={customValue}
            onChange={handleCustomInputChange}
            onBlur={handleCustomInputBlur}
            aria-label="Custom products per page"
            className="prod-pagesize-custom-input"
          />
        )}
      </div>
    </div>
  );
}
