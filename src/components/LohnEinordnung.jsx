import React from 'react';
import { text, weight, radius, space, leading, INSTRUMENT_GROESSE } from '../config/tokens.js';
import { bereichFillColor } from '../data/lebensbereiche.js';
import { lohnBandState, lohnEinordnungErgebnis, lohnKette, lohnVergleichSperre, LOHN_REFERENZ } from '../data/lohnEinordnung.js';
import { alterUndRentenalter } from '../utils/nettoAusProfil.js';
import { ErgebnisArt } from './ErgebnisArt.jsx';
import { CHAPTER_KEYS } from '../config/constants.js';
import { renderSource } from '../utils/renderSource.js';
import { LegendenMarke } from './LegendenMarke.jsx';
import { zahl, betrag } from '../utils/geld.js';
import { arbeitsKanton } from '../data/lohnCheck.js';

// „Wo steht Ihr Lohn?" — spiegelgleich zum Miet-Barometer (components/MietVergleich).
// Encoding: docs/design/farb-und-daten-system.md
//   • Zonen  = vier belegte Verteilungs-Abschnitte (p10 / Median / p90, LSE) als tastige
//     Bubbles, gleich breit (kategorial), damit jede ihren Namen darunter trägt. Neutral
//     getönt — die Farbe gliedert nur, sie wertet nicht.
//   • Füllung = dein Lohn füllt die Bubbles bis zu seiner Stelle (Frucht-Farbe Arbeit/Haselnuss)
//   • ● Punkt = Median, gefärbt nach DEINER Lage (sage = darüber, gold = darunter)
//   • | Strich = Median der angetippten Branche (Finanz-Übersicht), neutral — reine Orientierung
//   • ! = der kantonale Mindestlohn-Boden, LIEGT ÜBER dem Balken. Graphit normal, rose wenn unterschritten.

// Balken aus gleich breiten Bubble-Segmenten (kategorial/Quantil). Die Skala ist innerhalb
// jeder Bubble linear nach CHF, die Bubble-Grenzen sind die belegten Quantile — so trägt
// jede Bubble einen lesbaren Namen und der Lohn füllt sie ehrlich bis zu seiner Stelle.
const Barometer = ({ palette, isDark, value, fillColor, marks, zones, ariaLabel }) => {
  const n = zones.length;
  // CHF → Pixel-% über die kategorialen Bubbles (jede Bubble = 1/n der Breite, innen linear).
  const pctCat = (v) => {
    for (let i = 0; i < n; i++) {
      const z = zones[i];
      if (v <= z.max || i === n - 1) {
        const within = Math.max(0, Math.min(1, (v - z.min) / (z.max - z.min)));
        return ((i + within) / n) * 100;
      }
    }
    return 100;
  };
  const tintBase = isDark ? '236,236,234' : '90,80,66';
  const alphas = [0.16, 0.10, 0.055, 0.03];
  const GAP = 6; // px Luft zwischen den Bubbles

  return React.createElement('div', {
    role: 'img', 'aria-label': ariaLabel,
    style: { position: 'relative', height: '10px', marginBottom: '12px' },
  },
    // Bubbles (gleich breit). Jede füllt sich Haselnuss bis zu dem Anteil, den der Lohn
    // in IHREM CHF-Bereich erreicht — Bubbles darunter voll, die eigene teilweise, darüber leer.
    zones.map((z, i) => {
      const l = (i / n) * 100;
      const w = (1 / n) * 100;
      const leftGap = i === 0 ? 0 : GAP / 2;
      const rightGap = i === n - 1 ? 0 : GAP / 2;
      const fillW = value >= z.max ? 100 : value <= z.min ? 0 : ((value - z.min) / (z.max - z.min)) * 100;
      return React.createElement('div', {
        key: 'z' + i,
        style: {
          position: 'absolute', top: 0, height: '100%', boxSizing: 'border-box', overflow: 'hidden',
          left: 'calc(' + l + '% + ' + leftGap + 'px)',
          width: 'calc(' + w + '% - ' + (leftGap + rightGap) + 'px)',
          background: 'rgba(' + tintBase + ',' + (alphas[i] != null ? alphas[i] : 0.03) + ')',
          borderRadius: radius.md, border: '0.5px solid ' + palette.border,
        },
      },
        fillW > 0 && React.createElement('div', {
          style: { position: 'absolute', left: 0, top: 0, bottom: 0, width: fillW + '%', background: fillColor },
        })
      );
    }),

    // Marken: ● Median-Punkt · | Durchschnitt-Strich · „!" Mindestlohn (über dem Balken).
    marks.map((m, i) => {
      const leftPos = pctCat(m.value) + '%';
      if (m.form === 'dot') {
        return React.createElement('div', {
          key: 'm' + i,
          style: {
            position: 'absolute', top: '-1px', left: leftPos, marginLeft: '-8px',
            width: '12px', height: '12px', borderRadius: '50%', background: m.color,
            border: '1.5px solid ' + palette.surface,
          },
        });
      }
      if (m.form === 'line') {
        return React.createElement('div', {
          key: 'm' + i,
          style: { position: 'absolute', top: '-9px', bottom: '-3px', left: leftPos, width: '2px', background: m.color },
        });
      }
      // exclaim — die harte Schwelle, liegt ÜBER dem Balken. Deckender Ring statt Blur
      // (Predeploy-Runde 8): `paintOrder: stroke fill` legt den surface-Ring unter die Glyphe.
      return React.createElement('div', {
        key: 'm' + i,
        style: {
          position: 'absolute', top: '-15px', height: '28px', left: leftPos, marginLeft: '-4px',
          width: '8px', textAlign: 'center', lineHeight: '28px', fontSize: '24px',
          fontWeight: 700, pointerEvents: 'none', color: m.color,
          WebkitTextStrokeWidth: '2px', WebkitTextStrokeColor: palette.surface,
          paintOrder: 'stroke fill',
          textShadow: '0 0 2px ' + palette.surface + ', 0 0 2px ' + palette.surface,
        },
      }, '!');
    })
  );
};

// `embedded`: ohne eigene Karte rendern — für Orte, die schon in einer `palette.up`-Karte
// sitzen (Finanz-Übersicht). Sonst läge Karte auf Karte und die Kante verschwände.
// Wo steht der Lohn — EINE Stelle für die Vorbedingungen (10.11.2026), genutzt vom Barometer unten und von der
// Instrument-Kachel in der Kapitelzeile Arbeit. `vergleichbar` heisst: auch der grosse Balken zeigt eine Lage.
export function lohnLage(data) {
  // Alter und Rentenalter aus dem Geburtsdatum — für die Netto→Brutto-Schätzung (PK-Anteil nach Alter,
  // im Rentenalter ohne ALV/PK). Eine Regel mit dem Netto-Richtwert (alterUndRentenalter).
  const { bvgAlter, rentenalter, beitragsfrei } = alterUndRentenalter(data?.basis);
  const state = lohnBandState({
    rentenalter,
    beitragsfrei,
    income: data?.finanzen?.monthlyIncome,
    // Mindestlohn und Lohnregion am Arbeitsort (Kapitel 3 F1), leer = Wohnkanton.
    canton: arbeitsKanton(data).kanton,
    hoursPerWeek: data?.ausbildung?.workHoursPerWeek,
    // Bei Brutto direkt; bei Netto schätzt lohnBandState das Brutto (AHV/ALV + PK nach Alter)
    // und markiert es als «geschätzt» — die Mindestlohn-Warnung bleibt echtem Brutto vorbehalten.
    incomeType: data?.finanzen?.incomeType,
    alter: bvgAlter,
    // Der BFS-Median enthält den anteiligen 13.; mit einem 13. wird der Lohn ×13/12
    // vergleichbar gemacht, und der Mindestlohn-Boden sinkt um 12/13 (Jahres-Boden).
    dreizehnter: data?.finanzen?.dreizehnter,
  });
  // Rente, Geschäftsgewinn oder Netto mit möglicher Quellensteuer: kein Balken, kein Urteil.
  const sperre = state.show ? lohnVergleichSperre(data, rentenalter) : null;
  const vergleichbar = !!(state.show && !sperre && state.basisKnown && state.hoursKnown && state.rel);
  return { state, sperre, vergleichbar, bvgAlter, rentenalter, beitragsfrei };
}

// Regel «Zahl» (Stebler Studios 11.11.2026, Matrix §10): die Hauptzahl des Lohns — Abstand zum Median in % —, EINE
// Schreibweise für Kachel und Kapitel.
export const lohnLageWert = (state) => {
  const vorzeichen = state.delta > 0 ? '+' : state.delta < 0 ? '−' : '';
  return (state.rel === 'near' ? '≈ ' : '') + (state.pct === 0 ? '' : vorzeichen) + state.pct + ' %';
};

// Lohn-Barometer klein (64 px, Brand Book §7b «Spiegel Startseite», 10.11.2026): dieselben vier Zonen wie gross
// (unter p10 · bis Median · bis p90 · darüber, gleich breit), Füllung bis zum Vergleichslohn, Punkt = Median
// in der Farbe der Lage. Nur das Bild; die Zahl steht daneben.
export const LohnKlein = ({ palette, state, fillColor }) => {
  const h = React.createElement;
  const { scaleMin, scaleMax, median, incomeVergleich, rel } = state;
  const grenzen = [scaleMin, LOHN_REFERENZ.p10, median, LOHN_REFERENZ.p90, scaleMax];
  const n = 4, seg = 56 / n, luecke = 1.5;
  const fuell = (i) => { const a = grenzen[i], b = grenzen[i + 1]; return incomeVergleich >= b ? 1 : incomeVergleich <= a ? 0 : (incomeVergleich - a) / (b - a); };
  const punkt = rel === 'above' ? palette.sage : rel === 'below' ? palette.gold : palette.mid;
  return h('svg', { viewBox: '0 0 60 40', width: '100%', 'aria-hidden': true, 'data-lohn': 'klein', style: { maxWidth: INSTRUMENT_GROESSE.klein + 'px', height: 'auto', display: 'block', overflow: 'visible' } },
    Array.from({ length: n }, (_, i) => {
      const x = 2 + i * seg + (i ? luecke / 2 : 0), w = seg - (i ? luecke / 2 : 0) - (i < n - 1 ? luecke / 2 : 0);
      return h('g', { key: i },
        h('rect', { x, y: 11, width: w, height: 18, rx: 5, fill: palette.border }),
        fuell(i) > 0 && h('rect', { x, y: 11, width: Math.max(3, w * fuell(i)), height: 18, rx: 5, fill: fillColor || palette.sand }));
    }),
    h('circle', { cx: 2 + 2 * seg, cy: 20, r: 7, fill: punkt, stroke: palette.surface, strokeWidth: 2 }));
};

export const LohnEinordnung = ({ palette, t, data, isDarkMode, embedded, branchMark, onNavigate, aktuellesKapitel }) => {
  const { state, sperre: lageSperre, bvgAlter, rentenalter, beitragsfrei } = lohnLage(data);

  // O3: die Art des Ergebnisses — Orientierung, dazu was dem Instrument noch fehlt. In allen drei
  // Zuständen (leer · nicht vergleichbar · Balken) dieselbe Zeile.
  const artZeile = React.createElement(ErgebnisArt, {
    palette, t,
    ergebnis: lohnEinordnungErgebnis({ income: data?.finanzen?.monthlyIncome, incomeType: data?.finanzen?.incomeType, hoursPerWeek: data?.ausbildung?.workHoursPerWeek }),
  });

  const card = embedded
    ? { fontSize: text.sm }
    : { padding: '12px', background: palette.up, borderRadius: radius.md, fontSize: text.sm };

  if (!state.show) {
    return React.createElement('div', { style: card },
      React.createElement('div', { style: { fontWeight: weight.semi, color: palette.text, marginBottom: '4px' } }, t('lohnEinordnung.title')),
      React.createElement('div', { style: { color: palette.mid, lineHeight: leading.normal } }, t('lohnEinordnung.empty')),
      artZeile
    );
  }

  // Rente, Geschäftsgewinn oder Netto mit möglicher Quellensteuer: kein Balken, kein Urteil, keine Mindestlohn-Warnung.
  const sperre = lageSperre;
  if (sperre) {
    return React.createElement('div', { style: card, 'data-teil': 'lohn-gesperrt' },
      React.createElement('div', { style: { fontWeight: weight.semi, color: palette.text, marginBottom: '4px' } }, t('lohnEinordnung.title')),
      React.createElement('div', { style: { color: palette.mid, lineHeight: leading.normal } }, t('lohnEinordnung.sperre_' + sperre)),
      artZeile
    );
  }

  const { incomeFTE, incomeVergleich, hat13, income, incomeRoh, geschaetzt, partTime, overFullTime, hoursKnown, basisKnown, einkommensart, hoursPerWeek, rel, median, mindestlohn, mindestlohnNichtBelegt, mlBreached, konformMit13, dreizehnterUnklar, scaleMin, scaleMax } = state;
  // Füll-Ton, nicht Identitätston: die Füllung trägt die Aussage → WCAG 1.4.11 (3:1).
  const arbeitColor = bereichFillColor('arbeit', isDarkMode);

  // Dieses Instrument vergleicht gegen VOLLZEIT- und BRUTTO-Bezüge. Fehlen die Wochenstunden
  // ODER die Einkommensart, deckt keine einzige Marke den gezeigten Wert — dann gar kein
  // Balken, sondern eine ruhige Einladung (Predeploy-Runde 8).
  if (!basisKnown || !hoursKnown) {
    const hinweis = !basisKnown
      ? (einkommensart === 'netto' ? 'lohnCheck.basisNetto' : 'lohnCheck.basisMissing')
      : state.stundenZuTief ? 'lohnEinordnung.hoursTooLowNote' : state.stundenUnplausibel ? 'lohnEinordnung.hoursImplausibleNote' : 'lohnEinordnung.hoursUnknownNote';
    // Fehlt die Einkommensart → Kapitel Finanzen; fehlen die Wochenstunden → Ausbildung & Arbeit.
    // Index aus CHAPTER_KEYS statt hartcodiert: die Kapitel-Reihenfolge darf sich ändern, ohne dass
    // dieser Hinweis still ins falsche Kapitel führt.
    const zielKapitelKey = !basisKnown ? 'finanzen' : 'ausbildung';
    // Sitzt das Barometer bereits IN seinem Zielkapitel (Einbettung im Finanzen-Kapitel, wo das Feld
    // `incomeType` selbst liegt), wäre der Klick ein No-op — `setActiveChapter` auf dasselbe Kapitel
    // scrollt nur nach oben. Dann lieber ruhiger Text: kein Versprechen, das ins Leere führt.
    const fuehrtWoandershin = onNavigate && zielKapitelKey !== aktuellesKapitel;
    // Mit `onNavigate` wird der Hinweis KLICKBAR und führt genau dorthin, damit die fehlende Angabe
    // sofort ergänzt werden kann; ohne bleibt er ruhiger Text (spiegelt den Crosslink-Stil der App).
    return React.createElement('div', { style: card },
      React.createElement('div', { style: { fontWeight: weight.semi, color: palette.text, marginBottom: '4px' } }, t('lohnEinordnung.title')),
      fuehrtWoandershin
        ? React.createElement('button', {
            type: 'button',
            onClick: () => onNavigate('chapter', CHAPTER_KEYS.indexOf(zielKapitelKey)),
            style: {
              display: 'block', width: '100%', textAlign: 'left', fontFamily: 'inherit',
              background: palette.up, border: 'none', borderRadius: radius.md,
              // minHeight: 44px-Touch-Ziel (WCAG 2.5.5) — das Token-Padding allein ergäbe ~38px.
              padding: space.sm + 'px ' + space.md + 'px', cursor: 'pointer', minHeight: '44px',
              color: palette.text, fontSize: text.sm, lineHeight: leading.normal,
            },
          },
            t(hinweis, { hours: hoursPerWeek }),
            // Der Pfeil ist Dekoration — sonst liest der Screenreader „… eintragen. Rechtspfeil".
            
          )
        : React.createElement('div', { style: { color: palette.mid, lineHeight: leading.normal } }, t(hinweis, { hours: hoursPerWeek })),
      artZeile
    );
  }

  const kette = lohnKette(state, data, { alter: bvgAlter, rentenalter, beitragsfrei });

  // Valenz statt Richtung: gold ist die „engere Seite" — beim Lohn also darunter.
  const valenceColor = rel === 'above' ? palette.sage : rel === 'below' ? palette.gold : palette.mid;
  const readoutColor = rel === 'above' ? palette.sageDeep : rel === 'below' ? palette.goldDeep : palette.mid;

  // Vier belegte Verteilungs-Zonen (LSE): unteres Zehntel (<p10) · unterer Bereich
  // (p10–Median) · oberer Bereich (Median–p90) · oberes Zehntel (>p90).
  const zones = [
    { min: scaleMin, max: LOHN_REFERENZ.p10, key: 'zoneLow', sub: 'zoneLowSub' },
    { min: LOHN_REFERENZ.p10, max: median, key: 'zoneLowerMid' },
    { min: median, max: LOHN_REFERENZ.p90, key: 'zoneUpperMid' },
    { min: LOHN_REFERENZ.p90, max: scaleMax, key: 'zoneHigh', sub: 'zoneHighSub' },
  ];
  const activeZone = zones.find(z => incomeVergleich <= z.max) || zones[zones.length - 1];

  const marks = [
    { value: median, form: 'dot', color: valenceColor },
  ];
  // Branchen-Marke: Median der in der Finanz-Übersicht angetippten Branche. Neutraler Strich —
  // eine Branche ist nicht „gut"/„schlecht", das ist reine Orientierung, kein Werturteil.
  // Ersetzt den früheren Durchschnitt-Strich: der BFS-Mittelwert steht in KEINER zitierbaren
  // Quelle (nur STAT-TAB) — eine erfundene Zahl auf einer Tatsachen-Marke ist der Runde-8-Fehler.
  if (branchMark && branchMark.lohn < scaleMax) {
    marks.push({ value: branchMark.lohn, form: 'line', color: palette.mid });
  }
  if (mindestlohn && mindestlohn.monat < scaleMax) {
    marks.unshift({ value: mindestlohn.monat, form: 'exclaim', color: mlBreached ? palette.roseDeep : palette.text });
  }

  const fmt = (n) => zahl(n);

  return React.createElement('div', { style: card },
    React.createElement('div', {
      style: { fontWeight: weight.semi, color: palette.text, marginBottom: space.sm + 'px' },
    }, t('lohnEinordnung.title')),

    // Quantil-Grenzen über dem Balken (p10 / p90) als belegte Zahlen an ihren Bubble-Kanten.
    React.createElement('div', {
      style: { position: 'relative', height: '15px', marginBottom: '4px', fontSize: '11px', color: palette.soft },
    },
      React.createElement('span', { style: { position: 'absolute', left: '25%', transform: 'translateX(-50%)', whiteSpace: 'nowrap' } }, betrag(LOHN_REFERENZ.p10)),
      React.createElement('span', { style: { position: 'absolute', left: '75%', transform: 'translateX(-50%)', whiteSpace: 'nowrap' } }, betrag(LOHN_REFERENZ.p90))
    ),

    React.createElement(Barometer, {
      palette, isDark: isDarkMode, value: Math.min(incomeVergleich, scaleMax), fillColor: arbeitColor,
      marks, zones,
      ariaLabel: [
        t('lohnEinordnung.aria', { amount: fmt(incomeVergleich), median: fmt(median) }),
        t('lohnEinordnung.readout' + rel.charAt(0).toUpperCase() + rel.slice(1)),
        t('lohnEinordnung.' + activeZone.key),
        mlBreached ? t('lohnEinordnung.mindestlohnBreachedLine') : null,
        branchMark ? t('branche.' + branchMark.key) + ' ' + betrag(branchMark.lohn) : null,
      ].filter(Boolean).join(' '),
    }),

    // Zonen-Namen UNTER der jeweiligen Bubble (kategorial → gleich breit, kein Überlappen).
    // Rand-Zonen tragen zusätzlich das vertraute Klartext-Wort (Tieflohn / Spitzenlohn).
    React.createElement('div', {
      style: { position: 'relative', height: '30px', marginTop: '4px', marginBottom: space.sm + 'px', fontSize: '10px' },
    }, zones.map((z, i) => {
      const center = ((i + 0.5) / zones.length) * 100;
      const isActive = z.key === activeZone.key;
      return React.createElement('div', {
        key: 'zl' + i,
        style: {
          position: 'absolute', left: center + '%', transform: 'translateX(-50%)', top: 0,
          textAlign: 'center', width: (100 / zones.length - 1) + '%',
          color: isActive ? palette.text : palette.mid, fontWeight: isActive ? weight.medium : weight.regular,
          lineHeight: 1.25,
        },
      },
        t('lohnEinordnung.' + z.key),
        z.sub && React.createElement('div', { style: { color: palette.soft, fontWeight: weight.regular } }, t('lohnEinordnung.' + z.sub))
      );
    })),

    // Regel «Zahl» (Matrix §10): unter dem Bild die Hauptzahl gross, wie auf der Kachel «Lohn». Bild-Beschriftung —
    // der Satz darunter und das aria-Label sagen es.
    React.createElement('div', {
      'data-instrument-zahl': 'lohn', 'aria-hidden': 'true',
      style: { fontSize: text['2xl'], fontWeight: weight.semi, lineHeight: 1.1, color: palette.text, fontVariantNumeric: 'tabular-nums', marginBottom: space.xs + 'px' },
    }, lohnLageWert(state)),

    // Werte-Zeile — Ihr Lohn LINKS, Median RECHTS (Entscheid Stebler Studios 2026-07-18).
    // Die Legenden-Marken spiegeln die Marken auf dem Balken (Füllung in `arbeitColor`,
    // Punkt in `valenceColor`) — eine Marke, eine Farbe.
    // ⚠️ a11y: `valenceColor` ist die GRAFIK-Farbe (3:1); als Text gilt die Deep-Variante.
    // Jeder Eintrag bleibt ganz (Abnahme F6: «Ihr Lohn: CHF / 6’472» brach bei 375 px mitten im Eintrag).
    React.createElement('div', {
      style: { display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2px ' + space.md + 'px', fontSize: text.xs, color: palette.mid },
    },
      // Der längere Eintrag «… auf 40 Std. pro Woche gerechnet …» darf umbrechen, sonst wird er auf 375 px zu breit.
      React.createElement('span', { style: { color: palette.text, fontWeight: weight.medium, whiteSpace: (partTime || overFullTime) ? 'normal' : 'nowrap' } },
        React.createElement(LegendenMarke, { form: 'fuellung', color: arbeitColor, palette }),
        // F7-K2-3 (27.10.2026): Der Wert hier ist auf 40 Std. umgerechnet (BFS-Norm). Ohne diesen Zusatz las
        // man neben dem Dashboard («≈ brutto CHF 6’796») eine zweite, scheinbar widersprüchliche Bruttozahl.
        t((partTime || overFullTime) ? 'lohnEinordnung.yourWage40' : 'lohnEinordnung.yourWage', { amount: fmt(incomeVergleich) })),
      React.createElement('span', { style: { color: readoutColor, whiteSpace: 'nowrap' } },
        React.createElement(LegendenMarke, { form: 'punkt', color: valenceColor, palette }),
        t('lohnEinordnung.median') + ': ' + betrag(median))
    ),

    React.createElement('div', {
      style: { fontSize: text.sm, color: readoutColor, fontWeight: weight.medium, marginTop: space.sm + 'px', lineHeight: leading.normal },
    }, t('lohnEinordnung.readout' + rel.charAt(0).toUpperCase() + rel.slice(1))),

    mindestlohn && React.createElement('div', {
      style: { fontSize: text.xs, color: mlBreached ? palette.roseDeep : palette.mid, marginTop: space.xs + 'px', lineHeight: leading.normal },
    },
      t('lohnEinordnung.mindestlohnLine', { amount: fmt(mindestlohn.monatVollzeit), stunde: zahl(mindestlohn.chfStunde, { stellen: 2 }), jahr: mindestlohn.jahr }),
      // Der Unterschreitungs-Satz sagt «darunter» und gehört darum direkt hinter den Mindestlohn; erst danach der
      // Branchensatz, sonst bezöge sich «darunter» auf dessen Obergrenze (Text-Befund zu #960).
      mlBreached ? ' ' + t('lohnEinordnung.mindestlohnBreachedLine') : '',
      // Tessin: gestufter Satz — sonst stünde der tiefste Satz da, als wäre er der Mindestlohn aller Branchen
      // (Befund swiss-precision-pruefer 17.12.2026).
      mindestlohn.obergrenze ? ' ' + t('lohnEinordnung.mindestlohnBranche', { obergrenze: zahl(mindestlohn.obergrenze, { stellen: 2 }) }) : '',
      mlBreached ? ' ' + t('lohnCheck.ausnahmen') : '',
      // Qualifiziert konform: Basislohn unter dem vollen, aber über dem reduzierten Boden —
      // gesetzeskonform, SOFERN der 13. angerechnet wird (in BS nur anteilig-monatlich).
      konformMit13 ? ' ' + t('lohnEinordnung.konformMit13Line') : '',
      // 12/13-Spalt, 13.-Frage offen: kein Urteil, ruhige Einladung (reuse lohnCheck-String).
      dreizehnterUnklar ? ' ' + t('lohnCheck.dreizehnterUnklar') : ''
    ),

    // Jahres-Riegel (data/lohnCheck.js): der Kanton kennt einen Mindestlohn, aber für das laufende
    // Jahr ist kein Satz belegt — dann weder Marke noch Betrag, nur dieser Satz.
    mindestlohnNichtBelegt && React.createElement('div', {
      style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs + 'px', lineHeight: leading.normal },
    }, t('lohnEinordnung.mindestlohnJahrNichtBelegt', { jahr: mindestlohnNichtBelegt.jahr, laufend: mindestlohnNichtBelegt.laufendesJahr })),

    // «So ist gerechnet» (Entscheid Stebler Studios 23.10.2026, «Barometer und Ruhe»; gebaut Abnahme F6, 25.10.2026):
    // die drei langen Hinweise zur Rechnung zugeklappt, Texte unverändert. Der Mindestlohn bleibt offen.
    React.createElement('details', { 'data-teil': 'lohn-so-gerechnet', style: { marginTop: space.sm + 'px' } },
      React.createElement('summary', { style: { cursor: 'pointer', minHeight: '44px', display: 'flex', alignItems: 'center', fontSize: text.xs, color: palette.mid, fontWeight: weight.medium } },
        t('lohnEinordnung.soIstGerechnet')),
      // Die Kette zeigt, wie die Beträge zusammenhängen. Wo sie nichts Haltbares sagen kann, bleiben die drei Hinweise.
      kette && React.createElement('ul', { 'data-teil': 'lohn-kette', style: { listStyle: 'none', margin: 0, padding: 0, fontSize: text.xs, color: palette.mid, lineHeight: leading.normal } },
        kette.zeilen.map((z) => React.createElement('li', { key: z.key, style: { marginTop: space.xs + 'px' } },
          t('lohnEinordnung.' + z.key, { betrag: fmt(z.betrag), stunden: z.stunden, jahr: z.jahr })))
      ),
      kette?.hinweis13 && React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs + 'px', lineHeight: leading.normal } }, t('lohnEinordnung.ketteHinweis13')),
      // BFS: Die Löhne von Lernenden und Praktikant:innen zählen im Median nicht mit.
      kette && React.createElement('div', { 'data-teil': 'lohn-kette-lernende', style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs + 'px', lineHeight: leading.normal } }, t('lohnEinordnung.ketteLernende')),
      // Netto-Nutzerin: das Brutto ist geschätzt — ausdrücklich ausweisen (Wahrheits-Disziplin).
      !kette && geschaetzt && React.createElement('div', {
        style: { fontSize: text.xs, color: palette.mid, lineHeight: leading.normal },
      }, t('lohnEinordnung.geschaetztAusNetto', { netto: fmt(incomeRoh) })),
      !kette && React.createElement('div', {
        style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs + 'px', lineHeight: leading.normal },
      }, partTime ? t('lohnEinordnung.fteNote', { hours: hoursPerWeek, fte: fmt(incomeFTE), actual: fmt(income) })
        : overFullTime ? t('lohnEinordnung.overFteNote', { hours: hoursPerWeek, fte: fmt(incomeFTE), actual: fmt(income) })
        : t('lohnEinordnung.fulltimeNote')),
      // Die Basis des Vergleichs IMMER ausweisen (Stebler Studios): mit 13. enthält der
      // Vergleichswert den anteiligen 13. (×13/12, standardisiert wie der BFS-Median); ohne 13.
      // wird der Basislohn direkt verglichen — mit Hinweis, dass ein 13. den Wert hebt.
      !kette && React.createElement('div', {
        style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs + 'px', lineHeight: leading.normal },
      }, hat13
        ? t('lohnEinordnung.dreizehnterNote', { fte: fmt(incomeFTE) })
        : t('lohnEinordnung.ohneDreizehnterNote'))
    ),

    React.createElement('div', {
      style: { fontSize: text.xs, color: palette.soft, marginTop: space.xs + 'px', fontStyle: 'italic' },
    }, renderSource(t('lohnEinordnung.source', { median: fmt(median), jahr: LOHN_REFERENZ.jahr }), null, t)),
    artZeile
  );
};

export default LohnEinordnung;
