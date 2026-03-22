import { wcagContrast, differenceCiede2000, parse, formatHex, converter } from 'culori';
import { readFileSync, readdirSync } from 'fs';
import { join, basename } from 'path';

const THEMES_DIR = join(import.meta.dirname, '..', 'themes');
const AA = 4.5;
const AAA = 7.0;
const MIN_DELTA_E = 5.0;

// AAA targets: foreground, color7 (white), color8 (bright black/comments), color15 (bright white)
const AAA_KEYS = ['foreground', 'color7', 'color8', 'color15'];

function parseToml(text) {
  const result = {};
  for (const line of text.split('\n')) {
    const match = line.match(/^(\w+)\s*=\s*"([^"]+)"/);
    if (match) result[match[1]] = match[2];
  }
  return result;
}

function checkTheme(name, colors) {
  const bg = colors.background;
  const failures = [];
  const warnings = [];

  // Check contrast for all ANSI colors + foreground + accent
  const colorKeys = ['foreground', 'accent',
    ...Array.from({length: 16}, (_, i) => `color${i}`)];

  for (const key of colorKeys) {
    if (!colors[key]) continue;
    const ratio = wcagContrast(colors[key], bg);
    const target = AAA_KEYS.includes(key) ? AAA : AA;
    const label = target === AAA ? 'AAA' : 'AA';

    if (ratio < target) {
      failures.push({ key, hex: colors[key], ratio: ratio.toFixed(2), target, label });
    }
  }

  // Check Delta E between regular/bright pairs
  for (let i = 0; i < 8; i++) {
    const regular = colors[`color${i}`];
    const bright = colors[`color${i + 8}`];
    if (!regular || !bright) continue;

    const de = differenceCiede2000()(parse(regular), parse(bright));
    if (de < MIN_DELTA_E) {
      warnings.push({
        pair: `color${i}/color${i+8}`,
        regular, bright,
        deltaE: de.toFixed(2),
        min: MIN_DELTA_E
      });
    }
  }

  return { name, failures, warnings };
}

// Main
const themeDirs = readdirSync(THEMES_DIR, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => d.name)
  .sort();

let totalFailures = 0;
let totalWarnings = 0;

for (const dir of themeDirs) {
  const tomlPath = join(THEMES_DIR, dir, 'colors.toml');
  let text;
  try { text = readFileSync(tomlPath, 'utf8'); } catch { continue; }

  const colors = parseToml(text);
  const result = checkTheme(dir, colors);

  console.log(`\n=== ${result.name} ===`);

  if (result.failures.length === 0 && result.warnings.length === 0) {
    console.log('  ✓ All checks passed');
    continue;
  }

  for (const f of result.failures) {
    console.log(`  ✗ CONTRAST ${f.label}: ${f.key} (${f.hex}) = ${f.ratio} (need ${f.target})`);
    totalFailures++;
  }

  for (const w of result.warnings) {
    console.log(`  △ DELTA-E: ${w.pair} = ${w.deltaE} (need ${w.min}) [${w.regular} vs ${w.bright}]`);
    totalWarnings++;
  }
}

console.log(`\n--- Summary: ${totalFailures} contrast failures, ${totalWarnings} delta-E warnings ---`);
process.exit(totalFailures > 0 ? 1 : 0);
