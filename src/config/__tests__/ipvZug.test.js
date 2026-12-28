import { describe, it, expect, beforeAll, beforeEach, afterEach, vi } from 'vitest';
import { IPV_ZG, IPV_ZG_2027, IPV_ZG_JAHRE, zgWerte, ipvZugRechnen, zgReduktionsfaktor, zgReinvermoegen, zgUntergrenzeAbzug, zgWeitereEinkuenfte } from '../ipvZug.js';
import { SAEULE_3A, KEIN_PRAEMIENDECKEL } from '../kantonsModell.js';
import { calculateIPV, preloadPLZ, CANTONAL_IPV, IPV_MODULE } from '../cantonalData.js';
import { ipvAbzug } from '../../data/ipvAbzug.js';

// K31 — Prämienverbilligung Kanton Zug 2026. Neu gefasst nach der Fachprüfung #475 (28.09.2026):
// Zug RECHNET — eine Grenze für alle (RRB 2025 Ziff. 1.5), nicht unbezifferte Einzelpersonen-Grenzen.
// Quellen (gelesen 28.09.2026), Wortlaute in docs/sources/ipv-kantone-2026.md, Abschnitt ZG:
//   [1] IPVG BGS 842.6 · [2] V IPVG BGS 842.61 · [3] Broschüre IPV 2026 (12.12.2025)
//   [4] RRB 26.11.2024 «Prämienverbilligung 2025» · [5] Broschüre IPV 2025 (07.01.2025), Beispiele S. 7/8
//   [6] StG Zug BGS 632.1 (Stand 01.01.2024) §§ 16, 22, 25, 30 · [7] KVV Art. 106c Abs. 5bis
//   [8] Wegleitung zur Steuererklärung 2024, Steuerverwaltung Zug, S. 32/33 (Berufskosten)

const RP_2025 = { e: 5634.40, j: 3917.20, k: 1314.00 }; // [4] Ziff. 1.1 / [5] S. 5

describe('K31 calculateIPV für ZG, bevor das ZG-Modul geladen ist', () => {
  it('Orientierung ohne Betrag (Grund «laden»), nie ein geratener Betrag', () => {
    const r = calculateIPV({ basis: { canton: 'ZG', dateOfBirth: '1980-05-01' }, finanzen: { monthlyIncome: 2500 }, versicherungen: { kkPremium: 400 } });
    expect(r).toMatchObject({ belegt: false, amount: null, noteKey: 'ipv.orientierungOffen', offen: 'laden' });
  });
});

describe('K31 ZG: die Zahlen 2026, wörtlich aus den Quellen', () => {
  it('[3] S. 4: Richtprämien 4 984.80 / 3 472.80 / 1 224.00', () => {
    expect(IPV_ZG.richtpraemie).toEqual({ e: 4984.80, j: 3472.80, k: 1224.00 });
  });
  it('[3]/[4]: Selbstbehalt 8 %, Kürzung ab 70 000 um 0,5 % je 100, Obergrenze 89 900 — für alle', () => {
    expect(IPV_ZG.selbstbehalt).toBe(0.08);
    expect(IPV_ZG.reduktion).toEqual({ ab: 70000, obergrenze: 89900, jeHundert: 0.005, nachkommastellen: null });
  });
  it('[4] Ziff. 1.6: Kinder mind. 80 % · [2] § 1: 10 % Reinvermögen, Kinderabzug 8 500 · [3]: unter 50 keine Auszahlung', () => {
    expect(IPV_ZG.mindestanteilKind).toBe(0.8);
    expect(IPV_ZG.vermoegenAnteil).toBe(0.10);
    expect(IPV_ZG.kinderabzug).toBe(8500);
    expect(IPV_ZG.mindestbetrag).toBe(50);
    expect(IPV_ZG.basisjahrAbstand).toBe(2);
    expect(IPV_ZG.jahr).toBe(2026);
  });
  it('[6] § 30 lit. g: Versicherungsabzug 3 000, ohne Beiträge d/e um die Hälfte (4 500), + 1 000 je Kind · [1] § 11: 30. April / 30. September', () => {
    expect(IPV_ZG.versicherungsabzug).toEqual({ alleinstehend: 3000, ohneBeitraege: 4500, jeKind: 1000 });
    expect(IPV_ZG.frist).toEqual({ monatTag: '04-30', verspaetetBis: '09-30' });
  });
  it('[8] S. 32/33: Berufskosten 3 % (2 000–4 000), Fahrkosten bis 6 000, Verpflegung 3 200 · [6] § 30 lit. l: Drittbetreuung 25 000 je Kind unter 14', () => {
    expect(IPV_ZG.berufskosten).toEqual({ satz: 0.03, min: 2000, max: 4000, fahrkostenMax: 6000, verpflegungMax: 3200 });
    expect(IPV_ZG.drittbetreuung).toEqual({ jeKind: 25000, unterAlter: 14 });
  });
  it('Säule 3a (V IPVG § 1 lit. c) → Regel `voll`; kein Deckel (KVV 106c Abs. 5bis) → KEIN_PRAEMIENDECKEL.ZG', () => {
    expect(SAEULE_3A.voll.kantone).toMatch(/ZG/);
    expect(KEIN_PRAEMIENDECKEL.ZG).toMatch(/106c/);
  });
});

describe('K31 ZG: die zwei amtlichen Beispiele [5] (Werte 2025) — jede Zahl', () => {
  it('Beispiel 1, alleinstehend: 25 000 + 500 + 1 000 + 2 000 = 28 500 → 2 280 → Anspruch 3 354.40', () => {
    const r = ipvZugRechnen({ personen: ['e'], me: 25000 + 500 + 1000 + 2000, richtpraemie: RP_2025 });
    expect(r.selbstbehalt).toBeCloseTo(2280, 9);
    expect(r.summe).toBeCloseTo(5634.40, 9);
    expect(r.total).toBeCloseTo(3354.40, 9);
  });
  it('Beispiel 2, Familie (2 Erw., 1 jung, 2 Kinder): 42 800 → 3 424; 17 814 → 14 390; Mindestgarantie 4 061 → höherer Betrag 14 390', () => {
    const me = 61000 + 1300 + 5000 + 1000 - 3 * 8500;
    expect(me).toBe(42800);
    const r = ipvZugRechnen({ personen: ['e', 'e', 'j', 'k', 'k'], me, richtpraemie: RP_2025 });
    expect(r.selbstbehalt).toBeCloseTo(3424, 9);
    expect(r.summe).toBeCloseTo(17814, 9);
    expect(r.ordentlich).toBeCloseTo(14390, 9);
    expect(r.mindestgarantie).toBeCloseTo(1958.60 + 2102.40, 9);
    expect(r.total).toBeCloseTo(14390, 9);
  });
});

describe('K31 ZG: Rechnung 2026', () => {
  it('Einkommen 0: volle Richtprämie; Nullpunkt Einzelperson 4 984.80 / 8 % = 62 310', () => {
    expect(ipvZugRechnen({ personen: ['e'], me: 0 }).total).toBeCloseTo(4984.80, 9);
    const r = ipvZugRechnen({ personen: ['e'], me: 62310 });
    expect(r.nullpunkt).toBeCloseTo(62310, 6);
    expect(r.total).toBe(0);
    expect(r.grund).toBe('ueberGrenze');
  });
  it('Handrechnung: 30 000 → 4 984.80 − 2 400 = 2 584.80', () => {
    expect(ipvZugRechnen({ personen: ['e'], me: 30000 }).total).toBeCloseTo(2584.80, 9);
  });
  it('Mindestbetrag-Band: 61 800 → 40.80 (unter 50)', () => {
    const r = ipvZugRechnen({ personen: ['e'], me: 61800 });
    expect(r.total).toBeCloseTo(40.80, 9);
    expect(r.grund).toBe('mindestbetrag');
  });
  it('Reduktionsfaktor [4] Ziff. 1.5: je angefangene 100, aufgerundet, über 89 900 null', () => {
    expect(zgReduktionsfaktor(70000)).toBe(1);
    expect(zgReduktionsfaktor(70001)).toBeCloseTo(0.995, 12);
    expect(zgReduktionsfaktor(75050)).toBeCloseTo(1 - 0.005 * 51, 12);
    expect(zgReduktionsfaktor(89900)).toBeCloseTo(0.005, 12);
    expect(zgReduktionsfaktor(89901)).toBe(0);
  });
  it('Mindestgarantie gewinnt: 1 Erw. + 2 Kinder, 70 000 → 1 832.80 ordentlich, 1 958.40 garantiert → 1 958.40', () => {
    const r = ipvZugRechnen({ personen: ['e', 'k', 'k'], me: 70000 });
    expect(r.ordentlich).toBeCloseTo(1832.80, 9);
    expect(r.mindestgarantie).toBeCloseTo(1958.40, 9);
    expect(r.total).toBeCloseTo(1958.40, 9);
  });
  it('gekürzter Anspruch: keine Mindestgarantie mehr (nur «nicht reduziert», Ziff. 1.6)', () => {
    const r = ipvZugRechnen({ personen: ['e', 'k', 'k'], me: 70001 });
    expect(r.faktor).toBeCloseTo(0.995, 12);
    expect(r.mindestgarantie).toBe(0);
    expect(r.total).toBeCloseTo(Math.round((7432.8 - 0.08 * 70001) * 100) / 100 * 0.995, 1);
  });
  it('Untergrenze der Abzüge (Fixrunde 2): Pauschale + Fahrkosten + Verpflegung + Versicherung voll', () => {
    // 60 000 Lohn: 3 % = 1 800 → Minimum 2 000; + 6 000 + 3 200; + 3 000 (ohne Rücksicht auf die Prämie)
    expect(zgUntergrenzeAbzug({ monthlyIncome: 5000 }, [])).toBe(2000 + 6000 + 3200 + 3000);
    // 150 000 Lohn: 3 % = 4 500 → Maximum 4 000
    expect(zgUntergrenzeAbzug({ monthlyIncome: 12500 }, [])).toBe(4000 + 9200 + 3000);
    // 100 000 Lohn: 3 % = 3 000
    expect(zgUntergrenzeAbzug({ monthlyIncome: 100000 / 12 }, [])).toBeCloseTo(3000 + 9200 + 3000, 9);
    // unter 2 000 Lohn: Abzug = Einkommen [8]
    expect(zgUntergrenzeAbzug({ sideIncome: 125 }, [])).toBe(1500 + 9200 + 3000);
    // ohne Lohn (z. B. nur Rente): keine Berufskosten, Versicherungsabzug um die Hälfte höher
    expect(zgUntergrenzeAbzug({ ahvRente: 3000 }, [])).toBe(4500);
    // Kinder: + 1 000 je Kind
    expect(zgUntergrenzeAbzug({}, [5, 10])).toBe(4500 + 2000);
  });
  it('Untergrenze: bezahlte Alimente ×12 (§ 30 lit. c), Kinderbetreuung ×12 bis 25 000 je Kind unter 14 im Basisjahr (§ 30 lit. l)', () => {
    expect(zgUntergrenzeAbzug({ alimentePaid: 500 }, [])).toBe(4500 + 6000);
    expect(zgUntergrenzeAbzug({ alimentePaid: -500 }, [])).toBe(4500);
    // 5 und 15 im Anspruchsjahr = 3 und 13 im Basisjahr → beide zählen, 36 000 < 50 000
    expect(zgUntergrenzeAbzug({ childcare: 3000 }, [5, 15])).toBe(4500 + 2000 + 36000);
    // 16 im Anspruchsjahr = 14 im Basisjahr → zählt nicht mehr: Deckel 25 000
    expect(zgUntergrenzeAbzug({ childcare: 3000 }, [5, 16])).toBe(4500 + 2000 + 25000);
    expect(zgUntergrenzeAbzug({ childcare: 3000 }, [])).toBe(4500);
  });
  it('weitere Einkünfte (B3): erhaltene Alimente und Familienzulagen ×12, unlesbar/negativ = 0', () => {
    expect(zgWeitereEinkuenfte({ alimenteReceived: 1500, familienzulagen: 300 })).toBe(21600);
    expect(zgWeitereEinkuenfte({ alimenteReceived: 'x', familienzulagen: -300 })).toBe(0);
  });
  it('Reinvermögen = erfasste Posten − Kreditkarte − Darlehen', () => {
    expect(zgReinvermoegen({ savingsAccount: 50000, loans: 20000, creditCardBalance: 1000 })).toBe(29000);
    expect(zgReinvermoegen({ savingsAccount: 1000, loans: 5000 })).toBe(0);
  });
});

// Werte 2027 (gelesen 28.12.2026): [9] RRB 10.11.2026 · [10] Amtsblatt 03.12.2026, RS-ZG15-0000000202 ·
// [11] Broschüre 2027 (23.12.2026) · [12] Wegleitung zur Steuererklärung 2025, S. 32/33, 37, 38.
describe('K31 ZG: Werte und Regel 2027', () => {
  const w = { werte: IPV_ZG_2027 };
  it('[10] Richtprämien, 8 %, Kinderabzug 8 500, Mindestbetrag 50, Kinder 80 %, Grenze 70 000 / 99 900', () => {
    expect(IPV_ZG_2027).toMatchObject({
      jahr: 2027, basisjahrAbstand: 2, richtpraemie: { e: 5202.00, j: 3591.60, k: 1286.40 },
      selbstbehalt: 0.08, kinderabzug: 8500, mindestbetrag: 50, mindestanteilKind: 0.8, vermoegenAnteil: 0.10,
      reduktion: { ab: 70000, obergrenze: 99900, jeHundert: 1 / 300, nachkommastellen: 3 },
      frist: { monatTag: '04-30', verspaetetBis: '09-30' },
    });
  });
  it('[12] Steuerperiode 2025: Versicherungsabzug 3 500 / 5 300 / 1 100, Drittbetreuung 25 400, Berufskosten unverändert', () => {
    expect(IPV_ZG_2027.versicherungsabzug).toEqual({ alleinstehend: 3500, ohneBeitraege: 5300, jeKind: 1100 });
    expect(IPV_ZG_2027.drittbetreuung).toEqual({ jeKind: 25400, unterAlter: 14 });
    expect(IPV_ZG_2027.berufskosten).toEqual(IPV_ZG.berufskosten);
    expect(zgUntergrenzeAbzug({ monthlyIncome: 5000 }, [], IPV_ZG_2027)).toBe(2000 + 9200 + 3500);
    expect(zgUntergrenzeAbzug({ childcare: 3000 }, [5, 16], IPV_ZG_2027)).toBe(5300 + 2200 + 25400);
  });
  it('Jahrestabelle: 2026 und 2027, sonst nichts', () => {
    expect(IPV_ZG_JAHRE).toEqual({ 2026: IPV_ZG, 2027: IPV_ZG_2027 });
    expect(zgWerte(2025)).toBe(null);
    expect(zgWerte(2028)).toBe(null);
  });
  it('[9] Ziff. 1.5: 1/3 % je angefangene 100, Faktor auf drei Stellen, Ende über 99 900', () => {
    const f = (me) => zgReduktionsfaktor(me, IPV_ZG_2027);
    expect(f(70000)).toBe(1);
    expect(f(70001)).toBe(0.997); // 1 − 0.00333 = 0.99667
    expect(f(70100)).toBe(0.997);
    expect(f(70200)).toBe(0.993); // 0.99333
    expect(f(70300)).toBe(0.99);
    expect(f(85000)).toBe(0.5);
    expect(f(89901)).toBe(0.333); // 90 000 → 1/3; 2026 schon null
    expect(f(99900)).toBe(0.003); // 0.00333
    expect(f(99901)).toBe(0);
  });
  it('2026 bleibt bei 0,5 % ohne diese Rundung und bei 89 900', () => {
    expect(zgReduktionsfaktor(85000)).toBeCloseTo(0.25, 12);
    expect(zgReduktionsfaktor(89901)).toBe(0);
  });
  it('Handrechnung: Einzelperson 30 000 → 2 802; Nullpunkt 65 025, mit einem Kind 81 105', () => {
    expect(ipvZugRechnen({ personen: ['e'], me: 30000, ...w }).total).toBeCloseTo(2802, 9);
    expect(ipvZugRechnen({ personen: ['e'], me: 65025, ...w })).toMatchObject({ total: 0, grund: 'ueberGrenze' });
    expect(ipvZugRechnen({ personen: ['e', 'k'], me: 0, ...w }).nullpunkt).toBeCloseTo(81105, 6);
  });
  it('gekürzt: 1 Erw. + 2 Kinder, 85 000 → (7 774.80 − 6 800) × 0.5 = 487.40; ohne Mindestgarantie', () => {
    const r = ipvZugRechnen({ personen: ['e', 'k', 'k'], me: 85000, ...w });
    expect(r).toMatchObject({ faktor: 0.5, mindestgarantie: 0 });
    expect(r.total).toBeCloseTo(487.40, 9);
  });
  it('neu über 89 900: 1 Erw. + 3 Kinder, 95 000 → (9 061.20 − 7 600) × 0.167 = 244.02; 2026 null', () => {
    expect(ipvZugRechnen({ personen: ['e', 'k', 'k', 'k'], me: 95000, ...w }).total).toBeCloseTo(244.02, 9);
    expect(ipvZugRechnen({ personen: ['e', 'k', 'k', 'k'], me: 95000 }).total).toBe(0);
  });
  it('[12] S. 34 Nebenerwerb: eigene Pauschale 20 % (800–2 400) neben dem Hauptlohn, nur Datensatz 2027', () => {
    const f = { monthlyIncome: 5650, sideIncome: 1000 };
    // 3 % von 67 800 = 2 034; 20 % von 12 000 = 2 400
    expect(zgUntergrenzeAbzug(f, [], IPV_ZG_2027)).toBeCloseTo(2034 + 2400 + 9200 + 3500, 9);
    expect(zgUntergrenzeAbzug(f, [])).toBeCloseTo(0.03 * 79800 + 9200 + 3000, 9);
    // kleiner Nebenverdienst: höchstens der Nebenverdienst selbst (600); nur Nebenerwerb wie bisher
    expect(zgUntergrenzeAbzug({ monthlyIncome: 5000, sideIncome: 50 }, [], IPV_ZG_2027)).toBe(2000 + 600 + 9200 + 3500);
    expect(zgUntergrenzeAbzug({ sideIncome: 125 }, [], IPV_ZG_2027)).toBe(1500 + 9200 + 3500);
  });
  it('Mindestgarantie greift: 1 Erw. + 1 Kind, 70 000 → 888.40 ordentlich, 1 029.12 garantiert; ab 70 001 nicht mehr', () => {
    const r = ipvZugRechnen({ personen: ['e', 'k'], me: 70000, ...w });
    expect(r.ordentlich).toBeCloseTo(888.40, 9);
    expect(r.total).toBeCloseTo(1029.12, 9);
    expect(ipvZugRechnen({ personen: ['e', 'k'], me: 70001, ...w }).total).toBeCloseTo(885.66, 9);
  });
  it('Mindestgarantie 80 %: 1 Erw. + 2 Kinder, 70 000 → 2 174.80 ordentlich gegen 2 058.24', () => {
    const r = ipvZugRechnen({ personen: ['e', 'k', 'k'], me: 70000, ...w });
    expect(r.ordentlich).toBeCloseTo(2174.80, 9);
    expect(r.mindestgarantie).toBeCloseTo(2058.24, 9);
    expect(r.total).toBeCloseTo(2174.80, 9);
  });
});

describe('K31 calculateIPV für ZG (App-Angaben → Modell)', () => {
  beforeAll(async () => {
    preloadPLZ();
    await import('../ipvZug.js');
    await new Promise((r) => setTimeout(r, 0));
  });
  beforeEach(() => { vi.useFakeTimers({ toFake: ['Date'] }); vi.setSystemTime(new Date('2026-09-28T12:00:00')); });
  afterEach(() => { vi.useRealTimers(); });

  const person = ({ monthlyIncome = 0, children = [], dob = '1980-05-01', kkPremium = 400, finanzen = {}, basis = {} } = {}) => ({
    basis: { canton: 'ZG', dateOfBirth: dob, maritalStatus: 'single', household: { adults: 1, children }, ...basis },
    finanzen: { monthlyIncome, ...finanzen },
    wohnen: {},
    versicherungen: kkPremium != null ? { kkPremium } : {},
  });

  it('belegt, mit Quelle; keine Musterwerte, keine Grenze; Register ohne PLZ', () => {
    expect(CANTONAL_IPV.ZG.beleg.quelle).toMatch(/BGS 842\.6/);
    for (const k of ['maxIncome', 'subsidySingle', 'subsidyFamily', 'subsidyChild']) expect(CANTONAL_IPV.ZG[k]).toBe(null);
    expect(IPV_MODULE.ZG.brauchtPLZ).toBe(false);
  });

  it('🛑 B1: eine Einzelperson bekommt einen Betrag — 30 000 → 2 585 im Jahr', () => {
    const r = calculateIPV(person({ monthlyIncome: 2500 }));
    expect(r).toMatchObject({ belegt: true, eligible: true, annual: 2585, amount: 215, jahr: 2026, basisjahr: 2024, vorbehaltKey: 'ipv.vorbehaltZG', jahrKey: 'ipv.jahrEineRegion' });
    expect(r.maxAnnual).toBe(4985);
    expect(r.cantonData.maxIncome).toBe(null);
  });

  it('kein Deckel: bei tiefer eigener Prämie bleibt der Betrag (KEIN_PRAEMIENDECKEL.ZG)', () => {
    expect(calculateIPV(person({ monthlyIncome: 2500, kkPremium: 100 })).annual).toBe(2585);
    expect(calculateIPV(person({ monthlyIncome: 2500, kkPremium: null })).annual).toBe(2585);
  });

  it('🛑 B2: knapp über 62 310 (Nettolohn) kein «Nicht berechtigt» — das Reineinkommen ist tiefer', () => {
    // 5 200 × 12 = 62 400; Untergrenze − 2 000 − 9 200 − 3 000 = 48 200 → Betrag ≥ 50
    expect(calculateIPV(person({ monthlyIncome: 5200 }))).toMatchObject({ belegt: false, amount: null, offen: 'zgNaeherung' });
  });

  it('🛑 Re-Review B1: ohne erfasste Prämie greift der Versicherungsabzug trotzdem — 5 200 → keine «Nicht berechtigt»', () => {
    expect(calculateIPV(person({ monthlyIncome: 5200, kkPremium: null }))).toMatchObject({ belegt: false, amount: null, offen: 'zgNaeherung' });
    expect(calculateIPV(person({ monthlyIncome: 5200, kkPremium: 50 }))).toMatchObject({ offen: 'zgNaeherung' });
  });

  it('🛑 Re-Review B2: mit Berufskosten-Pauschale kein Verdikt bis rund 76 200 Nettolohn', () => {
    // 6 000 × 12 = 72 000 → 72 000 − 2 160 − 9 200 − 3 000 = 57 640 → 373.60 ≥ 50 (vorher: «kein Anspruch»)
    expect(calculateIPV(person({ monthlyIncome: 6000 }))).toMatchObject({ offen: 'zgNaeherung' });
    // 6 300 × 12 = 75 600 → 75 600 − 2 268 − 12 200 = 61 132 → 94.24 ≥ 50
    expect(calculateIPV(person({ monthlyIncome: 6300 }))).toMatchObject({ offen: 'zgNaeherung' });
  });

  it('erst wenn auch die Untergrenze nicht reicht: «kein Anspruch»', () => {
    // 6 500 × 12 = 78 000 → 78 000 − 2 340 − 12 200 = 63 460 → 8 % = 5 076.80 > 4 984.80
    expect(calculateIPV(person({ monthlyIncome: 6500 }))).toMatchObject({ belegt: true, eligible: false, amount: 0, noteKey: 'ipv.zgKeinAnspruch' });
    expect(calculateIPV(person({ monthlyIncome: 6500, kkPremium: null }))).toMatchObject({ eligible: false, noteKey: 'ipv.zgKeinAnspruch' });
  });

  it('nur Rente, kein Lohn: keine Berufskosten, Versicherungsabzug 4 500 (§ 30 lit. g)', () => {
    // 5 500 × 12 = 66 000 − 4 500 = 61 500 → 64.80 ≥ 50 → Näherung; 5 600 → 62 700 → 0 → Verdikt
    expect(calculateIPV(person({ finanzen: { ahvRente: 5500 } }))).toMatchObject({ offen: 'zgNaeherung' });
    expect(calculateIPV(person({ finanzen: { ahvRente: 5600 } }))).toMatchObject({ eligible: false, noteKey: 'ipv.zgKeinAnspruch' });
  });

  it('⚠️ bezahlte Unterhaltsbeiträge: in der Untergrenze abgezogen, nicht mehr pauschal Näherung', () => {
    // 12 500 + 500 bezahlt: 150 000 − 4 000 − 9 200 − 3 000 − 6 000 = 127 800 → weit über 89 900
    expect(calculateIPV(person({ monthlyIncome: 12500, finanzen: { alimentePaid: 500 } }))).toMatchObject({ eligible: false, noteKey: 'ipv.zgKeinAnspruch' });
    // 6 500 + 200 bezahlt: 63 460 − 2 400 = 61 060 → 100 ≥ 50 → Näherung
    expect(calculateIPV(person({ monthlyIncome: 6500, finanzen: { alimentePaid: 200 } }))).toMatchObject({ offen: 'zgNaeherung' });
  });

  it('Kinderbetreuung (§ 30 lit. l) in der Untergrenze — nur für Kinder unter 14 im Basisjahr', () => {
    // 9 000 × 12 = 108 000 − 8 500 = 99 500; Untergrenze − 3 240 − 9 200 − 4 000 = 83 060 → kein Anspruch
    const kind = (age) => person({ monthlyIncome: 9000, children: [{ age }], finanzen: { childcare: 1000 } });
    expect(calculateIPV(person({ monthlyIncome: 9000, children: [{ age: 5 }] }))).toMatchObject({ noteKey: 'ipv.zgKeinAnspruch' });
    // + 12 000 Betreuung → 71 060 → Faktor 0.945 × 524 = 495.18 ≥ 50 → Näherung
    expect(calculateIPV(kind(5))).toMatchObject({ offen: 'zgNaeherung' });
    // 17 im Anspruchsjahr = 15 im Basisjahr: kein Abzug
    expect(calculateIPV(kind(17))).toMatchObject({ noteKey: 'ipv.zgKeinAnspruch' });
  });

  it('«unter dem Mindestbetrag» als Verdikt praktisch nie: die Untergrenze liegt mindestens 3 000 tiefer', () => {
    // 61 800 → 40.80 < 50; Untergrenze 61 800 − 14 054 → weit über 50
    expect(calculateIPV(person({ monthlyIncome: 61800 / 12, kkPremium: null }))).toMatchObject({ offen: 'zgNaeherung' });
    expect(calculateIPV(person({ finanzen: { ahvRente: 61800 / 12 } }))).toMatchObject({ offen: 'zgNaeherung' });
  });

  it('10 % des Reinvermögens: Darlehen mindern es', () => {
    const ohne = calculateIPV(person({ monthlyIncome: 2500 })).annual;
    expect(ohne - calculateIPV(person({ monthlyIncome: 2500, finanzen: { savingsAccount: 20000 } })).annual).toBe(Math.round(0.08 * 2000));
    expect(calculateIPV(person({ monthlyIncome: 2500, finanzen: { savingsAccount: 20000, loans: 20000 } })).annual).toBe(ohne);
  });

  it('Säule 3a steckt im Nettoeinkommen (Regel voll): keine Wirkung', () => {
    expect(calculateIPV(person({ monthlyIncome: 2500, finanzen: { pension3a: 7000 } })).annual).toBe(calculateIPV(person({ monthlyIncome: 2500 })).annual);
  });

  it('mit einem Kind (5 Jahre): 48 000 − 8 500 = 39 500 → 6 208.80 − 3 160 = 3 048.80', () => {
    expect(calculateIPV(person({ monthlyIncome: 4000, children: [{ age: 5 }] }))).toMatchObject({ eligible: true, annual: 3049 });
  });

  it('🛑 Re-Review B3: erhaltene Alimente und Familienzulagen zählen (StG § 22 lit. f, § 16) — 1 Kind, 4 000 + 1 500 + 300 → 1 321', () => {
    const kind = (finanzen) => person({ monthlyIncome: 4000, children: [{ age: 5 }], finanzen });
    // 48 000 + 18 000 + 3 600 − 8 500 = 61 100 → 6 208.80 − 4 888 = 1 320.80
    expect(calculateIPV(kind({ alimenteReceived: 1500, familienzulagen: 300 }))).toMatchObject({ eligible: true, annual: 1321 });
    // je Feld einzeln: nur Alimente 57 500 → 1 608.80; nur Zulagen 43 100 → 2 760.80
    expect(calculateIPV(kind({ alimenteReceived: 1500 })).annual).toBe(1609);
    expect(calculateIPV(kind({ familienzulagen: 300 })).annual).toBe(2761);
    // bezahlte Alimente mindern den Betrag NICHT (nur die Untergrenze des Verdikts)
    expect(calculateIPV(kind({ alimentePaid: 500 })).annual).toBe(3049);
  });

  it('Antrag Pflicht: statt «Berechtigt» die Überschrift «nur auf Antrag» (antragNoetig)', () => {
    expect(calculateIPV(person({ monthlyIncome: 2500 }))).toMatchObject({ eligible: true, antragNoetig: true });
  });

  it('K2: ein 2026 geborenes Kind zählt für 2026 nicht (Verhältnisse am 1. Januar)', () => {
    expect(calculateIPV(person({ monthlyIncome: 2500, children: [{ birthDate: '2026-03-01' }] })).annual)
      .toBe(calculateIPV(person({ monthlyIncome: 2500 })).annual);
    expect(calculateIPV(person({ monthlyIncome: 2500, children: [{ birthDate: '2025-12-31' }] })).annual)
      .not.toBe(calculateIPV(person({ monthlyIncome: 2500 })).annual);
  });

  it('Gesuch-Pflicht: im Budget wird nichts abgezogen (gesuchNoetig, eigener Satz)', () => {
    const data = person({ monthlyIncome: 2500 });
    expect(calculateIPV(data)).toMatchObject({ gesuchNoetig: true, gesuchNichtAbgezogenKey: 'ipv.zgGesuchNichtAbgezogen' });
    expect(ipvAbzug(data)).toEqual({ betrag: 0, grund: 'gesuchNoetig', frist: null });
  });

  it('Frist § 11 [1]: bis 30. April läuft sie, danach der Satz mit 30. September', () => {
    vi.setSystemTime(new Date('2026-04-30T18:00:00'));
    expect(calculateIPV(person({ monthlyIncome: 2500 }))).toMatchObject({ noteKey: 'ipv.zgFristLaeuft', noteParams: { jahr: 2026, folgejahr: 2027 } });
    vi.setSystemTime(new Date('2026-05-01T08:00:00'));
    expect(calculateIPV(person({ monthlyIncome: 2500 }))).toMatchObject({ noteKey: 'ipv.zgFristVorbei' });
  });

  it('Alter nach Jahrgang [3]: 2000 ist erwachsen, 2001 nicht; Kinder 2008 und jünger', () => {
    expect(calculateIPV(person({ monthlyIncome: 2500, dob: '2000-12-31' })).belegt).toBe(true);
    expect(calculateIPV(person({ monthlyIncome: 2500, dob: '2001-01-01' }))).toMatchObject({ offen: 'alter' });
    expect(calculateIPV(person({ monthlyIncome: 2500, children: [{ birthDate: '2007-12-31' }] }))).toMatchObject({ offen: 'haushalt' });
    expect(calculateIPV(person({ monthlyIncome: 2500, children: [{ age: 18 }] }))).toMatchObject({ offen: 'haushalt' });
    expect(calculateIPV(person({ monthlyIncome: 2500, children: [{ age: 17 }] })).belegt).toBe(true);
    expect(calculateIPV(person({ monthlyIncome: 2500, children: [{ age: 0 }] }))).toMatchObject({ offen: 'alter' });
  });

  it('Paare, Konkubinat, negatives Einkommen: Orientierung mit Grund', () => {
    expect(calculateIPV(person({ monthlyIncome: 2500, basis: { maritalStatus: 'married' } }))).toMatchObject({ offen: 'haushalt' });
    expect(calculateIPV(person({ monthlyIncome: 2500, basis: { maritalStatus: 'cohabiting' } }))).toMatchObject({ offen: 'haushalt' });
    expect(calculateIPV(person({ monthlyIncome: -100 }))).toMatchObject({ offen: 'einkommenNegativ' });
  });

  it('🛑 31.12.2026 rechnet mit 2026, 01.01.2027 mit 2027', () => {
    vi.setSystemTime(new Date('2026-12-31T23:59:00'));
    expect(calculateIPV(person({ monthlyIncome: 2500 }))).toMatchObject({ jahr: 2026, basisjahr: 2024, annual: 2585, maxAnnual: 4985, noteKey: 'ipv.zgFristVorbei' });
    vi.setSystemTime(new Date('2027-01-01T00:01:00'));
    expect(calculateIPV(person({ monthlyIncome: 2500 }))).toMatchObject({ belegt: true, jahr: 2027, basisjahr: 2025, annual: 2802, maxAnnual: 5202, noteKey: 'ipv.zgFristLaeuft', noteParams: { jahr: 2027, folgejahr: 2028 } });
  });

  it('2027: Verdikt auf der Untergrenze mit den Steuerwerten 2025, Obergrenze des Jahres im Satz', () => {
    // 6 700 × 12 = 80 400 − 2 412 − 9 200 − 3 500 = 65 288 → 8 % = 5 223.04 > 5 202
    expect(calculateIPV(person({ monthlyIncome: 6700 }))).toMatchObject({ noteKey: 'ipv.zgKeinAnspruch', noteParams: { obergrenze: '89’900' } });
    vi.setSystemTime(new Date('2027-02-01T12:00:00'));
    expect(calculateIPV(person({ monthlyIncome: 6700 }))).toMatchObject({ eligible: false, noteKey: 'ipv.zgKeinAnspruch', noteParams: { obergrenze: '99’900' } });
    // 6 500: 78 000 − 2 340 − 12 700 = 62 960 → 165.20 ≥ 50 → 2027 kein Verdikt mehr
    expect(calculateIPV(person({ monthlyIncome: 6500 }))).toMatchObject({ offen: 'zgNaeherung' });
  });

  it('2027: Haupt- und Nebenerwerb knapp über der Grenze — kein vorschnelles «kein Anspruch»', () => {
    vi.setSystemTime(new Date('2027-02-01T12:00:00'));
    // 79 800 − 17 134 = 62 666 → 5 202 − 5 013.28 = 188.72 ≥ 50
    expect(calculateIPV(person({ monthlyIncome: 5650, finanzen: { sideIncome: 1000 } }))).toMatchObject({ offen: 'zgNaeherung' });
  });

  it('2027: Jahrgänge [11] — 2001 ist erwachsen, 2002 nicht; Kinder 2009 bis 2026', () => {
    vi.setSystemTime(new Date('2027-02-01T12:00:00'));
    expect(calculateIPV(person({ monthlyIncome: 2500, dob: '2001-12-31' })).belegt).toBe(true);
    expect(calculateIPV(person({ monthlyIncome: 2500, dob: '2002-01-01' }))).toMatchObject({ offen: 'alter' });
    const kind = (birthDate) => calculateIPV(person({ monthlyIncome: 2500, children: [{ birthDate }] }));
    expect(kind('2008-12-31')).toMatchObject({ offen: 'haushalt' });
    // 30 000 − 8 500 = 21 500 → 6 488.40 − 1 720 = 4 768.40
    expect(kind('2009-01-01').annual).toBe(4768);
    expect(kind('2026-12-31').annual).toBe(4768);
    expect(kind('2027-01-01').annual).toBe(2802);
  });

  it('2027: nach dem 30. April der Satz zur verpassten Frist', () => {
    vi.setSystemTime(new Date('2027-04-30T18:00:00'));
    expect(calculateIPV(person({ monthlyIncome: 2500 }))).toMatchObject({ noteKey: 'ipv.zgFristLaeuft' });
    vi.setSystemTime(new Date('2027-05-01T08:00:00'));
    expect(calculateIPV(person({ monthlyIncome: 2500 }))).toMatchObject({ noteKey: 'ipv.zgFristVorbei', noteParams: { jahr: 2027, folgejahr: 2028 } });
  });

  it('ab 2028 keine Zahl mehr', () => {
    vi.setSystemTime(new Date('2028-01-01T12:00:00'));
    expect(calculateIPV(person({ monthlyIncome: 2500 }))).toMatchObject({ belegt: false, amount: null, offen: 'jahr' });
  });
});
