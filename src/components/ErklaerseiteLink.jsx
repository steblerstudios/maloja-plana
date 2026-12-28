import React from 'react';
import { ExternerLink } from './ExternerLink.jsx';
import { text, weight, space, visuallyHiddenStyle } from '../config/tokens.js';
import { aufklappZeichen } from '../IconKern.jsx';
import { knopfStil } from './PrimaryButton.jsx';

// Vom Werkzeug zur eigenen öffentlichen Erklärseite (Verbesserungen D1, 06.11.2026). Seit E1 führt die
// Erklärseite ins Werkzeug; hier der Weg zurück, für wer verstehen will, wie das System dahinter funktioniert.
//
// - Neuer Tab (ExternerLink, angekündigt): die Erklärseite ist eine eigene, statische Seite. Im selben Tab
//   ginge das Beispiel verloren, und die offene Eingabe wäre weg aus dem Blick.
// - Immer die deutsche Fassung, wie die Liste im Beta-Tor (BetaGate.jsx ERKLAERSEITEN): fr/it/en/rm sind noch
//   nicht gegengelesen. Der Linktext sagt das in den anderen Sprachen.
// - Farbe Blau = informieren (Farbrollen Fassung 9).
export const ERKLAERSEITE = {
  sozialhilfe: '/sozialhilfe/',
  tax: '/steuern/',
  premium: '/praemienverbilligung/',
  praemien: '/krankenkasse/',
  // E3 (14.11.2026): die erste der drei geplanten Erklärseiten.
  ergaenzungsleistungen: '/ergaenzungsleistungen/',
  alv: '/arbeitslosigkeit/',
  pensionierung: '/ahv-pensionierung/',
  // 08.12.2026: Hintergrundseite «Umziehen» am Ablauf Umzug; Zusammenziehen springt auf ihren Teil 8.
  umzug: '/umziehen/',
  zusammenziehen: '/umziehen/#zusammenziehen',
  // 07.12.2026: «Kinder und Geld» spiegelt den EO-Rechner und drei Abläufe; die Trennung springt zum Teil Unterhalt.
  // Die Heirat nicht: sie gehört nicht zum Zuschnitt (Entscheid Stebler Studios 06.12.2026).
  eo: '/familie/',
  kind: '/familie/',
  adoption: '/familie/',
  trennung: '/familie/#unterhalt',
  // 07.12.2026: Hintergrundseite «Vorsorgeauftrag und Patientenverfügung» am Ablauf Vorsorgeauftrag.
  vorsorgeauftrag: '/vorsorgeauftrag/',
  // 07.12.2026: Hintergrundseite «Wenn jemand stirbt» am Ablauf Todesfall.
  todesfall: '/todesfall/',
  // 06.12.2026: eine Seite für vier App-Seiten (docs/entscheide/erklaerseite-schulden-2026-12.md).
  schulden: '/schulden/',
  mahnung: '/schulden/',
  betreibung: '/schulden/',
  selbstmahnen: '/schulden/#selbst-mahnen', // direkt zum Teil «Wenn Ihnen jemand Geld schuldet»
  betreibungsauszug: '/schulden/#register', // 07.12.2026: Teil «Im Register»
  // Vorsorge (07.12.2026): der Vorsorge-Rechner zeigt auf die Seite zur zweiten und dritten Säule.
  vorsorge: '/drei-saeulen/',
  // Gesundheit (Entscheid Stebler Studios 06.12.2026): eine Seite für die drei App-Seiten, die sie spiegelt.
  unfallkrankheit: '/krank-oder-verunfallt/',
  iv: '/krank-oder-verunfallt/',
  kvg: '/krank-oder-verunfallt/',
  // 10.12.2026: Werkzeug Stipendien → Erklärseite /stipendien/ (docs/entscheide/erklaerseite-stipendien-2026-12.md).
  stipendien: '/stipendien/',
  // Mieten (07.12.2026): der Rechner und die beiden Abläufe führen auf dieselbe Seite.
  mietzins: '/mieten/',
  wohnunggekuendigt: '/mieten/',
  mietesteigt: '/mieten/',
};

// Ergänzung A (Wege durch Maloja, Entscheid Stebler Studios 07.11.2026): aus dem Werkzeug zur passenden Karte
// im Kantonsatlas — sonst führt aus der App kein Weg dorthin. Die Anker erzeugt scripts/seiten/kantonsatlas.mjs
// (`karte-${key.toLowerCase()}`); der Wächter appZurErklaerseite.test.js prüft, dass jedes Ziel auf der Seite steht.
export const KANTONSKARTE = {
  praemien: '/kantonsatlas/#karte-praemie',
  premium: '/kantonsatlas/#karte-lastnachipv',
  tax: '/kantonsatlas/#karte-steuer',
  mietzins: '/kantonsatlas/#karte-miete',
  alv: '/kantonsatlas/#karte-alq',
  sozialhilfe: '/kantonsatlas/#karte-sozialhilfe',
  ergaenzungsleistungen: '/kantonsatlas/#karte-el',
  stundenlohn: '/kantonsatlas/#karte-mindestlohn', // 14.11.2026
  // Gesundheit (07.12.2026): nur die Karte, mit der das Werkzeug selbst rechnet (Arztrechnung).
  kvg: '/kantonsatlas/#karte-taxpunkt',
  stipendien: '/kantonsatlas/#karte-stipendien', // 10.12.2026
};

// Kantonswege (29.11.2026): Die App kennt den Kanton (basis.canton). Im Werkzeug Prämienverbilligung führt
// darum eine Zeile direkt auf die Kantonsseite /praemienverbilligung/<slug>/ statt nur auf die Hauptseite.
// Die Adressteile sind dieselben wie `slug` in scripts/seiten/ipv-kantone/<KT>.mjs; der Wächter
// appZurErklaerseite.test.js vergleicht beide und prüft, dass jede Seite gebaut ist. Fehlt ein Kanton hier
// (Riegel 1 des Bauplans: keine Seite ohne Beleg), bleibt nur der allgemeine Link.
export const KANTONSSEITE_IPV = {
  ZH: 'zuerich', BE: 'bern', LU: 'luzern', UR: 'uri', SZ: 'schwyz', OW: 'obwalden', NW: 'nidwalden',
  GL: 'glarus', ZG: 'zug', FR: 'freiburg', SO: 'solothurn', BS: 'basel-stadt', BL: 'basel-landschaft',
  SH: 'schaffhausen', AR: 'appenzell-ausserrhoden', AI: 'appenzell-innerrhoden', SG: 'st-gallen',
  GR: 'graubuenden', AG: 'aargau', TG: 'thurgau', TI: 'tessin', VD: 'waadt', VS: 'wallis', NE: 'neuenburg',
  GE: 'genf', JU: 'jura',
};

const linkStil = (palette) => ({ color: palette.skyDeep || palette.text, fontWeight: weight.medium, textDecoration: 'underline', textUnderlineOffset: '2px' });

// `kanton` (Kürzel) und `kantonName` (übersetzt, vom Werkzeug geliefert) nur im Werkzeug Prämienverbilligung.
// Der Name kommt von aussen, damit diese Datei die Kantonsdaten nicht ins Startbündel zieht.
export const ErklaerseiteLink = ({ palette, t, view, kanton, kantonName }) => {
  const href = ERKLAERSEITE[view];
  const karte = KANTONSKARTE[view];
  const slug = view === 'premium' && kanton && kantonName ? KANTONSSEITE_IPV[kanton] : null;
  if (!href && !karte) return null;
  // 44 px Zielhöhe je Zeile (a11y-Prüfung 29.11.2026): mit der Kantonszeile stehen bis zu drei Links übereinander.
  // inline-flex statt lineHeight 44 px wie kleinerLink, weil diese Texte auf schmalen Schirmen umbrechen.
  const zeile = (ziel, schluessel, werte) => React.createElement('p', { key: schluessel, style: { margin: space.xs + 'px 0 0', fontSize: text.sm } },
    React.createElement(ExternerLink, { t, href: ziel, hrefLang: 'de', style: { ...linkStil(palette), display: 'inline-flex', alignItems: 'center', minHeight: '44px' } }, t(schluessel, werte)));
  return React.createElement(React.Fragment, null,
    slug && zeile(`/praemienverbilligung/${slug}/`, 'erklaerseite.kantonsseite', { kanton: kantonName }),
    href && zeile(href, 'erklaerseite.link'),
    karte && zeile(karte, 'erklaerseite.karte'));
};

// ─── C-A · «Zum Verstehen» und «Auf der Karte» am Ende der Kapitelseite (Entscheid 07.11.2026) ───────────
// Dieselbe Zuordnung wie im Organigramm (docs/design/seiten-architektur-organigramm.html): Erklärseiten zu
// einem Thema an ihrem Kapitel, die Karten des Kantonsatlas nach Thema. Behörden seit 10.12.2026:
// Aufenthalt und Politik erklärt, vier Atlas-Karten (docs/entscheide/erklaerseite-aufenthalt-2026-12.md, G4). Gesundheit (Kapitelschlüssel `notfall`) hat seit 06.12.2026 die
// Seite «Krank oder verunfallt» und seit 07.12.2026 vier Atlas-Karten im Teil «Gesundheit». Namen deutsch wie im Beta-Tor; die Kartennamen sind die
// Titel über den Karten (Wächter appZurErklaerseite.test.js vergleicht sie mit der Seite).
// Steht UNTER «Passend zu diesem Bereich», weil dort laut Regel nur Ziele in der App stehen, und nicht oben,
// weil der Vorspann vor dem Inhalt am 27.09.2026 bewusst entfiel.
const ATLAS = '/kantonsatlas/#karte-';
export const ZUM_VERSTEHEN = {
  // 07.12.2026: die Seite «Kinder und Geld», dazu die Karten Geburts- und Adoptionszulage (neu) und Alimente (fehlte);
  // die Hintergrundseite Todesfall steht ebenfalls im Kapitel Basis.
  basis: {
    seiten: [['/familie/', 'Kinder und Geld'], ['/todesfall/', 'Todesfall']],
    karten: [[ATLAS + 'kinderzulage', 'Kinderzulage'], [ATLAS + 'geburt', 'Geburts- und Adoptionszulage'], [ATLAS + 'kita', 'Abzug für Kinderbetreuung'], [ATLAS + 'alimente', 'Alimentenbevorschussung']],
  },
  // Wohnen: Miete und Leerwohnungen stehen seit 20.11.2026 als Bilder im Kapitel (Dreier-Set, bereiche/wohnen/zuhause.jsx).
  // 08.12.2026 (Entscheid Stebler Studios, Konzept Umziehen Frage 4): trotzdem auch unten als Link, damit die
  // Leerwohnungsziffer einen Weg aus der App hat. Dazu die Erklärseiten Mieten und Umziehen.
  wohnen: {
    seiten: [['/mieten/', 'Mieten'], ['/umziehen/', 'Umziehen']],
    karten: [[ATLAS + 'miete', 'Miete 3 Zimmer'], [ATLAS + 'leer', 'Leerwohnungsziffer']],
  },
  finanzen: {
    seiten: [['/sozialhilfe/', 'Sozialhilfe'], ['/steuern/', 'Steuern'], ['/schulden/', 'Schulden und Betreibung']],
    karten: [[ATLAS + 'steuer', "Steuern bei 80'000 Fr. Lohn"], [ATLAS + 'sozialhilfe', 'Sozialhilfequote'], [ATLAS + 'betreibungen', 'Zahlungsbefehle']],
  },
  versicherungen: {
    seiten: [['/krankenkasse/', 'Krankenkasse'], ['/praemienverbilligung/', 'Prämienverbilligung'], ['/ergaenzungsleistungen/', 'Ergänzungsleistungen'], ['/ahv-pensionierung/', 'AHV und Pensionierung'], ['/drei-saeulen/', 'Die drei Säulen']],
    karten: [[ATLAS + 'praemie', 'Prämie Erwachsene'], [ATLAS + 'lastnachipv', 'Prämienlast nach Verbilligung'], [ATLAS + 'el', 'Ergänzungsleistungen zur AHV']],
  },
  // 10.12.2026: Stipendien-Seite und die zwei neuen Karten (Stipendienquote, Ausbildungszulage).
  ausbildung: {
    seiten: [['/arbeitslosigkeit/', 'Arbeitslosigkeit'], ['/stipendien/', 'Stipendien']],
    karten: [[ATLAS + 'alq', 'Arbeitslosenquote'], [ATLAS + 'stipendien', 'Stipendienquote'], [ATLAS + 'ausbildungszulage', 'Ausbildungszulage']],
  },
  // Gesundheit (Schlüssel `notfall`): «Krank oder verunfallt» (06.12.2026) und Vorsorgeauftrag (07.12.2026), dazu die
  // vier Atlas-Karten im Teil «Gesundheit» (07.12.2026).
  notfall: {
    seiten: [['/krank-oder-verunfallt/', 'Krank oder verunfallt'], ['/vorsorgeauftrag/', 'Vorsorgeauftrag und Patientenverfügung']],
    karten: [[ATLAS + 'ivquote', 'IV-Rentenquote'], [ATLAS + 'okpkosten', 'Kosten der Grundversicherung je Person'], [ATLAS + 'taxpunkt', 'Taxpunktwert in der Arztpraxis'], [ATLAS + 'mammografie', 'Mammografie-Programm']],
  },
  behoerden: {
    seiten: [['/aufenthalt/', 'Aufenthalt in der Schweiz'], ['/politsystem/', 'Wie die Schweiz entscheidet']],
    karten: [[ATLAS + 'auslaender', 'Ausländische Wohnbevölkerung'], [ATLAS + 'niederlassung', 'Niederlassung C'], [ATLAS + 'einbuergerung', 'Einbürgerungen'], [ATLAS + 'ausweisf', 'Ausweis F und Arbeit']],
  },
};

const kleinerLink = (palette, t, href, name) => React.createElement(ExternerLink, {
  key: href, t, href, hrefLang: 'de',
  style: { ...linkStil(palette), display: 'inline-block', minHeight: '44px', lineHeight: '44px', marginRight: space.md + 'px' },
}, name);

// Finanzen zeigt die Links als Bild (Stebler Studios 20.11.2026, B1): Seitenzeichen-Kacheln und Münz-Kachelkarten,
// nachgeladen aus bereiche/finanzen/verstehen.jsx. Solange es lädt oder falls es scheitert, stehen die Textlinks da.
const FinanzenVerstehen = React.lazy(() => import('../bereiche/finanzen/verstehen.jsx'));
class TextRueckfall extends React.Component {
  constructor(props) { super(props); this.state = { fehler: false }; }
  static getDerivedStateFromError() { return { fehler: true }; }
  render() { return this.state.fehler ? this.props.rueckfall : this.props.children; }
}

export const ZumVerstehen = ({ palette, t, kapitel, kanton, isDarkMode }) => {
  const z = ZUM_VERSTEHEN[kapitel];
  if (!z || z.seiten.length + z.karten.length === 0) return null;
  if (kapitel === 'finanzen') {
    const text = React.createElement(ZumVerstehenText, { palette, t, z });
    return React.createElement(TextRueckfall, { rueckfall: text },
      React.createElement(React.Suspense, { fallback: text }, React.createElement(FinanzenVerstehen, { palette, t, kanton, isDarkMode })));
  }
  return React.createElement(ZumVerstehenText, { palette, t, z });
};

const ZumVerstehenText = ({ palette, t, z }) => {
  const titel = (schluessel) => React.createElement('h4', { style: { margin: space.sm + 'px 0 0', fontSize: text.sm, fontWeight: weight.semi, color: palette.text } }, t(schluessel));
  const zeile = (liste) => React.createElement('p', { lang: 'de', style: { margin: 0, fontSize: text.sm } }, liste.map(([href, name]) => kleinerLink(palette, t, href, name)));
  return React.createElement('section', { 'data-teil': 'zum-verstehen', style: { marginTop: space.lg + 'px' } },
    z.seiten.length > 0 && titel('erklaerseite.zumVerstehen'),
    z.seiten.length > 0 && zeile(z.seiten),
    z.karten.length > 0 && titel('erklaerseite.aufDerKarte'),
    z.karten.length > 0 && zeile(z.karten));
};

// ─── D-A · «Mehr dazu: <Seite>» am passenden Schritt eines Ablaufs (Entscheid 07.11.2026) ───────────────
// AblaufLink springt nur innerhalb der App; dies ist die äussere Form (neuer Tab, deutsche Seite).
// Beschriftung = Name der Seite, kein Fachsatz.
export const MEHR_DAZU = {
  politsystem: ['/politsystem/', 'Wie die Schweiz entscheidet'],
  kantone: ['/kantone-im-vergleich/', 'Kantone im Vergleich'],
  // Vorsorge (07.12.2026): Pensionierung, Schritt «Pensionskasse: Rente oder Kapital».
  vorsorge: ['/drei-saeulen/', 'Die drei Säulen'],
  // 10.12.2026: Ablauf «Lehre beginnen», Schritt 5 (Ausbildungszulage, Stipendien, Prämienverbilligung).
  stipendien: ['/stipendien/', 'Stipendien: Geld für die Ausbildung'],
  // 10.12.2026: an Bewilligung, Zuzug, Einbürgerung und Wegzug (Konzept Aufenthalt, Teil d). Asyl bekommt später /asyl/ (G1).
  aufenthalt: ['/aufenthalt/', 'Aufenthalt in der Schweiz'],
};

export const MehrDazu = ({ palette, t, seite }) => {
  const ziel = MEHR_DAZU[seite];
  if (!ziel) return null;
  return React.createElement('p', { style: { margin: space.sm + 'px 0 0', fontSize: text.sm, color: palette.mid } },
    t('erklaerseite.mehrDazu'), ' ',
    React.createElement(ExternerLink, { t, href: ziel[0], hrefLang: 'de', lang: 'de', style: linkStil(palette) }, ziel[1]));
};

// ─── C + D · «Verstehen im Werkzeug» (Entscheid Stebler Studios 09.11.2026, «Ja, C + D bauen») ─────────
// Bis hier führten aus dem Werkzeug nur Textlinks in einen neuen Tab; Karten und Erklärfiguren sah man in der
// App nie. Jetzt klappen sie direkt beim Werkzeug auf:
//   C · «Ihr Kanton auf der Karte»: die Atlas-Karte, der eigene Kanton markiert, seine Zahl daneben;
//   D · «Im Bild erklärt»: das Standbild der Erklärfigur, die bewegte Fassung als Link.
// Pilot Kapitel Versicherungen (Prämien, Prämienverbilligung). Beides wird erst beim Aufklappen
// nachgeladen: Startbündel vorher 64.19 von 65 kB, das Limit wird nicht angehoben (Regel 02.11.2026).
// Die Textlinks darunter bleiben als Weg zur ganzen Seite.
export const VERSTEHEN = {
  praemien: { karte: 'praemie', figur: 'kostenteil' },
  premium: { karte: 'lastNachIpv' },
  // Ausgeweitet 09.11.2026 abends: dieselben Werkzeuge, die KANTONSKARTE schon auf ihre Atlas-Karte verlinkt.
  tax: { karte: 'steuer' },
  mietzins: { karte: 'miete' },
  alv: { karte: 'alq' },
  sozialhilfe: { karte: 'sozialhilfe' },
  ergaenzungsleistungen: { karte: 'el' },
  stundenlohn: { karte: 'mindestlohn' }, // 14.11.2026
  stipendien: { karte: 'stipendien' }, // 10.12.2026
};

// Die beiden Teile werden nur dynamisch importiert (Wächter verstehenImWerkzeug.test.js).
export const TEILE = {
  karte: () => import('./KantonsKarteKlein.jsx'),
  figur: () => import('./ErklaerFigurKlein.jsx'),
};

// Schlägt das Nachladen fehl (offline, alte Fassung nach einem Deploy): ein ruhiger Satz und «Nochmals
// versuchen». React.lazy merkt sich einen gescheiterten Import für immer; darum baut der Aufklapper bei
// jedem Versuch ein neues lazy (Qualitätsprüfung 09.11.2026: vorher half nur ein Neuladen der Seite).
export class NachladeGrenze extends React.Component {
  constructor(props) { super(props); this.state = { fehler: false }; }
  static getDerivedStateFromError() { return { fehler: true }; }
  componentDidCatch(error) {
    console.error('[Maloja Plana] Nachladen:', error);
    if (this.props.onFehler) this.props.onFehler();
  }
  render() {
    const { palette, t, nochmals } = this.props;
    if (!this.state.fehler) return this.props.children;
    return React.createElement('div', { 'data-teil': 'nachladen-fehler', style: { margin: space.sm + 'px 0 0' } },
      React.createElement('p', { style: { margin: 0, fontSize: text.sm, color: palette.mid } }, t('erklaerseite.ladeFehler')),
      React.createElement('button', { type: 'button', onClick: nochmals, style: { ...knopfStil(palette, 'neben'), marginTop: space.sm + 'px' } }, t('erklaerseite.nochmals')));
  }
}

// Meldet einen Zustand an die Ansage-Zeile, sobald er sichtbar wird.
const Melde = ({ setze, wert }) => { React.useEffect(() => { setze(wert); }, [setze, wert]); return null; };

// Ein Aufklapper wie die übrigen der App (aufklappZeile, PraemienOrientierung): Linie unten, Zeichen links,
// Titel halbfett (Gestaltungsprüfung 09.11.2026). Der Inhalt wird erst gerendert (und damit geladen), wenn er
// offen ist. Die Ansage-Zeile (role=status) steht immer im Dokument, damit Vorlese-Programme «wird geladen»
// und den Fehler auch ansagen (a11y-Prüfung 09.11.2026: eine Live-Region, die mit ihrem Text erst erscheint,
// wird oft nicht vorgelesen).
const Aufklapper = ({ palette, t, titel, teil, laden, props }) => {
  const [offen, setOffen] = React.useState(false);
  const [versuch, setVersuch] = React.useState(0);
  const [ansage, setAnsage] = React.useState('');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const Teil = React.useMemo(() => React.lazy(laden), [laden, versuch]);
  const leise = { margin: space.sm + 'px 0 0', fontSize: text.sm, color: palette.mid };
  return React.createElement(React.Fragment, null,
    React.createElement('details', {
      'data-teil': teil, onToggle: (e) => setOffen(e.currentTarget.open),
      style: { borderBottom: '1px solid ' + palette.border, padding: space.xs + 'px 0 ' + space.sm + 'px' },
    },
    React.createElement('summary', {
      className: 'mp-summary',
      style: { cursor: 'pointer', minHeight: '44px', listStyle: 'none', display: 'block', paddingTop: space.ms + 'px', fontSize: text.sm, fontWeight: weight.semi, color: palette.text },
    }, aufklappZeichen(offen), titel),
    offen && React.createElement(NachladeGrenze, {
      key: versuch, palette, t,
      onFehler: () => setAnsage(t('erklaerseite.ladeFehler')),
      nochmals: () => { setAnsage(''); setVersuch((n) => n + 1); },
    },
    React.createElement(React.Suspense, {
      fallback: React.createElement(React.Fragment, null,
        React.createElement('p', { style: leise }, t('erklaerseite.laedt')),
        React.createElement(Melde, { setze: setAnsage, wert: t('erklaerseite.laedt') })),
    },
    React.createElement(Melde, { setze: setAnsage, wert: '' }),
    React.createElement(Teil, { palette, t, ...props })))),
    React.createElement('p', { role: 'status', 'aria-live': 'polite', style: visuallyHiddenStyle }, ansage));
};

// altersklasse wie ageClassFromBirth (franchiseTacho.js): 'kind' · 'jung' · 'erwachsen'. Bei Kindern keine Figur:
// Sie zeigt Franchise 1'000 und Dach 700 für Erwachsene; für Kinder gibt es diese Franchise nicht (Fachprüfung 09.11.2026).
// `karte` statt `view` (14.11.2026): in Abläufen steht die Karte an einem Schritt, nicht an einem Werkzeug
// («Kind»: Kinderzulage, Kita-Abzug; «Trennung»: Alimente). Ein Ablauf kann so mehrere Karten zeigen.
// Kartennamen für den Titel des Aufklappers, wenn ein Ablauf mehrere Karten zeigt (a11y-Prüfung 16.11.2026:
// zweimal «Ihr Kanton auf der Karte» war für Vorlese-Programme nicht zu unterscheiden). Deutsch wie im Atlas.
export const KARTEN_NAME = { kinderzulage: 'Kinderzulage', kita: 'Abzug für Kinderbetreuung', alimente: 'Alimentenbevorschussung', leer: 'Leerwohnungsziffer', ausbildungszulage: 'Ausbildungszulage',
  // Behörden (10.12.2026): Abläufe «Neu in der Schweiz» und «Einbürgerung».
  auslaender: 'Ausländische Wohnbevölkerung', einbuergerung: 'Einbürgerungen' };

export const VerstehenImWerkzeug = ({ palette, t, view, karte, kanton, altersklasse }) => {
  const v = karte ? { karte } : VERSTEHEN[view];
  const grund = t(kanton ? 'erklaerseite.karteMitKanton' : 'erklaerseite.karteOhneKanton');
  const kartenTitel = karte && KARTEN_NAME[karte]
    ? React.createElement(React.Fragment, null, grund, ': ', React.createElement('span', { lang: 'de' }, KARTEN_NAME[karte]))
    : grund;
  if (!v) return null;
  return React.createElement('div', { 'data-teil': 'verstehen-im-werkzeug', style: { marginTop: space.md + 'px' } },
    v.karte && React.createElement(Aufklapper, {
      palette, t, teil: 'aufklapper-karte', laden: TEILE.karte, props: { karte: v.karte, kanton, altersklasse },
      titel: kartenTitel,
    }),
    v.figur && altersklasse !== 'kind' && React.createElement(Aufklapper, {
      palette, t, teil: 'aufklapper-figur', laden: TEILE.figur, props: { figur: v.figur }, titel: t('erklaerseite.imBild'),
    }));
};

export default ErklaerseiteLink;
