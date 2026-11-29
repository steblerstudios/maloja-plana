import React from 'react';
import { INSTRUMENT_GROESSE } from '../../config/tokens.js';
import { TREPPE_STUFEN, FRISTWECHSEL_NACH } from './rechnung.js';

// Lebensbereich Ausbildung & Arbeit · die Bilder (Bauplan Lebensbereich; Szene «Treppenhaus», Stebler Studios 29.11.2026:
// «A Treppenhaus»; Runde 4/5: «a und b ist gut» — Meterstab mit allen Marken ohne Türrahmen, Sonne ohne Fenster).
// Rein Bild: Zahlen und Sätze stehen daneben (aria-hidden).
//   Meterstab  Frage A Lohn — vier Bereiche (BFS), Grenzen mit Betrag, Ihr Lohn als Füllung, Median, Branche, Mindestlohn
//   Treppe     Frage B Anstellung — eine Stufe je Dienstjahr, Absätze nach dem 1. und 9. Jahr (Fristwechsel OR 335c)
//   Sonne      Frage C Ferien — 12 Strahlen, bezogene grau
// `groesse`: 'gross' im Kapitel (Zuhause), 'klein' auf der Kachel der Übersicht (60 × 40 wie die anderen Kacheln).
// Jedes Bild steht auf einer Seite nur einmal (Wächter bauplanAusbildung.test.js).

const svgStil = (groesse, gross = INSTRUMENT_GROESSE.gross) => ({ width: '100%', maxWidth: (groesse === 'klein' ? INSTRUMENT_GROESSE.klein : gross) + 'px', height: 'auto', display: 'block', overflow: 'visible' });

// Beschriftungen, die sich nicht überlappen sollen: je Seite der Reihe nach (Wichtigstes zuerst) setzen, was mindestens
// `abstand` Einheiten von allem schon Gesetzten entfernt ist. Was nicht passt, fällt weg (der Strich bleibt).
const ohneUeberlappung = (marken, abstand) => {
  const gesetzt = [];
  return marken.filter((m) => {
    if (gesetzt.some((y) => Math.abs(y - m.y) < abstand)) return false;
    gesetzt.push(m.y);
    return true;
  });
};

// ── Meterstab ───────────────────────────────────────────────────────────────────────────────────────────────────────
// Senkrecht, zehn Glieder, lineare Skala in Franken von `scaleMin` (unten) bis `scaleMax` (oben), dieselbe feste Skala wie
// der Lohnvergleich (data/lohnEinordnung.js). Gross (Runde 4, Stebler Studios 29.11.2026, «so viel mehr darstellen»):
//   – vier Bereiche als Farbstufen am Stab: unteres Zehntel · unterer Bereich · oberer Bereich · oberes Zehntel (LSE, BFS)
//   – links jeder Bereich mit seinen Beträgen («bis 4’635», «4’635–7’024» …), rechts die Grenzstriche und der Median als
//     Punkt, gefärbt nach der Lage (sage darüber, gold darunter)
//   – links Ihr Lohn als Füllung mit Betrag (auf 100 % gerechnet), die Namen der Bereiche, der Mindestlohn «!»
//   – quer gestrichelt der Median der gewählten Branche
// `beschriftung` (aus zuhause.jsx, übersetzt): { zonen: [4], sie, auf100, median, mindestlohn, branche }, Beträge in `betraege`.
// Klein (Kachel): nur Stab, Füllung und Median-Punkt. Ohne vergleichbaren Lohn (`state` null): gestrichelt, nichts gefüllt.
export const Meterstab = ({ palette, state = null, groesse = 'gross', fillColor, brancheLohn = null, referenz = null, beschriftung = null, betrag = (n) => String(n) }) => {
  const h = React.createElement;
  const klein = groesse === 'klein';
  const fill = fillColor || palette.sand;
  const G = klein ? { w: 60, h: 40, x: 26, b: 8, y0: 38, y1: 2, punktX: 40, r: 5 } : { w: 300, h: 300, x: 118, b: 28, y0: 290, y1: 12, punktX: 154, r: 7 };
  const min = state?.scaleMin ?? 0, max = state?.scaleMax ?? 1;
  const y = (v) => G.y0 - (Math.max(min, Math.min(max, v)) - min) / (max - min) * (G.y0 - G.y1);
  const glieder = 10, gh = (G.y0 - G.y1) / glieder;
  const kinder = [];
  // Bereiche (nur gross und mit Lohn): Tönung aus der Textfarbe, damit sie in hell und dunkel trägt.
  const p10 = referenz?.p10, p90 = referenz?.p90;
  if (!klein && state && p10 && p90) {
    const grenzen = [min, p10, state.median, p90, max];
    [0.16, 0.10, 0.055, 0.03].forEach((alpha, i) => kinder.push(h('rect', { key: 'z' + i, 'data-bereich': i, x: G.x, y: y(grenzen[i + 1]), width: G.b, height: y(grenzen[i]) - y(grenzen[i + 1]), fill: palette.text, opacity: alpha })));
  }
  if (state) {
    const yl = y(state.incomeVergleich);
    kinder.push(h('rect', { key: 'fuell', 'data-teil': 'meterstab-fuellung', x: G.x, y: yl, width: G.b, height: G.y0 - yl, fill, opacity: 0.9 }));
  }
  for (let i = 0; i < glieder; i++) {
    const gy = G.y0 - gh * (i + 1);
    kinder.push(h('rect', { key: 'g' + i, x: G.x, y: gy, width: G.b, height: gh, fill: 'none', stroke: state ? palette.mid : palette.border, strokeWidth: klein ? 0.5 : 1, strokeDasharray: state ? undefined : (klein ? '1.5 1.5' : '3 3') }));
    if (!klein && state) for (let k = 1; k < 5; k++) kinder.push(h('line', { key: 'g' + i + 't' + k, x1: G.x, x2: G.x + (k === 2 ? 10 : 6), y1: gy + gh * k / 5, y2: gy + gh * k / 5, stroke: palette.mid, strokeWidth: 0.8 }));
  }
  if (state) {
    if (brancheLohn && brancheLohn < max) kinder.push(h('line', { key: 'branche', 'data-teil': 'meterstab-branche', x1: G.x - 6, x2: G.x + G.b + 6, y1: y(brancheLohn), y2: y(brancheLohn), stroke: palette.text, strokeWidth: klein ? 1 : 2, strokeDasharray: klein ? undefined : '4 2' }));
    // A11y-Prüfung 29.11.2026: die dunklen Varianten halten 3:1 als Grafik (gold hell nur 2,19:1).
    const punkt = state.rel === 'above' ? (palette.sageDeep || palette.sage) : state.rel === 'below' ? (palette.goldDeep || palette.gold) : palette.mid;
    kinder.push(h('circle', { key: 'median', 'data-teil': 'meterstab-median', cx: G.punktX, cy: y(state.median), r: G.r, fill: punkt, stroke: palette.surface, strokeWidth: 2 }));
    if (!klein && state.mindestlohn && state.mindestlohn.monat < max) {
      kinder.push(h('text', { key: 'ml', 'data-teil': 'meterstab-mindestlohn', x: G.x - 10, y: y(state.mindestlohn.monat) + 7, textAnchor: 'middle', fontSize: 20, fontWeight: 700,
        fill: state.mlBreached ? (palette.roseDeep || palette.rose) : palette.text, stroke: palette.surface, strokeWidth: 3, paintOrder: 'stroke fill' }, '!'));
    }
  }
  // Beschriftungen (gross, mit Lohn). Links: Ihr Lohn, Mindestlohn, Bereichsnamen. Rechts: Median, Branche, P90, P10.
  if (!klein && state && beschriftung) {
    const b = beschriftung;
    const schrift = (teil, s, x, yy, anker, farbe, fett = false, gr = 14) => h('text', { key: 'b-' + teil, 'data-beschriftung': teil, x, y: yy, textAnchor: anker, fontSize: gr, fontWeight: fett ? 600 : 400, fill: farbe }, s);
    const links = [{ teil: 'sie', y: y(state.incomeVergleich) }];
    if (state.mindestlohn && state.mindestlohn.monat < max) links.push({ teil: 'mindestlohn', y: y(state.mindestlohn.monat) });
    const grenzen = [min, p10, state.median, p90, max];
    // Der untere Bereich reicht bis zum Median, wo meist auch Ihr Lohn steht: seinen Namen weiter unten setzen (29.11.2026,
    // grössere Schrift), damit beide Platz haben.
    const lage = [0.5, 0.3, 0.5, 0.5];
    b.zonen.forEach((_, i) => links.push({ teil: 'zone' + i, y: y(grenzen[i] + (grenzen[i + 1] - grenzen[i]) * lage[i]), i }));
    for (const m of ohneUeberlappung(links, 36)) {
      if (m.teil === 'sie') {
        kinder.push(schrift('sie', b.sie + ' ' + betrag(state.incomeVergleich), G.x - 10, m.y + 5, 'end', palette.text, true, 16));
        kinder.push(schrift('sie-100', b.auf100, G.x - 10, m.y + 21, 'end', palette.mid, false, 12));
      } else if (m.teil === 'mindestlohn') kinder.push(schrift('mindestlohn', b.mindestlohn, G.x - 24, m.y + 5, 'end', palette.mid, false, 13));
      else {
        // Bereich mit seinen Beträgen darunter (Stebler Studios 29.11.2026: «bei den oberen Zehntel, unterer Bereich gerne noch Zahlen dazu»).
        kinder.push(schrift(m.teil, b.zonen[m.i], G.x - 10, m.y, 'end', palette.mid, false, 13));
        if (b.spannen) kinder.push(schrift(m.teil + '-betrag', b.spannen[m.i], G.x - 10, m.y + 16, 'end', palette.text, false, 14));
      }
    }
    const rechts = [{ teil: 'median', y: y(state.median) - 8 }];
    if (brancheLohn && brancheLohn < max) rechts.push({ teil: 'branche', y: y(brancheLohn) + 14 });
    for (const m of ohneUeberlappung(rechts, 20)) {
      if (m.teil === 'median') kinder.push(schrift('median', b.median + ' ' + betrag(state.median), G.punktX + 12, m.y, 'start', palette.text, true, 15));
      else if (m.teil === 'branche') kinder.push(schrift('branche', b.branche + ' ' + betrag(brancheLohn), G.punktX + 12, m.y, 'start', palette.mid));
    }
    for (const g of [p10, p90]) kinder.push(h('line', { key: 'grenze' + g, x1: G.x + G.b, x2: G.x + G.b + 5, y1: y(g), y2: y(g), stroke: palette.mid, strokeWidth: 1.5 }));
  }
  return h('svg', { viewBox: '0 0 ' + G.w + ' ' + G.h, 'aria-hidden': 'true', 'data-teil': 'meterstab', 'data-groesse': groesse, 'data-leer': state ? 'nein' : 'ja', style: svgStil(groesse, 300) }, ...kinder);
};

// ── Treppe ──────────────────────────────────────────────────────────────────────────────────────────────────────────
// Zehn Stufen von links unten nach rechts oben; die Stufen nach dem 1. und 9. Dienstjahr sind breiter (Absatz = die Frist
// wechselt). Erreichte Stufen gefüllt, die heutige satt mit einem Punkt darauf, kommende gestrichelt. Ohne Stellenantritt
// (`lage` null): alle gestrichelt.
export const Treppe = ({ palette, lage = null, groesse = 'gross', fillColor }) => {
  const h = React.createElement;
  const klein = groesse === 'klein';
  const fill = fillColor || palette.sand;
  const G = klein ? { w: 60, h: 40, x0: 6, boden: 38, sh: 3.4, sb: 4, ab: 8, r: 3 } : { w: 200, h: 150, x0: 10, boden: 146, sh: 13, sb: 15, ab: 30, r: 6 };
  const kinder = [];
  let x = G.x0, punkt = null;
  for (let i = 1; i <= TREPPE_STUFEN; i++) {
    const absatz = FRISTWECHSEL_NACH.includes(i);
    const w = absatz ? G.ab : G.sb;
    const erreicht = !!lage && i <= lage.stufe;
    const heute = !!lage && i === lage.stufe;
    kinder.push(h('rect', {
      key: 's' + i, 'data-stufe': i, 'data-erreicht': erreicht ? 'ja' : 'nein', ...(absatz ? { 'data-absatz': i } : {}),
      x, y: G.boden - G.sh * i, width: w, height: G.sh * i,
      fill: erreicht ? fill : 'none', opacity: erreicht && !heute ? 0.7 : 1,
      stroke: erreicht ? fill : palette.mid, strokeWidth: klein ? 0.6 : 1.2, strokeDasharray: erreicht ? undefined : (klein ? '1.5 1.5' : '3 3'),
    }));
    if (heute) punkt = { cx: x + w / 2, cy: G.boden - G.sh * i - G.r - 1 };
    x += w;
  }
  if (punkt) kinder.push(h('circle', { key: 'heute', 'data-teil': 'treppe-heute', ...punkt, r: G.r, fill: palette.text, stroke: palette.surface, strokeWidth: klein ? 1 : 2 }));
  return h('svg', { viewBox: '0 0 ' + G.w + ' ' + G.h, 'aria-hidden': 'true', 'data-teil': 'treppe', 'data-groesse': groesse, 'data-leer': lage ? 'nein' : 'ja', style: svgStil(groesse) }, ...kinder);
};

// ── Sonne ───────────────────────────────────────────────────────────────────────────────────────────────────────────
// Die Sonne der Ferien gross (Runde 4: «die sonne darf so sein aber ohne das fenster ringsherum»; Runde 6, Stebler Studios
// 29.11.2026: «25 striche oder?»): ein Strahl je Ferientag im Jahr (gerundet, höchstens 40), bezogene grau, von oben im
// Uhrzeigersinn. Ohne erfassten Bezug bleiben alle Strahlen hell; ohne Anspruch (`ferien` null) zwölf graue, gestrichelt.
// Die Kachel der Übersicht behält ihre 12 Strahlen (klein wären 25 nicht mehr lesbar).
const STRAHLEN_HOECHSTENS = 40;
export const Sonne = ({ palette, ferien = null, farbe }) => {
  const h = React.createElement;
  const gold = farbe || palette.gold || palette.sand;
  const anzahl = ferien ? Math.max(1, Math.min(STRAHLEN_HOECHSTENS, Math.round(ferien.jahr))) : 12;
  const grau = ferien?.bezogen == null ? 0 : Math.max(0, Math.min(anzahl, Math.round(ferien.bezogen)));
  const cx = 70, cy = 70, r = 24;
  const breite = anzahl > 30 ? 3 : anzahl > 16 ? 4 : 6;
  const strahlen = Array.from({ length: anzahl }, (_, i) => {
    const w = -Math.PI / 2 + i * 2 * Math.PI / anzahl, c = Math.cos(w), s = Math.sin(w), bezogen = i < grau;
    // Bezogene Strahlen grau UND kürzer (A11y-Prüfung 29.11.2026: nicht nur über die Farbe).
    const lang_ = bezogen ? 18 : 34;
    return h('line', { key: 's' + i, 'data-strahl': i, 'data-bezogen': bezogen ? 'ja' : 'nein', x1: cx + (r + 8) * c, y1: cy + (r + 8) * s, x2: cx + (r + lang_) * c, y2: cy + (r + lang_) * s,
      stroke: !ferien || bezogen ? palette.border : gold, strokeWidth: breite, strokeLinecap: 'round', strokeDasharray: ferien ? undefined : '3 4' });
  });
  return h('svg', { viewBox: '0 0 140 140', 'aria-hidden': 'true', 'data-teil': 'sonne', 'data-leer': ferien ? 'nein' : 'ja', 'data-strahlen': anzahl, style: svgStil('gross', 160) },
    ...strahlen,
    h('circle', { cx, cy, r, fill: ferien ? gold : 'none', stroke: ferien ? gold : palette.border, strokeWidth: 2, strokeDasharray: ferien ? undefined : '3 3' }));
};

// ── Jahreskalender ──────────────────────────────────────────────────────────────────────────────────────────────────
// Die Feiertage als Bild (Stebler Studios 30.11.2026, Skizze «Feiertage · Wandkalender» → «J1 Jahreskalender»): ein
// Wandkalender mit Spirale, zwölf Monate in drei Spalten, jeder Feiertag ein Punkt an seinem Tag (links Monatsanfang, rechts
// Monatsende). Vergangene Monate blass; vergangene Feiertage grau UND kleiner, kommende gefüllt, der nächste zusätzlich
// umrandet (nicht nur über die Farbe). Bewusst kein blaues Kalenderblatt: das bleibt den Fristen vorbehalten.
// `tage`: [{ k, iso }] (iso leer = Datum unbekannt, kein Punkt), `heuteIso`, `naechster` (Schlüssel), `locale` für die
// Monatsnamen. Beschriftung 13 Einheiten bei höchstens 300 px Breite (Mindestschrift). Rein Bild (aria-hidden): Zahl, Liste und Daten stehen daneben.
const MONATS_TAGE = (jahr, m) => new Date(Date.UTC(jahr, m, 0)).getUTCDate();
export const Jahreskalender = ({ palette, tage = [], heuteIso = '', naechster = null, jahr, locale = 'de-CH', farbe }) => {
  const h = React.createElement;
  const gold = farbe || palette.gold || palette.sand;
  const heuteMonat = heuteIso ? Number(heuteIso.slice(0, 4)) === jahr ? Number(heuteIso.slice(5, 7)) : (Number(heuteIso.slice(0, 4)) > jahr ? 13 : 0) : 0;
  const kinder = [
    h('rect', { key: 'blatt', x: 10, y: 18, width: 280, height: 226, rx: 6, fill: palette.surface || palette.bg, stroke: palette.border, strokeWidth: 1.5 }),
    ...Array.from({ length: 14 }, (_, i) => h('circle', { key: 'r' + i, cx: 24 + i * 19.3, cy: 18, r: 4, fill: 'none', stroke: palette.mid, strokeWidth: 2 })),
    h('text', { key: 'jahr', x: 150, y: 42, textAnchor: 'middle', fontSize: 13, fontWeight: 700, fill: palette.text }, String(jahr)),
  ];
  for (let m = 1; m <= 12; m++) {
    const c = (m - 1) % 3, z = Math.floor((m - 1) / 3), x = 22 + c * 90, y = 52 + z * 47, w = 78;
    const mVorbei = m < heuteMonat;
    const name = new Date(Date.UTC(jahr, m - 1, 15)).toLocaleDateString(locale, { month: 'short', timeZone: 'UTC' }).replace('.', '').toUpperCase();
    kinder.push(
      h('rect', { key: 'm' + m, 'data-monat': m, 'data-vorbei': mVorbei ? 'ja' : 'nein', x, y, width: w, height: 40, rx: 4, fill: mVorbei ? palette.bg : gold, opacity: mVorbei ? 0.6 : 0.18 }),
      h('text', { key: 'mt' + m, x: x + 6, y: y + 15, fontSize: 13, fontWeight: 700, fill: mVorbei ? palette.mid : palette.text }, name),
      h('line', { key: 'ml' + m, x1: x + 6, x2: x + w - 6, y1: y + 30, y2: y + 30, stroke: palette.border, strokeWidth: 2 }));
    // Feiertage an aufeinanderfolgenden Tagen (Weihnachten und Stephanstag, Karfreitag und Ostermontag) lägen übereinander:
    // dann rückt der spätere Punkt so weit nach rechts, dass beide ganz zu sehen sind (Reihenfolge bleibt, Lage ungefähr).
    let zuletzt = -Infinity;
    tage.filter((d) => d.iso && Number(d.iso.slice(0, 4)) === jahr && Number(d.iso.slice(5, 7)) === m)
      .sort((a, b) => (a.iso < b.iso ? -1 : 1)).forEach((d) => {
        const tag = Number(d.iso.slice(8, 10));
        const px = Math.max(x + 6 + (tag - 1) / (MONATS_TAGE(jahr, m) - 1) * (w - 12), zuletzt + 13);
        zuletzt = px;
        const vorbei = !!heuteIso && d.iso < heuteIso;
        const ist = d.k === naechster;
        // Vergangene grau (mid, damit sie auch dunkel sichtbar bleiben) und kleiner; der nächste mit Ring in der Textfarbe.
        kinder.push(h('circle', { key: 'p' + d.k, 'data-punkt': d.k, 'data-vorbei': vorbei ? 'ja' : 'nein', ...(ist ? { 'data-naechster': 'ja' } : {}),
          cx: px, cy: y + 30, r: vorbei ? 4 : 5.5, fill: vorbei ? palette.mid : gold, stroke: ist ? palette.text : 'none', strokeWidth: ist ? 2.5 : 0 }));
      });
  }
  return h('svg', { viewBox: '0 0 300 250', 'aria-hidden': 'true', 'data-teil': 'jahreskalender', style: svgStil('gross', 300) }, ...kinder);
};
