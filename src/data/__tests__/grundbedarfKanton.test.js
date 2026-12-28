// Grundbedarf je Kanton mit Datum (27.12.2026). Belege: docs/sources/sozialhilfe-grundbedarf-kantone-2027.md
import { describe, it, expect } from 'vitest';
import { gblKanton } from '../grundbedarfKanton.js';
import { grundbedarf, grundbedarfNachWohnform, gblHinweis } from '../skosGrundbedarf.js';
import { berechneSozialhilfe } from '../sozialhilfeRechner.js';
import { calculateSozialhilfe } from '../../config/cantonalData.js';
import de from '../../i18n/de.js';
import en from '../../i18n/en.js';
import fr from '../../i18n/fr.js';
import italienisch from '../../i18n/it.js';
import rm from '../../i18n/rm.js';

const ALLE = ['ZH', 'BE', 'LU', 'UR', 'SZ', 'OW', 'NW', 'GL', 'ZG', 'FR', 'SO', 'BS', 'BL', 'SH', 'AR', 'AI', 'SG', 'GR', 'AG', 'TG', 'TI', 'VD', 'VS', 'NE', 'GE', 'JU'];

describe('Grundbedarf je Kanton', () => {
  it.each([
    ['BE', 1006, 1031], ['SO', 1031, 1031], ['FR', 1031, 1031], ['GE', 1031, 1031], ['VD', 1138, 1138],
    ['ZH', 1061, 1078], ['LU', 1061, 1078], ['GR', 1061, 1078], ['AG', 1061, 1061], ['SH', 1061, 1061],
  ])('%s: %i am 31.12.2026, %i am 1.1.2027', (kt, alt, neu) => {
    expect(grundbedarf(1, '2026-12-31', kt)).toBe(alt);
    expect(grundbedarf(1, '2027-01-01', kt)).toBe(neu);
    expect(grundbedarf(1, 2027, kt)).toBe(neu);
  });

  it('BS wechselt erst am 1. März 2027 und hat ab 6 Personen eigene Beträge', () => {
    expect(grundbedarf(1, '2027-02-28', 'BS')).toBe(1061);
    expect(grundbedarf(1, '2027-03-01', 'BS')).toBe(1078);
    expect(grundbedarf(6, '2027-02-28', 'BS')).toBe(2865);
    expect(grundbedarf(8, '2027-03-01', 'BS')).toBe(3213 + 302);
  });

  it('Datum als Date zählt nach dem Kalendertag des Geräts', () => {
    expect(grundbedarf(1, new Date(2026, 11, 31, 23, 59), 'BE')).toBe(1006);
    expect(grundbedarf(1, new Date(2027, 0, 1, 0, 1), 'BE')).toBe(1031);
  });

  it('alle 26 Kantone: sieben steigende Beträge und ein Zuschlag', () => {
    for (const kt of ALLE) for (const j of [2026, 2027]) {
      const { tabelle, proWeitere } = gblKanton(kt, j);
      expect(tabelle, kt).toHaveLength(8);
      for (let p = 1; p <= 7; p++) expect(tabelle[p], kt + p).toBeGreaterThan(tabelle[p - 1]);
      expect(proWeitere, kt).toBeGreaterThan(0);
    }
  });

  it('ohne oder mit unbekanntem Kanton gilt die SKOS-Tabelle', () => {
    for (const kt of [undefined, '', 'XX', 'constructor']) {
      expect(gblKanton(kt)).toBeNull();
      expect(grundbedarf(1, 2026, kt)).toBe(1061);
    }
  });

  it('familienähnlich und Zweck-WG rechnen vom Kantonsbetrag aus', () => {
    expect(grundbedarfNachWohnform(1, 1, 'familienaehnlich', 2026, 'BE')).toBe(Math.round(1539 / 2));
    expect(grundbedarfNachWohnform(1, 1, 'zweckWg', 2026, 'BE')).toBe(Math.round(1006 * 0.9));
  });
});

describe('Hinweis zum Grundbedarf', () => {
  it('belegt: kein Satz; nicht belegt: Satz und Kurzform', () => {
    expect(gblHinweis('BE', 2026)).toBeNull();
    expect(gblHinweis('LU', 2027)).toBeNull();
    for (const kt of ['UR', 'SZ', 'OW', 'GL', 'ZG', 'AR', 'SG', 'TG']) {
      expect(gblHinweis(kt, 2026), kt).toMatchObject({ key: 'sh.gblKantonOffen', kurz: 'sh.gblKantonOffenKurz', params: { betrag: 1061 } });
    }
    for (const kt of ['SO', 'AI', 'TI', 'JU', 'VS', 'FR']) {
      expect(gblHinweis(kt, 2026), kt).toBeNull();
      expect(gblHinweis(kt, 2027)?.key, kt).toBe('sh.gblKantonOffen');
    }
  });
  it('2028 ist für keinen Kanton bestätigt', () => {
    for (const kt of ALLE) expect(gblHinweis(kt, 2028)?.key, kt).toBe('sh.gblKantonOffen');
  });
  it('SH ist nur bis 30.6.2027 bestätigt (1078 per 1.7.2027 beantragt)', () => {
    expect(gblHinweis('SH', '2027-06-30')).toBeNull();
    expect(gblHinweis('SH', '2027-07-01')?.key).toBe('sh.gblKantonOffen');
  });
  it('ZH: Übergangsfrist der Gemeinden nur bis Ende März 2027', () => {
    expect(gblHinweis('ZH', '2026-12-31')).toBeNull();
    expect(gblHinweis('ZH', '2027-03-31')).toMatchObject({ key: 'sh.gblUebergangZH', kurz: null, params: { betrag: 1078 } });
    expect(gblHinweis('ZH', '2027-04-01')).toBeNull();
  });
  it('alle Sätze stehen in allen fünf Sprachen', () => {
    for (const s of [de, en, fr, italienisch, rm]) {
      expect(s.sh.gblKantonOffen).toContain('{betrag}');
      expect(s.sh.gblUebergangZH).toContain('{betrag}');
      expect(s.sh.gblKantonOffenKurz).toBeTruthy();
      expect(s.sh.gblMitIntegration).toBeTruthy();
      expect(s.sh.gblIntegrationGE).toContain('175');
    }
  });
});

describe('Rechner und Schnellrechnung', () => {
  it('beide nehmen den Betrag des Kantons', () => {
    const r = berechneSozialhilfe({ adults: 1, miete: 1000, krankenkassePraemie: 300, kanton: 'BE', stichtag: '2026-12-31' });
    expect(r).toMatchObject({ gbl: 1006, bedarf: 2306, gblBelegt: true, gblHinweis: null });
    const k = calculateSozialhilfe({ basis: { canton: 'BE' }, wohnen: { rentAmount: 1000 }, versicherungen: { kkPremium: 300 } });
    expect(k).toMatchObject({ grundbedarf: 1006, totalBedarf: 2306, grundbedarfSkos: 1061 });
  });
  it('VD: keine Integrationszulage zusätzlich, in anderen Kantonen schon', () => {
    const f = (kanton) => berechneSozialhilfe({ adults: 1, miete: 1000, kanton, integrationsMassnahme: true, stichtag: 2026 }).izu;
    expect(f('VD')).toBe(0);
    expect(f('ZH')).toBe(100);
  });
  it('GE: 175 je erwachsene Person im Bedarf, dafür keine Zulage, und beide Rechnungen gleich', () => {
    const r = berechneSozialhilfe({ adults: 2, kinderImHaushalt: 1, miete: 1000, kanton: 'GE', integrationsMassnahme: true, stichtag: 2026 });
    expect(r).toMatchObject({ gbl: 1918 + 350, bedarf: 1918 + 350 + 1000, izu: 0, gblHinweis: { key: 'sh.gblIntegrationGE' } });
    const k = calculateSozialhilfe({ basis: { canton: 'GE' }, wohnen: { rentAmount: 1000 }, versicherungen: { kkPremium: 300 } });
    expect(k).toMatchObject({ grundbedarf: 1206, grundbedarfSkos: 1061 });
  });
});
