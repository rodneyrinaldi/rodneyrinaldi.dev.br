/* eslint-disable @next/next/no-img-element -- next/og (Satori) draws plain <img>, next/image does not apply */
/**
 * Share image (Open Graph, 1200 x 630) of each kind of page (D-019). Same layout everywhere: the seal and
 * name on top, a label for the kind of page, the title and a short text, the address at the bottom. The
 * right side shows the page's own geometric motif, or the contact (help).
 *
 * Rendered by next/og (Satori), which has no CSS variables: the colors below are the dark theme of
 * src/styles/tokens.css and must follow it.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { TAG_LABEL, challengeById, challenges, noteById, notes } from "@/lib/content";
import { pick, type Locale } from "@/lib/i18n";
import { motifSvg } from "@/lib/motif";
import { productById, products } from "@/lib/products";
import type { View } from "@/lib/routes";
import { phoneDisplay, site } from "@/lib/site";
import { t } from "@/lib/texts";

export const OG_SIZE = { width: 1200, height: 630 };

const C = {
  bg: "#0d1117",
  surface: "#161c24",
  seal: "#26303b",
  text: "#eceef1",
  soft: "#a1aab4",
  warm: "#ff8f45",
  action: "#ff6a2f",
  signal: "#9db8cb",
  line: "rgba(236, 238, 241, 0.13)",
};

type Art = { kind: "motif"; seeds: string[] } | { kind: "contact" };
type Card = { label: string; title: string; text: string; art: Art };

/** What the image of a view says. Same texts as the page itself. */
export function cardOf(view: View, lang: Locale): Card | null {
  const [kind, id] = view.split(":");
  const L = (tr: readonly [string, string, string]) => pick(tr, lang);
  switch (kind) {
    case "home":
      return { label: L(t.heroEyebrow), title: L(t.heroTitleA) + L(t.heroTitleB), text: "", art: { kind: "motif", seeds: ["home-a", "home-b", "home-c"] } };
    case "challenges":
      return {
        label: L(t.navChallenges),
        title: L(t.challengesTitle),
        text: L(t.challengesDescription),
        art: { kind: "motif", seeds: challenges.slice(0, 3).map((c) => c.id) },
      };
    case "challenge": {
      const c = challengeById(id);
      if (!c) return null;
      const x = pick(c.text, lang);
      return { label: `${L(t.navChallenges)} · ${pick(TAG_LABEL[c.tag], lang)}`, title: x.title, text: x.summary, art: { kind: "motif", seeds: [c.id] } };
    }
    case "notes":
      return { label: L(t.navNotes), title: L(t.notesTitle), text: L(t.notesDescription), art: { kind: "motif", seeds: notes.slice(0, 3).map((n) => n.id) } };
    case "note": {
      const n = noteById(id);
      if (!n) return null;
      const x = pick(n.text, lang);
      return { label: `${L(t.navNotes)} · ${n.tag}`, title: x.title, text: x.summary, art: { kind: "motif", seeds: [n.id] } };
    }
    case "products":
      return {
        label: L(t.navProducts),
        title: L(t.productsTitle),
        text: L(t.productsLead),
        art: { kind: "motif", seeds: products.slice(0, 3).map((p) => p.id) },
      };
    case "product": {
      const p = productById(id);
      if (!p) return null;
      return { label: `${L(t.navProducts)} · ${L(p.stage)}`, title: p.name, text: pick(p.text, lang).tagline, art: { kind: "motif", seeds: [p.id] } };
    }
    case "estimator":
      return { label: L(t.estShort), title: L(t.estTitle), text: L(t.estDescription), art: { kind: "motif", seeds: ["estimador", "processo-manual"] } };
    case "support":
      return {
        label: L(t.navSupport),
        title: L(t.supportTitle),
        text: L(t.supportDescription),
        art: { kind: "motif", seeds: ["acompanhamento", "perfil-1", "perfil-2"] },
      };
    case "about":
      return { label: L(t.navAbout), title: site.author.name, text: L(t.aboutDescription), art: { kind: "motif", seeds: ["sobre"] } };
    case "help":
      return { label: L(t.navHelpShort), title: L(t.navHelp), text: L(t.helpDescription), art: { kind: "contact" } };
    case "privacy":
      return { label: site.name, title: L(t.privacy), text: L(t.privacyDescription), art: { kind: "motif", seeds: ["privacy"] } };
    default:
      return null;
  }
}

/** Cuts a text at a word, so it fits the lines it has. */
function fit(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.:;]$/, "")}…`;
}

const svgUri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

export async function ogAssets() {
  // Literal paths, so the build traces only these files.
  const cwd = process.cwd();
  const [manrope600, manrope700, nunito400, mono500] = await Promise.all([
    readFile(join(cwd, "node_modules/@fontsource/manrope/files/manrope-latin-600-normal.woff")),
    readFile(join(cwd, "node_modules/@fontsource/manrope/files/manrope-latin-700-normal.woff")),
    readFile(join(cwd, "node_modules/@fontsource/nunito-sans/files/nunito-sans-latin-400-normal.woff")),
    readFile(join(cwd, "node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff")),
  ]);
  return {
    fonts: [
      { name: "Manrope", data: manrope600, weight: 600 as const, style: "normal" as const },
      { name: "Manrope", data: manrope700, weight: 700 as const, style: "normal" as const },
      { name: "Nunito Sans", data: nunito400, weight: 400 as const, style: "normal" as const },
      { name: "JetBrains Mono", data: mono500, weight: 500 as const, style: "normal" as const },
    ],
  };
}

type Assets = Awaited<ReturnType<typeof ogAssets>>;

/** The "rr" seal with its cursor, drawn with boxes (same as components/Brand). */
function Seal() {
  return (
    <div
      style={{
        display: "flex",
        position: "relative",
        width: 64,
        height: 64,
        borderRadius: 999,
        background: C.seal,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 29, color: "#ffffff", letterSpacing: -0.5 }}>rr</span>
      <div style={{ position: "absolute", right: 11, bottom: 18, width: 3, height: 16, borderRadius: 2, background: C.warm }} />
    </div>
  );
}

export function CardImage({ card, lang }: { card: Card; lang: Locale; assets: Assets }) {
  const title = fit(card.title, 90);
  const titleSize = title.length > 64 ? 50 : title.length > 26 ? 58 : 68;
  const seed = card.art.kind === "motif" ? card.art.seeds[0] : card.title;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", background: C.bg, color: C.text, fontFamily: "Nunito Sans", position: "relative" }}>
      <img src={svgUri(motifSvg(`og-${seed}`, 2))} width={760} height={760} style={{ position: "absolute", left: 500, top: -150 }} alt="" />
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 10, background: C.action }} />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 0 56px 80px",
          width: card.art.kind === "contact" ? 680 : 760,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <Seal />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "Manrope", fontWeight: 600, fontSize: 30, lineHeight: 1.1 }}>{site.author.name}</span>
            <span style={{ fontSize: 18, color: C.soft }}>{pick(t.role, lang)}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontFamily: "JetBrains Mono", fontWeight: 500, fontSize: 20, color: C.signal, marginBottom: 18 }}>{card.label}</span>
          <span style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: titleSize, lineHeight: 1.1, letterSpacing: -1 }}>{title}</span>
          {card.text && <span style={{ fontSize: 26, lineHeight: 1.4, color: C.soft, marginTop: 22 }}>{fit(card.text, 105)}</span>}
        </div>

        <div style={{ display: "flex", fontFamily: "JetBrains Mono", fontSize: 18, color: C.soft }}>
          <span>{site.host}</span>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center", paddingRight: 64 }}>{art(card.art, lang)}</div>
    </div>
  );
}

function art(a: Art, lang: Locale) {
  if (a.kind === "contact") {
    const rows: [string, string][] = [
      ["WhatsApp", phoneDisplay(lang)],
      [pick(t.mailTitle, lang), site.contact.email],
      ["LinkedIn", site.social[0].url.replace("https://www.", "")],
    ];
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 22,
          padding: "34px 36px",
          borderRadius: 24,
          background: C.surface,
          border: `1px solid ${C.line}`,
          width: 420,
        }}
      >
        {rows.map(([k, v]) => (
          <div key={k} style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "JetBrains Mono", fontWeight: 500, fontSize: 16, color: C.warm }}>{k}</span>
            <span style={{ fontSize: 24, color: C.text, marginTop: 4 }}>{v}</span>
          </div>
        ))}
      </div>
    );
  }
  // One motif, or several overlapping for a list page; much stronger than on the cards, it is seen small.
  return (
    <div style={{ display: "flex", position: "relative", width: 380, height: 380 }}>
      {a.seeds.map((s, i) => (
        <img
          key={s}
          src={svgUri(motifSvg(s, 9))}
          width={380 - i * 50}
          height={380 - i * 50}
          style={{ position: "absolute", left: i * 40, top: i * 34 }}
          alt=""
        />
      ))}
    </div>
  );
}
