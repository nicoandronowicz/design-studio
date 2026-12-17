#!/usr/bin/env bash
# Install each brand's licensed fonts (projects/<brand>/brand/fonts/*) as system fonts, so every HTML render
# and the motion renderer use the real typeface instead of a fallback. Trial fonts (fonts/trial/) are skipped.
# Fonts are never committed here: brand/fonts/ is gitignored (this repo is public). The source of truth is the private
# repo Aerolab/brand-assets-private, synced in automatically when it's cloned next to this repo.
set -euo pipefail
root="$(cd "$(dirname "$0")/../.." && pwd)"
dest="${HOME}/.local/share/fonts/design-studio"
mkdir -p "$dest"
# Private source, cloned next to design-studio: Aerolab/brand-assets-private (<brand>/fonts/) or a per-brand <brand>-brand-private (fonts/).
for proj in "$root"/projects/*/; do
  brand="$(basename "$proj")"
  for priv in "$(dirname "$root")/brand-assets-private/${brand}/fonts" "$(dirname "$root")/${brand}-brand-private/fonts"; do
    if [ -d "$priv" ]; then
      mkdir -p "$proj/brand/fonts"
      cp -R "$priv"/. "$proj/brand/fonts/"
      echo "synced fonts for $brand from ${priv#$(dirname "$root")/}"
      break
    fi
  done
done
n=0
for dir in "$root"/projects/*/brand/fonts; do
  [ -d "$dir" ] || continue
  for f in "$dir"/*.otf "$dir"/*.ttf "$dir"/*.woff "$dir"/*.woff2; do
    [ -f "$f" ] || continue
    cp "$f" "$dest/"; n=$((n+1))
  done
done
# JetBrains Mono is open source (OFL) and used for mono labels by several deliveries. Install it from npm when missing.
if ! fc-list | grep -qi "JetBrains Mono"; then
  tmp="$(mktemp -d)"
  if (cd "$tmp" && npm pack --silent @fontsource/jetbrains-mono@5.1.1 >/dev/null 2>&1 && tar xzf fontsource-jetbrains-mono-*.tgz); then
    for w in 400 500; do cp "$tmp/package/files/jetbrains-mono-latin-$w-normal.woff2" "$dest/" 2>/dev/null && n=$((n+1)); done
    echo "installed JetBrains Mono (OFL) from npm"
  else
    echo "JetBrains Mono missing and npm unavailable: mono labels will fall back"
  fi
  rm -rf "$tmp"
fi
fc-cache -f >/dev/null 2>&1 || true
echo "installed $n font files into $dest"
fc-list | grep -i -v trial | grep -i -E "$(ls "$root"/projects | tr '\n' '|' | sed 's/|$//')|repro" | sed 's#^.*/##' | sort -u || true
