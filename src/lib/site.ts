/**
 * Site-wide facts: author, contact and related sites. Single source for header, footer,
 * structured data and the contact panel. Same contact as rodneyrinaldi.adv.br (D-016).
 */
import { pick, type Locale } from "./i18n";
import { t } from "./texts";

export const site = {
  url: "https://rodneyrinaldi.dev.br",
  host: "rodneyrinaldi.dev.br",
  name: "Rodney Rinaldi",
  author: { name: "Rodney Rinaldi" },
  contact: {
    phoneDisplay: "(11) 91222-7040",
    phoneDisplayIntl: "+55 11 91222-7040",
    phoneE164: "+5511912227040",
    email: "contato@rodneyrinaldi.com.br",
    city: "São Paulo",
    state: "SP",
  },
  social: [{ name: "LinkedIn", url: "https://www.linkedin.com/in/rodneyrinaldi" }],
  /** The author's other sites (D-002): law practice and personal card. */
  advUrl: "https://rodneyrinaldi.adv.br",
  comUrl: "https://rodneyrinaldi.com.br",
} as const;

/** Phone as shown: national format in Portuguese, international in English and Spanish. */
export function phoneDisplay(lang: Locale): string {
  return lang === "pt" ? site.contact.phoneDisplay : site.contact.phoneDisplayIntl;
}

/** WhatsApp link with a ready message in the page language. */
export function whatsappUrl(lang: Locale): string {
  const number = site.contact.phoneE164.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(pick(t.waMessage, lang))}`;
}
