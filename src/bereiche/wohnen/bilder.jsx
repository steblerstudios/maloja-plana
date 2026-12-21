import React from 'react';
import { text, weight, space, leading, duration, ease, INSTRUMENT_GROESSE } from '../../config/tokens.js';
import { textPx } from '../../config/textPx.js';
import { bereichFillColor } from '../../data/lebensbereiche.js';
import { zahl, PROZENT } from '../../utils/geld.js';
import { Icon } from '../../IconSystem.jsx';
import { ansichtIkon } from '../../config/ansichtenRegister.js';
import { ExternerLink } from '../../components/ExternerLink.jsx';
import { KACHELKARTE_LAGE } from '../../data/mietzinsbeitraege.js';
import { PEGEL_SCALE } from '../../data/pegel.js';

// Lebensbereich Wohnen · die Bilder (Bauplan Lebensbereich, 18.11.2026). Je Bild ein Bauteil mit `groesse`
// (klein 64 · mittel 128 · gross 256, Brand Book §7b). Rein Bild: Zahlen und Sätze stehen daneben (aria-hidden).
//   DrittelHaus     Frage A Anteil
//   Vergleichshaus  Frage B Lage — die Tür ist das Fass der Frage C (Stebler Studios 11.11.2026, «von Tonne zur Tür»)
//   MoeglichKnopf   Frage C Wegweiser «möglich ›»
//   Kachelkarte     Frage C, welche Kantone ein Programm haben (nur «Mehr dazu» und Werkzeug)
// Jedes Bild steht auf einer Seite nur einmal (Stebler Studios 18.11.2026, «Jedes Bild einmal»).

// ── Drittel-Haus ────────────────────────────────────────────────────────────────────────────────────────────────────
// Das Haus ist das ganze Einkommen, drei gleiche Stockwerke, das Erdgeschoss ist ein Drittel (Stebler Studios 11.11.2026).
// Ausgebaut nach Grösse (Wächter drittelHausAusbau.test.js): A «!» an der Drittel-Linie, graphit, Rosé erst darüber ·
// B die Füllung steigt (mp-steigen), still bei «weniger Bewegung» · C Viertel-Punktlinie, Budgetberatung Schweiz
// (budgetberatung.ch/wohnen, geprüft 11.11.2026), nur netto und mit Urteil · D «alles andere», nur gross · E Partner-Haus
// geteilt, nur gross · F möglicher Mietzinsbeitrag schraffiert in der Behörden-Farbe («bis zu»), gross + mittel.
// Klein 64 zeigt nur A und B. Die Füllung bleibt immer grün (Wohnen); die Warnung tragen Linie und «!».
const HAUS = { x: 12, oben: 44, b: 96, stock: 24 };
// `fahnen` (Stebler Studios 21.11.2026, «ein Drittel / ein Viertel … oben in die Häuser einbauen»): die Legende steht als
// Fahne an ihrer Linie im Haus, wie Kanton und Schweiz im Vergleichshaus. Nur gross.
export const DrittelHaus = ({ palette, t, anteil, ueberDrittel, mitPartner, brutto, teile, beitrag, fuell, groesse = 'gross', fahnen = false, tuer = null }) => {
  const h = React.createElement;
  const gross = groesse === 'gross';
  const klein = groesse === 'klein';
  const koerper = HAUS.stock * 3;
  const boden = HAUS.oben + koerper;
  const anteil01 = Math.max(0, Math.min(100, anteil || 0)) / 100;
  const urteil = !mitPartner && anteil != null;
  const darueber = urteil && ueberDrittel;
  const drittelFarbe = darueber ? palette.roseDeep : palette.text;
  const linie = { vectorEffect: 'non-scaling-stroke' };
  const strich = klein ? 2.5 : 1.5;
  const drittelY = boden - HAUS.stock;
  const viertelY = boden - koerper / 4;
  const geteilt = gross && teile && teile.sie > 0 && teile.partner > 0;
  const teilX = geteilt ? Math.round((HAUS.x + HAUS.b * teile.sie / (teile.sie + teile.partner)) * 10) / 10 : null;
  // Wörter nur gross: bei 256 px genau text.xs (13 px, Regel H).
  const schrift = { fontSize: Math.ceil(textPx.xs * 120 / INSTRUMENT_GROESSE.gross * 100) / 100, fill: palette.mid, textAnchor: 'middle' };
  const hoehe = boden + (geteilt ? 14 : 4);
  const beitragH = !klein && beitrag && beitrag.anteil > 0 && anteil01 > 0 ? koerper * Math.min(beitrag.anteil / 100, anteil01) : 0;
  const fuellOben = boden - koerper * anteil01;
  return h('svg', {
    viewBox: '0 0 120 ' + hoehe, width: '100%', 'aria-hidden': 'true', focusable: 'false', 'data-teil': 'drittel-haus',
    style: { display: 'block', maxWidth: INSTRUMENT_GROESSE[groesse] + 'px', height: 'auto', overflow: 'visible' },
  },
    anteil01 > 0 && h('rect', {
      'data-teil': 'drittel-haus-fuellung', x: HAUS.x, y: HAUS.oben, width: HAUS.b, height: koerper, fill: fuell,
      style: {
        transform: 'scaleY(' + anteil01 + ')', transformBox: 'fill-box', transformOrigin: 'bottom',
        transition: 'transform ' + duration.slow + 'ms ' + ease + ', fill ' + duration.slow + 'ms ' + ease,
        animation: 'mp-steigen ' + duration.slow + 'ms ' + ease,
      },
    }),
    beitragH > 0 && h('defs', null, h('pattern', { id: 'drittel-haus-schraffur', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' },
      h('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: beitrag.farbe, strokeWidth: 2, opacity: 0.55 }))),
    beitragH > 0 && h('rect', {
      'data-teil': 'drittel-haus-beitrag', x: HAUS.x + 0.75, y: fuellOben, width: HAUS.b - 1.5, height: beitragH,
      fill: 'url(#drittel-haus-schraffur)', stroke: beitrag.farbe, strokeWidth: 1.5, strokeDasharray: '4 3', ...linie,
      style: { animation: 'fadeIn ' + duration.slow + 'ms ' + ease },
    }),
    !klein && h('line', { x1: HAUS.x, x2: HAUS.x + HAUS.b, y1: HAUS.oben + HAUS.stock, y2: HAUS.oben + HAUS.stock, stroke: palette.mid, strokeWidth: 1, strokeDasharray: '3 3', ...linie }),
    !klein && urteil && !brutto && h('line', { 'data-teil': 'drittel-haus-viertel', x1: HAUS.x, x2: HAUS.x + HAUS.b, y1: viertelY, y2: viertelY, stroke: palette.mid, strokeWidth: 1, strokeDasharray: '1 3', strokeLinecap: 'round', ...linie }),
    geteilt && h('line', { 'data-teil': 'drittel-haus-teilung', x1: teilX, x2: teilX, y1: HAUS.oben + HAUS.stock, y2: boden, stroke: palette.mid, strokeWidth: 1, strokeDasharray: '2 2', ...linie }),
    // Kante in der Flächenfarbe unter der Drittel-Linie: Rosé auf der Füllung allein trägt zu wenig (Vorschaubild 11.11.).
    anteil01 > 0.29 && h('line', { x1: HAUS.x, x2: HAUS.x + HAUS.b, y1: drittelY, y2: drittelY, stroke: palette.surface, strokeWidth: klein ? 5 : 4, ...linie }),
    h('line', { 'data-teil': 'drittel-haus-drittel', x1: HAUS.x, x2: HAUS.x + HAUS.b, y1: drittelY, y2: drittelY, stroke: drittelFarbe, strokeWidth: klein ? 3 : 2, ...linie }),
    h('rect', { x: HAUS.x, y: HAUS.oben, width: HAUS.b, height: koerper, fill: 'none', stroke: palette.text, strokeWidth: strich, ...linie }),
    // Tür nur auf Wunsch (Finanzen-Szene, Stebler Studios 20.11.2026: «Mietzinsverbilligung als Tür … Pfeil unter oder über
    // Grenze»). Auf der Wohnen-Seite trägt das Vergleichshaus die Tür; dort bleibt das Drittel-Haus ohne (jedes Bild einmal).
    tuer && drittelHausTuer(h, palette, tuer, boden, linie),
    h('path', { d: 'M' + (HAUS.x - 8) + ' ' + HAUS.oben + 'L60 6L' + (HAUS.x + HAUS.b + 8) + ' ' + HAUS.oben + 'Z', fill: 'none', stroke: palette.text, strokeWidth: strich, strokeLinejoin: 'round', ...linie }),
    urteil && h('text', { 'data-teil': 'drittel-ausrufe', x: HAUS.x + HAUS.b + 6, y: drittelY + (klein ? 8 : 6), fontSize: klein ? 24 : 16, fontWeight: 700, fill: drittelFarbe }, '!'),
    gross && t && h('text', { x: 60, y: HAUS.oben + HAUS.stock - 9, ...schrift }, t('wohnenInstrument.hausRest')),
    // Fahnen: 13 px bei 190 px Hausbreite in der Strasse (wie die Fahnen des Vergleichshauses), Rand in der Flächenfarbe.
    ...(fahnen && gross && t ? (() => {
      const fs = Math.ceil(textPx.xs * 120 / 190 * 100) / 100;
      const fahne = (y, txt, farbe, teil) => h('text', { key: teil, 'data-teil': teil, x: HAUS.x + 3, y, fontSize: fs, fontWeight: 600, fill: farbe,
        stroke: palette.surface, strokeWidth: fs / 4, paintOrder: 'stroke', strokeLinejoin: 'round' }, txt);
      return [
        fahne(drittelY - 2, t('wohnenInstrument.fahneDrittel'), drittelFarbe, 'fahne-drittel'),
        urteil && !brutto && fahne(viertelY + fs + 1, t('wohnenInstrument.fahneViertel'), palette.mid, 'fahne-viertel'),
      ];
    })() : []),
    geteilt && t && h('text', { x: (HAUS.x + teilX) / 2, y: boden + 11, ...schrift }, t('wohnenInstrument.hausSie')),
    geteilt && t && h('text', { x: (teilX + HAUS.x + HAUS.b) / 2, y: boden + 11, ...schrift }, t('wohnenInstrument.hausPartner')),
  );
};

// Die Tür des Drittel-Hauses: dieselbe Lesart wie die Tür des Vergleichshauses (Wasser = Einkommen, gestrichelt = Grenze),
// dazu ein Pfeil: nach unten = Einkommen unter der Grenze, nach oben = darüber. Programm ohne Zahl: Tür getönt.
const drittelHausTuer = (h, palette, tuer, boden, linie) => {
  // Die Tür bleibt im Erdgeschoss, unter der Drittel-Linie (die trägt die Aussage des Hauses).
  const b = 18, hT = 21, tl = 60 - b / 2, tr = 60 + b / 2, tt = boden - hT;
  const pfad = 'M' + tl + ' ' + boden + 'V' + (tt + 5) + 'A5 5 0 0 1 ' + (tl + 5) + ' ' + tt + 'H' + (tr - 5) + 'A5 5 0 0 1 ' + tr + ' ' + (tt + 5) + 'V' + boden + 'Z';
  const fass = tuer.fass && tuer.fass.mode !== 'empty' ? tuer.fass : null;
  const wasser = fass ? Math.min(1, fass.fraction / PEGEL_SCALE) * hT : 0;
  const grenzeY = boden - hT / PEGEL_SCALE;
  const getoent = tuer.programm && !fass;
  const ueber = fass && fass.mode === 'over';
  const px = tr + 10, py = tt + hT / 2;
  return h('g', { 'data-teil': 'tuer', 'data-programm': tuer.programm ? 'ja' : 'nein', 'data-fass': fass ? 'ja' : 'nein', 'data-pfeil': fass ? (ueber ? 'ueber' : 'unter') : 'kein' },
    fass && h('defs', null, h('clipPath', { id: 'drittel-haus-tuer' }, h('path', { d: pfad }))),
    h('path', { d: pfad, fill: getoent ? (tuer.farbe || palette.mid) : palette.surface, fillOpacity: getoent ? 0.45 : 1 }),
    fass && h('rect', { x: tl, y: boden - wasser, width: b, height: wasser, fill: tuer.farbe || palette.mid, opacity: 0.85, clipPath: 'url(#drittel-haus-tuer)' }),
    fass && h('line', { x1: tl - 3, x2: tr + 3, y1: grenzeY, y2: grenzeY, stroke: palette.skyDeep || palette.text, strokeWidth: 2, strokeDasharray: '3 2', ...linie }),
    h('path', { d: pfad, fill: 'none', stroke: palette.text, strokeWidth: 2, ...linie }),
    fass && h('path', { 'data-teil': 'tuer-pfeil', d: ueber ? 'M' + px + ' ' + (py + 7) + 'V' + (py - 7) + 'M' + (px - 5) + ' ' + (py - 2) + 'L' + px + ' ' + (py - 7) + 'L' + (px + 5) + ' ' + (py - 2)
      : 'M' + px + ' ' + (py - 7) + 'V' + (py + 7) + 'M' + (px - 5) + ' ' + (py + 2) + 'L' + px + ' ' + (py + 7) + 'L' + (px + 5) + ' ' + (py + 2),
    fill: 'none', stroke: palette.text, strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round', ...linie }));
};

// ── Vergleichshaus ──────────────────────────────────────────────────────────────────────────────────────────────────
// Frage B (Stebler Studios 11.11.2026: «Kantonshaus, Schweizer Haus und das internationale zu einem vereinen»), seit
// 18.11.2026 das einzige Bild der Lage an allen Orten. Alles auf einer Franken-Skala:
//   • Füllung = Ihre Nettomiete, in der Wohnen-Farbe (wie die Füllung des Barometers). Ersetzt das zweite, kleine
//     Drittel-Haus, das bis 18.11. in der Strasse stand: das Drittel trägt nur noch das Drittel-Haus.
//   • Stock Kanton durchgezogen in der Farbe Ihrer Lage (gold = finanziell enger, salbei = entspannter, ±2 % neutral),
//     Stock Schweiz gestrichelt grau, Stock EU gepunktet blau (nur gross, abgeleitet aus dem Preisniveau).
//   • Fahnen (nur gross, Regel «Zahl» §10) tragen nur Vergleichswerte, nie die eigene Zahl.
//   • Die Tür ist das Fass der Mietbeiträge (Frage C): Wasser = Einkommen, gestrichelte Linie = Grenze, dieselbe
//     Lesart wie der Pegel. Programm ohne Zahl: Tür getönt. Ohne Programm (oder klein): schlichte Tür.
export const lageFarben = (palette, lage) => {
  const r = lage?.richtung;
  return r === 'Above' ? [palette.gold, palette.goldDeep] : r === 'Below' ? [palette.sage, palette.sageDeep] : [palette.mid, palette.mid];
};
// Gleiches Haus wie das Drittel-Haus (Stebler Studios 20.11.2026, «die beiden Häuser sollten gleicher aussehen, um die
// Logik und Verhältnisse besser zu verstehen»): derselbe Körper (HAUS), dasselbe Dach, dieselbe Füllung. Der Körper ist
// hier die Franken-Skala; der höchste Wert reicht bis `kopf` unter die Traufe, darüber bleibt Platz für eine Fahne.
const VB = { b: 120, boden: HAUS.oben + HAUS.stock * 3, hoehe: HAUS.stock * 3, x: HAUS.x, haus: HAUS.b, kopf: 1.2, tuerB: 16, tuerH: 24 };
export const Vergleichshaus = ({ palette, lage: ml, fuell, tuer, groesse = 'gross', kanton }) => {
  if (!ml || !ml.vergleich) return null;
  const h = React.createElement;
  const gross = groesse === 'gross';
  const klein = groesse === 'klein';
  const { regional, national } = ml.vergleich;
  const eu = gross && ml.ausland ? ml.ausland.eu : null;
  const max = Math.max(regional, national, ml.netto || 0, eu ? eu.hoehe : 0) * VB.kopf || 1;
  const y = (v) => VB.boden - Math.max(3, (v / max) * VB.hoehe);
  const yR = y(regional), yN = y(national), yS = ml.netto > 0 ? y(ml.netto) : VB.boden;

  const x = VB.x, r = VB.x + VB.haus;
  const [kantonFarbe, kantonText] = lageFarben(palette, ml.lage);
  const linie = { vectorEffect: 'non-scaling-stroke' };
  const strich = klein ? 2.5 : 1.5;
  // Schrift nur gross, 13 px (Regel H) bei der Breite, mit der das Haus in der Strasse steht (190 px, BILDHOEHE.gross).
  const schrift = Math.ceil(textPx.xs * VB.b / 190 * 100) / 100;
  // Fahnen stehen unter ihrem Stock, im Haus. Liegen zwei Stöcke enger als eine Schriftzeile, steht die obere
  // Fahne über ihrem Stock. Ein Rand in der Flächenfarbe hält die Schrift auf der Füllung lesbar.
  const nah = Math.abs(yR - yN) < schrift + 2;
  const fahne = (yy, txt, farbe, teil, oben) => h('text', { 'data-teil': teil, x: x + 3, y: oben ? yy - 2 : yy + schrift + 1, fontSize: schrift, fontWeight: 600, fill: farbe,
    stroke: palette.surface, strokeWidth: schrift / 4, paintOrder: 'stroke', strokeLinejoin: 'round' }, txt);
  // Tür
  const tm = r - 13, tl = tm - VB.tuerB / 2, tr = tm + VB.tuerB / 2, tt = VB.boden - VB.tuerH;
  const tuerPfad = 'M' + tl + ' ' + VB.boden + 'V' + (tt + 4) + 'A4 4 0 0 1 ' + (tl + 4) + ' ' + tt + 'H' + (tr - 4) + 'A4 4 0 0 1 ' + tr + ' ' + (tt + 4) + 'V' + VB.boden + 'Z';
  const fass = !klein && tuer && tuer.fass && tuer.fass.mode !== 'empty' ? tuer.fass : null;
  const wasser = fass ? Math.min(1, fass.fraction / PEGEL_SCALE) * VB.tuerH : 0;
  const grenzeY = VB.boden - VB.tuerH / PEGEL_SCALE;
  const getoent = !klein && tuer && tuer.programm && !fass;
  const clipId = 'vh-tuer-' + groesse;
  return h('svg', {
    viewBox: '0 0 ' + VB.b + ' ' + (VB.boden + 4), width: '100%', 'aria-hidden': 'true', focusable: 'false',
    'data-teil': 'vergleichs-haus', 'data-groesse': groesse,
    style: { display: 'block', maxWidth: INSTRUMENT_GROESSE[groesse] + 'px', height: 'auto', overflow: 'visible' },
  },
    // Füllung = Ihre Miete
    ml.netto > 0 && h('rect', { 'data-teil': 'vergleich-fuellung', x, y: yS, width: VB.haus, height: VB.boden - yS, fill: fuell, opacity: 0.6 }),
    // Körper und Dach genau wie beim Drittel-Haus
    h('rect', { x, y: HAUS.oben, width: VB.haus, height: VB.hoehe, fill: 'none', stroke: palette.text, strokeWidth: strich, ...linie }),
    h('path', { d: 'M' + (x - 8) + ' ' + HAUS.oben + 'L60 6L' + (r + 8) + ' ' + HAUS.oben + 'Z', fill: 'none', stroke: palette.text, strokeWidth: strich, strokeLinejoin: 'round', ...linie }),
    h('line', { 'data-teil': 'stock-schweiz', x1: x, x2: r, y1: yN, y2: yN, stroke: palette.mid, strokeWidth: klein ? 2 : 1.5, strokeDasharray: '4 3', ...linie }),
    h('line', { 'data-teil': 'stock-kanton', x1: x, x2: r, y1: yR, y2: yR, stroke: kantonFarbe, strokeWidth: klein ? 3 : 2.5, ...linie }),
    eu && h('line', { 'data-teil': 'stock-eu', x1: x, x2: r, y1: y(eu.hoehe), y2: y(eu.hoehe), stroke: palette.skyDeep, strokeWidth: 2, strokeDasharray: '1 3', strokeLinecap: 'round', ...linie }),
    gross && fahne(yR, (kanton ? kanton + ' ' : '') + zahl(regional), kantonText, 'fahne-kanton', nah && yR <= yN),
    gross && fahne(yN, 'CH Ø ' + zahl(national), palette.mid, 'fahne-schweiz', nah && yN < yR),
    eu && fahne(y(eu.hoehe), 'EU ' + (eu.pct >= 0 ? '+' : '−') + Math.abs(eu.pct) + PROZENT, palette.skyDeep, 'fahne-eu', false),
    // Tür = Fass
    h('g', { 'data-teil': 'tuer', 'data-programm': tuer && tuer.programm ? 'ja' : 'nein', 'data-fass': fass ? 'ja' : 'nein' },
      fass && h('defs', null, h('clipPath', { id: clipId }, h('path', { d: tuerPfad }))),
      h('path', { d: tuerPfad, fill: getoent ? (tuer.farbe || palette.mid) : palette.surface, fillOpacity: getoent ? 0.35 : 1 }),
      fass && h('rect', { 'data-teil': 'tuer-fuellung', x: tl, y: VB.boden - wasser, width: VB.tuerB, height: wasser, fill: tuer.farbe || palette.mid, opacity: 0.85, clipPath: 'url(#' + clipId + ')' }),
      fass && h('line', { 'data-teil': 'tuer-grenze', x1: tl - 2, x2: tr + 2, y1: grenzeY, y2: grenzeY, stroke: palette.skyDeep, strokeWidth: 1.5, strokeDasharray: '3 2', ...linie }),
      h('path', { d: tuerPfad, fill: 'none', stroke: palette.text, strokeWidth: klein ? 2 : 1.5, ...linie }),
      !klein && h('circle', { cx: tr - 4, cy: VB.boden - VB.tuerH / 2, r: 1.2, fill: palette.text })),
  );
};

// ── Kachelkarte ─────────────────────────────────────────────────────────────────────────────────────────────────────
// Die 26 Kantone als kleine Häuser, gefüllt = Programm in der App erfasst, leer = unklar (nie «gibt es nicht»).
// Seit 20.11.2026 auch für andere Werte (Dreier-Set im Kapitel Wohnen): `farbe(k)` gibt je Kanton
// { fill, deck, hellSchrift } oder null (leer). `mini`: ohne Kürzel, für die Kachel. `teil`/`aria` je Verwendung.
const KACHEL = { b: 26, h: 18, dach: 7, abstand: 3 };
// Grösse je Stufe für die Formen ausser dem Haus (Stufe 4 = volle Zelle).
const STUFEN_MASS = { 1: 0.7, 2: 0.8, 3: 0.9, 4: 1 };
// `form` (Stebler Studios 23.11.2026, Behörden «Kanton im Vergleich»): jede Ebene ihre eigene Gestalt statt Häuser —
// 'haus' (Standard, Wohnen) · 'muenze' (Steuern, Goldmünze) · 'schirm' (Sozialhilfe) · 'puzzle' (EL, «ergänzt, was fehlt»).
// Ausbildung & Arbeit (Stebler Studios 29.11.2026, «hat mindest lohn nicht ein icon? und die arbeitslosen quote gerne der
// helm»): 'waage' (Mindestlohn, das Zeichen aus seitenZeichen.js) · 'helm' (Arbeitslosenquote, Leitform des Kapitels).
// `aussen`: das Kürzel steht neben der Füllung (Waage), darum immer in Textfarbe.
// Alle stehen in derselben Zelle (26 × 25 Einheiten), damit Lage und Kürzel gleich bleiben. `f.rand`: eigene Randfarbe
// (Goldrand der Münzen), sonst die Füllfarbe wie bisher.
const kachelForm = (form, x, oben, mini = false) => {
  const y0 = oben - KACHEL.dach, y1 = oben + KACHEL.h, mx = x + KACHEL.b / 2;
  if (form === 'muenze') return { d: 'M' + mx + ' ' + y0 + 'a12.5 12.5 0 1 0 0.01 0Z', textY: (y0 + y1) / 2, ring: { cx: mx, cy: (y0 + y1) / 2, r: 10 } };
  if (form === 'schirm') return { d: 'M' + x + ' ' + (y0 + 15) + 'Q' + x + ' ' + y0 + ' ' + mx + ' ' + y0 + 'Q' + (x + KACHEL.b) + ' ' + y0 + ' ' + (x + KACHEL.b) + ' ' + (y0 + 15) + 'Z',
    textY: y0 + 12, griff: 'M' + mx + ' ' + (y0 + 15) + 'V' + (y1 - 2) + 'Q' + mx + ' ' + y1 + ' ' + (mx - 3) + ' ' + y1 };
  if (form === 'helm') {
    // Die Helm-Leitform der App (IconMuenzen.jsx `helm`, 24er-Raster) in die Zelle gesetzt (Stebler Studios 29.11.2026, «die
    // helme sollen auch besser sein wie der helm icon»): Kuppel und Krempe gefüllt, der Grat oben als Linie, das Kürzel in
    // der Kuppel unter dem Grat.
    const m = 24 / 20.8, X = (v) => +(x + 1 + (v - 1.6) * m).toFixed(2), Y = (v) => +(y1 - (18.2 - v) * m).toFixed(2);
    return {
      d: 'M' + X(3.6) + ' ' + Y(15.2) + 'Q' + X(3.6) + ' ' + Y(6) + ' ' + X(12) + ' ' + Y(6) + 'Q' + X(20.4) + ' ' + Y(6) + ' ' + X(20.4) + ' ' + Y(15.2) + 'Z'
        + 'M' + X(1.6) + ' ' + Y(15.4) + 'H' + X(22.4) + 'Q' + X(22.4) + ' ' + Y(18.2) + ' ' + X(20) + ' ' + Y(18.2) + 'H' + X(4) + 'Q' + X(1.6) + ' ' + Y(18.2) + ' ' + X(1.6) + ' ' + Y(15.4) + 'Z',
      griff: 'M' + X(12) + ' ' + Y(5.4) + 'V' + Y(9.6),
      textY: Y(11.8),
    };
  }
  if (form === 'waage') {
    // Das Waage-Zeichen der App (IconAbzeichen.jsx `waage`) in die Zelle gesetzt (Stebler Studios 30.11.2026, «die karte
    // beim mindestlohn sieht immer noch so aus», wie vorher die Helme): Säule mit Fuss und Balken als Linie (griff), zwei
    // gefüllte Schalen als Dreiecke, die an den Balkenenden hängen. Die Waage nutzt die Zelle über dem Kürzel ganz aus;
    // vorher waren die Schalen flache Bögen von 3 Einheiten Höhe, auf der Kachel nicht mehr als Waage lesbar.
    // Auf der Kachel (`mini`, ohne Kürzel) füllt sie die ganze Zelle, sonst zerfiele die kleine Karte in Streifen.
    const balken = y0 + (mini ? 2 : 1.5), schale = y0 + (mini ? 15 : 10.5), fuss = y0 + (mini ? 23 : 14.5);
    return {
      d: 'M' + (x + 4.5) + ' ' + balken + 'L' + (x + 0.5) + ' ' + schale + 'H' + (x + 8.5) + 'Z'
        + 'M' + (x + 21.5) + ' ' + balken + 'L' + (x + 17.5) + ' ' + schale + 'H' + (x + 25.5) + 'Z',
      griff: 'M' + (x + 4.5) + ' ' + balken + 'H' + (x + 21.5) + 'M' + mx + ' ' + (y0 + 0.5) + 'V' + fuss + 'M' + (x + 9) + ' ' + fuss + 'H' + (x + 17),
      textY: y0 + 21, aussen: true, umriss: true,
    };
  }
  if (form === 'puzzle') {
    const r = x + 21, oy = y0 + 5, my = (oy + y1) / 2;
    return { d: 'M' + x + ' ' + oy + 'H' + (x + 7) + 'a3.5 3.5 0 0 1 7 0H' + r + 'V' + (my - 3.5) + 'a3.5 3.5 0 0 1 0 7V' + y1 + 'H' + x + 'Z', textY: my, textX: x + 10.5 };
  }
  return { d: 'M' + x + ' ' + y1 + 'V' + oben + 'L' + mx + ' ' + y0 + 'L' + (x + KACHEL.b) + ' ' + oben + 'V' + y1 + 'Z', textY: oben + KACHEL.h / 2 };
};
// `kuerzelGross` (Ausbildung & Arbeit, 29.11.2026): Kantonskürzel ein Viertel grösser.
export const Kachelkarte = ({ palette, t, kanton, gefuellt = [], isDarkMode, farbe = null, mini = false, teil = 'kachelkarte', aria = null, form = 'haus', kuerzelGross = false }) => {
  const h = React.createElement;
  const zelleB = KACHEL.b + KACHEL.abstand, zelleH = KACHEL.h + KACHEL.dach + KACHEL.abstand;
  const breite = 8 * zelleB;
  const hoehe = 6 * zelleH;
  const frucht = bereichFillColor('wohnen', isDarkMode) || palette.sage;
  const schrift = Math.ceil(textPx.xs * breite / INSTRUMENT_GROESSE.gross * (kuerzelGross ? 1.25 : 1) * 100) / 100;
  const wert = farbe || ((k) => gefuellt.includes(k) ? { fill: frucht, deck: 0.45 } : null);
  return h('svg', {
    viewBox: '0 0 ' + breite + ' ' + hoehe, width: '100%', 'data-teil': teil,
    ...(mini || !t ? { 'aria-hidden': 'true', focusable: 'false' } : { role: 'img', 'aria-label': aria || t('mietzinsSzene.karteAria', { liste: gefuellt.join(', '), kanton }) }),
    style: { display: 'block', maxWidth: (mini ? INSTRUMENT_GROESSE.klein * 1.3 : INSTRUMENT_GROESSE.gross) + 'px', height: 'auto' },
  },
    Object.entries(KACHELKARTE_LAGE).map(([k, [zeile, spalte]]) => {
      const f = wert(k);
      const voll = !!f;
      const ihr = k === kanton;
      const x = spalte * zelleB + 1, oben = zeile * zelleH + KACHEL.dach + 1;
      const g = kachelForm(form, x, oben, mini);
      // `umriss` (Waage, 30.11.2026): die Schalen tragen den Umriss in der Farbe von Säule und Balken, sonst verschwänden
      // die dunklen Stufen im dunklen Modus und es bliebe nur ein «T» stehen.
      const randFarbe = ihr ? palette.text : voll ? (g.umriss ? (f.rand || palette.mid) : (f.rand || f.fill)) : palette.border;
      const rand = { stroke: randFarbe, strokeWidth: ihr ? 2.5 : 1, strokeLinejoin: 'round' };
      // Wert auch in der Grösse (Stebler Studios 23.11.2026, «Wert in der Form zeigen»): bei den Formen ausser dem Haus
      // wächst die Gestalt mit der Stufe `f.s` (1–4), damit sie ohne Farbe und Legende lesbar ist (WCAG 1.4.1).
      // Das Kürzel bleibt gleich gross; ist die Gestalt kleiner, steht es in Textfarbe auf dem Grund.
      const mass = form !== 'haus' && voll && f.s ? STUFEN_MASS[f.s] || 1 : 1;
      const cx = x + KACHEL.b / 2, cy = oben + (KACHEL.h - KACHEL.dach) / 2;
      const zoom = mass < 1 ? { transform: 'translate(' + cx + ' ' + cy + ') scale(' + mass + ') translate(' + (-cx) + ' ' + (-cy) + ')' } : {};
      const klein = mass < 0.8;
      return h('g', { key: k, 'data-kanton': k, 'data-programm': !farbe ? (voll ? 'ja' : 'nein') : undefined, ...(ihr ? { 'data-ihr': 'ja' } : {}), ...(voll && f.s ? { 'data-stufe': f.s } : {}), 'aria-hidden': 'true' },
        h('g', zoom,
          h('path', { 'data-form': form, d: g.d, fill: voll ? f.fill : 'none', fillOpacity: voll ? (f.deck ?? 1) : 0, ...rand, ...(mass < 1 ? { vectorEffect: 'non-scaling-stroke' } : {}) }),
          g.ring && h('circle', { ...g.ring, fill: 'none', stroke: randFarbe, strokeWidth: 0.75, opacity: 0.7 }),
          g.griff && h('path', { d: g.griff, fill: 'none', stroke: voll ? (f.rand || palette.mid) : palette.border, strokeWidth: 1.5, strokeLinecap: 'round' })),
        !mini && h('text', { x: g.textX ?? x + KACHEL.b / 2, y: g.textY + schrift * 0.35, textAnchor: 'middle', fontSize: schrift,
          fill: voll && f.hellSchrift && !klein && !g.aussen ? palette.surface : voll || ihr ? palette.text : palette.mid }, k));
    }));
};

// ── Häuserzeile (Rangfolge) ─────────────────────────────────────────────────────────────────────────────────────────
// Alle Kantone als Häuser nebeneinander, so hoch wie ihr Wert, höchster links (Stebler Studios 20.11.2026: Leerwohnungen
// «in grün und nur in Rangfolge»). Ihr Kanton voll in der Wohnen-Farbe mit Rand, die anderen hell; der Schweizer Wert
// gestrichelt. `werte`: { KT: Zahl }. `mini`: ohne Namen und Linie, für die Kachel. Rein Bild, die Zahlen stehen daneben.
export const HaeuserRang = ({ palette, werte, kanton, ch = null, isDarkMode, mini = false, schreib = (n) => String(n), chText = '' }) => {
  const h = React.createElement;
  const reihe = Object.entries(werte).filter(([, n]) => Number.isFinite(n)).sort((a, b) => b[1] - a[1]);
  if (reihe.length === 0) return null;
  const max = Math.max(reihe[0][1], ch || 0) || 1;
  const gruen = bereichFillColor('wohnen', isDarkMode) || palette.sage;
  const n = reihe.length, sp = 10, b = 8, dach = 3;
  const hoch = mini ? 110 : 62, oben = mini ? 2 : 14, unten = mini ? 0 : 10;
  const breite = n * sp, boden = oben + hoch;
  const y = (v) => boden - Math.max(4, (v / max) * hoch);
  const linie = { vectorEffect: 'non-scaling-stroke' };
  // 13 px (Regel H) bei der grössten Breite, mit der die Zeile im Kapitel steht (zwei Hausbreiten, 512 px).
  const schrift = Math.ceil(textPx.xs * breite / (INSTRUMENT_GROESSE.gross * 2) * 100) / 100;
  return h('svg', {
    viewBox: '0 0 ' + breite + ' ' + (boden + unten), width: '100%', 'aria-hidden': 'true', focusable: 'false', 'data-teil': mini ? 'haeuser-rang-mini' : 'haeuser-rang',
    style: { display: 'block', maxWidth: (mini ? INSTRUMENT_GROESSE.klein * 1.75 : INSTRUMENT_GROESSE.gross * 2) + 'px', height: 'auto', overflow: 'visible' },
  },
    reihe.map(([k, v], i) => {
      const ihr = k === kanton, x = i * sp + (sp - b) / 2, yy = y(v);
      return h('g', { key: k, 'data-kanton': k, ...(ihr ? { 'data-ihr': 'ja' } : {}) },
        h('path', { d: 'M' + x + ' ' + boden + 'V' + (yy + dach) + 'L' + (x + b / 2) + ' ' + yy + 'L' + (x + b) + ' ' + (yy + dach) + 'V' + boden + 'Z',
          fill: gruen, fillOpacity: ihr ? 1 : 0.35, stroke: ihr ? palette.text : 'none', strokeWidth: 1.5, strokeLinejoin: 'round', ...linie }),
        !mini && h('text', { x: x + b / 2, y: boden + 8, textAnchor: 'middle', fontSize: schrift * 0.9, fontWeight: ihr ? 700 : 400, fill: ihr ? palette.text : palette.mid }, k),
        !mini && ihr && h('text', { 'data-teil': 'rang-ihr', x: Math.min(Math.max(x + b / 2, 18), breite - 18), y: yy - 3, textAnchor: 'middle', fontSize: schrift, fontWeight: 700, fill: palette.text,
          stroke: palette.surface, strokeWidth: 1.5, paintOrder: 'stroke' }, k + ' ' + schreib(v)));
    }),
    !mini && ch != null && h('line', { 'data-teil': 'rang-schweiz', x1: 0, x2: breite, y1: y(ch), y2: y(ch), stroke: palette.mid, strokeWidth: 1.5, strokeDasharray: '4 3', ...linie }),
    !mini && ch != null && chText && h('text', { x: breite, y: y(ch) - 2, textAnchor: 'end', fontSize: schrift, fill: palette.mid, stroke: palette.surface, strokeWidth: 1.5, paintOrder: 'stroke' }, chText),
    h('line', { x1: 0, x2: breite, y1: boden, y2: boden, stroke: palette.mid, strokeWidth: 1, ...linie }));
};

// ── Wegweiser «möglich ›» ───────────────────────────────────────────────────────────────────────────────────────────
// Das ganze Schild ist der Knopf (Stebler Studios 11.11.2026). Im Kapitel ins Werkzeug «Mietzins», im Werkzeug zur
// kantonalen Stelle. Nur unter der Grenze; sagt nie «Anspruch». `kurz`: «möglich ›», der Satz steht im aria-label.
export const MoeglichKnopf = ({ palette, t, onNavigate, url, kurz = false }) => {
  const h = React.createElement;
  const stil = {
    position: 'relative', display: 'inline-flex', alignItems: 'center', gap: space.xs + 'px', minHeight: '44px', maxWidth: '100%',
    padding: space.xs + 'px ' + (space.lg + space.xs) + 'px ' + space.xs + 'px ' + space.ms + 'px', textAlign: 'left', lineHeight: leading.tight, border: 'none', background: 'none', cursor: 'pointer',
    fontFamily: 'inherit', fontSize: text.sm, fontWeight: weight.semi, color: palette.surface, textDecoration: 'none',
  };
  const schild = h('svg', { key: 's', 'aria-hidden': 'true', viewBox: '0 0 100 44', preserveAspectRatio: 'none', style: { position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 0 } },
    h('path', { d: 'M0 0H92L100 22L92 44H0Z', fill: palette.skyDeep }));
  const inhalt = [schild,
    h(Icon, { key: 'i', name: ansichtIkon('mietzins'), size: 18, style: { position: 'relative', zIndex: 1 } }),
    h('span', { key: 't', style: { position: 'relative', zIndex: 1, whiteSpace: kurz ? 'nowrap' : undefined } }, kurz ? t('mietzinsSzene.ctaKurz') + ' ›' : t(onNavigate ? 'mietzinsSzene.cta' : 'mietzinsSzene.ctaStelle'))];
  const vorlesen = kurz ? { 'aria-label': t(onNavigate ? 'mietzinsSzene.cta' : 'mietzinsSzene.ctaStelle') } : {};
  const knopf = onNavigate
    ? h('button', { type: 'button', 'data-teil': 'mietzins-cta', ...vorlesen, onClick: () => onNavigate('mietzins'), style: stil }, inhalt)
    : url ? h(ExternerLink, { t, href: url, 'data-teil': 'mietzins-cta', ...vorlesen, style: stil }, inhalt) : null;
  if (!knopf) return null;
  return h('div', { 'data-teil': 'mietzins-wegweiser', style: { display: 'inline-flex', flexDirection: 'column', flex: '0 1 auto', minWidth: 0, animation: 'fadeIn ' + duration.slow + 'ms ' + ease } },
    knopf,
    h('span', { 'aria-hidden': 'true', style: { width: '2px', height: space.lg + 'px', marginLeft: space.lg + 'px', background: palette.text } }));
};
