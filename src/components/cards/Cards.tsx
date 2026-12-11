/**
 * Cards of the home page and the panels: challenges and notes (both open panels), monthly support profiles
 * (only inform) and projects (link outside).
 */
import Image from "next/image";
import { ArrowRight, BookOpen, ExternalLink, Sparkles } from "lucide-react";
import { TAG_LABEL, type Challenge, type Note, type Profile, type Project } from "@/lib/content";
import { pick, type Locale } from "@/lib/i18n";
import type { Product } from "@/lib/products";
import { pathOf } from "@/lib/routes";
import { t } from "@/lib/texts";
import { Motif } from "../Motif";
import styles from "./Cards.module.css";

export function ChallengeCard({ challenge, lang }: { challenge: Challenge; lang: Locale }) {
  const text = pick(challenge.text, lang);
  const ai = challenge.tag === "ai";
  return (
    <a className={styles.card} href={pathOf(`challenge:${challenge.id}`, lang)}>
      <Motif seed={challenge.id} className={styles.motif} />
      <span className={`${styles.tag} ${ai ? "" : styles.plain}`}>
        {ai && <Sparkles aria-hidden="true" />}
        {pick(TAG_LABEL[challenge.tag], lang)}
      </span>
      <b className={styles.title}>{text.title}</b>
      <span className={styles.text}>{text.summary}</span>
      <span className={styles.go}>
        {pick(t.open, lang)} <ArrowRight aria-hidden="true" />
      </span>
    </a>
  );
}

/** Product with its landing page here (D-042): a page of its own, opened in a new tab (D-043). */
export function ProductCard({ product, lang }: { product: Product; lang: Locale }) {
  const text = pick(product.text, lang);
  return (
    <a className={`${styles.card} ${styles.project}`} href={pathOf(`product:${product.id}`, lang)} target="_blank" rel="noopener" data-no-panel>
      <Image
        className={`${styles.shot} ${styles.logoShot}`}
        src={product.logo.src}
        alt=""
        width={product.logo.width}
        height={product.logo.height}
        sizes="(max-width: 640px) 100vw, 320px"
        unoptimized
      />
      <span className={styles.tag}>
        <Sparkles aria-hidden="true" />
        {pick(product.stage, lang)}
      </span>
      <b className={styles.title}>{product.name}</b>
      <span className={styles.chips}>
        {product.tags.map((tag) => (
          <span key={tag} className={`${styles.tag} ${styles.plain}`}>
            {tag}
          </span>
        ))}
      </span>
      <span className={styles.text}>{text.tagline}</span>
      <span className={styles.go}>
        {pick(t.productSee, lang)} <ArrowRight aria-hidden="true" />
      </span>
    </a>
  );
}

export function NoteCard({ note, lang }: { note: Note; lang: Locale }) {
  const text = pick(note.text, lang);
  return (
    <a className={styles.card} href={pathOf(`note:${note.id}`, lang)}>
      <Motif seed={note.id} className={styles.motif} />
      <span className={styles.tag}>
        <BookOpen aria-hidden="true" />
        {note.tag}
      </span>
      <b className={styles.title}>{text.title}</b>
      <span className={styles.text}>{text.summary}</span>
      <span className={styles.go}>
        {pick(t.read, lang)} <ArrowRight aria-hidden="true" />
      </span>
    </a>
  );
}

export function ProjectCard({ project, lang }: { project: Project; lang: Locale }) {
  return (
    <a
      className={`${styles.card} ${styles.project}`}
      href={project.product ? pathOf(`product:${project.product}`, lang) : project.url}
      target="_blank"
      rel="noopener"
      data-no-panel
    >
      {/* Thumbnail of the project's home page (D-038); decorative, the host name says where the link goes. */}
      <Image className={styles.shot} src={`/projetos/${project.id}.webp`} alt="" width={640} height={400} sizes="(max-width: 640px) 100vw, 320px" unoptimized />
      <b className={styles.host}>{project.host}</b>
      <span className={styles.chips}>
        {project.tags.map((tag) => (
          <span key={tag} className={`${styles.tag} ${styles.plain}`}>
            {tag}
          </span>
        ))}
      </span>
      <span className={styles.text}>{pick(project.text, lang)}</span>
      <span className={styles.go}>
        {pick(t.visit, lang)} <ExternalLink aria-hidden="true" />
      </span>
    </a>
  );
}

export function ProfileCard({ profile, lang }: { profile: Profile; lang: Locale }) {
  const text = pick(profile.text, lang);
  return (
    <li className={styles.profile}>
      <Motif seed={`perfil-${profile.id}`} className={`${styles.motif} ${styles.motifSmall}`} />
      <b>{text.title}</b>
      <span>{text.text}</span>
    </li>
  );
}
