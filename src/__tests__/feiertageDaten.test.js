// Wächter · Feiertage der App = Feiertage des Kantonsatlas (eine Wahrheit, zwei Orte). Stebler Studios 29.11.2026,
// «Ja, Feiertage bauen». Quelle der Atlasdatei: SECO, Anhang Feiertage (Stand 2024), dazu kantonale Quellen.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { FEIERTAGE, FEIERTAG_SCHLUESSEL, FEIERTAGE_JAHR } from '../data/feiertage.js';
import de from '../i18n/de.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import en from '../i18n/en.js';
import rm from '../i18n/rm.js';

const atlas = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../scripts/daten/kantonsatlas/feiertage.json'), 'utf8'));

describe('Feiertage: App und Kantonsatlas stimmen überein', () => {
  it('alle 26 Kantone, je Liste, Anzahl, Vorbehalte und Quelle gleich', () => {
    expect(Object.keys(FEIERTAGE).sort()).toEqual(Object.keys(atlas).sort());
    expect(Object.keys(FEIERTAGE)).toHaveLength(26);
    for (const [k, a] of Object.entries(atlas)) {
      const f = FEIERTAGE[k];
      expect(f.liste, k).toEqual(a.liste.map((name) => FEIERTAG_SCHLUESSEL[name]));
      expect([f.n, f.n26, f.uneinheitlich, f.sicher, f.url], k).toEqual([a.n, a.n26, a.uneinheitlich, a.sicher, a.url]);
    }
  });
  it('die Liste ist die von 2026: so lang wie n26 (ausser wo der Kanton nicht einheitlich ist)', () => {
    expect(FEIERTAGE_JAHR).toBe(2026);
    for (const [k, f] of Object.entries(FEIERTAGE)) if (!f.uneinheitlich) expect(f.liste.length, k).toBe(f.n26);
  });
  it('bekannte Vorbehalte: FR, SO, AG, NE nicht einheitlich; AI nicht bestätigt; AR und NE 2026 nur 7', () => {
    expect(Object.entries(FEIERTAGE).filter(([, f]) => f.uneinheitlich).map(([k]) => k).sort()).toEqual(['AG', 'FR', 'NE', 'SO']);
    expect(FEIERTAGE.AI.sicher).toBe(false);
    expect([FEIERTAGE.AR.n26, FEIERTAGE.NE.n26]).toEqual([7, 7]);
  });
  it('jeder Feiertag hat einen Namen in allen fünf Sprachen', () => {
    const keys = [...new Set(Object.values(FEIERTAG_SCHLUESSEL))];
    for (const [lang, d] of Object.entries({ de, fr, it: it_, en, rm })) for (const k of keys) expect(d.feiertage?.[k], lang + ' ' + k).toBeTruthy();
  });
});
