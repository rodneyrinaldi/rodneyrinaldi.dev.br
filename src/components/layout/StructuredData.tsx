import { challenges } from "@/lib/content";
import { HTML_LANG, pick, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { t } from "@/lib/texts";

/** Site-wide structured data (JSON-LD): the site, the author, the service. */
export function StructuredData({ lang }: { lang: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#site`,
        url: `${site.url}/`,
        name: site.name,
        inLanguage: ["pt-BR", "en", "es"],
        publisher: { "@id": `${site.url}/#autor` },
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#autor`,
        name: site.author.name,
        jobTitle: pick(t.role, lang),
        knowsAbout: ["Artificial intelligence", "RAG", "Model Context Protocol", "Software development", "Automation"],
        sameAs: [site.advUrl, site.comUrl, ...site.social.map((s) => s.url)],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#servico`,
        name: `${site.author.name} · ${pick(t.role, lang)}`,
        url: `${site.url}/`,
        founder: { "@id": `${site.url}/#autor` },
        telephone: site.contact.phoneE164,
        email: site.contact.email,
        inLanguage: HTML_LANG[lang],
        areaServed: "BR",
        knowsAbout: challenges.map((c) => pick(c.text, lang).title),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
