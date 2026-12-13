# AGENTS.md

## 概要

Quiet Functional(寒色のニュートラルとスレートブルーの主要操作)を軸に、個人開発で使い回せるUI基盤を作る。コンポーネントは実際の画面で必要になった順に追加する。

## 必ず参照する資料

- UIの判断: `DESIGN.md`
- 原則: `docs/principles/design-principles.md`
- トークン: `docs/foundations/design-tokens.md`
- 日本語: `docs/writing/guidelines.md`
- 禁止ではなく判断基準: `docs/anti-patterns/ai-slop.md`
- 技術判断: `docs/architecture.md`と`docs/decisions/`
- 配布、導入、更新: `docs/distribution/`

## 実装前

1. ユーザーの目的、必要な情報、主要操作を定義する。
2. 既存画面、`src/ui/`、ネイティブHTMLで解決できるか確認する。
3. 共通化が2つ以上の実例に必要か確認する。将来予測だけで抽象化しない。

## 実装ルール

- スタイルはvanilla-extractを使い、色、文字、余白、角丸、影、動きは`vars`を参照する。
- 色の正本は`src/theme/palettes.ts`、色以外の値とテーマの適用は`src/theme/themes.css.ts`、公開契約は`src/theme/contract.css.ts`とする。
- テーマはクラスではなく`data-theme`(light、dark、festival)で切り替える。
- コンポーネントはセマンティックトークンのみを参照する。
- 操作にはセマンティックHTMLを優先し、複雑な振る舞いだけRadix UIを使う。
- Tailwind CSSを追加しない。
- ソース所有型の構成、`asChild`、`data-state`、アクセシブルなプリミティブというshadcn/uiの考え方を保つ。見た目の複製はしない。
- 日本語ラベルは結果が分かる動詞にする。意味のない英語見出し、歓迎文、詩的な説明を追加しない。
- カード、バッジ、アイコン、影、角丸は情報上の役割がある場合だけ使う。
- 見出しの上にカテゴリ名を置く小見出し(キッカー)、装飾的な番号、実データと合わない件数を入れない。
- インライン`style`と色コードは書かない。例外は行に`token-exception: 理由`を書く。

## 確認

```bash
npm run build
npm run check        # トークン逸脱、コントラスト、配布物の古さ
npm run test:e2e     # axe(ライト、ダーク、モバイル)、操作、リフロー
```

デスクトップと320px幅を含むモバイルで実画面を確認する。自動検証後に`docs/reviews/design-review.md`の観点でも確認する。

## 配布

- `src/theme`、`src/ui`、配布する資料、`skills/`を変えたら`npm run build:dist`で`public/`を作り直す。
- 導入先の利用者に影響する変更は`CHANGELOG.md`へ書く。CSS変数名、`data-theme`の値、部品のprops、導入先のパスの変更は破壊的変更として移行手順を書く。
- 配布の仕組みを変えたら`npm run verify:install`で確かめる。
- ソースのファイル先頭にコメントを置かない。shadcnが導入時に削除する。

## 例外

表現テーマはCoreのアクセシビリティと操作体系を維持したまま、色、書体、密度、装飾を変更できる。例外の理由と再利用範囲を記録する。
