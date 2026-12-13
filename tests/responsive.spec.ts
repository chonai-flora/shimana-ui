import { expect, test } from "@playwright/test";

const viewports = [
  { name: "narrow", width: 320, height: 800 },
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 1000 },
] as const;

const screens = ["foundations", "search", "meals", "settings", "festival"] as const;

for (const viewport of viewports) {
  for (const screen of screens) {
    test(`${screen} は ${viewport.name} 幅でページ全体の横スクロールが発生しない`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto(`/#${screen}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

      const overflow = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
      }));
      expect(overflow.document).toBeLessThanOrEqual(overflow.viewport);
    });
  }
}

test("320px幅でもナビゲーションから全画面へ移動できる", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/#foundations");

  const navigation = page.getByRole("navigation", { name: "プレビュー画面" });
  await navigation.getByRole("link", { name: "設定" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "プロフィールと通知" })).toBeVisible();
  await expect(navigation.getByRole("link", { name: "設定" })).toHaveAttribute("aria-current", "page");
});

test("ブラウザの戻る操作で前の画面へ戻る", async ({ page }) => {
  await page.goto("/#search");
  await page.getByRole("navigation", { name: "プレビュー画面" }).getByRole("link", { name: "献立" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "今週の献立" })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1, name: "近くの施設を探す" })).toBeVisible();
});

test("検索結果の件数が一覧と一致し、該当なしでは次の行動を示す", async ({ page }) => {
  await page.goto("/#search");
  await expect(page.getByRole("status")).toContainText(`${await page.getByRole("listitem").count()}件`);

  await page.getByRole("textbox", { name: "キーワード" }).fill("電源");
  await page.getByRole("button", { name: "検索する" }).click();
  await expect(page.getByRole("status")).toContainText("1件");

  await page.getByRole("textbox", { name: "キーワード" }).fill("");
  await page.getByRole("combobox", { name: "施設の種類" }).selectOption({ label: "作業場所" });
  await page.getByRole("button", { name: "検索する" }).click();
  await expect(page.getByRole("status")).toContainText("1件");

  await page.getByRole("textbox", { name: "キーワード" }).fill("プール");
  await page.getByRole("button", { name: "検索する" }).click();
  await expect(page.getByText("条件に合う施設はありません")).toBeVisible();
});
