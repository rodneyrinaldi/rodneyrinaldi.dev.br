import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  "/",
  "/en",
  "/es",
  "/desafios",
  "/desafios/processo-manual",
  "/en/notes/mcp-on-one-page",
  "/estimador-de-automacao",
  "/quem-sou",
  "/como-posso-ajudar",
  "/privacidade",
  "/produtos",
  "/produtos/aty-mcp",
  "/es/productos/aty-mcp",
];

for (const path of PAGES) {
  test(`no accessibility violations: ${path}`, async ({ page }) => {
    // The card shapes follow the scroll on touch screens (D-037); axe scrolls the whole page, which makes it
    // very slow. The shapes are decorative, so the check runs with reduced motion.
    await page.emulateMedia({ reducedMotion: "reduce" });
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(result.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
}

test("both themes pass the contrast check", async ({ page }) => {
  for (const scheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
    await page.goto("/");
    const result = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
    expect(result.violations.map((v) => `${scheme} ${v.id}`)).toEqual([]);
  }
});

test("a challenge opens as a panel with its own address, and Esc goes back", async ({ page }) => {
  await page.goto("/");
  const card = page.locator("#desafios a[href='/desafios/processo-manual']");
  await card.scrollIntoViewIfNeeded();
  await card.click();
  await expect(page).toHaveURL(/\/desafios\/processo-manual$/);
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("heading", { level: 2 })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(/\/$/);
  await expect(dialog).toBeHidden();
});

test("a panel address opened directly is a full page with one h1", async ({ page }) => {
  await page.goto("/en/automation-estimator");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page).toHaveTitle(/Automation estimator/);
});

test("the estimator answers in the browser", async ({ page }) => {
  await page.goto("/estimador-de-automacao");
  const people = page.getByLabel("Pessoas que fazem a tarefa");
  await people.fill("6");
  await expect(page.getByText("78", { exact: true })).toBeVisible();
});

test("the language switch keeps the page", async ({ page, isMobile }) => {
  test.skip(isMobile, "on phones the switch sits in the More menu");
  await page.goto("/quem-sou");
  await page.getByRole("link", { name: "EN" }).first().click();
  await expect(page).toHaveURL(/\/en\/about$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("the contact form refuses an empty message in the page language", async ({ page }) => {
  await page.goto("/es/como-puedo-ayudar");
  await page.getByRole("button", { name: /Enviar/ }).click();
  await expect(page.locator("#erro-nome")).toBeVisible();
});

test("unknown addresses get the 404 in their language", async ({ page }) => {
  const response = await page.goto("/en/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 }).filter({ visible: true })).toHaveText("This page does not exist");
});

test("no third-party request and security headers present", async ({ page }) => {
  const outside: string[] = [];
  page.on("request", (r) => {
    const url = new URL(r.url());
    if (!["localhost", "127.0.0.1"].includes(url.hostname) && !url.protocol.startsWith("data")) outside.push(r.url());
  });
  const response = await page.goto("/");
  await page.waitForLoadState("networkidle");
  expect(outside).toEqual([]);
  const csp = response?.headers()["content-security-policy"] ?? "";
  expect(csp).toContain("default-src 'self'");
  expect(response?.headers()["x-powered-by"]).toBeUndefined();
});

test("project thumbnails are served from the site itself (D-038)", async ({ page }) => {
  await page.goto("/");
  const shots = page.locator("img[src^='/projetos/']");
  await expect(shots.first()).toBeAttached();
  for (const src of await shots.evaluateAll((imgs) => imgs.map((img) => img.getAttribute("src") ?? ""))) {
    expect((await page.request.get(src)).status(), src).toBe(200);
  }
});

test("a product landing page stands alone and opens in a new tab (D-043)", async ({ page }) => {
  await page.goto("/");
  const card = page.locator("#produtos a[href='/produtos/aty-mcp']");
  await expect(card).toHaveAttribute("target", "_blank");
  for (const path of ["/produtos/aty-mcp", "/en/products/aty-mcp", "/es/productos/aty-mcp"]) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await expect(page.locator("a[data-home]")).toHaveCount(0);
    await expect(page.locator("h1")).toHaveText("ATY-MCP");
    await expect(page.locator("#contato form")).toBeVisible();
  }
});

test("the ATY-MCP project card opens its landing page (D-050)", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#casos a[href='/produtos/aty-mcp']")).toHaveAttribute("target", "_blank");
});
