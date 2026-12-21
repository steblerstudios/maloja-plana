// Farb-Durchgang 21.12.2026 (Stebler Studios: Füllung A «Hauch» mit Rand als Hauch, Bewegung B «Ruhige Feder»).
// Hält fest: jede Kachel der Übersicht hat ein Kapitel mit Farbe, der Hauch hält WCAG AA, und die Bewegung
// verstummt bei «weniger Bewegung» (Gerät und App-Schalter).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { KACHEL_KAPITEL } from '../InstrumentePanel.jsx';
import { chapterColor } from '../../data/lebensbereiche.js';
import { LIGHT_PALETTE, DARK_PALETTE } from '../../config/constants.js';

const h = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16));
const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const L = (x) => { const [r, g, b] = h(x); return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b); };
const kontrast = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const misch = (a, b, p) => '#' + h(a).map((v, i) => Math.round(v * (1 - p) + h(b)[i] * p).toString(16).padStart(2, '0')).join('');

describe('Kacheln der Übersicht: Farbe und Bewegung (21.12.2026)', () => {
  const dashboard = readFileSync(new URL('../../Dashboard.jsx', import.meta.url), 'utf8');
  const jeKapitel = JSON.parse(dashboard.match(/INSTRUMENTE_JE_KAPITEL = (\{[^\n]+\});/)[1].replace(/'/g, '"').replace(/(\w+):/g, '"$1":'));

  it('jede Kachel trägt die Farbe der Kapitelzeile, in der sie steht', () => {
    for (const [kapitel, keys] of Object.entries(jeKapitel)) {
      for (const k of keys) expect(KACHEL_KAPITEL[k], k).toBe(kapitel);
    }
  });

  it('Text und leise Schrift halten auf dem Hauch WCAG AA (4.5:1), hell und dunkel', () => {
    for (const kapitel of new Set(Object.values(KACHEL_KAPITEL))) {
      const hell = misch(LIGHT_PALETTE.surface, chapterColor(kapitel, false), 0.14); // Hover, die stärkere Stufe
      const dunkel = misch(DARK_PALETTE.surface, chapterColor(kapitel, true), 0.18);
      expect(kontrast(LIGHT_PALETTE.text, hell)).toBeGreaterThanOrEqual(4.5);
      expect(kontrast(LIGHT_PALETTE.mid, hell)).toBeGreaterThanOrEqual(4.5);
      expect(kontrast(LIGHT_PALETTE.soft, hell)).toBeGreaterThanOrEqual(4.5);
      expect(kontrast(DARK_PALETTE.text, dunkel)).toBeGreaterThanOrEqual(4.5);
      expect(kontrast(DARK_PALETTE.mid, misch(DARK_PALETTE.surface, chapterColor(kapitel, true), 0.12))).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('die Feder verstummt bei weniger Bewegung (Gerät und App-Schalter)', () => {
    const css = readFileSync(new URL('../../tokens.css', import.meta.url), 'utf8');
    expect(css).toMatch(/--mp-ease-feder:\s*linear\(/);
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\) \{\s*\.mp-kachel \{ animation: none; \}/);
    expect(css).toContain(':root[data-reduce-motion="1"] .mp-kachel { animation: none; }');
    expect(css).toMatch(/\.mp-kachel:active \{ transform: scale\(0\.98\); \}/);
  });
  it('Abschnitte im Kapitel: schwächerer Hauch (hell 8 %, dunkel 6 %), Feldrand ≥ 3:1 und leise Schrift ≥ 4.5:1', () => {
    const quelle = readFileSync(new URL('../../ChapterView.jsx', import.meta.url), 'utf8');
    expect(quelle).toContain('mische(isDarkMode ? 6 : 8)');
    for (const kapitel of new Set(Object.values(KACHEL_KAPITEL))) {
      const hell = misch(LIGHT_PALETTE.surface, chapterColor(kapitel, false), 0.08);
      const dunkel = misch(DARK_PALETTE.surface, chapterColor(kapitel, true), 0.06);
      expect(kontrast(LIGHT_PALETTE.feldrand, hell)).toBeGreaterThanOrEqual(3);
      expect(kontrast(DARK_PALETTE.feldrand, dunkel)).toBeGreaterThanOrEqual(3);
      expect(kontrast(LIGHT_PALETTE.soft, hell)).toBeGreaterThanOrEqual(4.5);
      expect(kontrast(DARK_PALETTE.soft, dunkel)).toBeGreaterThanOrEqual(4.5);
      expect(kontrast(DARK_PALETTE.mid, dunkel)).toBeGreaterThanOrEqual(4.5);
    }
  });
});
