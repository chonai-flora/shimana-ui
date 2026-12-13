# 導入と更新

shimana-uiを別のプロダクトへ導入し、版を記録して更新する手順です。正本はGitHubのリポジトリで、配布にはshadcnのRegistry、git、生成済みCSSを使います。独自のCLIやnpmパッケージは使いません。判断の理由は`docs/decisions/0006-distribution.md`にあります。

以下の`OWNER`はGitHubのユーザー名、`COMMIT`は導入する版の40桁のコミットSHAに置き換えます。

## 配布するもの

| 資産 | Registryの項目 | 導入先 |
| --- | --- | --- |
| テーマ契約、色、テーマ、グローバルCSS(vanilla-extract)、コントラスト検査 | `theme` | `src/shimana-ui/theme/` |
| Button、Field、Switch | `button`、`field`、`switch` | `src/shimana-ui/ui/` |
| 生成済みCSS(React以外向け) | `css` | `src/shimana-ui/css/` |
| DESIGN.mdと設計資料 | `guidelines` | `docs/shimana-ui/` |
| 設計とレビューのSkill | `agent-skills` | `.agents/skills/`(Codex)、`.claude/skills/`(Claude Code) |
| 導入、更新、還元のSkill | なし | 利用者のホームに1回だけ置く |

部品は`theme`に、`agent-skills`は`guidelines`に依存し、依存先も一緒に入ります。項目の定義は`registry.json`、配布物は`public/r/`と`public/css/`です。

## 準備(1台につき1回)

正本をクローンし、`design-system-setup` Skillをホームに置きます。シンボリックリンクにすると、`git pull`でSkillも新しくなります。

```bash
git clone https://github.com/OWNER/shimana-ui.git ~/src/shimana-ui
mkdir -p ~/.claude/skills ~/.agents/skills
ln -s ~/src/shimana-ui/skills/design-system-setup ~/.claude/skills/design-system-setup
ln -s ~/src/shimana-ui/skills/design-system-setup ~/.agents/skills/design-system-setup
```

以後は導入先のプロジェクトで、Claude CodeやCodexに「shimana-uiを導入して」と頼めば、Skillが以下の手順を進めます。手作業で行う場合も手順は同じです。

## 導入する

### ReactとVite

1. `components.json`を用意します。ない場合は`skills/design-system-setup/templates/components.json`をコピーします。Tailwindの設定は空のままで動きます。すでにshadcnを使っている場合は、`registries`に`@shimana`を足すだけにします。

   ```json
   "registries": {
     "@shimana": "https://raw.githubusercontent.com/OWNER/shimana-ui/COMMIT/public/r/{name}.json"
   }
   ```

   名前空間は`@shimana`に固定します。部品が依存先を`@shimana/theme`の名前で参照するためです。

2. 必要な項目を入れます。依存パッケージも追加されます。

   ```bash
   bunx shadcn@4.24.1 add @shimana/button @shimana/field @shimana/guidelines @shimana/agent-skills --yes
   ```

3. `vite.config.ts`にvanilla-extractを足します。Registryは設定ファイルを変更できないため、ここは手で編集します。

   ```ts
   import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";

   export default defineConfig({ plugins: [react(), vanillaExtractPlugin()] });
   ```

4. エントリでフォントとテーマを読み込みます。

   ```ts
   import "@fontsource-variable/noto-sans-jp/wght.css";
   import "./shimana-ui/theme/themes.css";
   import "./shimana-ui/theme/global.css";
   ```

5. ダークは`<html data-theme="dark">`で切り替えます。属性がなければライトです。
6. `skills/design-system-setup/templates/`から`DESIGN.md`、`AGENTS.md`への追記、`shimana-ui.lock.json`を作ります。

プロダクトだけの色が必要な場合は、`docs/foundations/design-tokens.md`の「プロダクトテーマを作る」に従い、導入先でテーマを定義して`bun src/shimana-ui/theme/check-contrast.mjs`で検査します。

既存プロジェクトで`global.css`が既存のグローバルCSSと衝突する場合は、`global.css`を読み込まずに始めます。部品はCSS変数があれば表示できます。

Next.jsなどVite以外のReactでは、vanilla-extractの公式の統合を使います。この組み合わせはまだ検証していません。

### Reactを使わないプロジェクト

CSS変数`--shimana-*`と`data-theme`だけを使います。部品のクラス名は配布しません。

TypeScriptのプロジェクト(`package.json`と`tsconfig.json`がある)では、shadcnで入れられます。

```bash
bunx shadcn@4.24.1 add @shimana/css @shimana/guidelines @shimana/agent-skills --yes
```

shadcnは`tsconfig.json`がないと動きません。それ以外のプロジェクトでは、Registryの JSON に含まれる内容を書き出します。`~/`はプロジェクト直下です。

```bash
python3 - <<'PY'
import json, pathlib, urllib.request
base = "https://raw.githubusercontent.com/OWNER/shimana-ui/COMMIT/public/r"
for name in ["css", "guidelines", "agent-skills"]:
    item = json.load(urllib.request.urlopen(f"{base}/{name}.json"))
    for file in item["files"]:
        path = pathlib.Path(file["target"].removeprefix("~/"))
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(file["content"])
PY
```

HTMLでは`tokens.css`、必要なら`base.css`を読み込みます。`base.css`は本文の文字、背景、フォーカス表示などを要素に直接当てます。フォントはNoto Sans JPを別に読み込むか、`--shimana-font-sans`の代替フォントで表示します。

```html
<html lang="ja" data-theme="dark">
  <head>
    <link rel="stylesheet" href="src/shimana-ui/css/tokens.css">
    <link rel="stylesheet" href="src/shimana-ui/css/base.css">
  </head>
```

`raw.githubusercontent.com`はCSSを`text/plain`で返すため、そのURLを`<link>`で直接読み込むことはできません。必ずプロジェクトへコピーします。

### 非公開リポジトリ

`raw.githubusercontent.com`へのリクエストにトークンを付けます。shadcnは環境変数を展開します。この設定はまだ検証していません。

```json
"@shimana": {
  "url": "https://raw.githubusercontent.com/OWNER/shimana-ui/COMMIT/public/r/{name}.json",
  "headers": { "Authorization": "Bearer ${GITHUB_TOKEN}" }
}
```

### pushしていない版を使う

正本のローカルの変更を試す場合や、オフラインの場合です。版をスナップショットとして書き出し、JSONのパスで指定します。

```bash
SNAP=$(mktemp -d)
git -C ~/src/shimana-ui archive COMMIT public/r | tar -x -C "$SNAP"
```

`components.json`の`@shimana`を`"$SNAP/public/r/{name}.json"`の絶対パスにし、`bunx shadcn@4.24.1 add "$SNAP/public/r/button.json"`のようにファイルを指定します。依存先は名前空間から解決されます。`add @shimana/button`の形はローカルのパスでは動きません。導入後は`components.json`をGitHubのURLに戻します。

## 版を記録する

導入先には2か所に版が残ります。

- `components.json`の`@shimana`のURL: 次に`shadcn add`した時に取得する版
- `shimana-ui.lock.json`: 実際に導入した版、項目、手元での変更

```json
{
  "source": "https://github.com/OWNER/shimana-ui",
  "version": "v0.1.0",
  "commit": "COMMIT",
  "updatedAt": "2026-12-13",
  "method": "shadcn",
  "items": ["theme", "button", "field", "guidelines", "agent-skills"],
  "localChanges": []
}
```

`method`は`shadcn`か`copy`です。`localChanges`には、導入したファイルを手元で変えた時に`path`、`reason`、`upstream`(`未報告`、IssueのURL、`不要`のいずれか)を書きます。更新時に上書きされた変更を見つけるためと、正本への還元を漏らさないためです。

依存パッケージは`bunx`で実行すると、Registryで指定した版のまま`package.json`に入ります。

## 更新する

導入先で「shimana-uiを更新して」と頼むか、次の順に行います。

1. 変更を読む: 正本の`CHANGELOG.md`と、`git log --oneline 旧COMMIT..新COMMIT`。
2. `components.json`のURLのSHAを新しい版に変える。
3. lockの`items`を上書きで入れ直す。

   ```bash
   bunx shadcn@4.24.1 add @shimana/theme @shimana/button --overwrite --yes
   ```

4. `git diff`を読み、`localChanges`の変更が消えていたら戻す。正本に取り込まれた変更はlockから消す。
5. lockの`version`、`commit`、`updatedAt`を書き換え、ビルドと表示を確認する。

`--overwrite`は手元の変更を確認なしで上書きします。必ずコミット済みの状態で実行し、差分で確認します。

## リリースする(正本側)

1. 変更し、`bun run build:dist`で`public/`の配布物を作り直す。
2. `bun run build`、`bun run check`、`bun run test:e2e`を通す。`check:dist`は配布物が古いと失敗します。
3. `bun run verify:install`で、独立したサンプルへの導入を確かめる。
4. `CHANGELOG.md`に変更を書き、`package.json`の`version`を上げる。
5. コミットし、`v0.2.0`の形でタグを付けてpushする。

版の上げ方:

- 0.x の間は、CSS変数の名前、`data-theme`の値、部品のprops、導入先のパスを変える場合に`MINOR`を上げ、`CHANGELOG.md`の「破壊的変更」に移行手順を書く。
- それ以外は`PATCH`。

## 検証

`bun run verify:install`は、`examples/`の2つのサンプルを一時ディレクトリへコピーし、`public/`をHTTPで配信して、GitHubから取得する場合と同じ形で導入します。

- `examples/react-vite`: shadcnで部品、資料、Skillを入れ、型検査とビルドを行い、生成されたCSSにテーマが含まれることを確かめる
- `examples/static-html`: Python の手順でCSS、資料、Skillを書き出し、HTMLから読み込めることを確かめる

一時ディレクトリへコピーするのは、正本の`node_modules`を誤って解決しないようにするためです。

## npmパッケージにする時

`src/theme`と`src/ui`はアプリに依存しておらず、`public/css`は単独で使えます。npmで配布する場合は、`package.json`の`exports`にこれらを追加し、vanilla-extractのビルド済み出力を作ります。lockの`method`に`npm`を足し、同じ`version`で記録します。
