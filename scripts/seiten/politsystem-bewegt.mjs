// ─── Wie die Schweiz entscheidet: zum Ausprobieren · /politsystem/bewegt/ ────
//
// Quelle: scripts/seiten/figuren/bewegt/politsystem/kugelbahn-werkstatt.html,
// unverändert kopiert aus «in Arbeit/schweizer-politsystem/index.html» (Werkstatt
// von Stebler Studios, Commit c981516 vom 02.11.2026, SHA-256 b3788095…).
// Die Werkstatt-Datei bleibt unverändert; alle Anpassungen geschehen hier, beim Zerlegen.
//
// Entscheide Stebler Studios 30.11.2026:
//  - «Erst Handy-Test» (05.11.) erfüllt: «Ja, lief gut».
//  - «Nur die Figuren, im Rahmen»: kein zweiter Text; der Text mit Quellen steht
//    einmal auf /politsystem/, jede Figur verweist dorthin.
//  - «neuer Name»: «Wie die Schweiz entscheidet: zum Ausprobieren»; «Kugelbahn» heisst
//    nur noch das Bild «Der Weg einer Vorlage».
//  - «die Seite einzeln»: je Figur eine eigene Seite unter /politsystem/bewegt/<frage>/,
//    wie die bewegten Krankenkassen-Figuren, dazu eine Übersicht. Die Seiten sind ein
//    Eingangstor: verstehen → in der App ausprobieren → Maloja holen.
// Prüfung 30.11.2026 (docs/entscheide/kugelbahn-pruefung-2026-11-30.md): die Befunde
// zu Text und Skript sind unten als Ersetzungen eingearbeitet, jede mit Gegenprobe.
//
// Wegen der Live-CSP (script-src 'self', font-src 'self'): Farbschema-Skript →
// farbe.js, Figuren (Anatomy-Kit, MIT) → kugelbahn.js; eingebettete Schriften entfallen.

import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HIER = dirname(fileURLToPath(import.meta.url));
export const KUGELBAHN_QUELLE = resolve(HIER, 'figuren', 'bewegt', 'politsystem', 'kugelbahn-werkstatt.html');
export const KUGELBAHN_BASIS = '/politsystem/bewegt/';

const KOPF_ANATOMY = '/*! Anatomy-Kit, MIT, Lizenz: /licenses/anatomy-LICENSE.txt — «Wie die Schweiz entscheidet: zum Ausprobieren», Stebler Studios */\n';

// Die sechs Figuren in der Reihenfolge von /politsystem/. `frage` = Seite unter
// /politsystem/bewegt/<frage>/ und Abschnitt /politsystem/#<frage>; `titel` = Fragentitel
// dort (ohne Nummer); `kurz` = Name in Brotkrume und Übersicht; `figur` = Element, das
// das Skript braucht.
export const KAPITEL = [
  { werk: 'ebenen', frage: 'ebenen', figur: 'sortier', titel: 'Wer ist wofür zuständig?', kurz: 'Bund, Kantone, Gemeinden', zeigt: 'Sieben Aufgaben, und wo sie landen: beim Bund, beim Kanton oder bei der Gemeinde.' },
  { werk: 'weg', frage: 'weg', figur: 'bahn', titel: 'Der Weg einer Vorlage', kurz: 'Die Kugelbahn', zeigt: 'Eine goldene Kugel rollt vom Bundesrat durch beide Räte, vielleicht bis zur Urne.' },
  { werk: 'uhrwerk', frage: 'bundesrat', figur: 'uhr', titel: 'Wer regiert?', kurz: 'Der Bundesrat', zeigt: 'Sieben gleiche Räder: der Bundesrat als Kollegium.' },
  { werk: 'mehr', frage: 'mehr', figur: 'mehr-bank', titel: 'Was ist das doppelte Mehr?', kurz: 'Das doppelte Mehr', zeigt: 'Ein Regler für die Stimmung im Land, und wann Volk und Stände Ja sagen.' },
  { werk: 'nationalrat', frage: 'nationalrat', figur: 'wahlbank', titel: 'Wie wird der Nationalrat gewählt?', kurz: 'Der Nationalrat', zeigt: 'Warum dieselbe Stimme in Zürich einen Sitz bringen kann und in Uri nicht.' },
  { werk: 'staenderat', frage: 'staenderat', figur: 'waage', titel: 'Warum ist der Ständerat gleich wichtig?', kurz: 'Der Ständerat', zeigt: 'Eine Waage: 200 Sitze auf der einen Seite, 46 auf der anderen.' },
];
export const seitePfad = (frage) => `${KUGELBAHN_BASIS}${frage}/`;

// Werkstatt-Farben → Malojas Farben. Gold (Kugel) bleibt; Fokus wie auf /politsystem/.
const FARBEN = {
  'kb-bg': 'bg', 'kb-flaeche': 'flaeche', 'kb-text': 'text', 'kb-leise': 'leise',
  'kb-sage': 'heidel', 'kb-sage-text': 'heidel-text', 'kb-linie': 'rand', 'kb-fokus': 'text',
};

// Regeln der Werkstatt, die Malojas Rahmen übernimmt oder die hier nie vorkommen.
const WEG_SELEKTOREN = [
  /^html$/, /^\*$/, /^body$/, /^\.seite$/, /^h1,h2,h3$/, /^h[123]$/, /^\.dach$/, /^\.lead$/, /^p$/,
  /^\.register/, /^\.zeile/, /^\.quellen/, /^\.kapitel$/, /^\.thema$/, /^\.spur/,
  /^\.iso-plate/, /^\.iso-figure/, /^\.iso-legend/, /^\.iso-swatch/, /data-tone="(red|green|blue)"/, /data-mark="(red|green|blue)"/,
];

// Text-Ersetzungen auf der Seite (Prüfung 30.11.2026). [alt, neu, Grund]
const TEXT = [
  ['Tippen Sie auf einen Turm, um zu lesen, was dort geschieht.', 'Tippen oder klicken Sie auf einen Turm, um zu lesen, was dort geschieht.', 'Copy: nicht nur Touch'],
  ['Die goldene Kugel ist die Vorlage.', 'Die goldene Kugel ist die Vorlage, also der Vorschlag, über den entschieden wird.', 'Copy: «Vorlage» erklären'],
  ['>Gesetz ohne Referendum<', '>Gesetz, kein Referendum zustande<', 'Copy: Fallname klar'],
  ['>Gesetz mit Referendum<', '>Gesetz, Referendum zustande<', 'Copy: Fallname klar'],
  ['Zürich zählt beim Volk gut 40-mal so viel wie Uri, bei den Ständen gleich viel.', 'Zürich hat gut 40-mal so viele Einwohnerinnen und Einwohner wie Uri; bei den Ständen zählen beide gleich viel.', 'Fach: Einwohner, nicht Stimmende'],
  ['Die Einwohner stehen für die Stimmberechtigten.', 'Die Bevölkerungszahl steht hier für die Stimmberechtigten.', 'Copy: gender-neutral'],
  ['damit die Lücke sichtbar wird', 'damit der Unterschied zwischen Volksmehr und Ständemehr sichtbar wird', 'Copy: klar'],
  ['Die vier Parteien sind gedacht, die Rechnung folgt dem Gesetz über die politischen Rechte.', 'Die vier Parteien sind erfunden. Die Rechnung folgt dem Bundesgesetz über die politischen Rechte (BPR).', 'Copy: ein Wort, voller Titel'],
  ['>Ein Jahr weiter<', '>Nächstes Jahr<', 'Copy'],
  ['(BV 128, 129)', '(Bundesverfassung Art. 128 und 129)', 'Copy: Abkürzung aus'],
  [' style="margin-top:16px"', '', 'Gestaltung: Abstand per Klasse'],
  ['<p style="margin:16px 0 0">', '<p>', 'Gestaltung: Abstand per Klasse'],
  ['<button data-aufgabe="6" aria-pressed="false">', '<button data-aufgabe="6" aria-pressed="true">', 'a11y: Anfangszustand «Steuern»'],
];

// Ersetzungen im Skript. [alt, neu, Grund]
const SKRIPT = [
  ['Seit der Wahl von 2003 hat die SVP einen Sitz mehr und die CVP, heute Die Mitte, einen weniger.',
    '2003 gewann die SVP einen zweiten Sitz auf Kosten der CVP, heute Die Mitte.', 'Fach: 2008–2015 hatte die SVP nicht durchgehend zwei Sitze'],
  ['"weiter":["#uhrwerk","Zum Uhrwerk"]', `"weiter":["${seitePfad('bundesrat')}","Zum Bundesrat"]`, 'Einzelseiten'],
  ['"weiter":["#nationalrat","Zur Wahl des Nationalrats"]', `"weiter":["${seitePfad('nationalrat')}","Zur Wahl des Nationalrats"]`, 'Einzelseiten'],
  ['"weiter":["#staenderat","Zur Waage der Räte"]', `"weiter":["${seitePfad('staenderat')}","Zum Ständerat"]`, 'Einzelseiten'],
  ['"weiter":["#mehr","Zum doppelten Mehr"]', `"weiter":["${seitePfad('mehr')}","Zum doppelten Mehr"]`, 'Einzelseiten'],
  ['    stand.textContent = SITZE[kanton][0] + " · " + n + (n === 1 ? " Sitz" : " Sitze") + " · " + w;',
    '    { const t = SITZE[kanton][0] + " · " + n + (n === 1 ? " Sitz" : " Sitze") + " · " + w; if (stand.textContent !== t) stand.textContent = t; }', 'a11y: keine Ansage bei jedem Reglerschritt'],
  ['". Die andern: A " + ziel[0] + ", B " + ziel[1] + ", C " + ziel[2] + "."',
    '". Sitze der anderen Parteien: A " + ziel[0] + ", B " + ziel[1] + ", C " + ziel[2] + "."', 'Copy: «andern» Mundart, Einheit unklar'],
  ['document.querySelector("#thema").addEventListener', 'document.querySelector("#thema")?.addEventListener', 'Knopf entfällt'],
];

function genau(liste, n, was) {
  if (liste.length !== n) throw new Error(`Zum Ausprobieren: ${n} × ${was} erwartet, ${liste.length} gefunden — Quelle geändert?`);
}
function ersetze(text, paare, wo) {
  for (const [alt, neu] of paare) {
    if (!text.includes(alt)) throw new Error(`Zum Ausprobieren (${wo}): «${alt.slice(0, 60)}» nicht gefunden — Quelle geändert?`);
    text = text.split(alt).join(neu);
  }
  return text;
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
    // Werkstatt-Paletten ohne Gewicht: Malojas .iso-Palette (Granit) geht vor.
    if (/^\.iso(\[data-theme="(light|dark)"\])?(,\.iso\[data-theme="light"\])?$/.test(kopf)) {
      return `${kopf.split(',').map((k) => `:where(${k})`).join(',')}{${rumpf}}`;
    }
    return `${kopf}{${rumpf}}`;
  }).filter(Boolean).join('\n')
    .replace(/--anatomy-(red|green|blue):[^;]+;/g, '')
    .replace(/var\(--(kb-[\w-]+)\)/g, (m, v) => (FARBEN[v] ? `var(--${FARBEN[v]})` : m));
}

// Ein Kapitel zerlegen: Erklärsatz, Kasten (Bedienung, Figur, Anzeigen), Hinweis.
function kapitelTeile(html, k) {
  const innen = html.replace(/^<section[^>]*>\s*<h2>[\s\S]*?<\/h2>/, '').replace(/<\/section>\s*$/, '')
    .replace(/\s*<div class="zeile">[\s\S]*?<\/div>/g, '');
  const erster = innen.match(/^\s*<p>([\s\S]*?)<\/p>/);
  if (!erster) throw new Error(`Zum Ausprobieren: ${k.werk} ohne Erklärsatz`);
  let rest = innen.slice(erster[0].length);
  const hinweise = [...rest.matchAll(/\s*<p class="hinweis">[\s\S]*?<\/p>/g)].map((m) => m[0].trim());
  for (const h of hinweise) rest = rest.replace(h, '');
  // Freie Absätze nach der Figur sind Fliesstext → stehen auf /politsystem/.
  rest = rest.replace(/\s*<p>(?!\s*<label)[\s\S]*?<\/p>/g, '');
  return { satz: erster[1].trim(), kasten: rest.trim(), hinweise };
}

// Jeder Figurenblock im Skript läuft nur, wenn seine Figur auf der Seite steht.
function skriptAufteilen(js) {
  const anfang = js.indexOf('`;\n{\n');
  if (anfang < 0) throw new Error('Zum Ausprobieren: Anfang der Figurenblöcke nicht gefunden');
  const s = js.slice(0, anfang + 2);
  // Die fünf Blöcke stehen auf oberster Ebene: der erste beginnt mit «{», jeder weitere mit
  // «}{» am Zeilenanfang. In dieser Reihenfolge (Gegenprobe: das Element steht im Block).
  const bloecke = ['uhr', 'mehr-bank', 'sortier', 'wahlbank', 'waage'];
  const teile = js.slice(anfang + 2).slice(2).split('\n}{\n');
  genau(teile.slice(0, 5), 5, 'Figurenblock');
  if (teile.length !== 5) throw new Error(`Zum Ausprobieren: 5 Figurenblöcke erwartet, ${teile.length} gefunden`);
  teile.forEach((t, i) => {
    if (!t.includes(`document.querySelector("#${bloecke[i]}")`)) throw new Error(`Zum Ausprobieren: Block ${i + 1} ist nicht #${bloecke[i]}`);
  });
  let r = teile.map((t, i) => `if (document.querySelector("#${bloecke[i]}")) {\n${t}`).join('\n}\n');
  // Die Kugelbahn steht oben auf Modulebene: bis zum Fensterblock einklammern.
  const bahnAnfang = r.indexOf('\nconst P = {"origin"');
  const fenster = r.indexOf('\n{\n  const FENSTER');
  if (bahnAnfang < 0 || fenster < 0 || fenster < bahnAnfang) throw new Error('Zum Ausprobieren: Kugelbahn-Block nicht gefunden');
  r = `${r.slice(0, bahnAnfang)}\nif (document.querySelector("#bahn")) {${r.slice(bahnAnfang, fenster)}\n}${r.slice(fenster)}`;
  return s + r;
}

export function kugelbahnTeile(quelle = readFileSync(KUGELBAHN_QUELLE, 'utf8')) {
  // 1 · Skripte
  const skripte = [...quelle.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
  genau(skripte, 2, 'Skript');
  const [farbe, bahn] = skripte;
  if (farbe[1].trim() !== '' || !farbe[2].includes('prefers-color-scheme')) throw new Error('Zum Ausprobieren: erstes Skript ist nicht das Farbschema');
  if (bahn[1].trim() !== 'type="module"') throw new Error('Zum Ausprobieren: zweites Skript ist kein Modul');

  // 2 · Stil (der erste <style>; die übrigen «<style>» stehen im Modul als Text)
  const stil = quelle.match(/<style>([\s\S]*?)<\/style>/);
  if (!stil) throw new Error('Zum Ausprobieren: kein <style>');
  genau([...stil[1].matchAll(/@font-face/g)], 3, 'eingebettete Schrift');

  // 3 · Kapitel mit Figur
  const quelleText = ersetze(quelle, TEXT, 'Seite');
  const kapitel = KAPITEL.map((k) => {
    const m = quelleText.match(new RegExp(`<section id="${k.werk}" class="[^"]*">[\\s\\S]*?</section>`));
    if (!m) throw new Error(`Zum Ausprobieren: Kapitel ${k.werk} nicht gefunden`);
    return { ...k, ...kapitelTeile(m[0], k) };
  });

  // 4 · Begriffsfenster (das Skript öffnet es für jedes data-fenster)
  const fenster = quelleText.match(/<div class="fenster" id="fenster"[\s\S]*?<p class="beleg" id="fenster-b"><\/p><\/div>/);
  if (!fenster) throw new Error('Zum Ausprobieren: Begriffsfenster nicht gefunden');

  const teile = {
    stil: stilFiltern(stil[1]),
    kapitel,
    fenster: fenster[0],
    'farbe.js': farbe[2].trim() + '\n',
    'kugelbahn.js': KOPF_ANATOMY + skriptAufteilen(ersetze(bahn[2], SKRIPT, 'Skript')),
  };

  // 5 · Gegenproben
  const html = kapitel.map((k) => k.satz + k.kasten + k.hinweise.join('')).join('') + teile.fenster;
  if (/<script/.test(html)) throw new Error('Zum Ausprobieren: Skript im Inhalt');
  if (/\son[a-z]+=["']/i.test(html)) throw new Error('Zum Ausprobieren: Ereignis-Attribut (onclick o. Ä.) gefunden');
  if (/data:|url\(data:/.test(teile.stil + html)) throw new Error('Zum Ausprobieren: data:-Adresse übrig');
  if (/(?:src|href)="(?:https?:)?\/\//.test(html)) throw new Error('Zum Ausprobieren: fremde Adresse gefunden');
  if (/style="/.test(html.replace(/<svg[\s\S]*?<\/svg>/g, ''))) throw new Error('Zum Ausprobieren: Inline-Stil im Text übrig');
  if (/var\(--kb-(bg|text|leise|flaeche|sage|sage-text|linie|fokus)\)/.test(teile.stil)) throw new Error('Zum Ausprobieren: Werkstatt-Farbe übrig');
  for (const k of kapitel) {
    if (!k.kasten.includes(`id="${k.figur}"`)) throw new Error(`Zum Ausprobieren: #${k.figur} fehlt im Kasten von ${k.werk}`);
  }
  for (const id of ['nochmals', 'stimmung', 'kanton', 'klein', 'gross', 'naechstes-jahr', 'fall-text', 'aufgabe-text', 'wahl-zahl']) {
    if (!kapitel.some((k) => k.kasten.includes(`id="${id}"`))) throw new Error(`Zum Ausprobieren: #${id} fehlt, das Skript braucht es`);
  }
  return teile;
}
