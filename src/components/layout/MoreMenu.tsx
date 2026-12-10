"use client";

import { Ellipsis, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import styles from "./SiteHeader.module.css";

/**
 * Phones only: the bottom bar keeps the seal, Challenges and Help; "More" opens a row above it with the rest of
 * the menu, language and theme. It closes when one of its links is followed, on back and forward, or on Escape.
 */
export function MoreMenu({ more, less, children }: { more: string; less: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <>
      <div
        id="menu-mais"
        className={styles.moreRow}
        hidden={!open}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
      >
        {children}
      </div>
      <button type="button" className={styles.barItem} aria-expanded={open} aria-controls="menu-mais" onClick={() => setOpen((v) => !v)}>
        {open ? <X aria-hidden="true" /> : <Ellipsis aria-hidden="true" />}
        <span>{open ? less : more}</span>
      </button>
    </>
  );
}
