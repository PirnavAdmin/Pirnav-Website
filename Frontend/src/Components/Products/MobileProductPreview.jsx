import React, { useRef } from "react";
import { ProductPreviewContent } from "./ProductPreviewPanel";
import { useModalFocus } from "../../hooks/useModalFocus";

export default function MobileProductPreview({
  product,
  isOpen,
  selectedEditionId,
  onSelectEdition,
  onBookDemo,
  onClose,
}) {
  const drawerRef = useRef(null);

  useModalFocus({
    isOpen: Boolean(isOpen && product),
    onClose,
    modalRef: drawerRef,
  });

  if (!isOpen || !product) return null;

  return (
    <div className="prod-mobile-drawer-backdrop" onClick={onClose}>
      <div
        ref={drawerRef}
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
