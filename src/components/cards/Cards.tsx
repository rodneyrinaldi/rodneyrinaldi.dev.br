/**
 * Cards of the home page and the panels: challenges and notes (both open panels), monthly support profiles
 * (only inform) and projects (link outside).
 */
import { ArrowRight, BookOpen, ExternalLink, Sparkles } from "lucide-react";
import { TAG_LABEL, type Challenge, type Note, type Profile, type Project } from "@/lib/content";
import { pick, type Locale } from "@/lib/i18n";
import { pathOf } from "@/lib/routes";
import { t } from "@/lib/texts";
import { Motif } from "../Motif";
import styles from "./Cards.module.css";

export function ChallengeCard({ challenge, lang }: { challenge: Challenge; lang: Locale }) {
  const text = pick(challenge.text, lang);
  const ai = challenge.tag === "ai";
  return (
    <a className={styles.card} href={pathOf(`challenge:${challenge.id}`, lang)} data-card>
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

export function NoteCard({ note, lang }: { note: Note; lang: Locale }) {
  const text = pick(note.text, lang);
  return (
    <a className={styles.card} href={pathOf(`note:${note.id}`, lang)} data-card>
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
    <a className={styles.card} href={project.url} target="_blank" rel="noopener" data-card data-no-panel>
      <Motif seed={project.host} className={styles.motif} />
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
    <li className={styles.profile} data-card>
      <Motif seed={`perfil-${profile.id}`} className={`${styles.motif} ${styles.motifSmall}`} />
      <b>{text.title}</b>
      <span>{text.text}</span>
    </li>
  );
}
