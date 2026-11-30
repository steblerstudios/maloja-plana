// Schriftstufen aus einer Quelle (30.11.2026, Muster tcm-kompass `stufen.test.js`).
// Maloja hält die Mindestschrift schon (Regel H, querschnittGestaltung.test.js). Hier dazu:
// die sieben Stufen in tokens.js und ihr Spiegel in tokens.css sind gleich («values here must
// stay in sync», Kopf von config/tokens.js — bis heute ungeprüft), sie steigen, und die
// Stilblätter setzen Schrift nur über die Stufen.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { text, weight, leading } from '../config/tokens.js';

const css = fs.readFileSync(new URL('../tokens.css', import.meta.url), 'utf8');
const cssWert = (name) => {
  const m = css.match(new RegExp(`--mp-${name}:\\s*([^;]+);`));
  return m ? m[1].trim() : undefined;
};

describe('Schriftstufen', () => {
  it('sieben Stufen, aufsteigend, kleinste 13 px', () => {
    const werte = Object.values(text);
    expect(werte).toHaveLength(7);
    expect([...werte].sort((a, b) => a - b)).toEqual(werte);
    expect(werte[0]).toBe(13);
  });
  it('tokens.css spiegelt tokens.js (Schrift, Gewicht, Zeilenhöhe)', () => {
    for (const [k, v] of Object.entries(text)) expect(cssWert('text-' + k), 'text-' + k).toBe(v + 'px');
    for (const [k, v] of Object.entries(weight)) expect(cssWert('weight-' + k), 'weight-' + k).toBe(String(v));
    for (const [k, v] of Object.entries(leading)) expect(cssWert('leading-' + k), 'leading-' + k).toBe(String(v));
  });
  it('in tokens.css: Schrift nur über die Stufen (ausser Zeichen-Schutz und Grossbuchstaben-Marke)', () => {
    const ohneKommentare = css.replace(/\/\*[\s\S]*?\*\//g, '');
    const frei = [...ohneKommentare.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
      .flatMap(([, sel, inhalt]) => [...inhalt.matchAll(/font-size:\s*([^;}]+)/g)].map(([, w]) => `${sel.trim()} → ${w.trim()}`))
      .filter((r) => !/var\(--mp-text-|inherit|em\b|%/.test(r));
    expect(frei).toEqual(BESTAND_CSS);
  });
});

// Bestand 30.11.2026 (Sperrklinke): feste Grössen in tokens.css, die (noch) keine Stufe nutzen.
const BESTAND_CSS = [
  // Grosser Titel der Vorstellungsseite (Code-Wand, «Stardust»): bewusst fliessend über clamp().
  '.mp-tor-titel → clamp(26px, 7.2vw, 34px)',
  '.mp-tor-titel → clamp(24px, 4.4vw, 32px)',
  '.mp-tor-titel → 32px',
];
