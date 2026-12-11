import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, isLocale, pick, type Locale } from "@/lib/i18n";
import { products } from "@/lib/products";
import { segmentsOf } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { ProductPage } from "./ProductPage";

type Props = { params: Promise<{ lang: string; product: string }> };

/**
 * The route of the landing pages (D-043). The address of the products area changes with the language
 * (/produtos, /en/products, /es/productos), so app/(landing) has one folder per language and each one
 * builds only the languages whose address matches its folder name.
 */
export function landingRoute(folder: string) {
  const langs = LOCALES.filter((l) => segmentsOf("products", l)[0] === folder);
  const find = async (params: Props["params"]) => {
    const { lang, product } = await params;
    if (!isLocale(lang) || !langs.includes(lang)) return null;
    const p = products.find((x) => pick(x.slug, lang) === decodeURIComponent(product));
    return p ? { lang: lang as Locale, product: p } : null;
  };
  return {
    generateStaticParams: () => langs.flatMap((lang) => products.map((p) => ({ lang, product: pick(p.slug, lang) }))),
    async generateMetadata({ params }: Props): Promise<Metadata> {
      const found = await find(params);
      if (!found) return {};
      const x = pick(found.product.text, found.lang);
      const meta = pageMetadata(`product:${found.product.id}`, found.lang, `${found.product.name}: ${x.tagline}`, x.lead);
      return { ...meta, title: { absolute: `${found.product.name}: ${x.tagline}` } };
    },
    async Page({ params }: Props) {
      const found = await find(params);
      if (!found) notFound();
      return <ProductPage product={found.product} lang={found.lang} />;
    },
  };
}
