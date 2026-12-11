import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Document, rootMetadata, rootViewport } from "@/components/layout/Document";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { StructuredData } from "@/components/layout/StructuredData";
import { PanelProvider } from "@/components/panel/PanelProvider";
import { LOCALES, isLocale } from "@/lib/i18n";

/** Root layout of the site (D-043): header, panels and footer. Product landing pages use app/(landing). */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? rootMetadata(lang) : {};
}

export const viewport: Viewport = rootViewport;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <Document lang={lang}>
      <PanelProvider>
        <SiteHeader lang={lang} />
        <main id="conteudo">{children}</main>
        <SiteFooter lang={lang} />
      </PanelProvider>
      <StructuredData lang={lang} />
    </Document>
  );
}
