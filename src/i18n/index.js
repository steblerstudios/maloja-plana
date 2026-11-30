// Lightweight i18n system for Maloja Plana
// Zero dependencies — uses React Context + simple key lookup
// Lazy-loads only the active language to reduce initial bundle size

import React, { createContext, useContext, useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { zahl, betraegeVerborgen, VERBORGEN } from '../utils/geld.js';

const STORAGE_KEY = 'or5_lang';
const SUPPORTED = ['en', 'de', 'fr', 'it', 'rm'];
// DEFAULT_LANG: Startsprache, wenn weder Link, frühere Wahl noch Browsersprache passen.
// FALLBACK_LANG (K58, Entscheid 17.09.2026): Rückfall für einzelne fehlende Texte und
// beim Ladefehler — Deutsch, weil die meisten Nutzer:innen Deutsch lesen und de die
// vollständigste Fassung ist. Der Paritätstest hält en und de gegenseitig vollständig.
const DEFAULT_LANG = 'en';
const FALLBACK_LANG = 'de';

// Sprachen mit Rechts-nach-links-Schrift. Vorbereitet für den Asyl-Sprachausbau
// (z.B. Arabisch). Setzt <html dir="rtl"> für korrektes Layout.
const RTL_LANGUAGES = ['ar', 'fa', 'ur', 'he'];
export function isRTL(lang) { return RTL_LANGUAGES.includes(lang); }
function applyHtmlLang(lang) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;
  document.documentElement.dir = isRTL(lang) ? 'rtl' : 'ltr';
}

// Je Sprache der Kern: die Texte des Startbündels, vor dem ersten Bild. Der Rest kommt aus
// rest.js nach. Siehe scripts/i18nKern.mjs.
const loaders = {
  en: () => import('virtual:sprache/en-kern'),
  de: () => import('virtual:sprache/de-kern'),
  fr: () => import('virtual:sprache/fr-kern'),
  it: () => import('virtual:sprache/it-kern'),
  rm: () => import('virtual:sprache/rm-kern'),
};

const cache = {};
const vollstaendig = new Set();

async function loadKern(lang) {
  if (cache[lang]) return cache[lang];
  const mod = await loaders[lang]();
  if (!cache[lang]) cache[lang] = mod.default;
  return cache[lang];
}

async function loadTranslation(lang) {
  if (vollstaendig.has(lang)) return cache[lang];
  const [kern, { mitRest }] = await Promise.all([loaders[lang](), import('./rest.js')]);
  cache[lang] = await mitRest(kern.default, lang);
  vollstaendig.add(lang);
  return cache[lang];
}

// Eine Sprache samt Rückfall-Sprache vollständig.
const mitRueckfall = (lang) => Promise.all([...new Set([lang, FALLBACK_LANG])].map(loadTranslation));

export function texteBereit() {
  return mitRueckfall(detectLanguage());
}

// ─── Nachladen, das sich wiederholen lässt (30.11.2026, Muster aus seelen-kompass) ───
// React.lazy merkt sich einen fehlgeschlagenen Ladeversuch für immer: «Noch einmal versuchen»
// hätte denselben Fehler wieder geworfen. Darum hält jede Ansicht ihr React.lazy in einer
// Hülle. Scheitert das Laden, wird der Fehler mit `nachladen` markiert (die Fehlergrenze zeigt
// dann den Ladetext statt «hat einen Fehler») und die Hülle meldet sich hier an.
// `nachladenNeuVersuchen()` gibt allen gescheiterten Ansichten einen frischen Versuch.
// Wächter: src/i18n/__tests__/nachladenNeuVersuchen.test.js
const gescheitert = new Set();

export function nachladenNeuVersuchen() {
  for (const neu of gescheitert) neu();
  gescheitert.clear();
}

export function lazyMitTexten(lade) {
  let Innen;
  const neu = () => {
    Innen = React.lazy(() => Promise.all([lade(), texteBereit()]).then(([modul]) => modul, (fehler) => {
      gescheitert.add(neu);
      const f = fehler && typeof fehler === 'object' ? fehler : new Error(String(fehler));
      f.nachladen = true;
      throw f;
    }));
  };
  neu();
  const Nachgeladen = (props) => React.createElement(Innen, props);
  Nachgeladen.displayName = 'Nachgeladen';
  return Nachgeladen;
}

// Reine, testbare Sprachauswahl: Vorrang URL → gespeichert → Browser → Default.
// Nimmt nur Rohwerte entgegen, kein window/localStorage-Zugriff (deterministisch).
export function resolveInitialLang({ urlLang, stored, navLang } = {}) {
  const url = (urlLang || '').toLowerCase();
  if (SUPPORTED.includes(url)) return url;                 // 1) geteilter Link ?lang=
  if (stored && SUPPORTED.includes(stored)) return stored; // 2) frühere Wahl
  const prefix = (navLang || '').toLowerCase().split('-')[0];
  if (SUPPORTED.includes(prefix)) return prefix;           // 3) Browsersprache
  return DEFAULT_LANG;                                      // 4) Fallback
}

function detectLanguage() {
  let urlLang = '', stored = '', navLang = '';
  try { urlLang = new URLSearchParams(window.location.search).get('lang') || ''; } catch (e) { /* kein window/URL */ }
  try { stored = localStorage.getItem(STORAGE_KEY) || ''; } catch (e) { /* localStorage unavailable */ }
  try { navLang = navigator.language || ''; } catch (e) { /* kein navigator */ }
  return resolveInitialLang({ urlLang, stored, navLang });
}

function resolve(obj, path) {
  return path.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), obj);
}

// Exportiert für Unit-Tests (reine Funktion: Translations-Objekt rein, t() raus).
// `unvollstaendig`: der Rest der Sprache kommt noch. Ein Schlüssel, der dann fehlt, bleibt
// kurz leer, statt roh zu erscheinen.
export function createT(translations, lang, anrede, unvollstaendig = false) {
  return function t(key, params) {
    let val = resolve(translations[lang], key);
    if (val === undefined && lang !== FALLBACK_LANG) val = resolve(translations[FALLBACK_LANG], key);
    if (val === undefined) return unvollstaendig ? '' : key;

    // Anrede-Varianten: { sie: '…', du: '…' } → passende Form wählen (Standard: Sie)
    if (val && typeof val === 'object' && typeof val.sie === 'string' && typeof val.du === 'string') {
      val = anrede === 'du' ? val.du : val.sie;
    }

    if (params && typeof val === 'string') {
      // Steht «CHF » vor dem Platzhalter und kommt eine Zahl, formatiert t() sie selbst
      // (utils/geld.js: Apostroph, zwei Stellen nur wenn nötig). Befund Seitenrundgang
      // 27.09.2026: rund zwanzig Aufrufer gaben rohe Zahlen — «CHF 64000», «ca. CHF 2160/Jahr».
      // Schon formatierte Texte («1’500») bleiben, wie sie sind; ohne «CHF» davor (Jahre,
      // Prozente, Anzahlen) wird nichts angefasst.
      return val.replace(/(CHF[\s\u00a0\u202f]?)?\{(\w+)\}/g, (_, chf, k) => {
        const v = params[k];
        if (v === undefined) return (chf || '') + '{' + k + '}';
        // Sichtschutz «Beträge verbergen» (utils/geld.js): ein Platzhalter hinter «CHF» ist ein Betrag.
        if (chf && v !== '' && v !== null && betraegeVerborgen()) return VERBORGEN;
        if (chf && typeof v === 'number' && Number.isFinite(v)) {
          return chf + zahl(v, Number.isInteger(v) ? {} : { stellen: 2 });
        }
        return (chf || '') + v;
      });
    }
    return val;
  };
}

// Sprachwechsel ohne Blitzen (K43): Die angezeigte Sprache wechselt erst, wenn
// die neue Sprache UND die Rückfall-Sprache geladen sind. Bis dahin bleibt die
// bisherige sichtbar — rohe Schlüssel erscheinen nie. Nur die zuletzt gewählte
// Sprache zählt (schneller Doppelwechsel); ältere Ergebnisse und Fehler werden
// verworfen. Ladefehler → onError, die angezeigte Sprache bleibt.
// Exportiert für Unit-Tests (kein DOM nötig).
export function createLanguageSwitch({ load, onReady, onError }) {
  let latest = 0;
  let stopped = false;
  const request = (lang, opts) => {
    const id = ++latest;
    const needed = lang === FALLBACK_LANG ? [lang] : [lang, FALLBACK_LANG];
    const current = () => !stopped && id === latest;
    return Promise.all(needed.map((l) => load(l))).then(
      () => { if (current()) onReady(lang, opts); },
      (err) => { if (current() && onError) onError(lang, err, opts); },
    );
  };
  request.stop = () => { stopped = true; };
  return request;
}

function persistLanguage(lang) {
  try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* */ }
  // URL ohne Reload aktualisieren, damit Link/SEO der aktiven Sprache entspricht
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    window.history.replaceState({}, '', url);
  } catch (e) { /* History API nicht verfügbar */ }
}

// ─── K60: Startfehler statt weisser Seite ─────────────────────
// Scheitern beim ersten Start gewählte UND Rückfall-Sprache (Chunk-404 nach
// einem Deploy mit alter index.html, offline), wird einmal pro Sitzung neu
// geladen; danach erscheint ein ruhiger Fehlerzustand. Die Sprachdateien sind
// dann nicht verfügbar — deshalb stehen die Texte hier fest.
const RELOAD_MARK = 'or5_i18n_reload';

function sessionStore() {
  try { return window.sessionStorage; } catch (e) { return undefined; }
}

// Gibt true zurück, wenn neu geladen wird. Ohne nutzbaren Sitzungsspeicher
// kein Neuladen — eine Endlosschleife liesse sich sonst nicht ausschliessen.
export function neuLadenEinmal({ storage, reload }) {
  try {
    if (!storage || storage.getItem(RELOAD_MARK)) return false;
    storage.setItem(RELOAD_MARK, '1');
  } catch (e) { return false; }
  reload();
  return true;
}

export function neuLadenMarkeLoeschen(storage) {
  try { if (storage) storage.removeItem(RELOAD_MARK); } catch (e) { /* */ }
}

// Ablauf bei einem Ladefehler vor der ersten angezeigten Sprache.
export function startLadefehler({ lang, defaultLang, request, reloadOnce, fail }) {
  if (lang !== defaultLang) request(defaultLang);
  else if (!reloadOnce()) fail();
}

const START_FEHLER = {
  de: ['Maloja konnte nicht vollständig geladen werden. Bitte laden Sie die Seite neu.', 'Neu laden'],
  fr: ['Maloja n’a pas pu être chargé entièrement. Veuillez recharger la page.', 'Recharger'],
  it: ['Maloja non è stato caricato completamente. Ricarichi la pagina.', 'Ricarica'],
  en: ['Maloja could not be loaded completely. Please reload the page.', 'Reload'],
};

export function startFehlerText(navLang) {
  const p = String(navLang || '').toLowerCase().split('-')[0];
  const lang = START_FEHLER[p] ? p : 'de';
  return { lang, text: START_FEHLER[lang][0], knopf: START_FEHLER[lang][1] };
}

const START_FEHLER_CSS = '.or5-sf{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;padding:24px;box-sizing:border-box;background:#f7f5f0;color:#2b2a27;font:17px/1.5 system-ui,sans-serif;text-align:center}'
  + '.or5-sf p{margin:0;max-width:32em}'
  + '.or5-sf button{min-height:44px;min-width:44px;padding:10px 20px;border:1px solid #2b2a27;border-radius:8px;background:#2b2a27;color:#f7f5f0;font:inherit;cursor:pointer}'
  + '@media (prefers-color-scheme: dark){.or5-sf{background:#1c1b19;color:#ecebe6}.or5-sf button{background:#ecebe6;color:#1c1b19;border-color:#ecebe6}}';

export function StartFehler({ navLang }) {
  const { lang, text, knopf } = startFehlerText(navLang);
  const h = React.createElement;
  return h('div', { className: 'or5-sf', role: 'alert', lang },
    h('style', null, START_FEHLER_CSS),
    h('p', null, text),
    h('button', { type: 'button', onClick: () => window.location.reload() }, knopf));
}

// ─── K58 · Ladehinweis und Ladefehler beim Sprachwechsel ──────
// Die Zielsprache ist während des Ladens (und nach einem Fehler) nicht
// verfügbar — deshalb stehen die Texte hier fest, wie beim Startfehler (K60).
// Rätoromanisch ohne geprüfte Fassung → Deutsch.
// [lädt, Fehler, erneut versuchen, schliessen]
const SPRACH_LADEN = {
  de: ['Sprache wird geladen …', 'Diese Sprache konnte nicht geladen werden. Wir zeigen die Inhalte auf Deutsch.', 'Erneut versuchen', 'Schliessen'],
  fr: ['Chargement de la langue …', 'Cette langue n’a pas pu être chargée. Nous affichons les contenus en allemand.', 'Réessayer', 'Fermer'],
  it: ['Caricamento della lingua …', 'Non è stato possibile caricare questa lingua. Mostriamo i contenuti in tedesco.', 'Riprova', 'Chiudi'],
  en: ['Loading language …', 'This language could not be loaded. We are showing the content in German.', 'Try again', 'Close'],
};

export function sprachLadenText(lang) {
  const l = SPRACH_LADEN[lang] ? lang : 'de';
  const [laedt, fehler, erneut, schliessen] = SPRACH_LADEN[l];
  return { lang: l, laedt, fehler, erneut, schliessen };
}

// Zustand der Anzeige: { laedt, hinweis, fehler }. Der Hinweis erscheint erst
// nach `verzoegerung` ms — bei schnellem Laden blitzt nichts auf. Nur die
// zuletzt gestartete Sprache zählt. Exportiert für Unit-Tests (kein DOM).
export function createLadeAnzeige({ onChange, verzoegerung = 300, timer = { set: (f, ms) => setTimeout(f, ms), clear: (h) => clearTimeout(h) } }) {
  let zustand = { laedt: null, hinweis: false, fehler: null };
  let uhr = null;
  const setze = (neu) => { zustand = { ...zustand, ...neu }; onChange(zustand); };
  const halt = () => { if (uhr !== null) { timer.clear(uhr); uhr = null; } };
  const ende = (lang, neu) => {
    if (zustand.laedt !== lang) return;
    halt();
    setze({ laedt: null, hinweis: false, ...neu });
  };
  return {
    start(lang) {
      halt();
      setze({ laedt: lang, hinweis: false, fehler: null });
      uhr = timer.set(() => { uhr = null; setze({ hinweis: true }); }, verzoegerung);
    },
    fertig: (lang) => ende(lang, {}),
    fehler: (lang) => ende(lang, { fehler: lang }),
    schliessen: () => setze({ fehler: null }),
    stop: halt,
    get zustand() { return zustand; },
  };
}

// Die Karte verschwindet beim Klick samt fokussiertem Knopf → Fokus vorher
// zurück auf die sichtbare Sprachwahl, sonst landet er auf <body>.
function fokusZurSprachwahl() {
  try {
    const el = [...document.querySelectorAll('[data-sprachwahl]')].find((e) => e.getClientRects().length > 0);
    if (el) { el.focus(); return; }
    // Am Handy liegt die Sprachwahl in der eingeklappten Schublade → Hauptbereich.
    const main = document.querySelector('main');
    if (main) {
      if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
      main.focus({ preventScroll: true });
    }
  } catch { /* ohne DOM: nichts zu tun */ }
}

// Die Live-Region steht immer im DOM (sonst sagen Screenreader den ersten
// Inhalt nicht an); sie ist fest positioniert → keine Layoutverschiebung.
export function SprachLadeHinweis({ zustand, onRetry, onClose }) {
  const h = React.createElement;
  const fehler = zustand && zustand.fehler;
  const zeigen = Boolean(fehler || (zustand && zustand.hinweis));
  const tx = sprachLadenText(fehler || (zustand && zustand.laedt));
  return h('div', { className: 'mp-sprachlage', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true', lang: zeigen ? tx.lang : undefined },
    zeigen ? h('div', { className: 'mp-sprachlage-karte' },
      h('p', null, fehler ? tx.fehler : tx.laedt),
      fehler ? h('button', { type: 'button', className: 'mp-sprachlage-knopf', onClick: () => { fokusZurSprachwahl(); onRetry(); } }, tx.erneut) : null,
      fehler ? h('button', { type: 'button', className: 'mp-sprachlage-zu', 'aria-label': tx.schliessen, onClick: () => { fokusZurSprachwahl(); onClose(); } }, '×') : null,
    ) : null);
}

export const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  // lang = die ANGEZEIGTE Sprache; null, solange noch keine geladen ist.
  const [lang, setLangState] = useState(null);
  const [anrede, setAnredeState] = useState(() => { try { return localStorage.getItem('or5_anrede') || 'sie'; } catch (e) { return 'sie'; } });
  const [translations, setTranslations] = useState({});
  const [startFehler, setStartFehler] = useState(false);
  const [ladeZustand, setLadeZustand] = useState(null);
  const langRef = useRef(null);
  const switchRef = useRef(null);
  const anzeigeRef = useRef(null);

  // Je Mount ein eigener Umschalter (StrictMode mountet doppelt: der erste wird
  // beim Aushängen gestoppt, der zweite übernimmt).
  useEffect(() => {
    const anzeige = createLadeAnzeige({ onChange: setLadeZustand });
    anzeigeRef.current = anzeige;
    const zeige = (l, opts) => {
      langRef.current = l;
      setTranslations({ ...cache });
      setLangState(l);
      if (opts && opts.persist) persistLanguage(l);
    };
    // Nach dem ersten Bild den Rest holen. Scheitert das, einmal neu laden wie beim Start (K60).
    const restHolen = (l) => {
      mitRueckfall(l).then(
        () => { if (!gestoppt) setTranslations({ ...cache }); },
        () => { if (!gestoppt) neuLadenEinmal({ storage: sessionStore(), reload: () => window.location.reload() }); },
      );
    };
    let gestoppt = false;
    const request = createLanguageSwitch({
      load: (l) => (langRef.current === null ? loadKern(l) : loadTranslation(l)),
      onReady: (l, opts) => {
        const erstesBild = langRef.current === null;
        if (erstesBild) neuLadenMarkeLoeschen(sessionStore());
        zeige(l, opts);
        anzeige.fertig(l);
        if (erstesBild) restHolen(l);
      },
      onError: (l) => {
        // Später (K58): Rückfall auf Deutsch (nicht gespeichert — beim nächsten
        // Besuch wird die gewählte Sprache wieder versucht) + ruhige Meldung.
        if (langRef.current !== null) {
          if (cache[FALLBACK_LANG]) zeige(FALLBACK_LANG);
          anzeige.fehler(l);
          return;
        }
        // Erststart: gewählte Sprache nicht ladbar → Rückfall-Sprache → einmal
        // neu laden → Fehlerzustand (K60).
        startLadefehler({
          lang: l,
          defaultLang: FALLBACK_LANG,
          request,
          reloadOnce: () => neuLadenEinmal({ storage: sessionStore(), reload: () => window.location.reload() }),
          fail: () => setStartFehler(true),
        });
      },
    });
    switchRef.current = request;
    request(langRef.current || detectLanguage());
    return () => { gestoppt = true; request.stop(); anzeige.stop(); };
  }, []);

  const setLanguage = useCallback((newLang) => {
    if (!SUPPORTED.includes(newLang) || !switchRef.current) return;
    if (anzeigeRef.current) anzeigeRef.current.start(newLang);
    switchRef.current(newLang, { persist: true });
  }, []);

  const erneutLaden = useCallback(() => {
    const z = anzeigeRef.current && anzeigeRef.current.zustand;
    if (z && z.fehler) setLanguage(z.fehler);
  }, [setLanguage]);

  const hinweisSchliessen = useCallback(() => {
    if (anzeigeRef.current) anzeigeRef.current.schliessen();
  }, []);

  const setAnrede = useCallback((a) => {
    const v = a === 'du' ? 'du' : 'sie';
    setAnredeState(v);
    try { localStorage.setItem('or5_anrede', v); } catch (e) { /* */ }
  }, []);

  // <html lang> folgt der angezeigten Sprache, nicht der gerade ladenden.
  useEffect(() => {
    if (lang) applyHtmlLang(lang);
  }, [lang]);

  // lang ist hier immer geladen (onReady setzt beides zusammen).
  const t = useMemo(() => createT(translations, lang, anrede, !vollstaendig.has(lang)), [lang, translations, anrede]);

  const value = { t, lang, setLanguage, anrede, setAnrede, supportedLanguages: SUPPORTED };

  if (!lang) {
    if (!startFehler) return null;
    // Die gewählte Sprache (?lang=, gespeichert, Browser) — nicht nur der Browser.
    return React.createElement(StartFehler, { navLang: detectLanguage() });
  }

  return sprachRahmen({ value, children, zustand: ladeZustand, onRetry: erneutLaden, onClose: hinweisSchliessen });
}

// Provider samt Sprach-Hinweis. K90: Der Hinweis steht VOR dem App-Inhalt — die
// Karte ist fest oben positioniert, also soll sie auch die erste Tab-Station
// sein (vorher am Ende des DOM: Tab-Reihenfolge ≠ Sichtposition). Der Fokus nach
// «erneut versuchen»/«schliessen» geht weiter an die Sprachwahl (fokusZurSprachwahl).
// Exportiert für Unit-Tests (renderToString).
export function sprachRahmen({ value, children, zustand, onRetry, onClose }) {
  return React.createElement(I18nContext.Provider, { value },
    React.createElement(SprachLadeHinweis, { zustand, onRetry, onClose }),
    children);
}

export function useT() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useT must be used inside I18nProvider');
  return ctx;
}

// K71 · Übersetzer aus dem bereits Geladenen — für eine Ansicht, die weder t
// noch Kontext hat (tMitRueckfall). Sprache und Anrede wie der Provider aus dem
// Speicher; ist die Sprache nicht geladen, die Rückfall-Sprache, sonst irgendeine
// geladene. Fehlt der Schlüssel oder ist nichts geladen: leerer Text, nie ein
// Schlüssel. (Ersetzt createTranslator: war ungenutzt und immer Sie-Form.)
// `geladen` nur für Unit-Tests (Fixture statt Modul-Cache).
export function rueckfallT(geladen = cache) {
  let gespeichert = null;
  let anrede = null;
  try {
    gespeichert = localStorage.getItem(STORAGE_KEY);
    anrede = localStorage.getItem('or5_anrede');
  } catch (e) { /* Speicher gesperrt */ }
  const lang = geladen[gespeichert] ? gespeichert : geladen[FALLBACK_LANG] ? FALLBACK_LANG : Object.keys(geladen)[0];
  if (!lang) return () => '';
  const t = createT(geladen, lang, anrede === 'du' ? 'du' : 'sie');
  return (key, params) => {
    const val = t(key, params);
    return typeof val === 'string' && val !== key ? val : '';
  };
}

// Deploy-Gate 27.09.2026 · Übersetzer für Deutsch, für einen BRIEFTEXT, dessen Übersetzung
// noch nicht gegengelesen ist (rm, vier Lebensereignis-Briefe): ein versendeter Brief mit
// Frist-Folge soll nicht in einer ungeprüften Fassung rausgehen. Deutsch ist als
// Rückfall-Sprache immer geladen; fehlt es trotzdem → null, der Aufrufer bleibt bei seinem t.
// `geladen` nur für Unit-Tests.
export function deutschT(anrede, geladen = cache) {
  return geladen[FALLBACK_LANG] ? createT(geladen, FALLBACK_LANG, anrede === 'du' ? 'du' : 'sie') : null;
}

export { SUPPORTED as SUPPORTED_LANGUAGES };
