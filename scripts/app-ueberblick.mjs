// Erzeugt docs/karten/app-ueberblick.html aus der Vorlage und gemessenen Daten (30.11.2026).
// Aufruf im Repo-Stamm:  node scripts/app-ueberblick.mjs
// Misst: jede Ansicht im Verteiler (main.jsx), ihren Zurück-Weg (elternVon), ihre Art (Ablauf/Werkzeug/Seite),
// ihren Lebensbereich, den deutschen Namen und die Weiterleitungen (UMLEITUNGEN). Ändert nichts an der App.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const src = (p) => pathToFileURL(path.join(ROOT, 'src', p)).href;

// hashRouter.js liest import.meta.env.DEV (nur unter Vite gesetzt): eine Kopie mit DEV = false laden.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ueberblick-'));
const router = fs.readFileSync(path.join(ROOT, 'src/utils/hashRouter.js'), 'utf8')
  .replace('import.meta.env.DEV', 'false')
  .replace("'./blattVerlauf.js'", `'${src('utils/blattVerlauf.js')}'`)
  .replace("'../config/constants.js'", `'${src('config/constants.js')}'`);
fs.writeFileSync(path.join(tmp, 'hashRouter.mjs'), router);

const { UMLEITUNGEN } = await import(pathToFileURL(path.join(tmp, 'hashRouter.mjs')).href);
const { elternVon } = await import(src('config/ansichtenEbenen.js'));
const { ABLAEUFE, SEARCH_VIEWS, ansichtName } = await import(src('config/ansichtenRegister.js'));
const { WERKZEUGE } = await import(src('data/werkzeugRegister.js'));
const { CHAPTER_KEYS } = await import(src('config/constants.js'));
const { LEBENSBEREICHE, astKapitel } = await import(src('data/lebensbereiche.js'));
const de = (await import(src('i18n/de.js'))).default;

const text = (k) => { const x = k && k.split('.').reduce((o, p) => o && o[p], de); return typeof x === 'string' ? x : (x && x.sie) || null; };
const main = fs.readFileSync(path.join(ROOT, 'src/main.jsx'), 'utf8');
const views = [...new Set([...main.matchAll(/view === '([a-zA-Z]+)'/g)].map((m) => m[1]))]
  .filter((v) => !['chapter', 'dashboard', 'lockpreview'].includes(v));
const liste = main.match(/\[([^\]]+)\]\.includes\(view\)/); // die Fächer des Arztkoffers (main.jsx, NotfallFach)
if (liste) views.push(...[...liste[1].matchAll(/'([a-zA-Z]+)'/g)].map((m) => m[1]));

const FACH_NAME = { blister: 'Wochenblister', fieber: 'Fiebertagebuch', impfausweis: 'Impfausweis', karteikarten: 'Karteikarten' };
const WEITERE = { settings: 'nav.settings', legal: 'legal.title', obstgarten: 'obstgarten.title', gepaeck: 'nav.rucksack', installApp: 'nav.installApp' };
const typ = (v) => (ABLAEUFE.some((a) => a.view === v) ? 'ablauf' : WERKZEUGE.some((w) => w.view === v) ? 'werkzeug' : 'seite');
const bereich = (v) => ([...ABLAEUFE, ...WERKZEUGE, ...SEARCH_VIEWS].find((e) => e.view === v) || {}).bereich || '';
const seiten = views.sort().map((v) => ({
  v, eltern: elternVon(v), typ: typ(v), bereich: bereich(v),
  name: FACH_NAME[v] || text(ansichtName(v) || WEITERE[v]) || (v === 'selbstmahnen' ? text('selbstMahnen.title') : v),
}));
const daten = {
  chapters: CHAPTER_KEYS.map((key) => ({ key, title: text('chapters.' + key + '.title') })),
  seiten,
  umleitungen: Object.entries(UMLEITUNGEN).map(([alt, z]) => ({ alt, altName: text(ansichtName(alt)), zielView: z.view, kap: z.chapterIndex, anker: z.anker || null, wahl: z.wahl || null })),
  bereiche: LEBENSBEREICHE.map((b) => ({ key: b.key, kapitel: astKapitel(b.key), light: b.light, dark: b.dark })),
};

const vorlage = fs.readFileSync(path.join(ROOT, 'docs/karten/app-ueberblick.vorlage.html'), 'utf8');
fs.writeFileSync(path.join(ROOT, 'docs/karten/app-ueberblick.html'),
  '<!-- Erzeugt von scripts/app-ueberblick.mjs. Nicht von Hand bearbeiten: Vorlage ändern, Skript laufen lassen. -->\n'
  + vorlage.replace('/*DATEN*/null', JSON.stringify(daten)));
const n = (t) => seiten.filter((s) => s.typ === t).length;
console.log(`Seiten ${seiten.length} (Abläufe ${n('ablauf')}, Werkzeuge ${n('werkzeug')}, weitere ${n('seite')}) · Weiterleitungen ${daten.umleitungen.length}`);
