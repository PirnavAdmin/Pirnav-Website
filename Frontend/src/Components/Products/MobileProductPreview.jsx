import React, { useEffect } from "react";
import { ProductPreviewContent } from "./ProductPreviewPanel";

export default function MobileProductPreview({
  product,
  isOpen,
  selectedEditionId,
  onSelectEdition,
  onBookDemo,
  onClose,
}) {
  useEffect(() => {
    if (!isOpen || !product) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, product, onClose]);

  if (!isOpen || !product) return null;

  return (
    <div className="prod-mobile-drawer-backdrop" onClick={onClose}>
      <div
        className="prod-mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} details`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="prod-mobile-drawer-handle" aria-hidden="true" />
        <ProductPreviewContent
          product={product}
          selectedEditionId={selectedEditionId}
          onSelectEdition={onSelectEdition}
          onBookDemo={onBookDemo}
          onClose={onClose}
        />
      </div>
    </div>
  );
}
