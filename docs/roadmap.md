# ロードマップ

## Phase 0: Research

完了。先行事例、技術、採否、未確認事項を`docs/research/competitive-analysis.md`へ記録した。

## Phase 1: Design Foundation

実装と内部検証は完了。Warm Functionalは2026-12-12にQuiet Functionalへ変更した。

- 原則、ビジュアル、トークン、日本語、アンチパターン
- ライト、ダーク、表現テーマ
- 最小コンポーネント
- 4つの代表画面
- デスクトップとモバイルの確認
- 基本コントラスト、axe、キーボード、リフロー検証

## Phase 1.5: 方向性の見直し

完了(2026-12-12)。

- ドキュメントサイトのAI slop(キッカー、コンセプト見出し、番号バッジ、件数の不一致)を除去
- Quiet Functionalへ変更。3案を比較し、スレートブルーを採用
- OKLCHの色の正本と、テーマを属性セレクタで出力する仕組み
- トークン逸脱の検出、全テーマのコントラスト検査、ダークとモバイルのaxe

決定:

- 強調の暖色を1つ残す。用途は注意を引く小さな印に限る
- 音楽祭テーマの暖色を、寒色のCoreとの対比として残す

## Phase 2: Core Components

実プロダクトで必要な順に追加する。

- Field系にSelectFieldを追加した(2026-12-12)。仕様は`docs/components/`に置く
- Checkboxは実例が1か所のため保留。2つ目の実例で追加する
- Dialog、Table、Tabsは実プロダクトでの必要性を確認してから追加する
- fes-panicで基盤にない部品を作った(Issue #4)。どれも1つ目の実例として記録し、2つ目のプロダクトで同じ必要が出たら、その実装を出発点にする
  - 選択カード: 説明付きのラジオボタン。ラベルの`::before`でカード全体を押せるようにする
  - 開閉: `details`と`summary`
  - Checkbox: ネイティブ、`accent-color`、44pxの押せる範囲。買い物メモに続く実例だが、別のプロダクトでの実例はまだない
  - Tabs: Radix Tabs(手動で切り替え)、下線で選択を示す
  - 文字のボタン: 下線付きの戻る操作。Buttonのvariantにするか、リンクで足りるかを2つ目の実例で決める
- 状態とアクセシビリティ仕様
- 主要パターンとカタログ
- 実スクリーンリーダーと実機検証

## Phase 3: Distribution

Registryと生成済みCSSによる配布を実装した(2026-12-13)。手順は`docs/distribution/`。

- Tailwindなしのshadcn Registry(部品、テーマ、資料、Skill)
- React以外向けの生成済みCSS
- 導入した版の記録(`shimana-ui.lock.json`)、更新、還元の運用
- `design-system-setup` Skillと、独立したサンプルへの導入検証(ViteのReact、HTML)

残り:

- GitHubへのpushと最初のタグ。実際のURLでの導入確認
- Next.js、Astro、非公開リポジトリでの導入確認
- Starlight文書サイトの判断
- 必要な場合だけnpm配布

## Phase 4: Design Harness

- `check:tokens`の誤検出と見逃しを実データで評価し、範囲を広げるか決める
- 導入先で`check:tokens`を使えるようにするか決める
- ビジュアル回帰の対象を限定して導入する
- Agent SkillsとDESIGN.mdの実利用評価
- Storybookの再評価

## Phase 5: Product Validation

- 実際の個人開発へ適用する
- 通常のAI実装とハーネス利用時を同条件で比較する
- 逸脱数、a11y問題、修正回数、時間、人間評価を記録する
- 効果が確認できた仕組みだけ残す
