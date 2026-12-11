import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Document, rootMetadata, rootViewport } from "@/components/layout/Document";
import { LOCALES, isLocale } from "@/lib/i18n";

/**
 * Root layout of the product landing pages (D-043): a page of its own, without the site's header, menu,
 * panels or footer. Each landing page brings its own top bar and footer (components/product).
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? rootMetadata(lang) : {};
}

export const viewport: Viewport = rootViewport;

export default async function LandingLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <Document lang={lang}>{children}</Document>;
}
