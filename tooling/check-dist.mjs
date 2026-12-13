import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// 導入先はpublic/の配布物を読むため、ソースを変えて作り直し忘れると古い版が配られる。
const root = new URL("..", import.meta.url).pathname;
const read = (path) => readFileSync(join(root, path), "utf8");

const registry = JSON.parse(read("registry.json"));
const staleItems = registry.items.flatMap(({ name, files }) => {
  const built = JSON.parse(read(`public/r/${name}.json`));
  return files.flatMap(({ path }) => {
    const file = built.files.find((entry) => entry.path === path);
    return file?.content === read(path) ? [] : [`public/r/${name}.json: ${path}`];
  });
});

const outDir = mkdtempSync(join(tmpdir(), "shimana-css-"));
execFileSync("bunx", ["vite", "build", "-c", "vite.css.config.ts", "--outDir", outDir, "--logLevel", "error"], { cwd: root });
const staleCss = ["tokens.css", "base.css"].flatMap((name) =>
  readFileSync(join(outDir, name), "utf8") === read(`public/css/${name}`) ? [] : [`public/css/${name}`],
);
rmSync(outDir, { recursive: true });

const stale = [...staleItems, ...staleCss];
if (stale.length > 0) {
  console.error(`配布物が古い。bun run build:distで作り直す:\n${stale.map((line) => `  ${line}`).join("\n")}`);
  process.exit(1);
}
console.log("配布物はソースと一致");
