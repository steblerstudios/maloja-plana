// ─── Bewegte Kugelbahn für /politsystem/bewegt/ ──────────────────────────────
//
// Quelle: scripts/seiten/figuren/bewegt/politsystem/kugelbahn-werkstatt.html,
// unverändert kopiert aus «in Arbeit/schweizer-politsystem/index.html» (Werkstatt
// von Stebler Studios, Commit c981516 vom 02.11.2026, SHA-256 b3788095…).
//
// Warum zerlegen: Der Server schickt `script-src 'self'` und `font-src 'self'`
// (public/.htaccess). Die Werkstatt-Seite bettet zwei Skripte und drei Schriften
// als data:-Adressen ein — live liefe davon nichts. Hier wird sie so zerlegt, wie
// die bewegten Krankenkassen-Figuren schon ausgeliefert werden:
//   - Farbschema-Skript (eine Zeile) → farbe.js, an derselben Stelle, synchron;
//   - die Kugelbahn (Modul, Anatomy-Kit MIT) → kugelbahn.js, type="module";
//   - die drei eingebetteten Schriften → Malojas eigene Dateien unter /fonts/
//     (gleiche Familie und Schnitt), statt 3 × rund 40 KB doppelt auszuliefern.
// Sonst bleibt die Seite Byte für Byte, wie sie gegengelesen wurde.
//
// Entscheid Stebler Studios 05.11.2026: «Erst Handy-Test». Darum erzeugt dieser
// Baustein nur Dateien. Ausgeliefert unter public/politsystem/bewegt/ werden sie
// erst, wenn `bewegtVerlinken` in politsystem.mjs auf true steht. Vorher lassen
// sie sich mit `npm run handytest:kugelbahn` auf einem echten Handy im WLAN prüfen.

import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HIER = dirname(fileURLToPath(import.meta.url));
export const KUGELBAHN_QUELLE = resolve(HIER, 'figuren', 'bewegt', 'politsystem', 'kugelbahn-werkstatt.html');
export const KUGELBAHN_BASIS = '/politsystem/bewegt/';

// CSP der Seite selbst — dieselbe Strenge wie die bewegten Krankenkassen-Figuren.
export const KUGELBAHN_CSP = "default-src 'none'; script-src 'self'; img-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; base-uri 'none'; form-action 'none'";

const KOPF_ANATOMY = '/*! Anatomy-Kit, MIT, Lizenz: /licenses/anatomy-LICENSE.txt — Kugelbahn «Wie die Schweiz entscheidet», Stebler Studios */\n';

// Familie + Schnitt der Werkstatt → Malojas Schriftdatei (public/fonts/).
const SCHRIFTEN = {
  'Lexend|400': '/fonts/lexend-latin-400-normal.woff2',
  'Lexend|500': '/fonts/lexend-latin-500-normal.woff2',
  'Hanken Grotesk|600': '/fonts/hanken-grotesk-latin-600-normal.woff2',
};

function genau(liste, n, was) {
  if (liste.length !== n) throw new Error(`Kugelbahn: ${n} × ${was} erwartet, ${liste.length} gefunden — Quelle geändert?`);
}

export function kugelbahnDateien(quelle = readFileSync(KUGELBAHN_QUELLE, 'utf8')) {
  let html = quelle;

  // 1 · Skripte
  const skripte = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
  genau(skripte, 2, 'Skript');
  const [farbe, bahn] = skripte;
  if (farbe[1].trim() !== '' || !farbe[2].includes('prefers-color-scheme')) throw new Error('Kugelbahn: erstes Skript ist nicht das Farbschema');
  if (bahn[1].trim() !== 'type="module"') throw new Error('Kugelbahn: zweites Skript ist kein Modul');
  html = html.replace(farbe[0], () => `<script src="${KUGELBAHN_BASIS}farbe.js"></script>`);
  html = html.replace(bahn[0], () => `<script type="module" src="${KUGELBAHN_BASIS}kugelbahn.js"></script>`);

  // 2 · Schriften
  const schriften = [...html.matchAll(/@font-face\{font-family:"?([^";]+)"?;font-weight:(\d+);font-display:swap;src:url\(data:font\/woff2;base64,[A-Za-z0-9+/=]+\)( format\("woff2"\))?/g)];
  genau(schriften, 3, 'eingebettete Schrift');
  for (const m of schriften) {
    const ziel = SCHRIFTEN[`${m[1]}|${m[2]}`];
    if (!ziel) throw new Error(`Kugelbahn: keine Maloja-Schrift für ${m[1]} ${m[2]}`);
    html = html.replace(m[0], () => `@font-face{font-family:"${m[1]}";font-weight:${m[2]};font-display:swap;src:url(${ziel}) format("woff2")`);
  }

  // 3 · CSP und Kopf
  const kopf = `<meta charset="utf-8">`;
  if (!html.includes(kopf)) throw new Error('Kugelbahn: <meta charset> nicht gefunden');
  html = html.replace(kopf, () => `${kopf}<meta http-equiv="Content-Security-Policy" content="${KUGELBAHN_CSP}"><meta name="robots" content="noindex, follow"><meta name="referrer" content="strict-origin-when-cross-origin">` +
    `<!-- ERZEUGT — nicht von Hand bearbeiten. Quelle: scripts/seiten/figuren/bewegt/politsystem/kugelbahn-werkstatt.html · Zerlegt von scripts/seiten/politsystem-bewegt.mjs -->`);

  // 4 · Weg zurück zur Erklärseite, gleich am Anfang (Tippfläche ≥ 44 px, Farbe aus dem
  //     Farbschema der Kugelbahn, damit sie hell und dunkel lesbar bleibt).
  const koerper = `<body class="iso"><script src="${KUGELBAHN_BASIS}farbe.js"></script>`;
  if (!html.includes(koerper)) throw new Error('Kugelbahn: <body class="iso"> mit Farbschema nicht gefunden');
  html = html.replace(koerper, () => `${koerper}\n<p class="zurueck-maloja" style="margin:0;padding:8px 20px 0;font-family:Lexend,sans-serif;font-size:15px"><a href="/politsystem/#abb-bahn" style="display:inline-block;min-height:44px;line-height:44px;color:var(--anatomy-strong);text-underline-offset:3px">← Zurück zu «Wie die Schweiz entscheidet»</a></p>`);

  // 5 · Gegenprobe: nichts, was die CSP live blockieren würde
  if (/<script(?![^>]*\ssrc=)[^>]*>/.test(html)) throw new Error('Kugelbahn: eingebettetes Skript übrig');
  if (/\son[a-z]+=["']/i.test(html)) throw new Error('Kugelbahn: Ereignis-Attribut (onclick o. Ä.) gefunden');
  if (/data:font|url\(data:/.test(html)) throw new Error('Kugelbahn: data:-Adresse übrig');
  if (/(?:src|href)="(?:https?:)?\/\//.test(html)) throw new Error('Kugelbahn: fremde Adresse gefunden');

  return {
    'index.html': html,
    'farbe.js': farbe[2].trim() + '\n',
    'kugelbahn.js': KOPF_ANATOMY + bahn[2],
  };
}
