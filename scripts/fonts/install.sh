#!/usr/bin/env bash
# Install each brand's licensed fonts (projects/<brand>/brand/fonts/*) as system fonts, so every HTML render
# and the motion renderer use the real typeface instead of a fallback. Trial fonts (fonts/trial/) are skipped.
# Fonts are never committed: brand/fonts/ is gitignored (this repo is public). Get them from the private source first.
set -euo pipefail
root="$(cd "$(dirname "$0")/../.." && pwd)"
dest="${HOME}/.local/share/fonts/design-studio"
mkdir -p "$dest"
n=0
for dir in "$root"/projects/*/brand/fonts; do
  [ -d "$dir" ] || continue
  for f in "$dir"/*.otf "$dir"/*.ttf "$dir"/*.woff "$dir"/*.woff2; do
    [ -f "$f" ] || continue
    cp "$f" "$dest/"; n=$((n+1))
  done
done
fc-cache -f >/dev/null 2>&1 || true
echo "installed $n font files into $dest"
fc-list | grep -i -v trial | grep -i -E "$(ls "$root"/projects | tr '\n' '|' | sed 's/|$//')|repro" | sed 's#^.*/##' | sort -u || true
