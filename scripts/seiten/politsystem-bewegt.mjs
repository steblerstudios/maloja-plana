// ─── Bewegte Kugelbahn für /politsystem/bewegt/ ──────────────────────────────
//
// Quelle: scripts/seiten/figuren/bewegt/politsystem/kugelbahn-werkstatt.html,
// unverändert kopiert aus «in Arbeit/schweizer-politsystem/index.html» (Werkstatt
// von Stebler Studios, Commit c981516 vom 02.11.2026, SHA-256 b3788095…).
//
// Was hier geschieht (Entscheid Stebler Studios 30.11.2026, «Nur die Figuren, im Rahmen»):
// Aus der Werkstatt-Seite werden nur die sechs bewegten Figuren mit ihren
// Bedienelementen übernommen. Der Text steht einmal, belegt, auf /politsystem/;
// die Werkstatt-Fassung vom 02.11. wird NICHT ein zweites Mal ausgeliefert.
// Je Figur bleiben: Überschrift, der eine Satz, der sagt, was die Figur zeigt und
// wie man sie bedient, die Bedienelemente, die Anzeigen, die das Skript füllt, und
// der Hinweis, was an der Figur Beispiel ist. Weg fallen: Fliesstext, Zeilen,
// das Kapitel ohne Figur, die Quellenliste (die stehen auf /politsystem/).
// Den Rahmen (Kopf, Brotkrume, Fusszeile, Farben) setzt scripts/build-seiten.mjs.
//
// Wegen der Live-CSP (script-src 'self', font-src 'self'): Farbschema-Skript →
// farbe.js, Kugelbahn (Anatomy-Kit, MIT) → kugelbahn.js; die eingebetteten Schriften
// entfallen, die Seite nutzt Malojas eigene.
//
// Handy-Test bestanden: Stebler Studios, 30.11.2026 («Ja, lief gut»).

import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HIER = dirname(fileURLToPath(import.meta.url));
export const KUGELBAHN_QUELLE = resolve(HIER, 'figuren', 'bewegt', 'politsystem', 'kugelbahn-werkstatt.html');
export const KUGELBAHN_BASIS = '/politsystem/bewegt/';

const KOPF_ANATOMY = '/*! Anatomy-Kit, MIT, Lizenz: /licenses/anatomy-LICENSE.txt — Kugelbahn «Wie die Schweiz entscheidet», Stebler Studios */\n';

// Werkstatt-Kapitel → Frage auf /politsystem/ (id dort, Titel für den Link).
export const KAPITEL = [
  ['ebenen', 'ebenen', 'Wer ist wofür zuständig?'],
  ['weg', 'weg', 'Welchen Weg nimmt ein Gesetz?'],
  ['uhrwerk', 'bundesrat', 'Wer regiert?'],
  ['mehr', 'mehr', 'Was ist das doppelte Mehr?'],
  ['nationalrat', 'nationalrat', 'Wie wird der Nationalrat gewählt?'],
  ['staenderat', 'staenderat', 'Warum ist der Ständerat gleich wichtig?'],
];

// Werkstatt-Farben → Malojas Farben (Rahmen der Hintergrundseiten). Gold und Fokus bleiben.
const FARBEN = {
  'kb-bg': 'bg', 'kb-flaeche': 'flaeche', 'kb-text': 'text', 'kb-leise': 'leise',
  'kb-sage': 'heidel', 'kb-sage-text': 'heidel-text', 'kb-linie': 'rand',
};

// Regeln der Werkstatt, die Malojas Rahmen übernimmt (Seite, Schrift, Kopf, Fliesstext).
const WEG_SELEKTOREN = [
  /^html$/, /^\*$/, /^body$/, /^\.seite$/, /^h1,h2,h3$/, /^h[123]$/, /^\.dach$/, /^\.lead$/, /^p$/,
  /^\.register/, /^\.zeile/, /^\.quellen/, /^\.kapitel$/,
];

function genau(liste, n, was) {
  if (liste.length !== n) throw new Error(`Kugelbahn: ${n} × ${was} erwartet, ${liste.length} gefunden — Quelle geändert?`);
}

// Oberste CSS-Regeln einzeln, @media mit ihrem Inhalt.
function regeln(css) {
  const aus = [];
  let i = 0;
  while (i < css.length) {
    const auf = css.indexOf('{', i);
    if (auf < 0) break;
    let tiefe = 1, j = auf + 1;
    while (tiefe && j < css.length) { if (css[j] === '{') tiefe++; else if (css[j] === '}') tiefe--; j++; }
    aus.push({ kopf: css.slice(i, auf).trim(), rumpf: css.slice(auf + 1, j - 1) });
    i = j;
  }
  return aus;
}

const weg = (kopf) => WEG_SELEKTOREN.some((r) => r.test(kopf));

function stilFiltern(css) {
  return regeln(css).map(({ kopf, rumpf }) => {
    if (kopf.startsWith('@font-face')) return '';
    if (kopf.startsWith('@media')) {
      const innen = regeln(rumpf).filter((r) => !weg(r.kopf)).map((r) => `${r.kopf}{${r.rumpf}}`).join('');
      return innen ? `${kopf}{${innen}}` : '';
    }
    if (weg(kopf)) return '';
    // Werkstatt-Palette ohne Gewicht: Malojas .iso-Palette (Granit) geht vor, die
    // Werkstatt füllt nur, was Maloja nicht setzt.
    if (/^\.iso(\[data-theme="(light|dark)"\])?(,\.iso\[data-theme="light"\])?$/.test(kopf) && rumpf.includes('--anatomy-')) {
      return `${kopf.split(',').map((k) => `:where(${k})`).join(',')}{${rumpf}}`;
    }
    return `${kopf}{${rumpf}}`;
  }).join('\n')
    .replace(/var\(--(kb-[\w-]+)\)/g, (m, v) => (FARBEN[v] ? `var(--${FARBEN[v]})` : m))
    .replace(/\.kapitel\{/g, '.kapitel{');
}

// Aus einem Kapitel nur Figur, Bedienung und Anzeigen.
function kapitelFiltern(html, id) {
  let h = html.replace(/\s*<div class="zeile">[\s\S]*?<\/div>/g, '');
  let erster = true;
  h = h.replace(/\s*<p\b([^>]*)>[\s\S]*?<\/p>/g, (m, attr) => {
    if (/\bid=|class="(stand|hinweis|sr)"/.test(attr)) return m;
    if (erster) { erster = false; return m; }
    // Absatz, der nur ein Bedien-Label hält, bleibt.
    if (/^\s*<p[^>]*>\s*<label\b[\s\S]*<\/label>\s*<\/p>$/.test(m.trim())) return m;
    return '';
  });
  const [, nach, titel] = KAPITEL.find(([k]) => k === id);
  return h.replace(/<\/section>\s*$/, `  <p class="mehr-lesen"><a href="/politsystem/#${nach}">Ausführlich mit Quellen: ${titel}</a></p>\n</section>`);
}

export function kugelbahnTeile(quelle = readFileSync(KUGELBAHN_QUELLE, 'utf8')) {
  // 1 · Skripte
  const skripte = [...quelle.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
  genau(skripte, 2, 'Skript');
  const [farbe, bahn] = skripte;
  if (farbe[1].trim() !== '' || !farbe[2].includes('prefers-color-scheme')) throw new Error('Kugelbahn: erstes Skript ist nicht das Farbschema');
  if (bahn[1].trim() !== 'type="module"') throw new Error('Kugelbahn: zweites Skript ist kein Modul');

  // 2 · Stil (der erste <style>; die übrigen «<style>» stehen im Modul als Text)
  const stil = quelle.match(/<style>([\s\S]*?)<\/style>/);
  if (!stil) throw new Error('Kugelbahn: kein <style>');
  genau([...stil[1].matchAll(/@font-face/g)], 3, 'eingebettete Schrift');

  // 3 · Kapitel mit Figur
  const kapitel = KAPITEL.map(([id]) => {
    const m = quelle.match(new RegExp(`<section id="${id}" class="[^"]*">[\\s\\S]*?</section>`));
    if (!m) throw new Error(`Kugelbahn: Kapitel ${id} nicht gefunden`);
    return kapitelFiltern(m[0], id);
  });

  // 4 · Begriffsfenster (das Skript öffnet es für jedes data-fenster)
  const fenster = quelle.match(/<div class="fenster" id="fenster"[\s\S]*?<p class="beleg" id="fenster-b"><\/p><\/div>/);
  if (!fenster) throw new Error('Kugelbahn: Begriffsfenster nicht gefunden');

  const teile = {
    stil: stilFiltern(stil[1]),
    // Das Skript sucht #thema beim Start; Maloja folgt dem System-Farbschema, darum verborgen.
    inhalt: `<button class="thema" id="thema" hidden>Hell / Dunkel</button>\n${kapitel.join('\n\n')}`,
    fenster: fenster[0],
    'farbe.js': farbe[2].trim() + '\n',
    'kugelbahn.js': KOPF_ANATOMY + bahn[2],
  };

  // 5 · Gegenprobe: nichts, was die CSP live blockieren würde
  const html = teile.inhalt + teile.fenster;
  if (/<script/.test(html)) throw new Error('Kugelbahn: Skript im Inhalt');
  if (/\son[a-z]+=["']/i.test(html)) throw new Error('Kugelbahn: Ereignis-Attribut (onclick o. Ä.) gefunden');
  if (/data:|url\(data:/.test(teile.stil + html)) throw new Error('Kugelbahn: data:-Adresse übrig');
  if (/(?:src|href)="(?:https?:)?\/\//.test(html)) throw new Error('Kugelbahn: fremde Adresse gefunden');
  if (/var\(--kb-(bg|text|leise|flaeche|sage|sage-text|linie)\)/.test(teile.stil)) throw new Error('Kugelbahn: Werkstatt-Farbe übrig');
  for (const id of ['sortier', 'bahn', 'uhr', 'mehr-bank', 'wahlbank', 'waage', 'thema', 'fenster', 'nochmals', 'stimmung', 'kanton', 'klein', 'gross', 'naechstes-jahr', 'fall-text', 'aufgabe-text', 'wahl-zahl']) {
    if (!html.includes(`id="${id}"`)) throw new Error(`Kugelbahn: #${id} fehlt, das Skript braucht es`);
  }
  return teile;
}
