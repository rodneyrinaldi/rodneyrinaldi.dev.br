import { BookOpen, Calculator, LayoutGrid, MessageCircle, Package, Route, ShieldCheck, User } from "lucide-react";
import { pick, prefix, type Locale } from "@/lib/i18n";
import { pathOf, sectionOf, type HomeSection } from "@/lib/routes";
import { t } from "@/lib/texts";
import { Mark } from "../Brand";
import { HeaderShell } from "./HeaderShell";
import { MoreMenu } from "./MoreMenu";
import { Prefs } from "./Prefs";
import styles from "./SiteHeader.module.css";

/**
 * Top bar, same on every page (approved prototype): seal and name, menu with icons, theme and language.
 * Links to panels open over the page; links to home sections scroll. On phones a bottom bar keeps the seal,
 * Challenges and Help; "More" opens a row with the other items, language and theme.
 */
export function SiteHeader({ lang }: { lang: Locale }) {
  const section = (id: HomeSection) => sectionOf(id, lang);
  const items = [
    { href: pathOf("challenges", lang), label: pick(t.navChallenges, lang), Icon: LayoutGrid },
    { href: section("como"), label: pick(t.navMethod, lang), Icon: Route, optional: true },
    { href: section("casos"), label: pick(t.navProjects, lang), Icon: Package },
    { href: pathOf("estimator", lang), label: pick(t.navEstimator, lang), Icon: Calculator, optional: true },
    { href: pathOf("about", lang), label: pick(t.navAbout, lang), Icon: User },
  ];
  const more = [
    { href: section("como"), label: pick(t.navMethod, lang), Icon: Route },
    { href: section("casos"), label: pick(t.navProjects, lang), Icon: Package },
    { href: pathOf("estimator", lang), label: pick(t.navEstimator, lang), Icon: Calculator },
    { href: pathOf("notes", lang), label: pick(t.navNotes, lang), Icon: BookOpen },
    { href: pathOf("about", lang), label: pick(t.navAbout, lang), Icon: User },
    { href: pathOf("support", lang), label: pick(t.navSupport, lang), Icon: ShieldCheck },
  ];
  return (
    <>
      <HeaderShell className={styles.header} solidClassName={styles.solid}>
        <div className={`container ${styles.inner}`}>
          <a href={prefix(lang) || "/"} className={styles.brand} aria-label={pick(t.homeLabel, lang)} data-home>
            <Mark />
            <span className={styles.name}>
              <b>Rodney Rinaldi</b>
              <small>{pick(t.role, lang)}</small>
            </span>
          </a>
          <nav className={styles.nav} aria-label={pick(t.mainNav, lang)}>
            {items.map(({ href, label, Icon, optional }) => (
              <a key={href} href={href} className={`${styles.item} ${optional ? styles.optional : ""}`}>
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </a>
            ))}
            <a href={pathOf("help", lang)} className={`${styles.item} ${styles.primary}`}>
              <MessageCircle aria-hidden="true" />
              <span>{pick(t.navHelpShort, lang)}</span>
            </a>
          </nav>
          <Prefs lang={lang} className={styles.barPrefs} />
        </div>
      </HeaderShell>

      <nav className={styles.mobileBar} aria-label={pick(t.mainNav, lang)}>
        <div className={styles.barRow}>
          <a href={prefix(lang) || "/"} className={styles.barItem} aria-label={pick(t.homeLabel, lang)} data-home>
            <Mark small />
          </a>
          <a href={pathOf("challenges", lang)} className={styles.barItem}>
            <LayoutGrid aria-hidden="true" />
            <span>{pick(t.navChallenges, lang)}</span>
          </a>
          <a href={pathOf("help", lang)} className={styles.barItem}>
            <MessageCircle aria-hidden="true" />
            <span>{pick(t.navHelpShort, lang)}</span>
          </a>
          <MoreMenu more={pick(t.navMore, lang)} less={pick(t.navLess, lang)}>
            <div className={styles.moreItems}>
              {more.map(({ href, label, Icon }) => (
                <a key={href} href={href} className={styles.barItem}>
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
            <Prefs lang={lang} className={styles.morePrefs} />
          </MoreMenu>
        </div>
      </nav>
    </>
  );
}
