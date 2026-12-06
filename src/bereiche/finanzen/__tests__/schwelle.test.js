import { describe, it, expect, beforeAll } from 'vitest';
import { schwelleneffekt, schwelleAngebot, ZEILEN_ART, ZEITPUNKT, NICHT_GERECHNET } from '../schwelle.js';
import { bruttoZuNettoRichtwert, nettoZuBruttoRichtwert } from '../../../data/lohnAbzuege.js';
import { steuerEingabenAusDaten, steuernFuerProfil } from '../../../data/kantonaleSteuerdaten.js';
import { ladeIPVModelle } from '../../../config/cantonalData.js';

// Die Kantonsmodule der IPV laden nach; ohne sie stünde jede IPV-Zeile auf «keine Zahl» (Grund 'laden').
beforeAll(async () => { await ladeIPVModelle(); });

// Schwelleneffekt-Simulator, Abschnitt 1 (Netto + Steuern). Geprüft wird, dass die Rechnung aus den bestehenden
// Rechnern aufgeht und EHRLICH bleibt: «keine Zahl» wird nie 0, und ein Gesamtbetrag erscheint nur, wenn jede
// nötige Zeile eine Zahl hat. Ob ein Kanton richtig besteuert, prüfen die Steuertests.
// Regeln: maloja plana/_werkbank/SCHWELLENEFFEKT-BAUPLAN-2026-12-06.md (Entscheide 06.12.2026).

const HEUTE = new Date(2026, 11, 6);

const profil = (finanzen = {}, basis = {}, rest = {}) => ({
  basis: {
    canton: 'ZH', dateOfBirth: '1990-05-01', maritalStatus: 'single', nationality: 'swiss',
    household: { adults: 1, children: [] },
    ...basis,
  },
  finanzen: { employmentType: 'employed', incomeType: 'netto', monthlyIncome: 4000, dreizehnter: 'nein', ...finanzen },
  // Miete und Prämie erfasst: sonst kann die Rechnung Sozialhilfe nicht ausschliessen und die IPV keine Zahl geben.
  wohnen: { postalCode: '8001', city: 'Zürich', rentAmount: 1200 },
  versicherungen: { kkPremium: 450, franchise: '300' },
  ...rest,
});

const summeZeilen = (r) => r.zeilen.reduce((s, z) => s + z.delta, 0);

const zeile = (r, key) => r.zeilen.find((z) => z.key === key);

describe('Schwelleneffekt: Angebot', () => {
  it('angestellt mit Nettolohn und Mehrlohn → angeboten', () => {
    expect(schwelleAngebot(profil(), 500)).toEqual({ angeboten: true, grund: null });
  });

  it.each([
    ['Rente (Haushalt)', profil({}, { household: { adults: 1, children: [], isRetired: true } }), 'rente'],
    ['Rente (Anstellung)', profil({ employmentType: 'retired' }), 'rente'],
    ['selbständig', profil({ employmentType: 'selfEmployed' }), 'selbstaendig'],
    ['freiberuflich', profil({ employmentType: 'freelance' }), 'selbstaendig'],
    ['ohne Lohn', profil({ monthlyIncome: 0 }), 'keinLohn'],
    ['Lohnart leer', profil({ incomeType: undefined }), 'lohnartOffen'],
  ])('%s → nicht angeboten, mit Grund', (_name, data, grund) => {
    const r = schwelleneffekt(data, { zusatzBruttoMonat: 500, heute: HEUTE });
    expect(r.angeboten).toBe(false);
    expect(r.grund).toBe(grund);
    expect(r.bleibtSofort).toBeNull();
    expect(r.bleibtSpaeter).toBeNull();
  });

  it('ohne Mehrlohn → nicht angeboten', () => {
    expect(schwelleneffekt(profil(), { zusatzBruttoMonat: 0, heute: HEUTE }).grund).toBe('keinZusatz');
  });
});

describe('Schwelleneffekt: ledig, ZH, 4000 netto, + 500 brutto', () => {
  // In beforeAll, nicht beim Einsammeln: vorher sind die IPV-Module nicht geladen (Zeile wäre «keine Zahl»).
  let r;
  beforeAll(() => { r = schwelleneffekt(profil(), { zusatzBruttoMonat: 500, heute: HEUTE }); });

  it('zwei Zeilen mit Zahl: Abzüge sofort, Steuern später', () => {
    expect(r.angeboten).toBe(true);
    expect(zeile(r, 'abzuege')).toMatchObject({ zeitpunkt: ZEITPUNKT.SOFORT, art: ZEILEN_ART.BETRAG });
    expect(zeile(r, 'steuern')).toMatchObject({ zeitpunkt: ZEITPUNKT.SPAETER, art: ZEILEN_ART.BETRAG });
  });

  it('das Netto-Delta ist dasselbe wie aus dem Brutto-Richtwert vorher/nachher', () => {
    const b = nettoZuBruttoRichtwert(4000, 2026 - 1990, false);
    const erwartet = bruttoZuNettoRichtwert(b + 500, 2026 - 1990, false) - bruttoZuNettoRichtwert(b, 2026 - 1990, false);
    expect(r.bleibtSofort).toBe(erwartet);
    expect(zeile(r, 'abzuege').delta).toBe(erwartet - 500);
  });

  it('Abzüge und Steuern sind Abzüge (≤ 0), es bleibt etwas, aber weniger als 500', () => {
    expect(zeile(r, 'abzuege').delta).toBeLessThan(0);
    expect(zeile(r, 'steuern').delta).toBeLessThan(0);
    expect(r.bleibtSofort).toBeGreaterThan(0);
    expect(r.bleibtSpaeter).toBeLessThan(r.bleibtSofort);
    expect(r.bleibtSofort).toBeLessThan(500);
  });

  it('die Rechnung geht auf: Gesamtbeträge = Mehrlohn + gerundete Zeilen', () => {
    expect(r.bleibtSofort).toBe(500 + zeile(r, 'abzuege').delta);
    expect(r.bleibtSpaeter).toBe(500 + summeZeilen(r));
    for (const z of r.zeilen) expect(Number.isInteger(z.delta)).toBe(true);
  });

  it('die Steuerzeile kommt aus steuernFuerProfil vorher/nachher (Jahr ÷ 12)', () => {
    const p = steuerEingabenAusDaten(profil());
    const vorher = steuernFuerProfil(p).kanton.kantonal.total;
    const s = zeile(r, 'steuern');
    expect(s.vorherJahr).toBe(vorher);
    expect(s.nachherJahr).toBeGreaterThan(vorher);
    expect(s.delta).toBe(-Math.round((s.nachherJahr - s.vorherJahr) / 12));
  });

  it('ist als Schätzung gekennzeichnet und nennt, was nicht gerechnet ist', () => {
    expect(r.ergebnisArt).toBe('schaetzung');
    // Nach Profil (allein, ohne Kind, nicht in Ausbildung): ohne Alimentenbevorschussung und Stipendien.
    expect(r.nichtGerechnet).toEqual(NICHT_GERECHNET.filter((k) => !['alimentenbevorschussung', 'stipendien'].includes(k)));
    expect(r.nichtGerechnet).not.toContain('ipv');
    expect(r.nichtGerechnet).toContain('sozialhilfe');
    expect(r.nichtGerechnet).toContain('mietzinsbeitraege');
  });

  it('kein 13. auf den Mehrlohn: mit 13. Monatslohn gleiches Netto-Delta', () => {
    const mit13 = schwelleneffekt(profil({ dreizehnter: 'yes' }), { zusatzBruttoMonat: 500, heute: HEUTE });
    expect(mit13.bleibtSofort).toBe(r.bleibtSofort);
  });
});

// Wächter: «keine Zahl» darf nie als 0 in einen Gesamtbetrag laufen.
describe('Schwelleneffekt: keine Zahl ist nie 0', () => {
  const pruefeKeineZahl = (r, key, grund) => {
    const z = zeile(r, key);
    expect(z.art).toBe(ZEILEN_ART.KEINE_ZAHL);
    expect(z.delta).toBeNull();
    if (grund) expect(z.grund).toBe(grund);
    expect(r.bleibtSpaeter).toBeNull();
  };

  it('eingetragenes steuerbares Einkommen → Steuer keine Zahl (Delta wäre sonst still 0)', () => {
    const r = schwelleneffekt(profil({ taxableIncome: 40000 }), { zusatzBruttoMonat: 500, heute: HEUTE });
    pruefeKeineZahl(r, 'steuern', 'steuerbarDirekt');
    expect(r.bleibtSofort).toBeGreaterThan(0);
  });

  it('eingetragener Wert, aber im Steuerrechner abgewählt → Steuer wird wieder gerechnet', () => {
    const r = schwelleneffekt(
      profil({ taxableIncome: 40000 }, {}, { taxData: { useEnteredTaxable: false } }),
      { zusatzBruttoMonat: 500, heute: HEUTE },
    );
    expect(zeile(r, 'steuern').art).toBe(ZEILEN_ART.BETRAG);
  });

  it('Lohn als Brutto erfasst → Steuer keine Zahl, Abzüge mit Zahl', () => {
    const r = schwelleneffekt(profil({ incomeType: 'brutto', monthlyIncome: 4500 }), { zusatzBruttoMonat: 500, heute: HEUTE });
    pruefeKeineZahl(r, 'steuern', 'brutto');
    expect(zeile(r, 'abzuege').art).toBe(ZEILEN_ART.BETRAG);
    expect(r.bleibtSofort).toBe(bruttoZuNettoRichtwert(5000, 36, false) - bruttoZuNettoRichtwert(4500, 36, false));
  });

  it('mögliche Quellensteuer → Steuer keine Zahl', () => {
    const r = schwelleneffekt(profil({}, { nationality: 'german' }), { zusatzBruttoMonat: 500, heute: HEUTE });
    pruefeKeineZahl(r, 'steuern', 'quellensteuer');
  });

  it('verheiratet mit Partnereinkommen → Steuer keine Zahl', () => {
    const r = schwelleneffekt(
      profil({}, { maritalStatus: 'married', household: { adults: 2, children: [], partnerIncome: '3000' } }),
      { zusatzBruttoMonat: 500, heute: HEUTE },
    );
    pruefeKeineZahl(r, 'steuern', 'partner');
  });

  it('Einkommen ausserhalb der Steuer-Messreihe → keine Zahl, nie geschätzt', () => {
    const r = schwelleneffekt(profil({ monthlyIncome: 60000 }), { zusatzBruttoMonat: 500, heute: HEUTE });
    pruefeKeineZahl(r, 'steuern');
    expect(zeile(r, 'steuern').grund).toBeTruthy();
  });
});

describe('Schwelleneffekt: Kita sperrt den Gesamtbetrag', () => {
  let r;
  beforeAll(() => { r = schwelleneffekt(profil({ childcare: 800 }), { zusatzBruttoMonat: 500, heute: HEUTE }); });

  it('mit Kita-Kosten im Profil kein Gesamtbetrag, weder sofort noch später', () => {
    expect(r.gesperrt).toEqual(['kita']);
    expect(r.bleibtSofort).toBeNull();
    expect(r.bleibtSpaeter).toBeNull();
  });

  it('die einzelnen Zeilen bleiben sichtbar', () => {
    expect(zeile(r, 'abzuege').art).toBe(ZEILEN_ART.BETRAG);
    expect(zeile(r, 'steuern').art).toBe(ZEILEN_ART.BETRAG);
  });
});

// Abschnitt 2: Prämienverbilligung und Sozialhilfe-Sperre.
const ort = { ZH: '8001', BE: '3011', AG: '5000', GR: '7000', ZG: '6300', GE: '1204', BL: '4410' };
const imKanton = (kt, lohn, finanzen = {}, wohnen = {}) => profil({ monthlyIncome: lohn, ...finanzen }, { canton: kt }, {
  wohnen: { postalCode: ort[kt], rentAmount: 1200, ...wohnen },
});

describe('Schwelleneffekt: Prämienverbilligung', () => {
  it('ZH 3300 netto: IPV-Zeile «später», sinkt, mit dem Vorbehalt des Kantons', () => {
    const r = schwelleneffekt(imKanton('ZH', 3300), { zusatzBruttoMonat: 500, heute: HEUTE });
    const ipv = zeile(r, 'ipv');
    expect(ipv).toMatchObject({ zeitpunkt: ZEITPUNKT.SPAETER, art: ZEILEN_ART.BETRAG, kanton: 'ZH', vorbehaltKey: 'ipv.vorbehalt' });
    expect(ipv.vorherJahr).toBeGreaterThan(ipv.nachherJahr);
    expect(ipv.delta).toBeLessThan(0);
    expect(ipv.delta).toBe(Math.round((ipv.nachherJahr - ipv.vorherJahr) / 12));
    expect(r.bleibtSpaeter).toBe(500 + summeZeilen(r));
  });

  it('der Vorbehalt kommt aus dem Kantonsmodul (AG: drei Jahre, GR: Vorjahr)', () => {
    expect(zeile(schwelleneffekt(imKanton('AG', 3300), { zusatzBruttoMonat: 500, heute: HEUTE }), 'ipv').vorbehaltKey).toBe('ipv.vorbehaltAG');
    expect(zeile(schwelleneffekt(imKanton('GR', 3300), { zusatzBruttoMonat: 500, heute: HEUTE }), 'ipv').vorbehaltKey).toBe('ipv.vorbehaltGR');
  });

  it('weder heute noch nachher Anspruch → keine IPV-Zeile (nur was die Person betrifft)', () => {
    const r = schwelleneffekt(imKanton('BE', 3300), { zusatzBruttoMonat: 500, heute: HEUTE });
    expect(zeile(r, 'ipv')).toBeUndefined();
    expect(r.bleibtSpaeter).toBe(500 + summeZeilen(r));
  });

  it('IPV ohne Zahl (Prämie fehlt) → keine Zahl, kein Gesamtbetrag später; sofort bleibt', () => {
    const data = imKanton('ZH', 3300);
    delete data.versicherungen;
    const r = schwelleneffekt(data, { zusatzBruttoMonat: 500, heute: HEUTE });
    const ipv = zeile(r, 'ipv');
    expect(ipv.art).toBe(ZEILEN_ART.KEINE_ZAHL);
    expect(ipv.delta).toBeNull();
    expect(r.bleibtSpaeter).toBeNull();
    expect(r.bleibtSofort).toBeGreaterThan(0);
  });
});

describe('Schwelleneffekt: Sozialhilfe ist nicht in Version 1', () => {
  // ZH, allein, Miete 1200, Prämie 450: Bedarf rund 2700; mit 2900 netto knapp darüber → Sozialhilfe möglich.
  let r;
  beforeAll(() => { r = schwelleneffekt(imKanton('ZH', 2900), { zusatzBruttoMonat: 500, heute: HEUTE }); });

  it('Sozialhilfe möglich → gesperrt, kein Gesamtbetrag', () => {
    expect(r.gesperrt).toContain('sozialhilfe');
    expect(r.bleibtSofort).toBeNull();
    expect(r.bleibtSpaeter).toBeNull();
  });

  it('keine IPV-Zeile mit Zahl (die Prämie steckt schon im Sozialhilfe-Bedarf)', () => {
    expect(zeile(r, 'ipv')).toMatchObject({ art: ZEILEN_ART.KEINE_ZAHL, delta: null, grund: 'sozialhilfe' });
  });

  it('weit über dem Bedarf → nicht gesperrt', () => {
    expect(schwelleneffekt(imKanton('ZH', 4500), { zusatzBruttoMonat: 500, heute: HEUTE }).gesperrt).not.toContain('sozialhilfe');
  });

  it('ohne Miete und Prämie: Hinweis, dass Sozialhilfe nicht geprüft werden konnte', () => {
    const data = profil();
    delete data.versicherungen;
    data.wohnen = { postalCode: '8001' };
    expect(schwelleneffekt(data, { zusatzBruttoMonat: 500, heute: HEUTE }).hinweise).toContain('sozialhilfeUngeprueft');
    expect(schwelleneffekt(profil(), { zusatzBruttoMonat: 500, heute: HEUTE }).hinweise).not.toContain('sozialhilfeUngeprueft');
  });
});

// Abschnitt 3: Die App rechnet keinen Mietzinsbeitrag in Franken, nur eine Vorprüfung gegen die Richtgrenze.
// Die Zeile hat darum NIE eine Zahl; sie steht da, wenn der Mehrlohn den Beitrag betreffen kann, und sperrt dann
// den Gesamtbetrag «später».
describe('Schwelleneffekt: Mietzinsbeiträge', () => {
  const lauf = (...a) => schwelleneffekt(imKanton(...a), { zusatzBruttoMonat: 500, heute: HEUTE });

  it('ZG, knapp unter der Grenze (4900 netto ≈ 58 800/Jahr, Grenze 60 000): Mehrlohn überschreitet sie', () => {
    const r = lauf('ZG', 4900);
    const m = zeile(r, 'mietzins');
    expect(m).toMatchObject({ art: ZEILEN_ART.KEINE_ZAHL, delta: null, grund: 'mietzinsGrenze', zeitpunkt: ZEITPUNKT.SPAETER, grenzeJahr: 60000 });
    expect(m.einkommenVorherJahr).toBeLessThanOrEqual(60000);
    expect(m.einkommenNachherJahr).toBeGreaterThan(60000);
    expect(r.bleibtSpaeter).toBeNull();
    expect(r.bleibtSofort).toBeGreaterThan(0);
  });

  it('ZG, deutlich unter der Grenze: Beitrag kann sinken, Betrag unbekannt → keine Zahl', () => {
    const r = lauf('ZG', 3500);
    expect(zeile(r, 'mietzins')).toMatchObject({ art: ZEILEN_ART.KEINE_ZAHL, grund: 'mietzinsKannSinken' });
    expect(r.bleibtSpaeter).toBeNull();
  });

  // Fachprüfung 06.12.2026 abends (sollte 9): ZG misst das steuerbare Einkommen, tiefer als der Nettolohn der App —
  // «über der Grenze» ist dort kein sicherer Ausschluss.
  it('ZG, heute über der Grenze nach App-Einkommen → nicht vorprüfbar, keine Zahl', () => {
    const r = lauf('ZG', 6000);
    expect(zeile(r, 'mietzins')).toMatchObject({ art: ZEILEN_ART.KEINE_ZAHL, grund: 'mietzinsNichtPruefbar' });
    expect(r.bleibtSpaeter).toBeNull();
  });

  it('ZG, keine WFG-Wohnung → keine Zeile', () => {
    expect(zeile(lauf('ZG', 4900, {}, { wfgWohnung: 'nein' }), 'mietzins')).toBeUndefined();
  });

  it('BL, nur für Familien, ohne Kind → keine Zeile', () => {
    expect(zeile(lauf('BL', 4000), 'mietzins')).toBeUndefined();
  });

  it('GE, Anspruch nach Mietbelastung: nicht vorprüfbar → keine Zahl mit Grund', () => {
    expect(zeile(lauf('GE', 4000), 'mietzins')).toMatchObject({ art: ZEILEN_ART.KEINE_ZAHL, grund: 'effortBased' });
  });

  it('Kanton ohne erfasstes Programm: keine Zeile, Gemeinde-Programme bleiben «nicht gerechnet»', () => {
    const zh = lauf('ZH', 4000);
    expect(zeile(zh, 'mietzins')).toBeUndefined();
    expect(zh.nichtGerechnet).toContain('mietzinsbeitraege');
    expect(lauf('ZG', 4900).nichtGerechnet).not.toContain('mietzinsbeitraege');
  });
});

describe('Schwelleneffekt: Pensionskasse ist Guthaben, kein Verlust', () => {
  it('über der BVG-Eintrittsschwelle: PK-Anteil als Teil der Abzüge ausgewiesen', () => {
    const r = schwelleneffekt(profil(), { zusatzBruttoMonat: 500, heute: HEUTE });
    const a = zeile(r, 'abzuege');
    expect(a.davonPensionskasse).toBeGreaterThan(0);
    expect(a.davonPensionskasse).toBeLessThan(-a.delta);
    expect(a.pkEintritt).toBe(false);
  });

  it('Mehrlohn über die Eintrittsschwelle (brutto 1800 → 2300): Eintritt erkannt', () => {
    const r = schwelleneffekt(profil({ incomeType: 'brutto', monthlyIncome: 1800 }), { zusatzBruttoMonat: 500, heute: HEUTE });
    const a = zeile(r, 'abzuege');
    expect(a.pkEintritt).toBe(true);
    expect(a.davonPensionskasse).toBeGreaterThan(0);
  });
});

// ── Wächter aus der Fachprüfung der fertigen Ansicht (06.12.2026 abends, swiss-precision + sozio) ──────────────
describe('Fachprüfung: Quellensteuer geht sofort vom Lohn ab (Blocker)', () => {
  it('mögliche Quellensteuer → Steuerzeile «sofort», auch «Bleibt sofort» ohne Betrag', () => {
    const r = schwelleneffekt(profil({}, { nationality: 'german' }), { zusatzBruttoMonat: 500, heute: HEUTE });
    expect(zeile(r, 'steuern')).toMatchObject({ zeitpunkt: ZEITPUNKT.SOFORT, art: ZEILEN_ART.KEINE_ZAHL, grund: 'quellensteuer' });
    expect(r.bleibtSofort).toBeNull();
    expect(r.bleibtSpaeter).toBeNull();
  });

  it('Ausweis G → quellensteuerG «sofort», IPV ohne Zahl (Wohnsitz im Ausland)', () => {
    const r = schwelleneffekt(profil({}, {}, { ausbildung: { workPermit: 'G' } }), { zusatzBruttoMonat: 500, heute: HEUTE });
    expect(zeile(r, 'steuern')).toMatchObject({ zeitpunkt: ZEITPUNKT.SOFORT, grund: 'quellensteuerG' });
    expect(zeile(r, 'ipv')).toMatchObject({ art: ZEILEN_ART.KEINE_ZAHL, grund: 'grenzgaenger' });
    expect(r.bleibtSofort).toBeNull();
  });
});

describe('Fachprüfung: IV, Renten, Rentenalter, Erwerbsart, Geburtsdatum (Blocker)', () => {
  it.each([
    ['IV ganz', profil({ ivBezug: 'ganz' }), 'iv'],
    ['IV teil', profil({ ivBezug: 'teil' }), 'iv'],
    ['IV-Rente erfasst', profil({ ivRente: 800 }), 'iv'],
    ['AHV-Rente erfasst', profil({ ahvRente: 1200 }), 'rente'],
    ['BVG-Rente erfasst', profil({ bvgRente: 600 }), 'rente'],
    ['Referenzalter erreicht, noch angestellt', profil({}, { dateOfBirth: '1955-05-01' }), 'rente'],
    ['Erwerbsart leer', profil({ employmentType: undefined }), 'erwerbsartOffen'],
    ['ohne Geburtsdatum', profil({}, { dateOfBirth: undefined }), 'geburtsdatumFehlt'],
  ])('%s → nicht angeboten', (_n, data, grund) => {
    const r = schwelleneffekt(data, { zusatzBruttoMonat: 500, heute: HEUTE });
    expect(r.angeboten).toBe(false);
    expect(r.grund).toBe(grund);
  });

  it('Rente 0 eingetragen (z. B. Aufschub) sperrt nicht', () => {
    expect(schwelleneffekt(profil({ ahvRente: 0 }), { zusatzBruttoMonat: 500, heute: HEUTE }).angeboten).toBe(true);
  });

  it('Lernende: angeboten, IPV ohne Zahl (kann vom Einkommen der Eltern abhängen), Stipendien «nicht eingerechnet»', () => {
    const r = schwelleneffekt(profil({ employmentType: 'apprentice', monthlyIncome: 1200 }, { dateOfBirth: '2008-05-01' }), { zusatzBruttoMonat: 200, heute: HEUTE });
    expect(r.angeboten).toBe(true);
    if (!r.gesperrt.includes('sozialhilfe')) expect(zeile(r, 'ipv')).toMatchObject({ art: ZEILEN_ART.KEINE_ZAHL, grund: 'lernend' });
    expect(r.nichtGerechnet).toContain('stipendien');
  });
});

describe('Fachprüfung: 13. Monatslohn, Steuerjahr, Sozialhilfe-Grundlage', () => {
  it('mit 13. Monatslohn keine PK-Teilzeile und kein «kommen in die Pensionskasse», mit Hinweis', () => {
    const r = schwelleneffekt(profil({ dreizehnter: 'yes' }), { zusatzBruttoMonat: 500, heute: HEUTE });
    expect(zeile(r, 'abzuege')).toMatchObject({ davonPensionskasse: null, pkEintritt: false });
    expect(r.hinweise).toContain('dreizehnterPk');
  });

  it('Steuerzeile nennt das Steuerjahr der Messreihe', () => {
    expect(zeile(schwelleneffekt(profil(), { zusatzBruttoMonat: 500, heute: HEUTE }), 'steuern').steuerjahr).toBe(2026);
  });

  it('nach dem Steuerjahr der Messreihe → Steuer «keine Zahl» (nicht still mit alten Werten)', () => {
    const r = schwelleneffekt(profil(), { zusatzBruttoMonat: 500, heute: new Date(2027, 0, 15) });
    expect(zeile(r, 'steuern')).toMatchObject({ art: ZEILEN_ART.KEINE_ZAHL, grund: 'steuerjahr' });
    expect(r.bleibtSpaeter).toBeNull();
  });

  it('nur die Miete fehlt → Hinweis und IPV ohne Zahl (könnte doppelt zählen)', () => {
    const data = profil();
    data.wohnen = { postalCode: '8001' };
    const r = schwelleneffekt(data, { zusatzBruttoMonat: 500, heute: HEUTE });
    expect(r.hinweise).toContain('sozialhilfeUngeprueft');
    expect(zeile(r, 'ipv')).toMatchObject({ art: ZEILEN_ART.KEINE_ZAHL, grund: 'sozialhilfeUngeprueft' });
  });

  it('«nicht eingerechnet» nach Profil: mit Kind auch Alimentenbevorschussung und Stipendien', () => {
    const mitKind = profil({}, { household: { adults: 1, children: [{ age: 6 }] } });
    const r = schwelleneffekt(mitKind, { zusatzBruttoMonat: 500, heute: HEUTE });
    expect(r.nichtGerechnet).toEqual(expect.arrayContaining(['alimentenbevorschussung', 'stipendien']));
  });
});
