import { Mail, MessageCircle, Phone } from "lucide-react";
import { pick, type Locale } from "@/lib/i18n";
import { phoneDisplay, site, whatsappUrl } from "@/lib/site";
import { t } from "@/lib/texts";
import { Motif } from "../Motif";
import styles from "./Channels.module.css";

/** WhatsApp, e-mail and phone (D-016). Stacked on the home and in the panel, as in the prototype. */
export function Channels({ lang, stacked = false }: { lang: Locale; stacked?: boolean }) {
  const phone = phoneDisplay(lang);
  return (
    <div className={stacked ? `${styles.ways} ${styles.stacked}` : styles.ways}>
      <a className={styles.way} href={whatsappUrl(lang)} target="_blank" rel="noopener" data-card>
        <Motif seed="canal-whatsapp" className={styles.motif} />
        <MessageCircle className={styles.icon} aria-hidden="true" />
        <span>
          <b>{pick(t.waTitle, lang)}</b>
          <small>
            {phone} · {pick(t.waSub, lang)}
          </small>
        </span>
      </a>
      <a className={styles.way} href={`mailto:${site.contact.email}`} data-card>
        <Motif seed="canal-email" className={styles.motif} />
        <Mail className={styles.icon} aria-hidden="true" />
        <span>
          <b>{pick(t.mailTitle, lang)}</b>
          <small>{site.contact.email}</small>
        </span>
      </a>
      <a className={styles.way} href={`tel:${site.contact.phoneE164}`} data-card>
        <Motif seed="canal-telefone" className={styles.motif} />
        <Phone className={styles.icon} aria-hidden="true" />
        <span>
          <b>{pick(t.callTitle, lang)}</b>
          <small>
            {phone} · {pick(t.callSub, lang)}
          </small>
        </span>
      </a>
    </div>
  );
}
