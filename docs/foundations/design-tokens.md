# デザイントークン

## 正本と公開契約

- 色の正本: `src/theme/palettes.ts`(OKLCH。vanilla-extractに依存せず、Nodeから検証できる)
- 色以外の値とテーマの適用: `src/theme/themes.css.ts`
- 型付き公開契約: `src/theme/contract.css.ts`
- 生成CSS: Viteビルドの`dist/assets/shimana-ui.css`
- 公開変数: `--shimana-color-background`などの`--shimana-*`

ドキュメントには値を複製せず、実装を参照する。DTCG JSONへの変換パイプラインは追加しない。

## テーマの適用

テーマはハッシュ付きクラスではなく、安定したセレクタで適用する。生成CSSだけを使うReact以外の利用先でも同じ方法で切り替えられる。

```html
<html data-theme="dark">
  ...
  <section data-theme="festival">...</section>
</html>
```

- `:root`、`[data-theme="light"]`: ライト。子要素でライトへ戻す時は`data-theme="light"`を付ける
- `[data-theme="dark"]`: ダーク
- `[data-theme="festival"]`: 表現テーマ。任意の要素に付けて範囲を限定できる

## 階層

1. 具体値はテーマ実装の内部に置く。
2. コンポーネントは`background`、`foreground`、`primary`などのセマンティックトークンを参照する。
3. コンポーネントトークンは複数の状態や実装で共有する必要が生じた場合だけ追加する。

余白、文字サイズ、角丸のように役割よりスケールが重要な値は、無理にセマンティック化しない。

## 契約の対象

- 色: background、surface、foreground、muted、border、primary、secondary、accent、destructive、success、warning、info、focus
- 文字: family、size、line-height、weight、letter-spacing
- 形: spacing、size、radius、border、shadow
- 振る舞い: motion、layout、z-index

## テーマ

light、dark、festivalが同じ色の契約を実装する。ライトとダークは表示モード、festivalはプロダクトテーマであり、別の軸として扱う。新しいテーマは契約の全項目を実装し、`npm run check:contrast`と全画面の目視確認を行う。

## 利用例

```ts
import { style } from "@vanilla-extract/css";
import { vars } from "../theme/contract.css";

export const panel = style({
  color: vars.color.foreground,
  background: vars.color.surface,
  padding: vars.space[4],
  borderRadius: vars.radius.md,
});
```

色コード、任意の文字サイズ、任意の角丸、インライン`style`をコンポーネント内へ直接書かない。`npm run check:tokens`が検出する。レイアウト上の割合、grid、position、内容固有の寸法は通常のCSSを使える。

## shadcn/uiとの関係

background、foreground、primary、secondary、accent、destructive、border、focusの意味を尊重する。Tailwind向け命名をそのまま複製せず、surfaceと状態色を追加した。値ではなく役割の互換性を保つ。

`accent`はshadcn/uiではメニュー項目のホバー面を指すが、ここでは小さな暖色の印として使う。shadcn/uiのコンポーネントを移植する時は、ホバー面に`surfaceSubtle`を割り当てる。
