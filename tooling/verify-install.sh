#!/usr/bin/env bash
# examples/を一時ディレクトリへコピーし、GitHubから取得する場合と同じ形(HTTPのRegistry)で導入できるか確かめる。
# 正本の中で試すと正本のnode_modulesを解決してしまい、依存の不足を見逃すため外へコピーする。
set -euo pipefail

ROOT=$(cd "$(dirname "$0")/.." && pwd)
WORK=${VERIFY_DIR:-$(mktemp -d)}
PORT=${VERIFY_PORT:-4799}
BASE="http://127.0.0.1:$PORT/registry/r"
SHADCN="shadcn@4.24.1"

mkdir -p "$WORK"
cp -r "$ROOT/public" "$WORK/registry"
python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$WORK" >"$WORK/server.log" 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null || true' EXIT
sleep 1

echo "== React + Vite ($WORK/react)"
rm -rf "$WORK/react"
cp -r "$ROOT/examples/react-vite" "$WORK/react"
cd "$WORK/react"
sed -i "s#https://raw.githubusercontent.com/OWNER/shimana-ui/COMMIT/public/r/{name}.json#$BASE/{name}.json#" components.json
bun install
bunx "$SHADCN" add @shimana/button @shimana/field @shimana/switch @shimana/guidelines @shimana/agent-skills --yes
bun run build
bunx vite build --base /react/dist/ --logLevel error
for path in src/shimana-ui/theme/contract.css.ts docs/shimana-ui/DESIGN.md docs/shimana-ui/docs/components/field.md \
  .agents/skills/shimana-design/SKILL.md .claude/skills/shimana-design-review/SKILL.md; do
  test -f "$path" || { echo "見つからない: $path"; exit 1; }
done
grep -q '"@vanilla-extract/vite-plugin"' package.json
bun src/shimana-ui/theme/check-contrast.mjs >/dev/null
grep -Eq 'data-theme="?dark' dist/assets/*.css

echo "== HTML ($WORK/static)"
rm -rf "$WORK/static"
cp -r "$ROOT/examples/static-html" "$WORK/static"
cd "$WORK/static"
# docs/distribution/README.mdの「Reactを使わないプロジェクト」と同じ手順。変える時は両方を直す。
BASE="$BASE" python3 - <<'PY'
import json, os, pathlib, urllib.request
base = os.environ["BASE"]
for name in ["css", "guidelines", "agent-skills"]:
    item = json.load(urllib.request.urlopen(f"{base}/{name}.json"))
    for file in item["files"]:
        path = pathlib.Path(file["target"].removeprefix("~/"))
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(file["content"])
PY
for path in src/shimana-ui/css/tokens.css src/shimana-ui/css/base.css docs/shimana-ui/README.md .agents/skills/shimana-design/SKILL.md; do
  test -f "$path" || { echo "見つからない: $path"; exit 1; }
done

echo "== 表示"
cd "$ROOT"
VERIFY_URL="http://127.0.0.1:$PORT" VERIFY_DIR="$WORK" bun tooling/verify-install-screens.mjs

echo "導入を確認した: $WORK"
