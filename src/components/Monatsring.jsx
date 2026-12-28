import React, { useState } from 'react';
import { text, weight, space, radius, duration, ease } from '../config/tokens.js';
import { betrag, PROZENT } from '../utils/geld.js';
import { bereichsTon } from '../utils/lebensbereichFruechte.js';
import { bereichFillColor } from '../data/lebensbereiche.js';
import { ausgabenPosten } from './Geldfluss.jsx';
import { auswahlStil, KNOPF_RADIUS } from './PrimaryButton.jsx';

// Monatskarte im Kapitel Finanzen (F7-K2-2, Stebler Studios 01.11.2026: «fusionieren, kreativ», dann eine Karte statt vier Blöcken,
// dann nach der Gestaltungsprüfung umgebaut). Der Ring ist das ganze Einkommen, die Antwort steht in der Mitte. Jeder Bereich trägt
// seine Farbe (Muster M8; Granit-Töne verworfen, Stebler Studios: «unsere verschiedenen Farben pro Feld»), was bleibt ist sage.
// Die Balken messen wie der Ring am Einkommen. Ein Klick öffnet die Posten. Rechnung wie vorher: utils/monatsrechnung.js.
// Im Minus ist der Ring voll und gemessen an den Ausgaben. «Jahr» ist die Monatsrechnung × 12, sie kennt keinen 13. Lohn.

const GRUPPEN = {
  wohnen: ['rent', 'utilities', 'mortgage', 'buildingsInsurance'],
  versicherungen: ['healthInsurance', 'kkZusatz', 'uvgZusatz', 'lifeInsurance', 'householdInsurance', 'liabilityInsurance', 'otherInsurance'],
  // Dieselbe Gruppe wie im Monatsbudget (F8-F1): Vorsorge gehört zu den Steuern, nicht ins Übrige.
  steuern: ['tax', 'pension3a', 'ahvSelbst', 'bvgSelbst'],
};
// Mit `steuerEigen` (Bauplan Finanzen, Stebler Studios 20.11.2026 abends: «Steuer eigenes Ring-Stück») trägt die Steuer ein
// eigenes Stück. Die Vorsorge gehört dann zu den Versicherungen («Versicherungen und Vorsorge zusammen, aber der Balken
// sollte die verschiedenen Farben drin haben», 20.11.2026) — wie das Kapitel «Versicherungen & Vorsorge»; weiter nicht im
// Übrigen (F8-F1). Im Stück und im Balken trägt die Vorsorge ihre eigene Farbe.
const VORSORGE = ['pension3a', 'ahvSelbst', 'bvgSelbst'];
const GRUPPEN_STEUER_EIGEN = { ...GRUPPEN, versicherungen: [...GRUPPEN.versicherungen, ...VORSORGE], steuern: ['tax'] };

// Daten ohne React, damit Tests die Stücke nachrechnen können. Grösster Bereich zuerst.
export const ringDaten = ({ data, t, palette, einkommen, verplant, steuerEigen = false }) => {
  const posten = ausgabenPosten(data, t, palette);
  const farbe = {
    wohnen: bereichsTon('wohnen', palette) || palette.rose,
    versicherungen: bereichsTon('versicherungen', palette) || palette.sky,
    steuern: palette.mid, uebriges: palette.gold,
  };
  const vorsorgeFarbe = bereichFillColor('vorsorge', parseInt(String(palette.bg || '#ffffff').slice(1, 3), 16) < 128) || palette.mid;
  const gruppenDef = steuerEigen ? GRUPPEN_STEUER_EIGEN : GRUPPEN;
  const inGruppe = (key) => Object.keys(gruppenDef).find((g) => gruppenDef[g].includes(key)) || 'uebriges';
  const gruppen = Object.keys(farbe).map((key) => {
    const eigene = posten.filter((p) => inGruppe(p.key) === key);
    // Teile in eigener Farbe (Balken und Ring-Stück): heute nur die Vorsorge innerhalb der Versicherungen.
    const teilFarbe = (p) => (steuerEigen && VORSORGE.includes(p.key) ? vorsorgeFarbe : farbe[key]);
    const teile = [];
    for (const p of eigene) {
      const f = teilFarbe(p);
      const letzter = teile[teile.length - 1];
      if (letzter && letzter.farbe === f) letzter.wert += p.value; else teile.push({ farbe: f, wert: p.value });
    }
    teile.sort((a, b) => (a.farbe === farbe[key] ? -1 : b.farbe === farbe[key] ? 1 : 0));
    return { key, farbe: farbe[key], posten: eigene.map((p) => ({ ...p, farbe: teilFarbe(p) })), teile, wert: eigene.reduce((a, p) => a + p.value, 0) };
  }).filter((g) => g.wert > 0).sort((a, b) => b.wert - a.wert);
  return { gruppen, basis: Math.max(einkommen, verplant) || 1, rest: Math.max(0, einkommen - verplant) };
};

// Kleine Posten nicht als «0 %» (Säule 3a CHF 21 von 3’741).
const anteil = (wert, basis) => {
  const p = (wert / basis) * 100;
  return p > 0 && p < 1 ? '< 1' + PROZENT : Math.round(p) + PROZENT;
};

const MASS = 220;
const SPALTEN = 'minmax(0, 1fr) auto 36px 14px'; // Name · Betrag · Anteil · Pfeil: Beträge und Anteile stehen auf einer Kante
const LUFT = 0.35; // Abstand zwischen zwei Stücken, in Prozent des Rings

// `bilder` / `unter` (Bauplan Finanzen, Entwurf 20.11.2026): je Bereich das Bild seines Lebensbereichs vor der Zeile
// (Wohnen: Drittel-Haus klein · Versicherungen: Netz-Schild klein · Steuern: Steuerfranken) und eine kurze Zeile darunter.
// Jedes Ring-Stück trägt so sein Bild; ohne die Props bleibt die Karte, wie sie war.
export const Monatsring = ({ data, t, palette, einkommen, verplant, titel, titelJahr, zahl, kopf, bilder = null, unter = null, steuerEigen = false, offenAm = null }) => {
  const { gruppen, basis, rest } = ringDaten({ data, t, palette, einkommen, verplant, steuerEigen });
  // `offenAm`: welcher Bereich zu Beginn aufgeklappt ist (sonst keiner) — für Tests ohne Klick.
  const [offen, setOffen] = useState(offenAm);
  const [faktor, setFaktor] = useState(1);
  const jahr = faktor === 12;
  const chf = (w) => betrag(Math.round(w * faktor));
  const ton = (g) => (offen && offen !== g.key ? 0.45 : 1);
  // Ruhig: je Bereich ein Stück. Nur der geöffnete zeigt seine Posten als einzelne Stücke.
  let start = 0;
  const stuecke = gruppen.flatMap((g) => (offen === g.key ? g.posten
    : g.teile.map((teil, i) => ({ key: g.key + (i ? '-' + i : ''), value: teil.wert, farbe: teil.farbe }))).map((p, i, alle) => {
    const laenge = (p.value / basis) * 100;
    const anfang = start;
    start += laenge;
    // Luft nur nach dem letzten Teil eines Bereichs: Teile in eigener Farbe stossen aneinander.
    const luft = offen === g.key || i === alle.length - 1 ? LUFT : 0;
    return { key: p.key, laenge: Math.max(laenge - luft, 0.3), anfang, farbe: p.farbe || g.farbe, opacity: ton(g) };
  }));
  const bogen = (key, laenge, anfang, stroke, opacity) => React.createElement('circle', {
    key, cx: 100, cy: 100, r: 90, fill: 'none', stroke, strokeWidth: 14, pathLength: 100,
    strokeDasharray: laenge + ' ' + (100 - laenge), strokeDashoffset: -anfang, opacity, style: { transition: 'opacity ' + duration.fast + 'ms ' + ease },
  });
  const umschalter = (wert, name) => React.createElement('button', {
    type: 'button', 'aria-pressed': faktor === wert, onClick: () => setFaktor(wert),
    style: { ...auswahlStil(palette, faktor === wert), minHeight: '44px', padding: '0 ' + space.ms + 'px', fontSize: text.xs, fontWeight: weight.normal },
  }, name);
  const raster = { display: 'grid', gridTemplateColumns: SPALTEN, gap: space.xs + 'px', alignItems: 'baseline' };
  const zahlen = { color: palette.text, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap', textAlign: 'right' };
  const zeile = (g) => {
    const auf = offen === g.key;
    // Auflappbar, wenn es Posten oder eine Zeile darunter gibt (Stebler Studios 20.11.2026: «die Auflistung drunter sollte
    // auflappbar sein»). Die Zeile darunter steht nur im aufgeklappten Zustand.
    const hatUnter = !!(unter && unter[g.key]);
    const knopf = g.posten.length > 1 || hatUnter;
    const bild = bilder && bilder[g.key];
    const zeileInhalt = React.createElement('div', { key: g.key, 'data-gruppe': g.key, style: { marginBottom: '4px', minWidth: 0, flex: '1 1 auto' } },
      React.createElement(knopf ? 'button' : 'div', {
        ...(knopf ? { type: 'button', 'aria-expanded': auf, onClick: () => setOffen(auf ? null : g.key) } : {}),
        style: { display: 'block', width: '100%', minHeight: '44px', boxSizing: 'border-box', padding: '4px 0', background: 'none', border: 0, fontFamily: 'inherit', fontSize: text.sm, textAlign: 'left', color: palette.text, cursor: knopf ? 'pointer' : 'default' },
      },
        React.createElement('span', { style: raster },
          React.createElement('span', { style: { color: palette.text, minWidth: 0 } }, t(g.key === 'steuern' && !steuerEigen ? 'budgetSync.group.taxProvision' : g.key === 'versicherungen' && steuerEigen ? 'chapters.versicherungen.title' : 'chapters.finanzen.monat.teil.' + g.key)),
          React.createElement('span', { style: zahlen }, chf(g.wert)),
          React.createElement('span', { style: { ...zahlen, fontSize: text.xs, color: palette.mid } }, anteil(g.wert, basis)),
          React.createElement('span', { 'aria-hidden': 'true', style: { color: palette.mid, textAlign: 'center', transform: auf ? 'rotate(90deg)' : 'none', transition: 'transform ' + duration.fast + 'ms ' + ease } }, knopf ? '›' : '')
        ),
        // Die Spur ist das ganze Einkommen, wie der Ring.
        React.createElement('span', { 'aria-hidden': 'true', style: { display: 'block', height: '6px', marginTop: '4px', borderRadius: radius.full, background: palette.up, overflow: 'hidden' } },
          // Ein Teil je Farbe (Versicherungen & Vorsorge); nicht abgedunkelt, wenn ein anderer Bereich offen ist —
          // das Abdunkeln tragen nur die Ring-Stücke («warum ist Wohnen so dunkel?», 20.11.2026).
          React.createElement('span', { style: { display: 'flex', height: '100%', width: (g.wert / basis) * 100 + '%', borderRadius: radius.full, overflow: 'hidden' } },
            (g.teile || [{ farbe: g.farbe, wert: g.wert }]).map((teil, i) => React.createElement('span', { key: i, 'data-balken-teil': i, style: { display: 'block', height: '100%', background: teil.farbe, flex: teil.wert + ' 0 0' } }))))
      ),
      auf && g.posten.length > 1 && React.createElement('ul', { style: { listStyle: 'none', margin: 0, padding: '2px 0 ' + space.xs + 'px ' + space.md + 'px', fontSize: text.xs } },
        g.posten.map((p) => React.createElement('li', { key: p.key, style: { ...raster, padding: '4px 0' } },
          React.createElement('span', { style: { color: palette.text, minWidth: 0 } },
            p.farbe && p.farbe !== g.farbe && React.createElement('span', { 'aria-hidden': 'true', style: { display: 'inline-block', width: '8px', height: '8px', borderRadius: radius.full, background: p.farbe, marginRight: '6px' } }),
            p.label),
          React.createElement('span', { style: { ...zahlen, color: palette.mid } }, chf(p.value)),
          React.createElement('span', { style: { ...zahlen, color: palette.mid } }, anteil(p.value, basis)),
          React.createElement('span', null)
        ))
      ),
      auf && hatUnter && React.createElement('div', { 'data-teil': 'ring-unter-' + g.key, style: { fontSize: text.xs, color: palette.mid, lineHeight: 1.4, margin: '2px 0 0' } }, unter[g.key])
    );
    // Mit Bildern rücken alle Zeilen gleich ein, auch die ohne eigenes Bild (Übriges).
    if (!bilder) return zeileInhalt;
    return React.createElement('div', { key: g.key, 'data-ring-bild': bild ? g.key : undefined, style: { display: 'flex', gap: space.sm + 'px', alignItems: 'flex-start' } },
      React.createElement('div', { 'aria-hidden': 'true', style: { width: '44px', flexShrink: 0, display: 'flex', justifyContent: 'center', paddingTop: '4px' } }, bild || null),
      zeileInhalt);
  };
  return React.createElement('div', { 'data-teil': 'monatsring', style: { padding: space.md + 'px', background: palette.surface, border: '1px solid ' + palette.border, borderRadius: radius.lg } },
    React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: space.xs + 'px ' + space.md + 'px', marginBottom: space.md + 'px' } },
      React.createElement('div', { style: { fontSize: text.sm, color: palette.mid } }, kopf && kopf(faktor)),
      React.createElement('div', { role: 'group', 'aria-label': t('chapters.finanzen.monat.ansicht'), style: { display: 'flex', padding: '2px', borderRadius: KNOPF_RADIUS, background: palette.up } },
        umschalter(1, t('chapters.finanzen.monat.ansichtMonat')), umschalter(12, t('chapters.finanzen.monat.ansichtJahr')))
    ),
    React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: space.lg + 'px', alignItems: 'center' } },
      React.createElement('div', { style: { position: 'relative', width: MASS + 'px', height: MASS + 'px', margin: '0 auto', flexShrink: 0 } },
        // Das Bild wiederholt nur die Zeilen daneben — für Screenreader stumm; Titel und Zahl in der Mitte sind Text.
        React.createElement('svg', { width: MASS, height: MASS, viewBox: '0 0 200 200', 'aria-hidden': 'true', style: { display: 'block', transform: 'rotate(-90deg)' } },
          stuecke.map((s) => bogen(s.key, s.laenge, s.anfang, s.farbe, s.opacity)),
          rest > 0 && bogen('bleibt', Math.max((rest / basis) * 100 - LUFT, 0.3), start, palette.sage, 0.85)
        ),
        React.createElement('div', { style: { position: 'absolute', inset: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' } },
          React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, lineHeight: 1.25 } }, jahr ? titelJahr : titel),
          React.createElement('div', { style: { fontSize: text.xl, fontWeight: weight.bold, color: palette.text, lineHeight: 1.2 } }, betrag(Math.abs(Math.round(zahl * faktor)))),
          rest > 0 && React.createElement('div', { style: { marginTop: '4px', fontSize: text.xs, color: palette.sageDeep || palette.sage } }, anteil(rest, basis))
        )
      ),
      React.createElement('section', { 'aria-labelledby': 'mp-ring-titel', style: { flex: '1 1 280px', minWidth: 0, paddingTop: space.sm + 'px', borderTop: '1px solid ' + palette.border + '88' } },
        React.createElement('h3', { id: 'mp-ring-titel', style: { ...raster, margin: '0 0 ' + space.xs + 'px', fontSize: text.sm, fontWeight: weight.semi, color: palette.text } },
          // Mit der Summe geht die Karte auf: Einkommen oben, minus das hier, gibt die Zahl in der Mitte.
          React.createElement('span', { style: { color: palette.text, minWidth: 0 } }, t('chapters.finanzen.kuchenFrage')),
          React.createElement('span', { style: { ...zahlen, color: palette.mid, fontWeight: weight.normal } }, chf(verplant)),
          React.createElement('span', null), React.createElement('span', null)),
        gruppen.map(zeile)
      )
    ),
    jahr && React.createElement('p', { style: { margin: space.sm + 'px 0 0', fontSize: text.xs, color: palette.mid } }, t('chapters.finanzen.monat.jahrHinweis'))
  );
};
