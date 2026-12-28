// Eine Suche für Lupe und Menü (Fassung 9, F9-D1, Stebler Studios 05.11.2026 «sauber weiter»).
// Befund der Bestandsaufnahme: Die Menü-Suche las nur das Werkzeug-Register und die Kapitel —
// «heirat», «todesfall», «notfallkarte» ergaben dort keine Treffer, die Lupe fand sie. Umgekehrt
// fand die Lupe «Was steht mir zu?» und «Arztkoffer» nicht. Jetzt lesen beide diese eine Liste
// und dieselbe Trefferregel. Wächter: src/__tests__/eineSuche.test.js.
//
// Klein und ohne React: das Menü liegt im Startbündel.
import { SEARCH_VIEWS } from './ansichtenRegister.js';
import { WERKZEUGE } from '../data/werkzeugRegister.js';

const eintragKey = (v) => v.key || v.view;

// Alles, was gefunden werden soll: die Ansichten der Lupe, dazu die Kapitel-Werkzeuge
// (`view: 'chapter'` mit `kapitel`), der Rucksack und die Einstellungen. Doppelte fallen weg.
export const SUCHLISTE = (() => {
  const gesehen = new Set();
  return [
    ...SEARCH_VIEWS,
    ...WERKZEUGE.filter((w) => w.view === 'chapter'),
    { view: 'gepaeck', nav: 'gepaeck.menuAlle', icon: 'rucksack', aliases: ['rucksack', 'gepäck', 'werkzeuge'] },
    { view: 'settings', nav: 'common.settingsTitle', icon: 'settings', aliases: ['einstellungen', 'settings'] },
  ].filter((v) => { const k = eintragKey(v); if (gesehen.has(k)) return false; gesehen.add(k); return true; });
})();

// Schreibweisen angleichen (Stebler Studios 30.11.2026, Such-Standard app-playbook §6b):
// «Zürich», «Zuerich» und «zurich» sollen dasselbe finden, ebenso «Prévoyance» und «prevoyance».
// Der Text wird in zwei Formen verglichen: Zeichen ohne Akzent (ä → a) und ä/ö/ü als ae/oe/ue.
// Die Anfrage selbst verliert nur die Akzente, so trifft sie die eine oder die andere Form.
const ohneAkzent = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss');
const mitE = (s) => ohneAkzent(s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue'));
const angleichen = (s) => ohneAkzent((s || '').trim().toLowerCase());

// Die eine Trefferregel für beliebige Texte (auch Dashboard-Eintrag im Menü und Tresor-Suche,
// Portfolio-Prüfung 22.12.2026: dort stand noch rohes toLowerCase().includes). Leere Anfrage = alles.
export const passtAnfrage = (anfrage, teile) => {
  const q = angleichen(anfrage);
  return !q || teile.some((p) => {
    const text = (p || '').toLowerCase();
    return ohneAkzent(text).includes(q) || mitE(text).includes(q);
  });
};

// Die Trefferregel: Name, Untertitel, Schlüssel und Suchwörter. Leere Anfrage = alles.
export const suchTreffer = (anfrage, t, chapters = []) => {
  const passt = (teile) => passtAnfrage(anfrage, teile);
  return {
    werkzeuge: SUCHLISTE.filter((v) => passt([t(v.nav), v.sub ? t(v.sub) : '', eintragKey(v), ...(v.aliases || [])])),
    kapitel: chapters.map((ch, idx) => ({ ch, idx })).filter(({ ch }) => passt([ch.title, ch.description, ch.key])),
  };
};

// Einen Treffer öffnen: Kapitel-Werkzeuge springen ins Kapitel.
export const oeffneTreffer = (v, chapters, onNavigate) => {
  if (v.view === 'chapter') {
    const idx = (chapters || []).findIndex((c) => c.key === v.kapitel);
    if (idx >= 0) onNavigate('chapter', idx);
    return;
  }
  onNavigate(v.view);
};

export { eintragKey };
