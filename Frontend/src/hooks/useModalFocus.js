import { useEffect, useId, useRef } from "react";

const modalStack = [];
let savedBodyOverflow = "";
let savedBodyPaddingRight = "";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

const getFocusableElements = (container) => {
  if (!container) return [];
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter((el) => {
    if (el.hasAttribute("disabled") || el.getAttribute("aria-hidden") === "true") {
      return false;
    }
    return el.offsetParent !== null || el.getClientRects().length > 0;
  });
};

const lockBodyScroll = () => {
  if (typeof document === "undefined") return;
  savedBodyOverflow = document.body.style.overflow;
  savedBodyPaddingRight = document.body.style.paddingRight;
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.overflow = "hidden";
  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  }
};

const unlockBodyScroll = () => {
  if (typeof document === "undefined") return;
  document.body.style.overflow = savedBodyOverflow;
  document.body.style.paddingRight = savedBodyPaddingRight;
};

const isCoarsePointerDevice = () => {
  if (typeof window === "undefined") return false;
  return Boolean(
    window.matchMedia?.("(pointer: coarse)").matches || window.innerWidth <= 768
  );
};

/**
 * Shared accessible modal hook:
 * - Stack-aware Escape handling (topmost modal only, blocked when disableEscape=true)
 * - Focus trap for Tab / Shift+Tab with dynamic enabled/disabled control support
 * - Initial focus management (safe on mobile coarse-pointer devices)
 * - Focus restoration with logical fallback if trigger was removed (e.g. row deleted)
 * - Reference-counted scroll lock without scrollbar layout shift
 */
export function useModalFocus({
  isOpen,
  onClose,
  modalRef,
  initialFocusRef,
  fallbackFocusRef,
  disableEscape = false,
  lockScroll = true,
  preferContainerFocusOnMobile = true,
}) {
  const modalId = useId();
  const onCloseRef = useRef(onClose);
  const disableEscapeRef = useRef(disableEscape);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    disableEscapeRef.current = disableEscape;
  }, [disableEscape]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const triggerEl =
      document.activeElement && document.activeElement !== document.body
        ? document.activeElement
        : null;
    previousFocusRef.current = triggerEl;
    const fallbackEl = fallbackFocusRef?.current;

    const wasEmpty = modalStack.length === 0;
    modalStack.push(modalId);
    if (lockScroll && wasEmpty) {
      lockBodyScroll();
    }

    const focusFrame = window.requestAnimationFrame(() => {
      const container = modalRef?.current;
      if (!container) return;

      if (initialFocusRef?.current && container.contains(initialFocusRef.current)) {
        initialFocusRef.current.focus({ preventScroll: true });
        return;
      }

      if (preferContainerFocusOnMobile && isCoarsePointerDevice()) {
        if (!container.hasAttribute("tabindex")) {
          container.setAttribute("tabindex", "-1");
        }
        container.focus({ preventScroll: true });
        return;
      }

      const focusables = getFocusableElements(container);
      if (focusables.length > 0) {
        focusables[0].focus({ preventScroll: true });
      } else {
        if (!container.hasAttribute("tabindex")) {
          container.setAttribute("tabindex", "-1");
        }
        container.focus({ preventScroll: true });
      }
    });

    const handleKeyDown = (event) => {
      if (modalStack[modalStack.length - 1] !== modalId) {
        return;
      }

      if (event.key === "Escape") {
        if (disableEscapeRef.current) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        onCloseRef.current?.();
        return;
      }

      if (event.key === "Tab") {
        const container = modalRef?.current;
        if (!container) return;

        const focusables = getFocusableElements(container);
        if (focusables.length === 0) {
          event.preventDefault();
          if (!container.hasAttribute("tabindex")) {
            container.setAttribute("tabindex", "-1");
          }
          container.focus({ preventScroll: true });
          return;
        }

        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (!container.contains(active)) {
          event.preventDefault();
          (event.shiftKey ? lastEl : firstEl).focus({ preventScroll: true });
          return;
        }

        if (event.shiftKey && (active === firstEl || active === container)) {
          event.preventDefault();
          lastEl.focus({ preventScroll: true });
        } else if (!event.shiftKey && active === lastEl) {
          event.preventDefault();
          firstEl.focus({ preventScroll: true });
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", handleKeyDown, true);

      const idx = modalStack.lastIndexOf(modalId);
      if (idx !== -1) {
        modalStack.splice(idx, 1);
      }

      if (lockScroll && modalStack.length === 0) {
        unlockBodyScroll();
      }

      const prev = previousFocusRef.current;
      if (prev && document.contains(prev) && typeof prev.focus === "function") {
        window.requestAnimationFrame(() => {
          if (document.contains(prev)) {
            prev.focus({ preventScroll: true });
          }
        });
      } else if (fallbackEl && document.contains(fallbackEl)) {
        window.requestAnimationFrame(() => {
          if (document.contains(fallbackEl)) {
            fallbackEl.focus({ preventScroll: true });
          }
        });
      }
    };
  }, [
    fallbackFocusRef,
    initialFocusRef,
    isOpen,
    lockScroll,
    modalId,
    modalRef,
    preferContainerFocusOnMobile,
  ]);
}
