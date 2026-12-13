## デザインシステム

- UIはshimana-uiを基盤にする。導入元と版は`shimana-ui.lock.json`。
- 判断の優先順: ルートの`DESIGN.md`(このプロダクト固有) > `docs/shimana-ui/DESIGN.md`(基盤)。
- UIの設計と実装は`shimana-design`、表示確認とレビューは`shimana-design-review` Skillを使う。
- `docs/shimana-ui/`は編集しない。`src/shimana-ui/`を変更する時は、`shimana-ui.lock.json`の`localChanges`へ理由を記録する。
- スタイルの値は直接書かず、テーマ契約(`src/shimana-ui/theme/contract.css.ts`の`vars`、またはCSS変数`--shimana-*`)を参照する。
