# サンプル: ReactとVite

shimana-uiを導入する前の、最小のReactアプリです。`src/shimana-ui/`はまだありません。正本の`bun run verify:install`がこのフォルダを一時ディレクトリへコピーし、`docs/distribution/README.md`の「ReactとVite」の手順で導入してビルドします。

手で試す場合は、`components.json`の`OWNER`と`COMMIT`を置き換えてから実行します。

```bash
bun install
bunx shadcn@4.24.1 add @shimana/button @shimana/field @shimana/switch @shimana/guidelines @shimana/agent-skills --yes
bun run build
```

`vite.config.ts`と`src/main.tsx`は、導入手順の手作業部分を済ませた状態です。
