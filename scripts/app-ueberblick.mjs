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

// ─── Die Website um die App herum (Nachtrag 30.11.2026): Vorstellung, Erklärseiten, Kantonsseiten ───
const SPRACHEN = ['en', 'fr', 'it', 'rm'];
const alleHtml = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? alleHtml(path.join(dir, e.name)) : e.name.endsWith('.html') ? [path.join(dir, e.name)] : []);
const pub = path.join(ROOT, 'public');
const pfadVon = (f) => '/' + path.relative(pub, f).replace(/index\.html$/, '').split(path.sep).join('/');
const sitemap = fs.readFileSync(path.join(pub, 'sitemap.xml'), 'utf8');
const lies = (f) => {
  const h = fs.readFileSync(f, 'utf8');
  const titel = (h.match(/<title>([^<]*)<\/title>/) || [, ''])[1].replace(/ — Maloja Plana$/, '');
  const app = [...new Set([...h.matchAll(/href="\/app\/[^"#]*#\/([a-zA-Z]+(?:\/\d)?)"/g)].map((m) => m[1]))];
  const robots = (h.match(/<meta name="robots" content="([^"]*)"/) || [, ''])[1];
  return { titel, app, noindex: /noindex/.test(robots) };
};
const webDe = alleHtml(pub).filter((f) => !SPRACHEN.some((l) => f.startsWith(path.join(pub, l) + path.sep)));
const web = [{ pfad: '/', datei: 'website/index.html', ...lies(path.join(ROOT, 'website/index.html')) },
  ...webDe.map((f) => ({ pfad: pfadVon(f).replace(/\.html$/, ''), datei: path.relative(ROOT, f), ...lies(f) }))]
  .map((s) => ({ ...s, sitemap: sitemap.includes('<loc>https://malojaplana.ch' + s.pfad + '</loc>'),
    sprachen: SPRACHEN.filter((l) => fs.existsSync(path.join(pub, l, s.pfad === '/' ? '' : s.pfad, 'index.html'))) }))
  .sort((a, b) => a.pfad.localeCompare(b.pfad));
const link = fs.readFileSync(path.join(ROOT, 'src/components/ErklaerseiteLink.jsx'), 'utf8');
const objekt = (name) => Object.fromEntries([...(link.match(new RegExp('export const ' + name + ' = \\{([\\s\\S]*?)\\n\\};')) || [, ''])[1]
  .matchAll(/^\s*([a-zA-Z]+): '([^']+)'/gm)].map((m) => [m[1], m[2]]));
daten.web = web;
daten.webAnzahl = { de: web.length, je: Object.fromEntries(SPRACHEN.map((l) => [l, alleHtml(path.join(pub, l)).length])), sitemap: (sitemap.match(/<loc>/g) || []).length };
daten.appZuSeite = { erklaer: objekt('ERKLAERSEITE'), karte: objekt('KANTONSKARTE') };

// ─── Werkzeuge, Instrumente, Probier-Modus (Nachtrag 30.11.2026) ───
const { RECHNER_KAPITEL } = await import(src('config/brotkrumePfade.js'));
const dash = fs.readFileSync(path.join(ROOT, 'src/Dashboard.jsx'), 'utf8');
const ijk = dash.match(/const INSTRUMENTE_JE_KAPITEL = (\{[^\n]*\});/);
const instrumenteJeKapitel = ijk ? Function('return ' + ijk[1])() : {};
const sandboxListe = (main.match(/const SANDBOX_VIEWS = \[([^\]]*)\]/) || [, ''])[1];
const SANDBOX = [...sandboxListe.matchAll(/'([a-zA-Z]+)'/g)].map((m) => m[1]);
daten.werkzeuge = WERKZEUGE.map((w) => ({
  key: w.key || w.view, view: w.view, name: text(w.nav) || w.view, fach: w.fach, imMenue: w.imMenue || null,
  kapitel: w.kapitel || (w.bereich ? astKapitel(w.bereich) : null), bereich: w.bereich || null,
  formX: !!RECHNER_KAPITEL[w.view], probe: SANDBOX.includes(w.view), umleitung: !!UMLEITUNGEN[w.view],
}));
daten.instrumente = Object.entries(instrumenteJeKapitel).map(([kapitel, keys]) => ({
  kapitel, liste: keys.map((k) => ({ key: k, name: text('instrumente.' + k) || k })),
  bauplan: fs.existsSync(path.join(ROOT, 'src/bereiche', kapitel, 'rechnung.js')),
}));
// «Zum Verstehen» je Kapitel (ErklaerseiteLink.jsx ZUM_VERSTEHEN): die Spiegelung Website ↔ App.
const zv = link.match(/const ATLAS = '([^']+)';\s*export const ZUM_VERSTEHEN = (\{[\s\S]*?\n\});/);
daten.zumVerstehen = zv ? Function('ATLAS', 'return ' + zv[2].replace(/\/\/[^\n]*/g, ''))(zv[1]) : {};
// Verweise im Code auf jede Ansicht (wie oft andere Seiten dorthin führen) — ein Mass dafür, wie zentral eine Seite
// in der App ist, NICHT wie oft sie besucht wird (Maloja zählt keine Besuche). Ohne Tests und Sprachdateien.
const codeDateien = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  if (e.isDirectory()) return ['__tests__', 'i18n'].includes(e.name) ? [] : codeDateien(p);
  return /\.(js|jsx)$/.test(e.name) ? [p] : [];
});
const code = codeDateien(path.join(ROOT, 'src')).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
daten.verweise = Object.fromEntries(seiten.map((s) => [s.v,
  (code.match(new RegExp(`[Nn]avigate\\(\\s*'${s.v}'|view: '${s.v}'|ziel: '${s.v}'`, 'g')) || []).length]));
// Karten im Kantonsatlas (Titel aus der Seite)
const atlas = fs.readFileSync(path.join(pub, 'kantonsatlas/index.html'), 'utf8');
daten.atlasKarten = [...atlas.matchAll(/id="karte-([a-z0-9]+)-t"[^>]*>([^<]*)</g)].map((m) => ({ key: m[1], titel: m[2].replace(/^Karte:\s*/, '').trim() }));
daten.sandbox = { views: SANDBOX, formXOhne: Object.keys(RECHNER_KAPITEL).filter((v) => !SANDBOX.includes(v)) };

const vorlage = fs.readFileSync(path.join(ROOT, 'docs/karten/app-ueberblick.vorlage.html'), 'utf8');
fs.writeFileSync(path.join(ROOT, 'docs/karten/app-ueberblick.html'),
  '<!-- Erzeugt von scripts/app-ueberblick.mjs. Nicht von Hand bearbeiten: Vorlage ändern, Skript laufen lassen. -->\n'
  + vorlage.replace('/*DATEN*/null', JSON.stringify(daten)));
const n = (t) => seiten.filter((s) => s.typ === t).length;
console.log(`Website: ${web.length} deutsche Seiten (davon ${web.filter((s) => s.sitemap).length} in der Sitemap), je Sprache ${JSON.stringify(daten.webAnzahl.je)} · App→Erklärseite ${Object.keys(daten.appZuSeite.erklaer).length}, App→Atlas-Karte ${Object.keys(daten.appZuSeite.karte).length}`);
console.log(`Seiten ${seiten.length} (Abläufe ${n('ablauf')}, Werkzeuge ${n('werkzeug')}, weitere ${n('seite')}) · Weiterleitungen ${daten.umleitungen.length}`);
