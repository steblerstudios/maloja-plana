import React, { useState } from 'react';
import { text, weight, space, radius, leading } from '../../config/tokens.js';
import { bereichFillColor } from '../../data/lebensbereiche.js';
import { KARTEN } from '../../data/kantonskarten.js';
import { getCantonName } from '../../config/kantonPLZ.js';
import { CHAPTER_KEYS } from '../../config/constants.js';
import { Icon } from '../../IconSystem.jsx';
import { ExternerLink } from '../../components/ExternerLink.jsx';
import { ZUM_VERSTEHEN } from '../../components/ErklaerseiteLink.jsx';
import { Belege } from '../../components/Belege.jsx';
import { linkStil } from '../../components/PrimaryButton.jsx';
import { Kachelkarte } from '../wohnen/bilder.jsx';
import { MuenzRang } from './bilder.jsx';

// Lebensbereich Finanzen · «Zum Verstehen» als Bild und «Kanton im Vergleich».
//   Erklärseiten  Kachel mit dem Seitenzeichen, das es in der App schon gibt (seite:sozialhilfe, seite:tax), Stebler Studios
//                 20.11.2026 («müssen abgebildet sein … im Münz-Design», B1).
//   Vergleich     Set wie «Mietbeiträge und Wohnungsmarkt» (Wohnen) und «Kanton im Vergleich» (Behörden), Stebler Studios
//                 29.11.2026 (Skizzen docs/design/finanzen-set-bildarten-2.html und finanzen-praemie-koffer.html, BAUPLAN-
//                 FINANZEN.md): je Kachel eine eigene Bildart — Steuern als Rangfolge aus Münzstapeln (Gold, wie der
//                 Steuerstapel im Ring; Behörden zeigt sie als Karte), Prämie Erwachsene als Karte aus Arztkoffern in
//                 Gesundheit-Orange. Werte und Stufen aus dem Kantonsatlas (src/data/kantonskarten.js), nicht neu gerechnet;
//                 die Stufe sagt «höhere Zahl», nicht «besser». Ersetzt die zwei Münz-Kachelkarten unter «Mehr dazu».
// Wird nur nachgeladen (React.lazy): die Atlas-Daten gehören nicht in die Startdatei (Wächter verstehenImWerkzeug).

const SEITEN_VIEW = { '/sozialhilfe/': 'sozialhilfe', '/steuern/': 'tax' };

export default function FinanzenVerstehen({ palette, t, isDarkMode }) {
  const h = React.createElement;
  const z = ZUM_VERSTEHEN.finanzen;
  const gold = bereichFillColor('finanzen', isDarkMode) || palette.gold;
  const titel = (schluessel) => h('h4', { style: { margin: space.md + 'px 0 ' + space.sm + 'px', fontSize: text.sm, fontWeight: weight.semi, color: palette.text } }, t(schluessel));
  const raster = (min) => ({ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(' + min + 'px, 1fr))', gap: space.sm + 'px' });
  const kachel = ([href, name]) => h(ExternerLink, {
    key: href, t, href, hrefLang: 'de', lang: 'de',
    style: { display: 'flex', alignItems: 'center', gap: space.ms + 'px', minHeight: '64px', padding: space.sm + 'px ' + space.ms + 'px', border: '1px solid ' + palette.border, borderRadius: radius.md, color: palette.text, textDecoration: 'none', fontSize: text.sm, fontWeight: weight.medium },
  }, h('span', { 'aria-hidden': 'true', style: { color: gold, display: 'inline-flex' } }, h(Icon, { name: 'seite:' + (SEITEN_VIEW[href] || 'tax'), size: 40 })), name);
  // Die Karten stehen seit 21.11.2026 in der Szene unter «Mehr dazu» (wie die Kantonskarte bei Wohnen): FinanzenKarten.
  return h('section', { 'data-teil': 'zum-verstehen', 'data-bild': 'finanzen-verstehen', style: { marginTop: space.lg + 'px' } },
    titel('erklaerseite.zumVerstehen'),
    h('div', { style: raster(160) }, z.seiten.map(kachel)));
}

// Gesundheit-Orange (Hagebutte, lebensbereiche.js #C67A4A / #D98F5C) in vier Stufen. Schrift je Stufe in der Farbe, die
// mindestens 4,5:1 hält (gerechnet 29.11.2026 gegen LIGHT/DARK_PALETTE: hell 1–3 dunkle Schrift 11,8 / 7,8 / 5,1:1, 4 helle
// 5,2:1; dunkel 1–2 helle 10,5 / 5,8:1, 3–4 dunkle 5,5 / 9,4:1). Wie bei den Goldmünzen von Behörden.
export const ORANGE_STUFEN = {
  hell: { 1: '#F6DFCD', 2: '#E9AE86', 3: '#D0834F', 4: '#A4531F', rand: '#C67A4A', hellAb: 4 },
  dunkel: { 1: '#3E2A1E', 2: '#7A4A2C', 3: '#D98F5C', 4: '#F2C9A8', rand: '#D98F5C', hellAb: 3 },
};
const zahlAus = (v) => Number(String(v ?? '').replace(/[’'\s%]/g, '').replace(',', '.'));
const schweizer = (s) => String(s).replace(/'/g, '’');
// Wie viele Kantone liegen höher, wie viele tiefer (ohne Wertung «gut/schlecht»).
export const rangLage = (werte, kanton) => {
  const ihr = werte[kanton];
  if (!Number.isFinite(ihr)) return null;
  const alle = Object.values(werte).filter(Number.isFinite);
  return { hoeher: alle.filter((n) => n > ihr).length, tiefer: alle.filter((n) => n < ihr).length, von: alle.length };
};
const rangSatz = (t, r) => {
  const ns = 'finanzenVergleich.';
  const oben = r.hoeher === 0 ? t(ns + 'hoechster') : t(r.hoeher === 1 ? ns + 'hoeherEins' : ns + 'hoeher', { n: r.hoeher, von: r.von });
  const unten = r.tiefer === 0 ? t('behoerdenZuhause.vergleich.tiefster') : t(r.tiefer === 1 ? 'behoerdenZuhause.vergleich.tieferEins' : 'behoerdenZuhause.vergleich.tiefer', { n: r.tiefer, von: r.von });
  return oben + ' ' + unten;
};

// `offenAm`: welche Kachel anfangs offen ist (nur für Tests ohne Klick).
export const FinanzenVergleich = ({ palette, t, kanton, isDarkMode, onNavigate = null, offenAm = 'steuer' }) => {
  const h = React.createElement;
  const [aktiv, setAktiv] = useState(offenAm);
  const klein = { fontSize: text.xs, color: palette.mid, lineHeight: leading.normal };
  const name = kanton ? getCantonName(kanton, t) : '';
  const ns = 'finanzenVergleich.';
  const legende = (spannen, farbe) => h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '2px ' + space.sm + 'px', marginTop: space.xs + 'px' } },
    spannen.map((sp) => h('span', { key: sp.s, style: { ...klein, display: 'inline-flex', alignItems: 'center', gap: '4px' } },
      h('span', { 'aria-hidden': 'true', style: { width: '12px', height: '10px', borderRadius: radius.hair + 'px', background: farbe[sp.s], display: 'inline-block' } }), schweizer(sp.text))));
  const ihrSatz = (ihr, rest) => ihr && h('p', { 'data-teil': 'vergleich-ihr', style: { margin: '0 0 ' + space.sm + 'px', fontSize: text.sm, color: palette.text, lineHeight: leading.normal } },
    h('span', { style: { fontWeight: weight.semi } }, name + ': ' + ihr + '.'), rest ? ' ' + rest : '');

  // Steuern · Rangfolge aus Münzstapeln.
  const S = KARTEN.steuer;
  const steuerWerte = Object.fromEntries(Object.entries(S.werte).map(([k, v]) => [k, zahlAus(v.text)]));
  const steuerIhr = kanton && S.werte[kanton] ? S.werte[kanton].text : null;
  const rang = steuerIhr ? rangLage(steuerWerte, kanton) : null;
  // Prämie · Karte aus Arztkoffern in Gesundheit-Orange.
  const Pr = KARTEN.praemie;
  const orange = ORANGE_STUFEN[isDarkMode ? 'dunkel' : 'hell'];
  const praemieFarbe = (c) => { const x = Pr.werte[c]; return x ? { fill: orange[x.s], s: x.s, hellSchrift: x.s >= orange.hellAb, rand: orange.rand } : null; };
  const praemieIhr = kanton && Pr.werte[kanton] ? Pr.werte[kanton].text : null;
  const zuGesundheit = onNavigate && h('button', {
    type: 'button', className: 'mp-link', 'data-weg': 'zur-gesundheit', onClick: () => onNavigate('chapter', CHAPTER_KEYS.indexOf('notfall')),
    style: { ...linkStil(palette), minHeight: '44px', fontSize: text.sm, padding: 0, textAlign: 'left' },
  }, t(ns + 'zurGesundheit') + ' ›');

  const set = [
    {
      key: 'steuer', titel: t('behoerdenZuhause.vergleich.steuer'), quellen: S.quellen || [],
      mini: h(MuenzRang, { palette, werte: steuerWerte, kanton, isDarkMode, mini: true }),
      zahl: steuerIhr || '–',
      satz: t('behoerdenZuhause.vergleich.steuerSatz'),
      gross: h(React.Fragment, null,
        ihrSatz(steuerIhr, rang ? rangSatz(t, rang) : ''),
        h('div', { role: 'img', 'aria-label': t(ns + 'steuerAria', { kanton: name || '–', wert: steuerIhr || '–' }) },
          h(MuenzRang, { palette, werte: steuerWerte, kanton, isDarkMode, schreib: (n) => (Object.values(S.werte).find((v) => zahlAus(v.text) === n) || {}).text || '' })),
        h('p', { 'data-teil': 'vergleich-legende', style: { ...klein, margin: space.xs + 'px 0 0' } },
          t(ns + 'steuerRangLegende') + ' ' + t('behoerdenZuhause.vergleich.steuerLegende')),
        h('p', { style: { ...klein, margin: '2px 0 0' } }, t('instrumente.steuerKarteSatz'))),
    },
    {
      key: 'praemie', titel: t(ns + 'praemie'), quellen: Pr.quellen || [],
      mini: h(Kachelkarte, { palette, kanton, isDarkMode, farbe: praemieFarbe, mini: true, teil: 'vergleich-mini', form: 'koffer' }),
      zahl: praemieIhr || (Pr.ch ? 'CH ' + Pr.ch : '–'),
      satz: Pr.ch ? t(ns + 'praemieSatz', { ch: Pr.ch }) : '',
      gross: h(React.Fragment, null,
        ihrSatz(praemieIhr ? t(ns + 'praemieWert', { wert: praemieIhr }) : null, ''),
        h(Kachelkarte, { palette, t, kanton, isDarkMode, farbe: praemieFarbe, form: 'koffer', teil: 'vergleich-praemie', aria: t('behoerdenZuhause.vergleich.aria', { titel: t(ns + 'praemie'), kanton: name || '–', wert: praemieIhr || '–' }) }),
        legende(Pr.spannen || [], orange),
        h('p', { 'data-teil': 'vergleich-legende', style: { ...klein, margin: space.xs + 'px 0 0' } }, t(ns + 'praemieLegende')),
        zuGesundheit),
    },
  ];
  const offen = set.find((x) => x.key === aktiv) || set[0];
  const quellen = offen.quellen.map((q) => '[[' + q.text + '|' + q.url + ']]');
  return h('div', { 'data-teil': 'vergleich-set' },
    h('p', { 'data-teil': 'vergleich-einstieg', style: { margin: '0 0 ' + space.sm + 'px', fontSize: text.sm, color: palette.mid, lineHeight: leading.normal } },
      name ? t(ns + 'einstieg', { kanton: name }) : t(ns + 'einstiegOhne')),
    h('div', { role: 'group', 'aria-label': t(ns + 'titel'), style: { display: 'grid', gridTemplateColumns: 'repeat(' + set.length + ', minmax(0, 1fr))', gridTemplateRows: 'auto 60px auto auto', gap: '0 ' + space.sm + 'px' } },
      set.map((x) => {
        const an = x.key === offen.key;
        return h('button', {
          key: x.key, type: 'button', 'data-kachel': x.key, 'aria-pressed': an ? 'true' : 'false', 'aria-controls': 'mp-finanzen-vergleich-offen', onClick: () => setAktiv(x.key),
          style: { display: 'grid', gridTemplateRows: 'subgrid', gridRow: 'span 4', rowGap: space.xs + 'px', minWidth: 0, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit',
            color: palette.text, background: an ? (palette.card || palette.surface) : 'transparent',
            border: (an ? 2 : 1) + 'px solid ' + (an ? palette.text : palette.border), borderRadius: radius.lg + 'px', padding: (an ? space.sm - 1 : space.sm) + 'px' },
        },
          h('span', { style: { fontSize: text.xs, fontWeight: weight.semi, color: palette.mid, lineHeight: leading.tight } }, x.titel),
          h('span', { 'aria-hidden': 'true', style: { display: 'flex', alignItems: 'flex-end', justifyContent: 'center', minHeight: 0 } }, x.mini),
          h('span', { style: { fontSize: text.lg, fontWeight: weight.semi, color: palette.text, fontVariantNumeric: 'tabular-nums', lineHeight: leading.tight } }, x.zahl),
          h('span', { style: { ...klein, lineHeight: leading.tight } }, x.satz || ''));
      })),
    h('div', { id: 'mp-finanzen-vergleich-offen', role: 'region', 'aria-label': offen.titel, 'aria-live': 'polite', 'data-teil': 'vergleich-offen', 'data-offen': offen.key, style: { marginTop: space.sm + 'px', border: '1px solid ' + palette.border, borderRadius: radius.lg + 'px', padding: space.md + 'px' } }, offen.gross),
    quellen.length > 0 && h(Belege, { palette, t, zeile: t('wohnenKarten.quellenWort') + ': ' + quellen.join(', ') + '.', style: { marginTop: space.xs + 'px' } }));
};
