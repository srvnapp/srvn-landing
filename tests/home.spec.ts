import { expect, test } from "@playwright/test";

for (const [path, width, height] of [
  ["/", 1440, 900],
  ["/", 390, 844],
  ["/fr", 320, 640],
  ["/fr", 1280, 720],
] as const) {
  test(`homepage ${path} offers both downloads at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await expect(page.locator("main section h2")).toHaveCount(4);
    await expect(page.locator("main section").nth(1)).toHaveAttribute("id", "friends");
    await expect(page.locator("main section").first().getByText("Zestora Kitchen")).toHaveCount(3);
    for (const [name, url] of [
      [/App Store/, "https://apps.apple.com/ca/app/srvn/id6799549554"],
      [/Google Play/, "https://play.google.com/store/apps/details?id=com.srvnapp.srvn"],
    ] as const) {
      const badges = page.getByRole("link", { name });
      await expect(badges).toHaveCount(2);
      await expect(badges.first()).toBeInViewport({ ratio: 1 });
      for (const badge of await badges.all()) await expect(badge).toHaveAttribute("href", url);
    }

    await page.locator("#download").scrollIntoViewIfNeeded();
    await expect(page.locator("#find button")).toBeHidden();
    await expect(page.locator("[data-typing]")).toHaveText(
      path === "/" ? "Find me sushi near the waterfront." : "Des sushis au bord du lac à Toronto.",
    );
    await expect(page.locator('#find img[src$="miku-map.webp"]').locator("..")).toHaveCSS("opacity", "1");
    await expect
      .poll(() => page.evaluate(() => Array.from(document.images).every((img) => img.naturalWidth > 0)))
      .toBe(true);
    await page.screenshot({ path: testInfo.outputPath("homepage.png"), fullPage: true });
  });
}

test("the discovery demo plays on scroll and supports pause, resume and replay", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const prompt = page.locator("[data-typing]");
  const map = page.locator('#find img[src$="miku-map.webp"]').locator("..");
  await expect(page.getByRole("button", { name: "Pause search" })).toBeHidden();
  await page.locator("#find").scrollIntoViewIfNeeded();
  await expect(prompt).toHaveAttribute("data-typing", "true");
  await page.getByRole("button", { name: "Pause search" }).click();
  await expect(map).toHaveCSS("opacity", "0");
  await page.getByRole("button", { name: "Resume search" }).click();
  await expect(page.getByRole("button", { name: "Replay search" })).toBeVisible({ timeout: 9000 });
  await expect(map).toHaveCSS("opacity", "1");
  await expect(prompt).toHaveText("Find me sushi near the waterfront.");
  await page.getByRole("button", { name: "Replay search" }).click();
  await expect(prompt).toHaveAttribute("data-typing", "true");
  await expect(map).toHaveCSS("opacity", "0");
});
