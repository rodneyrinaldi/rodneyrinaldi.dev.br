import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Home } from "@/components/home/Home";
import { isLocale, pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { t } from "@/lib/texts";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const meta = pageMetadata("home", lang, pick(t.homeTitle, lang), pick(t.homeDescription, lang));
  return { ...meta, title: { absolute: pick(t.homeTitle, lang) } };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <Home lang={lang} />;
}
