/**
 * Every public address of the site, in the three languages (docs/requisitos.md, "Páginas e painéis").
 * Single source: links, panels, the catch-all page, sitemap, hreflang and the language menu all use it.
 *
 * A "view" is a page independent of language ("about", "challenge:processo-manual"); pathOf() gives its
 * address in one language and resolvePath() goes back from an address to the view.
 */
import { challenges, notes } from "./content";
import { products } from "./products";
import { DEFAULT_LOCALE, LOCALES, isLocale, pick, prefix, type Locale, type Tr } from "./i18n";

const SECTIONS = {
  challenges: ["desafios", "challenges", "desafios"],
  notes: ["notas", "notes", "notas"],
  products: ["produtos", "products", "productos"],
  estimator: ["estimador-de-automacao", "automation-estimator", "estimador-de-automatizacion"],
  support: ["acompanhamento", "ongoing-support", "acompanamiento"],
  about: ["quem-sou", "about", "quien-soy"],
  help: ["como-posso-ajudar", "how-can-i-help", "como-puedo-ayudar"],
  privacy: ["privacidade", "privacy", "privacidad"],
  sent: ["mensagem-enviada", "message-sent", "mensaje-enviado"],
  failed: ["mensagem-nao-enviada", "message-not-sent", "mensaje-no-enviado"],
} as const satisfies Record<string, Tr>;

type Section = keyof typeof SECTIONS;
export type View = "home" | Section | `challenge:${string}` | `note:${string}` | `product:${string}`;

/**
 * Views that open as panels over the page (D-005). "sent" and "failed" are plain pages (no JavaScript); a
 * product landing page is a full page of its own (D-042).
 */
export const PANEL_SECTIONS: Section[] = ["challenges", "products", "notes", "estimator", "support", "about", "help", "privacy"];

/** Every view, in sitemap order. */
export function allViews(): View[] {
  return [
    "home",
    "challenges",
    ...challenges.map((c) => `challenge:${c.id}` as View),
    "estimator",
    "support",
    ...(products.length > 0 ? (["products"] as View[]) : []),
    ...products.map((p) => `product:${p.id}` as View),
    "notes",
    ...notes.map((n) => `note:${n.id}` as View),
    "about",
    "help",
    "privacy",
    "sent",
    "failed",
  ];
}

/** Path segments of a view after the language prefix ([] for home). */
export function segmentsOf(view: View, lang: Locale): string[] {
  if (view === "home") return [];
  const [kind, id] = view.split(":");
  if (kind === "challenge") {
    const c = challenges.find((x) => x.id === id);
    return c ? [pick(SECTIONS.challenges, lang), pick(c.slug, lang)] : [];
  }
  if (kind === "note") {
    const n = notes.find((x) => x.id === id);
    return n ? [pick(SECTIONS.notes, lang), pick(n.slug, lang)] : [];
  }
  if (kind === "product") {
    const p = products.find((x) => x.id === id);
    return p ? [pick(SECTIONS.products, lang), pick(p.slug, lang)] : [];
  }
  return [pick(SECTIONS[kind as Section], lang)];
}

/** Address of a view in a language: "/quem-sou", "/en/about", "/es". */
export function pathOf(view: View, lang: Locale): string {
  const path = [prefix(lang), ...segmentsOf(view, lang)].join("/");
  return path === "" ? "/" : path.startsWith("/") ? path : `/${path}`;
}

/** View for the segments after the language prefix, or null if the address does not exist. */
export function viewOf(lang: Locale, segments: string[]): View | null {
  if (segments.length === 0) return "home";
  const [first, second, ...rest] = segments;
  if (rest.length > 0) return null;
  const section = (Object.keys(SECTIONS) as Section[]).find((k) => pick(SECTIONS[k], lang) === first);
  if (!section) return null;
  if (second === undefined) return section;
  if (section === "challenges") {
    const c = challenges.find((x) => pick(x.slug, lang) === second);
    return c ? `challenge:${c.id}` : null;
  }
  if (section === "notes") {
    const n = notes.find((x) => pick(x.slug, lang) === second);
    return n ? `note:${n.id}` : null;
  }
  if (section === "products") {
    const p = products.find((x) => pick(x.slug, lang) === second);
    return p ? `product:${p.id}` : null;
  }
  return null;
}

/**
 * The visitor's address from a Next.js pathname. Portuguese pages are served from /pt/... by a rewrite
 * (proxy.ts), and on prerendered pages usePathname() returns that internal "/pt/quem-sou".
 */
export function sitePath(pathname: string): string {
  return pathname.replace(/^\/pt(?=\/|$)/, "") || "/";
}

/** Language and view of a browser address ("/en/about" → en, about). */
export function resolvePath(pathname: string): { lang: Locale; view: View } | null {
  const parts = pathname.split("/").filter(Boolean).map(decodeURIComponent);
  let lang: Locale = DEFAULT_LOCALE;
  if (parts[0] && isLocale(parts[0]) && parts[0] !== DEFAULT_LOCALE) lang = parts.shift() as Locale;
  const view = viewOf(lang, parts);
  return view ? { lang, view } : null;
}

/**
 * The right address for a page named in any language (D-056): "/en/desafios", "/challenges" or
 * "/en/challenges/comecar-com-ia" all name a page that exists, only in the wrong words. The prefix decides
 * the language; without a prefix, the words do (Portuguese first). Returns null when the address is already
 * right or names nothing.
 */
export function correctPath(pathname: string): string | null {
  let parts: string[];
  try {
    if (resolvePath(pathname)) return null;
    parts = pathname.split("/").filter(Boolean).map(decodeURIComponent);
  } catch {
    return null; // a malformed address stays a plain 404
  }
  let lang: Locale | null = null;
  if (parts[0] && isLocale(parts[0]) && parts[0] !== DEFAULT_LOCALE) lang = parts.shift() as Locale;
  for (const words of LOCALES) {
    const view = viewOfAnyLanguage(parts, words);
    if (view) return pathOf(view, lang ?? words);
  }
  return null;
}

/** Like viewOf, with the section in `words` and the page's slug in any language. */
function viewOfAnyLanguage(segments: string[], words: Locale): View | null {
  const [first, second, ...rest] = segments;
  if (!first || rest.length > 0) return null;
  const section = viewOf(words, [first]);
  if (!section || second === undefined) return section;
  for (const lang of LOCALES) {
    const view = viewOf(lang, [pick(SECTIONS[section as Section], lang), second]);
    if (view) return view;
  }
  return null;
}

export function isPanelView(view: View): boolean {
  const kind = view.split(":")[0];
  return kind === "challenge" || kind === "note" || (PANEL_SECTIONS as string[]).includes(kind);
}

export function isPanelPath(pathname: string): boolean {
  const found = resolvePath(pathname);
  return !!found && isPanelView(found.view);
}

/** The same view in every language (hreflang and the language menu). */
export function alternatesOf(view: View): Record<Locale, string> {
  return Object.fromEntries(LOCALES.map((l) => [l, pathOf(view, l)])) as Record<Locale, string>;
}

/** Share image (Open Graph) of a view: "/og/pt/home.png", "/og/en/challenge-processo-manual.png". */
export function ogImageOf(view: View, lang: Locale): string {
  return `/og/${lang}/${view.replace(":", "-")}.png`;
}

/** Views that have a share image (the after-sending pages are not indexed). */
export function ogViews(): View[] {
  return allViews().filter((v) => v !== "sent" && v !== "failed");
}

/** View of a share image file name ("challenge-processo-manual.png"), or null. */
export function viewOfOgName(name: string): View | null {
  const base = name.replace(/\.png$/, "");
  return ogViews().find((v) => v.replace(":", "-") === base) ?? null;
}

/** Usage numbers for the author (D-020): Portuguese only, not linked, not in the sitemap, not indexed. */
export const STATUS_PATH = "/status";

/**
 * Parts of the home page counted when they come into view (D-020), in reading order. The id is the
 * section's id and `data-count-section`; it is recorded after the home address of the language ("/en#desafios").
 */
export const HOME_SECTIONS = [
  { id: "topo", label: "Abertura" },
  { id: "desafios", label: "Qual é o seu desafio?" },
  { id: "como", label: "Como eu trabalho" },
  { id: "ponta", label: "Um responsável de ponta a ponta" },
  { id: "mensal", label: "Acompanhamento técnico mensal" },
  { id: "produtos", label: "Produtos" },
  { id: "casos", label: "Projetos que construí" },
  { id: "notas", label: "Notas técnicas" },
  { id: "estimador", label: "Estimador de automação" },
  { id: "quem", label: "Sou Rodney Rinaldi" },
  { id: "ajuda", label: "Como posso ajudar?" },
] as const;

export type HomeSection = (typeof HOME_SECTIONS)[number]["id"];

/** Address of a part of the home page: "/#como", "/en#como". */
export function sectionOf(id: HomeSection, lang: Locale): string {
  const home = pathOf("home", lang);
  return `${home}#${id}`;
}

/** Whether a visit is to a real address of the site (pages) or a real part of a home page (sections). */
export function isCountable(path: string, kind: "pagina" | "secao"): boolean {
  if (kind === "secao") {
    const [page, id] = path.split("#");
    return LOCALES.some((l) => pathOf("home", l) === page) && HOME_SECTIONS.some((s) => s.id === id);
  }
  return LOCALES.some((l) => allViews().some((v) => pathOf(v, l) === path));
}
