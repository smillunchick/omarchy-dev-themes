# Omarchy Dev Themes

8 opinionated, developer-centric themes for [Omarchy](https://github.com/basecamp/omarchy). Four conceptual pairs, each with a dark and light variant. 80 curated wallpapers, WCAG contrast-verified palettes, gradient Hyprland borders.

## Lattice

Computational geometry — purple to electric cyan.

| Dark | Light |
|:----:|:-----:|
| ![Lattice Dark](themes/lattice-dark/preview.png) | ![Lattice Light](themes/lattice-light/preview.png) |

## Horizon

Golden hour — sunset pinks through peach to cool cyan.

| Dark | Light |
|:----:|:-----:|
| ![Horizon Dark](themes/horizon-dark/preview.png) | ![Horizon Light](themes/horizon-light/preview.png) |

## Moss

Forest floor — green-dominant with bark browns and berry reds.

| Dark | Light |
|:----:|:-----:|
| ![Moss Dark](themes/moss-dark/preview.png) | ![Moss Light](themes/moss-light/preview.png) |

## Carbon

Industrial design — neutral gray backbone with vivid categorical accents.

| Dark | Light |
|:----:|:-----:|
| ![Carbon Dark](themes/carbon-dark/preview.png) | ![Carbon Light](themes/carbon-light/preview.png) |

## Install

```bash
git clone https://github.com/smillunchick/omarchy-dev-themes.git
cd omarchy-dev-themes
./install.sh
```

Then activate any theme:

```bash
omarchy-theme-set lattice-dark
```

Available themes: `lattice-dark`, `lattice-light`, `horizon-dark`, `horizon-light`, `moss-dark`, `moss-light`, `carbon-dark`, `carbon-light`

## Uninstall

```bash
./uninstall.sh
```

## What's Included

Each theme ships:

- **`colors.toml`** — canonical palette (omarchy auto-generates terminal, waybar, walker, btop configs from this)
- **`hyprland.conf`** — custom gradient border colors
- **`neovim.lua`** — LazyVim colorscheme with palette overrides
- **`vscode.json`** — VS Code theme extension reference
- **`icons.theme`** — Papirus icon variant
- **`backgrounds/`** — 10 curated wallpapers at 2560x1440

## Wallpapers

80 wallpapers curated from [Unsplash](https://unsplash.com) and [Pexels](https://pexels.com), color-graded to each theme's palette using [lutgen](https://github.com/ozwaldorf/lutgen-rs) Oklab Hald CLUTs.

| Theme | Direction |
|-------|-----------|
| Lattice | Voronoi tessellations, mesh networks, geometric wireframes |
| Horizon | Sunset panoramas, golden hour, twilight gradients |
| Moss | Forest macro photography, ferns, lichen, bark |
| Carbon | Data centers, server racks, concrete architecture |

See [wallpapers/SOURCE.md](wallpapers/SOURCE.md) for full attribution.

## Design

- Palettes verified against WCAG AA (4.5:1) for ANSI colors, AAA (7:1) for text/comment colors
- Bright/regular ANSI pairs verified at Delta E >= 5.0 (CIEDE2000) for perceptual distinctness
- `colors.toml` is the single source of truth — omarchy's template engine generates 14+ app configs automatically
- Only hand-crafted files are those omarchy can't auto-generate (gradient borders, Neovim overrides, VS Code references)

## License

Themes: MIT. Wallpapers: see [SOURCE.md](wallpapers/SOURCE.md) for individual licenses.
