// Mehr Kontrast (30.11.2026): bei prefers-contrast: more werden Haarlinien 3:1-Ränder.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { applyMehrKontrast, LIGHT_PALETTE, DARK_PALETTE } from '../config/constants.js';

const lum = (hex) => {
  const c = hex.replace('#', '').match(/../g).map((x) => parseInt(x, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const kontrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

describe('mehr Kontrast', () => {
  it('ohne Wunsch: unverändert', () => {
    expect(applyMehrKontrast(LIGHT_PALETTE, false)).toBe(LIGHT_PALETTE);
  });
  for (const [name, p] of [['hell', LIGHT_PALETTE], ['dunkel', DARK_PALETTE]]) {
    it(`${name}: Rand mindestens 3:1 auf Grund und Papier`, () => {
      const m = applyMehrKontrast(p, true);
      expect(m.border).toBe(p.feldrand);
      for (const flaeche of [p.bg, p.surface]) expect(kontrast(m.border, flaeche)).toBeGreaterThanOrEqual(3);
    });
  }
  it('main.jsx hört auf prefers-contrast: more', () => {
    const main = fs.readFileSync(new URL('../main.jsx', import.meta.url), 'utf8');
    expect(main).toContain("matchMedia('(prefers-contrast: more)')");
    expect(main).toMatch(/applyMehrKontrast\(applyColorBlind\(/);
  });
});
