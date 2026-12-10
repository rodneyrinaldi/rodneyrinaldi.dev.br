"use client";
/**
 * Geometric motif in the top right corner of every card (D-018, D-034). Very light: it only hints.
 * The server draws it from the card's id (lib/motif.ts); in the browser every visit draws new shapes from a
 * random salt. At rest the shapes stay still; while the card is hovered each one travels its own path (shift,
 * turn, grow, shrink) at its own pace. On touch screens they travel while the card scrolls across (D-037).
 */
import { useSyncExternalStore } from "react";
import { motifShapes, type MotifShape } from "@/lib/motif";
import styles from "./Motif.module.css";

/** One salt per page load: stable while the visitor stays, new on the next visit. */
const SALT = Math.random().toString(36).slice(2, 10);
const noop = () => () => {};

/** `strength` multiplies the opacities, for the few places where the shapes are the picture (404). */
export function Motif({ seed, className, strength = 1 }: { seed: string; className?: string; strength?: number }) {
  const salt = useSyncExternalStore(
    noop,
    () => SALT,
    () => "",
  );
  return (
    <svg className={`${styles.motif} ${className ?? ""}`} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      {motifShapes(salt ? `${seed}:${salt}` : seed).map((s, i) => (
        <g key={i} className={styles.part}>
          {shape(s, strength)}
        </g>
      ))}
    </svg>
  );
}

/** Opacity scaled by --motif-boost (stronger in the dark theme), never above 1. */
const boosted = (o: number) => `min(1, calc(${o} * var(--motif-boost, 1)))`;

function shape(s: MotifShape, strength: number) {
  const o = s.opacity * strength;
  const color = `var(--motif-${s.color + 1})`;
  const common = { style: { fill: color, fillOpacity: boosted(o) }, transform: `rotate(${s.rotate} ${s.cx} ${s.cy})` };
  if (s.kind === "blob") return <path d={s.path} {...common} />;
  if (s.kind === "circle") return <circle cx={s.cx} cy={s.cy} r={s.r} {...common} />;
  if (s.kind === "square") return <rect x={s.cx - s.r} y={s.cy - s.r} width={s.r * 2} height={s.r * 2} rx={s.r * 0.45} {...common} />;
  if (s.kind === "triangle") return <path d={s.path} strokeLinejoin="round" {...common} />;
  return <circle cx={s.cx} cy={s.cy} r={s.r} style={{ fill: "none", stroke: color, strokeOpacity: boosted(o), strokeWidth: 3 }} />;
}
