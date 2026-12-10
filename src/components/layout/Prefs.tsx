"use client";

import { Moon, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LANGUAGE_NAME, LOCALES, pick, type Locale } from "@/lib/i18n";
import { alternatesOf, resolvePath, sitePath } from "@/lib/routes";
import { t } from "@/lib/texts";
import { MODE_KEY } from "./theme";
import styles from "./SiteHeader.module.css";

type Mode = "light" | "dark";

const systemMode = (): Mode => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
const currentMode = (): Mode => (document.documentElement.dataset.mode as Mode | undefined) ?? systemMode();

/**
 * Theme button and language switch (D-022, D-008), as in the approved prototype: PT, EN and ES side by side.
 * Theme: follows the system until the visitor chooses; the choice is saved in this browser only.
 * Language: links to the same page in the other language.
 */
export function Prefs({ lang, className }: { lang: Locale; className?: string }) {
  const [mode, setMode] = useState<Mode | null>(null);
  const pathname = sitePath(usePathname());

  // Show the right icon after hydration, and follow the system while the visitor has not chosen.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setMode(currentMode());
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const toggleMode = () => {
    const next: Mode = currentMode() === "dark" ? "light" : "dark";
    document.documentElement.dataset.mode = next;
    try {
      localStorage.setItem(MODE_KEY, next);
    } catch {
      /* storage blocked: the choice lasts until the page closes */
    }
    setMode(next);
  };

  const view = resolvePath(pathname)?.view ?? "home";
  const targets = alternatesOf(view);
  const modeLabel = mode === "dark" ? pick(t.modeToLight, lang) : pick(t.modeToDark, lang);

  return (
    <div className={`${styles.prefs} ${className ?? ""}`}>
      <button type="button" className={styles.pref} onClick={toggleMode} aria-label={modeLabel} title={modeLabel}>
        {mode === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
      </button>
      <nav className={styles.langs} aria-label={pick(t.language, lang)}>
        {LOCALES.map((l) => (
          <a
            key={l}
            href={targets[l]}
            hrefLang={l}
            lang={l}
            title={LANGUAGE_NAME[l]}
            aria-current={l === lang ? "true" : undefined}
            className={styles.lang}
            data-no-panel
          >
            {l.toUpperCase()}
          </a>
        ))}
      </nav>
    </div>
  );
}
