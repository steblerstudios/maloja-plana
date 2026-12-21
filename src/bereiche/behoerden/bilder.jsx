import React from 'react';
import { INSTRUMENT_GROESSE } from '../../config/tokens.js';
import { blattDatum, kalenderblattFarbe, BAND_ALPHA } from '../../components/Kalenderblatt.jsx';
import { Icons } from '../../IconKern.jsx';

// Lebensbereich Behörden · die Bilder (Bauplan Lebensbereich; Szene «Gemeindehaus», Stebler Studios 21.11.2026:
// «jetzt für das kapitel nehmen wir das gemeinde haus»). Rein Bild: Zahlen und Sätze stehen daneben (aria-hidden).
//   (Anschlagbrett) Frage A Steuerfrist — seit 28.11.2026 hängt das Kalenderblatt über der Tür des Gemeindehauses
//   Gemeindehaus    Frage B Behördengänge — ein Fenster je Gang, erledigte hell (gross, mittel, klein 64 für die Kachel)
//   Wegweiser       Frage C Leistungen — der Kompass auf dem Pfosten, die Nadel zeigt wie in der Übersicht
// Jedes Bild steht auf einer Seite nur einmal (Wächter bauplanBehoerden.test.js).

const linie = { vectorEffect: 'non-scaling-stroke' };

// ── Gemeindehaus ────────────────────────────────────────────────────────────────────────────────────────────────────
// Satteldach mit Türmchen und Uhr, Tür in der Behörden-Farbe. Fenster: drei oben, darunter links und rechts der Tür je eines.
// Erledigte Gänge sind hell (Sand, wie die Kästchen der früheren Kachel).
//   klein (Kachel): `erledigt` füllt die Fenster der Reihe nach, reines Bild.
//   im Kapitel (Stebler Studios 23.11.2026, zweite Runde «Ja, so bauen»): `fenster` = je Gang { an, label }; jedes Fenster
//   gehört zu seinem Gang und lässt sich antippen (`onWaehle`), das gewählte (`aktiv`) ist dick umrandet.
// Raster (Stebler Studios 28.11.2026, Skizze _werkbank/entwuerfe/behoerden-anschlagkasten.html, «vorerst so bauen»): im Kapitel
// drei Spalten (Mitte 53 · 105 · 157), Fenster 28 × 28; oben drei Fenster, in der Mitte über der Tür das Kalenderblatt der
// Steuerfrist (`kalender`, an der Stelle der Hausnummer), unten links und rechts der Tür je ein Fenster. Das Anschlagbrett
// daneben fällt weg. Die Kachel (klein 64) behält das alte, niedrigere Haus.
const FENSTER = [[30, 72], [72, 72], [114, 72], [30, 112], [114, 112]];
const ALT = {
  viewBox: '0 -10 170 172', mitte: 85, turm: { x: 75, y: 4, w: 20, h: 26, dach: 'M71 4 L85 -8 L99 4 Z', uhr: [85, 17, 5] },
  dach: 'M8 58 L85 22 L162 58 Z', haus: { x: 16, y: 58, w: 138, h: 102 }, fenster: FENSTER, fw: 26, fh: 24,
  tuer: { klein: 'M73 160 L73 124 Q85 110 97 124 L97 160 Z', gross: 'M66 160 L66 128 Q85 102 104 128 L104 160 Z' },
  nameTuer: 140, nameUeber: { y: 100, breite: 128 }, treffer: { x: 62, y: 104, w: 46, h: 56 },
};
const RASTER = {
  viewBox: '0 -12 210 204', mitte: 105, turm: { x: 94, y: 0, w: 22, h: 30, dach: 'M90 0 L105 -11 L120 0 Z', uhr: [105, 14, 5.5] },
  dach: 'M6 62 L105 20 L204 62 Z', haus: { x: 16, y: 62, w: 178, h: 128 }, fenster: [[39, 74], [91, 74], [143, 74], [39, 152], [143, 152]], fw: 28, fh: 28,
  tuer: { gross: 'M86 190 L86 160 Q105 136 124 160 L124 190 Z' },
  // Zu lange Namen stehen im Giebel (über der Tür hängt das Kalenderblatt).
  nameTuer: 174, nameUeber: { y: 54, breite: 84 }, treffer: { x: 82, y: 143, w: 46, h: 47 },
  kalender: { x: 91, y: 110, w: 28, h: 28 },
};
// Der Gemeindename in der Tür: 32 Einheiten Breite. Erst eine Zeile (bis Schrift 10), sonst zwei Zeilen an Bindestrich
// oder Leerzeichen; unter Schrift 6 passt er nicht (dann steht er über der Tür, Gemeindehaus).
const TUER_BREITE = 32;
const passt = (zeilen) => Math.min(10, Math.floor(TUER_BREITE / (Math.max(...zeilen.map((z) => z.length)) * 0.58) * 10) / 10);
export const namenZeilen = (name) => {
  const s = String(name || '').trim();
  if (!s) return null;
  const eine = passt([s]);
  if (eine >= 8 || !/[\s-]/.test(s.slice(1, -1))) return eine >= 6 ? { zeilen: [s], groesse: eine } : null;
  let best = null;
  for (let i = 1; i < s.length - 1; i += 1) {
    if (s[i] !== ' ' && s[i] !== '-') continue;
    const zeilen = [s.slice(0, s[i] === '-' ? i + 1 : i), s.slice(i + 1)];
    const g = passt(zeilen);
    if (!best || g > best.groesse) best = { zeilen, groesse: g };
  }
  const sieger = best && best.groesse > eine ? best : { zeilen: [s], groesse: eine };
  return sieger.groesse >= 6 ? sieger : null;
};
// Schrift auf der Tür: hell oder dunkel nach der Helligkeit der Türfarbe (beide Modi lesbar).
const helligkeit = (hex) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
  if (!m) return 0;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const schriftAuf = (farbe) => (helligkeit(farbe) > 0.18 ? '#1F2023' : '#FFFFFF');
//   Tür (Stebler Studios 23.11.2026, «3 klingt gut»): die eigene Gemeinde. `gemeinde` = Name über der Tür (nur eindeutig,
//   sonst null), `onTuer` macht die Tür antippbar, `tuerAktiv` umrandet sie, `tuerLabel` ist ihr Vorlesename.
//   Der Name schrumpft bei langen Namen, damit er zwischen die Fensterreihen passt (128 Einheiten Platz).
export const Gemeindehaus = ({ palette, erledigt = 0, total = 5, farbe, groesse = 'gross', fenster = null, aktiv = null, onWaehle = null, label = '', gemeinde = null, onTuer = null, tuerAktiv = false, tuerLabel = '', kalender = null }) => {
  const h = React.createElement;
  const klein = groesse === 'klein';
  const G = klein ? ALT : RASTER;
  const strich = klein ? 3 : 1.5;
  const tuer = farbe || palette.mid;
  const licht = palette.sand || palette.gold;
  const n = fenster ? fenster.length : total;
  const plaetze = G.fenster.slice(0, Math.max(0, Math.min(n, G.fenster.length)));
  const tippbar = !!(fenster && onWaehle);
  const an = (i) => (fenster ? !!fenster[i]?.an : i < erledigt);
  const { turm, haus } = G;
  // Kalenderblatt über der Tür (nur im Kapitel, nur mit gültigem Datum): Gestalt wie components/Kalenderblatt.jsx —
  // Kante und Rahmen in `sky` (vorbei `rose`), Band in derselben Farbe mit Alpha 55, Tag gross. Ohne Monat im Band: bei
  // 240 px Spalte wäre er rund 6 px gross (Mindestschrift 13 px, querschnittGestaltung); der Monat steht ausgeschrieben
  // unter dem Haus («31. März 2027») und im Vorlesenamen des Blatts.
  // Gewählt (`aktiv`): derselbe Rahmen, dicker — das Blatt bleibt blau bzw. rot. `kalender`: { iso, vorbei, aktiv, label, onWaehle }.
  const kd = !klein && kalender ? blattDatum(kalender.iso) : null;
  const blatt = kd && (() => {
    const k = G.kalender;
    const kf = kalenderblattFarbe(palette, !!kalender.vorbei);
    return h('g', { key: 'kalender', 'data-teil': 'kalenderblatt', 'data-zustand': kalender.vorbei ? 'vorbei' : 'offen', 'aria-hidden': 'true', style: { pointerEvents: 'none' } },
      h('rect', { x: k.x, y: k.y, width: k.w, height: k.h, rx: 3, fill: palette.surface, stroke: kf, strokeWidth: kalender.aktiv ? 3 : 1.5, ...linie }),
      h('rect', { x: k.x, y: k.y, width: k.w, height: 3, fill: kf }),
      h('rect', { x: k.x, y: k.y + 3, width: k.w, height: 7, fill: kf + BAND_ALPHA }),
      h('text', { x: G.mitte, y: k.y + 24, textAnchor: 'middle', fill: palette.text, fontSize: 13, fontWeight: 700, style: { fontVariantNumeric: 'tabular-nums' } }, String(kd.getDate())));
  })();
  return h('svg', {
    viewBox: G.viewBox, width: '100%', focusable: 'false', 'data-teil': 'gemeindehaus', 'data-erledigt': fenster ? fenster.filter((f) => f.an).length : erledigt,
    ...(tippbar ? { role: 'group', 'aria-label': label } : { 'aria-hidden': 'true' }),
    style: { display: 'block', maxWidth: INSTRUMENT_GROESSE[groesse] + 'px', height: 'auto', overflow: 'visible' },
  },
    // Türmchen mit Uhr
    h('rect', { x: turm.x, y: turm.y, width: turm.w, height: turm.h, fill: 'none', stroke: palette.text, strokeWidth: strich, ...linie }),
    h('path', { d: turm.dach, fill: 'none', stroke: palette.text, strokeWidth: strich, strokeLinejoin: 'round', ...linie }),
    !klein && h('circle', { cx: turm.uhr[0], cy: turm.uhr[1], r: turm.uhr[2], fill: 'none', stroke: palette.text, strokeWidth: 1, ...linie }),
    // Dach und Haus
    h('path', { d: G.dach, fill: palette.surface, stroke: palette.text, strokeWidth: strich, strokeLinejoin: 'round', ...linie }),
    h('rect', { x: haus.x, y: haus.y, width: haus.w, height: haus.h, fill: 'none', stroke: palette.text, strokeWidth: strich, ...linie }),
    // Erledigt: Sand gefüllt UND dunkel umrandet — Sand allein hat hell nur 2,3:1 gegen die Fläche (A11y-Prüfung
    // 23.11.2026, WCAG 1.4.11). Im Kapitel liegt über jedem Fenster eine unsichtbare Trefferfläche von 40 Einheiten
    // (bei 190 px Spalte rund 36 px, mit dem Abstand dazwischen über 44 px Raster), damit das Antippen nicht am Fenster hängt.
    ...plaetze.flatMap(([x, y], i) => {
      const zeichen = h('rect', {
        key: 'f' + i, x, y, width: G.fw, height: G.fh, rx: 2,
        fill: an(i) ? licht : palette.surface,
        stroke: aktiv === i ? palette.text : an(i) ? palette.text : palette.mid,
        strokeWidth: aktiv === i ? 3 : klein ? 2.5 : 1.5, ...linie,
        ...(tippbar ? { 'aria-hidden': 'true', style: { pointerEvents: 'none' } } : { 'data-fenster': i, 'data-an': an(i) ? 'ja' : 'nein' }),
      });
      // Icon des Gangs im Fenster (Stebler Studios 23.11.2026, «vlt die icons in den fenstern»): `fenster[i].ikon` aus dem
      // Register (IconKern/IconSystem), als eigenes SVG in der Fensterfläche, Farbe wie der Stand des Fensters.
      const ikonFn = fenster && fenster[i]?.ikon ? Icons[fenster[i].ikon] : null;
      const ikon = ikonFn && React.cloneElement(ikonFn(), {
        key: 'i' + i, 'data-fenster-ikon': fenster[i].ikon, x: x + (G.fw - 16) / 2, y: y + (G.fh - 16) / 2, width: 16, height: 16,
        color: an(i) ? palette.text : palette.mid, style: { pointerEvents: 'none' },
      });
      if (!tippbar) return [zeichen, ikon].filter(Boolean);
      return [zeichen, ikon, h('rect', {
        key: 't' + i, 'data-fenster': i, 'data-an': an(i) ? 'ja' : 'nein', x: x - 6, y: y - 6, width: G.fw + 12, height: G.fh + 6, rx: 4,
        fill: 'transparent', stroke: 'none', pointerEvents: 'all',
        role: 'button', tabIndex: 0, 'aria-label': fenster[i].label, 'aria-pressed': aktiv === i ? 'true' : 'false',
        style: { cursor: 'pointer' },
        onClick: () => onWaehle(i),
        onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onWaehle(i); } },
      })];
    }),
    // Tür: im Kapitel breiter (38 Einheiten), damit der Gemeindename darin Platz hat (Stebler Studios 23.11.2026, «der Name
    // der Gemeinde in der Tür»); in der Kachel wie bisher schmal.
    h('path', { 'data-teil': 'gemeindehaus-tuer', d: klein ? G.tuer.klein : G.tuer.gross, fill: tuer,
      ...(tuerAktiv ? { stroke: palette.text, strokeWidth: 3, ...linie } : {}) }),
    blatt,
    // Trefferfläche des Kalenderblatts: zwischen der oberen Fensterreihe und der Tür.
    blatt && kalender.onWaehle && h('rect', {
      'data-teil': 'kalender-treffer', x: G.kalender.x - 7, y: G.kalender.y - 2, width: G.kalender.w + 14, height: G.kalender.h + 5, rx: 4,
      fill: 'transparent', stroke: 'none', pointerEvents: 'all',
      role: 'button', tabIndex: 0, 'aria-label': kalender.label, 'aria-pressed': kalender.aktiv ? 'true' : 'false', style: { cursor: 'pointer' },
      onClick: () => kalender.onWaehle(),
      onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kalender.onWaehle(); } },
    }),
    !klein && gemeinde && (() => {
      const z = namenZeilen(gemeinde);
      // Zu lang für die Tür: im Giebel, Schrift höchstens 10.
      if (!z) {
        return h('text', { 'data-teil': 'gemeinde-name', 'data-ort': 'ueber', 'aria-hidden': 'true', x: G.mitte, y: G.nameUeber.y, textAnchor: 'middle', fill: palette.text,
          fontSize: Math.min(10, Math.floor(G.nameUeber.breite / (String(gemeinde).length * 0.58) * 10) / 10), fontWeight: 600 }, gemeinde);
      }
      const mitte = G.nameTuer - (z.zeilen.length - 1) * z.groesse * 0.6;
      return h('text', { 'data-teil': 'gemeinde-name', 'data-ort': 'tuer', 'aria-hidden': 'true', x: G.mitte, y: mitte, textAnchor: 'middle', fill: schriftAuf(tuer), fontSize: z.groesse, fontWeight: 600 },
        z.zeilen.map((zeile, i) => h('tspan', { key: i, x: G.mitte, dy: i === 0 ? 0 : z.groesse * 1.2 }, zeile)));
    })(),
    !klein && onTuer && h('rect', {
      'data-teil': 'tuer-treffer', x: G.treffer.x, y: G.treffer.y, width: G.treffer.w, height: G.treffer.h, rx: 4, fill: 'transparent', stroke: 'none', pointerEvents: 'all',
      role: 'button', tabIndex: 0, 'aria-label': tuerLabel, 'aria-pressed': tuerAktiv ? 'true' : 'false', style: { cursor: 'pointer' },
      onClick: () => onTuer(),
      onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTuer(); } },
    }));
};

// ── Wegweiser mit Kompass ───────────────────────────────────────────────────────────────────────────────────────────
// Pfosten, Schild nach rechts (die Richtung zu den Leistungen); der Kompass sitzt als Scheibe auf dem Schild (Stebler Studios
// 28.11.2026, «der Kompass darf gerne auf das Schild»; vorher eine Kugel über dem Pfosten). Die Nadel wie in der Übersicht
// (components/LeistungsKompass.jsx): Spitze nach Norden bei gefundenen Leistungen, sonst nach Süden; ohne Einkommen ruht sie.
// `breite`: 84 in der schmalen Fassung, im Kapitel grösser (Bilder gross wie Wohnen).
export const Wegweiser = ({ palette, kompass, farbe, breite = 84 }) => {
  const h = React.createElement;
  const { state = 'idle', bearing = 0 } = kompass || {};
  const spitze = state === 'found' ? palette.sage : state === 'none' ? (palette.sky || palette.mid) : palette.mid;
  const schild = farbe || palette.mid;
  const [cx, cy] = [34, 72];
  return h('svg', {
    viewBox: '0 0 96 150', width: breite, 'aria-hidden': 'true', focusable: 'false', 'data-teil': 'wegweiser', 'data-kompass': state,
    style: { display: 'block', height: 'auto', overflow: 'visible' },
  },
    h('line', { x1: 32, y1: 72, x2: 32, y2: 150, stroke: palette.mid, strokeWidth: 3 }),
    h('path', { d: 'M4 54 L72 54 L90 72 L72 90 L4 90 Z', fill: schild }),
    h('circle', { cx, cy, r: 14, fill: palette.surface, stroke: palette.text, strokeWidth: 1, ...linie }),
    h('g', { 'data-teil': 'kompass-nadel', transform: 'rotate(' + bearing + ' ' + cx + ' ' + cy + ')' },
      h('path', { d: 'M34 61 L37.5 72 L30.5 72 Z', fill: spitze, opacity: state === 'idle' || state === 'laden' ? 0.5 : 1 }),
      h('path', { d: 'M34 83 L37.5 72 L30.5 72 Z', fill: palette.mid, opacity: 0.4 })),
    h('circle', { cx, cy, r: 2, fill: palette.surface, stroke: palette.mid, strokeWidth: 1.2 }));
};
