#!/bin/bash
set -euo pipefail

DEST="$HOME/.config/omarchy/themes"
THEMES=(lattice-dark lattice-light horizon-dark horizon-light moss-dark moss-light carbon-dark carbon-light)

for name in "${THEMES[@]}"; do
  rm -rf "$DEST/$name"
done

echo "Removed ${#THEMES[@]} themes: ${THEMES[*]}"
