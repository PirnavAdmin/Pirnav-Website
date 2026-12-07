import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import ProductDeviceMockup from "./ProductDeviceMockup";

const AUTOPLAY_INTERVAL_MS = 7000;

export default function FeaturedProductCarousel({
  products = [],
  onExploreProduct,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const touchStartX = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const totalSlides = products.length;
  const safeIndex = totalSlides > 0 ? activeIndex % totalSlides : 0;
  const isPlaying =
    totalSlides > 1 &&
    !isPausedByUser &&
    !isHoveredOrFocused &&
    !prefersReducedMotion;

  const goToNext = useCallback(() => {
    if (totalSlides <= 1) return;
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    if (totalSlides <= 1) return;
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setInterval(goToNext, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, goToNext]);

  if (totalSlides === 0) return null;

  const currentProduct = products[safeIndex];

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches?.[0]?.clientX;
    if (typeof endX !== "number") return;
    const diff = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(diff) < 42) return;
    if (diff > 0) goToNext();
    else goToPrev();
  };

  return (
    <div
      className="prod-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured PIRNAV Products"
      onMouseEnter={() => setIsHoveredOrFocused(true)}
      onMouseLeave={() => setIsHoveredOrFocused(false)}
      onFocusCapture={() => setIsHoveredOrFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsHoveredOrFocused(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="prod-carousel-stage">
        <button
          type="button"
          className="prod-carousel-arrow prod-carousel-prev"
          onClick={goToPrev}
          aria-label="Previous featured product"
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>

        <div key={currentProduct.id} className="prod-carousel-slide">
          <div className="prod-carousel-device">
            <ProductDeviceMockup product={currentProduct} variant="hero" />
          </div>

          <div className="prod-carousel-info">
            <span className="prod-featured-pill">FEATURED PRODUCT</span>
            <h2 className="prod-carousel-title">{currentProduct.name}</h2>
            <p className="prod-carousel-desc">{currentProduct.subtitle}</p>
            <button
              type="button"
              className="prod-carousel-cta"
              onClick={() => onExploreProduct?.(currentProduct)}
            >
              <span>Explore Product</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <button
          type="button"
          className="prod-carousel-arrow prod-carousel-next"
          onClick={goToNext}
          aria-label="Next featured product"
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>

      {/* Bottom Controls: Progress, Dots, and Pause/Play */}
      <div className="prod-carousel-controls">
        <div
          className="prod-carousel-dots"
          role="tablist"
          aria-label="Featured product slides"
        >
          {products.map((item, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show ${item.name}`}
                className={`prod-carousel-dot ${active ? "is-active" : ""}`}
                onClick={() => setActiveIndex(idx)}
              />
            );
          })}
        </div>

        <div className="prod-carousel-progress-track" aria-hidden="true">
          <div
            key={`${currentProduct.id}-${isPlaying ? "play" : "pause"}`}
            className={`prod-carousel-progress-bar ${
              isPlaying ? "is-running" : "is-paused"
            }`}
            style={{ animationDuration: `${AUTOPLAY_INTERVAL_MS}ms` }}
          />
        </div>

        <button
          type="button"
          className="prod-carousel-play-btn"
          onClick={() => setIsPausedByUser((prev) => !prev)}
          aria-label={isPausedByUser ? "Resume autoplay" : "Pause autoplay"}
          title={isPausedByUser ? "Resume autoplay" : "Pause autoplay"}
        >
          {isPausedByUser ? (
            <Play size={13} aria-hidden="true" />
          ) : (
            <Pause size={13} aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
