import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react";
import { pick, type Locale } from "@/lib/i18n";
import { t } from "@/lib/texts";
import { parentOf, type PanelView } from "./views";
import styles from "./Panel.module.css";

/**
 * Panel frame (approved prototype): Back, breadcrumb and Close on top, Previous/Next at the bottom.
 * "overlay": over the page; "page": the same content as a full page.
 */
export function PanelChrome({ view, lang, mode, onClose }: { view: PanelView; lang: Locale; mode: "overlay" | "page"; onClose?: () => void }) {
  const parent = parentOf(view);
  const back = pick(t.back, lang);
  const close = pick(t.close, lang);
  return (
    <>
      <div className={styles.head}>
        {parent && parent !== view.crumbs[0].href ? (
          <a href={parent} className={styles.control} aria-label={back} title={back}>
            <ArrowLeft aria-hidden="true" />
          </a>
        ) : (
          <span className={styles.controlSpace} aria-hidden="true" />
        )}
        <nav className={styles.crumbs} aria-label={pick(t.youAreHere, lang)}>
          {view.crumbs.map((c, i) => (
            <span key={i} className={styles.crumb}>
              {c.href && i < view.crumbs.length - 1 ? (
                <a href={c.href} data-home={i === 0 ? "" : undefined}>
                  {c.label}
                </a>
              ) : (
                <span aria-current="page">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        {mode === "overlay" && (
          <button type="button" className={styles.control} onClick={onClose} aria-label={close} title={close}>
            <X aria-hidden="true" />
          </button>
        )}
      </div>
      <div className={styles.body} data-panel-body>
        {view.body}
      </div>
      {(view.previous || view.next) && (
        <nav className={styles.foot} aria-label={pick(t.prevNext, lang)}>
          {view.previous ? (
            <a href={view.previous.href} className={styles.navLink}>
              <ChevronLeft aria-hidden="true" />
              <span>
                <small>{pick(t.previous, lang)}</small>
                <b>{view.previous.label}</b>
              </span>
            </a>
          ) : (
            <span />
          )}
          {view.next && (
            <a href={view.next.href} className={`${styles.navLink} ${styles.navNext}`}>
              <span>
                <small>{pick(t.next, lang)}</small>
                <b>{view.next.label}</b>
              </span>
              <ChevronRight aria-hidden="true" />
            </a>
          )}
        </nav>
      )}
    </>
  );
}
