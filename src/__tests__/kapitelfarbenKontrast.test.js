// Kontraste der Kapitelfarben, gerechnet aus den Tokens (30.11.2026, Muster feng-shui-kompass
// `kontrast.test.js`). Quelle der Farben: data/lebensbereiche.js; Gründe: LIGHT/DARK_PALETTE.
//   - Als Schrift läuft jede Bereichsfarbe über lesbareFarbe → mindestens 4,5:1 (WCAG 1.4.3).
//   - Als Fläche oder Zeichen (WCAG 1.4.11) verlangt WCAG 3:1. Dunkel erreichen das alle.
//     Hell liegen fünf darunter; für Flächen gibt es dort teils `lightDeep`. Das ist ein
//     Markenentscheid und steht als BEFUND in docs/entscheide/muster-schwester-apps-2026-11.md
//     (Etappe 6). Sperrklinke: keine weitere Farbe darf darunter fallen.
import { describe, it, expect } from 'vitest';
import { LEBENSBEREICHE } from '../data/lebensbereiche.js';
import { LIGHT_PALETTE, DARK_PALETTE } from '../config/constants.js';
import { lesbareFarbe } from '../utils/lebensbereichFruechte.js';

const lum = (hex) => {
  const c = hex.replace('#', '').match(/../g).map((x) => parseInt(x, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const kontrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

// Hell unter 3:1 auf dem Grund (Stand 30.11.2026, gerechnet): Befund, nicht Ziel.
const HELL_UNTER_3 = ['wohnen', 'finanzen', 'versicherungen', 'gesundheit', 'arbeit'];

describe('Kapitelfarben als Schrift: immer 4,5:1', () => {
  for (const b of LEBENSBEREICHE) {
    it(b.key, () => {
      expect(kontrast(lesbareFarbe(b.light, LIGHT_PALETTE.bg, false), LIGHT_PALETTE.bg)).toBeGreaterThanOrEqual(4.5);
      expect(kontrast(lesbareFarbe(b.dark, DARK_PALETTE.bg, true), DARK_PALETTE.bg)).toBeGreaterThanOrEqual(4.5);
    });
  }
});

describe('Kapitelfarben als Fläche oder Zeichen: 3:1', () => {
  for (const b of LEBENSBEREICHE) {
    it(`${b.key} dunkel auf Grund, Papier und erhöhter Fläche`, () => {
      for (const g of [DARK_PALETTE.bg, DARK_PALETTE.surface, DARK_PALETTE.up]) expect(kontrast(b.dark, g)).toBeGreaterThanOrEqual(3);
    });
  }
  it('hell: nur der bekannte Bestand liegt unter 3:1 auf dem Grund', () => {
    const unter = LEBENSBEREICHE.filter((b) => kontrast(b.light, LIGHT_PALETTE.bg) < 3).map((b) => b.key);
    expect(unter).toEqual(HELL_UNTER_3);
  });
  it('hell: die tieferen Flächen-Töne (lightDeep) halten 3:1 auf der erhöhten Fläche', () => {
    for (const b of LEBENSBEREICHE.filter((x) => x.lightDeep)) expect(kontrast(b.lightDeep, LIGHT_PALETTE.up), b.key).toBeGreaterThanOrEqual(3);
  });
});
