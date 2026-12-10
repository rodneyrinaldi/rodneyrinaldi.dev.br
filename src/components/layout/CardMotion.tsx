"use client";

import { useEffect } from "react";

/**
 * Touch screens have no hover (D-018): the shapes of each card ([data-card]) move while the card crosses
 * the screen, through --cross from -1 (top) to 1 (bottom). Nothing happens with a mouse or reduced motion.
 */
export function CardMotion() {
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-card]").forEach((card) => {
        const r = card.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        card.style.setProperty("--cross", (1 - ((r.top + r.height / 2) / vh) * 2).toFixed(3));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll, { capture: true });
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
