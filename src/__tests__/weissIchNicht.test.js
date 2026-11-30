// «Weiss ich nicht» als eigene, gleichwertige Antwort (30.11.2026, Muster seelen-kompass
// `Einstieg.jsx`). Bis dahin warfen zwei Felder «Nein» und «unbekannt» zusammen
// («Nein / unbekannt», «Keine / Unbekannt»): wer es nicht wusste, sagte ungewollt «Nein».
import { describe, it, expect } from 'vitest';
import de from '../i18n/de.js';
import en from '../i18n/en.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import rm from '../i18n/rm.js';
import { absicherungJeRisiko } from '../data/absicherungRisiko.js';
import { betraegeFuer } from '../data/netzSchild.js';

const felder = (s) => s.chapters.versicherungen.fields;

describe('«Weiss ich nicht» in allen fünf Sprachen', () => {
  for (const [name, s] of Object.entries({ de, en, fr, it: it_, rm })) {
    it(name, () => {
      for (const k of ['uvgZusatz', 'ktg']) {
        const o = felder(s)[k].options;
        expect(o.unknown, `${k}.unknown`).toBeTruthy();
        expect(JSON.stringify(o.no || o.none)).not.toMatch(/\//); // kein «Nein / unbekannt» mehr
      }
    });
  }
});

describe('Weiterverwendung', () => {
  it('Krankentaggeld «weiss ich nicht»: ehrlich offen, nicht «nichts eingetragen»', () => {
    const zeilen = JSON.stringify(absicherungJeRisiko({ versicherungen: { ktg: 'unknown' } }));
    expect(zeilen).toContain('ktgUnklar');
    expect(zeilen).not.toContain('ktgNicht');
  });
  it('Unfall-Zusatz «weiss ich nicht» zählt keine Prämie', () => {
    expect(betraegeFuer('uvgZusatz', { uvgZusatz: 'unknown', uvgZusatzPremium: '480' })).toEqual({});
  });
});
