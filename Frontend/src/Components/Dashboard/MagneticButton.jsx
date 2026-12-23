import { useRef } from "react";

/**
 * Lightweight React Bits-inspired magnetic wrapper for primary CTAs.
 * Disabled automatically for coarse pointers and prefers-reduced-motion.
 */
export default function MagneticButton({ children, className = "", strength = 0.14 }) {
  const wrapRef = useRef(null);

  const isDisabled = () =>
    typeof window === "undefined" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.matchMedia("(pointer: coarse)").matches;

  const handleMouseMove = (event) => {
    const el = wrapRef.current;
    if (!el || isDisabled()) return;

    const rect = el.getBoundingClientRect();
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;

    el.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = wrapRef.current;
    if (!el) return;
    el.style.transform = "translate3d(0px, 0px, 0px)";
  };

  return (
    <span
      ref={wrapRef}
      className={`home-magnetic-wrap ${className}`.trim()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </span>
  );
}
