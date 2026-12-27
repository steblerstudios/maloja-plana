// Werte 2027 vorbereiten (Seitenrundgang 26.10.2026): SKOS-Grundbedarf als Jahrestabelle, Mindestlöhne je
// Jahr, ALV nicht als «2027» ausweisen, solange der Grenzbetrag 80 % für 2027 nicht belegt ist.
// Die Uhr wird gestellt; Module, die beim Laden das Jahr lesen, werden danach frisch geladen.
import { describe, it, expect, vi, afterEach } from 'vitest';
import { gblStand, grundbedarf, SKOS_GBL_JE_JAHR } from '../data/skosGrundbedarf.js';
import { berechneSozialhilfe, grundbedarfFuerHaushalt } from '../data/sozialhilfeRechner.js';
import { SKOS_GRUNDBEDARF, getGrundbedarf } from '../config/cantonalData.js';
import { mindestlohnAusTabelle, mindestlohnJahrNichtBelegt } from '../data/lohnCheck.js';
import de from '../i18n/de.js';
import en from '../i18n/en.js';
import fr from '../i18n/fr.js';
import itSprache from '../i18n/it.js'; // nicht «it» — das überschriebe vitests it()
import rm from '../i18n/rm.js';

afterEach(() => { vi.useRealTimers(); vi.resetModules(); });

const mitUhr = async (iso, modul) => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(iso));
  vi.resetModules();
  return import(modul);
};

describe('SKOS-Grundbedarf: eine Jahrestabelle', () => {
  it('2026 belegt, 2027 (noch) nicht: dann Werte 2026 mit belegt:false', () => {
    expect(gblStand(2026)).toMatchObject({ jahr: 2026, belegt: true });
    expect(gblStand('2027-01-15')).toMatchObject({ jahr: 2026, belegt: false });
    expect(grundbedarf(1, 2027)).toBe(1061);
    expect(grundbedarf(8, 2026)).toBe(3000 + 216);
    expect(grundbedarf(0)).toBe(0);
  });

  it('beide Rechnungen lesen dieselbe Tabelle (vorher zwei Kopien ohne Jahr)', () => {
    const t26 = SKOS_GBL_JE_JAHR[2026].tabelle;
    for (let p = 1; p <= 10; p++) {
      expect(grundbedarfFuerHaushalt(p, 2026)).toBe(grundbedarf(p, 2026));
      expect(getGrundbedarf(p)).toBe(grundbedarfFuerHaushalt(p));
    }
    expect(Object.values(SKOS_GRUNDBEDARF)).toEqual(t26.slice(1));
  });

  it('der ausführliche Rechner nennt Jahr und Beleg', () => {
    const r26 = berechneSozialhilfe({ adults: 1, miete: 1000, krankenkassePraemie: 300, stichtag: '2026-12-31' });
    expect(r26).toMatchObject({ gbl: 1061, gblJahr: 2026, gblBelegt: true });
    const r27 = berechneSozialhilfe({ adults: 1, miete: 1000, krankenkassePraemie: 300, stichtag: '2027-01-01' });
    expect(r27).toMatchObject({ gbl: 1061, gblJahr: 2026, gblBelegt: false });
  });

  it('die Schnellrechnung meldet ab 1.1.2027 «nicht belegt»', async () => {
    const { calculateSozialhilfe } = await mitUhr('2027-01-15T10:00:00', '../config/cantonalData.js');
    const r = calculateSozialhilfe({ basis: { canton: 'ZH' }, wohnen: { rentAmount: 1200 }, versicherungen: { kkPremium: 400 } });
    expect(r).toMatchObject({ gblJahr: 2026, gblBelegt: false });
  });

  it('Dashboard-Satz nimmt den Betrag aus der Tabelle, nicht fest im Text', () => {
    for (const s of [de, en, fr, itSprache]) {
      const v = s.dashboard.highlightSozialhilfeSub;
      for (const txt of typeof v === 'string' ? [v] : [v.sie, v.du]) {
        expect(txt).toContain('{betrag}');
        expect(txt).not.toMatch(/1.?061/);
      }
    }
  });
});

describe('Mindestlöhne: Tabelle je Jahr', () => {
  const tab = { 2026: { GE: { chfStunde: 24.59 } }, 2027: { GE: { chfStunde: 25.00 } } };

  it('ein im Dezember eingetragenes 2027 gilt erst ab 1.1.', () => {
    expect(mindestlohnAusTabelle(tab, 'GE', new Date(2026, 11, 20))).toMatchObject({ chfStunde: 24.59, jahr: 2026 });
    expect(mindestlohnAusTabelle(tab, 'GE', new Date(2027, 0, 2))).toMatchObject({ chfStunde: 25.00, jahr: 2027 });
  });

  it('ohne Eintrag fürs laufende Jahr: letzter belegter Satz, und der Riegel greift', () => {
    const nur26 = { 2026: tab[2026] };
    const heute = new Date(2027, 0, 2);
    const ml = mindestlohnAusTabelle(nur26, 'GE', heute);
    expect(ml).toMatchObject({ jahr: 2026 });
    expect(mindestlohnJahrNichtBelegt(ml.jahr, heute)).toBe(true);
  });

  it('Kanton ohne Mindestlohn → null; Kanton, der im neuen Jahr fehlt → sein letztes Jahr', () => {
    expect(mindestlohnAusTabelle(tab, 'ZH', new Date(2027, 0, 2))).toBeNull();
    const ohneJu27 = { 2026: { JU: { chfStunde: 21.40 } }, 2027: { GE: { chfStunde: 25 } } };
    expect(mindestlohnAusTabelle(ohneJu27, 'JU', new Date(2027, 0, 2))).toMatchObject({ jahr: 2026 });
  });

  it('die App selbst: im Dezember 2026 belegt, im Januar 2027 Riegel (JU, noch ohne Wert 2027)', async () => {
    const dez = await mitUhr('2026-12-20T10:00:00', '../data/lohnCheck.js');
    expect(dez.pruefeStundenlohn(5000, 42, 'JU').status).toBe('ok');
    const jan = await mitUhr('2027-01-05T10:00:00', '../data/lohnCheck.js');
    expect(jan.pruefeStundenlohn(5000, 42, 'JU').status).toBe('jahrNichtBelegt');
  });

  // NE 2027: Conseil d'État, Informations brèves 25.11.2026: «21.52 francs/heure» ab 1.1.2027.
  it('die App selbst: NE hat den amtlichen Wert 2027 (21.52), erst ab 1.1.', async () => {
    const dez = await mitUhr('2026-12-20T10:00:00', '../data/lohnCheck.js');
    expect(dez.getMindestlohn('NE')).toMatchObject({ chfStunde: 21.35, jahr: 2026 });
    const jan = await mitUhr('2027-01-05T10:00:00', '../data/lohnCheck.js');
    expect(jan.getMindestlohn('NE')).toMatchObject({ chfStunde: 21.52, jahr: 2027 });
    expect(jan.pruefeStundenlohn(5000, 42, 'NE').status).toBe('ok');
  });

  // TI 2027: Decreto esecutivo del 7 ottobre 2026, Spanne 20.50–21.00 je Branche; die App nimmt den unteren Wert.
  it('die App selbst: TI hat den amtlichen Wert 2027 (20.50, unterer Wert), erst ab 1.1.', async () => {
    const dez = await mitUhr('2026-12-20T10:00:00', '../data/lohnCheck.js');
    expect(dez.getMindestlohn('TI')).toMatchObject({ chfStunde: 20.00, jahr: 2026 });
    const jan = await mitUhr('2027-01-05T10:00:00', '../data/lohnCheck.js');
    expect(jan.getMindestlohn('TI')).toMatchObject({ chfStunde: 20.50, jahr: 2027 });
    expect(jan.pruefeStundenlohn(5000, 42, 'TI').status).toBe('ok');
  });

  it('die App selbst: GE und BS haben amtliche Werte 2027 (24.73, 22.50), erst ab 1.1.', async () => {
    const dez = await mitUhr('2026-12-20T10:00:00', '../data/lohnCheck.js');
    expect(dez.getMindestlohn('GE')).toMatchObject({ chfStunde: 24.59, jahr: 2026 });
    expect(dez.getMindestlohn('BS')).toMatchObject({ chfStunde: 22.20, jahr: 2026 });
    const jan = await mitUhr('2027-01-05T10:00:00', '../data/lohnCheck.js');
    expect(jan.getMindestlohn('GE')).toMatchObject({ chfStunde: 24.73, jahr: 2027 });
    expect(jan.getMindestlohn('BS')).toMatchObject({ chfStunde: 22.50, jahr: 2027 });
    expect(jan.pruefeStundenlohn(5000, 42, 'GE').status).toBe('ok');
    expect(jan.pruefeStundenlohn(3000, 42, 'BS', 'brutto', 'no').status).toBe('unterMindestlohn');
  });
});

describe('ALV: nicht als 2027 ausweisen, solange der Grenzbetrag 80 % fehlt', () => {
  it('2026: Version 2026, belegt', async () => {
    const m = await mitUhr('2026-11-01T10:00:00', '../data/alvRechner.js');
    expect(m.ALV_PARAMS).toMatchObject({ version: '2026', satz80Schwelle: 3797, satz80Jahr: 2026, satz80Belegt: true });
  });
  it('2027: Version bleibt 2026, Grenzbetrag nicht belegt (Höchstverdienst 2027 schaltet trotzdem)', async () => {
    const m = await mitUhr('2027-01-15T10:00:00', '../data/alvRechner.js');
    expect(m.ALV_PARAMS).toMatchObject({ version: '2026', satz80Jahr: 2026, satz80Belegt: false });
    expect(m.ALV_DATA_VERSION).toBe('2026');
  });
});

describe('Hinweis auch dort, wo der Grundbedarf weitergeht (Fachprüfung 26.10.2026)', () => {
  it('Behörden-Dossier nennt den Grundbedarf eines Vorjahres in den Hinweisen', async () => {
    const { getBehoerdenDossierPreview } = await mitUhr('2027-01-15T10:00:00', '../dossierGenerator.js');
    const { getChapters } = await import('../config/constants.js');
    const t = (k, p) => (p ? k + JSON.stringify(p) : k);
    const data = { basis: { canton: 'ZH', firstName: 'A' }, wohnen: { rentAmount: 1500 }, versicherungen: { kkPremium: 400 }, finanzen: { monthlyIncome: 500, incomeType: 'netto' } };
    const { calculateSozialhilfe } = await import('../config/cantonalData.js');
    const vorschau = getBehoerdenDossierPreview(data, getChapters(t), t, { sozialhilfe: calculateSozialhilfe(data) });
    const soz = (vorschau.sections || []).find((s) => s.key === 'sozialhilfe');
    expect(soz.notes).toContain('sh.gblNichtBelegt{"jahr":2026,"laufend":2027}');
  });
  it('Quellenzeile trägt das Jahr der Tabelle, nicht fest 2026', () => {
    for (const s of [de, en, fr, itSprache, rm]) expect(s.sh.source).toMatch(/1\.1\.\{jahr\}/);
  });
});

describe('Hinweistexte in allen fünf Sprachen', () => {
  it('sh.gblNichtBelegt und alv.satz80NichtBelegt mit Platzhaltern', () => {
    for (const s of [de, en, fr, itSprache, rm]) {
      expect(s.sh.gblNichtBelegt).toMatch(/\{jahr\}[\s\S]*\{laufend\}/);
      expect(s.sh.gblStandKurz).toContain('{jahr}');
      expect(s.alv.satz80NichtBelegt).toMatch(/\{betrag\}[\s\S]*\{jahr\}[\s\S]*\{laufend\}/);
    }
  });
});
