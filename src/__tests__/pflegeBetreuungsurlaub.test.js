import { describe, it, expect } from 'vitest';
import de from '../i18n/de.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import en from '../i18n/en.js';
import rm from '../i18n/rm.js';

// OR Art. 329i und Art. 336c Abs. 1 Bst. cquater, Fedlex (Stand 1.10.2026), gelesen 21.12.2026:
// höchstens 14 Wochen, Rahmenfrist 18 Monate ab dem ersten Taggeld, je Elternteil höchstens sieben
// Wochen, Kündigungsschutz längstens sechs Monate ab Beginn der Rahmenfrist.
const sprachen = { de, fr, it: it_, en, rm };
const zahlen = {
  de: ['14 Wochen', '18 Monaten', 'sieben Wochen', 'sechs Monate', '329i', '336c'],
  fr: ['14 semaines', '18 mois', 'sept semaines', 'six mois', '329i', '336c'],
  it: ['14 settimane', '18 mesi', 'sette settimane', 'sei mesi', '329i', '336c'],
  en: ['14 weeks', '18 months', 'seven weeks', 'six months', '329i', '336c'],
  rm: ['14 emnas', '18 mais', 'set emnas', 'sis mais', '329i', '336c'],
};

describe('Pflege-Ablauf: Betreuungsurlaub für ein schwer krankes Kind (OR Art. 329i)', () => {
  for (const [code, d] of Object.entries(sprachen)) {
    it(`${code}: Fristen aus dem Gesetz und Quelle verlinkt`, () => {
      const text = d.pflege.step2Urlaub;
      expect(typeof text).toBe('string');
      for (const z of zahlen[code]) expect(text).toContain(z);
      expect(d.pflege.quelle).toContain('#art_329_i');
      expect(d.pflege.quelle).toContain('#art_336_c');
    });
  }
});
