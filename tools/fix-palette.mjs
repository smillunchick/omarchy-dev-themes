/**
 * fix-palette.mjs — Automatically fix palette contrast and delta-E failures
 *
 * Fix policy:
 * 1. color0 on dark themes: ACCEPT as-is (ANSI black is near-background by design)
 * 2. color8 (bright black/comments): lighten/darken until AAA (7:1)
 * 3. Light-theme ANSI colors failing AA: shift lightness until AA (4.5:1)
 * 4. Delta-E < 5.0 pairs: adjust BRIGHT variant (color8-15) to increase separation
 *
 * Approach: adjust OKLCH lightness while preserving hue and chroma.
 */

import {
  wcagContrast,
  differenceCiede2000,
  parse,
  formatHex,
  converter,
} from 'culori';
import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join } from 'path';

const THEMES_DIR = join(import.meta.dirname, '..', 'themes');
const AA = 4.5;
const AAA = 7.0;
const MIN_DELTA_E = 5.0;

const AAA_KEYS = ['foreground', 'color7', 'color8', 'color15'];

// Dark theme backgrounds — color0 is ACCEPTED as-is on these
const DARK_BACKGROUNDS = new Set(['#131520', '#1C1E26', '#1A1F16', '#161616']);

const toOklch = converter('oklch');
const deltaE = differenceCiede2000();

function isDarkBg(bgHex) {
  return DARK_BACKGROUNDS.has(bgHex);
}

/**
 * Adjust a color's OKLCH lightness until it meets the contrast target against bg.
 * Returns the new hex string.
 *
 * Strategy: binary search between current L and the extreme L value in the
 * correct direction. Find the L closest to the original that still passes.
 *
 * On dark backgrounds: increase L (lighten foreground)
 * On light backgrounds: decrease L (darken foreground)
 */
function adjustLightnessForContrast(fgHex, bgHex, targetRatio) {
  const currentRatio = wcagContrast(fgHex, bgHex);
  if (currentRatio >= targetRatio) return fgHex;

  const fg = toOklch(parse(fgHex));
  if (!fg) return fgHex;

  const dark = isDarkBg(bgHex);

  // passL = extreme end guaranteed to pass (or at least have max contrast)
  // failL = original L (known to fail)
  const failL = fg.l;
  const passL = dark ? 1.0 : 0.0;

  // Verify the extreme actually passes
  const extremeHex = formatHex({ ...fg, l: passL });
  const extremeRatio = wcagContrast(extremeHex, bgHex);
  if (extremeRatio < targetRatio) {
    // Even the extreme doesn't pass — return the extreme as best effort
    return extremeHex;
  }

  // Binary search: find the L closest to failL (original) that still passes
  let lo = Math.min(failL, passL);
  let hi = Math.max(failL, passL);

  for (let i = 0; i < 64; i++) {
    const mid = (lo + hi) / 2;
    const candidate = { ...fg, l: mid };
    const hex = formatHex(candidate);
    const ratio = wcagContrast(hex, bgHex);

    if (ratio >= targetRatio) {
      // mid passes — try to get closer to original
      if (dark) {
        // On dark, we're increasing L. mid passes, so try lower (closer to original)
        hi = mid;
      } else {
        // On light, we're decreasing L. mid passes, so try higher (closer to original)
        lo = mid;
      }
    } else {
      // mid fails — need to go further from original
      if (dark) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
  }

  // The passing boundary:
  // dark: hi is the minimum L that passes (closest to original from above)
  // light: lo is the maximum L that passes (closest to original from below)
  const finalL = dark ? hi : lo;
  const result = { ...fg, l: finalL };
  return formatHex(result);
}

/**
 * Adjust the bright variant's lightness to achieve delta-E >= MIN_DELTA_E
 * compared to the regular variant. Always push the bright variant further
 * from the regular variant in lightness.
 *
 * On dark themes: make bright lighter (increase L)
 * On light themes: make bright darker (decrease L)
 */
function adjustDeltaE(regularHex, brightHex, bgHex, minDE) {
  const currentDE = deltaE(parse(regularHex), parse(brightHex));
  if (currentDE >= minDE) return brightHex;

  const bright = toOklch(parse(brightHex));
  if (!bright) return brightHex;

  const dark = isDarkBg(bgHex);

  // Binary search for the minimum adjustment that achieves the target delta-E
  // On dark: push L higher; on light: push L lower
  let lo = 0;        // minimum adjustment (no change)
  let hi = 0.30;     // maximum adjustment magnitude

  for (let i = 0; i < 64; i++) {
    const mid = (lo + hi) / 2;
    const direction = dark ? 1 : -1;
    const newL = Math.max(0, Math.min(1, bright.l + direction * mid));
    const candidate = { ...bright, l: newL };
    const hex = formatHex(candidate);
    const de = deltaE(parse(regularHex), parse(hex));

    if (de >= minDE) {
      hi = mid; // Less adjustment needed
    } else {
      lo = mid; // More adjustment needed
    }
  }

  const direction = dark ? 1 : -1;
  const finalL = Math.max(0, Math.min(1, bright.l + direction * hi));
  const result = { ...bright, l: finalL };
  return formatHex(result);
}

function parseToml(text) {
  const result = {};
  for (const line of text.split('\n')) {
    const match = line.match(/^(\w+)\s*=\s*"([^"]+)"/);
    if (match) result[match[1]] = match[2];
  }
  return result;
}

function writeToml(filePath, originalText, colors) {
  let output = originalText;
  for (const [key, value] of Object.entries(colors)) {
    const regex = new RegExp(`^(${key}\\s*=\\s*")([^"]+)(")`, 'm');
    output = output.replace(regex, `$1${value}$3`);
  }
  writeFileSync(filePath, output);
}

// Keys we must not change
const IMMUTABLE_KEYS = new Set([
  'accent', 'cursor',
  'foreground', 'background',
  'selection_foreground', 'selection_background',
]);

// Main
const themeDirs = readdirSync(THEMES_DIR, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => d.name)
  .sort();

let totalFixes = 0;

for (const dir of themeDirs) {
  const tomlPath = join(THEMES_DIR, dir, 'colors.toml');
  let text;
  try { text = readFileSync(tomlPath, 'utf8'); } catch { continue; }

  const colors = parseToml(text);
  const bg = colors.background;
  const dark = isDarkBg(bg);
  const fixes = {};

  console.log(`\n=== ${dir} ===`);

  // --- Pass 1: Fix contrast failures ---
  const colorKeys = ['foreground', 'accent',
    ...Array.from({ length: 16 }, (_, i) => `color${i}`)];

  for (const key of colorKeys) {
    if (!colors[key]) continue;
    if (IMMUTABLE_KEYS.has(key)) continue;

    // Skip color0 on dark themes
    if (key === 'color0' && dark) {
      console.log(`  skip ${key}: dark theme color0 accepted`);
      continue;
    }

    const ratio = wcagContrast(colors[key], bg);
    const target = AAA_KEYS.includes(key) ? AAA : AA;

    if (ratio < target) {
      const fixed = adjustLightnessForContrast(colors[key], bg, target);
      const newRatio = wcagContrast(fixed, bg);
      console.log(`  fix ${key}: ${colors[key]} -> ${fixed.toUpperCase()} (${ratio.toFixed(2)} -> ${newRatio.toFixed(2)}, need ${target})`);
      fixes[key] = fixed.toUpperCase();
      totalFixes++;
    }
  }

  // --- Pass 2: Fix delta-E failures ---
  for (let i = 0; i < 8; i++) {
    const regKey = `color${i}`;
    const brightKey = `color${i + 8}`;
    const regular = fixes[regKey] || colors[regKey];
    const bright = fixes[brightKey] || colors[brightKey];
    if (!regular || !bright) continue;

    const de = deltaE(parse(regular), parse(bright));
    if (de < MIN_DELTA_E) {
      let fixed = adjustDeltaE(regular, bright, bg, MIN_DELTA_E);

      // Verify the fixed bright still passes its contrast target
      const brightTarget = AAA_KEYS.includes(brightKey) ? AAA : AA;
      const fixedRatio = wcagContrast(fixed, bg);
      if (fixedRatio < brightTarget) {
        fixed = adjustLightnessForContrast(fixed, bg, brightTarget);
      }

      const finalDE = deltaE(parse(regular), parse(fixed));
      const finalRatio = wcagContrast(fixed, bg);

      console.log(`  fix ${brightKey} (dE): ${colors[brightKey]} -> ${fixed.toUpperCase()} (dE ${de.toFixed(2)} -> ${finalDE.toFixed(2)}, contrast ${finalRatio.toFixed(2)})`);
      fixes[brightKey] = fixed.toUpperCase();
      totalFixes++;
    }
  }

  // Apply fixes
  if (Object.keys(fixes).length > 0) {
    const updated = { ...colors, ...fixes };
    writeToml(tomlPath, text, updated);
    console.log(`  -> Wrote ${Object.keys(fixes).length} fixes`);
  } else {
    console.log('  (no fixes needed)');
  }
}

console.log(`\n--- Total fixes applied: ${totalFixes} ---`);
