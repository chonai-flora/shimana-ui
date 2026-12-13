---
name: design-system-setup
description: shimana-uiのデザインシステムを新規・既存のプロジェクトへ導入する、導入済みの版を更新する、プロダクトで見つけた改善点を正本へ報告する時に使う。「shimana-uiを導入して」「デザインシステムを入れて」「shimana-uiを更新して」「改善点を報告して」などで使う。
---

# design-system-setup

手順の詳細と理由は正本の`docs/distribution/README.md`にある。ここでは作業順と判断だけを扱う。

## 前提

- 正本(UPSTREAM)はこのSkillのクローン元のリポジトリ。`realpath`でこのファイルの2つ上のディレクトリを求める。
- 導入先では、作業前に`git status`で未コミットの変更がないことを確かめる。あれば止めて利用者に確認する。
- 次の操作は利用者の確認を得てから行う: 依存の追加、既存のスタイルや設定の上書き、GitHubへのIssueの作成。
- `OWNER/shimana-ui`は`git -C UPSTREAM remote get-url origin`から求める。

## 版を決める

1. `git -C UPSTREAM fetch --tags`のあと、指定がなければ最新のタグを使う。タグがなければ`main`の先頭を使う。
2. `COMMIT=$(git -C UPSTREAM rev-list -n 1 <版>)`。
3. `git -C UPSTREAM branch -r --contains $COMMIT`が空なら、そのコミットはGitHubにない。ローカルの手順(docs/distribution/README.mdの「pushしていない版を使う」)に切り替え、そのことを利用者に伝える。

## 導入

1. 導入先を調べる: `package.json`と`tsconfig.json`の有無、React、バンドラー(Vite、Next.js、Astroなど)、Tailwindや既存のUIライブラリ、既存のCSS変数とグローバルCSS。
2. 経路を選ぶ。
   - ReactとTypeScript: shadcnで`@shimana/theme`、必要な部品、`@shimana/guidelines`、`@shimana/agent-skills`を入れる。部品は使う分だけ入れる。
   - TypeScriptだがReactではない: shadcnで`@shimana/css`、`@shimana/guidelines`、`@shimana/agent-skills`を入れる。
   - それ以外: registry JSONの`files[].content`を`files[].target`へ書き出す(`~/`はプロジェクト直下)。
3. shadcnを使う場合、`components.json`がなければ`templates/components.json`から作る。あれば`registries`に`@shimana`を足すだけにし、ほかの設定は変えない。URLの`COMMIT`は40桁のSHAにする。
4. `bunx shadcn@4.24.1 add @shimana/<item> ... --yes`を実行する。既存のファイルと衝突したら上書きせず、差分を利用者に見せる。
5. Reactの場合: Viteなら`vite.config`へ`vanillaExtractPlugin()`を足す。エントリで`@fontsource-variable/noto-sans-jp/wght.css`、`./shimana-ui/theme/themes.css`、`./shimana-ui/theme/global.css`の順にimportする。Vite以外はvanilla-extractの公式の統合を使う。
6. 既存プロジェクトのグローバルCSSと衝突する場合は、`global.css`(CSSでは`base.css`)を入れず、トークンだけで始める選択肢を示す。
7. ルートに`DESIGN.md`がなければ`templates/DESIGN.md`から作る。あれば先頭に基盤への参照を足す。
8. `AGENTS.md`に`templates/AGENTS.snippet.md`を追記する。`CLAUDE.md`があり`AGENTS.md`を読み込んでいなければ、`@AGENTS.md`を足す。
9. `shimana-ui.lock.json`を`templates/shimana-ui.lock.json`の形で書く。`localChanges`は空配列で始める。
10. ビルドし、主要な画面をライトとダーク、320px幅で確認する。

## 更新

1. lockの`commit`から新しい版までの変更を読む: `UPSTREAM/CHANGELOG.md`、`git -C UPSTREAM log --oneline <旧>..<新>`、`git -C UPSTREAM diff --stat <旧> <新> -- src docs skills public`。
2. 破壊的変更と、lockの`localChanges`に重なる変更を利用者に伝える。
3. `components.json`のURLのSHAを新しい版に変え、lockの`items`を`--overwrite`付きで入れ直す。
4. `git diff`で`localChanges`の変更が消えていないか確認し、必要なものを戻す。正本に取り込まれた変更はlockから消す。
5. lockの`version`、`commit`、`updatedAt`を更新し、ビルドと表示を確認する。

## 還元

1. lockの`localChanges`と、導入先のファイルと正本の版の差分を集める。正本側の内容は`git -C UPSTREAM show <commit>:public/r/<item>.json`の`files[].content`と比べる。
2. `UPSTREAM/docs/distribution/feedback.md`の分類に従って振り分ける。プロダクト固有の判断は導入先の`DESIGN.md`に残す。
3. 正本へ送るものは`UPSTREAM/.github/ISSUE_TEMPLATE/feedback.md`の形で下書きし、利用者に見せる。承認後に`gh issue create`で作る。`gh`がなければ下書きを渡す。
4. 報告した項目は、lockの`upstream`にIssueのURLを書く。
