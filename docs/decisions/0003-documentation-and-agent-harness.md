# 0003 ドキュメントとAIエージェント

状態: Phase 1の判断

## 背景と課題

AIへ設計意図と制約を渡しつつ、同じ規則や値を複数の文書で更新したくありません。ドキュメントサイトとカタログの二重運用も避ける必要があります。

## 選択肢

- Markdownだけを使う
- Astro Starlightを使う
- Storybookを使う
- 両方を使う
- Google Labs DESIGN.mdのalpha形式へ厳密準拠する

## 採用

- Phase 1はMarkdownとViteプレビューを使う。
- `AGENTS.md`と`DESIGN.md`は入口に限定し、詳細文書と実装へリンクする。
- Skillsは作業順序だけを持ち、値や規則を複製しない。
- Starlightを文書量が増えた時の第一候補とする。
- Storybookは部品の状態を独立して検証する必要が増えた時に再評価する。
- Google Labsの構造は参考にするが、alphaの機械可読YAMLは採用しない。

## 理由

現時点の4画面と4部品では追加サイトの維持コストが価値を上回ります。文章の意図、実装の制約、自動検証、目視レビューを分離すると、AIにも人にも参照先が明確になります。

## Lint

Phase 1はTypeScript、vanilla-extract、コントラスト検査、axe、Playwrightまでとする。独自LintやStylelintは、実際の逸脱例が蓄積してから対象を決める。誤検出の多い英単語禁止やカード禁止は作らない。

## デメリット

- Markdownのリンク切れや記述の古さは自動では完全に防げない。
- 部品単位の状態一覧がまだない。
- DESIGN.md alphaのツール連携を利用できない。

## 再検討条件

文書の探索が難しくなった時にStarlightを導入する。部品状態、interaction test、ビジュアル差分の需要が明確になった時にStorybookを試す。Google仕様が安定し、正本から生成できる場合は機械可読部分を追加する。
