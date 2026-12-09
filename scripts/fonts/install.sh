#!/usr/bin/env bash
# Install each brand's licensed fonts (projects/<brand>/brand/fonts/*) as system fonts, so every HTML render
# and the motion renderer use the real typeface instead of a fallback. Trial fonts (fonts/trial/) are skipped.
# Fonts are never committed here: brand/fonts/ is gitignored (this repo is public). The source of truth is the private
# sibling repo <brand>-brand-private (fonts/ at its root), synced in automatically when it's cloned next to this repo.
set -euo pipefail
root="$(cd "$(dirname "$0")/../.." && pwd)"
dest="${HOME}/.local/share/fonts/design-studio"
mkdir -p "$dest"
# Private source: a sibling repo <brand>-brand-private with fonts/ (and fonts/trial/), cloned next to design-studio.
for proj in "$root"/projects/*/; do
  brand="$(basename "$proj")"
  priv="$(dirname "$root")/${brand}-brand-private/fonts"
  if [ -d "$priv" ]; then
    mkdir -p "$proj/brand/fonts"
    cp -R "$priv"/. "$proj/brand/fonts/"
    echo "synced fonts for $brand from ${brand}-brand-private"
  fi
done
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
