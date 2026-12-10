"use client";

import { useEffect, useRef } from "react";
import { r1, seeded } from "@/lib/motif";
import styles from "./Home.module.css";

/**
 * Opening scene (D-026): a mesh of nodes in three layers, with signals travelling along some connections,
 * over the warm horizon of the .adv.br family. Layers move with the pointer and the scroll; a soft light
 * follows the pointer. Positions come from a fixed seed, identical on server and browser. Colors come
 * from tokens, so the scene follows the theme. Without JavaScript or with reduced motion it stays still.
 */
type Point = readonly [number, number];

function points(rnd: () => number, n: number, x0: number, x1: number, y0: number, y1: number): Point[] {
  return Array.from({ length: n }, () => [r1(x0 + rnd() * (x1 - x0)), r1(y0 + rnd() * (y1 - y0))] as const);
}

/** Each point joined to its k nearest neighbours, without repeated edges. */
function nearest(p: Point[], k: number): [number, number][] {
  const edges = new Set<string>();
  p.forEach((a, i) => {
    p.map((b, j) => [j, (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2] as const)
      .filter(([j]) => j !== i)
      .sort((x, y) => x[1] - y[1])
      .slice(0, k)
      .forEach(([j]) => edges.add(i < j ? `${i}-${j}` : `${j}-${i}`));
  });
  return [...edges].map((e) => e.split("-").map(Number) as [number, number]);
}

const SCENE = (() => {
  const rnd = seeded("rodneyrinaldi.dev.br");
  const grid: Point[] = [];
  for (let x = 20; x < 1600; x += 40) for (let y = 20; y < 900; y += 40) grid.push([x, y]);
  const mid = points(rnd, 34, 640, 1580, 60, 860);
  const midEdges = nearest(mid, 2);
  const midR = mid.map(() => r1(1.6 + rnd() * 2));
  const front = points(rnd, 10, 860, 1540, 120, 780);
  const frontEdges = nearest(front, 2);
  const pulses = frontEdges.filter((_, i) => i % 2 === 0).map((e) => ({ e, dur: (2.4 + rnd() * 2.6).toFixed(1), begin: (rnd() * 3).toFixed(1) }));
  return { grid, mid, midEdges, midR, front, frontEdges, pulses };
})();

export function HeroScene({ hostId }: { hostId: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const light = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = document.getElementById(hostId);
    const scene = svg.current;
    if (!host || !scene) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      scene.querySelectorAll("animateMotion").forEach((a) => a.parentElement?.remove());
      return;
    }
    const layers = Array.from(scene.querySelectorAll<SVGGElement>("[data-depth]"));
    let px = 0;
    let py = 0;
    let sy = 0;
    let frame = 0;
    const paint = () => {
      frame = 0;
      for (const layer of layers) {
        const d = Number(layer.dataset.depth);
        layer.style.transform = `translate(${(-px * d).toFixed(1)}px, ${(-py * d * 0.6 + sy * d * 0.006).toFixed(1)}px)`;
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width - 0.5;
      py = (e.clientY - r.top) / r.height - 0.5;
      light.current?.style.setProperty("--mx", `${e.clientX - r.left}px`);
      light.current?.style.setProperty("--my", `${e.clientY - r.top}px`);
      schedule();
    };
    const onScroll = () => {
      if (window.scrollY > window.innerHeight) return;
      sy = window.scrollY;
      schedule();
    };
    if (window.matchMedia("(hover: hover)").matches) host.addEventListener("pointermove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      host.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [hostId]);

  const { grid, mid, midEdges, midR, front, frontEdges, pulses } = SCENE;
  return (
    <>
      <div className={styles.scene} aria-hidden="true">
        <svg ref={svg} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="hero-glow">
              <stop offset="0" className={styles.glowStop} />
              <stop offset="1" className={styles.glowEnd} />
            </radialGradient>
          </defs>
          <ellipse cx="1180" cy="960" rx="760" ry="420" fill="url(#hero-glow)" />
          <g data-depth="12" className={styles.layer}>
            {grid.map(([x, y], i) => (
              <circle key={i} className={styles.gridPoint} cx={x} cy={y} r="1.2" />
            ))}
          </g>
          <g data-depth="30" className={styles.layer}>
            {midEdges.map(([a, b], i) => (
              <line key={i} className={styles.edge} x1={mid[a][0]} y1={mid[a][1]} x2={mid[b][0]} y2={mid[b][1]} />
            ))}
            {mid.map(([x, y], i) => (
              <circle key={i} className={styles.node} cx={x} cy={y} r={midR[i]} />
            ))}
          </g>
          <g data-depth="56" className={styles.layer}>
            {frontEdges.map(([a, b], i) => (
              <line key={i} className={`${styles.edge} ${styles.edgeFront}`} x1={front[a][0]} y1={front[a][1]} x2={front[b][0]} y2={front[b][1]} />
            ))}
            {front.map(([x, y], i) => (
              <g key={i}>
                {i % 3 === 0 && <circle className={styles.halo} cx={x} cy={y} r="18" />}
                <circle className={styles.hub} cx={x} cy={y} r={i % 3 === 0 ? 7 : 5} />
              </g>
            ))}
            {pulses.map(({ e: [a, b], dur, begin }, i) => (
              <circle key={i} className={styles.pulse} r="3.2">
                <animateMotion
                  dur={`${dur}s`}
                  begin={`${begin}s`}
                  repeatCount="indefinite"
                  path={`M${front[a][0]} ${front[a][1]}L${front[b][0]} ${front[b][1]}`}
                />
              </circle>
            ))}
          </g>
        </svg>
      </div>
      <div className={styles.veil} aria-hidden="true" />
      <div ref={light} className={styles.pointerLight} aria-hidden="true" />
    </>
  );
}
