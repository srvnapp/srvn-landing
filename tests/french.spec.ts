import { expect, test } from "@playwright/test";
import { localeFromAcceptLanguage } from "../src/i18n/locales";
import { SHARE_KINDS } from "../src/lib/sharing";

const token = "test-share_token-123";

for (const [header, locale] of [
  [null, "en"], ["", "en"], ["*", "en"], ["es-MX,es;q=0.9", "en"],
  ["fr-CA,fr;q=0.9,en;q=0.8", "fr"], ["fr-FR", "fr"], ["FR", "fr"],
  ["en-CA,en;q=0.9,fr;q=0.8", "en"], ["en;q=0.5, fr;q=0.8", "fr"],
  ["es,fr;q=0.7,en;q=0.3", "fr"], ["fr;q=0,en;q=0.5", "en"],
] as const) {
  test(`Accept-Language ${JSON.stringify(header)} selects ${locale}`, () => {
    expect(localeFromAcceptLanguage(header)).toBe(locale);
  });
}

for (const [path, french, frenchTitle] of [
  ["/", "/fr", "SRVN — Vos restos, vos souvenirs, au même endroit."],
  ["/support", "/support/fr", "Soutien — SRVN"],
]) {
  test(`${path} and ${french} link to each other and declare both languages`, async ({ page, request }) => {
    await page.goto(path);
    await page.getByRole("link", { name: "Français", exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${french}$`));
    // Check the served page, as a crawler sees it, not the head left by client navigation.
    await page.goto(french);
    await expect(page).toHaveTitle(frenchTitle);
    await expect(page.locator('[lang="fr-CA"]').first()).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://srvnapp.com${french}`);
    await expect(page.locator('link[hreflang="fr"]')).toHaveAttribute("href", `https://srvnapp.com${french}`);
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "fr_CA");
    const image = new URL((await page.locator('meta[property="og:image"]').getAttribute("content"))!);
    expect(image.pathname).toBe("/fr/opengraph-image");
    expect((await request.get(image.pathname)).headers()["content-type"]).toContain("image/png");
    // Every internal link stays in French, apart from the language switch.
    const links = await page.locator('a[href^="/"]:not([hreflang])').evaluateAll((items) => items.map((item) => item.getAttribute("href")!));
    expect(links.length).toBeGreaterThan(0);
    expect(links.filter((href) => !/\/fr$/.test(href))).toEqual([]);
    await page.getByRole("link", { name: "English", exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
  });
}

test("the French support form keeps the English contract and asks the API for French", async ({ page }) => {
  let payload: unknown;
  let language: string | undefined;
  await page.route("http://127.0.0.1:3190/support", async (route) => {
    // A browser sends a CORS preflight for the custom header before the real request.
    const headers = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type, X-SRVN-Language" };
    if (route.request().method() === "OPTIONS") return route.fulfill({ status: 200, headers });
    payload = route.request().postDataJSON();
    language = route.request().headers()["x-srvn-language"];
    await route.fulfill({ status: 422, headers, json: { errors: { json: { email: ["Adresse courriel non valide."] } } } });
  });
  await page.goto("/support/fr");
  await page.getByLabel("Prénom", { exact: true }).fill("Jeanne");
  await page.getByLabel("Nom de famille", { exact: true }).fill("   ");
  await page.getByLabel("Adresse courriel").fill("jeanne@example.com");
  await page.getByLabel("Sujet", { exact: true }).selectOption("Signaler un problème technique");
  await page.getByLabel("Message", { exact: true }).fill("Bonjour");
  const alert = page.getByRole("form", { name: "Communiquer avec le soutien" }).getByRole("alert");
  await page.getByRole("button", { name: "Envoyer le message" }).click();
  await expect(alert).toHaveText("Veuillez vérifier les champs en surbrillance.");
  await expect(page.getByText("Entrez votre nom de famille.")).toBeVisible();

  await page.getByLabel("Nom de famille", { exact: true }).fill("Tremblay");
  await page.getByRole("button", { name: "Envoyer le message" }).click();
  await expect(alert).toHaveText("Veuillez vérifier vos renseignements et réessayer.");
  await expect(page.getByText("Adresse courriel non valide.")).toBeVisible();
  expect(language).toBe("fr");
  expect(payload).toEqual({ firstName: "Jeanne", lastName: "Tremblay", email: "jeanne@example.com", subject: "Bug report", message: "Bonjour" });
});

test("the English support form sends no language header", async ({ page }) => {
  let headers: Record<string, string> = {};
  await page.route("http://127.0.0.1:3190/support", async (route) => {
    headers = route.request().headers();
    await route.fulfill({ status: 202, json: {} });
  });
  await page.goto("/support");
  for (const [label, value] of [["First name", "Jane"], ["Last name", "Doe"], ["Email address", "jane@example.com"], ["Message", "Hi"]]) {
    await page.getByLabel(label, { exact: true }).fill(value);
  }
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("status")).toBeVisible();
  expect(headers).not.toHaveProperty("x-srvn-language");
});

test.describe("with a French browser", () => {
  test.use({ locale: "fr-CA" });

  const titles = {
    review: ["un avis", "Lisez cet avis sur SRVN"],
    profile: ["un profil", "Voyez ce profil sur SRVN"],
    restaurant: ["un restaurant", "Explorez ce restaurant sur SRVN"],
    dish: ["un plat", "Découvrez ce plat sur SRVN"],
  };
  for (const kind of SHARE_KINDS) {
    test(`a shared ${kind} opens in French with the same target`, async ({ page }) => {
      await page.goto(`/s/${kind}/${token}`);
      await expect(page).toHaveTitle(titles[kind][1]);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", titles[kind][1]);
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", /connectez-vous ou créez un compte/);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(`Quelqu’un a partagé ${titles[kind][0]} avec vous sur SRVN.`);
      await expect(page.getByRole("link", { name: "Ouvrir SRVN" })).toHaveAttribute("href", `srvn-dev://s/${kind}/${token}`);
      await expect(page.getByRole("link", { name: "Conditions" })).toHaveAttribute("href", "/terms/fr");
    });
  }

  test("the language switch overrides the browser on a shared link", async ({ page }) => {
    await page.goto(`/s/dish/${token}`);
    await page.getByRole("link", { name: "English", exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Someone shared a dish with you on SRVN.");
    await expect(page.getByRole("link", { name: "Open SRVN" })).toHaveAttribute("href", `srvn-dev://s/dish/${token}`);
  });

  test("an invalid shared link is explained in French", async ({ page }) => {
    const response = await page.goto("/s/event/abc");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Ce lien n’est pas valide." })).toBeVisible();
  });
});

for (const path of ["/fr", "/support/fr", `/s/restaurant/${token}?lang=fr`]) {
  for (const width of [320, 390, 1280]) {
    test(`${path} fits ${width}px`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await page.screenshot({ path: testInfo.outputPath(`french-${width}.png`), fullPage: true });
    });
  }
}
