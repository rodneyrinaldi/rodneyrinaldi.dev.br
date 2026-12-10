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
import { notFound } from "next/navigation";
import { CardMotion } from "@/components/layout/CardMotion";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { StructuredData } from "@/components/layout/StructuredData";
import { THEME_SCRIPT } from "@/components/layout/theme";
import { VisitCounter } from "@/components/layout/VisitCounter";
import { PanelProvider } from "@/components/panel/PanelProvider";
import { HTML_LANG, LOCALES, isLocale, pick } from "@/lib/i18n";
import { site } from "@/lib/site";
import { t } from "@/lib/texts";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    metadataBase: new URL(site.url),
    title: { default: pick(t.homeTitle, lang), template: `%s · ${site.author.name}` },
    description: pick(t.homeDescription, lang),
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf7f1" },
    { media: "(prefers-color-scheme: dark)", color: "#071216" },
  ],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={HTML_LANG[lang]} suppressHydrationWarning>
      <head>
        {/* Saved theme choice before the first paint (D-022); without it the CSS follows the system. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">
          {pick(t.skip, lang)}
        </a>
        <PanelProvider>
          <SiteHeader lang={lang} />
          <main id="conteudo">{children}</main>
          <SiteFooter lang={lang} />
        </PanelProvider>
        <StructuredData lang={lang} />
        <VisitCounter />
        <CardMotion />
      </body>
    </html>
  );
}
