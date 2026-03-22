#!/bin/bash
set -euo pipefail

# Generate Hald CLUTs for each theme using lutgen
# CLUTs are used to color-grade wallpapers to match theme palettes

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
THEMES_DIR="$SCRIPT_DIR/../themes"
CLUT_DIR="$SCRIPT_DIR/cluts"

mkdir -p "$CLUT_DIR"

declare -A THEME_LUM
# Photography themes: lighter grading
THEME_LUM[horizon-dark]=0.65
THEME_LUM[horizon-light]=0.70
THEME_LUM[moss-dark]=0.65
THEME_LUM[moss-light]=0.70
THEME_LUM[carbon-dark]=0.65
THEME_LUM[carbon-light]=0.70
# Abstract themes: heavier grading
THEME_LUM[lattice-dark]=0.40
THEME_LUM[lattice-light]=0.45

for theme_dir in "$THEMES_DIR"/*/; do
  name=$(basename "$theme_dir")
  toml="$theme_dir/colors.toml"
  [ -f "$toml" ] || continue

  lum=${THEME_LUM[$name]:-0.65}

  # Extract hex colors from colors.toml (all unique hex values)
  colors=$(grep -oP '"#\K[A-Fa-f0-9]{6}' "$toml" | sort -u | sed 's/^/#/' | tr '\n' ' ')

  echo "Generating CLUT for $name (lum=$lum)..."
  lutgen generate \
    -o "$CLUT_DIR/${name}.png" \
    -P -L "$lum" \
    -l 8 \
    -- $colors

  echo "  → $CLUT_DIR/${name}.png"
done

echo "Done. CLUTs saved to $CLUT_DIR/"
echo "Apply to wallpapers: lutgen apply <wallpaper.jpg> --hald-clut $CLUT_DIR/<theme>.png -o <output.jpg>"
