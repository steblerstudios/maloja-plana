#!/usr/bin/env node
// ─── Erzeugt die öffentlichen Erklärseiten als statisches HTML ───────────────
//
//   node scripts/build-seiten.mjs            # schreibt nach public/<pfad>/index.html
//   node scripts/build-seiten.mjs --pruefen  # schreibt nichts, meldet Abweichungen
//
// Warum statisch und nicht als React-Route:
//   • Die App rendert clientseitig und liegt hinter BetaGate — eine Route dahinter
//     wäre für Suchmaschinen genauso unsichtbar wie alles andere.
//   • Die App nutzt Hash-Routing (#/…), es gibt kein Pfad-Routing. Echte Pfade
//     kollidieren also mit nichts.
//   • Auf dem Server (Infomaniak/Apache) liegt keine Rewrite-Regel, und die
//     .htaccess wird bewusst nicht mitdeployt. Ein Verzeichnis mit index.html
//     funktioniert ohne jede Server-Änderung.
//   • Kein JavaScript, keine Abhängigkeit, kein Bundle-Zuwachs.
//
// Das Ergebnis wird COMMITTET (wie src/data/plzGemeinde.js aus
// build-plz-data.mjs): im Diff ist dann zu sehen, was tatsächlich live geht.
// --pruefen hält Quelle und Ergebnis zusammen; der Test ruft es auf.
//
// Inhalt und Wahrheits-Regeln: scripts/seiten-inhalt.mjs
// Befund: docs/audits/seo-audit-2026-09-20.md

import { writeFileSync, readFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BASIS, SEITEN, SONDERSEITEN, GEPRUEFT, inhaltFuer, quelleFuer, pruefdatum } from './seiten-inhalt.mjs';
import { SPRACHEN, RAHMEN, SPRACHNAME } from './seiten-sprachen.mjs';
import { HINTERGRUND } from './seiten/hintergrund.mjs';
import { POLITSYSTEM } from './seiten/politsystem.mjs';
import { kugelbahnTeile, KUGELBAHN_BASIS, seitePfad } from './seiten/politsystem-bewegt.mjs';
import { zahlen, einsetzen, BLOECKE as BLOECKE_FIGUREN, BEWEGT, bewegtSkripte, bewegtGemeinsam, praemieBuehneSvg } from './seiten-figuren.mjs';
import { vergleichZahlen, BLOECKE_VERGLEICH } from './seiten-vergleich.mjs';
import { vorstellungBauen } from './seiten/vorstellung.mjs';
import { karteBild } from './seiten/kantonsatlas.mjs';
import { MARKE } from './seiten/marke.mjs';
import { appBeispiel, appBeispielSprache, appWeg } from './seiten-ziele.mjs';
import { KANTONSSEITEN, WEGE, KANTON_HINWEIS } from './seiten/praemienverbilligung-kantone.mjs';

// Tabellen und Bilder aller Hintergrundseiten, an <!--FIG:…--> / <!--TAB:…-->.
const BLOECKE = { ...BLOECKE_FIGUREN, ...BLOECKE_VERGLEICH };

// Alle erzeugten Seiten. SEITEN sind die Erklärseiten (mit FAQ, Werbekarte,
// Quellen, Querverweisen), SONDERSEITEN die Rechtliches-Seite — sie hat nichts
// davon und soll auch nichts davon haben.
const ALLE = [...SEITEN, ...SONDERSEITEN];

// ─── Sprachen (seit 21.09.2026) ─────────────────────────────────────────────
// Deutsch liegt weiter unter /<pfad>/, die übrigen unter /<sprache>/<pfad>/.
// Welche Sprache öffentlich zählt, steht in seiten-sprachen.mjs und NUR dort.
const url = (pfad, sprache) => `${BASIS}/${sprache.praefix}${pfad}/`;

// Wohin «Beispiel ansehen» auf einer Seite führt: direkt zum passenden Werkzeug der App statt auf «/».
// Das Beta-Tor lässt die Adresse durch — nach «Ohne Code ausprobieren» steht man dort, mit Code ebenso.
// Seitenlandkarte E1, 05.11.2026 (Wächter: src/__tests__/erklaerseiteZumWerkzeug.test.js).
// Ohne Eintrag bleibt der Knopf auf «/». Ziele sind App-Ansichten aus VALID_VIEWS, keine Umleitungen.
const WERKZEUG_IN_DER_APP = {
  'was-steht-mir-zu': 'situationen',
  praemienverbilligung: 'premium',
  sozialhilfe: 'sozialhilfe',
  steuern: 'tax',
  krankenkasse: 'praemien',
  // E3 (14.11.2026): der Ablauf «Ergänzungsleistungen beantragen».
  ergaenzungsleistungen: 'ergaenzungsleistungen',
  // E3 (16.11.2026): der Taggeld-Rechner.
  arbeitslosigkeit: 'alv',
  // E3 (16.11.2026): der Ablauf «Pensionierung».
  'ahv-pensionierung': 'pensionierung',
  // Kinder und Geld (07.12.2026): der EO-Rechner, das einzige Werkzeug der fünf Familien-Seiten der App.
  familie: 'eo',
  // 06.12.2026: «Rechnung offen» — die Ansicht fragt zuerst, ob eine Mahnung oder ein Zahlungsbefehl kam.
  schulden: 'mahnung',
  // Vorsorge (07.12.2026): der Vorsorge-Rechner (AHV, Pensionskasse, Säule 3a, Kapitalsteuer).
  'drei-saeulen': 'vorsorge',
  // Gesundheit (06.12.2026): der Ablauf «Unfall oder Krankheit». Knöpfe je Teil (kvg, iv) folgen mit
  // der eigenen Aufgabe «Erklärseiten: Knöpfe je Teil in die App».
  'krank-oder-verunfallt': 'unfallkrankheit',
  // 10.12.2026: das Werkzeug «Stipendien» (Kurz-Check, Stipendienseite des eigenen Kantons).
  stipendien: 'stipendien',
  // Aufenthalt (10.12.2026): der Ablauf «Aufenthaltsbewilligung verlängern», von dem die übrigen vier abzweigen.
  aufenthalt: 'bewilligung',
  // Mieten (07.12.2026): der Rechner «Mietbeiträge»; die beiden Abläufe stehen als Knöpfe in den Teilen.
  mieten: 'mietzins',
  'kantone-im-vergleich': 'praemien',
  // E-A (Wege durch Maloja, 07.11.2026): dieselben Daten wie Kantone im Vergleich, erste Karte ist die Prämie.
  // Politsystem bleibt bei der Startseite: kein Werkzeug rechnet Politik.
  kantonsatlas: 'praemien',
  // 08.12.2026: der Ablauf «Umzug».
  umziehen: 'umzug',
  // 07.12.2026: der Ablauf «Vorsorgeauftrag und Patientenverfügung».
  vorsorgeauftrag: 'vorsorgeauftrag',
  // 07.12.2026: der Ablauf «Todesfall im Umfeld».
  todesfall: 'todesfall',
};
// Seit dem Umzug nach /app/ (Plan PR 3) direkt ins Beispiel: /app/?beispiel öffnet es ohne Klick (BetaGate).
// Die Adresse kommt aus einer Quelle (scripts/seiten-ziele.mjs).
const beispielZiel = (pfad) => (WERKZEUG_IN_DER_APP[pfad] ? appBeispiel(WERKZEUG_IN_DER_APP[pfad]) : '/app/?beispiel');
const pfadIntern = (pfad, sprache) => `/${sprache.praefix}${pfad}/`;

// Der hreflang-Ring. Er nennt ausschliesslich freigegebene Sprachen: auf eine
// Seite zu verweisen, die noch niemand gelesen hat, wäre eine Empfehlung, die
// wir nicht geben wollen. Steht nur eine Sprache frei, ist ein Ring aus einem
// Glied sinnlos — dann bleibt er weg.
function hreflangRing(pfad) {
  const frei = SPRACHEN.filter((s) => s.freigegeben);
  if (frei.length < 2) return '';
  const zeilen = frei.map((s) =>
    `  <link rel="alternate" hreflang="${s.htmlLang}" href="${url(pfad, s)}">`);
  const standard = frei.find((s) => s.code === 'de') || frei[0];
  zeilen.push(`  <link rel="alternate" hreflang="x-default" href="${url(pfad, standard)}">`);
  return '\n' + zeilen.join('\n');
}

// Sichtbarer Sprachumschalter. Zeigt auch nicht freigegebene Sprachen — wer
// die Seite auf Italienisch sucht, soll sie finden können, auch solange sie
// `noindex` trägt. Die aktive Sprache steht ohne Link da.
function sprachWaehler(pfad, aktiv) {
  const glieder = SPRACHEN.map((s) => (s.code === aktiv.code
    ? `<span aria-current="true">${SPRACHNAME[s.code]}</span>`
    : sprachLink(pfadIntern(pfad, s), s)));
  return glieder.join(' · ');
}

// Ein Link im Sprachumschalter. `lang` gehört dazu (Gruppe E, U5): `hreflang` sagt nur, in welcher
// Sprache das Ziel ist; vorgelesen wird der Name «Français» erst mit `lang="fr"` französisch.
function sprachLink(href, s) {
  return `<a href="${href}" hreflang="${s.htmlLang}" lang="${s.htmlLang}">${SPRACHNAME[s.code]}</a>`;
}

const WURZEL = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const NUR_PRUEFEN = process.argv.includes('--pruefen');

// HTML-Maskierung für Attribute und Textknoten. Nicht für die Absätze im
// Inhalt — die dürfen bewusst <strong> und <em> tragen und sind redaktionell
// gepflegt, nicht aus Nutzereingaben.
const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

// Für JSON-LD: Tags raus, damit im strukturierten Datum reiner Text steht und
// er zum sichtbaren Text passt (Google verlangt Übereinstimmung).
const nurText = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const stil = `
    *{ margin:0; padding:0; box-sizing:border-box }
    @font-face{ font-family:'Lexend'; src:url('/fonts/lexend-latin-400-normal.woff2') format('woff2');
      font-weight:400; font-display:swap }
    @font-face{ font-family:'Lexend'; src:url('/fonts/lexend-latin-600-normal.woff2') format('woff2');
      font-weight:600; font-display:swap }
    /* Gruppe E, Gestaltung B (12.11.2026): Titel in Hanken Grotesk wie die Startseite (Brand Book §3),
       die Datei liegt schon unter /fonts/. Alles andere bleibt Lexend. */
    @font-face{ font-family:'Hanken Grotesk'; src:url('/fonts/hanken-grotesk-latin-600-normal.woff2') format('woff2');
      font-weight:600; font-display:swap }
    /* Gestaltung C: ein Gold, ein Leise-Ton — dieselben Werte wie website/index.html.
       --sand ist die Fläche (Knopf), --sand-tief die Schrift (Links), hell 7A5F30, dunkel C4A06A. */
    :root{ --bg:#F2F2F0; --flaeche:#FBFBFA; --text:#24262A; --leise:#575B61;
           --rand:#E0DDD8; --sand:#C4A06A; --sand-tief:#7A5F30; --auf-sand:#2A2620 }
    @media (prefers-color-scheme: dark){
      :root{ --bg:#22211F; --flaeche:#2A2927; --text:#E8E6E1; --leise:#A8A5A0;
             --rand:#3A3936; --sand:#C4A06A; --sand-tief:#C4A06A; --auf-sand:#2A2620 }
      html{ color-scheme:dark }
    }
    body{ background:var(--bg); color:var(--text); line-height:1.65;
      font-family:'Lexend',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
      -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility; font-kerning:normal }
    .rahmen{ max-width:680px; margin:0 auto; padding:0 24px }
    a{ color:var(--sand-tief); text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:2px }
    /* Hover ohne Farbwechsel: Salbei #7E9F8C hatte auf #F2F2F0 nur 2.6:1 (WCAG 1.4.3 verlangt 4.5:1).
       Die Rückmeldung kommt über die dickere Unterstreichung. */
    a:hover{ text-decoration-thickness:2px }
    header{ padding:24px 0 0 }
    /* Gruppe D (11.11.2026): Trefferfläche ≥ 44 px. Gruppe E, C: Bildmarke 28 px wie auf der Startseite. */
    .marke{ display:inline-flex; align-items:center; gap:10px; min-height:44px; font-weight:600; text-decoration:none;
      font-size:16px; color:var(--text) }
    .marke svg{ height:28px; width:auto; flex:none }
    nav.krume{ font-size:13px; color:var(--leise); margin-top:16px }
    main{ padding:8px 0 16px }
    /* Gestaltung B: Grössen nur von der Skala 13 · 15 · 16 · 19 · 23 · 28 · 36 (Brand Book §7a). */
    h1, h2, h3{ font-family:'Hanken Grotesk','Lexend',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; font-weight:600 }
    h1{ font-size:36px; line-height:1.2; margin:16px 0 12px; letter-spacing:-0.015em }
    .vorspann{ font-size:19px; color:var(--text); margin-bottom:8px }
    h2{ font-size:23px; line-height:1.3; margin:48px 0 12px; letter-spacing:-0.005em }
    h3{ font-size:19px; line-height:1.35; margin:24px 0 8px }
    p{ margin-bottom:16px }
    ul{ margin:0 0 16px 24px } li{ margin-bottom:8px }
    /* Gestaltung D: Karte 12 px Ecke, innen 32 (am Handy 24), Abstand 32. */
    .karte{ background:var(--flaeche); border:1px solid var(--rand); border-radius:12px;
      padding:32px; margin:32px 0 }
    .karte p:last-child{ margin-bottom:0 }
    .weiter{ list-style:none; margin:16px 0 0; padding:0 }
    .weiter li{ margin-bottom:12px }
    .weiter a{ font-weight:600; text-decoration:none }
    .weiter a:hover{ text-decoration:underline }
    .weiter span{ display:block; font-size:15px; color:var(--leise); font-weight:400 }
    /* Knopf 10 px Ecke, 44 px hoch (Brand Book §7a, «6 px» überholt am 06.11.). */
    .knopf{ display:inline-flex; align-items:center; min-height:44px; background:var(--sand); color:var(--auf-sand);
      text-decoration:none; padding:12px 24px; border-radius:10px; font-weight:600; font-size:15px; margin-top:4px }
    .knopf:hover{ filter:brightness(1.05) }
    .hinweis{ font-size:13px; color:var(--leise); margin:0 0 4px }
    .leise{ font-size:13px; color:var(--leise) }
    .vorbehalt{ font-size:15px; color:var(--leise); border-left:2px solid var(--rand);
      padding-left:16px; margin:32px 0 }
    footer{ border-top:1px solid var(--rand); margin-top:48px; padding:24px 0 64px;
      font-size:13px; color:var(--leise) }
    footer a{ color:var(--leise) }
    /* Tippziele 44 px ohne neue Zeilenhöhe (Gruppe E, U8): Polster an Inline-Links verändert die Zeile nicht,
       vergrössert aber die Fläche. 13 px Schrift × 1.65 ≈ 21 px + 2 × 12 px = 45 px. Wie footer a der Startseite. */
    footer a, nav.krume a{ padding:12px 2px }
    .marke{ padding:12px 0; margin:-12px 0 }
    footer p{ margin-bottom:8px }
    /* Sprachumschalter — leise, am Ende, nie als Hauptnavigation. */
    footer .sprachen{ margin-top:16px }
    footer .sprachen a{ text-decoration:underline }
    footer .sprachen span[aria-current]{ color:var(--text); font-weight:600 }
    /* Kopf und Fuss nach dem Studio-Standard (stebler-studios/marke/fuss-standard.md, 29.11.2026). */
    /* Zum Inhalt springen (wie Vorstellungsseite und App, .mp-skip-link): erst beim Fokus sichtbar. */
    .sprung{ position:absolute; z-index:20; left:16px; top:-80px; padding:10px 16px; border-radius:10px;
      background:var(--flaeche); color:var(--text); font-weight:600; border:2px solid var(--sand-tief) }
    .sprung:focus{ top:12px }
    main:focus{ outline:none }
    /* Sprache im Kopf: rechts neben der Marke, am Handy darunter. Leise, gleiche Tippfläche wie die Brotkrume. */
    .kopfzeile{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0 16px }
    nav.sprachwahl{ font-size:13px; color:var(--leise) }
    nav.sprachwahl a{ color:var(--leise); padding:12px 2px }
    nav.sprachwahl span[aria-current]{ color:var(--text); font-weight:600 }
    /* Fuss: Hilfe am deutlichsten, Pflichtangaben als Liste, Absender zuletzt. */
    footer .fuss-hilfe{ font-size:15px; color:var(--text) }
    footer .fuss-hilfe a{ color:var(--text) }
    footer ul.fuss-recht{ list-style:none; margin:8px 0 0; padding:0 }
    footer ul.fuss-recht li{ margin-bottom:0 }
    footer .absender{ margin-top:16px }
    /* Nur sichtbar, solange eine Sprache nicht gegengelesen ist. Ruhig, aber
       nicht übersehbar: wer hier liest, soll wissen, woran er ist. Hinweisstreifen: 6 px (kleinste Rolle). */
    .entwurf{ border:1px solid var(--sand); border-radius:6px; padding:12px 16px;
      margin-bottom:24px; font-size:15px; color:var(--leise); background:var(--flaeche) }
    /* Nach der Freigabe: nur noch die Angabe, welche Fassung gilt. Leise. */
    .verbindlich{ margin-bottom:24px; font-size:13px; color:var(--leise) }
    /* Kantonsliste auf der Hauptseite: zweispaltig, solange Platz ist (24 Einträge). */
    ul.kantone{ columns:2; column-gap:32px }
    ul.kantone li{ break-inside:avoid }
    /* Eigenständige Linkliste: 44 px Zielhöhe (a11y-Prüfung 29.11.2026, Hauptseite und Kantonsatlas). */
    ul.kantone a{ display:inline-flex; align-items:center; min-height:44px }
    @media (max-width:600px){ h1{ font-size:28px } .vorspann{ font-size:16px } h2{ font-size:19px; margin-top:32px }
      .karte{ padding:24px } ul.kantone{ columns:1 } }`;

// Der Hinweis über dem Titel hängt an der FREIGABE, nicht daran, ob ein Text
// in RAHMEN steht (Befund Rechtsprüfung 05.11.2026):
//   · nicht freigegeben → Entwurfs-Hinweis («noch nicht gelesen, Deutsch gilt»)
//   · freigegeben, Übersetzung → nur noch «bei Abweichungen gilt Deutsch».
// Ohne die zweite Zeile verschwände mit dem Entwurfs-Hinweis auch die einzige
// Stelle, die sagt, welche Fassung verbindlich ist.
function hinweisOben(sprache) {
  const R = RAHMEN[sprache.code];
  if (!sprache.freigegeben && R.entwurfBanner) {
    return `      <p class="entwurf" role="note">${esc(R.entwurfBanner)}</p>\n`;
  }
  if (sprache.freigegeben && R.verbindlich) {
    return `      <p class="verbindlich" role="note">${esc(R.verbindlich)}</p>\n`;
  }
  return '';
}

// Drei Schichten auf einer Erklärseite (Brand Book §8, 09.11.2026). Bisher
// nur auf Deutsch: Die Übersetzungen warten auf die menschliche Lektüre und
// bleiben im alten Aufbau. `kurzAbsatz` ist ein Index in `absaetze` — der
// Absatz wandert nach vorne statt neu geschrieben zu werden, darum bleibt die
// Zahl der Absätze in allen Sprachen gleich. `bild` entfällt, wo kein Bild
// etwas zeigt. `wege` nennt Pfade; der Text ist die Brotkrume der Zielseite.
function schichtAbschnitt(a, sprache) {
  const inhalt = inhaltFuer(sprache.code);
  const R = RAHMEN[sprache.code];
  const rest = a.absaetze.filter((_, i) => i !== a.kurzAbsatz).map((p) => `          <p>${p}</p>`).join('\n');
  // Ein Weg ist ein Pfad oder { pfad, anker, text }, wenn er zu einer bestimmten Karte führt.
  const weiterLesen = (a.wege || []).map((w) => {
    const p = w.pfad || w;
    const z = inhalt.seiten.find((s) => s.pfad === p) || HINTERGRUND.find((h) => h.pfad === p);
    if (!z) throw new Error(`Weg zu unbekannter Seite ${p}`);
    return `<a class="weg" href="${pfadIntern(z.pfad, sprache)}${w.anker ? `#${w.anker}` : ''}"><span aria-hidden="true">→</span> ${esc(w.text || z.brotkrume)}</a>`;
  }).join('');
  // Ein Knopf in die App für genau diesen Teil (seiten-ziele.mjs, appWeg). Steht zuerst: es ist das Werkzeug
  // zum Teil, die übrigen Wege führen weiter lesen.
  const app = a.app ? appWeg(a.app, esc, `${sprache.code}/${a.id || a.titel}`, sprache.code) : '';
  const wege = app + weiterLesen;
  // Verweise (Karten zu den Themen) sind selbst das Bild, wenn kein eigenes da ist.
  const karten = !a.bild && a.verweise ? `<ul class="weiter">\n${a.verweise.map((p) => {
    const z = inhalt.seiten.find((s) => s.pfad === p);
    return `          <li><a href="${pfadIntern(z.pfad, sprache)}">${esc(z.brotkrume)}</a><span>${esc(z.beschreibung)}</span></li>`;
  }).join('\n')}\n        </ul>` : '';
  const bild = a.bild || karten;
  // Leitet der Satz die Karten ein («… lohnt sich der Blick:»), steht er davor.
  const kurz = `\n        <p class="schicht-kurz">${a.absaetze[a.kurzAbsatz]}</p>`;
  const bildHtml = bild ? `\n        <div class="schicht-bild">${bild}</div>` : '';
  return `        <h2${a.id ? ` id="${a.id}"` : ''}>${esc(a.titel)}</h2>${karten ? kurz + bildHtml : bildHtml + kurz}${rest ? `
        <details class="schicht-mehr">
          <summary>${esc(R.ausfuehrlich)}</summary>
${rest}
        </details>` : ''}${wege ? `
        <nav class="wege" aria-label="${esc(R.weiterVon)} ${esc(a.titel)}">${wege}</nav>` : ''}`;
}

function seiteBauen(seite, sprache) {
  const R = RAHMEN[sprache.code];
  const inhalt = inhaltFuer(sprache.code);
  const seitenUrl = url(seite.pfad, sprache);
  const istErklaerseite = inhalt.seiten.includes(seite);
  // Seiten zu reinem Bundesrecht (EL, ALV, AHV) tragen einen eigenen Hinweis: dort gelten Fristen und
  // Altersgrenzen überall gleich (Rechtsprüfung 16.11.2026). Das Merkmal steht nur im deutschen Original.
  const bund = !!(SEITEN.find((s) => s.pfad === seite.pfad) || {}).bundesrecht;
  // Seiten mit benannten Beträgen (`betraege`, Entscheid 07.12.2026, nur im deutschen Original): eigener
  // Hinweis und eine sichtbare Stand-Zeile. Die Übersetzungen nennen die Beträge nicht, wohl aber die Fristen
  // aus dem Bundesrecht; sie tragen darum den Hinweis der Bundesrechts-Seiten, nicht «keine Fristen».
  const mitBetraegen = !!(SEITEN.find((s) => s.pfad === seite.pfad) || {}).betraege;
  const betraege = sprache.code === 'de' && mitBetraegen ? seite.betraege : null;
  // Feste Sätze aus dem Gesetz (`saetze`, 06.12.2026): steht nur im deutschen Original, die Übersetzungen
  // haben das Feld nicht und behalten den Bundesrecht-Hinweis.
  const saetze = seite.saetze;
  // Feste Zahlen aus einem Konkordat (`zahlen`, /stipendien/, 10.12.2026): nur im deutschen Original,
  // die Übersetzungen haben das Feld nicht und behalten den allgemeinen Hinweis.
  const zahlen = seite.zahlen;
  // Eine Seite kann eigene Hinweise tragen (Mieten, Rechtsprüfung 06.12.2026: Privatrecht, keine «Verfügung»,
  // strenge Fristen). Dann gelten ihre, in jeder Sprache aus dem Eintrag dieser Sprache.
  const kurzhinweis = seite.kurzhinweis ? seite.kurzhinweis : betraege ? R.kurzhinweisBetraege : saetze ? R.kurzhinweisSaetze : zahlen ? R.kurzhinweisZahlen : (bund || mitBetraegen) ? R.kurzhinweisBund : R.kurzhinweis;
  const vorbehalt = seite.vorbehalt ? seite.vorbehalt : betraege ? R.vorbehaltBetraege : saetze ? R.vorbehaltSaetze : zahlen ? R.vorbehaltZahlen : (bund || mitBetraegen) ? R.vorbehaltBund : R.vorbehalt;
  // Seiten-Datum vor dem gemeinsamen; ohne Freigabe der Sprache gar keins.
  const geprueft = pruefdatum(seite, sprache);
  const andere = inhalt.seiten.filter((s) => s.pfad !== seite.pfad);

  // Der Knopf je Teil steht in der Wegleiste, und die gibt es nur im Aufbau mit Schichten. Ohne sie fiele er still weg.
  if (!seite.schichten && seite.abschnitte.some((a) => a.app)) throw new Error(`${seite.pfad}: «app» an einem Teil braucht schichten: true`);
  const abschnitte = seite.abschnitte.map((a) => {
    if (seite.schichten) return schichtAbschnitt(a, sprache);
    const absaetze = a.absaetze.map((p) => `        <p>${p}</p>`).join('\n');
    let verweise = '';
    if (a.verweise) {
      const punkte = a.verweise.map((p) => {
        const z = inhalt.seiten.find((s) => s.pfad === p);
        return `          <li><a href="${pfadIntern(z.pfad, sprache)}">${esc(z.brotkrume)}</a>` +
               `<span>${esc(z.beschreibung)}</span></li>`;
      }).join('\n');
      verweise = `\n        <ul class="weiter">\n${punkte}\n        </ul>`;
    }
    return `        <h2>${esc(a.titel)}</h2>\n${absaetze}${verweise}`;
  }).join('\n\n');

  const faq = seite.faq.map((f) =>
    `        <h3>${esc(f.frage)}</h3>\n        <p>${f.antwort}</p>`).join('\n\n');

  // Quellen in der Sprache der Seite, soweit es sie dort gibt. Wo nicht, steht
  // die deutsche Adresse da — mit sichtbarem Vermerk statt stillschweigend.
  const quellen = (seite.quellen || []).map((k) => {
    const s = quelleFuer(k, sprache.code);
    const vermerk = s.nurDeutsch ? ` <span class="leise">(${esc(R.nurDeutsch)})</span>` : '';
    return `          <li><a href="${esc(s.url)}" rel="noopener">${esc(s.text)}</a>${vermerk}</li>`;
  }).join('\n');

  const weiterlesen = (istErklaerseite ? andere : inhalt.seiten).map((s) =>
    `          <li><a href="${pfadIntern(s.pfad, sprache)}">${esc(s.brotkrume)}</a></li>`).join('\n');

  // Hintergrundseiten gibt es nur auf Deutsch — darum verweist nur die deutsche
  // Fassung darauf, nie eine Übersetzung auf eine Seite in einer anderen Sprache.
  const hintergrundVerweise = (sprache.code === 'de' ? seite.hintergrund || [] : []).map((p) => {
    const z = HINTERGRUND.find((h) => h.pfad === p);
    if (!z) throw new Error(`${seite.pfad}: unbekannte Hintergrundseite ${p}`);
    return `\n          <li><a href="${pfadIntern(z.pfad, sprache)}">${esc(z.titel)}</a></li>`;
  }).join('');

  // Kantonsseiten (seit 09.11.2026): nur Deutsch, darum nur auf der deutschen
  // Hauptseite verlinkt. Ohne diesen Link fände Google die Unterseiten nur über
  // die Sitemap (vgl. /krankenkasse/: nicht verlinkt, «gefunden – nicht indexiert»).
  const kantonsBlock = sprache.code === 'de' && seite.pfad === 'praemienverbilligung' && KANTONSSEITEN.length
    ? `\n\n        <h2 id="kantone">In Ihrem Kanton</h2>\n        <p>Für diese Kantone gibt es eine eigene Seite: ob Sie einen Antrag stellen müssen, welche Stelle zuständig ist und was dort anders ist.</p>` +
      // Nach Weg gegliedert (Bauplan §3), innerhalb in der Reihenfolge der Bundesverfassung.
      Object.keys(WEGE).map((weg) => {
        const liste = KANTONSSEITEN.filter((k) => k.weg === weg);
        if (!liste.length) return '';
        return `\n        <h3>${esc(WEGE[weg].label)}</h3>\n        <ul class="weiter kantone">\n` +
          liste.map((k) => `          <li><a href="/${k.pfad}/">${esc(k.brotkrume)}</a></li>`).join('\n') +
          `\n        </ul>`;
      }).join('')
    : '';

  // JSON-LD. FAQPage ist hier zulässig, WEIL die Fragen und Antworten auf der
  // Seite sichtbar stehen — Google verlangt genau das. Der Text im strukturierten
  // Datum ist derselbe wie im sichtbaren, nur ohne Tags.
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${seitenUrl}#webpage`,
        url: seitenUrl,
        name: seite.titel,
        description: seite.beschreibung,
        inLanguage: sprache.ldLang,
        isPartOf: { '@id': `${BASIS}/#website` },
        publisher: { '@id': `${BASIS}/#org` },
        about: { '@id': `${BASIS}/#app` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${seitenUrl}#krume`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Maloja Plana', item: `${BASIS}/` },
          { '@type': 'ListItem', position: 2, name: seite.brotkrume, item: seitenUrl },
        ],
      },
      ...(seite.faq.length ? [{
        '@type': 'FAQPage',
        '@id': `${seitenUrl}#faq`,
        isPartOf: { '@id': `${seitenUrl}#webpage` },
        mainEntity: seite.faq.map((f) => ({
          '@type': 'Question',
          name: nurText(f.frage),
          acceptedAnswer: { '@type': 'Answer', text: nurText(f.antwort) },
        })),
      }] : []),
    ],
  };

  return `${kopf({
    seite, sprache, seitenUrl, ld, sprachen: sprachWaehler(seite.pfad, sprache),
    quelle: sprache.code === 'de' ? 'scripts/seiten-inhalt.mjs' : `scripts/seiten/${sprache.code}.mjs`,
    hreflang: hreflangRing(seite.pfad),
    // Bereichsfarbe Versicherungen (Heidelbeere) wie auf den Hintergrundseiten.
    ...(seite.schichten ? { extraStil: `
    :root{ --heidel:#6787A5; --heidel-text:#4A6A88; --heidel-hauch:#E9EEF3 }
    @media (prefers-color-scheme: dark){ :root{ --heidel:#86A6C2; --heidel-text:#8CAAC6; --heidel-hauch:#2A3038 } }
    .sr-only{ position:absolute; width:1px; height:1px; margin:-1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap }` + STIL_SCHICHTEN } : {}),
  })}

    <main id="inhalt" tabindex="-1">
${hinweisOben(sprache)}      <h1>${esc(seite.titel)}</h1>
      <p class="vorspann">${seite.vorspann}</p>
${istErklaerseite ? `      <p class="hinweis">${esc(kurzhinweis)}${geprueft
        ? `<br>\n      <strong class="stand">${esc(R.geprueftLabel)}: ${esc(geprueft)}.</strong>` : ''}${saetze
        ? `<br>\n      <strong class="stand">${esc(R.saetzeStandLabel)}:</strong> ${esc(saetze.stand)}.` : ''}${zahlen
        ? `<br>\n      <strong class="stand">${esc(R.zahlenStandLabel)}:</strong> ${esc(zahlen.stand)}.` : ''}${betraege
        ? `<br>\n      <strong class="stand">${esc(R.betraegeStandLabel)}: ${esc(betraege.stand)}.</strong>` : ''}</p>` : ''}

${abschnitte}${kantonsBlock}

${seite.faq.length ? `      <h2>${esc(R.faqTitel)}</h2>
${faq}
` : ''}

${istErklaerseite ? `      <div class="karte">
        <p><strong>${esc(seite.karteTitel || R.karteTitel)}</strong></p>
        <p>${esc(R.karteText)}</p>
        <p>${R.karteBeta}</p>
        <p><a class="knopf" href="${beispielZiel(seite.pfad)}">${esc(R.karteKnopf)}</a></p>
      </div>

      <h2>${esc(R.quellenTitel)}</h2>
      <ul>
${quellen}
      </ul>
      <p class="leise">${esc(seite.quellenHinweis || (!seite.quellen.some((s) => s.startsWith('skos')) && R.quellenLeiseOhneSkos) || R.quellenLeise)}</p>` : ''}

${istErklaerseite ? `      <p class="vorbehalt">${vorbehalt}${geprueft
        ? `<br>\n      <strong>${esc(R.geprueftLabel)}: ${esc(geprueft)}.</strong>${R.originalGeprueft ? ` ${esc(R.originalGeprueft)}` : ''}` : ''}</p>` : ''}

      <h2>${esc(R.weiterlesenTitel)}</h2>
      <ul>
${weiterlesen}${hintergrundVerweise}
${istErklaerseite ? `          <li><a href="${pfadIntern('rechtliches', sprache)}">${esc(R.rechtlichesLink)}</a></li>` : ''}
      </ul>
    </main>

${fuss(sprache, `${esc(R.spracheLabel)}: ${sprachWaehler(seite.pfad, sprache)}`)}`;
}

// ─── Sprach-Startseiten /fr/ /it/ /en/ /rm/ (seit 09.11.2026) ───────────────
// Bis dahin antworteten die Sprachwurzeln mit «403 Access forbidden» (kein index.html,
// Gesamtbefund S6). Die Server-.htaccess geht nicht mit dem Deploy, darum hier eine Seite,
// die mit den Erklärseiten ausgeliefert wird. Sie bringt KEINEN neuen Text: Titel, Liste und
// Karte kommen aus RAHMEN und den Seiten der Sprache, die schon übersetzt sind. Der Knopf
// führt ins Beispiel in derselben Sprache (/app/?lang=xx&beispiel, seit Gruppe E). Die Kartenzeile
// «… rechnet das für Ihre Situation durch» steht hier nicht: ohne Erklärtext davor fehlt ihr der Bezug (S2). Freigabe wie jede Seite der Sprache:
// gesperrt → noindex und nicht in der Sitemap.
function sprachStartBauen(sprache) {
  const R = RAHMEN[sprache.code];
  const inhalt = inhaltFuer(sprache.code);
  const seitenUrl = `${BASIS}/${sprache.praefix}`;
  // Titel «Un classeur de vie suisse — Maloja Plana» (Gruppe E, E3; vorher «Accueil», sagt der Suche nichts),
  // Brotkrume «Accueil › Français»: alles aus vorhandenen Wörtern, der Titel ist der Anfang von karteText.
  const seite = { titel: R.karteText.split(' — ')[0], brotkrume: SPRACHNAME[sprache.code], beschreibung: R.karteText };
  const liste = inhalt.seiten.map((s) =>
    `          <li><a href="${pfadIntern(s.pfad, sprache)}">${esc(s.brotkrume)}</a>` +
    `<span>${esc(s.beschreibung)}</span></li>`).join('\n');
  const waehler = SPRACHEN.map((s) => (s.code === sprache.code
    ? `<span aria-current="true">${SPRACHNAME[s.code]}</span>`
    : sprachLink(`/${s.praefix}`, s))).join(' · ');
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [{
      '@type': 'WebPage', '@id': `${seitenUrl}#webpage`, url: seitenUrl, name: seite.titel,
      description: seite.beschreibung, inLanguage: sprache.ldLang,
      isPartOf: { '@id': `${BASIS}/#website` }, publisher: { '@id': `${BASIS}/#org` }, about: { '@id': `${BASIS}/#app` },
    }],
  };
  return `${kopf({ seite, sprache, seitenUrl, ld, quelle: `scripts/seiten/${sprache.code}.mjs (Rahmen + Seitenliste)`, hreflang: '', sprachen: waehler })}

    <main id="inhalt" tabindex="-1">
${hinweisOben(sprache)}      <h1>Maloja Plana</h1>
      <p class="vorspann">${esc(R.karteText)}</p>

      <ul class="weiter">
${liste}
      </ul>

      <div class="karte">
        <p>${R.karteBeta}</p>
        <p><a class="knopf" href="${esc(appBeispielSprache(sprache.code))}">${esc(R.karteKnopf)}</a></p>
      </div>

      <ul>
          <li><a href="${pfadIntern('rechtliches', sprache)}">${esc(R.rechtlichesLink)}</a></li>
      </ul>
    </main>

${fuss(sprache, `${esc(R.spracheLabel)}: ${waehler}`)}`;
}

// ─── Kopf und Fuss — gemeinsam für Erklär- und Hintergrundseiten ─────────────
const CSP = "default-src 'none'; img-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; base-uri 'none'; form-action 'none'";

// `sprachen`: derselbe Umschalter wie im Fuss, auch im Kopf (Studio-Standard 29.11.2026: wer die Seite in der
// falschen Sprache vor sich hat, scrollt nicht bis zum Fuss). Leer bei Seiten, die es nur auf Deutsch gibt.
function kopf({ seite, sprache, seitenUrl, ld, quelle, hreflang, robots, robotsNotiz, extraStil = '', csp = CSP, krumeMitte = null, sprachen = '' }) {
  const R = RAHMEN[sprache.code];
  const index = robots ?? (sprache.freigegeben ? 'index, follow' : 'noindex, follow');
  const notiz = robotsNotiz ?? (sprache.freigegeben
    ? 'Freigegeben: diese Sprache ist gegengelesen und darf indexiert werden.'
    : 'NICHT freigegeben: Übersetzung ohne menschliche Gegenlesung. noindex, bis ein Mensch sie gelesen und scripts/seiten-sprachen.mjs umgestellt hat.');
  return `<!DOCTYPE html>
<html lang="${sprache.htmlLang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- Strenger als die App-CSP: hier läuft gar kein Skript, und es gibt keine
       Fremdressourcen. JSON-LD ist kein ausführbares Skript und braucht kein
       script-src. -->
  <meta http-equiv="Content-Security-Policy" content="${csp}">
  <!-- ERZEUGT — nicht von Hand bearbeiten.
       Quelle: ${quelle}
       Sprachen + Freigabe: scripts/seiten-sprachen.mjs
       Generator: scripts/build-seiten.mjs
       Neu bauen:  node scripts/build-seiten.mjs
       Prüfen:     node scripts/build-seiten.mjs --pruefen -->
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <!-- ${notiz} -->
  <meta name="robots" content="${index}">
  <meta name="author" content="Stebler Studios">
  <meta name="theme-color" content="#F2F2F0">
  <title>${esc(seite.titel)} — Maloja Plana</title>
  <meta name="description" content="${esc(seite.beschreibung)}">
  <link rel="canonical" href="${seitenUrl}">${hreflang}

  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(seite.titel)}">
  <meta property="og:description" content="${esc(seite.beschreibung)}">
  <meta property="og:url" content="${seitenUrl}">
  <meta property="og:image" content="${BASIS}/og-image.png">
  <meta property="og:locale" content="${sprache.ogLocale}">
  <meta property="og:site_name" content="Maloja Plana">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(seite.titel)}">
  <meta name="twitter:description" content="${esc(seite.beschreibung)}">
  <meta name="twitter:image" content="${BASIS}/og-image.png">

  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" href="/fonts/lexend-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <script type="application/ld+json">
${JSON.stringify(ld, null, 2).split('\n').map((l) => '  ' + l).join('\n')}
  </script>
  <style>${stil}${extraStil}
  </style>
</head>
<body>
  <a class="sprung" href="#inhalt">${esc(R.sprungLabel)}</a>
  <div class="rahmen">
    <header>
      <div class="kopfzeile">
        <a class="marke" href="/">${MARKE}Maloja&nbsp;Plana</a>${sprachen ? `
        <nav class="sprachwahl" aria-label="${esc(R.spracheLabel)}">${sprachen}</nav>` : ''}
      </div>
      <nav class="krume" aria-label="${esc(R.krumeLabel)}">
        <a href="/">${esc(R.start)}</a> › ${krumeMitte ? `<a href="${krumeMitte.href}">${esc(krumeMitte.text)}</a> › ` : ''}${esc(seite.brotkrume)}
      </nav>
    </header>`;
}

function fuss(sprache, sprachZeile) {
  const R = RAHMEN[sprache.code];
  // Fuss nach dem Studio-Standard (stebler-studios/marke/fuss-standard.md, 29.11.2026):
  // Hilfe zuerst · Pflicht als Liste · Absender zuletzt und am leisesten.
  return `    <footer>
      <!-- Melde-Weg VOR dem Beta-Gate: die Adresse sichtbar als Text, dazu der Link mit Betreff,
           damit eine Meldung im Postfach als solche erkennbar ist und nicht zwischen allgemeinen
           Anfragen untergeht. Kein Formular: das waere ein Datenabfluss und widerspricht
           local-first / CSP self-only. -->
      <p class="fuss-hilfe"><a href="mailto:info@malojaplana.ch">info@malojaplana.ch</a> ·
      <a href="mailto:info@malojaplana.ch?subject=${encodeURIComponent('Maloja Plana: ' + R.meldenLink)}">${esc(R.meldenLink)}</a></p>
      <ul class="fuss-recht">
        <li><a href="${pfadIntern('rechtliches', sprache)}">${esc(R.rechtlichesLink)}</a> — ${esc(R.fussOhneCode)}</li>
        <li>${esc(R.fussQuelloffen)} <a href="https://www.gnu.org/licenses/agpl-3.0.html" rel="noopener">AGPL-3.0</a></li>
        <li><a href="https://github.com/steblerstudios/maloja-plana" rel="noopener">${esc(R.fussQuellcode)}</a></li>
      </ul>
${sprachZeile ? `      <p class="sprachen">${sprachZeile}</p>\n` : ''}      <p class="absender">${esc(R.fussProjekt)}</p>
    </footer>
  </div>
</body>
</html>
`;
}

// ─── Hintergrundseiten (seit 04.11.2026) ─────────────────────────────────────
// Längere Stücke mit Zahlen und Bildern, z. B. /krankenkasse/. Anders als die
// Erklärseiten: nur Deutsch, mit Zahlen aus Malojas Daten, mit sichtbarem Stand.
// Warum: scripts/seiten/krankenkasse.mjs, Kopfkommentar.
const stilHintergrund = `
    /* ─── Hintergrundseite · Maloja-Stil ───────────────────────────────────
       Überschriften in Hanken Grotesk (Markenhandbuch §3), Lesetext Lexend.
       Bereichsfarbe Heidelbeere (Versicherungen, data/lebensbereiche.js):
       --heidel für Grafik, --heidel-text (= skyDeep) für Text, beide AA. */
    @font-face{ font-family:'Hanken Grotesk'; src:url('/fonts/hanken-grotesk-latin-600-normal.woff2') format('woff2');
      font-weight:600; font-display:swap }
    @font-face{ font-family:'Hanken Grotesk'; src:url('/fonts/hanken-grotesk-latin-700-normal.woff2') format('woff2');
      font-weight:700; font-display:swap }
    :root{ --heidel:#6787A5; --heidel-text:#4A6A88; --heidel-hauch:#E9EEF3;
           --hl-plate:#FBFBFA; --hl-hi:#4A6A88; --hl-edge:#8A877F; --hl-mid:#C6C2BA; --hl-lo:#E2DFD9 }
    @media (prefers-color-scheme: dark){
      :root{ --heidel:#86A6C2; --heidel-text:#8CAAC6; --heidel-hauch:#2A3038;
             --hl-plate:#2A2927; --hl-hi:#8CAAC6; --hl-edge:#7A766F; --hl-mid:#4D4A45; --hl-lo:#3A3936 }
    }
    h1,h2,h3{ font-family:'Hanken Grotesk','Lexend',-apple-system,sans-serif }
    h1{ font-weight:700; font-size:36px; line-height:1.15; letter-spacing:-0.015em }
    h2{ font-size:24px; font-weight:600; margin:56px 0 12px; line-height:1.25 }
    h2 .nr{ display:inline-block; min-width:1.6em; color:var(--heidel-text) }
    h3{ font-size:18px; font-weight:600; margin:28px 0 6px }
    /* Kicker in Normalschrift wie in der App (Fassung 9, F9-A4, Stebler Studios 05.11.2026). */
    .kicker{ font-size:13px; font-weight:600; color:var(--heidel-text); margin:18px 0 0 }
    .stand{ font-size:14px; color:var(--leise); margin:0 0 4px }
    h2[tabindex]:focus{ outline:none }
    a:focus-visible, .knopf:focus-visible, summary:focus-visible{ outline:2px solid var(--text); outline-offset:2px }

    /* Inhaltsverzeichnis: acht Fragen als ruhige, nummerierte Karte. */
    nav.inhalt{ background:var(--flaeche); border:1px solid var(--rand); border-radius:16px; padding:18px 20px; margin:24px 0 8px }
    nav.inhalt p{ margin:0 0 8px; font-size:13px; font-weight:600; color:var(--leise) }
    nav.inhalt ol{ list-style:none; margin:0; padding:0; counter-reset:frage; columns:2 260px; column-gap:24px }
    nav.inhalt li{ counter-increment:frage; margin:0; break-inside:avoid; display:flex; align-items:center; gap:10px; font-size:15px }
    nav.inhalt li::before{ content:counter(frage); color:var(--heidel-text); font-weight:600; min-width:1em }
    /* Gruppe D: Einträge ≥ 44 px Trefferfläche (vorher 25 px). */
    nav.inhalt a{ text-decoration:none; display:inline-flex; align-items:center; min-height:44px } nav.inhalt a:hover{ text-decoration:underline }

    .merke{ background:var(--heidel-hauch); border-radius:10px; padding:14px 18px; margin:22px 0 }

    /* Tabellen */
    /* position:relative hält auch absolut gesetzte Vorlese-Texte im Schiebebereich (sonst dehnen sie die Seite). */
    .tabelle{ overflow-x:auto; margin:12px 0 18px; position:relative }
    .tabelle[tabindex]:focus-visible{ outline:2px solid var(--text); outline-offset:2px }
    table{ border-collapse:collapse; width:100%; font-size:15px; font-variant-numeric:tabular-nums }
    caption{ text-align:left; font-size:14px; color:var(--leise); padding-bottom:6px }
    th,td{ text-align:left; vertical-align:top; padding:8px 10px 8px 0; border-bottom:1px solid var(--rand) }
    th{ font-weight:600 } th[scope="row"]{ font-weight:400 }
    td.n,th.n{ text-align:right; white-space:nowrap }
    .sr-only{ position:absolute; width:1px; height:1px; margin:-1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap }
    /* Zahlenansicht: Balken in der Tabelle, Fläche in Heidelbeere, ab null. */
    .zahlen td.balken{ width:42%; padding-right:12px; vertical-align:middle }
    .zahlen td.balken span{ display:block; height:10px; border-radius:3px; background:var(--heidel) }
    /* Zweite Reihe (z. B. «nach Verbilligung»): gleiche Farbe, als Umriss — Form statt Farbe. */
    .zahlen td.balken span.b1{ margin-top:3px; background:transparent; border:1.5px solid var(--heidel-text); height:8px }
    .zahlen tr.ch th, .zahlen tr.ch td, .breit tr.ch th, .breit tr.ch td{ font-weight:600; border-top:1.5px solid var(--leise) }
    .legende span{ display:inline-block; width:18px; height:9px; border-radius:2px; vertical-align:middle; margin-right:4px }
    .legende span.b0{ background:var(--heidel) } .legende span.b1{ border:1.5px solid var(--heidel-text) }
    .tabelle.breit table{ min-width:760px; font-size:14px } .tabelle.breit th[scope="col"]{ vertical-align:bottom }
    .tabelle.zahlen:focus-visible, .tabelle.breit:focus-visible, .tabelle[role="region"]:focus-visible{ outline:2px solid var(--text); outline-offset:2px }
    /* Breite Tabelle: die Kantonsspalte bleibt beim Verschieben stehen. */
    .tabelle.breit th[scope="row"], .tabelle.breit tr > th:first-child{ position:sticky; left:0; background:var(--bg); z-index:1 }
    @media (max-width:600px){ .zahlen th[scope="row"], .zahlen th.n{ white-space:normal } }
    /* Tabelle mit zweitem Wert (Median): auf dem Handy ohne Balken, sonst liegen die Zahlen ausserhalb. */
    @media (max-width:600px){ .zahlen.zweiwerte tr > :nth-child(2){ display:none } .zahlen.zweiwerte th[scope="row"]{ white-space:normal } }
    /* Kontrastmodus und Druck: Balken nicht nur als Hintergrund. */
    @media (forced-colors:active){ .zahlen td.balken span.b0, .legende span.b0{ background:CanvasText; forced-color-adjust:none } }
    .zahlen td.balken span, .legende span{ -webkit-print-color-adjust:exact; print-color-adjust:exact }
    .zahlen th[scope="row"]{ white-space:nowrap }
    @media (max-width:600px){ .zahlen td.balken{ width:30% } }

    /* Abbildungen: Karte wie in der App — «Abb. n» oben links, Kurztitel oben
       rechts, der Wert unten rechts; im Bild selbst steht kein Text. */
    .abb{ margin:22px 0 26px }
    .abb-karte{ background:var(--flaeche); border:1px solid var(--rand); border-radius:16px; padding:12px 16px 10px }
    .abb-kopf,.abb-fuss{ display:flex; justify-content:space-between; gap:12px; margin:0; font-size:13px; color:var(--leise) }
    .abb-fuss{ justify-content:flex-end }
    .abb-wert{ color:var(--text); font-variant-numeric:tabular-nums }
    .abb-bild svg{ display:block; width:100%; height:auto; max-height:460px; margin:4px auto }
    .abb figcaption{ font-size:14px; color:var(--leise); margin-top:8px }
    .abb figcaption strong{ color:var(--text); font-weight:600 }
    .abb details{ margin-top:10px; font-size:15px } .abb summary{ cursor:pointer; color:var(--heidel-text) }
    .abb{ container-type:inline-size }
    details.bewegt{ margin-top:6px }
    details.bewegt summary{ padding:12px 0; color:var(--heidel-text); font-weight:600; cursor:pointer }
    details.bewegt iframe{ display:block; width:100%; border:0; border-radius:16px; height:calc(100cqi * 0.8 + 96px) }
    details.bewegt.iso iframe{ height:calc(100cqi * 0.78 + 44px) }
    p.bewegt{ margin:10px 0 0; font-size:15px }
    p.bewegt a{ display:inline-block; padding:10px 0; color:var(--heidel-text); font-weight:600; text-underline-offset:3px }
    p.bewegt .leise{ margin-left:8px; font-size:13px }

    /* Strichfiguren (Hairline): eine Linie, Flächen in der Kartenfarbe, das
       hervorgehobene Teil in Heidelbeere. Regeln nach dem Hairline-Kernel (MIT). */
    .hl svg :where(path,polygon,ellipse,line){ fill:var(--hl-plate); stroke:var(--hl-mid); stroke-width:.9;
      vector-effect:non-scaling-stroke; stroke-linejoin:round; stroke-linecap:round }
    .hl svg .nf{ fill:none } .hl svg .fo{ stroke:none }
    .hl svg .sil{ stroke:var(--hl-edge) } .hl svg .hi{ stroke:var(--hl-hi); stroke-width:1.3 } .hl svg .lo{ stroke:var(--hl-lo) }
    .hl svg .dash{ stroke-dasharray:1 3 } .hl svg .dot{ stroke:none; fill:var(--hl-hi) }
    .hl svg .dot.m{ fill:var(--hl-edge) } .hl svg .dot.off{ fill:var(--hl-lo) } .hl svg .ghost path{ fill:none; stroke:var(--hl-mid) }

    /* Isometrische Figur (Anatomy): vier Töne, Granit statt Grau. Regeln nach iso.css (MIT). */
    .iso{ --anatomy-paper:#FBFBFA; --anatomy-face:#FFFFFF; --anatomy-top:#FFFFFF;
      --anatomy-shade-0:#DCD9D3; --anatomy-shade-1:#E5E2DC; --anatomy-shade-2:#EDEBE6; --anatomy-shade-3:#F4F3EF;
      --anatomy-lit-top:#FFFFFF; --anatomy-lit-shade:#E9EEF3;
      --anatomy-hi:#24262A; --anatomy-mid:#8A877F; --anatomy-lo:#B5B1A9; --anatomy-faint:#D6D3CC; --anatomy-lit:#4A6A88;
      --anatomy-halo:#8A877F; --anatomy-halo-opacity:.28; --anatomy-dot:#3A3936; --anatomy-weight:.6px }
    @media (prefers-color-scheme: dark){
      .iso{ --anatomy-paper:#2A2927; --anatomy-face:#33322F; --anatomy-top:#34332F;
        --anatomy-shade-0:#262523; --anatomy-shade-1:#292826; --anatomy-shade-2:#2D2C29; --anatomy-shade-3:#31302C;
        --anatomy-lit-top:#3A4048; --anatomy-lit-shade:#323840;
        --anatomy-hi:#E6E3DC; --anatomy-mid:#8E8A82; --anatomy-lo:#5E5B55; --anatomy-faint:#45433F; --anatomy-lit:#8CAAC6;
        --anatomy-halo:#000000; --anatomy-halo-opacity:.5; --anatomy-dot:#E6E3DC }
    }
    .iso svg .iso-fill{ fill:var(--anatomy-paper); stroke:none }
    .iso svg .iso-solid[data-lit]>.iso-fill{ fill:var(--anatomy-face) }
    .iso svg .iso-shade,.iso svg .iso-top{ stroke:none }
    .iso svg .iso-shade[data-shade="0"]{ fill:var(--anatomy-shade-0) } .iso svg .iso-shade[data-shade="1"]{ fill:var(--anatomy-shade-1) }
    .iso svg .iso-shade[data-shade="2"]{ fill:var(--anatomy-shade-2) } .iso svg .iso-shade[data-shade="3"]{ fill:var(--anatomy-shade-3) }
    .iso svg .iso-top{ fill:var(--anatomy-top) }
    .iso svg .iso-solid[data-lit]>.iso-top{ fill:var(--anatomy-lit-top) } .iso svg .iso-solid[data-lit]>.iso-shade{ fill:var(--anatomy-lit-shade) }
    .iso svg .iso-solid[data-lit]>.iso-edge{ stroke:var(--anatomy-lit) }
    .iso svg .iso-halo{ fill:var(--anatomy-halo); stroke:none; filter:blur(9px); opacity:var(--anatomy-halo-opacity); transform:translateY(3px) }
    .iso svg .iso-line{ fill:none; stroke:var(--anatomy-lo); stroke-width:var(--anatomy-weight); stroke-linecap:round; stroke-linejoin:round }
    .iso svg .iso-line[data-tone="hi"]{ stroke:var(--anatomy-hi) } .iso svg .iso-line[data-tone="mid"]{ stroke:var(--anatomy-mid) }
    .iso svg .iso-line[data-tone="lo"]{ stroke:var(--anatomy-lo) } .iso svg .iso-line[data-tone="faint"]{ stroke:var(--anatomy-faint) }
    .iso svg .iso-line[data-tone="lit"]{ stroke:var(--anatomy-lit) }
    .iso svg .iso-line[data-dotted]{ stroke-dasharray:.01 3.5; stroke-width:1 } .iso svg .iso-line[data-dashed]{ stroke-dasharray:3 3 }
    .iso svg .iso-dots circle{ fill:var(--anatomy-dot); stroke:none; opacity:.32 }
    .iso svg .iso-dots[data-tone="hi"] circle{ opacity:.85 } .iso svg .iso-dots[data-tone="mid"] circle{ opacity:.45 }
    .iso svg .iso-dots[data-tone="lo"] circle{ opacity:.22 } .iso svg .iso-dots[data-tone="faint"] circle{ opacity:.12 }

    /* Belege: hochgestellte Nummer, Sprung zur Quelle und zurück. */
    /* Trefferfläche grösser als die Ziffer (a11y-Prüfung 04.11.2026), ohne die Zeile zu sprengen. */
    sup.beleg{ font-size:.75em; line-height:0; vertical-align:super; margin-left:1px }
    /* Unterstrichen schon im Ruhezustand (WCAG 1.4.1): --heidel-text hat gegen den
       Fliesstext nur 2.68:1 (hell) bzw. 1.94:1 (dunkel), unter den 3:1, die eine reine
       Farbunterscheidung bräuchte. Dünn und mit Abstand, damit die Ziffer ruhig bleibt;
       beim Überfahren verdickt sie sich wie bei allen Links. */
    sup.beleg a{ display:inline-block; min-width:24px; padding:10px 4px; margin:-10px -6px; text-align:center;
      text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:2px;
      color:var(--heidel-text); font-weight:600 }
    sup.beleg a:hover{ text-decoration-thickness:2px }
    /* Komma nur zwischen direkt aufeinanderfolgenden Belegen (Klasse «folge», gesetzt in
       belegeSetzen). «sup + sup» griff auch über Text hinweg (Befund 05.11.2026). */
    sup.beleg.folge::before{ content:","; color:var(--leise) }
    :target{ scroll-margin-top:24px }
    ol.quellen{ list-style:none; margin:8px 0 18px; padding:0 }
    ol.quellen li{ display:grid; grid-template-columns:2.2em 1fr; gap:0 10px; padding:12px 0; border-bottom:1px solid var(--rand) }
    ol.quellen li:target{ background:var(--heidel-hauch); border-radius:10px }
    ol.quellen li:target .q-her, ol.quellen li:target .q-zurueck, ol.quellen li:target .q-art{ color:var(--text) }
    .q-nr{ font-family:'Hanken Grotesk','Lexend',sans-serif; font-weight:600; color:var(--heidel-text); text-align:right; padding-top:1px }
    .q-titel{ margin:0; font-weight:600 } .q-titel a{ text-underline-offset:3px }
    .q-her{ margin:2px 0 0; font-size:14px; color:var(--leise) }
    .q-belegt{ margin:4px 0 0; font-size:14px }
    .q-zurueck{ margin:4px 0 0; font-size:13px; color:var(--leise) }
    .q-zurueck a{ display:inline-block; min-width:24px; padding:8px 4px; margin:-8px 0; text-align:center;
      color:var(--heidel-text); text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:2px }
    /* Gleicher Grund wie bei sup.beleg: gegen den leisen Text davor nur 1.10:1 / 1.01:1. */
    .q-zurueck a:hover{ text-decoration-thickness:2px }
    .q-art{ display:inline-block; font-size:12px; border:1px solid var(--rand); border-radius:6px; padding:0 6px; margin-left:6px; color:var(--leise) }
    .anhang{ background:var(--flaeche); border:1px solid var(--rand); border-radius:16px; padding:16px 20px; margin:20px 0 }
    .anhang h3{ margin-top:0 } .anhang p{ font-size:14px; color:var(--leise) }
    @media (max-width:600px){ h1{ font-size:28px } h2{ font-size:21px } .abb-karte{ padding:10px 10px 8px } }`;

// Belege: [[q:schluessel]] → hochgestellte Nummer. Nummeriert nach dem ersten
// Auftreten; jede Stelle bekommt eine eigene id, damit die Quelle zurückführt.
// Unbekannte Schlüssel und Quellen ohne Verweis brechen den Bau ab.
function belegeSetzen(html, quellen) {
  const nummer = new Map(), stellen = new Map();
  const text = html.replace(/\s*\[\[q:([a-zA-Z0-9]+)\]\]/g, (_, k) => {
    if (!quellen.some((q) => q.key === k)) throw new Error(`Unbekannte Quelle [[q:${k}]]`);
    if (!nummer.has(k)) nummer.set(k, nummer.size + 1);
    const i = (stellen.get(k) || 0) + 1;
    stellen.set(k, i);
    return `<sup class="beleg"><a href="#quelle-${k}" id="beleg-${k}-${i}" aria-label="Quelle ${nummer.get(k)}">${nummer.get(k)}</a></sup>`;
  });
  const ohne = quellen.filter((q) => !nummer.has(q.key)).map((q) => q.key);
  if (ohne.length) throw new Error(`Quellen ohne Verweis im Text: ${ohne.join(', ')}`);
  // Direkt aufeinanderfolgende Belege («1,2») bekommen das Trennkomma, sonst keiner.
  return { text: text.replace(/<\/sup><sup class="beleg">/g, '</sup><sup class="beleg folge">'), nummer, stellen };
}

// Drei Schichten: Belege im zugeklappten Teil. Der «Zurück»-Link springt dann
// auf die Überschrift des Abschnitts, die immer sichtbar ist — ob ein Browser
// <details> beim Sprung aufklappt, ist nicht überall belegt (Safari ungeprüft).
// Wächter: src/__tests__/schichtenBelegSprung.test.js.
function zugeklappteBelege(text) {
  const ziel = new Map();
  for (const teil of text.split(/(?=<h2 id=")/)) {
    const h = teil.match(/^<h2 id="([^"]+)"/);
    if (!h) continue;
    for (const d of teil.matchAll(/<details class="schicht-mehr">([\s\S]*?)<\/details>/g))
      for (const m of d[1].matchAll(/id="(beleg-[^"]+)"/g))
          ziel.set(m[1], { id: h[1], aufklapper: (d[1].match(/<summary>([^<,]+)/) || [])[1] || 'Ausführlich lesen' });
  }
  return ziel;
}

function quellenListe(quellen, nummer, stellen, zugeklappt = new Map()) {
  return [...quellen].sort((a, b) => nummer.get(a.key) - nummer.get(b.key)).map((q) => {
    const n = nummer.get(q.key);
    const anzahl = stellen.get(q.key);
    // `kurz` unterscheidet gleich lautende Links in der Linkliste («Stelle 1 zu Kanton Bern», WCAG 2.4.4).
    const zu = q.kurz ? ` zu ${esc(q.kurz)}` : '';
    const zurueck = 'Zurück zum Text: ' + Array.from({ length: anzahl }, (_, i) =>
      {
        const id = `beleg-${q.key}-${i + 1}`;
        const abschnitt = zugeklappt.get(id);
        return abschnitt
          ? `<a href="#${abschnitt.id}" aria-label="Zurück zum Abschnitt mit Stelle ${i + 1}${zu}; sie steht unter «${abschnitt.aufklapper}»">${anzahl > 1 ? i + 1 : '↩'}</a>`
          : `<a href="#${id}" aria-label="Zurück zur Stelle ${i + 1}${zu} im Text">${anzahl > 1 ? i + 1 : '↩'}</a>`;
      }).join(' · ');
    const auch = q.auch ? `\n            <p class="q-her">Dazu: <a href="${esc(q.auch.url)}" rel="noopener">${esc(q.auch.text)}</a></p>` : '';
    return `        <li id="quelle-${q.key}">
          <span class="q-nr">${n}</span>
          <div>
            <p class="q-titel"><a href="${esc(q.url)}" rel="noopener">${esc(q.titel)}</a></p>
            <p class="q-her">${esc(q.herausgeber)}${q.datum ? ` · ${esc(q.datum)}` : ''}${q.amtlich ? '' : '<span class="q-art">keine Behörde</span>'}</p>
            <p class="q-belegt">Belegt: ${esc(q.belegt)}</p>${auch}
            <p class="q-zurueck">${zurueck}</p>
          </div>
        </li>`;
  }).join('\n');
}

// Drei Schichten (Brand Book §8, seit 09.11.2026): A Bild, B Satz, C aufklappbar, D Wege.
// Farben über --heidel*, damit jede Seite ihre Bereichsfarbe behält.
const STIL_SCHICHTEN = `
    .schicht-bild{ margin:14px 0 0 } .schicht-bild .abb{ margin:0 }
    .schicht-kurz{ font-size:20px; line-height:1.45; margin:16px 0 10px; font-weight:500 }
    details.schicht-mehr{ border-top:1px solid var(--rand); border-bottom:1px solid var(--rand); margin:14px 0 }
    details.schicht-mehr > summary{ padding:12px 0; min-height:44px; box-sizing:border-box; color:var(--heidel-text); font-weight:600; cursor:pointer }
    details.schicht-mehr[open] > summary{ border-bottom:1px solid var(--rand); margin-bottom:6px }
    nav.wege{ display:flex; flex-wrap:wrap; gap:8px; margin:12px 0 0 }
    a.weg{ display:inline-flex; align-items:center; gap:6px; min-height:44px; padding:0 16px; border:1px solid var(--rand);
           border-radius:10px; background:var(--flaeche); text-decoration:none; font-size:15px; color:var(--text) }
    a.weg:hover{ border-color:var(--heidel) } a.weg span{ color:var(--heidel-text) }
    /* Knopf je Teil in die App (06.12.2026): Rand in Sand wie «Beispiel ansehen», die Schrift bleibt ruhig.
       Der Rand ist nur Zierde; was es ist, sagt «In der App» (leise #575B61 / #A8A5A0, je über 4.5:1). */
    a.weg-app{ border-color:var(--sand) } a.weg-app:hover{ border-color:var(--sand-tief) }
    a.weg-app .weg-wo{ color:var(--leise); font-size:13px }
    .kern{ background:var(--flaeche); border:1px solid var(--rand); border-radius:16px; padding:16px 18px }
    .kern .paar{ display:flex; flex-wrap:wrap; gap:8px 40px } .kern .paar p{ margin:0; font-size:15px }
    .kern .zahl{ display:block; font-family:'Hanken Grotesk','Lexend',sans-serif; font-size:44px; font-weight:700; line-height:1.1; color:var(--heidel-text); margin:0 }
    .kern .unter{ font-size:14px; color:var(--leise); margin:6px 0 0 }
    ul.stab{ list-style:none; margin:0; padding:0 }
    ul.stab li{ display:grid; grid-template-columns:minmax(0,9em) minmax(0,1fr) 4.5em; gap:10px; align-items:center; padding:5px 0; font-size:15px }
    ul.stab li i{ display:block; height:12px; border-radius:3px; background:var(--heidel); -webkit-print-color-adjust:exact; print-color-adjust:exact }
    ul.stab li b{ font-weight:400; text-align:right; font-variant-numeric:tabular-nums }
    .zeit{ list-style:none; margin:0; padding:16px 18px; display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:10px }
    .kern .zeit{ padding:10px 0 0 }
    ul.chips{ display:flex; flex-wrap:wrap; gap:8px; list-style:none; margin:0; padding:0 }
    ul.chips li{ margin:0; border:1px solid var(--rand); background:var(--bg); border-radius:10px; padding:6px 12px; font-size:15px }
    .kern .dann{ font-family:'Hanken Grotesk','Lexend',sans-serif; font-size:20px; font-weight:600; color:var(--heidel-text); margin:12px 0 0 }
    .formel{ display:grid; grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr); align-items:center; gap:8px 10px; margin:0 }
    @media (max-width:600px){ .formel{ grid-template-columns:1fr } .formel .op{ text-align:center } }
    .formel .glied{ border:1px solid var(--rand); background:var(--bg); border-radius:10px; padding:8px 12px; font-size:15px }
    .formel .glied strong{ display:block; font-family:'Hanken Grotesk','Lexend',sans-serif; color:var(--heidel-text) }
    .formel .op{ font-size:20px; color:var(--leise) }
    .irrtum{ display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:12px; margin:0; padding:0; list-style:none }
    .zwei{ display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:12px; margin:0; padding:0; list-style:none }
    .zwei li{ background:var(--flaeche); border:1px solid var(--rand); border-radius:16px; padding:14px 16px }
    .irrtum li{ background:var(--flaeche); border:1px solid var(--rand); border-radius:16px; padding:14px 16px }
    .irrtum .falsch{ display:block; color:var(--leise); text-decoration:line-through; text-decoration-thickness:1.5px }
    .irrtum .richtig{ display:block; margin-top:6px; font-weight:600 }
    .zeit li{ border-top:3px solid var(--heidel); padding:8px 0 0 }
    .zeit .jahr{ display:block; hyphens:auto; overflow-wrap:break-word; font-family:'Hanken Grotesk','Lexend',sans-serif; font-size:24px; font-weight:700; color:var(--heidel-text) }
    .zeit .was{ font-size:15px }
    @media (forced-colors:active){ ul.stab li i{ background:CanvasText; forced-color-adjust:none } .zeit li{ border-top-color:CanvasText } }`;

function hintergrundBauen(seite) {
  // Schalter für eine bewegte Fassung ohne Dateien dahinter: lieber abbrechen
  // als einen toten Link ausliefern (scripts/seiten/politsystem.mjs).
  // Eine bewegte Fassung gibt es bisher nur fürs Politsystem (scripts/seiten/politsystem-bewegt.mjs).
  if (seite.bewegtVerlinken && seite.pfad !== 'politsystem') throw new Error(`${seite.pfad}: bewegtVerlinken ist gesetzt, aber es gibt keine bewegte Fassung im Repo`);
  const sprache = SPRACHEN.find((s) => s.code === 'de');
  const R = RAHMEN.de;
  // Eigene Zahlen und Bilder je Seite (z. B. scripts/seiten/politsystem.mjs);
  // ohne Angabe die der Krankenkasse und des Kantonsvergleichs.
  const werte = seite.zahlen ? seite.zahlen() : { ...zahlen(), ...vergleichZahlen() };
  const bloecke = seite.bloecke || BLOECKE;
  const z = (s) => einsetzen(s, werte);
  const seitenUrl = url(seite.pfad, sprache);
  const titel = z(seite.titel), beschreibung = z(seite.beschreibung);

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${seitenUrl}#webpage`,
        url: seitenUrl,
        name: titel,
        description: beschreibung,
        inLanguage: sprache.ldLang,
        isPartOf: { '@id': `${BASIS}/#website` },
        publisher: { '@id': `${BASIS}/#org` },
        about: { '@id': `${BASIS}/#app` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${seitenUrl}#krume`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Maloja Plana', item: `${BASIS}/` },
          { '@type': 'ListItem', position: 2, name: seite.brotkrume, item: seitenUrl },
        ],
      },
    ],
  };

  const inhaltsverzeichnis = seite.inhaltsverzeichnis ? `      <nav class="inhalt" aria-label="Inhalt dieser Seite">
        <p>${esc(seite.inhaltTitel || 'Inhalt')}</p>
        <ol role="list">
${seite.abschnitte.map((a) => `          <li><a href="#${a.id}">${esc(a.titel.replace(/^\d+\.\s*/, ''))}</a></li>`).join('\n')}
        </ol>
      </nav>` : '';

  // Abbildungen werden über die ganze Seite durchgezählt.
  const ctx = { abb: 0, einbetten: !!seite.bewegtEinbetten };
  if (!seite.schichten && seite.abschnitte.some((a) => a.app)) throw new Error(`${seite.pfad}: «app» an einem Teil braucht schichten: true`);
  const roh = seite.abschnitte.map((a) => {
    const m = a.titel.match(/^(\d+)\.\s*(.*)$/);
    const kopfzeile = m ? `<span class="nr">${m[1]}</span> ${esc(m[2])}` : esc(a.titel);
    // tabindex="-1": nach dem Sprung aus dem Inhaltsverzeichnis steht der
    // Tastatur-Fokus an der Überschrift, nicht mehr oben im Verzeichnis.
    const kopf = `      <h2 id="${a.id}" tabindex="-1">${kopfzeile}</h2>`;
    if (!seite.schichten) return `${kopf}${einsetzen(a.html, werte, bloecke, ctx)}`;
    // Drei Schichten (Probe 09.11.2026, Stebler Studios «Ja, Probe bauen»):
    // A Bild zuerst, B ein Satz, C der ganze Text aufklappbar, D Wege.
    // Der Text in C bleibt unverändert; nichts fällt weg, es ist nur zu.
    const wege = (a.app ? appWeg(a.app, esc, `${seite.pfad}/${a.id}`) : '') + (a.wege || []).map((w) =>
      `<a class="weg" href="${w.href}"><span aria-hidden="true">→</span> ${esc(w.text)}</a>`).join('');
    return `${kopf}
      <div class="schicht-bild">${einsetzen(a.bild || '', werte, bloecke, ctx)}</div>
      <p class="schicht-kurz">${einsetzen(a.kurz, werte, bloecke, ctx)}</p>
      <details class="schicht-mehr">
        <summary>${esc(a.mehr || 'Ausführlich lesen, mit Ausnahmen und Quellen')}</summary>${einsetzen(a.html, werte, bloecke, ctx)}
      </details>${wege ? `
      <nav class="wege" aria-label="Weiter von: ${esc(a.titel.replace(/^\d+\.\s*/, ''))}">${wege}</nav>` : ''}`;
  }).join('\n\n');
  const { text: abschnitte, nummer, stellen } = belegeSetzen(roh, seite.quellen);

  const weiter = [...inhaltFuer('de').seiten, ...HINTERGRUND.filter((h) => h.pfad !== seite.pfad)].map((s) =>
    `          <li><a href="${pfadIntern(s.pfad, sprache)}">${esc(s.brotkrume)}</a></li>`).join('\n');

  return `${kopf({
    seite: { ...seite, titel, beschreibung }, sprache, seitenUrl, ld,
    quelle: `scripts/seiten/${seite.pfad}.mjs · Zahlen und Bilder: ${seite.bilderQuelle || 'scripts/seiten-figuren.mjs'}`,
    hreflang: '',
    robots: 'index, follow',
    robotsNotiz: 'Hintergrundseite, nur Deutsch. Gegengelesen und indexierbar; Übersetzungen gibt es noch keine.',
    extraStil: stilHintergrund + (seite.schichten ? STIL_SCHICHTEN : '') + (seite.stilZusatz || ''),
    // Kein Skript auf dieser Seite. frame-src 'self' nur, wenn die bewegten
    // Fassungen aufklappen (eigene Seiten, eigene CSP, Skripte als Dateien).
    ...(seite.bewegtEinbetten ? { csp: CSP.replace("default-src 'none';", "default-src 'none'; frame-src 'self';") } : {}),
  })}

    <main id="inhalt" tabindex="-1">
      <p class="kicker">${esc(seite.kicker || seite.brotkrume)}</p>
      <h1>${esc(titel)}</h1>
      <p class="vorspann">${z(seite.vorspann)}</p>
      <p class="stand"><strong>Stand der Zahlen:</strong> ${esc(z(seite.stand))}</p>
      <p class="hinweis">${esc(seite.hinweis)}</p>
${inhaltsverzeichnis}

${abschnitte}

      <div class="karte">
        <p><strong>${esc(seite.karteTitel || R.karteTitel)}</strong></p>
        <p>${esc(R.karteText)}</p>
        <p>${R.karteBeta}</p>
        <p><a class="knopf" href="${beispielZiel(seite.pfad)}">${esc(R.karteKnopf)}</a></p>
      </div>

      <h2 id="quellen">Quellen</h2>
      <p class="leise">Die hochgestellten Nummern im Text führen hierher, «Zurück zum Text» wieder an die Stelle.</p>
      <ol class="quellen">
${quellenListe(seite.quellen, nummer, stellen, zugeklappteBelege(abschnitte))}
      </ol>
      <p class="leise">${esc(seite.quellenHinweis)}</p>

      <div class="anhang">${seite.gesetze ? `
        <h3>Gesetzesstellen</h3>
        <p>${esc(seite.gesetze)}</p>` : ''}
        <h3>Eigene Rechnungen</h3>
${seite.eigeneRechnungen.map((r) => `        <p>${z(r)}</p>`).join('\n')}
      </div>

      <p class="vorbehalt">${seite.vorbehalt}</p>

      <h2>${esc(R.weiterlesenTitel)}</h2>
      <ul>
${weiter}
          <li><a href="${pfadIntern('rechtliches', sprache)}">${esc(R.rechtlichesLink)}</a></li>
      </ul>
    </main>

${fuss(sprache, `${esc(R.spracheLabel)}: <span aria-current="true">${SPRACHNAME.de}</span> <span class="leise">(diese Seite gibt es bisher nur auf Deutsch)</span>`)}`;
}


// ─── Kantonsseiten (seit 09.11.2026) ─────────────────────────────────────────
// /praemienverbilligung/<kanton>/. Nur Deutsch, wie die Hintergrundseiten.
// Inhalt, Belege und Riegel: scripts/seiten/praemienverbilligung-kantone.mjs.
// Bauplan: docs/roadmap/BAUPLAN-kantonsseiten-2026-11.md. Abschnitte A–G dort.
const stilKanton = `
    /* Weg (C): Gold heisst handeln, Heidelbeere heisst informieren (Farbrollen,
       Entscheid E4). Die Farbe sitzt nur am Rand und im Zeichen, der Text bleibt
       in --text: Gold als Schrift hätte auf hellem Grund zu wenig Kontrast. */
    :root{ --heidel-text:#4A6A88 }
    @media (prefers-color-scheme: dark){ :root{ --heidel-text:#8CAAC6 } }
    .weg{ border:1px solid var(--rand); border-left:4px solid var(--sand); border-radius:10px;
      background:var(--flaeche); padding:18px 20px; margin:20px 0 28px }
    .weg.automatisch{ border-left-color:var(--heidel-text) }
    .weg .marke-weg{ display:flex; align-items:center; gap:10px; font-weight:600; font-size:17px; margin-bottom:8px }
    .weg svg{ flex:none; width:22px; height:22px }
    .weg.antrag svg{ color:#8A6F35 }
    @media (prefers-color-scheme: dark){ .weg.antrag svg{ color:var(--sand) } }
    .weg.automatisch svg{ color:var(--heidel-text) }
    .weg p:last-child{ margin-bottom:0 }
    .stelle a{ font-weight:600 }`;

// Zeichen je Weg (Form + Wort, nie nur Farbe): Stift = selbst ausfüllen,
// Kreis mit Haken = geschieht von selbst. aria-hidden, weil das Wort daneben steht.
const WEG_ZEICHEN = {
  antrag: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>',
  automatisch: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/></svg>',
};

function kantonsseiteBauen(k) {
  const sprache = SPRACHEN.find((s) => s.code === 'de');
  const R = RAHMEN.de;
  const seitenUrl = url(k.pfad, sprache);
  const haupt = SEITEN.find((s) => s.pfad === 'praemienverbilligung');
  const w = WEGE[k.weg];

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${seitenUrl}#webpage`,
        url: seitenUrl,
        name: k.titel,
        description: k.beschreibung,
        inLanguage: sprache.ldLang,
        isPartOf: { '@id': `${BASIS}/#website` },
        publisher: { '@id': `${BASIS}/#org` },
        about: { '@id': `${BASIS}/#app` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${seitenUrl}#krume`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Maloja Plana', item: `${BASIS}/` },
          { '@type': 'ListItem', position: 2, name: haupt.brotkrume, item: url(haupt.pfad, sprache) },
          { '@type': 'ListItem', position: 3, name: k.brotkrume, item: seitenUrl },
        ],
      },
    ],
  };

  const absaetze = (liste) => liste.map((p) => `        <p>${esc(p)}</p>`).join('\n');

  return `${kopf({
    seite: k, sprache, seitenUrl, ld,
    quelle: 'scripts/seiten/praemienverbilligung-kantone.mjs (Texte) · src/config/cantonalData.js · src/data/direktLinks.js',
    hreflang: '',
    robots: 'index, follow',
    robotsNotiz: 'Kantonsseite, nur Deutsch. Indexierbar wie die deutschen Erklärseiten.',
    extraStil: stilKanton,
    krumeMitte: { href: `/${haupt.pfad}/`, text: haupt.brotkrume },
  })}

    <main id="inhalt" tabindex="-1">
      <h1>${esc(k.titel)}</h1>
      <p class="vorspann">Die Prämienverbilligung ist ein Beitrag an die Krankenkassenprämie. Wie sie allgemein funktioniert, steht auf der Seite <a href="/${haupt.pfad}/">${esc(haupt.brotkrume)}</a>. Hier steht, was im Kanton ${esc(k.name)} gilt.</p>
      <p class="hinweis">${esc(KANTON_HINWEIS.kurz)}</p>

      <h2>Muss ich etwas tun?</h2>
      <div class="weg ${k.weg}">
        <p class="marke-weg">${WEG_ZEICHEN[k.weg]}<span>${esc(w.label)}</span></p>
${absaetze(k.wegSaetze)}${k.selbst ? `
        <p>${esc(k.selbst.einleitung)}</p>
        <ul>
${k.selbst.punkte.map((x) => `          <li>${esc(x)}</li>`).join('\n')}
        </ul>
        <p>${esc(k.selbst.schluss)}</p>` : ''}
        <p>${esc(k.fristSatz)}</p>
      </div>

      <h2>Wer zuständig ist</h2>
      <p class="stelle">${esc(k.stelle)}</p>
      <p>${esc(k.stelleSatz)}</p>
      <p>Amtsseite: <a href="${esc(k.link)}" rel="noopener">${esc(k.amtsseite)}</a></p>

      <h2>Was im Kanton ${esc(k.name)} anders ist</h2>
      <ul>
${k.besonders.map((b) => `        <li>${esc(b)}</li>`).join('\n')}
      </ul>

      <h2>Wie viel?</h2>
      <p>Wie hoch die Verbilligung ist, hängt unter anderem von Ihren Steuerdaten und Ihrem Haushalt ab, und die Werte ändern jedes Jahr. Darum steht hier kein Betrag.</p>
      <div class="karte">
        <p><strong>${k.appRechnet
          // Nur wo die App für diesen Kanton ein Rechenmodul hat (appModul). Auch dort nicht
          // für jeden Haushalt, darum «für viele». Rechtsprüfung 09.11.2026, Art. 3 Abs. 1 lit. b UWG.
          ? 'Maloja Plana rechnet das für viele Haushalte durch.'
          : `Maloja Plana erklärt, worauf es im Kanton ${esc(k.name)} ankommt.`}</strong></p>
        <p>${esc(R.karteText)}</p>
        <p>${R.karteBeta}</p>
        <p><a class="knopf" href="${beispielZiel('praemienverbilligung')}">${esc(R.karteKnopf)}</a></p>
      </div>

      <h2>Quellen</h2>
      <ul>
${k.quellen.map((q) => (q.url
    ? `        <li><a href="${esc(q.url)}" rel="noopener">${esc(q.text)}</a></li>`
    : `        <li>${esc(q.text)}</li>`)).join('\n')}
      </ul>
      <p class="leise">Eine Auswahl, nicht abschliessend. Maloja Plana steht mit diesen Stellen in keiner Verbindung. Die Verlinkung bedeutet keine Zusammenarbeit und keine Billigung.</p>

      <p class="vorbehalt">${KANTON_HINWEIS.vorbehalt}<br>
      <strong>Mit den Unterlagen des Kantons abgeglichen: ${esc(k.geprueft)}.</strong> Keine amtliche Auskunft.</p>

      <h2>${esc(R.weiterlesenTitel)}</h2>
      <ul>
          <li><a href="/${haupt.pfad}/">${esc(haupt.brotkrume)}: so funktioniert sie in der ganzen Schweiz</a></li>
          <li><a href="/${haupt.pfad}/#kantone">Prämienverbilligung in den anderen Kantonen</a></li>
          <li><a href="/kantonsatlas/#karte-lastnachipv">Kantonsatlas: die Prämienlast nach der Verbilligung in allen Kantonen</a></li>
          <li><a href="${pfadIntern('rechtliches', sprache)}">${esc(R.rechtlichesLink)}</a></li>
      </ul>
    </main>

${fuss(sprache, `${esc(R.spracheLabel)}: ${SPRACHNAME.de}`)}`;
}

// ─── Bewegte Fassungen der Figuren (seit 04.11.2026) ─────────────────────────
// Je Figur eine kleine Seite unter /krankenkasse/bewegt/<name>/, von der
// Hauptseite aus verlinkt. Die einzigen öffentlichen Seiten mit Skript. Die
// Skripte liegen als Dateien daneben (script-src 'self' — so verlangt es auch
// der Server-Header), kein eingebettetes Skript, nichts von aussen. noindex,
// nicht in der Sitemap.
const stilBewegt = `
    body{ background:var(--bg) } main{ padding:4px 2px 8px }
    .karte-b{ position:relative; background:var(--flaeche); border:1px solid var(--rand); border-radius:16px; padding:10px 12px 8px }
    .anzeige{ margin:0; min-height:1.6em; text-align:right; font-size:14px; color:var(--text); font-variant-numeric:tabular-nums }
    .regler{ display:flex; align-items:center; gap:12px; margin:10px 2px 0; font-size:14px; color:var(--leise) }
    .regler input{ flex:1; min-height:44px; accent-color:var(--heidel) }
    .anzeige .ruhe{ color:var(--leise) } .anzeige #anzeige:not(:empty) + .ruhe{ display:none }
    #stage:focus-visible{ outline:2px solid var(--text); outline-offset:4px; border-radius:10px }
    .hinweis-b{ font-size:13px; color:var(--leise); margin:8px 2px 0 }
    /* Orientierung für wer direkt hier landet (a11y-Prüfung Predeploy 05.11.2026): Rückweg oben, Titel als h1. */
    .zurueck-b{ margin:0 0 4px; font-size:15px } .zurueck-b a{ display:inline-flex; align-items:center; min-height:44px; color:var(--text) }
    .titel-b{ margin:0 0 12px; font-size:20px; line-height:1.3; color:var(--text) }
    [data-hairline]{ --hairline-plate:#FBFBFA; --hairline-hi:#4A6A88; --hairline-edge:#8A877F; --hairline-mid:#C6C2BA; --hairline-lo:#E2DFD9; --hairline-stroke:0.9 }
    @media (prefers-color-scheme: dark){
      [data-hairline]{ --hairline-plate:#2A2927; --hairline-hi:#8CAAC6; --hairline-edge:#7A766F; --hairline-mid:#4D4A45; --hairline-lo:#3A3936 }
    }
    .iso-stage{ outline-offset:4px } .iso-stage:focus-visible{ outline:2px solid var(--text); border-radius:10px }
    .iso-stage svg{ display:block; width:100%; height:auto }
    /* Im Rahmen der Hauptseite (rahmen.js): Hinweise stehen dort, hier nur Bild und Regler. */
    .im-rahmen main{ padding:0 } .im-rahmen .nur-allein{ display:none }
    /* Gruppe D, Gestaltung B (11.11.2026): allein geöffnet im selben Rahmen wie die Hauptseite
       (Kopf, Brotkrume, Fusszeile mit Impressum); in der Hauptseite eingebettet ohne. */
    .im-rahmen .rahmen{ max-width:none; padding:0 } .im-rahmen header, .im-rahmen footer{ display:none } .im-rahmen .sprung{ display:none }
    .hinweis-b a{ display:inline-block; padding:12px 0; margin:-12px 0 }`;

function bewegtSeiteBauen(name) {
  const b = BEWEGT[name];
  const { pfade } = bewegtSkripte(name);
  const csp = CSP.replace("default-src 'none';", "default-src 'none'; script-src 'self';");
  const zurueck = `<a href="/krankenkasse/#abb-${name}">Warum die Krankenkasse so viel kostet</a>`;
  const buehne = b.art === 'iso' ? `
    <div class="karte-b iso">
      <div class="iso-stage" tabindex="0" role="slider" aria-label="Prämienjahr; die Pfeiltasten wechseln das Jahr" aria-valuemin="2025" aria-valuemax="2027" aria-valuenow="2027">${praemieBuehneSvg()}</div>
      <p class="anzeige" data-readout aria-live="polite"></p>
    </div>
    <p class="hinweis-b nur-allein">Von links nach rechts über das Bild fahren wählt das Jahr 2025 bis 2027, auf einen Block zeigen nennt ihn. Mit der Tastatur: ins Bild springen, dann Pfeiltasten für das Jahr. Das Bild bewegt sich nur, wenn Sie es tun.</p>` : `
    <div class="karte-b">
      <div id="stage" aria-label="${esc(b.titel)}" aria-describedby="hinweis-${name}"></div>
      <p class="anzeige"><span id="anzeige" aria-live="polite"></span><span class="ruhe" aria-hidden="true">${esc(b.ruhe)}</span></p>
    </div>
    <div class="regler"><label for="regler">${esc(b.regler)}</label><input id="regler" type="range" min="0" max="1" step="0.01" value="0.5"></div>
    <p class="hinweis-b nur-allein" id="hinweis-${name}">Mit Maus oder Finger auf die Figur zeigen, oder mit der Tastatur ins Bild springen und die Pfeiltasten nutzen. Der Regler ${name === 'kostenteil' ? 'stellt die Franchise ein' : 'streckt nur die Höhen, die Verhältnisse bleiben'}.</p>`;
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- Skript nur hier, als Dateien von der eigenen Adresse (script-src 'self'). -->
  <meta http-equiv="Content-Security-Policy" content="${csp}">
  <!-- ERZEUGT — nicht von Hand bearbeiten. Quelle: scripts/seiten/figuren/bewegt/ · Generator: scripts/build-seiten.mjs
       Engines: Hairline und Anatomy-Kit, beide MIT, Texte unter /licenses/. -->
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta name="robots" content="noindex, follow">
  <meta name="author" content="Stebler Studios">
  <title>Bewegte Fassung: ${esc(b.titel)} — Maloja Plana</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <style>${stil}${stilHintergrund}${stilBewegt}
  </style>
</head>
<body>
  <a class="sprung" href="#inhalt">${esc(RAHMEN.de.sprungLabel)}</a>
  <div class="rahmen">
    <header>
      <a class="marke" href="/">${MARKE}Maloja&nbsp;Plana</a>
      <nav class="krume" aria-label="${esc(RAHMEN.de.krumeLabel)}">
        <a href="/">${esc(RAHMEN.de.start)}</a> › <a href="/krankenkasse/">Krankenkasse erklärt</a> › ${esc(b.titel)}
      </nav>
    </header>
  <main id="inhalt" tabindex="-1">
    <p class="zurueck-b nur-allein"><a href="/krankenkasse/#abb-${name}">Zurück zu «Warum die Krankenkasse so viel kostet»</a></p>
    <h1 class="titel-b nur-allein">${esc(b.titel)}</h1>${buehne}
    <p class="hinweis-b nur-allein">Teil der Seite ${zurueck} · Maloja Plana</p>
  </main>
${pfade.map((pf) => `  <script src="/krankenkasse/bewegt/${pf}"></script>`).join('\n')}
${fuss(SPRACHEN.find((s) => s.code === 'de'), esc(RAHMEN.de.nurDeutsch))}
`;
}

// ─── Wie die Schweiz entscheidet: zum Ausprobieren · /politsystem/bewegt/ ────
// Entscheide Stebler Studios 30.11.2026: «Nur die Figuren, im Rahmen», «neuer Name»,
// «die Seite einzeln». Je Figur eine Seite unter /politsystem/bewegt/<frage>/ im Rahmen
// der Hintergrundseiten (Kopf, Brotkrume, Fusszeile, Malojas Farben), dazu eine Übersicht.
// Gedacht als Eingangstor: verstehen (Bild) → mit Quellen lesen (/politsystem/) →
// in der App ausprobieren (Einbürgerung, Neu in der Schweiz) → Maloja holen.
// Inhalt aus scripts/seiten/politsystem-bewegt.mjs, Prüfung docs/entscheide/kugelbahn-pruefung-2026-11-30.md.
const AUSPROBIEREN = 'Zum Ausprobieren';
const AUSPROBIEREN_TITEL = `${POLITSYSTEM.titel}: zum Ausprobieren`;
// Eigene Hinweise, wo die Werkstatt keinen hatte (Prüfung 30.11.2026).
const KB_HINWEIS = {
  bundesrat: 'Den Vorsitz wählt die Bundesversammlung jedes Jahr neu (Bundesverfassung Art. 176). Die Reihenfolge der Räder ist ein Beispiel.',
  ebenen: 'Sieben Beispiele. Wer was übernimmt, regelt die Bundesverfassung; die Kantone verteilen weiter an die Gemeinden.',
};
const ABKUERZUNGEN = 'BV: Bundesverfassung · BPR: Bundesgesetz über die politischen Rechte · ParlG: Parlamentsgesetz · USG: Umweltschutzgesetz.';

const stilKugelbahn = `
    main.kb-teil{ padding:8px 0 16px }
    .kb-teil h1{ margin:0 0 12px } .kb-teil .vorspann{ margin:0 0 20px }
    .kb-teil .kicker{ margin:0 0 6px }
    /* Der Kasten: dieselbe Karte wie die Abbildungen auf /politsystem/ (Fläche, Haarlinie, 16 px). */
    .kb-kasten{ background:var(--flaeche); border:1px solid var(--rand); border-radius:16px; padding:14px 16px 10px; margin:0 0 16px }
    .kb-kasten .figur.breit{ width:auto; margin:8px 0 4px }
    .kb-kasten .figur svg{ display:block; width:100%; height:auto; max-height:520px }
    .kb-kasten label{ display:inline-block; margin-top:8px; font-size:15px; color:var(--text) }
    .kb-kasten p{ margin:0 0 10px }
    .kb-kasten #aufgabe-text, .kb-kasten #fall-text, .kb-kasten #wahl-zahl{ color:var(--text) }
    /* Auswahl-Chips wie im Brand Book: Haarlinie, gewählt Sand gefüllt (Form und Farbe). */
    .kb-teil .faelle button{ border:1px solid var(--rand); border-radius:10px; color:var(--text) }
    .kb-teil .faelle button[aria-pressed="true"]{ background:var(--sand); border-color:var(--sand); color:var(--auf-sand); font-weight:600 }
    .kb-teil .faelle button[aria-pressed="true"]::before{ content:"✓ " }
    .kb-teil .hinweis{ font-size:15px; color:var(--leise) }
    .kb-teil button:focus-visible, .kb-teil a:focus-visible, .kb-teil input:focus-visible, .kb-teil select:focus-visible{ outline:2px solid var(--text); outline-offset:3px }
    /* Begriffsfenster: Haarlinie statt Schatten, bleibt bei Zoom und Querformat ganz lesbar. */
    .fenster{ border:1px solid var(--rand); box-shadow:none; max-height:calc(100vh - 32px); overflow-y:auto; overscroll-behavior:contain }
    .mehr-lesen{ margin:8px 0 0; font-size:15px } .mehr-lesen a{ display:inline-flex; align-items:center; min-height:44px }
    nav.kb-blaettern{ display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px 16px; margin:24px 0 8px; padding-top:12px; border-top:1px solid var(--rand); font-size:15px }
    nav.kb-blaettern a{ display:inline-flex; align-items:center; min-height:44px }
    nav.inhalt.kb-liste ol{ columns:1 } nav.inhalt.kb-liste li{ align-items:flex-start; padding:6px 0 }
    nav.inhalt.kb-liste li a{ font-weight:600 } nav.inhalt.kb-liste li span{ display:block; color:var(--leise); font-size:14px; font-weight:400 }
    .kb-abk{ font-size:13px; color:var(--leise); margin:24px 0 0 }`;

function kugelbahnKopf({ titel, beschreibung, krume, teile }) {
  const csp = CSP.replace("default-src 'none';", "default-src 'none'; script-src 'self';");
  const R = RAHMEN.de;
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- Skript nur hier, als Dateien von der eigenen Adresse (script-src 'self'). -->
  <meta http-equiv="Content-Security-Policy" content="${csp}">
  <!-- ERZEUGT — nicht von Hand bearbeiten. Quelle: scripts/seiten/figuren/bewegt/politsystem/kugelbahn-werkstatt.html
       (zerlegt von scripts/seiten/politsystem-bewegt.mjs) · Generator: scripts/build-seiten.mjs
       Engine: Anatomy-Kit, MIT, Text unter /licenses/. -->
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta name="robots" content="noindex, follow">
  <meta name="description" content="${esc(beschreibung)}">
  <meta name="author" content="Stebler Studios">
  <title>${esc(titel)} — Maloja Plana</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <style>${stil}${stilHintergrund}${stilBewegt}${POLITSYSTEM.stilZusatz || ''}
${teile.stil}${stilKugelbahn}
  </style>
</head>
<body class="iso"><script src="${KUGELBAHN_BASIS}farbe.js"></script>
  <div class="rahmen">
    <header>
      <a class="marke" href="/">${MARKE}Maloja&nbsp;Plana</a>
      <nav class="krume" aria-label="${esc(R.krumeLabel)}">
        <a href="/">${esc(R.start)}</a> › <a href="/politsystem/">${esc(POLITSYSTEM.brotkrume)}</a> › ${krume}
      </nav>
    </header>`;
}

// Weiter: in die App (Einbürgerung, Neu in der Schweiz), dann Maloja holen.
function kugelbahnWeiter() {
  const R = RAHMEN.de;
  return `
    <div class="karte">
      <p><strong>Wo Ihnen das im Leben begegnet</strong></p>
      <p>Wer sich einbürgern lässt oder neu in die Schweiz zieht, braucht genau dieses Wissen. In Maloja Plana führen die Abläufe «Einbürgerung» und «Neu in der Schweiz» Schritt für Schritt durch, mit Ihren Angaben, auf Ihrem Gerät: kein Konto, keine Übermittlung an einen Server.</p>
      <p>${R.karteBeta}</p>
      <p><a class="knopf" href="${appBeispiel('einbuergerung')}">${esc(R.karteKnopf)}</a></p>
      <p><a href="${appBeispiel('zuzug')}">Beispiel «Neu in der Schweiz» ansehen</a></p>
    </div>`;
}

function kugelbahnEnde(teile) {
  const R = RAHMEN.de;
  return `
  </main>
${teile.fenster}
  <script type="module" src="${KUGELBAHN_BASIS}kugelbahn.js"></script>
${fuss(SPRACHEN.find((s) => s.code === 'de'), esc(R.nurDeutsch))}
`;
}

function kugelbahnUebersichtBauen(teile) {
  const liste = teile.kapitel.map((k) =>
    `          <li><div><a href="${seitePfad(k.frage)}">${esc(k.titel)}</a><span>${esc(k.zeigt)}</span></div></li>`).join('\n');
  return `${kugelbahnKopf({ titel: AUSPROBIEREN_TITEL, beschreibung: 'Sechs bewegte Bilder zum Schweizer Politsystem: Bund und Kantone, der Weg einer Vorlage, Bundesrat, doppeltes Mehr, Nationalrat und Ständerat.', krume: AUSPROBIEREN, teile })}
  <main class="kb-teil">
    <p class="kicker">${esc(POLITSYSTEM.kicker)}</p>
    <h1>${esc(AUSPROBIEREN_TITEL)}</h1>
    <p class="vorspann">Sechs bewegte Bilder zu den Fragen der Seite <a href="/politsystem/">«${esc(POLITSYSTEM.titel)}»</a>. Sie wählen einen Fall, öffnen einen Turm oder schieben einen Regler. Die Regeln mit Quellen stehen auf der Seite selbst.</p>
      <nav class="inhalt kb-liste" aria-label="Sechs Bilder">
        <p>Sechs Bilder</p>
        <ol role="list">
${liste}
        </ol>
      </nav>
${kugelbahnWeiter()}
    <p class="kb-abk">Orientierung, keine Rechtsberatung. Massgebend sind Bundesverfassung und Gesetze.</p>${kugelbahnEnde(teile)}`;
}

function kugelbahnSeiteBauen(teile, i) {
  const k = teile.kapitel[i];
  const n = teile.kapitel.length;
  const zurueck = teile.kapitel[i - 1], vor = teile.kapitel[i + 1];
  const hinweise = [...k.hinweise, ...(KB_HINWEIS[k.frage] ? [`<p class="hinweis">${esc(KB_HINWEIS[k.frage])}</p>`] : [])];
  return `${kugelbahnKopf({ titel: `${k.titel} · ${AUSPROBIEREN}`, beschreibung: `${k.zeigt} Ein bewegtes Bild zur Seite «${POLITSYSTEM.titel}».`, krume: `<a href="${KUGELBAHN_BASIS}">${AUSPROBIEREN}</a> › ${esc(k.kurz)}`, teile })}
  <main class="kb-teil">
    <p class="kicker">${AUSPROBIEREN} · Bild ${i + 1} von ${n}</p>
    <h1>${esc(k.titel)}</h1>
    <p class="vorspann">${k.satz}</p>
    <section class="kb-kasten" id="${k.werk}" aria-label="${esc(k.kurz)}, zum Ausprobieren">
      ${k.kasten}
    </section>
    ${hinweise.join('\n    ')}
    <p class="mehr-lesen"><a href="/politsystem/#${k.frage}">Ausführlich mit Quellen: ${esc(k.titel)}</a></p>
    <nav class="kb-blaettern" aria-label="Weitere Bilder">
      ${zurueck ? `<a href="${seitePfad(zurueck.frage)}">← ${esc(zurueck.kurz)}</a>` : `<a href="${KUGELBAHN_BASIS}">← Alle sechs Bilder</a>`}
      ${vor ? `<a href="${seitePfad(vor.frage)}">${esc(vor.kurz)} →</a>` : `<a href="${KUGELBAHN_BASIS}">Alle sechs Bilder →</a>`}
    </nav>
${kugelbahnWeiter()}
    <p class="kb-abk">${esc(ABKUERZUNGEN)} Orientierung, keine Rechtsberatung.</p>${kugelbahnEnde(teile)}`;
}

// Das Standbild der Kugelbahn als eigene SVG-Datei (Startseite, <img>): Die Farben
// stehen im Bild selbst, weil ein <img> den Stil der Seite nicht sieht. Dieselben
// Regeln und Töne wie auf /politsystem/ (stilHintergrund, Granit), hell und dunkel.
function kugelbahnBildDatei() {
  const roh = readFileSync(resolve(WURZEL, 'scripts', 'seiten', 'figuren', 'politsystem-bahn.svg'), 'utf8');
  const a = stilHintergrund.indexOf('/* Isometrische Figur (Anatomy)');
  const e = stilHintergrund.indexOf('.iso svg .iso-dots[data-tone="faint"] circle{ opacity:.12 }');
  if (a < 0 || e < 0) throw new Error('kugelbahn.svg: Iso-Regeln in stilHintergrund nicht gefunden');
  const zusatz = (POLITSYSTEM.stilZusatz || '').split('\n').filter((z) => /\.iso\{|\.iso svg circle/.test(z)).join('\n');
  const regeln = (stilHintergrund.slice(a, e) + '.iso svg .iso-dots[data-tone="faint"] circle{ opacity:.12 }\n' + zusatz)
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\.iso svg /g, '')
    .replace(/\.iso\{/g, 'svg{');
  const kopf = roh.match(/^<svg\b[^>]*>/)[0];
  const innen = roh.slice(kopf.length, roh.lastIndexOf('</svg>'));
  if (/<script|<foreignObject|<image|\bon[a-z]+\s*=\s*"|javascript:|https?:\/\/(?!www\.w3\.org)/i.test(innen)) throw new Error('kugelbahn.svg: Ausführbares oder Fremdverweis');
  const vb = kopf.match(/viewBox="([^"]+)"/)[1];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="Eine Kugelbahn: der Weg einer Vorlage durch Bundesrat, Parlament und Volk">` +
    `<!-- ERZEUGT — nicht von Hand bearbeiten. Quelle: scripts/seiten/figuren/politsystem-bahn.svg · Generator: scripts/build-seiten.mjs -->` +
    `<style>${regeln.replace(/\s+/g, ' ')}</style>${innen}</svg>\n`;
}

// Die Sitemap kommt aus derselben Quelle wie die Seiten. Von Hand gepflegt ist
// sie dreimal abgedriftet (Audit-Befund); so kann die Liste gar nicht mehr
// auseinanderlaufen. Nur kanonische URLs — die ?lang=-Adressen liefern
// byte-identisches HTML und zeigen canonical auf «/», siehe Audit.
// <lastmod> setzt deploy.sh beim Deploy auf den Tag des Uploads; der Wert hier
// ist nur der Stand im Repo.
function sitemapBauen() {
  const heute = new Date().toISOString().slice(0, 10);
  const frei = SPRACHEN.filter((s) => s.freigegeben);

  // Alternativen je Seite — nur freigegebene Sprachen. Eine Sitemap, die auf
  // ungelesene Übersetzungen zeigt, lädt Google ausdrücklich dazu ein, sie
  // aufzunehmen. Genau das soll die Freigabe verhindern.
  const alternativen = (pfad) => (frei.length < 2 ? '' : frei.map((s) =>
    `\n    <xhtml:link rel="alternate" hreflang="${s.htmlLang}" href="${url(pfad, s)}"/>`).join(''));

  const eintrag = (loc, prioritaet, pfad) =>
    `  <url>\n    <loc>${loc}</loc>${pfad === null ? '' : alternativen(pfad)}\n` +
    `    <lastmod>${heute}</lastmod>\n` +
    `    <changefreq>weekly</changefreq>\n    <priority>${prioritaet}</priority>\n  </url>`;

  const zeilen = [eintrag(`${BASIS}/`, '1.0', null)];
  for (const s of frei) {
    const i = inhaltFuer(s.code);
    // Sprach-Startseite (nur freigegebene Sprachen ausser Deutsch, dessen Start «/» ist).
    if (s.praefix) zeilen.push(eintrag(`${BASIS}/${s.praefix}`, '0.9', null));
    zeilen.push(...i.seiten.map((x) => eintrag(url(x.pfad, s), '0.8', x.pfad)));
    zeilen.push(...i.sonderseiten.map((x) => eintrag(url(x.pfad, s), '0.3', x.pfad)));
    // Hintergrundseiten: nur Deutsch, darum ohne Sprach-Alternativen.
    if (s.code === 'de') zeilen.push(...HINTERGRUND.map((x) => eintrag(url(x.pfad, s), '0.8', null)));
    // Kantonsseiten: nur Deutsch, ohne Sprach-Alternativen.
    if (s.code === 'de') zeilen.push(...KANTONSSEITEN.map((x) => eintrag(url(x.pfad, s), '0.6', null)));
  }

  const nichtFrei = SPRACHEN.filter((s) => !s.freigegeben).map((s) => s.code);
  return `<?xml version="1.0" encoding="UTF-8"?>
<!--
  ERZEUGT — nicht von Hand bearbeiten.
  Quelle: scripts/seiten-inhalt.mjs · Generator: scripts/build-seiten.mjs
  Neu bauen: node scripts/build-seiten.mjs

  Nur kanonische URLs. Die ?lang=-Adressen standen bis zum 20.09.2026 hier und
  sind raus: sie liefern gemessen byte-identisches deutsches HTML und zeigen
  canonical auf «/», Google hätte alle als «Alternative Seite mit richtigem
  kanonischem Tag» verworfen.

  Seit 21.09.2026 gibt es echte Sprachpfade (/fr/…, /it/…, /en/…, /rm/…).
  Hier stehen nur FREIGEGEBENE Sprachen.${nichtFrei.length ? `
  Nicht in dieser Sitemap, weil noch nicht gegengelesen: ${nichtFrei.join(', ')}.
  Diese Seiten existieren und tragen «noindex, follow». Freigabe:
  scripts/seiten-sprachen.mjs, Feld \`freigegeben\`.` : ''}
  Befund: docs/audits/seo-audit-2026-09-20.md
-->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${zeilen.join('\n')}
</urlset>
`;
}

let abweichungen = 0;

// Jede Seite in jeder Sprache. Deutsch bleibt unter public/<pfad>/, die
// übrigen unter public/<sprache>/<pfad>/ — die Verzeichnisse legt der
// Generator selbst an.
const seitenAusgaben = [];
for (const sprache of SPRACHEN) {
  const i = inhaltFuer(sprache.code);
  for (const s of [...i.seiten, ...i.sonderseiten]) {
    const name = `${sprache.praefix}${s.pfad}/index.html`;
    seitenAusgaben.push({
      ziel: resolve(WURZEL, 'public', ...`${sprache.praefix}${s.pfad}`.split('/'), 'index.html'),
      inhalt: seiteBauen(s, sprache),
      name,
    });
  }
}

// Sprach-Startseiten: alle Sprachen ausser Deutsch (Deutsch hat die App-Startseite «/»).
for (const sprache of SPRACHEN.filter((x) => x.praefix)) {
  seitenAusgaben.push({
    ziel: resolve(WURZEL, 'public', ...sprache.praefix.split('/').filter(Boolean), 'index.html'),
    inhalt: sprachStartBauen(sprache),
    name: `${sprache.praefix}index.html`,
  });
}

const bewegtDatei = (pfad, inhalt) => ({
  ziel: resolve(WURZEL, 'public', 'krankenkasse', 'bewegt', ...pfad.split('/')),
  inhalt,
  name: `krankenkasse/bewegt/${pfad}`,
});
for (const [pfad, inhalt] of Object.entries(bewegtGemeinsam())) seitenAusgaben.push(bewegtDatei(pfad, inhalt));
for (const name of Object.keys(BEWEGT)) {
  seitenAusgaben.push(bewegtDatei(`${name}/index.html`, bewegtSeiteBauen(name)));
  const { figur } = bewegtSkripte(name);
  if (figur) seitenAusgaben.push(bewegtDatei(`${name}/figur.js`, figur));
}

// Die bewegte Kugelbahn (Handy-Test 30.11.2026), nur wenn /politsystem/ sie verlinkt.
if (POLITSYSTEM.bewegtVerlinken) {
  const teile = kugelbahnTeile();
  const kb = (datei, inhalt) => seitenAusgaben.push({ ziel: resolve(WURZEL, 'public', 'politsystem', 'bewegt', ...datei.split('/')), inhalt, name: `politsystem/bewegt/${datei}` });
  kb('index.html', kugelbahnUebersichtBauen(teile));
  teile.kapitel.forEach((k, i) => kb(`${k.frage}/index.html`, kugelbahnSeiteBauen(teile, i)));
  kb('farbe.js', teile['farbe.js']);
  kb('kugelbahn.js', teile['kugelbahn.js']);
}
// Standbild der Kugelbahn als eigene Datei für die Startseite (Abschnitt «Politik erklärt»).
seitenAusgaben.push({ ziel: resolve(WURZEL, 'public', 'politsystem', 'kugelbahn.svg'), inhalt: kugelbahnBildDatei(), name: 'politsystem/kugelbahn.svg' });

for (const h of HINTERGRUND) {
  seitenAusgaben.push({
    ziel: resolve(WURZEL, 'public', h.pfad, 'index.html'),
    inhalt: hintergrundBauen(h),
    name: `${h.pfad}/index.html`,
  });
}

for (const k of KANTONSSEITEN) {
  seitenAusgaben.push({
    ziel: resolve(WURZEL, 'public', ...k.pfad.split('/'), 'index.html'),
    inhalt: kantonsseiteBauen(k),
    name: `${k.pfad}/index.html`,
  });
}

// Scrollbare Tabellen per Tastatur erreichbar machen (WCAG 2.1.1): Jede
// `<div class="tabelle …"><table><caption>…` wird eine benannte Region mit
// tabindex="0", der Name kommt aus der caption. Zentral hier statt in jedem
// Tabellen-Baustein, damit keine neue Tabelle es vergessen kann. Blöcke, die es
// schon selbst tragen (role= gesetzt), bleiben unberührt. Der sichtbare Fokus
// steht im Stil bei `.tabelle`. Name = caption ist bewusst so (gleiches Muster wie
// die Sitztabelle in #693): Screenreader sagen ihn beim Betreten der Region und
// dann als Tabellentitel; das ist doppelt, aber der Name stimmt immer mit dem
// sichtbaren Titel überein.
const TABELLE_MIT_CAPTION = /<div class="(tabelle(?: [^"]*)?)"><table>(\s*)<caption>([\s\S]*?)<\/caption>/g;
function tabellenErreichbar(html) {
  return html.replace(TABELLE_MIT_CAPTION, (_, klasse, ws, caption) => {
    const name = caption.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()
      .replace(/&/g, '&amp;').replace(/&amp;(#?\w+;)/g, '&$1').replace(/"/g, '&quot;');
    if (!name) throw new Error(`Tabelle ohne lesbare caption: ${caption}`);
    return `<div class="${klasse}" role="region" aria-label="${name}" tabindex="0"><table>${ws}<caption>${caption}</caption>`;
  });
}
for (const a of seitenAusgaben) if (a.name.endsWith('.html')) a.inhalt = tabellenErreichbar(a.inhalt);

// ─── 404 und Wartung aus dem Rahmen (Gruppe E, Gestaltung A, 12.11.2026) ───────────────
// Bis 11.11. von Hand: weisse Karte, eigene Grau-Braun-Töne, kein Kopf, kein Dunkelmodus — wie ein fremdes
// Produkt. Jetzt derselbe Stil, dieselbe Marke wie die Erklärseiten. Die Texte sind die aus Gruppe E, Zweig 1
// (Sie-Form, keine Zeitzusage, fr/it/en mit lang; rm folgt mit der Muttersprachler-Gegenlese).
// Alle Adressen absolut (/fonts, /): die 404 erscheint unter jeder Adresse, auch tief verschachtelt.
// 🛑 wartung.html nach jedem Deploy von Hand ins Infomaniak-Panel kopieren (RELEASE.md, «Wartungsseite»).
const RAHMEN_SEITEN = {
  '404.html': {
    titel: 'Seite nicht gefunden',
    satz: 'Diese Adresse gibt es nicht.',
    vorspann: 'Vielleicht wurde die Seite verschoben.',
    weiter: { href: '/', text: 'Zur Startseite' },
    sprachen: {
      fr: 'Cette adresse n’existe pas. La page a peut-être été déplacée.',
      it: 'Questo indirizzo non esiste. Forse la pagina è stata spostata.',
      en: 'This address does not exist. The page may have moved.',
    },
  },
  'wartung.html': {
    titel: 'Wartung',
    satz: 'Wir pflegen gerade die Seite.',
    vorspann: 'Bitte versuchen Sie es etwas später erneut.',
    notiz: 'Ihre Daten bleiben unberührt: Sie liegen auf Ihrem Gerät, nicht auf dieser Seite. Eine Wartung ändert daran nichts.',
    // href="" lädt dieselbe Adresse neu, ohne Skript (die Seite hat keins).
    weiter: { href: '', text: 'Seite neu laden' },
    sprachen: {
      fr: 'Nous effectuons une maintenance. Veuillez réessayer un peu plus tard. Vos données restent sur votre appareil, la maintenance n’y change rien.',
      it: 'Stiamo eseguendo una manutenzione. La preghiamo di riprovare più tardi. I Suoi dati restano sul Suo dispositivo, la manutenzione non cambia nulla.',
      en: 'We are carrying out maintenance. Please try again a little later. Your data stays on your device; maintenance does not change that.',
    },
  },
};
const stilRahmenSeite = `
    .sprachzeilen{ font-size:13px; color:var(--leise); border-top:1px solid var(--rand); margin-top:48px; padding-top:24px }
    .sprachzeilen span{ display:block; margin-bottom:8px }
    /* WCAG 2.4.7 (a11y-Reste 16.11.2026): 404 und Wartung bekommen einen eigenen, sichtbaren Fokus — wie die
       Erklärseiten (Textfarbe, 2 px), hell und dunkel ≥ 3:1 gegen den Grund. */
    a:focus-visible, .knopf:focus-visible{ outline:2px solid var(--text); outline-offset:2px }`;
function rahmenSeiteBauen(name) {
  const s = RAHMEN_SEITEN[name];
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="${CSP}">
  <!-- ERZEUGT — nicht von Hand bearbeiten. Quelle und Generator: scripts/build-seiten.mjs (RAHMEN_SEITEN). -->
  <meta name="robots" content="noindex">
  <meta name="theme-color" content="#F2F2F0">
  <title>${esc(s.titel)} — Maloja Plana</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <style>${stil}${stilRahmenSeite}
  </style>
</head>
<body>
  <a class="sprung" href="#inhalt">${esc(RAHMEN.de.sprungLabel)}</a>
  <div class="rahmen">
    <header>
      <a class="marke" href="/">${MARKE}Maloja&nbsp;Plana</a>
    </header>
    <main id="inhalt" tabindex="-1">
      <h1>${esc(s.satz)}</h1>
      <p class="vorspann">${esc(s.vorspann)}</p>${s.notiz ? `
      <p>${esc(s.notiz)}</p>` : ''}
      <p><a class="knopf" href="${s.weiter.href}">${esc(s.weiter.text)}</a></p>
      <p class="sprachzeilen">
${Object.entries(s.sprachen).map(([l, x]) => `        <span lang="${l}">${esc(x)}</span>`).join('\n')}
      </p>
    </main>
${fuss(SPRACHEN.find((x) => x.code === 'de'), '')}`;
}

const ausgaben = [
  ...seitenAusgaben,
  // Vorstellungsseite auf der Wurzel (Plan «App nach /app/», PR 3). Liegt in website/, nicht in
  // public/: public/ wird auch in den App-Ordner kopiert, und dort hat index.html die App.
  { ziel: resolve(WURZEL, 'website', 'index.html'), inhalt: vorstellungBauen(), name: '../website/index.html' },
  { ziel: resolve(WURZEL, 'public', 'sitemap.xml'), inhalt: sitemapBauen(), name: 'sitemap.xml' },
  ...Object.keys(RAHMEN_SEITEN).map((n) => ({ ziel: resolve(WURZEL, 'public', n), inhalt: rahmenSeiteBauen(n), name: n })),
  // Prämienkarte als eigenes Bild für den Atlas-Abschnitt der Vorstellungsseite (Entscheid 10.11.2026, C).
  { ziel: resolve(WURZEL, 'public', 'kantonsatlas', 'karte-praemie.svg'), inhalt: karteBild('praemie'), name: 'kantonsatlas/karte-praemie.svg' },
];

for (const { ziel, inhalt, name } of ausgaben) {
  const alt = existsSync(ziel) ? readFileSync(ziel, 'utf8') : null;

  if (NUR_PRUEFEN) {
    // Das Datum in der Sitemap ändert täglich und ist kein Abweichungsgrund —
    // sonst wäre die Prüfung ab morgen dauerhaft rot und damit wertlos.
    const norm = (s) => (s || '').replace(/<lastmod>[^<]*<\/lastmod>/g, '<lastmod/>');
    if (norm(alt) !== norm(inhalt)) {
      console.error(`✗ ${name} weicht von der Quelle ab`);
      abweichungen++;
    } else {
      console.log(`  ✓ ${name} aktuell`);
    }
    continue;
  }

  mkdirSync(dirname(ziel), { recursive: true });
  writeFileSync(ziel, inhalt, 'utf8');
  console.log(`  ✓ public/${name}  (${(inhalt.length / 1024).toFixed(1)} kB)`);
}

const frei = SPRACHEN.filter((s) => s.freigegeben).map((s) => s.code);
const offen = SPRACHEN.filter((s) => !s.freigegeben).map((s) => s.code);

if (NUR_PRUEFEN) {
  if (abweichungen) {
    console.error(`\n✗ ${abweichungen} Seite(n) veraltet — neu bauen:  node scripts/build-seiten.mjs`);
    process.exit(1);
  }
  console.log(`\n✓ Alle ${seitenAusgaben.length} Seiten und die Sitemap stimmen mit der Quelle überein.`);
} else {
  console.log(`\n✓ ${seitenAusgaben.length} Dateien (${ALLE.length} × ${SPRACHEN.length} Sprachen` +
    ` + ${HINTERGRUND.length} Hintergrundseite(n) und ihre bewegten Fassungen, nur Deutsch) + sitemap.xml erzeugt.`);
}
console.log(`  indexierbar: ${frei.join(', ')}` +
  (offen.length ? `  ·  noindex bis zur Gegenlesung: ${offen.join(', ')}` : ''));
