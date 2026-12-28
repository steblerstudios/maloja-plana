// Grundbedarf für den Lebensunterhalt (GBL) je Kanton, mit Datum «gültig ab» (27.12.2026).
//
// Warum: Die SKOS empfiehlt nur, die Kantone entscheiden Betrag und Zeitpunkt. Bis hierher rechnete die App
// überall mit der SKOS-Tabelle 2025 und lag damit in BE (1006), SO und FR (1031) zu hoch, in VD (1138) und GE (1031 + 175 Integration = 1206) zu tief. 2027 stellen
// nur einzelne Kantone auf 1078 um, BS erst am 1. März. Darum ein Datum je Eintrag, kein Jahr.
//
// Belege mit Zitat, Fundstelle und Adresse: docs/sources/sozialhilfe-grundbedarf-kantone-2027.md.
// Neuer Betrag nur mit Kantonsquelle; die SKOS-Karte ist ein Hinweis, kein Beleg.
//
// Kompakt, weil im Startbündel: [1 bis 7 Personen, je weitere Person].
const S22 = [1006, 1539, 1871, 2153, 2435, 2639, 2843, 204];
const S23 = [1031, 1577, 1918, 2206, 2495, 2704, 2913, 209];
const S25 = [1061, 1624, 1974, 2271, 2568, 2784, 3000, 216];
const S27 = [1078, 1650, 2006, 2307, 2609, 2829, 3049, 220];

// Kanton: [amtlich belegt bis, Tabelle, 'gültig ab', Tabelle, …].
// '' = der Kanton nennt selbst keinen Betrag oder nur teilweise → SKOS-Ansatz, die Anzeige sagt es.
const KANTONE = {
  ZH: ['2027-12-31', S25, '2027-01-01', S27],
  BE: ['2027-12-31', S22, '2027-01-01', S23],
  LU: ['2027-12-31', S25, '2027-01-01', S27],
  GR: ['2027-12-31', S25, '2027-01-01', S27],
  // BS: ab 6 Personen eigene Beträge.
  BS: ['2027-12-31', [1061, 1624, 1974, 2271, 2568, 2865, 3162, 298], '2027-03-01', [1078, 1650, 2006, 2307, 2609, 2911, 3213, 302]],
  // SH: 1078 per 1.7.2027 ist beantragt (Vorlage 26-66), nicht beschlossen.
  SH: ['2027-06-30', S25],
  BL: ['2027-12-31', S25],
  NW: ['2027-12-31', S25],
  AG: ['2027-12-31', S25],
  // FR: Der Erlass hat keine künftige Fassung, ein Entwurf sieht aber Stufen bis 2028 vor. Darum nur bis Ende 2026.
  FR: ['2026-12-31', S23],
  // NE: 4 und 5 Personen kantonal gerundet.
  NE: ['2027-12-31', [1061, 1624, 1974, 2272, 2570, 2786, 3002, 216]],
  // GE: 1031 mal Faktor (RASLP Art. 5), je weitere Person 0,28 = 288.68, hier abgerundet.
  // Die Integrationspauschale kommt über integrationsForfait dazu.
  GE: ['2027-12-31', [1031, 1578, 1918, 2258, 2599, 2887, 3176, 288]],
  // VD: ein Betrag für Unterhalt UND soziale Integration (GBL_MIT_INTEGRATION).
  VD: ['2027-12-31', [1138, 1743, 2122, 2434, 2727, 2983, 3239, 256]],
  // 2026 belegt, für 2027 kein Beschluss gefunden.
  SO: ['2026-12-31', S23],
  AI: ['2026-12-31', S25],
  TI: ['2026-12-31', S25],
  JU: ['2026-12-31', S25],
  // VS nennt bis 10 Personen ungleiche Schritte (210–222); über 7 hier der tiefste, 210.
  VS: ['2026-12-31', [1061, 1624, 1974, 2271, 2568, 2784, 3003, 210]],
  UR: ['', S25], SZ: ['', S25], OW: ['', S25], GL: ['', S25], ZG: ['', S25], AR: ['', S25], SG: ['', S25], TG: ['', S25],
};

// Die Integration ist hier schon im Grundbedarf: keine Integrationszulage obendrauf.
export const GBL_MIT_INTEGRATION = ['VD', 'GE'];

// GE: Integrationspauschale 175 je volljährige Person, ohne Bedingung (RASLP Art. 6 Abs. 1, LASLP Art. 31 Abs. 2 Bst. b).
// Die Beträge für Kinder in Ausbildung (Abs. 2: 200 ab 11, 300 ab 18 Jahren) rechnet die App nicht, der Hinweis sagt es.
export const integrationsForfait = (kanton, erwachsene) => (kanton === 'GE' ? 175 * Math.max(0, erwachsene) : 0);

// Für das Datenstand-Register: bis wann der Betrag je Kanton belegt ist (nur Kantone mit Beleg).
export const GBL_KANTON_BELEGT_BIS = Object.fromEntries(Object.entries(KANTONE).filter(([, e]) => e[0]).map(([k, e]) => [k, e[0]]));

const zwei = (n) => String(n).padStart(2, '0');
// Kalendertag in der Zeit des Geräts; eine Jahreszahl meint deren 1. Januar.
const tag = (stichtag) => {
  if (Number.isInteger(stichtag) && stichtag > 1900 && stichtag < 3000) return stichtag + '-01-01';
  if (typeof stichtag === 'string' && /^\d{4}-\d{2}-\d{2}/.test(stichtag)) return stichtag.slice(0, 10);
  let d = stichtag == null ? new Date() : new Date(stichtag);
  if (!Number.isFinite(d.getTime())) d = new Date();
  return d.getFullYear() + '-' + zwei(d.getMonth() + 1) + '-' + zwei(d.getDate());
};

// { tabelle, proWeitere, bestaetigt, hinweis } oder null ohne (bekannten) Kanton.
export function gblKanton(kanton, stichtag) {
  const eintrag = Object.hasOwn(KANTONE, kanton || '') ? KANTONE[kanton] : null;
  if (!eintrag) return null;
  const heute = tag(stichtag);
  let werte = eintrag[1];
  for (let i = 2; i < eintrag.length; i += 2) if (heute >= eintrag[i]) werte = eintrag[i + 1];
  const bestaetigt = heute <= eintrag[0];
  return {
    tabelle: [0, ...werte.slice(0, 7)],
    proWeitere: werte[7],
    bestaetigt,
    // ZH: Die Gemeinden müssen bis Ende März 2027 umstellen (RRB 1334/2026).
    hinweis: !bestaetigt ? 'sh.gblKantonOffen'
      : kanton === 'ZH' && heute >= '2027-01-01' && heute < '2027-04-01' ? 'sh.gblUebergangZH'
      : kanton === 'VD' ? 'sh.gblMitIntegration'
      : kanton === 'GE' ? 'sh.gblIntegrationGE' : null,
  };
}
