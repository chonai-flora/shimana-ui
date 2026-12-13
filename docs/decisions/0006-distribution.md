# 0006 外部プロジェクトへの配布

状態: 採用(2026-12-13)。0002の「Registryは設計候補に留める」を置き換える。

## 背景と課題

複数の個人開発で、トークン、部品、設計資料、Agent Skillsを再利用したい。npmで公開する段階ではなく、独自CLIやパッケージ管理の仕組みも維持したくない。導入した版を記録し、更新と還元の方法を決める必要がある。

## 検証したこと(shadcn 4.24.1)

- `shadcn build`は`registry.json`から`public/r/*.json`を作る。Tailwindは不要。
- 導入先の`components.json`は`tailwind.config`と`tailwind.css`が空でも`add`できる。`components.json`がないと作成を求められる。
- `registry:file`の`target`に`~/`を付けると、プロジェクト直下からのパスになる。`.agents/`や`.claude/`、Markdown、CSSも置ける。
- 依存パッケージは、npmでは`^`付き、bunでは指定した版のまま`package.json`へ追加される。
- ファイル先頭のコメントは削除される。理由のコメントは宣言の直前に置く。
- `tsconfig.json`がないプロジェクトでは`add`が失敗する。
- 名前空間のURLにローカルのパスを使うと、依存先は解決されるが、`add @shimana/x`の形は動かない。

## 採用

- 正本はGitHubのリポジトリ。版はgitのタグとコミットSHAで表す。
- 部品、テーマ、設計資料、導入先で使うSkillは、shadcnのRegistryで配る。名前空間は`@shimana`、URLはコミットSHAで固定したraw.githubusercontent.com。
- React以外の利用先には、vanilla-extractから生成したCSS(`public/css/tokens.css`、`base.css`)を配る。テーマは`data-theme`の属性セレクタで切り替える。
- `tsconfig.json`がない利用先は、Registry JSONの内容をPythonで書き出す。手順は文書に書き、CLIにはしない。
- 導入した版は導入先の`shimana-ui.lock.json`に記録する。
- 導入、更新、還元は`design-system-setup` Skillが進める。Skillは正本のクローンからホームへシンボリックリンクで置く。
- 還元はGitHub Issueに1本化し、新しい部品は2つ目のプロダクトで正本へ移す。

## 採らなかったもの

- npmパッケージ: vanilla-extractのビルド済み出力、`exports`、公開と版の管理が必要になる。利用先が増えて、ソースを所有しない導入の需要が出たら再検討する。
- git submoduleとsubtree: 導入先にリポジトリ全体が入り、Skillや資料の置き場所を合わせられない。
- Claude Codeのplugin marketplace: Claude Codeでは使えるがCodexと共有できない。シンボリックリンクなら両方に同じSkillを置ける。
- 独自CLI: Registry、git、Pythonの数行で足りている。

## デメリット

- 導入先のファイルを手元で変えると、更新の`--overwrite`で消える。lockの`localChanges`と`git diff`で確認する運用に頼る。
- Vite以外(Next.js、Astro)と非公開リポジトリは未検証。
- Skillを`.agents/`と`.claude/`に同じ内容で置くため、導入先では2か所になる。
- 配布物(`public/`)はソースから生成してコミットする。`check:dist`で古さを検出する。

## 再検討条件

- 導入先が3つ以上になり、手元の変更の再適用が負担になった時
- React以外の利用先で部品の見た目が必要になった時(クラス名の安定したCSSを配る)
- shadcnのRegistryの仕様が変わり、`registry:file`や名前空間が使えなくなった時
