import React, { useState } from "react";
import { Layers } from "lucide-react";

/**
 * Renders the product's official brand logo when available, with graceful
 * fallback to its Lucide icon if no logo is configured or if loading fails.
 */
export default function ProductBrandMark({
  product,
  className = "",
  iconSize = 24,
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const logoSrc = product?.logoSrc || null;
  const showLogo = Boolean(logoSrc && failedSrc !== logoSrc);
  const Icon = product?.icon || Layers;

  if (showLogo) {
    return (
      <span className={`${className} is-brand-logo`.trim()} aria-hidden="true">
        <img
          src={logoSrc}
          alt=""
          className="prod-brand-logo-img"
          decoding="async"
          onError={() => setFailedSrc(logoSrc)}
        />
      </span>
    );
  }

  return (
    <span
      className={className}
      style={{ background: product?.accentGradient }}
      aria-hidden="true"
    >
      <Icon size={iconSize} color="#ffffff" strokeWidth={2} />
    </span>
  );
}
