/**
 * Home page (D-006), in the order of the approved prototype: opening, challenges, method, end to end,
 * monthly support, products (D-042), projects, notes, estimator, about, help. Each part counts once when reached (D-020).
 */
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { challenges, notes, profiles, projects } from "@/lib/content";
import { products } from "@/lib/products";
import { pick, type Locale } from "@/lib/i18n";
import { pathOf, type HomeSection } from "@/lib/routes";
import { site } from "@/lib/site";
import { t } from "@/lib/texts";
import { ChallengeCard, NoteCard, ProductCard, ProfileCard, ProjectCard } from "../cards/Cards";
import cards from "../cards/Cards.module.css";
import { ContactForm } from "../panel/ContactForm";
import { Channels } from "../shared/Channels";
import { Estimator } from "./Estimator";
import { HeroScene } from "./HeroScene";
import { MethodRail } from "./MethodRail";
import { Orbit } from "./Orbit";
import styles from "./Home.module.css";

function Band({ id, n, eyebrow, alt, strip, children }: { id: HomeSection; n: number; eyebrow: string; alt?: boolean; strip?: boolean; children: ReactNode }) {
  return (
    <section id={id} tabIndex={-1} data-count-section={id} className={`band ${alt ? "band-alt" : ""} ${strip ? `${styles.strip} scheme-dark` : ""}`}>
      <div className="container">
        <p className="eyebrow">
          {String(n).padStart(2, "0")} · {eyebrow}
        </p>
        {children}
      </div>
    </section>
  );
}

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

export function Home({ lang }: { lang: Locale }) {
  return (
    <>
      <section id="topo" className={styles.hero} data-count-section="topo">
        <HeroScene hostId="topo" />
        <div className={`container ${styles.heroIn}`}>
          <p className="eyebrow">{pick(t.heroEyebrow, lang)}</p>
          <h1 className={styles.heroTitle}>
            {pick(t.heroTitleA, lang)}
            <strong>{pick(t.heroTitleB, lang)}</strong>
          </h1>
          <p className={`lead ${styles.heroLead}`}>{pick(t.heroLead, lang)}</p>
          <div className="actions">
            <a className="btn btn-main" href="#desafios" data-no-panel>
              {pick(t.challengesTitle, lang)} <ArrowRight aria-hidden="true" />
            </a>
            <a className="btn" href={pathOf("help", lang)}>
              <MessageCircle aria-hidden="true" /> {pick(t.navHelpShort, lang)}
            </a>
          </div>
          <p className={`note ${styles.heroNote}`}>{pick(t.heroNote, lang)}</p>
        </div>
      </section>

      <Band id="desafios" n={1} eyebrow={pick(t.navChallenges, lang)}>
        <div className={styles.head}>
          <h2>{pick(t.challengesTitle, lang)}</h2>
          <p className="lead">{pick(t.challengesLead, lang)}</p>
        </div>
        <div className={cards.grid}>
          {challenges.map((c) => (
            <ChallengeCard key={c.id} challenge={c} lang={lang} />
          ))}
        </div>
      </Band>

      <Band id="como" n={2} eyebrow={pick(t.methodEyebrow, lang)} alt>
        <div className={styles.head}>
          <h2>{pick(t.methodTitle, lang)}</h2>
          <p className="lead">{pick(t.methodLead, lang)}</p>
        </div>
        <MethodRail>
          {pick(t.methodSteps, lang).map(([title, text], i) => (
            <li key={title} className={styles.step} data-step>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </MethodRail>
      </Band>

      <Band id="ponta" n={3} eyebrow={pick(t.endEyebrow, lang)}>
        <div className={styles.split}>
          <div>
            <h2>{pick(t.endTitle, lang)}</h2>
            <p className="lead">{pick(t.endLead, lang)}</p>
            <Checks items={pick(t.endList, lang)} />
          </div>
          <Orbit you={pick(t.orbitYou, lang)} labels={pick(t.orbitLabels, lang)} />
        </div>
      </Band>

      <Band id="mensal" n={4} eyebrow={pick(t.supportEyebrow, lang)} strip>
        <div className={`${styles.split} ${styles.top}`}>
          <div>
            <h2>{pick(t.supportTitle, lang)}</h2>
            <p className="lead">{pick(t.supportLead, lang)}</p>
            <div className="actions">
              <a className="btn btn-main" href={pathOf("support", lang)}>
                {pick(t.supportCta, lang)} <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <Checks items={pick(t.supportItems, lang)} />
        </div>
        <h3 className={styles.stripSub}>{pick(t.supportFor, lang)}</h3>
        <ul className={cards.profiles}>
          {profiles.map((p) => (
            <ProfileCard key={p.id} profile={p} lang={lang} />
          ))}
        </ul>
      </Band>

      {products.length > 0 && (
        <Band id="produtos" n={5} eyebrow={pick(t.navProducts, lang)}>
          <div className={styles.head}>
            <h2>{pick(t.productsTitle, lang)}</h2>
            <p className="lead">{pick(t.productsLead, lang)}</p>
          </div>
          <div className={cards.grid}>
            {products.map((p) => (
              <ProductCard key={p.id} product={p} lang={lang} />
            ))}
          </div>
        </Band>
      )}

      <Band id="casos" n={6} eyebrow={pick(t.navProjects, lang)} alt>
        <div className={styles.head}>
          <h2>{pick(t.projectsTitle, lang)}</h2>
          <p className="lead">{pick(t.projectsLead, lang)}</p>
        </div>
        <div className={cards.grid}>
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} lang={lang} />
          ))}
        </div>
      </Band>

      <Band id="notas" n={7} eyebrow={pick(t.navNotes, lang)}>
        <div className={styles.head}>
          <h2>{pick(t.notesTitle, lang)}</h2>
          <p className="lead">{pick(t.notesLead, lang)}</p>
        </div>
        <div className={cards.grid}>
          {notes.map((n) => (
            <NoteCard key={n.id} note={n} lang={lang} />
          ))}
        </div>
      </Band>

      <Band id="estimador" n={8} eyebrow={pick(t.estEyebrow, lang)} alt>
        <div className={styles.head}>
          <h2>{pick(t.estTitle, lang)}</h2>
          <p className="lead">{pick(t.estLead, lang)}</p>
        </div>
        <Estimator lang={lang} />
      </Band>

      <Band id="quem" n={9} eyebrow={pick(t.navAbout, lang)}>
        <div className={styles.split}>
          <div>
            <h2>{pick(t.aboutTitle, lang)}</h2>
            <p className="lead">{pick(t.aboutP1, lang)}</p>
            <ul className={styles.facts}>
              {pick(t.aboutFacts, lang).map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <div className="actions">
              <a className="btn" href={pathOf("about", lang)}>
                {pick(t.aboutButton, lang)} <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className={styles.portrait}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/marcas/perfil.webp" width={640} height={640} alt={site.author.name} loading="lazy" decoding="async" />
          </div>
        </div>
      </Band>

      <Band id="ajuda" n={10} eyebrow={pick(t.helpEyebrow, lang)} alt>
        <div className={`${styles.split} ${styles.top}`}>
          <div>
            <h2>{pick(t.navHelp, lang)}</h2>
            <p className="lead">{pick(t.helpLead, lang)}</p>
            <div className={styles.channels}>
              <Channels lang={lang} stacked />
            </div>
          </div>
          <div className={styles.formBox}>
            <h3 className={styles.formTitle}>{pick(t.leaveMessage, lang)}</h3>
            <ContactForm lang={lang} />
          </div>
        </div>
      </Band>
    </>
  );
}
