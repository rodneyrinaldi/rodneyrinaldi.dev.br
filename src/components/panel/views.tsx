/**
 * Panel views (D-005). One function turns a view into content, so the overlay panel and the full page
 * (for visitors arriving from outside) always show exactly the same thing, in the page language.
 */
import { ArrowRight, Check } from "lucide-react";
import type { ReactNode } from "react";
import { TAG_LABEL, challengeById, challenges, noteById, notes, profiles } from "@/lib/content";
import { pick, type Locale } from "@/lib/i18n";
import { products } from "@/lib/products";
import { pathOf, type View } from "@/lib/routes";
import { site } from "@/lib/site";
import { t } from "@/lib/texts";
import { Lockup } from "../Brand";
import { ChallengeCard, NoteCard, ProductCard, ProfileCard } from "../cards/Cards";
import cards from "../cards/Cards.module.css";
import { Estimator } from "../home/Estimator";
import { Channels } from "../shared/Channels";
import { ContactForm } from "./ContactForm";
import styles from "./Panel.module.css";

export type Crumb = { label: string; href?: string };
export type NavLink = { label: string; href: string };
export type PanelView = {
  title: string;
  description: string;
  crumbs: Crumb[];
  body: ReactNode;
  previous?: NavLink;
  next?: NavLink;
};

export function parentOf(view: PanelView): string | undefined {
  for (let i = view.crumbs.length - 2; i >= 0; i--) if (view.crumbs[i].href) return view.crumbs[i].href;
  return undefined;
}

/** Panel title: h1 when shown as a full page (one h1 per page), h2 over another page. */
function Title({ children, page }: { children: ReactNode; page: boolean }) {
  const Heading = page ? "h1" : "h2";
  return (
    <Heading className={styles.title} id="painel-titulo" tabIndex={-1}>
      {children}
    </Heading>
  );
}

const List = ({ items, checks = false }: { items: readonly ReactNode[]; checks?: boolean }) => (
  <ul className={checks ? styles.checks : styles.list}>
    {items.map((x, i) => (
      <li key={i}>
        {checks && <Check aria-hidden="true" />}
        <span>{x}</span>
      </li>
    ))}
  </ul>
);

export function resolveView(view: View, lang: Locale, asPage = false): PanelView | null {
  const home: Crumb = { label: pick(t.home, lang), href: pathOf("home", lang) };
  const [kind, id] = view.split(":");

  if (kind === "challenges") {
    return {
      title: pick(t.navChallenges, lang),
      description: pick(t.challengesDescription, lang),
      crumbs: [home, { label: pick(t.navChallenges, lang) }],
      body: (
        <>
          <Title page={asPage}>{pick(t.challengesTitle, lang)}</Title>
          <p className={styles.intro}>{pick(t.challengesLead, lang)}</p>
          <div className={cards.grid}>
            {challenges.map((c) => (
              <ChallengeCard key={c.id} challenge={c} lang={lang} />
            ))}
          </div>
        </>
      ),
    };
  }

  if (kind === "products") {
    return {
      title: pick(t.productsTitle, lang),
      description: pick(t.productsDescription, lang),
      crumbs: [home, { label: pick(t.navProducts, lang) }],
      body: (
        <>
          <Title page={asPage}>{pick(t.productsTitle, lang)}</Title>
          <p className={styles.intro}>{pick(t.productsLead, lang)}</p>
          <div className={cards.grid}>
            {products.map((p) => (
              <ProductCard key={p.id} product={p} lang={lang} />
            ))}
          </div>
        </>
      ),
    };
  }

  if (kind === "challenge") {
    const i = challenges.findIndex((c) => c.id === id);
    if (i < 0) return null;
    const c = challenges[i];
    const text = pick(c.text, lang);
    const prev = challenges[i - 1];
    const next = challenges[i + 1];
    const related = (c.notes ?? []).map(noteById).filter((n) => n !== undefined);
    return {
      title: text.title,
      description: text.summary,
      crumbs: [home, { label: pick(t.navChallenges, lang), href: pathOf("challenges", lang) }, { label: text.title }],
      previous: prev && { label: pick(prev.text, lang).title, href: pathOf(`challenge:${prev.id}`, lang) },
      next: next && { label: pick(next.text, lang).title, href: pathOf(`challenge:${next.id}`, lang) },
      body: (
        <>
          <p className={styles.eyebrow}>{pick(TAG_LABEL[c.tag], lang)}</p>
          <Title page={asPage}>{text.title}</Title>
          <p className={styles.intro}>{text.summary}</p>
          <h3 className={styles.sub}>{pick(t.atStake, lang)}</h3>
          <p>{text.stake}</p>
          <h3 className={styles.sub}>{pick(t.howIHandle, lang)}</h3>
          <p className={styles.strong}>{text.how}</p>
          <h3 className={styles.sub}>{pick(t.bring, lang)}</h3>
          <List items={text.bring} />
          {related.length > 0 && (
            <>
              <h3 className={`${styles.sub} ${styles.related}`}>{pick(t.relatedNotes, lang)}</h3>
              <div className={cards.grid}>
                {related.map((n) => (
                  <NoteCard key={n.id} note={n} lang={lang} />
                ))}
              </div>
            </>
          )}
          <div className={`actions ${styles.more}`}>
            <a className="btn btn-main" href={pathOf("help", lang)}>
              {pick(t.talkAboutThis, lang)} <ArrowRight aria-hidden="true" />
            </a>
            {c.estimator && (
              <a className="btn" href={pathOf("estimator", lang)}>
                {pick(t.estOpen, lang)}
              </a>
            )}
          </div>
        </>
      ),
    };
  }

  if (kind === "notes") {
    return {
      title: pick(t.notesTitle, lang),
      description: pick(t.notesDescription, lang),
      crumbs: [home, { label: pick(t.navNotes, lang) }],
      body: (
        <>
          <Title page={asPage}>{pick(t.notesTitle, lang)}</Title>
          <p className={styles.intro}>{pick(t.notesLead, lang)}</p>
          <div className={cards.grid}>
            {notes.map((n) => (
              <NoteCard key={n.id} note={n} lang={lang} />
            ))}
          </div>
        </>
      ),
    };
  }

  if (kind === "note") {
    const i = notes.findIndex((n) => n.id === id);
    if (i < 0) return null;
    const n = notes[i];
    const text = pick(n.text, lang);
    const challenge = n.challenge ? challengeById(n.challenge) : undefined;
    const prev = notes[i - 1];
    const next = notes[i + 1];
    return {
      title: text.title,
      description: text.summary,
      crumbs: [home, { label: pick(t.navNotes, lang), href: pathOf("notes", lang) }, { label: text.title }],
      previous: prev && { label: pick(prev.text, lang).title, href: pathOf(`note:${prev.id}`, lang) },
      next: next && { label: pick(next.text, lang).title, href: pathOf(`note:${next.id}`, lang) },
      body: (
        <>
          <p className={styles.eyebrow}>{n.tag}</p>
          <Title page={asPage}>{text.title}</Title>
          <p className={styles.intro}>{text.summary}</p>
          <div className={styles.prose}>
            {text.paragraphs.map((p, k) => (
              <p key={k}>{p}</p>
            ))}
          </div>
          <div className={`actions ${styles.more}`}>
            <a className="btn" href={pathOf("help", lang)}>
              {pick(t.askAboutThis, lang)}
            </a>
            {challenge && (
              <a className="btn" href={pathOf(`challenge:${challenge.id}`, lang)}>
                {pick(t.seeChallenge, lang)}: {pick(challenge.text, lang).title}
              </a>
            )}
          </div>
        </>
      ),
    };
  }

  if (kind === "estimator") {
    return {
      title: pick(t.estShort, lang),
      description: pick(t.estDescription, lang),
      crumbs: [home, { label: pick(t.estShort, lang) }],
      body: (
        <>
          <p className={styles.eyebrow}>{pick(t.estEyebrow, lang)}</p>
          <Title page={asPage}>{pick(t.estTitle, lang)}</Title>
          <p className={styles.intro}>{pick(t.estLead, lang)}</p>
          <Estimator lang={lang} compact />
        </>
      ),
    };
  }

  if (kind === "support") {
    return {
      title: pick(t.supportTitle, lang),
      description: pick(t.supportDescription, lang),
      crumbs: [home, { label: pick(t.navSupport, lang) }],
      body: (
        <>
          <p className={styles.eyebrow}>{pick(t.supportEyebrow, lang)}</p>
          <Title page={asPage}>{pick(t.supportTitle, lang)}</Title>
          <p className={styles.intro}>{pick(t.supportLead, lang)}</p>
          <List items={pick(t.supportItems, lang)} checks />
          <h3 className={styles.sub}>{pick(t.supportHow, lang)}</h3>
          <ol className={styles.steps}>
            {pick(t.supportSteps, lang).map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <h3 className={`${styles.sub} ${styles.related}`}>{pick(t.supportFor, lang)}</h3>
          <ul className={cards.profiles}>
            {profiles.map((p) => (
              <ProfileCard key={p.id} profile={p} lang={lang} />
            ))}
          </ul>
          <div className={`actions ${styles.more}`}>
            <a className="btn btn-main" href={pathOf("help", lang)}>
              {pick(t.talkAboutThis, lang)} <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </>
      ),
    };
  }

  if (kind === "about") {
    return {
      title: pick(t.navAbout, lang),
      description: pick(t.aboutDescription, lang),
      crumbs: [home, { label: pick(t.navAbout, lang) }],
      body: (
        <>
          <p className={styles.eyebrow}>{pick(t.navAbout, lang)}</p>
          <Title page={asPage}>{pick(t.aboutTitle, lang)}</Title>
          <p className={styles.intro}>{pick(t.aboutP1, lang)}</p>
          <p>{pick(t.aboutP2, lang)}</p>
          <p>
            {pick(t.aboutLegal, lang)} <a href={site.advUrl}>rodneyrinaldi.adv.br</a>.
          </p>
          <h3 className={styles.sub}>{pick(t.aboutHow, lang)}</h3>
          <List items={pick(t.aboutHowList, lang)} checks />
          <ul className={styles.facts}>
            {pick(t.aboutFacts, lang).map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="draft">{pick(t.aboutDraft, lang)}</p>
          <div className={styles.signature}>
            <Lockup role={pick(t.role, lang)} />
          </div>
          <div className={`actions ${styles.more}`}>
            <a className="btn btn-main" href={pathOf("help", lang)}>
              {pick(t.navHelp, lang)}
            </a>
          </div>
        </>
      ),
    };
  }

  if (kind === "help") {
    return {
      title: pick(t.navHelp, lang),
      description: pick(t.helpDescription, lang),
      crumbs: [home, { label: pick(t.navHelp, lang) }],
      body: (
        <>
          <Title page={asPage}>{pick(t.navHelp, lang)}</Title>
          <p className={styles.intro}>{pick(t.helpLead, lang)}</p>
          <Channels lang={lang} stacked />
          <div className={styles.or}>{pick(t.orMessage, lang)}</div>
          <ContactForm lang={lang} />
        </>
      ),
    };
  }

  if (kind === "privacy") {
    const blocks = pick(t.privacyBlocks, lang);
    return {
      title: pick(t.privacy, lang),
      description: pick(t.privacyDescription, lang),
      crumbs: [home, { label: pick(t.privacy, lang) }],
      body: (
        <>
          <Title page={asPage}>{pick(t.privacy, lang)}</Title>
          <div className={styles.prose}>
            {blocks.map(([heading, text], i) => (
              <section key={heading}>
                <h3 className={styles.sub}>{heading}</h3>
                <p>
                  {text}
                  {i === 0 && (
                    <>
                      {" "}
                      <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
                    </>
                  )}
                </p>
              </section>
            ))}
          </div>
          <p className={`note ${styles.noteSpace}`}>{pick(t.privacyUpdated, lang)}</p>
        </>
      ),
    };
  }

  return null;
}
