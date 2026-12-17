#!/bin/bash
# Run from an installed copy. Never change either working tree.
set -euo pipefail
export GIT_TERMINAL_PROMPT=0
game=$1
wiki=$2
out=$3
runner=$(cd "$(dirname "$0")" && pwd)
mkdir -p "$out"
run=$(mktemp -d)
report="$out/$(date +%F).log"
exec >"$report" 2>&1
trap 'code=$?; rm -rf "$run"; echo "종료 코드 $code"; cp "$report" "$out/latest.log"' EXIT
echo "별이 머무는 곳 디자인 검사 $(date)"
git -C "$game" fetch -q origin main codex/vercel-preview
git -C "$wiki" fetch -q origin main
git -C "$wiki" show origin/main:wiki/design/components.md >"$run/components.md"
echo "위키 $(git -C "$wiki" rev-parse origin/main)"
failed=0
for branch in main codex/vercel-preview; do
  sha=$(git -C "$game" rev-parse "origin/$branch")
  echo "=== $branch $sha ==="
  dir="$run/${branch##*/}"
  mkdir "$dir"
  git -C "$game" archive "$sha" | tar -x -C "$dir"
  cd "$dir"
  if ! npm ci --ignore-scripts --include=dev --no-audit --no-fund; then
    echo "의존성 설치 실패"; failed=1; continue
  fi
  if ! npm test >tests.log 2>&1; then
    failed=1
    cp tests.log "$out/$(date +%F)-${branch##*/}-tests.log"
    grep -E '✖|not ok' tests.log || true
  fi
  tail -8 tests.log
  node "$runner/design-report.mjs" "$dir" "$branch" "$run/components.md" || failed=1
  node "$runner/design-browser.mjs" "$dir" || failed=1
  for image in design-*.png; do
    if [ -f "$image" ]; then cp "$image" "$out/$(date +%F)-${branch##*/}-$image"; fi
  done
done
if [ "$failed" = 0 ]; then echo "신규 오류 없음"; else echo "실패 항목 확인 필요"; fi
exit "$failed"
