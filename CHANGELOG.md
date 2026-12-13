# 変更履歴

導入先の更新時に読む記録です。版の上げ方は`docs/distribution/README.md`の「リリースする」にあります。

## 未リリース

### 追加

- 外部プロジェクトへの配布。shadcnのRegistry(`registry.json`、`public/r/`)、React以外向けの生成済みCSS(`public/css/`)、導入と更新を進める`design-system-setup` Skill
- 導入先で使う`shimana-design`と`shimana-design-review` Skill
- 破壊的な状態を示す淡い面の色`destructiveSurface`(`--shimana-color-destructiveSurface`)。全テーマで定義し、コントラスト検査に「エラー面」を加えた
- コントラスト検査を`theme`に含めて配布する。`bun src/shimana-ui/theme/check-contrast.mjs テーマのモジュール`で導入先のプロダクトテーマを検査できる。検査の組は`contrast.ts`の`contrastChecks`
- `palettes.ts`から`ColorRoles`、`Mode`、`Brand`、`lightMode`、`darkMode`を書き出した。プロダクトテーマの作り方は`docs/foundations/design-tokens.md`

### 修正

- `TextField`、`TextareaField`、`SelectField`に`className`を渡すと部品のクラスが置き換わり、スタイルが外れていた。部品のクラスに連結するようにした

### 変更

- パッケージ管理とスクリプトの実行をnpmからbunへ移した。導入手順のコマンドも`bunx`にした

### 破壊的変更

- 色の契約に`destructiveSurface`を足した。導入先で独自のプロダクトテーマを`Mode`の型や`createGlobalTheme`で定義している場合は、型エラーになるため`destructiveSurface`を追加する。値は`destructive`の文字が4.5:1以上で読める淡い面にし、`check-contrast.mjs`で確かめる
- Skillの名前を`design`から`shimana-design`、`design-review`から`shimana-design-review`に変えた。汎用の`design`という名前のSkillと衝突するため

## 0.1.0

- Quiet Functionalのテーマ(light、dark、festival)、Button、TextField、TextareaField、SelectField、Switch
