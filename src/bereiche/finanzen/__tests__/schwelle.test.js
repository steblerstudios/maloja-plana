import { describe, it, expect } from 'vitest';
import { schwelleneffekt, schwelleAngebot, ZEILEN_ART, ZEITPUNKT, NICHT_GERECHNET } from '../schwelle.js';
import { bruttoZuNettoRichtwert, nettoZuBruttoRichtwert } from '../../../data/lohnAbzuege.js';
import { steuerEingabenAusDaten, steuernFuerProfil } from '../../../data/kantonaleSteuerdaten.js';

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
  wohnen: { postalCode: '8001', city: 'Zürich' },
  ...rest,
});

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
  const r = schwelleneffekt(profil(), { zusatzBruttoMonat: 500, heute: HEUTE });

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
    expect(r.bleibtSpaeter).toBe(500 + zeile(r, 'abzuege').delta + zeile(r, 'steuern').delta);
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
    expect(r.nichtGerechnet).toEqual(NICHT_GERECHNET);
    expect(r.nichtGerechnet).toContain('ipv');
    expect(r.nichtGerechnet).toContain('sozialhilfe');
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
  const r = schwelleneffekt(profil({ childcare: 800 }), { zusatzBruttoMonat: 500, heute: HEUTE });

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
