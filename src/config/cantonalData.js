// Kantonale Werte (SKOS-Grundbedarf, IPV, EL, Mietzinsmaxima) — ändern jährlich.
// Ein Datei-weiter Datenstand (CANTONAL_DATA_VERSION '2024/2025') wurde am 16.09.2026
// entfernt: nirgends angezeigt, und ein Stand für die ganze Datei datiert Werte mit
// unterschiedlichem Prüfstand falsch. Stände je Block, z. B. SKOS_DATA_VERSION in data/sozialhilfeRechner.js.
import { zahltBeitraegeSelbst } from '../utils/monatsrechnung.js';
import { hatAusweisFNS } from '../data/ausweis.js';
import { partnerEinkommenRoh } from '../utils/partnereinkommen.js';
import { unterstuetzungseinheit, wohnkostenAnteil, vermoegensFelder, vermoegenSumme, kinderEinnahmenOffen, verfuegbarUeberFreibetrag, bvgHerausloesen } from '../utils/unterstuetzungseinheit.js';
import { dreizehnterStatus, hauptlohnMonate } from '../utils/dreizehnter.js';
import { vermoegensfreibetragKanton } from '../data/vermoegensfreibetragKanton.js';
import { vermoegensfreibetragUnbestaetigt } from '../data/vermoegensfreibetragUnbestaetigt.js';
import { renteOhneBetrag, rentenMonat, frankenSumme } from '../utils/unterstuetzungseinheit.js';
import { sozialhilfeBilanz, istErwerbstaetig, freibetragGilt, KNAPP_OBEN } from '../data/sozialhilfeKern.js';
import { grundbedarf as skosGrundbedarf, gblStand, gblHinweis, grundbedarfNachWohnform } from '../data/skosGrundbedarf.js';
import { integrationsForfait } from '../data/grundbedarfKanton.js';
import { nettoMonatAusProfil, alterUndRentenalter } from '../utils/nettoAusProfil.js';

// PLZ → Kanton/Gemeinde, Kantonscodes und -namen liegen seit 28.09.2026 in kantonPLZ.js (klein, für
// die Startdatei). Hier nur weitergereicht, damit bestehende Importe gültig bleiben.
import { plzModul, preloadPLZModul } from './kantonPLZ.js';
export { cantonFromPLZ, gemeindeFromPLZ, CANTON_CODES, getCantonName } from './kantonPLZ.js';

// K31: das Register der kantonalen Prämienverbilligungs-Modelle. Je Kanton ein eigenes, nachgeladenes
// Modul (eigener Chunk, hält die Startdatei klein); `fn` ist der Name der Einstiegsfunktion darin.
// Bis 28.09.2026 stand hier je Kanton ein eigener `if`-Block mit eigener Modul-Variable — bei fünf
// Kantonen lesbar, bei 26 nicht mehr, und jeder Block kostete Startbündel (65-kB-Deckel, npm run size).
// Ein neuer Kanton trägt sich hier mit EINER Zeile ein; die Reihenfolge der Riegel, die Formel und
// die Vorbehalte bleiben im Kantonsmodul (config/kantonsModell.js erklärt, was gemeinsam ist).
//
//   brauchtPLZ: false  — nur, wo der Kanton keine Prämienregion kennt und darum nicht auf die
//                        PLZ-Daten wartet (AG: V KVGG § 4 Abs. 1, kantonsweiter Durchschnitt).
//                        Ohne Angabe wartet der Kanton auf Modul UND PLZ-Daten.
export const IPV_MODULE = {
  ZH: { laden: () => import('./ipvZuerich.js'), fn: 'ipvZuerich' },
  BE: { laden: () => import('./ipvBern.js'), fn: 'ipvBern' },
  AG: { laden: () => import('./ipvAargau.js'), fn: 'ipvAargau', brauchtPLZ: false },
  SG: { laden: () => import('./ipvStGallen.js'), fn: 'ipvStGallen' },
  LU: { laden: () => import('./ipvLuzern.js'), fn: 'ipvLuzern' },
  BS: { laden: () => import('./ipvBaselStadt.js'), fn: 'ipvBaselStadt', brauchtPLZ: false },
  FR: { laden: () => import('./ipvFreiburg.js'), fn: 'ipvFreiburg' },
  SZ: { laden: () => import('./ipvSchwyz.js'), fn: 'ipvSchwyz', brauchtPLZ: false },
  VD: { laden: () => import('./ipvVaud.js'), fn: 'ipvVaud' },
  // JU: keine Prämienregion — und das Modul zeigt bewusst keine Zahl (steuerbares Einkommen fehlt).
  JU: { laden: () => import('./ipvJura.js'), fn: 'ipvJura', brauchtPLZ: false },
  UR: { laden: () => import('./ipvUri.js'), fn: 'ipvUri', brauchtPLZ: false },
  NE: { laden: () => import('./ipvNeuchatel.js'), fn: 'ipvNeuchatel', brauchtPLZ: false },
  // GE: feste Monatsbeträge je Einkommensgruppe, kantonsweit gleich — keine Prämienregion (Barème 2026).
  GE: { laden: () => import('./ipvGenf.js'), fn: 'ipvGenf', brauchtPLZ: false },
  GR: { laden: () => import('./ipvGraubuenden.js'), fn: 'ipvGraubuenden' },
  // TG rechnet nach dem Steuerbetrag, nicht nach Region oder Einkommen — und zeigt bewusst keine Zahl.
  TG: { laden: () => import('./ipvThurgau.js'), fn: 'ipvThurgau', brauchtPLZ: false },
  // TI kennt Prämienregionen, rechnet aber mit einem kantonsweiten PMR (LCAMal Art. 28 Abs. 2).
  TI: { laden: () => import('./ipvTicino.js'), fn: 'ipvTicino', brauchtPLZ: false },
  OW: { laden: () => import('./ipvObwalden.js'), fn: 'ipvObwalden', brauchtPLZ: false },
  SO: { laden: () => import('./ipvSolothurn.js'), fn: 'ipvSolothurn', brauchtPLZ: false },
  SH: { laden: () => import('./ipvSchaffhausen.js'), fn: 'ipvSchaffhausen' },
  AR: { laden: () => import('./ipvAppenzellAusserrhoden.js'), fn: 'ipvAppenzellAusserrhoden', brauchtPLZ: false },
  AI: { laden: () => import('./ipvAppenzellInnerrhoden.js'), fn: 'ipvAppenzellInnerrhoden', brauchtPLZ: false },
  VS: { laden: () => import('./ipvWallis.js'), fn: 'ipvWallis' },
  NW: { laden: () => import('./ipvNidwalden.js'), fn: 'ipvNidwalden', brauchtPLZ: false },
  ZG: { laden: () => import('./ipvZug.js'), fn: 'ipvZug', brauchtPLZ: false },
  GL: { laden: () => import('./ipvGlarus.js'), fn: 'ipvGlarus', brauchtPLZ: false },
  BL: { laden: () => import('./ipvBaselLandschaft.js'), fn: 'ipvBaselLandschaft', brauchtPLZ: false },
};
const _module = {};

// Die Kantonsmodelle liegen im selben Moment nach wie die PLZ-Daten. Ein Ladefehler bleibt still:
// dann zeigt der Kanton die Orientierung «laden», nie einen geratenen Betrag.
export function preloadIPVModelle() {
  for (const [kt, m] of Object.entries(IPV_MODULE)) {
    if (!_module[kt]) m.laden().then(mod => { _module[kt] = mod; }).catch(() => {});
  }
}

// Wie preloadIPVModelle, aber mit Versprechen: erfüllt, sobald alle 26 Kantonsmodelle UND die PLZ-Daten
// geladen sind. Für Auswertungen über alle Kantone (data/systemblick.js), die nicht auf «laden» stehen
// bleiben dürfen. Ein Ladefehler lehnt ab — die Auswertung meldet ihn, statt still Kantone auszulassen.
export function ladeIPVModelle() {
  preloadPLZModul();
  return Promise.all([
    import('../data/plzGemeinde.js'),
    ...Object.entries(IPV_MODULE).map(([kt, m]) => m.laden().then((mod) => { _module[kt] = mod; })),
  ]).then(() => new Promise((r) => setTimeout(r, 0)));
}

// PLZ-Modul aktiv vorladen UND die Kantonsmodelle — wie bisher, für alle, die von hier importieren.
export function preloadPLZ() {
  preloadPLZModul();
  preloadIPVModelle();
}

// ─── Household helper ─────────────────────────────────────
// Single source of truth for household composition.
// Reads from household object if present, falls back to legacy dependents field.
export function getHouseholdInfo(data) {
  const basis = data?.basis || {};
  const household = basis.household;

  if (household && typeof household === 'object') {
    const adults = Math.max(1, Number(household.adults) || 1);
    const children = Array.isArray(household.children) ? household.children : [];
    return {
      adults,
      childrenCount: children.length,
      children,
      isRetired: Boolean(household.isRetired),
      householdSize: adults + children.length,
      // K62-Nachlauf A: nur, wenn das Feld «Nettolohn Partner/in» sichtbar wäre (utils/partnereinkommen.js).
      partnerIncome: Number(partnerEinkommenRoh(basis) || 0),
    };
  }

  // Fallback: derive from legacy dependents field
  const dependents = Number(basis.dependents || 0);
  return {
    adults: 1,
    childrenCount: dependents,
    children: Array.from({ length: dependents }, () => ({ age: 0 })),
    isRetired: data?.finanzen?.employmentType === 'retired',
    householdSize: 1 + dependents,
    partnerIncome: 0,
  };
}

// Kantonale Prämienverbilligung — Einkommensgrenzen und Beiträge pro Kanton
// Quelle: BAG, kantonale Gesundheitsdirektionen (vereinfacht, Stand 2024/2025)
//
// E9 (Entscheid 16.09.2026): Die Grenzen und Beträge unten sind nach einem Muster
// erzeugt (Familie = 2× Einzel, Kind = ½, Grenzen gerundet) und NICHT amtlich belegt.
// Solange ein Kanton `belegt: false` trägt, zeigt die App dort keinen Betrag, kein
// «Berechtigt» und keine Grenze, sondern nur eine Orientierung (calculateIPV unten).
// Das Feld `beleg` je Kanton ist Flag und Quellen-Feld zugleich:
//   beleg: null                                  → nicht amtlich belegt (heute 21 von 26; ZH, BE, AG, SG und LU belegt seit K31)
//   beleg: { quelle: 'Erlass-Kürzel + Amt; der Wortlaut steht im Quellenblatt
//                     docs/sources/ipv-kantone-2026.md (nicht hier doppelt: jedes Zeichen
//                     dieser Datei liegt im Hauptbundle, gelesen wird zur Laufzeit nur, OB es da ist)',
//            stand: 'Datum der Prüfung bzw. Gültigkeitsjahr, z. B. 2026' }
//                                                → belegt; zeigt wieder einen Betrag
// Beim Belegen maxIncome/subsidy* auf die amtlichen Werte setzen. Ein `beleg` ohne
// `quelle` gilt als unbelegt.
export const CANTONAL_IPV = {
  // ZH (K31): eigenes Modell in config/ipvZuerich.js; Grenze und Höchstbetrag hängen von
  // Prämienregion und Haushalt ab, darum hier keine Einzelwerte (die Musterwerte sind entfernt).
  ZH: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplySva', noteParams: { canton: 'ZH' },
    beleg: { quelle: 'EG KVG ZH (LS 832.01) · RRB 297/2025, 947/2025, 980/2026 (Eigenanteil 2026 erhöht) · SVA Zürich — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-10-14' } },
  // BE (K31): eigenes Modell in config/ipvBern.js (Stufentabelle); Grenze und Höchstbetrag
  // hängen von Prämienregion und Haushalt ab, darum hier keine Einzelwerte.
  BE: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteAutoTaxData',
    beleg: { quelle: 'KKVV BE (BSG 842.111.1) · Amt für Sozialversicherungen BE — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahre 2026 und 2027, geprüft 2026-09-20 und 2026-11-29' } },
  // LU (K31): eigenes Modell in config/ipvLuzern.js (Richtprämie minus Prozentsatz, der MIT dem
  // Einkommen steigt; Kinder 80 % fest bis zur Einkommensgrenze). Keine publizierte Grenze für
  // Erwachsene, darum maxIncome null wie in SG und AG.
  LU: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplyCantonalCompensation',
    beleg: { quelle: 'SRL 866a · SRL 866 · WAS Ausgleichskasse Luzern — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-09-23' } },
  // UR (K31): eigenes Modell in config/ipvUri.js (Richtprämien minus 8,5 % des PV-Einkommens, eine
  // Prämienregion). Von Amtes wegen aus den Steuerdaten (Art. 10 RB 20.2213). Keine publizierte
  // Einkommensgrenze — die 90'000 gelten nur für den Mindestanspruch der Kinder.
  UR: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteAutoTaxData',
    beleg: { quelle: 'RB 20.2213 · Steuerungsgrössen 2026 (GSUD Uri) · SVS Uri — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-09-28' } },
  // SZ (K31): eigenes Modell in config/ipvSchwyz.js (Richtprämie minus 11 % Selbstbehalt; Anspruch
  // nur unter einer Grenze aus EL-Lebensbedarf und EL-Mietzins). Die SVA veröffentlicht nur das
  // «minimale Höchsteinkommen» (Mietzinsregion 3) — keine Grenze für die Person, darum maxIncome null.
  // Durchführungsstelle seit 01.01.2026 die Sozialversicherungsanstalt Schwyz (§ 16 EGzKVG).
  SZ: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplySva', noteParams: { canton: 'Schwyz' },
    beleg: { quelle: 'EGzKVG SZ (SRSZ 361.100) · KRBzEGzKVG (SRSZ 361.110) · VVzEGzKVG (SRSZ 361.111) · SVA Schwyz — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahre 2026 und 2027, geprüft 2026-09-28 und 2026-11-16' } },
  // OW (K31): eigenes Modell in config/ipvObwalden.js (Richtprämien minus linear-progressiver
  // Selbstbehalt, harte Grenze 50 000 / mit Kindern 75 000 anrechenbares Einkommen, eine Region).
  // Die Grenze hängt am Haushalt, darum steht sie im Ergebnis, nicht hier. Antrag bei der
  // Ausgleichskasse Obwalden (GDB 851.11 Art. 10).
  OW: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplyCompensation',
    beleg: { quelle: 'GDB 851.12 · GDB 851.11 · GDB 851.1 · Ausgleichskasse Obwalden — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-09-28' } },
  // NW (K31): eigenes Modell in config/ipvNidwalden.js (Richtprämie minus 10 % der Summe der
  // Steuerwerte, eine Region). Keine publizierte Einkommensgrenze für Erwachsene — die 100 000
  // gelten nur für die Kinder. Gesuch bei der Ausgleichskasse Nidwalden bis 30. April (kKVG Art. 22).
  NW: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplyCompensation',
    beleg: { quelle: 'NG 742.111 · NG 742.1 · Ausgleichskasse Nidwalden — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-09-28' } },
  // GL (K31): eigenes Modell in config/ipvGlarus.js (Richtprämie minus Selbstbehalt 9–14 % in
  // Stufen). Keine publizierte Einkommensgrenze. Weg: Antrag bis 31. Januar (VV PV Art. 6), nicht
  // automatisch — der Musterwert sagte bis 28.09.2026 «automatisch via Steuerdaten».
  GL: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplyGl',
    beleg: { quelle: 'EG KVG GL (GS VIII D/21/1) · PVV (VIII D/21/3) · VV PV (VIII D/21/2) · Kantonale Steuerverwaltung GL, Fachstelle IPV — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahre 2026 und 2027, geprüft 2026-09-28 und 2026-11-29' } },
  // ZG (K31): eigenes Modell in config/ipvZug.js (Richtprämien minus 8 % Selbstbehalt, Kürzung ab
  // 70'000, kein Anspruch über 89'900, 2027 über 99'900 — eine Grenze für alle, RRB Ziff. 1.5). ZG rechnet einen
  // Betrag; «kein Anspruch» nur auf einer Untergrenze des Reineinkommens. maxIncome null: die Obergrenze
  // gilt für das massgebende Einkommen, nicht für den erfassten Lohn.
  ZG: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplyCompensation',
    beleg: { quelle: 'IPVG ZG (BGS 842.6) · V IPVG (BGS 842.61) · Regierungsrat Zug, Amtsblatt 03.12.2026 · Ausgleichskasse Zug — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahre 2026 und 2027, geprüft 2026-09-28 und 2026-12-28' } },
  // FR (K31): eigenes Modell in config/ipvFreiburg.js (Prozent der regionalen Durchschnittsprämie
  // nach dem Abstand zur Einkommensgrenze, 60 Stufen). Die Grenze hängt am Haushalt und wird im
  // Modul gesetzt (sie ist amtlich als Zahl publiziert); hier darum keine Einzelwerte.
  FR: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplyCantonalCompensation',
    beleg: { quelle: 'ORP FR (RSF 842.1.13) · LALAMal (RSF 842.1.1) · Caisse de compensation FR (ECAS) — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahre 2026 und 2027, geprüft 2026-09-28 und 2026-11-29' } },
  // SO (K31): eigenes Modell in config/ipvSolothurn.js (Richtprämie minus Eigenanteil 10–16 %, linear).
  // Die Eckpunkte der linearen Skala sind nicht veröffentlicht — darum zeigt SO heute keinen Betrag,
  // nur «kein Anspruch», wo er sicher ist. Der Grenzwert 74'000 ist amtlich, aber keine Grenze, bis
  // zu der ein Betrag bestünde (für Alleinstehende endet er viel früher) — darum maxIncome null.
  SO: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplyCompensation',
    beleg: { quelle: 'Parameter IPV 2026 DDI SO (27.01.2026) · SV (BGS 831.2) · SG (BGS 831.1) · AKSO — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-09-28' } },
  // BS (K31): eigenes Modell in config/ipvBaselStadt.js (Stufentabelle nach KVO Anhang 2). Die
  // Leistungsgrenze ist publiziert, hängt aber an der Haushaltsgrösse — sie steht im Ergebnis.
  // Weg: Antrag beim Amt für Sozialbeiträge (KVO § 15), nicht automatisch.
  BS: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplyAsb',
    beleg: { quelle: 'KVO BS (SG 834.410) · SoHaG (SG 890.700) · SoHaV (SG 890.710) · Amt für Sozialbeiträge BS — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahre 2026 und 2027, geprüft 2026-09-28 und 2026-11-29' } },
  // BL (K31): eigenes Modell in config/ipvBaselLandschaft.js (Richtprämie minus 7,75 %, harte
  // Obergrenze nach Dekret SGS 362.1). Die Obergrenze hängt an der Kinderzahl — sie steht im Ergebnis.
  BL: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplySva', noteParams: { canton: 'BL' },
    beleg: { quelle: 'EG KVG BL (SGS 362) · Dekret SGS 362.1 · PVV (SGS 362.12) · SVA Basel-Landschaft — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-09-28' } },
  // SH (K31): eigenes Modell in config/ipvSchaffhausen.js (Richtprämien minus 15 % des anrechenbaren
  // Einkommens, höchstens 65 %). Die Versand-Grenzwerte der Verordnung sind keine Anspruchsgrenze,
  // darum maxIncome null. Antrag bei der SVA Schaffhausen (Dekret § 15), nicht bei der Gemeinde.
  SH: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplySva', noteParams: { canton: 'SH' },
    beleg: { quelle: 'SHR 832.110 · SHR 832.111 Anhang 1 · SHR 641.100 · SVA Schaffhausen — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahre 2026 und 2027, geprüft 2026-09-28 und 2026-11-29' } },
  // AR (K31): eigenes Modell in config/ipvAppenzellAusserrhoden.js (Richtprämie minus 46 % über dem
  // allgemeinen Lebensbedarf, harte Obergrenzen). Eine Prämienregion. Die Obergrenze des massgebenden
  // Einkommens ist als Zahl publiziert (Alleinstehende 35'000, Merkblatt SOVAR 2026); je Haushalt
  // setzt sie das Modul. Antrag bei der AHV-Zweigstelle der Wohngemeinde (V zum KVG Art. 10 Abs. 1).
  AR: { maxIncome: 35000, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplyAhvBranch',
    beleg: { quelle: 'EG zum KVG AR (bGS 833.14) · V zum KVG (bGS 833.141) · SOVAR Merkblatt 2026 — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-09-28' } },
  // AI (K31): eigenes Modell in config/ipvAppenzellInnerrhoden.js (Richtprämie minus gestufter
  // Selbstbehalt 7–12 %). Eine Prämienregion, keine publizierte Einkommensgrenze. Kein Antrag: das
  // Gesundheitsamt ermittelt von Amtes wegen (StKB IPV Art. 10), darum noteAutoTaxData statt «Sozialamt».
  AI: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteAutoTaxData',
    beleg: { quelle: 'StKB IPV AI (GS 832.501) · Gesundheitsamt AI Merkblatt 2026 — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-09-28' } },
  // SG (K31): eigenes Modell in config/ipvStGallen.js (Referenzprämie minus Belastungsgrenze,
  // deren Satz MIT dem Einkommen steigt). Der Kanton publiziert keine Einkommensgrenze als
  // Zahl — sie ergäbe sich nur aus der Formel —, darum bleibt maxIncome null wie in AG.
  SG: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplySva', noteParams: { canton: 'SG' },
    beleg: { quelle: 'sGS 331.538 · sGS 331.111 · SVA St.Gallen — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-09-20' } },
  // GR (K31): eigenes Modell in config/ipvGraubuenden.js (Richtprämie der Region minus Selbstbehalt,
  // dessen Satz nach Einkommenskategorien von 5 % auf 10 % steigt). Keine publizierte Grenze für
  // Erwachsene — die Grenzen in Art. 8 Abs. 3 KPVG betreffen nur Kinder —, darum maxIncome null.
  GR: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplySva', noteParams: { canton: 'GR' },
    beleg: { quelle: 'KPVG (BR 542.100) · VOzKPVG (BR 542.120) · SVA Graubünden — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-09-28' } },
  // AG (K31): eigenes Modell in config/ipvAargau.js (Richtprämie minus 17,5 % des massgebenden
  // Einkommens). Keine Prämienregionen; die Einkommensgrenze nach § 5 Abs. 5 KVGG publiziert
  // der Kanton nicht als Zahl, darum bleibt maxIncome null und die Anzeige nennt keine Grenze.
  AG: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplySva', noteParams: { canton: 'AG' },
    beleg: { quelle: 'KVGG AG (SAR 837.200) · V KVGG (SAR 837.211) · SVA Aargau — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-09-20' } },
  // TG (K31): Modul config/ipvThurgau.js. Feste Ansätze nach der einfachen Steuer zu 100 % (TG KVV
  // § 14), nicht nach dem Einkommen — die App kennt diese Steuerzahl nicht und zeigt darum bewusst
  // keinen Betrag (Grund `tgSteuerbetrag`). Keine Einkommensgrenze in Franken, darum maxIncome null.
  // Antrag bei der Krankenkassenkontrollstelle der Gemeinde, nicht bei einer SVA (Merkblatt 2026).
  TG: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelFlat', noteKey: 'ipv.noteApplyKkKontrollstelle',
    beleg: { quelle: 'TG KVV (RB 832.10) § 14–15 · Amt für Gesundheit TG — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-09-28' } },
  // TI (K31): eigenes Modell in config/ipvTicino.js (PMR − PMR × RD²/RDM², × 76,5 %). Keine
  // publizierte Einkommensgrenze — das IAS verweist auf seinen Rechner —, darum maxIncome null.
  TI: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplyIas',
    beleg: { quelle: 'LCAMal (RL 853.100) · RL 853.310 · RLCAMal (RL 853.110) · RL 870.130 · IAS — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-09-28' } },
  // VD (K31): Grenze und Höchstbetrag hängen an der Kategorie (Arrêté 2026 art. 2) — keine Einzelwerte.
  // Der Weg ist ein Antrag (Notice OVAM 2026 Ziff. 4), nicht die automatische Prüfung via Steuerdaten.
  VD: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteApplyOvam',
    beleg: { quelle: 'Arrêté CE VD du 17.12.2025 (subsides 2026) · RLVLAMal (BLV 832.01.1) · LVLAMal (BLV 832.01) · LHPS (BLV 850.03) · OVAM — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-09-28' } },
  // VS (K31): eigenes Modell in config/ipvWallis.js (degressive Skala 70 … 5 % der regionalen
  // Referenzprämie, Kinder 80 %). Die Grenze hängt am Haushalt und wird im Modul gesetzt. Der Weg ist
  // automatisch über die Steuerdaten (Ausgleichskasse), nicht ein Antrag bei der Dienststelle.
  VS: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteAutoTaxData',
    beleg: { quelle: 'VüIPV VS (SGS 832.105) · Einkommenstabelle 2026 · Modalités RIP 2026 (Dienststelle für Gesundheitswesen) · Ausgleichskasse des Kantons Wallis — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahr 2026, geprüft 2026-09-28' } },
  // NE (K31): Klassen S1–S15, Grenzen je Kinderzahl (Annexe RSN 821.102) — keine Einzelwerte.
  // Weg: automatisch nach der Veranlagung, neu Berechtigte mit Antwortschein innert 30 Tagen (RALILAMal Art. 31).
  NE: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteAutoOcab',
    beleg: { quelle: 'RSN 821.102 · Décret RSN 821.104 (Zuschlag 2026) · Arrêté vom 11.11.2026 (Beträge 2027) · LILAMal (RSN 821.10) · RALILAMal (RSN 821.101) · OCAB — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahre 2026 und 2027, geprüft 2026-09-28 und 2026-11-29' } },
  // GE (K31): eigenes Modell in config/ipvGenf.js (acht Gruppen nach RDU mit festen Monatsbeträgen,
  // Gruppe 9 nur für Kinder). Die Grenze ist amtlich publiziert (LaLAMal Art. 21) und hängt an der
  // Haushaltsform — das Modul setzt sie je Fall; hier darum null wie in BE.
  // noteKey: «in der Regel automatisch» — ge.ch nennt Antragsfälle, die die App nicht erfragt
  // (Zuzug, Quellensteuer, fehlende Veranlagung, veränderte Lage); das Modul überschreibt ihn im
  // Antragsfall (Rechtsprüfung 28.09.2026: vorher stand hier `ipv.noteAutoSam` ohne Einschränkung).
  GE: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.geWegAutomatisch',
    beleg: { quelle: 'LaLAMal (rsGE J 3 05) Art. 21/22 · RaLAMal (rsGE J 3 05.01) Art. 9–10A · LRDU (rsGE J 4 06) Art. 8 · Barèmes subsides 2026 et 2027, Service de l\'assurance-maladie (SAM) — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahre 2026 und 2027, geprüft 2026-09-28 und 2026-11-29' } },
  // JU (K31): Modell in config/ipvJura.js (Stufentabelle in 1'000er-Schritten). Massgebend ist das
  // steuerbare Einkommen der Veranlagung 2024, das die App nicht kennt — darum zeigt JU bewusst
  // KEINE Zahl, sondern die Orientierung mit Grund. Weg: Prüfung von Amtes wegen durch die ECAS.
  JU: { maxIncome: null, subsidySingle: null, subsidyFamily: null, subsidyChild: null, modelKey: 'ipv.modelIncomeBased', noteKey: 'ipv.noteAutoTaxData',
    beleg: { quelle: 'Arrêtés RPI 2026 et 2027 (RSJU 832.115.1) · Ordonnance RSJU 832.115 · Caisse de compensation JU (ECAS) — Wortlaut: docs/sources/ipv-kantone-2026.md', stand: 'Jahre 2026 und 2027, geprüft 2026-09-28 und 2026-11-29' } },
};

// Mietzins-Limite (bis zu welcher Miete die Sozialhilfe die Wohnkosten anrechnet): die App kennt
// sie NICHT. Bis 28.09.2026 stand hier eine Tabelle mit 26 Kantonen (CANTONAL_RENT_LIMITS,
// getRentLimit) — ohne Quelle und ohne Stand seit dem ersten Commit, angezeigt als «kantonale
// Mietzins-Limite» und in der Schnellrechnung als Deckel der Wohnkosten. Die Limiten legen meist
// die Gemeinden fest, nicht der Kanton. Weggelassen, nicht vereinheitlicht: wer sie belegt, führt
// sie je Gemeinde mit `beleg` ein (Bauart wie CANTONAL_IPV) — nicht als Kantonswert zurück.
// Wächter: src/config/__tests__/mietzinslimiteUnbelegt.test.js

// SKOS-Grundbedarf für den Lebensunterhalt (GBL, SKOS-RL C.3.1): seit 26.10.2026 aus der einen
// Jahrestabelle data/skosGrundbedarf.js — vorher stand hier eine zweite Kopie ohne Jahr, die ein
// Guard-Test gegen data/sozialhilfeRechner.js hielt. `SKOS_GRUNDBEDARF` (Tabelle in der Sozialhilfe-
// Ansicht) ist der Stand von heute; Ab 8 Personen + proWeitere.
export function grundbedarfTabelle(kanton) {
  return Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map((n) => [n, skosGrundbedarf(n, undefined, kanton)]));
}
export const SKOS_GRUNDBEDARF = grundbedarfTabelle();

// Haushalt mit einer erwachsenen Person (GE: Pauschale je Erwachsene).
export function getGrundbedarf(householdSize, kanton) {
  return skosGrundbedarf(householdSize < 1 ? 1 : householdSize, undefined, kanton) + integrationsForfait(kanton, 1);
}

// Sozialhilfe-Schnellrechnung (SKOS-basiert, kantonal angepasst), Ergebnis-Art SCHÄTZUNG.
// Bedarf ↔ Einkommen rechnet data/sozialhilfeKern.js, derselbe Kern wie im ausführlichen Rechner
// (dort stehen die Quellen). Die Schnellrechnung bringt nur mit, was das Profil hergibt:
// - Erwerbseinkommen = Monatslohn + Nebenerwerb. Freibetrag (SKOS-RL D.2) nur bei Erwerbstätigkeit.
// - Andere Einkünfte ohne Freibetrag, wie im Rechner: Familienzulagen und Unterhaltsbeiträge (SKOS-RL
//   D.1 Erl. a, Version 1.1.2026; bis 02.11.2026 fehlten sie hier) und der Partnerlohn bei Ehe oder
//   eingetragener Partnerschaft. Einnahmen von Minderjährigen zählen laut D.1 Abs. 2 nur bis zu deren
//   Anteil am Budget. Das kann die App nicht trennen: Sie rechnet alles an, die Lücke kann dann zu tief sein.
// - Haushalt und Wohnkosten nach der Unterstützungseinheit (utils/unterstuetzungseinheit.js).
// - Erwerbsunkosten (SKOS-RL C.6.3): das Profil hat dafür kein Feld, deshalb 0. Bei Erwerbstätigen
//   ist der Bedarf also zu tief; `erwerbsunkostenOffen` sagt das der Anzeige, und im Rechner
//   lassen sie sich eintragen.
// - Eintritt vorsichtig ohne Freibetrag (ausser ZH/BS mit belegter Regel). `efbEntscheidet`: erst
//   der Freibetrag ergäbe einen Anspruch — ob er beim Eintritt zählt, regelt der Kanton.

export { renteOhneBetrag };

export function calculateSozialhilfe(data) {
  const canton = data.basis?.canton || '';
  const hh = getHouseholdInfo(data);
  const householdSize = hh.householdSize;
  // Brutto im Profil → Netto-Richtwert (eine Regel mit dem Dashboard, utils/nettoAusProfil.js;
  // Predeploy 25.09.2026). Vorher galt jeder Monatslohn hier als netto, auch ein brutto erfasster.
  // Selbständige zahlen weder ALV noch die Abzüge von Angestellten: ihr Betrag bleibt, wie er eingetragen ist (Predeploy 02.11.2026).
  // Der Nebenerwerb behält seine Art: er kann ein Lohn aus Anstellung sein.
  const selbst = zahltBeitraegeSelbst(data.finanzen);
  const haupt = nettoMonatAusProfil(data.finanzen?.monthlyIncome, selbst ? 'netto' : data.finanzen?.incomeType, data.basis);
  const neben = nettoMonatAusProfil(data.finanzen?.sideIncome, data.finanzen?.sideIncomeType, data.basis);
  // Je Zeile auf Franken wie die anderen Einkünfte und der Rechner (Fachprüfung 65fa06d4: Lohn 2100.50 gab 905 gegen 904).
  const erwerbseinkommen = frankenSumme([haupt.netto, neben.netto]);
  const einkommenGeschaetzt = haupt.geschaetzt || neben.geschaetzt;
  const erwerbstaetig = istErwerbstaetig(data.finanzen);
  const rent = Number(data.wohnen?.rentAmount || 0);
  const utilities = Number(data.wohnen?.utilities || 0);
  const kkPremium = Number(data.versicherungen?.kkPremium || 0);

  const einheit = unterstuetzungseinheit(data.basis);
  const grundbedarf = grundbedarfNachWohnform(einheit.einheit, einheit.weiterePersonen, 'familienaehnlich', undefined, canton)
    + integrationsForfait(canton, einheit.adults);
  // Die erfasste Miete (im geteilten Haushalt der Anteil), ohne Deckel: die Mietzins-Limite der Gemeinde kennt die App nicht
  // (siehe oben). Die Anzeige sagt das, statt eine Zahl zu erfinden.
  const effectiveRent = wohnkostenAnteil(rent + utilities, einheit);
  const effectiveKK = kkPremium;

  const ohneFreibetrag = erwerbstaetig && erwerbseinkommen > 0 && !freibetragGilt(data.finanzen);
  // Renten aus dem Kapitel Finanzen zählen als Einnahme, nicht als Erwerb (utils/unterstuetzungseinheit.js).
  // Je Zeile auf Franken, wie der Rechner (frankenSumme, utils/unterstuetzungseinheit.js).
  const andereEinkuenfte = frankenSumme([data.finanzen?.familienzulagen, data.finanzen?.alimenteReceived, einheit.verheiratet ? hh.partnerIncome : 0]) + rentenMonat(data.finanzen);
  const bilanz = sozialhilfeBilanz({
    grundbedarf, wohnkosten: effectiveRent, kvgPraemie: effectiveKK,
    erwerbseinkommen, andereEinkuenfte, erwerbstaetig: freibetragGilt(data.finanzen), freibetragUngewiss: ohneFreibetrag, kanton: canton,
  });
  const totalBedarf = bilanz.bedarf;
  const income = bilanz.totalEinkommen;
  const konkubinatBetragOffen = einheit.konkubinatMitLohn && (bilanz.luecke > 0 || bilanz.efbEntscheidet);

  // Vermögensfreibetrag je Kanton (Tabelle + Quellen in data/sozialhilfeRechner.js;
  // ohne eigenen Eintrag: SKOS-RL D.3.1, ab 1.1.2026). Orientierung:
  // Vermögen über dem Freibetrag muss i.d.R. zuerst eingesetzt werden.
  const vermoegenAngaben = vermoegensFelder(data.finanzen, data.basis);
  // Eine Rundungsregel mit Blatt, JSON und Rechner (utils/unterstuetzungseinheit.js).
  const vermoegen = vermoegenSumme(vermoegenAngaben.felder);
  const minorChildren = einheit.kinder;
  const vermoegensfreibetrag = vermoegensfreibetragKanton(canton, einheit.adults, minorChildren);
  const vermoegenUeberFreibetrag = Math.max(0, vermoegen - vermoegensfreibetrag);
  // Über dem Freibetrag: weder Betrag noch Nein. SKOS-RL D.3.1 Abs. 2 und 3: Ausnahmen, Frist zur Verwertung, in der
  // Zwischenzeit Unterstützung. Deckt das Einkommen den Bedarf ohnehin, ist das Vermögen nicht der Grund.
  const knapp = erwerbstaetig && erwerbseinkommen > 0 && bilanz.luecke <= 0 && totalBedarf > 0 && income / totalBedarf <= KNAPP_OBEN;
  const vermoegenZuerst = !konkubinatBetragOffen && vermoegenUeberFreibetrag > 0 && (bilanz.luecke > 0 || bilanz.efbEntscheidet || knapp);
  // 2. Säule ab AHV-Vorbezug oder ganzer IV-Rente: kein Betrag, solange unbekannt ist, was ausbezahlt wird (D.3.3 Abs. 3 und 5).
  // Der Satz steht nur, wo er einen fehlenden Betrag erklärt, auch neben «Rente noch nicht erfasst». Deckt der Lohn den
  // Bedarf, schweigt er: Auf dem Blatt ans Amt wäre er sonst eine Aussage über die Person ohne Anlass (Rechtsprüfung).
  const bvgOffen = bvgHerausloesen(data.finanzen, data.versicherungen, data.basis);
  const bvgZuerst = !konkubinatBetragOffen && bvgOffen && (bilanz.luecke > 0 || bilanz.efbEntscheidet || knapp);
  const betragOffen = konkubinatBetragOffen || vermoegenZuerst || bvgZuerst;
  const deficit = betragOffen ? 0 : bilanz.luecke;
  // Kein Einkommen erfasst: Die Rechnung läuft weiter (Schnellcheck rechnet mit Proben), aber Karte und Dossier nennen keinen
  // Betrag aus einem leeren Feld (F8-S4). Dieselbe Regel wie im Rechner: Andere Einkünfte reichen nur bei einer Lage ohne Erwerb.
  const feldLeer = (v) => v == null || String(v).trim() === '';
  // Eine Rente zählt zu den Einnahmen (SKOS-RL D.1 Abs. 1, Version vom 1.1.2026), ist ihre Höhe nicht eingetragen:
  // Mit IV-Bezug oder im Ruhestand nennen Karte und Dossier darum keinen Betrag (Fachprüfung 03.11.2026).
  const renteFehlt = renteOhneBetrag(data.finanzen, data.basis);
  const einkommenFehlt = renteFehlt || (feldLeer(data.finanzen?.monthlyIncome) && !(Number(data.finanzen?.sideIncome) > 0)
    && !(data.finanzen?.employmentType && !erwerbstaetig && andereEinkuenfte > 0));

  // Jahr der SKOS-Tabelle; `gblBelegt: false`, wo der Betrag für Kanton und Tag nicht amtlich belegt ist.
  const gbl = gblStand();
  const hinweisGbl = gblHinweis(canton);
  const offenText = konkubinatBetragOffen ? 'pegel.konkubinatBetragOffen' : vermoegenZuerst && !knapp ? 'pegel.vermoegen' : bvgZuerst && !knapp ? 'sh.bvgHerausloesen' : 'pegel.coveredOffen';
  return {
    grundbedarf,
    // Ohne Kanton: Die Armutsgrenze des BFS ist schweizweit definiert (components/FinanzAuswertung.jsx).
    grundbedarfSkos: grundbedarfNachWohnform(einheit.einheit, einheit.weiterePersonen, 'familienaehnlich'),
    // F, N, S (Stebler Studios 01.11.2026: Zahl mit Hinweis): Der Ansatz liegt unter dem für Einheimische und ist kantonal
    // (AsylG Art. 82 Abs. 3, AIG Art. 86 Abs. 1). Diese Rechnung bleibt SKOS, die Anzeigen sagen es (pegel.ansatzTiefer).
    ansatzTiefer: hatAusweisFNS(data),
    // Die SKOS-Regel zu den Beiträgen ist nicht gelesen: gerechnet wird wie eingetragen, die Anzeige sagt es (pegel.vorBeitraegen).
    vorBeitraegen: selbst && haupt.netto > 0,
    gblJahr: gbl.jahr,
    gblBelegt: !hinweisGbl?.kurz,
    gblHinweis: hinweisGbl,
    effectiveRent,
    effectiveKK,
    totalBedarf,
    income,
    efb: bilanz.efb,
    anrechenbaresEinkommen: bilanz.anrechenbaresEinkommen,
    efbEntscheidet: bilanz.efbEntscheidet && !betragOffen,
    // Einkommen aus brutto geschätzt (Anzeige: «≈ … (geschätzt)»).
    einkommenGeschaetzt,
    erwerbstaetig,
    erwerbsunkostenOffen: erwerbstaetig,
    ohneFreibetrag,
    // Was die Rechnung offen lässt, als i18n-Schlüssel (utils/unterstuetzungseinheit.js): die Anzeigen sagen es.
    hinweise: [...(vermoegenAngaben.durchIv ? ['sh.ivGanz3a'] : []), ...(bvgZuerst && (einkommenFehlt || offenText !== 'sh.bvgHerausloesen') ? ['sh.bvgHerausloesen'] : []), ...einheit.hinweise.filter((k) => !(konkubinatBetragOffen && k === 'pegel.konkubinatOffen')), ((konkubinatBetragOffen && vermoegenUeberFreibetrag > 0) || (vermoegenZuerst && knapp)) && 'pegel.vermoegen', kinderEinnahmenOffen(data.finanzen, einheit) && 'pegel.kinderEinnahmen', (haupt.offen || neben.offen) && 'pegel.lohnartOffen'].filter(Boolean),
    einheit: einheit.einheit,
    haushalt: einheit.haushalt,
    // Nur knapp über dem Bedarf ist das «offen»: Erwerbsunkosten erklären keine grosse Lücke.
    anspruchOffen: betragOffen || knapp,
    konkubinatBetragOffen,
    vermoegenZuerst,
    // Kein Betrag zu nennen, auch keine 0: offen wegen Konkubinat, Vermögen oder knapp über dem Bedarf.
    betragOffen: betragOffen || knapp,
    // Bankguthaben und Wertpapiere über dem Freibetrag sind kurzfristig verfügbar (D.3.1 Abs. 1, Erl. a), nur Abs. 2 liesse eine Ausnahme
    // zu. Wertgegenstände (Erl. c) und der Knapp-Fall bleiben «möglich», dort ist das Vermögen nicht die ganze Antwort.
    offenTitel: !konkubinatBetragOffen && betragOffen && !knapp && verfuegbarUeberFreibetrag(data.finanzen, vermoegensfreibetrag) ? 'sh.vermoegenZuerstTitel' : 'dashboard.anspruchMoeglich',
    offenText,
    bvgOffen,
    deficit,
    einkommenFehlt,
    renteFehlt,
    // Deckt das erfasste Einkommen den Bedarf nicht (oder entscheidet der Freibetrag)? Unabhängig von offen/knapp: Mit
    // fehlender Rente gibt es nur dann einen Weg, denn die Rente kann das Einkommen nur erhöhen (Nachprüfung 0e9c094f).
    bedarfUngedeckt: bilanz.luecke > 0 || bilanz.efbEntscheidet,
    // Weg ohne Betrag mit dem Grund «Einkommen/Rente nicht erfasst»: Bedarf ungedeckt, und kein anderer Grund geht vor
    // (Konkubinat, Vermögen über dem Freibetrag). Eine Bedingung für alle Anzeigen (Schlussprüfung 5d34f259).
    wegOhneBetrag: einkommenFehlt && (bilanz.luecke > 0 || bilanz.efbEntscheidet) && !konkubinatBetragOffen && vermoegenUeberFreibetrag === 0,
    // Nur für die Seite, nicht fürs Dossier: Eine Vermutung zur IV gehört nicht auf ein Blatt ans Amt (Rechtsprüfung 02.11.2026).
    ivUnklar3a: (Number(data.finanzen?.ivRente) > 0 || data.finanzen?.employmentType === 'retired') && !data.finanzen?.ivBezug
      && !vermoegenAngaben.mit3a && vermoegenUeberFreibetrag === 0 && !feldLeer(data.finanzen?.monthlyIncome) && (bilanz.luecke > 0 || bilanz.efbEntscheidet)
      && vermoegen + vermoegenSumme([data.finanzen?.pension3aBalance]) > vermoegensfreibetrag,
    eligible: deficit > 0,
    // Eine Wahrheit für die Anzeigen: ein Betrag/Anspruch, in dem die ganze Miete steckt (keine
    // Mietzins-Limite, siehe oben). Jeder Leser setzt dann `sozialhilfe.mitGanzerMiete` dazu.
    mitGanzerMiete: deficit > 0 && effectiveRent > 0,
    vermoegen,
    vermoegensfreibetrag,
    vermoegenUeberFreibetrag,
    // Vermögen erfasst UND Freibetrag kantonal nicht bestätigt (R4) — auch unter dem Freibetrag.
    vfbUnbestaetigt: vermoegen > 0 && vermoegensfreibetragUnbestaetigt(canton, minorChildren),
    householdSize,
    adults: hh.adults,
    childrenCount: hh.childrenCount,
    children: hh.children,
    isRetired: hh.isRetired,
    canton,
    noteKey: deficit > 0 ? 'sozialhilfeCalc.entitled' : 'sozialhilfeCalc.notEntitled',
    noteParams: deficit > 0 ? { value: Math.round(deficit) } : {}, // Zahl → t() setzt «CHF 1’234» (S5)
  };
}

// Das Jahreseinkommen der Muster-Kantone (und des IPV-Pegels, data/pegel.js — derselbe Wert,
// sonst stünde der Pegel neben einer anderen Grenze-Rechnung).
// 13. Monatslohn: dieselbe Regel wie im Steuerrechner und in den Kantonsmodulen (utils/dreizehnter.js),
// nur für den Hauptlohn. Das Partnereinkommen bleibt ×12 — nach seinem 13. fragt die App nicht.
// Renten ×12 wie in kantonsModell.js rohesEinkommenJahr, damit Pegel und Kantonsmodelle dasselbe Einkommen sehen.
export function ipvJahreseinkommen(data, hh = getHouseholdInfo(data)) {
  const f = ipvFinanzenNetto(data).data?.finanzen;
  return Number(f?.monthlyIncome || 0) * hauptlohnMonate(f?.dreizehnter)
    + (Number(f?.sideIncome || 0) + (hh.partnerIncome || 0) + rentenMonat(f)) * 12;
}

// Die IPV rechnet mit dem NETTOLOHN (kantonsModell.js: «Netto ist was auf Ihrem Konto ankommt»).
// Bis 04.11.2026 las keiner der beiden Einkommenswege `incomeType`: ein brutto erfasster Lohn (z. B.
// aus dem Steuerimport, taxImport.js) zählte als netto — massgebendes Einkommen rund 8–10 % zu hoch,
// Verbilligung zu tief (Nachrechnung Beispielhaushalte K1). Jetzt dieselbe Regel wie die Sozialhilfe
// (nettoMonatAusProfil): brutto → Netto-Richtwert, Selbständige wie eingetragen, der Nebenerwerb mit
// seiner eigenen Art. Danach steht beides auf 'netto' — ein zweiter Aufruf rechnet nicht nochmals um.
// Offen: das Partnereinkommen (getHouseholdInfo) hat keine Art und zählt weiter, wie erfasst.
export function ipvFinanzenNetto(data) {
  const f = data?.finanzen;
  if (!f) return { data, geschaetzt: false };
  const selbst = zahltBeitraegeSelbst(f);
  const haupt = nettoMonatAusProfil(f.monthlyIncome, selbst ? 'netto' : f.incomeType, data.basis);
  const neben = nettoMonatAusProfil(f.sideIncome, f.sideIncomeType, data.basis);
  if (!haupt.geschaetzt && !neben.geschaetzt) return { data, geschaetzt: false };
  const finanzen = { ...f };
  if (haupt.geschaetzt) Object.assign(finanzen, { monthlyIncome: haupt.netto, incomeType: 'netto' });
  if (neben.geschaetzt) Object.assign(finanzen, { sideIncome: neben.netto, sideIncomeType: 'netto' });
  return { data: { ...data, finanzen }, geschaetzt: true };
}

// Kantonale IPV-Berechnung — einkommensabhängig
// Modell: linearer Abbau der Verbilligung zwischen 0 und maxIncome.
// Bei Einkommen = 0 → voller Betrag, bei maxIncome → 0.
//
// Ergebnis-Felder (E9):
//   belegt           true nur, wenn die Kantonszeile amtlich belegt ist (beleg.quelle)
//   eligible/amount  nur bei belegtem Kanton; sonst eligible false, amount null
//   anspruchMoeglich belegt: = eligible. Unbelegt: «prüfenswert», OHNE Vergleich mit der
//                    (unbelegten) Grenze — sobald eine KK-Prämie erfasst ist
// Unbelegt gibt es keine Einschätzung aus Grenze oder Einkommen (die Muster-Grenzen sind
// in vielen Kantonen nachweislich falsch, docs/sources/ipv-kantone-2026.md, PR #161):
// immer derselbe neutrale Hinweis, weder «wahrscheinlich» noch «nicht berechtigt», und
// ohne cantonData (auch der Verfahrens-Hinweis je Kanton ist unbelegt).
//   annahmen.ohneDreizehnten  wie im Steuerrechner (steuernFuerProfil): ein Betrag steht, der
//                    Hauptlohn ist erfasst, die Frage nach dem 13. Monatslohn aber offen — gerechnet
//                    ×12. Mit 13. läge das Einkommen 8,3 % höher (13/12) und die Verbilligung tiefer.
//   annahmen.partnerOhneDreizehnten  Partnereinkommen erfasst — immer ×12 gerechnet (keine Frage dazu).
//   einkommenGeschaetzt  Haupt- oder Nebenerwerb stand brutto im Profil — gerechnet mit dem
//                    Netto-Richtwert (ipvFinanzenNetto), wie bei der Sozialhilfe.
export function calculateIPV(roheDaten) {
  const { data, geschaetzt } = ipvFinanzenNetto(roheDaten);
  const r = { ...ipvRechnen(data), einkommenGeschaetzt: geschaetzt };
  if (!r.eligible) return r;
  const ohneDreizehnten = Number(data.finanzen?.monthlyIncome) > 0 && dreizehnterStatus(data.finanzen?.dreizehnter) === 'offen';
  // Das Partnereinkommen zählt ×12 — nach dem 13. der zweiten Person fragt die App nicht.
  const partnerOhneDreizehnten = getHouseholdInfo(data).partnerIncome > 0;
  // ausBrutto: der Lohn stand brutto im Profil, gerechnet mit dem Netto-Richtwert — die Anzeige sagt es (wie beim 13.).
  return { ...r, annahmen: { ohneDreizehnten, partnerOhneDreizehnten, ausBrutto: geschaetzt } };
}

function ipvRechnen(data) {
  const canton = data.basis?.canton || '';
  const ipvData = CANTONAL_IPV[canton];
  // K118: ohne (erkannten) Kanton ist der Anspruch UNBEKANNT, nicht 0. Dieselbe Form wie ein
  // unbelegter Kanton (belegt: false, amount: null) — sonst zeigte der Rechner mit erfasstem
  // Einkommen «Nicht berechtigt» und «CHF 0», eine Aussage, für die jede Grundlage fehlt.
  if (!ipvData) return { eligible: false, belegt: false, amount: null, anspruchMoeglich: false, noteKey: 'ipv.cantonUnknown', noteParams: {}, canton };

  const hh = getHouseholdInfo(data);
  const income = ipvJahreseinkommen(data, hh);
  const childrenCount = hh.childrenCount;
  // Junge Erwachsene 19–25 in Ausbildung haben in den meisten Kantonen eine
  // eigene (oft höhere) IPV-Kategorie. Die Kinderverbilligung hier gilt für
  // Kinder bis 18 — junge Erwachsene werden separat als Hinweis ausgewiesen.
  const youngAdultsCount = (hh.children || []).filter(c => {
    const age = Number(c.age);
    return age >= 19 && age <= 25;
  }).length;

  const orientierung = (offen) => ({
    eligible: false, belegt: false, amount: null, noteKey: 'ipv.orientierungOffen',
    anspruchMoeglich: Number(data.versicherungen?.kkPremium) > 0, youngAdultsCount, canton, ...(offen && { offen }),
  });
  // Rente nicht erfasst: Das Einkommen wäre zu tief, die Verbilligung zu hoch (Kanton AG, Rentnerin mit 500 erfasst:
  // volle CHF 450/Mt.). Wie bei der Sozialhilfe kein Betrag, der Grund als Hinweis (Predeploy 1e6819ab).
  if (renteOhneBetrag(data.finanzen, data.basis)) return { ...orientierung(), noteKey: 'ipv.renteNichtEnthalten', renteFehlt: true };
  if (!(ipvData.beleg && ipvData.beleg.quelle)) return orientierung();
  // K31: ein Kanton mit Modul im Register IPV_MODULE rechnet nach seinem eigenen amtlichen Modell.
  // Solange PLZ-Daten (wo gebraucht) und Kantonsmodul noch laden: Orientierung wie ohne Beleg, nie
  // ein geratener Betrag. Ein belegter Kanton OHNE Modul fällt auf den Muster-Abbau unten zurück —
  // das ist heute keiner (Wächter: cantonalData.test.js), und so soll es bleiben.
  const modul = IPV_MODULE[canton];
  if (modul) {
    const plz = plzModul();
    if (!_module[canton] || (modul.brauchtPLZ !== false && !plz)) { preloadPLZ(); return orientierung('laden'); }
    return _module[canton][modul.fn](data, hh, ipvData, youngAdultsCount, orientierung, plz ? plz.lookupPLZ : undefined);
  }

  let maxAnnualSubsidy;
  if (childrenCount > 0) {
    maxAnnualSubsidy = ipvData.subsidyFamily + childrenCount * ipvData.subsidyChild;
  } else {
    maxAnnualSubsidy = ipvData.subsidySingle;
  }

  // Über der Grenze (income ≥ maxIncome) wird der Faktor 0 → annualSubsidy 0.
  const reductionFactor = income > 0 ? Math.max(0, 1 - (income / ipvData.maxIncome)) : 1;
  const annualSubsidy = Math.round(maxAnnualSubsidy * reductionFactor);
  const monthlySubsidy = Math.round(annualSubsidy / 12);

  if (annualSubsidy <= 0) {
    return { belegt: true, eligible: false, amount: 0, noteKey: 'ipv.incomeAboveLimit', noteParams: { value: ipvData.maxIncome }, canton, cantonData: ipvData };
  }

  return {
    eligible: true,
    belegt: true,
    anspruchMoeglich: true,
    amount: monthlySubsidy,
    annual: annualSubsidy,
    maxAnnual: maxAnnualSubsidy,
    reductionPercent: Math.round(reductionFactor * 100),
    noteKey: ipvData.noteKey,
    noteParams: ipvData.noteParams || {},
    youngAdultsCount,
    canton,
    cantonData: ipvData
  };
}

// EL (Ergänzungsleistungen) Berechtigungsprüfung
export function checkELEligibility(data) {
  const ahvRente = Number(data.finanzen?.ahvRente || 0);
  const ivRente = Number(data.finanzen?.ivRente || 0);
  // `ahvRente` und `ivRente` sind seit 04.11.2026 Felder im Kapitel Finanzen. Ein Betrag zeigt den Bezug an, trägt aber
  // keine Rechnung: Bis 03.11.2026 stand hier «Einnahmen < Ausgaben + 2000»,
  // eine Marge ohne Quelle, ohne Lebensbedarf und Vermögen nach ELG Art. 9–11 (Audit D5, Oktober 2026).
  // Ein Bezug heisst darum immer «prüfen lassen», nie «Möglicher Anspruch» (F8-Prüfer, 03.11.2026).
  const rentenBetrag = ahvRente > 0 || ivRente > 0;
  // ELG Art. 4 Abs. 1 Bst. c unterscheidet nicht zwischen ganzer und Teilrente. Bst. a setzt den Bezug einer
  // Altersrente voraus; das erreichte Rentenalter steht hier dafür, wie bei Sozialhilfe und IPV (renteOhneBetrag), auch
  // bei Erwerbstätigen (Nachprüfung 92d73e70; Wortlaut am 03.11.2026 nicht neu gelesen).
  const elPruefen = rentenBetrag || ['ganz', 'teil'].includes(data.finanzen?.ivBezug)
    || alterUndRentenalter(data.basis).rentenalter;
  const isAHVIV = elPruefen;

  // Kein `eligible` mehr: ohne Rechnung gibt es keinen «Möglichen Anspruch», an den eine Anzeige anknüpfen könnte.
  return {
    isAHVIV,
    elPruefen,
    noteKey: isAHVIV ? 'sozialhilfe.elPruefen' : 'elCalc.onlyAhvIv',
    noteParams: {},
  };
}
