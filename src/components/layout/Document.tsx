import "@fontsource/manrope/latin-300.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import "@fontsource/nunito-sans/latin-400.css";
import "@fontsource/nunito-sans/latin-600.css";
import "@fontsource/nunito-sans/latin-700.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-600.css";
import "@/styles/tokens.css";
import "@/styles/base.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { HTML_LANG, pick, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { t } from "@/lib/texts";
import { THEME_SCRIPT } from "./theme";
import { VisitCounter } from "./VisitCounter";

/**
 * The HTML document shared by the two root layouts (D-043): the site, with header, footer and panels, and
 * the product landing pages, which stand alone. Fonts, tokens, theme before the first paint and the
 * anonymous visit count are the same in both.
 */
export function rootMetadata(lang: Locale): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: { default: pick(t.homeTitle, lang), template: `%s · ${site.author.name}` },
    description: pick(t.homeDescription, lang),
  };
}

export const rootViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#edf1f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1117" },
  ],
};

export function Document({ lang, children }: { lang: Locale; children: ReactNode }) {
  return (
    <html lang={HTML_LANG[lang]} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- rendered by the app router root layouts */}
      <head>
        {/* Saved theme choice before the first paint (D-022); without it the CSS follows the system. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">
          {pick(t.skip, lang)}
        </a>
        {children}
        <VisitCounter />
      </body>
    </html>
  );
}
