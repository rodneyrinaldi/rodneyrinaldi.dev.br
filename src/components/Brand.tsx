/**
 * The author's brand on .dev.br (D-030): the "rr" seal in blue graphite with an orange terminal cursor, drawn in CSS and the
 * site font (no image to load). Lockup: seal, name and role.
 */
import styles from "./Brand.module.css";

export function Mark({ small = false, className }: { small?: boolean; className?: string }) {
  return (
    <span className={`${styles.mark} ${small ? styles.small : ""} ${className ?? ""}`} aria-hidden="true">
      rr
      <i />
    </span>
  );
}

export function Lockup({ role, className }: { role: string; className?: string }) {
  return (
    <span className={`${styles.lockup} ${className ?? ""}`}>
      <Mark />
      <span className={styles.words}>
        <b>Rodney Rinaldi</b>
        <small>{role}</small>
      </span>
    </span>
  );
}
