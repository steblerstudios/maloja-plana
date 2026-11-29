import { werteFuerStichtag } from './jahrestabelle.js';
// Asyl-Orientierung — verifizierte Grunddaten (Stand September 2026; Fristen, Familiennachzug
// und Reisen am 24.09.2026 gegen den Gesetzeswortlaut geprüft, Rechtsprüfung).
// Quellen: SEM (sem.admin.ch), Schweizerische Flüchtlingshilfe (fluechtlingshilfe.ch),
// humanrights.ch, kantonale Migrationsämter.
// ACHTUNG: Orientierung, KEINE Rechtsberatung. Massgebend sind SEM und die
// Beratungsstellen. Statusrechte sind vereinfacht zusammengefasst.

// Ausweis-/Statustypen im Schweizer Asylbereich. Beschreibungstexte in i18n
// (asyl.status.<key>.*), damit sie in allen Sprachen verfügbar sind.
export const ASYL_STATUS = [
  { key: 'n', ausweis: 'N' }, // Asylsuchende, laufendes Verfahren
  { key: 's', ausweis: 'S' }, // Schutzbedürftige (kollektiver Schutz, z.B. Ukraine 2022)
  { key: 'f', ausweis: 'F' }, // Vorläufig aufgenommen
  { key: 'b', ausweis: 'B' }, // Anerkannte Flüchtlinge mit Asyl
];

// Verifizierte Anlauf- und Beratungsstellen. Namen/URLs/Telefon nicht übersetzt;
// «was sie tun» kommt aus i18n (asyl.org.<id>).
export const ASYL_ORGS = [
  {
    id: 'sem',
    name: 'Staatssekretariat für Migration (SEM)',
    url: 'https://www.sem.admin.ch/sem/de/home/asyl.html',
    official: true,
  },
  {
    id: 'sfh',
    name: 'Schweizerische Flüchtlingshilfe (SFH/OSAR)',
    url: 'https://www.fluechtlingshilfe.ch/',
  },
  {
    id: 'caritas',
    name: 'Caritas — Rechtsberatung Asyl',
    url: 'https://www.caritas.ch/de/rechtsberatung-asyl-und-auslaenderrecht/',
    phone: '041 419 23 85',
  },
  {
    id: 'heks',
    name: 'HEKS/EPER — Rechtsberatungsstellen',
    url: 'https://www.heks.ch/',
  },
  {
    id: 'srk',
    name: 'Schweizerisches Rotes Kreuz — Migration',
    url: 'https://www.redcross.ch/de/unser-engagement/unsere-schwerpunkte/migration-und-flucht',
  },
];

// Grobe Verfahrensschritte (Beschreibung in i18n asyl.process.<key>).
export const ASYL_PROCESS = ['gesuch', 'baz', 'verfahren', 'entscheid', 'beschwerde'];

// Rechte im Verfahren (Beschreibung in i18n asyl.rights.<key>).
// Verifiziert (fluechtlingshilfe.ch / SEM): unentgeltliche Rechtsvertretung wird
// im Bundesasylzentrum zugewiesen; Anspruch auf Anhörung mit Dolmetschen;
// Beschwerdefristen kurz: Nichteintreten (auch Dublin) 5 Arbeitstage, beschleunigt 7 Arbeitstage,
// erweitert 30 Tage (AsylG Art. 108 Abs. 1–3). Die 5 Tage fehlten bis 24.09.2026 — wer einen
// Nichteintretensentscheid hatte und «7 Arbeitstage» las, verpasste die Frist.
export const ASYL_RIGHTS = ['rechtsvertretung', 'anhoerung', 'beschwerde'];

// «Mein Status im Alltag»: pro Status (n/s/f/b) die wichtigsten Alltagsfragen.
// Texte in i18n asyl.alltag.<status>.<dim>, Dimensions-Labels asyl.alltag.dim.<dim>.
// Verifiziert (SEM erwerbstaetige_asylbereich, fluechtlingshilfe.ch):
//  - Arbeit: N nur mit Bewilligung (nicht im BAZ); F/B/S erlaubt, Meldeverfahren.
//  - Familiennachzug: B privilegiert (Ehepartner+min. Kinder); F frühestens 3 J. nach
//    Anordnung der vorläufigen Aufnahme + Bedingungen a–e (AIG Art. 85c); N nicht im Verfahren; S Ehepartner+Kinder, ebenfalls Status S.
//  - Reisen: B Reisedokument (nie Herkunftsland); F Pass beim SEM, Reisedokument in den
//    ersten 3 J. nur aus wichtigen Gründen, danach bis 30 T./Jahr, Heimatstaat nur
//    ausnahmsweise (RDV Art. 9 Abs. 4, 6); N nur ausnahmsweise; S wegen Ukraine ohne
//    Reisebewilligung, solange der Schutz besteht (RDV Art. 9 Abs. 8, seit 20.08.2026),
//    übrige S sinngemäss wie F (Abs. 7).
export const ASYL_ALLTAG_DIMS = ['arbeit', 'familie', 'reisen'];

// ── Kantonale/regionale Asyl-Rechtsberatung ──
// Quelle: SFH/OSAR-Adressliste (fluechtlingshilfe.ch, RBSadr_extern.pdf) +
// HEKS/Caritas/CSP-Stellen, alle URLs einzeln verifiziert (Stand 2025/2026).
// Beratung ist teils regional organisiert — mehrere Kantone teilen sich eine
// Stelle (das entspricht der realen Organisation, kein Datenfehler).
// «Was sie tun» ist überall gleich (unentgeltliche Rechtsberatung im Asyl-/
// Ausländerrecht) → eine gemeinsame i18n-Beschreibung asyl.counseling.desc.
// Namen sind Eigennamen und bleiben unübersetzt.
export const ASYL_COUNSELING = {
  heks_zh:  { name: 'HEKS Rechtsberatungsstelle für Asylsuchende Zürich', url: 'https://www.heks.ch/was-wir-tun/heks-rechtsberatungsstelle-fuer-asylsuchende-zuerich' },
  heks_ag:  { name: 'HEKS Rechtsberatungsstelle für Asylsuchende Aargau', url: 'https://www.heks.ch/was-wir-tun/rechtsberatungsstelle-fuer-asylsuchende-aargau' },
  heks_so:  { name: 'HEKS Rechtsberatungsstelle Solothurn (Rebaso)', url: 'https://www.heks.ch/was-wir-tun/rechtsberatungsstelle-fuer-asylsuchende-solothurn' },
  heks_ost: { name: 'HEKS Rechtsberatungsstelle Ostschweiz', url: 'https://www.heks.ch/was-wir-tun/heks-rechtsberatungsstelle-fuer-asylsuchende-st-gallenappenzell' },
  heks_bas: { name: 'BAS – Beratungsstelle für Asylsuchende beider Basel', url: 'https://www.heks.ch/was-wir-tun/bas-beratungsstelle-fuer-asylsuchende' },
  anlauf_bl:{ name: 'Anlaufstelle Baselland', url: 'https://anlaufstellebl.ch/' },
  rbs_bern: { name: 'Berner Rechtsberatungsstelle für Menschen in Not', url: 'https://www.rechtsberatungsstelle.ch/' },
  caritas_zentral: { name: 'Caritas – Rechtsberatung Asyl (Zentralschweiz)', url: 'https://www.caritas.ch/de/rechtsberatung-asyl-und-auslaenderrecht/', phone: '041 419 23 85' },
  caritas_fr: { name: 'Caritas – Rechtsberatung Asyl (Freiburg)', url: 'https://www.caritas.ch/de/rechtsberatung-asyl-und-auslaenderrecht/' },
  csp_beju: { name: 'Centre Social Protestant (CSP) Bern-Jura', url: 'https://csp.ch/berne-jura/' },
  csp_ge:   { name: 'Centre Social Protestant (CSP) Genève', url: 'https://csp.ch/geneve/' },
  csp_ne:   { name: 'Centre Social Protestant (CSP) Neuchâtel', url: 'https://csp.ch/neuchatel/' },
  asyl_gr:  { name: 'Bündner Beratungsstelle für Asylsuchende', url: 'https://www.asylgr.ch/' },
  sah_sh:   { name: 'SAH Schaffhausen – Rechtsberatung Asyl', url: 'https://sah-sh.ch/angebot/rechtsberatung/' },
  sos_ti:   { name: 'SOS Ticino – Servizio giuridico', url: 'https://www.sos-ti.ch/' },
  saje_vd:  { name: 'EPER – Service d’Aide Juridique aux Exilé·e·s (SAJE)', url: 'https://www.eper.ch/project-explorer/service-daide-juridique-aux-exile-e-s-saje' },
  forum_vs: { name: 'Forum Migration Wallis – Juristische Beratung', url: 'https://www.forum-migration.ch/was-wir-tun-anbieten/rechtliches/juristische-beratung' },
};

// Kanton (2-stelliger Code) → zuständige Beratungsstelle (Schlüssel in ASYL_COUNSELING).
export const CANTON_COUNSELING = {
  ZH: 'heks_zh', GL: 'heks_zh',                                  // HEKS Zürich berät ZH + GL
  BE: 'rbs_bern',
  LU: 'caritas_zentral', UR: 'caritas_zentral', SZ: 'caritas_zentral',
  OW: 'caritas_zentral', NW: 'caritas_zentral', ZG: 'caritas_zentral',
  FR: 'caritas_fr',
  SO: 'heks_so', BS: 'heks_bas', BL: 'anlauf_bl', SH: 'sah_sh',
  SG: 'heks_ost', AI: 'heks_ost', AR: 'heks_ost', TG: 'heks_ost', // HEKS Ostschweiz
  GR: 'asyl_gr', AG: 'heks_ag', TI: 'sos_ti', VD: 'saje_vd', VS: 'forum_vs',
  NE: 'csp_ne', GE: 'csp_ge', JU: 'csp_beju',
};

// Beratungsstelle für einen Kanton holen (oder null, falls Code unbekannt).
export function counselingForCanton(canton) {
  const id = CANTON_COUNSELING[canton];
  return id ? { id, ...ASYL_COUNSELING[id] } : null;
}

// Geprüft JE JAHR (Werte 2027, 29.11.2026). Die Fristen, der Familiennachzug und die Reiseregeln hängen an
// AsylG Art. 108, AIG Art. 85c und RDV Art. 9. Gegenprobe 2027: Fedlex-Abfrage (SPARQL, 29.11.2026) aller
// Erlasse der AS mit Inkrafttreten 1.12.2026–1.2.2027. Asylbezogen sind darunter nur:
//   • Entlastungspaket 2027 (AS 2026 393): ändert im AsylG Art. 88, 104, 111b, 111c und im AIG Art. 6, 58,
//     64a bis, 87, 108d — nicht AsylG Art. 108, nicht AIG Art. 85c;
//   • AsylV 1, Anhang 3 (Verteilschlüssel, AS 2026 649) und AsylV 2 (Finanzierung, AS 2026 646).
//   Eine Änderung der RDV oder der VZAE ist nicht darunter. Die Asylseite (i18n asyl.*) zitiert zudem
//   AsylG Art. 61, 71, 78, 102h, AIG Art. 59, 85a und VZAE Art. 53, 65 — auch sie sind nicht geändert
//   (Gegenprobe swiss-precision-pruefer, 29.11.2026). Die geführten Angaben gelten 2027 unverändert.
export const ASYL_GEPRUEFT_JE_JAHR = Object.freeze({
  2026: Object.freeze({ quelle: 'AsylG Art. 108, AIG Art. 85c, RDV Art. 9 (Wortlaut geprüft 24.09.2026)' }),
  2027: Object.freeze({ quelle: 'AsylG Art. 61, 71, 78, 102h, 108; AIG Art. 59, 85a, 85c; VZAE Art. 53, 65; RDV Art. 9 — keine Änderung per 1.1.2027 (AS 2026 393, 646, 649 geprüft 29.11.2026)' }),
});
export const ASYL_DATA_VERSION = String(werteFuerStichtag(ASYL_GEPRUEFT_JE_JAHR).jahr);
