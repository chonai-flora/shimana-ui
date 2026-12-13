import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";

const baseUrl = process.env.VERIFY_URL;
const workDir = process.env.VERIFY_DIR;
if (!baseUrl || !workDir) throw new Error("VERIFY_URLとVERIFY_DIRが必要");

const pages = [
  { name: "react", path: "/react/dist/index.html" },
  { name: "static", path: "/static/index.html" },
];
const widths = [1280, 320];
const shotDir = join(workDir, "screens");
mkdirSync(shotDir, { recursive: true });

const readTheme = (page) =>
  page.evaluate(() => ({
    primary: getComputedStyle(document.documentElement).getPropertyValue("--shimana-color-primary").trim(),
    background: getComputedStyle(document.body).backgroundColor,
    overflow: document.documentElement.scrollWidth - window.innerWidth,
  }));

const browser = await chromium.launch();
const failures = [];

for (const { name, path } of pages) {
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    await page.goto(`${baseUrl}${path}`);
    const light = await readTheme(page);
    await page.screenshot({ path: join(shotDir, `${name}-${width}-light.png`), fullPage: true });
    await page.getByRole("button", { name: "ダーク表示" }).click();
    const dark = await readTheme(page);
    await page.screenshot({ path: join(shotDir, `${name}-${width}-dark.png`), fullPage: true });

    const label = `${name} ${width}px`;
    if (!light.primary) failures.push(`${label}: --shimana-color-primaryがない`);
    if (light.background === dark.background) failures.push(`${label}: ダークで背景が変わらない`);
    if (light.overflow > 0 || dark.overflow > 0) failures.push(`${label}: 横にはみ出す`);
    console.log(`${label}: light ${light.background} / dark ${dark.background}`);
    await page.close();
  }
}

await browser.close();
if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`スクリーンショット: ${shotDir}`);
