"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Home.module.css";

/**
 * "Como eu trabalho": the rail between the four steps fills as the section scrolls into view (--prog from 0
 * to 1) and each step lights up when the rail reaches it. Text never depends on it: without JavaScript or
 * with reduced motion the rail is full and every step is lit.
 */
export function MethodRail({ children }: { children: ReactNode }) {
  const box = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const steps = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"));
    const set = (p: number) => {
      el.style.setProperty("--prog", p.toFixed(3));
      steps.forEach((s, i) => s.toggleAttribute("data-on", p >= i / Math.max(1, steps.length - 1) - 0.02));
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set(1);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const v = window.innerHeight;
      set(Math.min(1, Math.max(0, (v * 0.78 - r.top) / (r.height + v * 0.25))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <ol ref={box} className={styles.steps} data-rail>
      <li className={styles.rail} aria-hidden="true">
        <i />
      </li>
      {children}
    </ol>
  );
}
