#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
DEST="$HOME/.config/omarchy/themes"
mkdir -p "$DEST"

THEMES=(lattice-dark lattice-light horizon-dark horizon-light moss-dark moss-light carbon-dark carbon-light)

for name in "${THEMES[@]}"; do
  if [ -d "$SCRIPT_DIR/themes/$name" ]; then
    cp -r "$SCRIPT_DIR/themes/$name" "$DEST/$name"
  fi
done

echo "Installed ${#THEMES[@]} themes: ${THEMES[*]}"
echo "Run: omarchy-theme-set <theme-name> to activate"
