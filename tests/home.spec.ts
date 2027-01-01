import { expect, test } from "@playwright/test";

for (const [path, width, height] of [
  ["/", 1536, 1024],
  ["/", 390, 844],
  ["/fr", 320, 640],
  ["/fr", 1280, 720],
] as const) {
  test(`homepage ${path} offers both downloads at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height });
    const reduceMotion = width < 400;
    await page.emulateMedia({ reducedMotion: reduceMotion ? "reduce" : "no-preference" });
    await page.goto(path);
    const prompt = page.locator("[data-typing]");
    if (!reduceMotion) {
      await expect(prompt).toHaveAttribute("data-typing", "true");
    }
    await expect(prompt).toHaveAttribute("data-typing", "false");
    await expect(prompt).toHaveText(path === "/" ? "Find me sushi near the waterfront." : "Des sushis au bord du lac à Toronto.");
    const downloads = page.getByRole("main").getByRole("link");
    await expect(downloads).toHaveCount(2);
    for (const [name, url] of [
      [/App Store/, "https://apps.apple.com/ca/app/srvn/id6799549554"],
      [/Google Play/, "https://play.google.com/store/apps/details?id=com.srvnapp.srvn"],
    ] as const) {
      const badge = page.getByRole("link", { name });
      await expect(badge).toHaveAttribute("href", url);
      await expect(badge).toBeInViewport({ ratio: 1 });
      await expect(badge.locator("img")).toHaveJSProperty("complete", true);
      expect(await badge.locator("img").evaluate((img) => img instanceof HTMLImageElement ? img.naturalWidth : 0)).toBeGreaterThan(0);
    }
    await page.screenshot({ path: testInfo.outputPath("homepage.png"), fullPage: true });
  });
}
