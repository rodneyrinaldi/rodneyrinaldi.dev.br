/**
 * Geometric motif in the top right corner of every card (D-018). Very light: it only hints. The composition
 * comes from the card's id (lib/motif.ts). While the card is hovered each shape moves on its own path; on
 * touch screens, with no hover, they move while the card crosses the screen (--cross, set by CardMotion).
 */
import type { CSSProperties } from "react";
import { motifShapes, type MotifShape } from "@/lib/motif";
import styles from "./Motif.module.css";

/** `strength` multiplies the opacities, for the few places where the shapes are the picture (404). */
export function Motif({ seed, className, strength = 1 }: { seed: string; className?: string; strength?: number }) {
  return (
    <svg className={`${styles.motif} ${className ?? ""}`} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      {motifShapes(seed).map((s, i) => (
        <g key={i} className={styles.part} style={{ "--dx": `${s.dx}px`, "--dy": `${s.dy}px`, "--dr": `${s.dx}deg` } as CSSProperties}>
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
