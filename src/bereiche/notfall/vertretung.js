// «Wer übernimmt, wenn ich ausfalle?» · Vertretungsblatt für Menschen, die jemanden betreuen.
// Entscheid Stebler Studios 21.12.2026 (docs/entscheide/pflege-uebergang-2026-12.md): Variante A, fünfte Notfall-Unterlage
// im Kapitel Gesundheit. Idee aus dem Vergleich mit We+ (Notfallplan), kein Text und kein Code übernommen.
//
// Gespeichert in data.notfall.vertretung, nur auf dem Gerät:
//   { betreute: [{ name, beziehung, ort }], taeglich, einspringen: [{ name, telefon, wofuer }], unterlagen }
// Nur Zahlen und Text, kein React. Der Druck ist ein eigenes HTML-Blatt über openPrintWindow (utils/helpers.js).
import { escapeHtml } from '../../utils/helpers.js';

export const VERTRETUNG_MAX = 6; // je Liste; ein Blatt, keine Datenbank

const text = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v));
const zeile = (felder) => (z) => Object.fromEntries(felder.map((f) => [f, text(z && z[f])]));
const BETREUT = ['name', 'beziehung', 'ort'];
const EINSPRINGEN = ['name', 'telefon', 'wofuer'];

// Liest, was gespeichert ist, und macht daraus immer dieselbe Form (fehlende oder kaputte Teile → leer).
export function vertretungLesen(notfall) {
  const v = (notfall && typeof notfall.vertretung === 'object' && notfall.vertretung) || {};
  const liste = (l, felder) => (Array.isArray(l) ? l : []).slice(0, VERTRETUNG_MAX).map(zeile(felder));
  return {
    betreute: liste(v.betreute, BETREUT),
    taeglich: text(v.taeglich),
    einspringen: liste(v.einspringen, EINSPRINGEN),
    unterlagen: text(v.unterlagen),
  };
}

const gefuellt = (z) => Object.values(z).some((w) => w.trim() !== '');

// Ohne leere Zeilen — so wird gespeichert und gedruckt.
export function vertretungBereinigt(v) {
  const l = vertretungLesen({ vertretung: v });
  return { ...l, betreute: l.betreute.filter(gefuellt), einspringen: l.einspringen.filter(gefuellt) };
}

export function vertretungHatInhalt(v) {
  const b = vertretungBereinigt(v);
  return b.betreute.length > 0 || b.einspringen.length > 0 || b.taeglich.trim() !== '' || b.unterlagen.trim() !== '';
}

// Druckblatt. `t` liefert die Beschriftungen, `name` die Person, die das Blatt ausfüllt, `datum` den Stand.
// Alles Eingegebene geht durch escapeHtml. Leere Teile erscheinen als freie Linien zum Ausfüllen von Hand.
export function vertretungDruckHtml(v, t, { name = '', datum = '' } = {}) {
  const b = vertretungBereinigt(v);
  const e = (s) => escapeHtml(text(s));
  const absatz = (s) => e(s).replace(/\n/g, '<br>');
  const linien = (n) => '<div class="linie"></div>'.repeat(n);
  const betreute = b.betreute.length
    ? '<ul>' + b.betreute.map((p) => '<li><b>' + e(p.name) + '</b>' + [p.beziehung, p.ort].filter((x) => x.trim()).map((x) => ' · ' + e(x)).join('') + '</li>').join('') + '</ul>'
    : linien(2);
  const einspringen = b.einspringen.length
    ? '<table><thead><tr><th>' + e(t('vertretung.feld.name')) + '</th><th>' + e(t('vertretung.feld.telefon')) + '</th><th>' + e(t('vertretung.feld.wofuer')) + '</th></tr></thead><tbody>'
      + b.einspringen.map((p) => '<tr><td>' + e(p.name) + '</td><td>' + e(p.telefon) + '</td><td>' + e(p.wofuer) + '</td></tr>').join('') + '</tbody></table>'
    : linien(3);
  const teil = (titel, inhalt) => '<section><h2>' + e(titel) + '</h2>' + inhalt + '</section>';
  return '<!doctype html><html lang="' + e(t('calendar.locale')).slice(0, 2) + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
    + '<title>' + e(t('vertretung.title')) + '</title><style>'
    + 'body{font-family:Georgia,serif;color:#222;max-width:680px;margin:24px auto;padding:0 16px;line-height:1.45}'
    + 'h1{font-size:22px;margin:0 0 4px}h2{font-size:15px;margin:18px 0 6px;border-bottom:1px solid #999;padding-bottom:2px}'
    + '.klein{font-size:12px;color:#555}ul{margin:0;padding-left:18px}table{width:100%;border-collapse:collapse;font-size:14px}'
    + 'th,td{text-align:left;border-bottom:1px solid #ccc;padding:4px 6px 4px 0;vertical-align:top}.linie{border-bottom:1px solid #999;height:26px}'
    + 'button{font:inherit;padding:8px 14px;margin:12px 0}@media print{button{display:none}}'
    + '</style></head><body>'
    + '<button type="button" data-druck onclick="window.print()">' + e(t('vertretung.drucken')) + '</button>'
    + '<h1>' + e(t('vertretung.title')) + '</h1>'
    + '<p class="klein">' + e(name ? t('vertretung.druckVon', { name }) : '') + (name && datum ? ' · ' : '') + e(datum ? t('vertretung.druckStand', { datum }) : '') + '</p>'
    + teil(t('vertretung.betreute.titel'), betreute)
    + teil(t('vertretung.taeglich.titel'), b.taeglich.trim() ? '<p>' + absatz(b.taeglich) + '</p>' : linien(4))
    + teil(t('vertretung.einspringen.titel'), einspringen)
    + teil(t('vertretung.unterlagen.titel'), b.unterlagen.trim() ? '<p>' + absatz(b.unterlagen) + '</p>' : linien(2))
    + '<p class="klein">' + e(t('vertretung.druckFuss')) + '</p>'
    + '</body></html>';
}
