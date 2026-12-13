import { dark, festival, light } from "../src/theme/palettes.ts";

const parseOklch = (value) => {
  const match = value.match(/^oklch\(([\d.]+)% ([\d.]+) ([\d.]+)\)$/);
  if (!match) throw new Error(`oklch(L% C H)として読めない値です: ${value}`);
  return match.slice(1).map(Number);
};

// CSS Color 4のOKLCH→sRGB変換。範囲外の値はブラウザの写像に依存するため、検証で失敗させる。
const toLinearSrgb = ([lightness, chroma, hue]) => {
  const l = lightness / 100;
  const a = chroma * Math.cos((hue * Math.PI) / 180);
  const b = chroma * Math.sin((hue * Math.PI) / 180);
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ];
};

const luminance = (rgb) => 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];

const contrast = (first, second) => {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
};

const inGamut = (rgb) => rgb.every((channel) => channel >= -0.001 && channel <= 1.001);

const checks = [
  ["本文", "foreground", "background", 4.5],
  ["面上の本文", "foreground", "surface", 4.5],
  ["補助文", "foregroundMuted", "background", 4.5],
  ["淡い面上の補助文", "foregroundMuted", "surfaceSubtle", 4.5],
  ["主要ボタン", "primaryForeground", "primary", 4.5],
  ["主要ボタン(ホバー)", "primaryForeground", "primaryHover", 4.5],
  ["副ボタン", "secondaryForeground", "secondary", 4.5],
  ["強調", "accentForeground", "accent", 4.5],
  ["破壊的操作", "destructiveForeground", "destructive", 4.5],
  ["エラー文", "destructive", "background", 4.5],
  ["成功文", "success", "background", 4.5],
  ["成功面", "success", "successSurface", 4.5],
  ["注意面", "warning", "warningSurface", 4.5],
  ["情報面", "info", "infoSurface", 4.5],
  ["リンク・選択色", "primary", "background", 4.5],
  ["入力境界", "borderStrong", "surface", 3],
  ["フォーカス", "focus", "background", 3],
  ["フォーカス(面上)", "focus", "surface", 3],
];

const themes = [
  ["light", light.color],
  ["dark", dark.color],
  ["festival", festival.color],
];

let failed = false;

for (const [name, colors] of themes) {
  const rgb = Object.fromEntries(
    Object.entries(colors)
      .filter(([, value]) => !value.includes("/"))
      .map(([key, value]) => [key, toLinearSrgb(parseOklch(value))]),
  );

  for (const [key, value] of Object.entries(rgb)) {
    if (inGamut(value)) continue;
    failed = true;
    console.log(`FAIL ${name} ${key}: sRGBの範囲外です`);
  }

  const results = checks.map(([label, foreground, background, minimum]) => {
    const ratio = contrast(rgb[foreground], rgb[background]);
    return { label, ratio, minimum, pass: ratio >= minimum };
  });
  failed ||= results.some((result) => !result.pass);

  console.log(`\n${name}`);
  for (const { label, ratio, minimum, pass } of results) {
    console.log(`  ${pass ? "PASS" : "FAIL"} ${label}: ${ratio.toFixed(2)}:1 (基準 ${minimum}:1)`);
  }
}

if (failed) process.exitCode = 1;
