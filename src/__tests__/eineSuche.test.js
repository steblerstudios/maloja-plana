// Eine Suche für Lupe und Menü (Fassung 9, F9-D1). Befund 05.11.2026: die Menü-Suche fand
// keinen einzigen Ablauf («heirat», «todesfall», «notfallkarte» → keine Treffer), die Lupe fand
// «Was steht mir zu?» und den Arztkoffer nicht. Beide lesen jetzt config/suche.js.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import de from '../i18n/de.js';
import { suchTreffer, SUCHLISTE, passtAnfrage } from '../config/suche.js';

const lese = (obj, pfad) => pfad.split('.').reduce((o, k) => (o ? o[k] : undefined), obj);
const t = (k) => { const v = lese(de, k); return typeof v === 'string' ? v : (v && (v.sie || v.du)) || k; };
const KAPITEL = [{ key: 'notfall', title: 'Notfall', description: 'Für den Ernstfall' }];

describe('Eine Suche', () => {
  for (const [anfrage, view] of [
    ['heirat', 'heirat'], ['todesfall', 'todesfall'], ['notfallkarte', 'notfallkarte'],
    ['bestattung', 'bestattung'], ['mietzins', 'mietzins'], ['was steht mir zu', 'situationen'],
    ['arztkoffer', 'gesundheit'], ['rucksack', 'gepaeck'], ['einstellungen', 'settings'],
  ]) {
    it(`«${anfrage}» findet ${view}`, () => {
      expect(suchTreffer(anfrage, t, KAPITEL).werkzeuge.map((v) => v.view)).toContain(view);
    });
  }

  it('findet Kapitel über Titel und Beschreibung', () => {
    expect(suchTreffer('ernstfall', t, KAPITEL).kapitel.map(({ ch }) => ch.key)).toEqual(['notfall']);
  });

  // Schreibweisen (30.11.2026): Umlaute, ae/oe/ue, Akzente und Grossschreibung treffen dasselbe.
  const STEUERN = [
    { key: 'steuern', title: 'Steuererklärung Zürich', description: 'Prévoyance und Säule 3a' },
  ];
  for (const anfrage of ['zürich', 'Zuerich', 'zurich', 'ZÜRICH', 'erklarung', 'erklaerung', 'prevoyance', 'saeule', 'sau']) {
    it(`«${anfrage}» findet die Steuererklärung Zürich`, () => {
      expect(suchTreffer(anfrage, t, STEUERN).kapitel.map(({ ch }) => ch.key)).toEqual(['steuern']);
    });
  }

  it('«gepack» und «Gepäck» finden den Rucksack', () => {
    for (const anfrage of ['gepack', 'Gepäck']) {
      expect(suchTreffer(anfrage, t, KAPITEL).werkzeuge.map((v) => v.view), anfrage).toContain('gepaeck');
    }
  });

  it('eine Anfrage ohne Treffer bleibt leer', () => {
    expect(suchTreffer('xyzqw', t, STEUERN).kapitel).toEqual([]);
  });

  it('keine doppelten Einträge', () => {
    const keys = SUCHLISTE.map((v) => v.key || v.view);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('Lupe und Menü lesen dieselbe Suche (keine eigene Trefferregel mehr)', () => {
    for (const datei of ['SearchView.jsx', 'MobileNav.jsx']) {
      const src = fs.readFileSync(path.resolve(__dirname, '..', datei), 'utf8');
      expect(src, datei).toMatch(/suchTreffer\(/);
      expect(src, datei).not.toMatch(/aliases\.some\(/);
    }
  });
});

// Portfolio-Prüfung 22.12.2026: Menü (Dashboard, Kapitel) und Tresor verglichen roh mit toLowerCase().includes.
// Jetzt gilt überall dieselbe Regel — «Zuerich» findet «Zürich», «Kuendigung» die Datei «Kündigung.pdf».
describe('passtAnfrage · eine Regel für Menü und Tresor', () => {
  it('gleicht Umlaute und Akzente an, wie die Lupe', () => {
    expect(passtAnfrage('Zuerich', ['Steueramt Zürich'])).toBe(true);
    expect(passtAnfrage('zurich', ['Steueramt Zürich'])).toBe(true);
    expect(passtAnfrage('Kuendigung', ['Kündigung-Wohnung.pdf'])).toBe(true);
    expect(passtAnfrage('prevoyance', ['Prévoyance'])).toBe(true);
  });
  it('leere Anfrage = alles, fehlende Felder stören nicht', () => {
    expect(passtAnfrage('', [undefined])).toBe(true);
    expect(passtAnfrage('miet', [undefined, null, 'Mietvertrag'])).toBe(true);
    expect(passtAnfrage('miet', ['Lohnausweis'])).toBe(false);
  });
});

describe('keine rohe Suche mehr in Menü und Tresor', () => {
  const ROH = /toLowerCase\(\)\.includes\(q\)/;
  for (const datei of ['MobileNav.jsx', 'DocumentTresor.jsx']) {
    it(`${datei} vergleicht nicht roh`, () => {
      const quelle = fs.readFileSync(path.resolve(__dirname, '..', datei), 'utf8');
      expect(ROH.test(quelle), `${datei}: toLowerCase().includes(q) statt passtAnfrage`).toBe(false);
    });
  }
});
