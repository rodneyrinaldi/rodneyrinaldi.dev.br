"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { site } from "@/lib/site";
import { isPanelPath, isPanelView, resolvePath, sitePath } from "@/lib/routes";
import { PanelChrome } from "./PanelChrome";
import { resolveView } from "./views";
import styles from "./Panel.module.css";

/**
 * Opens panels over the current page (D-005) while keeping real addresses (model of rodneyrinaldi.adv.br).
 *
 * - Clicks on links to panel addresses become history entries (pushState) carrying `panelDepth`.
 * - Close / Esc / veil go back `panelDepth` entries, landing exactly where the visitor was.
 * - The browser Back button walks back through the panel steps.
 * - A link to a part of the page below ("/#como") closes the panel and then scrolls there.
 * - A visitor who opens a panel address directly gets the full page version instead.
 */
const depthOf = () => Number((window.history.state as { panelDepth?: number } | null)?.panelDepth ?? 0);

/** The open panel is read from the browser history: the address, when the entry carries a panel depth. */
const PUSHED = "panel:pushed";
const openPath = () => (depthOf() > 0 ? window.location.pathname : null);
function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(PUSHED, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(PUSHED, onChange);
  };
}

export function PanelProvider({ children }: { children: ReactNode }) {
  const pathname = sitePath(usePathname());
  const open = useSyncExternalStore(subscribe, openPath, () => null);
  const basePath = useRef<string>(pathname);
  const opener = useRef<HTMLElement | null>(null);
  const pendingHash = useRef<string | null>(null);
  const panelRef = useRef<HTMLElement>(null);

  // With no panel open, the page under the panels is the current address.
  useEffect(() => {
    if (!open) basePath.current = window.location.pathname;
  }, [open, pathname]);

  const openPanel = useCallback((path: string) => {
    if (depthOf() === 0) opener.current = document.activeElement as HTMLElement | null;
    window.history.pushState({ panelDepth: depthOf() + 1 }, "", path);
    window.dispatchEvent(new Event(PUSHED));
  }, []);

  const close = useCallback(() => {
    const depth = depthOf();
    if (depth > 0) window.history.go(-depth);
  }, []);

  // Intercept clicks on panel links (capture phase, before Next.js handles them).
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download") || anchor.hasAttribute("data-no-panel")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const panelOpen = depthOf() > 0;
      // While a panel is open, a link to the page underneath (the home, or one of its parts) closes the panel.
      if (panelOpen && url.pathname === basePath.current && !isPanelPath(basePath.current)) {
        event.preventDefault();
        pendingHash.current = url.hash || null;
        opener.current = null;
        close();
        return;
      }
      const target = resolvePath(url.pathname);
      if (!target || !isPanelView(target.view)) return;
      // Panels open only in the page language; on a full panel page links stay normal pages.
      const base = resolvePath(basePath.current);
      if (!base || base.lang !== target.lang || (!panelOpen && isPanelView(base.view))) return;
      event.preventDefault();
      openPanel(url.pathname);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [openPanel, close]);

  // Esc closes; focus goes to the panel title, and back to the opener on close; the page stops scrolling.
  useEffect(() => {
    if (!open) {
      document.documentElement.classList.remove("panel-open");
      const hash = pendingHash.current;
      pendingHash.current = null;
      if (hash) {
        const target = document.getElementById(hash.slice(1));
        if (target) {
          window.history.replaceState(window.history.state, "", hash);
          target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
          target.focus({ preventScroll: true });
        }
      } else opener.current?.focus?.({ preventScroll: true });
      return;
    }
    document.documentElement.classList.add("panel-open");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const body = panelRef.current?.querySelector<HTMLElement>("[data-panel-body]");
    if (body) body.scrollTop = 0;
    panelRef.current?.querySelector<HTMLElement>("#painel-titulo")?.focus({ preventScroll: true });
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  const found = open ? resolvePath(open) : null;
  const view = found ? resolveView(found.view, found.lang) : null;

  // The tab shows the open panel; closing restores the page title.
  const pageTitle = useRef<string | null>(null);
  const viewTitle = view?.title;
  useEffect(() => {
    if (viewTitle) {
      pageTitle.current ??= document.title;
      document.title = `${viewTitle} · ${site.author.name}`;
    } else if (pageTitle.current) {
      document.title = pageTitle.current;
      pageTitle.current = null;
    }
  }, [viewTitle]);

  return (
    <>
      {children}
      <div className={`${styles.veil} ${view ? styles.veilOn : ""}`} onClick={close} aria-hidden="true" />
      <aside
        ref={panelRef}
        className={`${styles.panel} ${view ? styles.panelOn : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="painel-titulo"
        aria-hidden={view ? undefined : true}
        inert={view ? undefined : true}
      >
        {view && found && <PanelChrome view={view} lang={found.lang} mode="overlay" onClose={close} />}
      </aside>
    </>
  );
}
