import { useEffect, useRef, useCallback } from "react";

const TEXT_SELECTORS = "p, h1, h2, h3, h4, h5, h6, a, button, li, span";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0 });
  const sizeRef = useRef(32);
  const rafRef = useRef(null);

  const updateCursor = useCallback(() => {
    const el = cursorRef.current;
    if (!el) return;
    const s = sizeRef.current;
    el.style.width = `${s}px`;
    el.style.height = `${s}px`;
    el.style.transform = `translate3d(${posRef.current.x - s / 2}px, ${posRef.current.y - s / 2}px, 0)`;
    rafRef.current = null;
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(updateCursor);
      }
    };

    const handleMouseOver = (e) => {
      if (e.target.closest(TEXT_SELECTORS)) {
        sizeRef.current = 80;
        updateCursor();
      }
    };

    const handleMouseOut = (e) => {
      if (e.target.closest(TEXT_SELECTORS)) {
        sizeRef.current = 32;
        updateCursor();
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseout", handleMouseOut, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [updateCursor]);

  return (
    <div
      ref={cursorRef}
      className="fixed bg-white rounded-full pointer-events-none mix-blend-difference z-50"
      style={{
        width: 32,
        height: 32,
        willChange: "transform, width, height",
        transition: "width 0.2s ease, height 0.2s ease",
        top: 0,
        left: 0,
      }}
    />
  );
}
