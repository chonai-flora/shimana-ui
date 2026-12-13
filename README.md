# 個人開発向けデザインシステム

個人開発とAIエージェント向けのデザイン基盤です。Quiet Functional(寒色のニュートラルとスレートブルー)を軸にしています。

## 確認できるもの

- ライト、ダーク、表現テーマへ展開できる公開CSS変数
- Button、TextField、TextareaField、SelectField、Switchの最小実装
- 基礎(ライトとダークの見本、色の役割、文字、部品)と4つの代表画面
- デスクトップとモバイルのスクリーンショット
- トークン逸脱とコントラストの静的検査、Playwrightとaxe-coreによる検証
- shadcnのRegistryと生成済みCSSによる、ほかのプロジェクトへの導入

## 起動

```bash
bun install
bun run dev
```

```bash
bun run build
bun run check
bun run test:e2e
```

Playwrightの初回実行前には、環境に応じて`bunx playwright install --with-deps chromium`が必要です。

## ほかのプロジェクトで使う

手順は[docs/distribution/README.md](docs/distribution/README.md)にあります。正本をクローンして`design-system-setup` Skillをホームに置き、導入先で「shimana-uiを導入して」と頼みます。

```bash
bun run build:dist      # public/の配布物を作り直す
bun run verify:install  # 独立したサンプルへ導入し、ビルドと表示を確かめる
```

## 入口

- 設計意図: [DESIGN.md](DESIGN.md)
- エージェント向け規約: [AGENTS.md](AGENTS.md)
- アーキテクチャ: [docs/architecture.md](docs/architecture.md)
- 調査結果: [docs/research/competitive-analysis.md](docs/research/competitive-analysis.md)
- デザインレビュー: [docs/reviews/design-review.md](docs/reviews/design-review.md)
- アクセシビリティ監査: [docs/accessibility/audit.md](docs/accessibility/audit.md)
- 導入と更新: [docs/distribution/README.md](docs/distribution/README.md)
- 還元の運用: [docs/distribution/feedback.md](docs/distribution/feedback.md)
- 変更履歴: [CHANGELOG.md](CHANGELOG.md)
- ロードマップ: [docs/roadmap.md](docs/roadmap.md)

## 実装の正本

- テーマ契約: `src/theme/contract.css.ts`
- 色: `src/theme/palettes.ts`
- 色以外の値とテーマの適用: `src/theme/themes.css.ts`
- グローバル規則: `src/theme/global.css.ts`
- コンポーネント: `src/ui/`

公開CSS変数は`--shimana-*`という安定名で生成します。名前は作業用であり、デザインシステムの正式名称やロゴを確定するものではありません。

## スクリーンショット

- 修正後: `docs/screenshots/desktop/`、`docs/screenshots/mobile/`
- ダーク表示: `docs/screenshots/dark/`
- 修正前(Warm Functional): `docs/screenshots/before/`

`bun run screenshots`で再生成します。プレビューでは`?theme=dark#settings`のようにURLで表示を指定できます。

## 現在の範囲

Registry、npm配布、Starlight、Storybook、独自Lintの必要性は、今後のフェーズで再評価します。
