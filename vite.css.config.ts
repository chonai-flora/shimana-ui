import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import { defineConfig, type Plugin } from "vite";

// React以外の利用先へ渡すため、テーマとベースのCSSだけを書き出す。JSは中身がないので出力しない。
const dropJs = (): Plugin => ({
  name: "drop-js",
  generateBundle: (_options, bundle) => {
    Object.entries(bundle)
      .filter(([, file]) => file.type === "chunk")
      .forEach(([name]) => delete bundle[name]);
  },
});

export default defineConfig({
  plugins: [vanillaExtractPlugin(), dropJs()],
  publicDir: false,
  build: {
    outDir: "public/css",
    emptyOutDir: true,
    cssCodeSplit: true,
    minify: false,
    lib: {
      entry: { tokens: "tooling/css-entries/tokens.ts", base: "tooling/css-entries/base.ts" },
      formats: ["es"],
    },
  },
});
