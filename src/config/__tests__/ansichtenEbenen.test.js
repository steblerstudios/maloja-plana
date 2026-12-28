// Ebenen der Ansichten (30.11.2026): jede Ansicht hat einen Zurück-Weg, der Weg endet immer
// auf der Übersicht, und die Richtung eines Wechsels folgt daraus.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { elternVon, richtung, ortVon } from '../ansichtenEbenen.js';
import { VALID_VIEWS } from '../../utils/hashRouter.js';
import { CHAPTER_KEYS } from '../constants.js';

const orte = [...VALID_VIEWS].filter((v) => v !== 'chapter').concat(CHAPTER_KEYS.map((k) => 'chapter:' + k));

describe('Zurück-Weg', () => {
  it('Übersicht hat keinen, Kapitel führen zur Übersicht', () => {
    expect(elternVon('dashboard')).toBeNull();
    for (const k of CHAPTER_KEYS) expect(elternVon('chapter:' + k)).toBe('dashboard');
  });
  it('jede Ansicht kommt ohne Kreis bei der Übersicht an', () => {
    for (const o of orte) {
      let x = o, schritte = 0;
      while (x !== 'dashboard' && x !== null && schritte < 6) { x = elternVon(x); schritte += 1; }
      expect(x, o).toBe('dashboard');
    }
  });
  it('liest die bestehenden Quellen: Rechner unter Kapitel, Ablauf unter Lebensbereich, Pfade', () => {
    expect(elternVon('alv')).toBe('chapter:ausbildung');   // RECHNER_KAPITEL
    expect(elternVon('umzug')).toBe('chapter:wohnen');     // Ablauf, Bereich wohnen
    expect(elternVon('briefe')).toBe('tresor');            // PFADE
    expect(elternVon('praemien')).toBe('chapter:versicherungen');
  });
});

describe('Richtung', () => {
  it('tiefer, hinauf, quer', () => {
    expect(richtung('dashboard', 'chapter:wohnen')).toBe('tiefer');
    expect(richtung('chapter:wohnen', 'umzug')).toBe('tiefer');
    expect(richtung('umzug', 'chapter:wohnen')).toBe('hinauf');
    expect(richtung('tresor', 'calendar')).toBe('quer');
    expect(richtung(null, 'dashboard')).toBe('quer');
    expect(ortVon('chapter', 1)).toBe('chapter:wohnen');
  });
});

describe('Übergang', () => {
  const css = fs.readFileSync(new URL('../../tokens.css', import.meta.url), 'utf8');
  it('leise (12 px), mit Malojas Dauer und Kurve, ohne transform auf <main>', () => {
    expect(css).toMatch(/\.mp-einblenden-tiefer \{ animation: mp-gleiten var\(--mp-duration-normal\) var\(--mp-ease-default\); --mp-gleiten-von: var\(--mp-space-ms\); \}/);
    expect(css).toMatch(/\.mp-einblenden-hinauf \{ animation: mp-gleiten var\(--mp-duration-normal\) var\(--mp-ease-default\); --mp-gleiten-von: calc\(-1 \* var\(--mp-space-ms\)\); \}/);
    const gleiten = css.match(/@keyframes mp-gleiten \{[\s\S]*?\n\}/)[0];
    expect(gleiten).not.toMatch(/transform/);
  });
});
