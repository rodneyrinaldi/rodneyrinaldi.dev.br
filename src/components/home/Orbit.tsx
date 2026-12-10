import styles from "./Home.module.css";

/**
 * "Um responsável de ponta a ponta" (approved prototype): "you" in the center, the technical areas on two
 * rings, and outside resources as unnamed dots on a dashed ring. Small dots orbit the rings; with reduced
 * motion they are hidden (CSS).
 */
const NODES = [
  { r: 110, a: -90, label: { dx: 0, dy: -19, anchor: "middle" } },
  { r: 110, a: 30, label: { dx: 16, dy: 5, anchor: "start" } },
  { r: 110, a: 150, label: { dx: -16, dy: 5, anchor: "end" } },
  { r: 190, a: -30, label: { dx: 0, dy: -19, anchor: "middle" } },
  { r: 190, a: 90, label: { dx: 0, dy: 31, anchor: "middle" } },
  { r: 190, a: 210, label: { dx: 0, dy: -19, anchor: "middle" } },
] as const;

const EXTERNAL = [15, 120, 250];
const SATELLITES = [
  { r: 110, dur: 14, begin: 0 },
  { r: 190, dur: 22, begin: -5 },
  { r: 190, dur: 30, begin: -10 },
];

const at = (r: number, deg: number) =>
  [250 + r * Math.cos((deg * Math.PI) / 180), 250 + r * Math.sin((deg * Math.PI) / 180)].map((v) => Math.round(v * 10) / 10);

export function Orbit({ you, labels }: { you: string; labels: readonly string[] }) {
  return (
    <div className={styles.orbit} aria-hidden="true">
      <svg viewBox="0 0 500 500">
        <circle className={`${styles.ring} ${styles.ringExt}`} cx="250" cy="250" r="235" />
        <circle className={styles.ring} cx="250" cy="250" r="190" />
        <circle className={styles.ring} cx="250" cy="250" r="110" />
        {NODES.map((n, i) => {
          const [x, y] = at(n.r, n.a);
          return <line key={`s${i}`} className={styles.spoke} x1="250" y1="250" x2={x} y2={y} />;
        })}
        {EXTERNAL.map((a) => {
          const [x, y] = at(235, a);
          return <circle key={a} className={`${styles.orbitNode} ${styles.orbitExt}`} cx={x} cy={y} r="7" />;
        })}
        <circle className={styles.core} cx="250" cy="250" r="58" />
        <text className={styles.coreText} x="250" y="257" textAnchor="middle">
          {you}
        </text>
        {NODES.map((n, i) => {
          const [x, y] = at(n.r, n.a);
          return (
            <g key={i}>
              <circle className={styles.orbitNode} cx={x} cy={y} r="9" />
              <text className={styles.orbitLabel} x={x + n.label.dx} y={y + n.label.dy} textAnchor={n.label.anchor}>
                {labels[i]}
              </text>
            </g>
          );
        })}
        <g className={styles.satellites}>
          {SATELLITES.map((s, i) => (
            <circle key={i} className={styles.satellite} r="4">
              <animateMotion
                dur={`${s.dur}s`}
                begin={`${s.begin}s`}
                repeatCount="indefinite"
                path={`M${250 - s.r} 250a${s.r} ${s.r} 0 1 1 ${2 * s.r} 0a${s.r} ${s.r} 0 1 1 -${2 * s.r} 0`}
              />
            </circle>
          ))}
        </g>
      </svg>
    </div>
  );
}
