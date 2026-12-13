# アーキテクチャ

## 現在の構成

Phase 1は単一のViteアプリです。トークン、最小コンポーネント、画面、検証を同じパッケージに置き、設計を実画面で評価します。モノレポや空の配布パッケージは作りません。

```text
src/theme     テーマ契約、色の正本(palettes.ts)、テーマ適用、グローバルCSS
src/ui        最小Reactコンポーネント
src/screens   代表画面
docs          設計、調査、レビュー、画像、導入手順(docs/distribution)
skills        設計、レビュー、導入のSkill
registry.json shadcnのRegistryの定義
public        配布物(r: Registry JSON、css: 生成済みCSS)。npm run build:distで生成する
examples      独立したサンプル(導入前の状態)
tests         Playwrightとaxe-core
tooling       小さな静的検証と導入検証
```

依存方向は`screens -> ui -> theme`です。themeはReactへ依存しません。

## 技術

- ReactとTypeScript: 代表画面と型付きAPI
- vanilla-extractとrecipes: CSS生成、テーマ契約、variant
- CSS Custom Properties: フレームワーク非依存の公開インターフェース
- Radix UI: SlotとSwitchの振る舞いだけ
- Lucide: 意味がある小さな操作アイコン。ナビゲーションの装飾には使わない
- Noto Sans JP: 日本語表示の再現性
- Playwrightとaxe-core: 操作、リフロー、基本a11y、スクリーンショット

Tailwind CSSは使いません。

## ビルドと配布

`npm run build`はプレビューアプリを作ります。配布物は`npm run build:dist`で`public/`に作り、コミットします。

- `public/r/`: shadcnのRegistry。テーマと部品は`.tsx`と`.css.ts`のソースのまま配り、導入先でvanilla-extractがビルドする
- `public/css/`: `vite.css.config.ts`でテーマとグローバルCSSだけを書き出したCSS。React以外から使う

テーマは`:root`と`data-theme`の属性セレクタで出力するため、生成済みCSSだけでもテーマを切り替えられます。導入、更新、還元の手順は`docs/distribution/`、判断は`docs/decisions/0006-distribution.md`にあります。

## ドキュメント

Phase 1はMarkdownとViteプレビューを使います。文書量が増えた時にStarlightを導入し、コンポーネント状態の独立検証が必要になった時だけStorybookを再評価します。両者を同時に既定採用しません。

## AI連携

`AGENTS.md`と`DESIGN.md`を入口にし、詳細は分割した文書へリンクします。Skillsは作業順序だけを持ち、設計値や規則を複製しません。明確な違反は自動検証し、情報設計や美意識はスクリーンショットレビューで判断します。

## 検証境界

自動化するもの:

- 型とビルド
- トークン逸脱(色コード、見た目の値の直接指定、インラインstyle)
- 全テーマの主要な色の組み合わせのコントラストとsRGB範囲
- axe-coreで検出できる問題(ライト、ダーク、モバイル幅)
- キーボードによる代表操作
- 320pxから1440pxのオーバーフロー
- スクリーンショット生成
- 配布物とソースの一致(`check:dist`)
- 独立したサンプルへの導入、ビルド、表示(`verify:install`。ネットワークが必要なため手動で実行)

人が確認するもの:

- 情報の優先順位と自然な日本語
- 不要な装飾とAI slop
- ブランドの温度感
- スクリーンリーダーの読み上げ品質
- 実機の操作感
