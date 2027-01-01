import assert from "node:assert/strict";
import { test } from "node:test";
import { LOCALES } from "../src/lib/i18n";
import {
  allViews,
  alternatesOf,
  correctPath,
  isCountable,
  isPanelPath,
  ogImageOf,
  ogViews,
  pathOf,
  resolvePath,
  sectionOf,
  sitePath,
  viewOfOgName,
} from "../src/lib/routes";

test("every view round-trips in every language", () => {
  for (const lang of LOCALES) for (const view of allViews()) assert.deepEqual(resolvePath(pathOf(view, lang)), { lang, view }, `${lang} ${view}`);
});

test("addresses are unique", () => {
  const all = LOCALES.flatMap((l) => allViews().map((v) => pathOf(v, l)));
  assert.equal(new Set(all).size, all.length);
});

test("prefixes and alternates", () => {
  assert.equal(pathOf("home", "pt"), "/");
  assert.equal(pathOf("home", "en"), "/en");
  assert.deepEqual(alternatesOf("about"), { pt: "/quem-sou", en: "/en/about", es: "/es/quien-soy" });
  assert.equal(resolvePath("/en/quem-sou"), null);
  assert.equal(resolvePath("/desafios/x/y"), null);
  assert.equal(sectionOf("como", "pt"), "/#como");
  assert.equal(sectionOf("como", "en"), "/en#como");
});

test("panels", () => {
  assert.ok(isPanelPath(pathOf("challenge:processo-manual", "es")));
  assert.ok(isPanelPath("/en/automation-estimator"));
  assert.ok(!isPanelPath("/mensagem-enviada"));
  assert.ok(!isPanelPath("/"));
});

test("every indexed page has a share image whose name leads back to it", () => {
  for (const lang of LOCALES) {
    for (const view of ogViews()) {
      const name = ogImageOf(view, lang).split("/").pop()!;
      assert.equal(viewOfOgName(name), view);
    }
  }
  assert.ok(!ogViews().includes("sent"));
});

test("only real addresses and home parts are counted", () => {
  assert.ok(isCountable("/", "pagina"));
  assert.ok(isCountable("/en/about", "pagina"));
  assert.ok(isCountable(pathOf("note:mcp-em-uma-pagina", "es"), "pagina"));
  assert.ok(!isCountable("/status", "pagina"));
  assert.ok(!isCountable("/wp-admin", "pagina"));
  assert.ok(isCountable("/#desafios", "secao"));
  assert.ok(isCountable("/en#ajuda", "secao"));
  assert.ok(!isCountable("/quem-sou#ajuda", "secao"));
  assert.ok(!isCountable("/#nada", "secao"));
});

test("the internal /pt prefix is removed from pathnames", () => {
  assert.equal(sitePath("/pt"), "/");
  assert.equal(sitePath("/pt/quem-sou"), "/quem-sou");
  assert.equal(sitePath("/en/about"), "/en/about");
  assert.equal(sitePath("/ptx"), "/ptx");
});

test("a page named in another language goes to its right address (D-056)", () => {
  const strip = (p: string) => p.replace(/^\/(en|es)(?=\/|$)/, "") || "/";
  const prefix = { pt: "", en: "/en", es: "/es" } as const;
  for (const view of allViews()) {
    for (const words of LOCALES) {
      const rest = strip(pathOf(view, words));
      for (const lang of LOCALES) {
        const asked = rest === "/" ? prefix[lang] || "/" : prefix[lang] + rest;
        if (lang === "pt" && words !== "pt" && rest !== "/") continue; // no prefix: checked below
        const right = pathOf(view, lang);
        assert.equal(correctPath(asked) ?? asked, right, `${asked} (${view})`);
      }
      // No prefix: the words say the language.
      if (rest !== "/") assert.equal(resolvePath(correctPath(rest) ?? rest)?.view, view, rest);
    }
  }
  assert.equal(correctPath("/challenges"), "/en/challenges");
  assert.equal(correctPath("/en/desafios/comecar-com-ia"), "/en/challenges/getting-started-with-ai");
  assert.equal(correctPath("/en/challenges/comecar-com-ia"), "/en/challenges/getting-started-with-ai");
  assert.equal(correctPath("/quem-sou"), null, "already right");
  assert.equal(correctPath("/en/nada"), null, "names nothing: stays a 404");
  assert.equal(correctPath("/en/desafios/x/y"), null);
  assert.equal(correctPath("/%E0%A4%A"), null, "bad encoding");
});
