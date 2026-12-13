import { expect, test } from "@playwright/test";

const screens = ["foundations", "search", "meals", "settings", "festival"] as const;

test.describe("スクリーンショット", () => {
  for (const screen of screens) {
    test(`${screen} のデスクトップとモバイルを保存する`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });

      await page.setViewportSize({ width: 1440, height: 1000 });
      await page.goto(`/?theme=light#${screen}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: `docs/screenshots/desktop/${screen}.png`, fullPage: true });

      await page.setViewportSize({ width: 390, height: 844 });
      await page.reload();
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: `docs/screenshots/mobile/${screen}.png`, fullPage: true });
    });
  }
});

test("ダーク表示の画面を保存する", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 1000 });

  for (const screen of ["search", "settings"]) {
    await page.goto(`/?theme=dark#${screen}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `docs/screenshots/dark/${screen}.png`, fullPage: true });
  }
});
