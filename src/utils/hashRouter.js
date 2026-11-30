import { popAbfangen } from './blattVerlauf.js';
// ─── Hash-Based Router ──────────────────────────────────────
// Syncs app view state with URL hash for browser back/forward.
// Format: #/view or #/chapter/0
//
// Design:
//   - Does NOT replace the existing view state system
//   - Simply syncs hash ↔ view bidirectionally
//   - Falls back gracefully if hash is malformed
//   - No external dependencies
//
// Valid hashes:
//   #/dashboard        → view='dashboard'
//   #/chapter/2        → view='chapter', activeChapter=2
//   #/tresor           → view='tresor'
//   #/kk               → view='kk'
//   etc. for all 18 views

import { CHAPTER_KEYS } from '../config/constants.js';

// All known view names (must match the view === 'x' checks in main.jsx).
// Exported so a guard test can assert every main.jsx view is deep-linkable.
export const VALID_VIEWS = new Set([
  'dashboard', 'chapter', 'tresor', 'kk', 'budget', 'schulden',
  'tax', 'organ', 'sync', 'premium', 'praemien', 'mietzins', 'kreditkarte', 'stundenlohn', 'vorsorge', 'eo', 'cv', 'charts',
  'sozialhilfe', 'direktlinks', 'unterlagen', 'drucken', 'lebensmappe', 'notfalldossier', 'behoerdendossier', 'finanzuebersicht', 'export', 'calendar', 'notifications',
  'digitaleordnung', 'notfalleinstieg', 'notfallkarte', 'notfallpass', 'gesundheit', 'briefe', 'stipendien', 'schnellcheck', 'situationen', 'alv', 'asyl', 'kvg', 'mahnung', 'selbstmahnen', 'kvgwechsel', 'zusatzwechsel', 'umzug', 'unfallkrankheit', 'neuerjob', 'stelleverloren', 'kkerst', 'pensionierung', 'betreibung', 'selbstaendigkeit', 'heirat', 'kind', 'trennung', 'bewilligung', 'todesfall', 'iv', 'pflege', 'flyer', 'merkliste', 'search', 'obstgarten', 'gepaeck', 'ansprueche', 'anspruchcheck', 'fuehrerausweis', 'dienst', 'volljaehrig', 'lehre', 'betreibungsauszug', 'ausweis', 'wegzug', 'adoption', 'zusammenziehen', 'ergaenzungsleistungen', 'vorsorgeauftrag', 'patientenverfuegung', 'bestattung', 'einbuergerung', 'zuzug', 'aussteuerung', 'quellensteuer', 'wohnunggekuendigt', 'mietesteigt',
  'settings', 'taxImport', 'legal', 'installApp',
  'versicherungskapitel', 'notfallvorsorge', 'testament',
  'impfausweis', 'karteikarten', 'blister', 'fieber',
]);
// Nur Design-Vorschau (Tresor 2b-UI): der Eintrag existiert ausschliesslich in DEV,
// damit der Prod-Build byte-neutral bleibt (der Render-Branch in main.jsx ist ebenso DEV-gated).
if (import.meta.env.DEV) VALID_VIEWS.add('lockpreview');

// Ansichten, die es nicht mehr als eigene Seite gibt — sie bleiben in VALID_VIEWS, damit alte
// Links, Lesezeichen und die Zurück-Taste nicht ins Leere führen, und landen hier:
//   finanzuebersicht → Kapitel Finanzen, bei der Auswertung (Zusammenlegung 24.10.2026,
//                      docs/entscheide/finanzen-fusion.md). Kapitel 2 = finanzen (CHAPTER_KEYS;
//                      Wächter: finanzuebersichtUmleitung.test.js, chapterOrder.test.js).
//   charts           → ebenda (24.10.2026, docs/entscheide/seiten-buendeln.md, Gruppe I): die Seite
//                      rechnete seit 21.10. wie das Kapitel, der Geldfluss steht seit 24.10. am
//                      Anfang der Auswertung (Wächter: chartsUmleitung.test.js).
//   aussteuerung     → «Stelle verloren», aufgeklappter letzter Teil (24.10.2026, Gruppe F;
//                      Wächter: aussteuerungUmleitung.test.js). Die Sprungmarke ist ein <details>,
//                      springeZuAnker klappt es auf.
//   notfalleinstieg  → Kapitel Notfall (6), oben bei Vorlesekarte und Notfallpass (24.10.2026, Gruppe D;
//                      Wächter: notfallEinstiegUmleitung.test.js). Die Vorlesekarte bleibt eigene Seite.
//   versicherungskapitel → Kapitel Versicherungen (3): nur die Stufe «Versicherungen & Vorsorge» der Brotkrume
//                      über der Versicherungs-Übersicht (Runde 9 AB, 25.10.2026), keine frühere Seite.
//   unterlagen       → Dokumentenablage, Abschnitt «Meine Unterlagen» unten (24.10.2026, Gruppe H;
//                      Wächter: unterlagenUmleitung.test.js). Auch die Brotkrumen der Dossiers zeigen hierher.
//   schnellcheck,    → «Was steht mir zu?» (situationen), Sprungmarke «Mit Ihren Angaben» (Entscheid O, 24.10.2026;
//   ansprueche         gebaut 27.10.2026, F7-A3/L5 Gruppe A; Wächter: anspruchUmleitung.test.js). Die Marke
//                      steht als Literal hier — Lebenssituationen.jsx lädt erst bei Bedarf (MIT_ANGABEN_ANKER).
//   budget           → Monatsbudget, Teil «CSV importieren» unten (27.10.2026, F7-L7, Gruppe I;
//                      Wächter: budgetImportUmleitung.test.js). Der Import ist keine eigene Seite mehr.
//   merkliste        → «Was ansteht», Reiter «Merkliste» (27.10.2026, F7-L10, Gruppe H; Wächter:
//                      merklisteReiter.test.js). `wahl` sagt der Zielseite, welcher Reiter offen ist —
//                      main.jsx reicht sie als `reiter` weiter (Zustand `wahl`).
//   lebensmappe, behoerdendossier, notfalldossier → «Unterlagen drucken», passende Auswahl (27.10.2026, F7-S2,
//                      Gruppe H; Wächter: unterlagenDrucken.test.js). Abläufe, Kapitel und Merkpunkte rufen die
//                      alten Namen weiter auf.
//   notfallvorsorge  → Kapitel Notfall, Block «Vorsorge» (27.10.2026, F7-S10), keine frühere Seite: die Stufe
//                      «Notfall» der Brotkrume und der Rückweg nach Patientenverfügung, Bestattungswünschen und
//                      Organspende. Kapitel-Index aus CHAPTER_KEYS, Sprungmarke = Titel des Blocks in
//                      components/NotfallImKapitel.jsx (Wächter: vorsorgeRueckweg.test.js).
//   kreditkarte      → Kapitel Finanzen, aufklappbarer Teil «Lohnt sich die Karte?» unter den Angaben (20.11.2026,
//                      Seitenrunde Finanzen; Wächter: kreditkarteUmleitung.test.js). Der Werkzeug-Eintrag bleibt für
//                      Suche und Menü und führt über diese Umleitung hin.
// handleNavigate (main.jsx) liest dieselbe Tabelle — eine Quelle für Link und Knopf.
export const UMLEITUNGEN = {
  // F7-L8 (31.10.2026): der Steuer-Import ist ein Teil des Steuer-Rechners (TaxCalculator.jsx, <details>).
  taxImport: { view: 'tax', chapterIndex: null, anker: 'mp-steuer-import' },
  notfallvorsorge: { view: 'chapter', chapterIndex: CHAPTER_KEYS.indexOf('notfall'), anker: 'mp-notfall-vorsorge' },
  lebensmappe: { view: 'drucken', chapterIndex: null, anker: null, wahl: 'alles' },
  behoerdendossier: { view: 'drucken', chapterIndex: null, anker: null, wahl: 'amt' },
  notfalldossier: { view: 'drucken', chapterIndex: null, anker: null, wahl: 'notfall' },
  merkliste: { view: 'calendar', chapterIndex: null, anker: null, wahl: 'merkliste' },
  budget: { view: 'sync', chapterIndex: null, anker: 'mp-budget-import' },
  finanzuebersicht: { view: 'chapter', chapterIndex: 2, anker: 'mp-finanz-auswertung' },
  charts: { view: 'chapter', chapterIndex: 2, anker: 'mp-finanz-auswertung' },
  aussteuerung: { view: 'stelleverloren', chapterIndex: null, anker: 'mp-aussteuerung' },
  notfalleinstieg: { view: 'chapter', chapterIndex: 6, anker: 'mp-notfall-ernstfall' },
  // 18.11.2026: die Arztkoffer-Seite ist Teil des Kapitels Gesundheit (Stebler Studios: «wollen wir die seiten vereinen?»).
  // Suche, Werkzeug-Register und alte Links rufen weiter `gesundheit` auf und landen beim Koffer im Kapitel.
  gesundheit: { view: 'chapter', chapterIndex: CHAPTER_KEYS.indexOf('notfall'), anker: 'mp-gesundheit-koffer' },
  unterlagen: { view: 'tresor', chapterIndex: null, anker: 'mp-unterlagen' },
  versicherungskapitel: { view: 'chapter', chapterIndex: 3, anker: null },
  schnellcheck: { view: 'situationen', chapterIndex: null, anker: 'mp-mit-angaben' },
  ansprueche: { view: 'situationen', chapterIndex: null, anker: 'mp-mit-angaben' },
  // F7-A5 (27.10.2026): «Zusatzversicherung wechseln» ist der Weg «Zusatz» in «Krankenkasse wechseln».
  // Die Sprungmarke ist der Wahlknopf der Weiche (KVGWechsel.jsx ZUSATZ_ANKER) — springeZuAnker wählt ihn.
  zusatzwechsel: { view: 'kvgwechsel', chapterIndex: null, anker: 'mp-kvg-zusatz' },
  // Seitenlandkarte Z2 (05.11.2026): die Benachrichtigungen sind ein Abschnitt der Einstellungen.
  // Sprungmarke = BENACHRICHTIGUNGEN_ANKER in NotificationSettings.jsx, hier als Literal, weil die
  // Einstellungen erst bei Bedarf laden (Wächter: benachrichtigungenUmleitung.test.js).
  notifications: { view: 'settings', chapterIndex: null, anker: 'mp-benachrichtigungen' },
  // Lebenslagen C3 (07.11.2026): das Testament ist Schritt 6 im Ablauf «Vorsorgeauftrag und Patientenverfügung»,
  // keine eigene Seite. Die Kachel «Testament» im Block Vorsorge springt dorthin (Sprungmarke in Vorsorgeauftrag.jsx).
  testament: { view: 'vorsorgeauftrag', chapterIndex: null, anker: 'mp-testament' },
  // Seitenrunde Finanzen (20.11.2026): «Lohnt sich die Karte?» ist ein aufklappbarer Teil im Kapitel Finanzen
  // (ChapterView.jsx, `mp-kreditkarte`); springeZuAnker öffnet das <details>.
  kreditkarte: { view: 'chapter', chapterIndex: CHAPTER_KEYS.indexOf('finanzen'), anker: 'mp-kreditkarte' },
};

// Nach einem Wechsel zu einer Stelle in der Seite springen, die erst nachlädt (React.lazy):
// Bild für Bild nachsehen, höchstens `bis` ms. Hört auf, sobald die Person selbst scrollt.
export function springeZuAnker(id, bis = 2000) {
  if (typeof window === 'undefined' || !id) return;
  const ende = performance.now() + bis;
  let aus = false;
  const halt = () => { aus = true; };
  const opts = { once: true, passive: true };
  window.addEventListener('wheel', halt, opts);
  window.addEventListener('touchmove', halt, opts);
  const schritt = () => {
    if (aus) return;
    const el = document.getElementById(id);
    // Ein zugeklappter Teil (<details>, z. B. Aussteuerung in «Stelle verloren») geht dabei auf; ein
    // Wahlknopf mit `data-anker-wahl` (Weiche «Zusatz» im KVG-Wechsel, F7-A5) wird gewählt. Jedes Ziel nimmt den Fokus
    // (tabIndex -1, wo es keinen hat), sonst landen Tastatur und Screenreader nicht dort.
    if (el) { if (el.tagName === 'DETAILS') el.open = true; if (el.dataset && 'ankerWahl' in el.dataset) el.click(); el.scrollIntoView({ block: 'start' }); if (el.tabIndex < 0) el.tabIndex = -1; el.focus({ preventScroll: true }); return; }
    if (performance.now() < ende) requestAnimationFrame(schritt);
  };
  // Zwei Bilder warten: handleNavigate springt zuerst nach oben (scrollTo 0).
  requestAnimationFrame(() => requestAnimationFrame(schritt));
}

/**
 * Parse the current URL hash into a view state.
 * Returns { view, chapterIndex } or null if hash is empty/invalid.
 * Umgeleitete Ansichten (UMLEITUNGEN) kommen als ihr Ziel zurück, mit `anker`.
 */
export function parseHash(hash = window.location.hash) {
  if (!hash || hash === '#' || hash === '#/') {
    return null; // no hash → use default (dashboard)
  }

  // Remove leading #/ or #
  const path = hash.replace(/^#\/?/, '');
  const parts = path.split('/');

  const view = parts[0];
  if (!VALID_VIEWS.has(view)) {
    return null; // unknown view → ignore
  }
  if (UMLEITUNGEN[view]) return { ...UMLEITUNGEN[view] };

  if (view === 'chapter' && parts[1] !== undefined) {
    const idx = parseInt(parts[1], 10);
    if (!isNaN(idx) && idx >= 0 && idx < CHAPTER_KEYS.length) {
      return { view: 'chapter', chapterIndex: idx };
    }
    // Ein Kapitel, das es nicht gibt (#/chapter/7 bei Kapiteln 0–6, oder keine Zahl): zur Übersicht,
    // und die Adresse wird nachgeführt (`ersetzen`). Vorher zeigte main.jsx still das letzte Kapitel
    // und die falsche Adresse blieb stehen (Seitenlandkarte V1, 05.11.2026; Wächter:
    // kapitelAdresseGrenze.test.js).
    return { view: 'dashboard', chapterIndex: null, ersetzen: true };
  }

  return { view, chapterIndex: null };
}

/**
 * Update the URL hash to reflect the current view state.
 * Uses replaceState to avoid flooding browser history with every auto-save cycle.
 * For user-initiated navigation, use pushHash instead.
 */
export function setHash(view, chapterIndex) {
  let hash;
  if (view === 'chapter' && chapterIndex !== null && chapterIndex !== undefined) {
    hash = '#/' + view + '/' + chapterIndex;
  } else {
    hash = '#/' + view;
  }

  if (window.location.hash !== hash) {
    // Der Eintrag merkt sich, woher man kam (die Adresse davor). So weiss die Ansicht,
    // wohin «Zurück zu …» führt — und weil es genau der vorige Verlaufs-Eintrag ist,
    // führt history.back() dorthin, im Gleichschritt mit der Zurück-Taste des Browsers.
    // Stand der aktuelle Eintrag für ein Blatt (utils/blattVerlauf.js), das mit seiner Seite
    // verschwand, wird er ersetzt statt überholt: sonst bliebe ein Eintrag mit derselben Adresse
    // liegen, und die Zurück-Taste wirkte einmal tot (Qualitäts-Prüfer 30.11.2026).
    const st = window.history.state;
    if (st && st.blatt) window.history.replaceState({ von: window.location.hash }, '', hash);
    else window.history.pushState({ von: window.location.hash }, '', hash);
  }
}

/**
 * Die Scroll-Stelle im aktuellen Eintrag festhalten, bevor man ihn verlässt.
 * Der Browser stellt sie bei Hash-Wechseln NICHT verlässlich wieder her — gemessen
 * 25.09.2026: Kapitel bei 573 px verlassen, nach «Zurück» bei 400 px gelandet (dort,
 * wo man im Werkzeug stand). Liest onHashChange als `stelle` wieder aus.
 */
// Reiter oder Auswahl einer Seite (Merkliste, «Für ein Amt»): für diesen Tab gemerkt, nie im Hash.
// Nur diese Seiten kennen eine Wahl; `extra` heisst bei anderen Seiten etwas anderes (Vorlage, Reiter).
export const SEITEN_MIT_WAHL = ['calendar', 'drucken'];

// Ohne Wahl wird der Eintrag geleert: wer neu eintritt, sieht die Grundwahl, auch nach «Zurück».
export function merkeWahl(view, wahl) {
  try {
    if (wahl) sessionStorage.setItem('or5_wahl_' + view, wahl);
    else sessionStorage.removeItem('or5_wahl_' + view);
  } catch { /* Storage blockiert, dann gilt die Grundwahl */ }
}

export function leseWahl(view) {
  try { return (view && sessionStorage.getItem('or5_wahl_' + view)) || undefined; } catch { return undefined; }
}

export function merkeStelle() {
  const bisher = window.history.state && typeof window.history.state === 'object' ? window.history.state : {};
  window.history.replaceState({ ...bisher, y: Math.round(window.scrollY) }, '');
}

/**
 * Woher kam man in die aktuelle Ansicht? Liest die beim Wechsel mitgegebene
 * Adresse aus dem Verlaufs-Eintrag. Null bei Direkteinstieg (Lesezeichen, geteilter
 * Link, erster Start) — dann gibt es keinen Weg zurück, den die App kennt.
 */
export function leseHerkunft(state = window.history.state) {
  const von = state && typeof state.von === 'string' ? state.von : null;
  return von ? parseHash(von) : null;
}

/**
 * Replace hash without creating a history entry.
 * Used for initial sync on load (don't pollute history).
 */
export function replaceHash(view, chapterIndex) {
  let hash;
  if (view === 'chapter' && chapterIndex !== null && chapterIndex !== undefined) {
    hash = '#/' + view + '/' + chapterIndex;
  } else {
    hash = '#/' + view;
  }

  if (window.location.hash !== hash) {
    window.history.replaceState(null, '', hash);
  }
}

/**
 * Register a listener for hash changes (browser back/forward).
 * Returns a cleanup function to remove the listener.
 *
 * @param {Function} onNavigate - Called with { view, chapterIndex } when hash changes
 */
export function onHashChange(onNavigate) {
  const handler = () => {
    // Zurück bei offenem Blatt schliesst nur das Blatt (utils/blattVerlauf.js, 30.11.2026).
    if (popAbfangen()) return;
    const parsed = parseHash();
    if (parsed) {
      const y = window.history.state && window.history.state.y;
      onNavigate({ ...parsed, stelle: typeof y === 'number' ? y : null });
    }
  };

  window.addEventListener('popstate', handler);
  return () => window.removeEventListener('popstate', handler);
}
