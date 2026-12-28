// Tippfläche als Token (30.11.2026): mindestens 44 px, CSS und JS gleich, der zentrale
// Knopf-Stil nimmt ihn. Ergänzt tippziele44.test.js und tippflaechenGate.test.js.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { tippflaeche } from '../config/tokens.js';
import { knopfStil } from '../components/PrimaryButton.jsx';
import { LIGHT_PALETTE } from '../config/constants.js';

const css = fs.readFileSync(new URL('../tokens.css', import.meta.url), 'utf8');

describe('Tippfläche', () => {
  it('mindestens 44 px', () => {
    expect(tippflaeche).toBeGreaterThanOrEqual(44);
  });
  it('CSS spiegelt den Token', () => {
    expect(css).toContain(`--mp-tippflaeche: ${tippflaeche}px;`);
  });
  it('jeder Knopf aus knopfStil ist mindestens so hoch', () => {
    for (const art of ['haupt', 'neben', 'gefahr']) {
      expect(knopfStil(LIGHT_PALETTE, art).minHeight).toBe(tippflaeche + 'px');
    }
  });
});
