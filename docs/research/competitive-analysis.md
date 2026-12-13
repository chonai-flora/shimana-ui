# 先行事例と技術調査

確認日: 2026-12-09

## 方法

指定事例と周辺技術を、公式ドキュメント、公式リポジトリ、一次体験を記した個人記事の順で確認した。採用判断は目的への適合、成熟度、個人での保守コスト、Tailwind非依存、AIエージェントへの渡しやすさで評価した。検索結果の要約だけでは判断していない。

## 結論

ソース所有型のReactコンポーネント、セマンティックなCSS変数、アクセシブルなプリミティブ、文章による設計意図を組み合わせる。shadcn/uiの外観、Tailwind前提、コンポーネント量は持ち込まない。Phase 1では単一のViteアプリで実画面を評価し、Registry、Starlight、Storybook、独自Lintを保留する。

## 比較

| 対象 | 主な知見 | 採用 | 保留または不採用 | 成熟度・保守負荷・根拠 |
| --- | --- | --- | --- | --- |
| SmartHR Design System | 原則、パターン、コンテンツを実務の判断へ接続している | 日本語ライティング、目的から考える原則、実例中心の文書 | 規模の大きい組織運用をそのまま導入しない | 成熟度は高い。公式資料で信頼性は高い。個人向けには範囲を絞る |
| shadcn/ui 4.24.1 | パッケージ消費ではなくソース所有、Registry、セマンティック変数、合成可能なAPI | `asChild`、`data-state`、プリミティブ分離、ソース所有、Registryの将来候補 | Tailwind、CVA、`cn`、既定の外観、全コンポーネント導入 | 成熟度と利用実績は高い。Tailwind非依存化には移植コストがある |
| QBall Design System | 個人規模でもトークン、ドキュメント、部品を一体で育てられる | 小さな実装から始める方針 | 成果物の構成を複製しない | 実例として有用。個人リポジトリのため長期保守は不確実 |
| Chanh Dai | 個人サイトでもトークンと一貫した実装規律が効果を持つ | 実プロダクトで検証する姿勢 | サイト固有の表現を共通化しない | 実装一次資料として有用。汎用システムの証明ではない |
| 国内の個人記事 | AIへ制約を渡す文書と、shadcn/uiを再設計する実践例 | DESIGN.md、アンチパターン、差分を持つ移植 | 効果を一般化しない | 実践知として中程度。個別体験であり再現性は未確認 |
| Anthropicのハーネス設計 | 生成と評価を分離し、明確な完了条件と継続可能な状態を持たせる | Design Intent、Constraints、Validation、Reviewの4層 | AIだけで品質を保証する主張 | 一次研究として信頼性は高い。UI固有の効果は別途検証が必要 |
| Google Labs DESIGN.md | YAMLと文章で設計意図をエージェントへ渡し、DTCGへ書き出せる | DESIGN.mdを入口にする考え方 | alpha仕様への厳密準拠、値の二重管理 | 2026-12-09時点でalpha。変更リスクが高い |
| Strict Themes | 制約のあるテーマ契約でAI生成のぶれを抑える | CoreとThemeの分離、契約を先に定義 | 別仕様を正本にしない | 新しい取り組みで成熟度は低から中。参考概念として扱う |
| vanilla-extract | TypeScriptで契約を型付けし、通常のCSSとCSS変数を生成できる | `createGlobalThemeContract`、`createTheme`、recipes | 採用だけでトークン逸脱が防げるという期待 | 成熟度は高い。ビルド統合が必要。Viteのライブラリビルド制約に注意 |
| Radix UI | 振る舞いとアクセシビリティを持つ非装飾プリミティブ | Switch、Slotなど必要な部分だけ | 全プリミティブの先行導入 | 成熟度は高い。依存は部品単位で増える |
| Base UI | 非装飾プリミティブの代替 | 将来の比較候補 | Phase 1でRadixと併用しない | 公式資料は信頼できるが二重採用は保守負荷になる |
| Storybook | カタログ、a11y、ビジュアルテストを統合できる | Phase 2以降の候補 | Phase 1で導入しない | 成熟度は高いが、4画面だけではViteプレビューと責務が重複する |
| Astro Starlight | 文書中心の静的サイトを低コストで構築できる | Phase 3の第一候補 | Phase 1で空のサイトを作らない | 成熟度は高く静的配布に適する。React部品の検証は別途必要 |
| DTCG | 相互運用できるトークン形式 | 将来の出力形式候補 | Phase 1の正本にしない | 2025.10のstable仕様。変換が必要になるまで追加しない |

## shadcn/uiからの変更点

参照したCLIは`shadcn` 4.24.1です。

- Tailwindクラスをvanilla-extractのstylesとrecipesへ置換した。
- `cva`と`cn`を使わず、variantをrecipesで型付けした。
- `asChild`はRadix Slotで維持した。
- SwitchはRadixの状態属性とキーボード挙動を利用した。
- 色と形はshadcn/uiの既定値を複製せず、Warm Functionalのテーマ契約へ置換した。
- Registry配布は未実装とし、現行CLIのTailwind前提と更新差分をPhase 3で検証する。

## 最小技術検証

- Tailwindを含まないReact、TypeScript、Vite、vanilla-extract構成でビルドできた。
- `.tsx`と`.css.ts`から安定名`dist/assets/shimana-ui.css`を生成できた。
- 公開CSS変数名は`createGlobalThemeContract`の命名関数で固定できた。
- ライト、ダーク、表現テーマが同じ契約で切り替わった。
- Vite用プラグインはアプリビルドに使えるが、公式資料ではViteのライブラリモードに非対応で、配布用ライブラリにはRollup統合が必要とされる。
- Astroには専用統合がある。生成済みCSSだけを使う場合はvanilla-extractプラグインを利用側へ要求しない設計が可能と推定するが、実プロジェクト導入は未確認。
- Astroへの導入、Registry経由のインストール、更新差分、CSSの競合は未確認。

## 制約と未確認

- 個人事例は目的、規模、継続期間が異なるため、優位性の証明には使わない。
- AIハーネスが人間の修正回数を減らす効果は未計測。
- 実スクリーンリーダー、実機、Windowsの日本語フォールバックは未確認。
- Google Labs DESIGN.mdとStrict Themesは仕様変更の可能性が高い。

## 外部資産とライセンス

インストール済みパッケージのメタデータを確認した。Noto Sans JPはOFL-1.1、LucideはISC、Radix UI、vanilla-extract、React、ViteはMIT、PlaywrightはApache-2.0、axe-core PlaywrightはMPL-2.0です。外部画像や先行事例のコードは複製していない。

## 主な参照先

- [SmartHR Design System: プロダクトデザイン原則](https://smarthr.design/products/principles/)
- [SmartHR Design System: デザインパターン](https://smarthr.design/products/design-patterns/)
- [SmartHR Design System: コンテンツ](https://smarthr.design/products/contents/)
- [shadcn/ui: Theming](https://ui.shadcn.com/docs/theming)
- [shadcn/ui: Registry item JSON](https://ui.shadcn.com/docs/registry/registry-item-json)
- [shadcn npm](https://www.npmjs.com/package/shadcn)
- [QBall Design System](https://github.com/QBall-Inc/qball-design-system)
- [chanhdai.com](https://github.com/ncdai/chanhdai.com)
- [Anthropic: Harness design for long-running application development](https://www.anthropic.com/research/harness-design-long-running-apps)
- [Google Labs DESIGN.md](https://github.com/google-labs-code/design.md)
- [Strict Themes](https://strictthemes.com/)
- [vanilla-extract: Global theme contract](https://vanilla-extract.style/documentation/global-api/create-global-theme-contract/)
- [vanilla-extract: Vite integration](https://vanilla-extract.style/documentation/integrations/vite/)
- [vanilla-extract: Astro integration](https://vanilla-extract.style/documentation/integrations/astro/)
- [Radix Primitives](https://www.radix-ui.com/primitives)
- [Base UI](https://base-ui.com/react/overview/about)
- [Storybook accessibility testing](https://storybook.js.org/docs/writing-tests/accessibility-testing)
- [Storybook visual testing](https://storybook.js.org/docs/writing-tests/visual-testing/)
- [Astro Starlight](https://starlight.astro.build/getting-started/)
- [Design Tokens Community Group](https://www.designtokens.org/faq/)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
