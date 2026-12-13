import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const screens = ["foundations", "search", "meals", "settings", "festival"] as const;

const conditions = [
  { name: "ライト", query: "theme=light", width: 1440 },
  { name: "ダーク", query: "theme=dark", width: 1440 },
  { name: "モバイル", query: "theme=light", width: 390 },
] as const;

for (const condition of conditions) for (const screen of screens) {
  test(`${screen} に axe の WCAG A・AA 違反がない(${condition.name})`, async ({ page }) => {
    await page.setViewportSize({ width: condition.width, height: 900 });
    await page.goto(`/?${condition.query}#${screen}`);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    const violations = results.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      description: violation.description,
      nodes: violation.nodes.map((node) => node.html),
    }));

    expect(violations, JSON.stringify(violations, null, 2)).toHaveLength(0);
  });
}

test("スキップリンクで本文へ移動できる", async ({ page }) => {
  await page.goto("/#foundations");
  await page.keyboard.press("Tab");

  const skipLink = page.getByRole("link", { name: "本文へ移動" });
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

test("設定をキーボード操作で保存できる", async ({ page }) => {
  await page.goto("/#settings");
  const displayName = page.getByRole("textbox", { name: "表示名" });
  await displayName.focus();
  await displayName.fill("しまな");

  const save = page.getByRole("button", { name: "保存する" });
  await save.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText(/保存しました/);
});

test("モーション低減設定で遷移時間が実質無効になる", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#foundations");

  const durationMs = await page.getByRole("button", { name: "ダーク表示" }).evaluate(
    (element) => Math.max(...getComputedStyle(element).transitionDuration.split(",").map((value) => {
      const normalized = value.trim();
      return Number.parseFloat(normalized) * (normalized.endsWith("ms") ? 1 : 1000);
    })),
  );
  expect(durationMs).toBeLessThanOrEqual(0.01);
});

test("日本語フォントと等幅フォールバックが読み込まれる", async ({ page }) => {
  await page.goto("/#festival");
  await page.evaluate(() => document.fonts.ready);

  const date = page.getByText("2027年5月22日(土)", { exact: true });
  await expect(date).toBeVisible();
  await expect.poll(() => date.evaluate((element) => getComputedStyle(element).fontFamily))
    .toContain("Noto Sans JP Variable");

  const loaded = await page.evaluate(() => document.fonts.check('16px "Noto Sans JP Variable"', "年月日(土) 島波公園"));
  expect(loaded).toBe(true);
});

test("テーマボタンは表示幅にかかわらず名前と押下状態を持つ", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/?theme=light#foundations");
  const toggle = page.getByRole("button", { name: "ダーク表示" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("入力欄の補足とエラーが読み上げ対象に関連付く", async ({ page }) => {
  await page.goto("/#foundations");
  await expect(page.getByRole("combobox", { name: "通知の頻度" })).toHaveAccessibleDescription("重要なお知らせは頻度に関係なく送ります。");
  const email = page.getByRole("textbox", { name: "メールアドレス" });
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await expect(email).toHaveAccessibleDescription(/形式を確認してください/);
});
