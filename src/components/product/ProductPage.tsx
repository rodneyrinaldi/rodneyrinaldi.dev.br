/**
 * Landing page of a product (D-039, D-042, D-043): the single official page of a non-legal product. It stands
 * alone, with its own top bar and footer and nothing of the site's menu, always in the same order: opening
 * with the diagram, the problem, how it works, who it is for, where the data stays, status and price,
 * questions, contact. Texts come from src/lib/products.ts.
 */
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { pick, type Locale } from "@/lib/i18n";
import type { Product } from "@/lib/products";
import { pathOf } from "@/lib/routes";
import { site } from "@/lib/site";
import { t } from "@/lib/texts";
import { Prefs } from "../layout/Prefs";
import { RrLogo } from "../RrLogo";
import { Motif } from "../Motif";
import { ContactForm } from "../panel/ContactForm";
import { Channels } from "../shared/Channels";
import styles from "./ProductPage.module.css";

const Checks = ({ items }: { items: readonly string[] }) => (
  <ul className={styles.checks}>
    {items.map((x) => (
      <li key={x}>
        <Check aria-hidden="true" />
        <span>{x}</span>
      </li>
    ))}
  </ul>
);

export function ProductPage({ product, lang }: { product: Product; lang: Locale }) {
  const x = pick(product.text, lang);
  const d = x.diagram;
  const contact = "#contato";
  const nav = [
    { href: "#como-funciona", label: pick(t.productHow, lang) },
    { href: "#dados", label: pick(t.productNavData, lang) },
    { href: "#preco", label: pick(t.productNavPrice, lang) },
    { href: "#perguntas", label: pick(t.productNavFaq, lang) },
  ];
  return (
    <>
      <ProductData product={product} lang={lang} />
      <header className={styles.bar}>
        <div className={`container ${styles.barIn}`}>
          <a className={styles.brand} href={pathOf("home", lang)}>
            <RrLogo className={styles.rr} label={site.author.name} />
          </a>
          <nav className={styles.nav} aria-label={product.name}>
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <a className={`btn btn-main ${styles.barCta}`} href={contact}>
            {pick(t.productNavContact, lang)}
          </a>
          <Prefs lang={lang} />
        </div>
      </header>
      <main id="conteudo">
        <section id="topo" className={styles.hero}>
          <div className={`container ${styles.heroIn}`}>
            <div>
              <p className="eyebrow">{pick(product.stage, lang)}</p>
              <h1 className={styles.title}>{product.name}</h1>
              <p className={styles.tagline}>{x.tagline}</p>
              <p className={styles.nameNote}>{x.nameNote}</p>
              <p className="lead">{x.lead}</p>
              <div className={`actions ${styles.actions}`}>
                <a className="btn btn-main" href={contact}>
                  {x.cta} <ArrowRight aria-hidden="true" />
                </a>
                <a className="btn" href="#como-funciona">
                  {pick(t.productHow, lang)}
                </a>
              </div>
              <p className={styles.tags}>
                {product.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </p>
            </div>
            <Image className={styles.logo} src={product.logo.src} width={product.logo.width} height={product.logo.height} alt="" priority unoptimized />
          </div>
        </section>

        <section className="band band-alt">
          <div className="container">
            <div className={styles.narrow}>
              <h2>{x.problemTitle}</h2>
              {x.problem.map((p) => (
                <p key={p} className={styles.text}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section id="como-funciona" tabIndex={-1} className={`band ${styles.anchor}`}>
          <div className="container">
            <h2>{pick(t.productHow, lang)}</h2>
            <div className={styles.howIn}>
              <figure className={styles.diagram} aria-label={`${d.content}, ${product.name} (${d.parts.join(", ")}), ${d.link}, ${d.assistant}`}>
                <div className={styles.local}>
                  <span className={styles.localLabel}>{d.local}</span>
                  <div className={styles.node}>{d.content}</div>
                  <span className={styles.arrow} aria-hidden="true" />
                  <div className={`${styles.node} ${styles.core}`}>
                    <Motif seed={product.id} className={styles.motif} />
                    <b>{product.name}</b>
                    {d.parts.map((p) => (
                      <span key={p}>{p}</span>
                    ))}
                  </div>
                </div>
                <span className={`${styles.arrow} ${styles.link}`} aria-hidden="true">
                  <span>{d.link}</span>
                </span>
                <div className={styles.node}>{d.assistant}</div>
              </figure>
              <ol className={styles.steps}>
                {x.steps.map(([title, text], i) => (
                  <li key={title}>
                    <span className={styles.n}>{String(i + 1).padStart(2, "0")}</span>
                    <b>{title}</b>
                    <span>{text}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className={styles.screen}>
              <h3>{x.shot.title}</h3>
              <div className={styles.screenIn}>
                <figure>
                  <Image
                    src={product.screen.src}
                    width={product.screen.width}
                    height={product.screen.height}
                    alt={x.shot.alt}
                    sizes="(max-width: 860px) 100vw, 802px"
                    unoptimized
                  />
                  <figcaption>{x.shot.caption}</figcaption>
                </figure>
                <aside className={styles.guide} aria-labelledby="onde-encontrar">
                  <h4 id="onde-encontrar">{x.shot.guideTitle}</h4>
                  <ol>
                    {x.shot.guide.map((g, i) => (
                      <li key={g}>
                        <span aria-hidden="true">{i + 1}</span>
                        <p>{g}</p>
                      </li>
                    ))}
                  </ol>
                </aside>
              </div>
            </div>
          </div>
        </section>

        <section id="dados" tabIndex={-1} className={`band ${styles.anchor} ${styles.dark} scheme-dark`}>
          <div className={`container ${styles.split}`}>
            <div>
              <h2>{x.forTitle}</h2>
              <Checks items={x.audience} />
            </div>
            <div>
              <h2>{pick(t.productData, lang)}</h2>
              <Checks items={x.data} />
            </div>
          </div>
        </section>

        <section id="preco" tabIndex={-1} className={`band ${styles.anchor}`}>
          <div className={`container ${styles.split}`}>
            <div>
              <h2>{pick(t.productStatus, lang)}</h2>
              <p className={styles.text}>{x.status}</p>
              <div className="actions">
                <a className="btn btn-main" href={contact}>
                  {x.cta} <ArrowRight aria-hidden="true" />
                </a>
              </div>
            </div>
            <div id="perguntas" tabIndex={-1} className={styles.anchor}>
              <h2>{pick(t.productFaq, lang)}</h2>
              <div className={styles.faq}>
                {x.faq.map(([q, a]) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contato" tabIndex={-1} className={`band band-alt ${styles.anchor}`}>
          <div className={`container ${styles.split}`}>
            <div>
              <h2>{pick(t.productTalk, lang)}</h2>
              <p className={styles.text}>{pick(t.productTalkLead, lang)}</p>
              <div className={styles.channels}>
                <Channels lang={lang} stacked />
              </div>
            </div>
            <ContactForm lang={lang} />
          </div>
        </section>
      </main>
      <footer className={`${styles.footer} scheme-dark`}>
        <div className={`container ${styles.footerIn}`}>
          <div>
            <b className={styles.footerName}>{product.name}</b>
            <p>{x.tagline}</p>
          </div>
          <div className={styles.footerSide}>
            <a href={pathOf("home", lang)}>{pick(t.productBy, lang)}</a>
            <a href={pathOf("privacy", lang)}>{pick(t.privacy, lang)}</a>
          </div>
        </div>
        <div className={`container ${styles.legal}`}>
          <span>© 2026 {site.author.name}</span>
          <span>{pick(t.legal, lang)}</span>
        </div>
      </footer>
    </>
  );
}

/** The product as structured data (JSON-LD SoftwareApplication). No price while there is none. */
function ProductData({ product, lang }: { product: Product; lang: Locale }) {
  const x = pick(product.text, lang);
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    description: x.tagline,
    url: `${site.url}${pathOf(`product:${product.id}`, lang)}`,
    applicationCategory: "DeveloperApplication",
    operatingSystem: product.platform,
    author: { "@id": `${site.url}/#autor` },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
