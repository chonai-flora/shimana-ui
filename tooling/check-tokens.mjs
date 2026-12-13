import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";

// 誤検出の少ない明確な逸脱だけを検出する。英単語やカードの有無のような判断はレビューに任せる。
const root = new URL("..", import.meta.url).pathname;
const themeDir = join(root, "src/theme");

const rules = [
  {
    name: "色の直接指定",
    files: /\.(css\.ts|tsx)$/,
    pattern: /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab)\(/,
  },
  {
    name: "見た目に関わる値の直接指定",
    files: /\.css\.ts$/,
    pattern: /\b(?:fontSize|fontWeight|fontFamily|letterSpacing|borderRadius|boxShadow|transitionDuration)\s*:\s*(?:["'\d]|`(?![^`]*\$\{vars\.))/,
  },
  {
    name: "インラインstyle",
    files: /\.tsx$/,
    pattern: /\bstyle=\{/,
  },
];

const walk = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => (entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)])),
  );
  return nested.flat();
};

const files = (await walk(join(root, "src"))).filter((file) => !file.startsWith(themeDir));

const findings = (
  await Promise.all(
    files.map(async (file) => {
      const lines = (await readFile(file, "utf8")).split("\n");
      return lines.flatMap((line, index) =>
        line.includes("token-exception:")
          ? []
          : rules
              .filter((rule) => rule.files.test(file) && rule.pattern.test(line))
              .map((rule) => `${relative(root, file)}:${index + 1} ${rule.name}: ${line.trim()}`),
      );
    }),
  )
).flat();

for (const finding of findings) console.log(finding);
console.log(findings.length === 0 ? "トークン逸脱は見つかりませんでした" : `\n${findings.length}件の逸脱があります。トークンを使うか、行に「token-exception: 理由」を書いてください。`);

if (findings.length > 0) process.exitCode = 1;
