// Feiertage je Kanton für die App (Kapitel Ausbildung & Arbeit, «Kanton im Vergleich», Stebler Studios 29.11.2026:
// «Ja, Feiertage bauen»). Abgeleitet aus scripts/daten/kantonsatlas/feiertage.json (SECO, Anhang Feiertage, Stand 2024,
// und kantonale Quellen); die Namen als Schlüssel, übersetzt in i18n `feiertage.*`. Wächter: feiertageDaten.test.js prüft,
// dass Listen, Anzahlen und Vorbehalte mit der Atlas-Datei übereinstimmen.
//   liste: die Feiertage 2026, die dem Sonntag gleichgestellt sind (nicht alle freien Tage) · n: in einem gewöhnlichen Jahr
//   · n26: im Jahr 2026 (AR, AI, NE: einzelne entfallen wegen der Wochentage) · uneinheitlich: gilt nicht im ganzen Kanton
//   gleich (FR, SO, AG, NE) — dann zeigt die App keine Liste · sicher: false = nicht an kantonaler Quelle bestätigt (AI).
export const FEIERTAGE_JAHR = 2026;
export const FEIERTAGE = {
  ZH: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'karfreitag',
      'ostermontag',
      'tagDerArbeit',
      'auffahrt',
      'pfingstmontag',
      'bundesfeier',
      'weihnacht',
      'stephan'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://zh.ch/de/wirtschaft-arbeit/arbeitsbedingungen/arbeitsssicherheit-gesundheitsschutz/arbeits-ruhezeiten/feiertage.html'
  },
  BE: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'berchtold',
      'karfreitag',
      'ostermontag',
      'auffahrt',
      'pfingstmontag',
      'bundesfeier',
      'weihnacht',
      'stephan'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  LU: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'karfreitag',
      'auffahrt',
      'fronleichnam',
      'bundesfeier',
      'mariaHimmelfahrt',
      'allerheiligen',
      'weihnacht',
      'stephan'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  UR: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'karfreitag',
      'auffahrt',
      'fronleichnam',
      'bundesfeier',
      'mariaHimmelfahrt',
      'allerheiligen',
      'mariaEmpfaengnis',
      'weihnacht'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  SZ: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'josef',
      'karfreitag',
      'auffahrt',
      'fronleichnam',
      'bundesfeier',
      'mariaHimmelfahrt',
      'allerheiligen',
      'weihnacht'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.sz.ch/public/upload/assets/36983/Wegleitung_zum_Ruhetagsgesetz.pdf?fp=3'
  },
  OW: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'karfreitag',
      'auffahrt',
      'fronleichnam',
      'bundesfeier',
      'mariaHimmelfahrt',
      'allerheiligen',
      'mariaEmpfaengnis',
      'weihnacht'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  NW: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'karfreitag',
      'auffahrt',
      'fronleichnam',
      'bundesfeier',
      'mariaHimmelfahrt',
      'allerheiligen',
      'mariaEmpfaengnis',
      'weihnacht'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  GL: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'naefelserFahrt',
      'karfreitag',
      'ostermontag',
      'auffahrt',
      'bundesfeier',
      'allerheiligen',
      'weihnacht',
      'stephan'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  ZG: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'karfreitag',
      'auffahrt',
      'fronleichnam',
      'bundesfeier',
      'mariaHimmelfahrt',
      'allerheiligen',
      'mariaEmpfaengnis',
      'weihnacht'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  FR: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'karfreitag',
      'auffahrt',
      'fronleichnam',
      'bundesfeier',
      'mariaHimmelfahrt',
      'allerheiligen',
      'mariaEmpfaengnis',
      'weihnacht'
    ],
    uneinheitlich: true,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  SO: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'karfreitag',
      'tagDerArbeitNachmittag',
      'auffahrt',
      'fronleichnam',
      'bundesfeier',
      'mariaHimmelfahrt',
      'allerheiligen',
      'weihnacht'
    ],
    uneinheitlich: true,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  BS: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'karfreitag',
      'ostermontag',
      'tagDerArbeit',
      'auffahrt',
      'pfingstmontag',
      'bundesfeier',
      'weihnacht',
      'stephan'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  BL: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'karfreitag',
      'ostermontag',
      'tagDerArbeit',
      'auffahrt',
      'pfingstmontag',
      'bundesfeier',
      'weihnacht',
      'stephan'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  SH: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'karfreitag',
      'ostermontag',
      'tagDerArbeit',
      'auffahrt',
      'pfingstmontag',
      'bundesfeier',
      'weihnacht',
      'stephan'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  AR: {
    n: 8,
    n26: 7,
    liste: [
      'neujahr',
      'karfreitag',
      'ostermontag',
      'auffahrt',
      'pfingstmontag',
      'bundesfeier',
      'weihnacht'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  AI: {
    n: 9,
    n26: 8,
    liste: [
      'neujahr',
      'karfreitag',
      'ostermontag',
      'auffahrt',
      'pfingstmontag',
      'fronleichnam',
      'bundesfeier',
      'weihnacht'
    ],
    uneinheitlich: false,
    sicher: false,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  SG: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'karfreitag',
      'ostermontag',
      'auffahrt',
      'pfingstmontag',
      'bundesfeier',
      'allerheiligen',
      'weihnacht',
      'stephan'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  GR: {
    n: 8,
    n26: 8,
    liste: [
      'neujahr',
      'karfreitag',
      'ostermontag',
      'auffahrt',
      'pfingstmontag',
      'bundesfeier',
      'weihnacht',
      'stephan'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  AG: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'berchtold',
      'karfreitag',
      'ostermontag',
      'auffahrt',
      'pfingstmontag',
      'bundesfeier',
      'weihnacht',
      'stephan'
    ],
    uneinheitlich: true,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  TG: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'berchtold',
      'karfreitag',
      'ostermontag',
      'auffahrt',
      'pfingstmontag',
      'bundesfeier',
      'weihnacht',
      'stephan'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  TI: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'dreikoenig',
      'ostermontag',
      'auffahrt',
      'bundesfeier',
      'mariaHimmelfahrt',
      'allerheiligen',
      'weihnacht',
      'stephan'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  VD: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'berchtold',
      'karfreitag',
      'ostermontag',
      'auffahrt',
      'pfingstmontag',
      'bundesfeier',
      'bettagsmontag',
      'weihnacht'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  VS: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'josef',
      'auffahrt',
      'fronleichnam',
      'bundesfeier',
      'mariaHimmelfahrt',
      'allerheiligen',
      'mariaEmpfaengnis',
      'weihnacht'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  NE: {
    n: 8,
    n26: 7,
    liste: [
      'neujahr',
      'instauration',
      'karfreitag',
      'tagDerArbeit',
      'auffahrt',
      'bundesfeier',
      'weihnacht'
    ],
    uneinheitlich: true,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  GE: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'karfreitag',
      'ostermontag',
      'auffahrt',
      'pfingstmontag',
      'bundesfeier',
      'jeuneGenevois',
      'weihnacht',
      'restauration'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  },
  JU: {
    n: 9,
    n26: 9,
    liste: [
      'neujahr',
      'karfreitag',
      'ostermontag',
      'tagDerArbeit',
      'auffahrt',
      'pfingstmontag',
      'fronleichnam',
      'bundesfeier',
      'weihnacht'
    ],
    uneinheitlich: false,
    sicher: true,
    url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf'
  }
};
export const FEIERTAG_SCHLUESSEL = {
  'Neujahrstag': 'neujahr',
  'Neujahrstag (Capodanno)': 'neujahr',
  'Berchtoldstag': 'berchtold',
  'Dreikönigstag (Epifania)': 'dreikoenig',
  'Josephstag': 'josef',
  'Josephstag (St. Josef)': 'josef',
  'Karfreitag': 'karfreitag',
  'Ostermontag': 'ostermontag',
  'Tag der Arbeit (1. Mai)': 'tagDerArbeit',
  'Tag der Arbeit (nachmittags)': 'tagDerArbeitNachmittag',
  'Auffahrt': 'auffahrt',
  'Pfingstmontag': 'pfingstmontag',
  'Fronleichnam': 'fronleichnam',
  'Bundesfeiertag': 'bundesfeier',
  'Maria Himmelfahrt': 'mariaHimmelfahrt',
  'Bettagsmontag (Lundi du Jeûne fédéral)': 'bettagsmontag',
  'Jeûne genevois (Genfer Bettag)': 'jeuneGenevois',
  'Allerheiligen': 'allerheiligen',
  'Maria Empfängnis': 'mariaEmpfaengnis',
  'Weihnachtstag': 'weihnacht',
  'Stephanstag': 'stephan',
  'Restauration de la République (31. Dezember)': 'restauration',
  'Instauration de la République (1. März; 2026 ein Sonntag)': 'instauration',
  'Näfelser Fahrt (Fahrtsfest)': 'naefelserFahrt'
};
