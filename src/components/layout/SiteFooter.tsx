import { products } from "@/lib/products";
import { pick, type Locale } from "@/lib/i18n";
import { pathOf } from "@/lib/routes";
import { phoneDisplay, site, whatsappUrl } from "@/lib/site";
import { t } from "@/lib/texts";
import { Lockup } from "../Brand";
import styles from "./SiteFooter.module.css";

/** Footer on every page: who, contact, the site's links, the author's other sites (D-002), legal line. */
export function SiteFooter({ lang }: { lang: Locale }) {
  const links = [
    { href: pathOf("challenges", lang), label: pick(t.navChallenges, lang) },
    { href: pathOf("support", lang), label: pick(t.navSupport, lang) },
    ...(products.length > 0 ? [{ href: pathOf("products", lang), label: pick(t.navProducts, lang) }] : []),
    { href: pathOf("estimator", lang), label: pick(t.estShort, lang) },
    { href: pathOf("notes", lang), label: pick(t.navNotes, lang) },
    { href: pathOf("about", lang), label: pick(t.navAbout, lang) },
    { href: pathOf("help", lang), label: pick(t.navHelp, lang) },
    { href: pathOf("privacy", lang), label: pick(t.privacy, lang) },
  ];
  return (
    <footer className={`${styles.footer} scheme-dark`}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <Lockup role={pick(t.role, lang)} />
            <p className={styles.slogan}>{pick(t.slogan, lang)}</p>
            <p className={styles.about}>{pick(t.footerAbout, lang)}</p>
          </div>
          <div>
            <h2 className={styles.heading}>{pick(t.footerContact, lang)}</h2>
            <ul className={styles.list}>
              <li>
                <a href={whatsappUrl(lang)} target="_blank" rel="noopener">
                  WhatsApp {phoneDisplay(lang)}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </li>
              {site.social.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener">
                    {s.name}
                  </a>
                </li>
              ))}
              <li>
                {site.contact.city}, {site.contact.state}
              </li>
            </ul>
          </div>
          <div>
            <h2 className={styles.heading}>{pick(t.footerSite, lang)}</h2>
            <ul className={styles.list}>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={styles.heading}>{pick(t.footerOther, lang)}</h2>
            <ul className={styles.list}>
              <li>
                <a href={site.advUrl}>rodneyrinaldi.adv.br · {pick(t.advLink, lang)}</a>
              </li>
              <li>
                <a href={site.comUrl}>rodneyrinaldi.com.br · {pick(t.comLink, lang)}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.legal}>
          <span>© 2026 {site.author.name}</span>
          <span>{pick(t.legal, lang)}</span>
        </div>
      </div>
    </footer>
  );
}
