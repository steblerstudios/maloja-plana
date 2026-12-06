import React, { useEffect, useState } from 'react';
import { text, weight, space, radius, leading } from '../../config/tokens.js';
import { ladeIPVModelle } from '../../config/cantonalData.js';
import { betragText, betragsZahl } from '../../components/BetragText.jsx';
import { knopfStil } from '../../components/PrimaryButton.jsx';
import { schwelleneffekt, ZEILEN_ART } from './schwelle.js';

// Schwelleneffekt-Simulator · Ansicht (Abschnitt 4). «Was bleibt, wenn ich mehr verdiene?»
// Steht im Kapitel Finanzen unter «Mehr dazu» (Entscheid Stebler Studios 06.12.2026) und wird erst beim
// Aufklappen gezeichnet. Rechnung, Regeln und Quellen: ./schwelle.js. Bauplan: _werkbank/SCHWELLENEFFEKT-BAUPLAN-2026-12-06.md.
//
// Drei Zustände: laden (die IPV-Kantonsmodule laden nach), Fehler (Laden gescheitert: gerechnet wird trotzdem,
// die IPV-Zeile steht dann auf «keine Zahl»), Ergebnis. Nicht angeboten: ein Satz mit dem Grund.
// Zum Durchspielen: nichts wird gespeichert.
// Beträge über betragText (Sichtschutz «Beträge verbergen»), Vorzeichen davor. Nur Franken, kein Prozent
// (Fachprüfung sozio 06.12.2026).

const K = 'chapters.finanzen.schwelle.';

// Gründe mit eigenem Text; alle übrigen bekommen den allgemeinen Satz (grund.sonst).
const GRUENDE_MIT_TEXT = [
  'steuerbarDirekt', 'brutto', 'quellensteuer', 'quellensteuerG', 'partner', 'partnerOffen', 'ausserhalb', 'laden',
  'sozialhilfe', 'mietzinsGrenze', 'mietzinsKannSinken', 'steuerjahr', 'lernend', 'grenzgaenger', 'sozialhilfeUngeprueft',
];
const grundText = (t, z) => {
  if (z.key === 'mietzins' && !GRUENDE_MIT_TEXT.includes(z.grund)) return t(K + 'grund.mietzinsNichtPruefbar');
  if (z.grund === 'mietzinsGrenze') return t(K + 'grund.mietzinsGrenze', { grenze: betragsZahl(z.grenzeJahr) });
  return t(K + 'grund.' + (GRUENDE_MIT_TEXT.includes(z.grund) ? z.grund : 'sonst'));
};

const vorzeichen = (n) => (n < 0 ? '− ' : n > 0 ? '+ ' : '');

export function SchwelleSimulator({ palette, t, data, onNavigate }) {
  const [eingabe, setEingabe] = useState('500');
  const [stand, setStand] = useState('laden'); // 'laden' | 'bereit' | 'fehler'
  useEffect(() => {
    let aktiv = true;
    ladeIPVModelle()
      .then(() => { if (aktiv) setStand('bereit'); })
      .catch(() => { if (aktiv) setStand('fehler'); });
    return () => { aktiv = false; };
  }, []);
  return React.createElement(SchwelleAnsicht, { palette, t, data, onNavigate, eingabe, setEingabe, stand });
}

// Ohne eigenen Zustand, damit sich jeder der drei Zustände testen lässt (__tests__/SchwelleSimulator.test.js).
export function SchwelleAnsicht({ palette, t, data, onNavigate, eingabe, setEingabe, stand }) {
  const h = React.createElement;

  const klein = { fontSize: text.xs, color: palette.mid, lineHeight: leading.normal, margin: space.xs + 'px 0 0' };
  const satz = { fontSize: text.sm, color: palette.text, lineHeight: leading.normal, margin: space.sm + 'px 0 0' };
  const zusatz = Math.max(0, Math.round(Number(eingabe) || 0));
  const r = schwelleneffekt(data, { zusatzBruttoMonat: zusatz });

  const feld = h('div', { style: { maxWidth: '260px' } },
    h('label', { htmlFor: 'schwelle-zusatz', style: { display: 'block', fontSize: text.xs, color: palette.mid, marginBottom: space.xs + 'px' } }, t(K + 'label')),
    h('input', {
      id: 'schwelle-zusatz', type: 'number', inputMode: 'numeric', min: 0, step: 50,
      value: eingabe, onChange: (ev) => setEingabe(ev.target.value),
      style: {
        width: '100%', padding: '12px', fontSize: text.body, boxSizing: 'border-box',
        border: '1px solid ' + palette.border, borderRadius: radius.md + 'px',
        background: palette.surface, color: palette.text, fontFamily: 'inherit',
      },
    }),
    h('p', { style: klein }, t(K + 'durchspielen'))
  );

  if (stand === 'laden') {
    return h('div', { 'data-teil': 'schwelle', 'aria-busy': true }, feld, h('p', { role: 'status', style: satz }, t(K + 'laden')));
  }

  if (!r.angeboten) {
    return h('div', { 'data-teil': 'schwelle' }, feld, h('p', { role: 'status', style: satz }, t(K + 'nichtAngeboten.' + r.grund)));
  }

  const zeile = (z) => {
    const mitZahl = z.art === ZEILEN_ART.BETRAG;
    return h('li', { key: z.key, style: { padding: space.sm + 'px 0', borderBottom: '1px solid ' + palette.border + '66' } },
      h('div', { style: { display: 'flex', justifyContent: 'space-between', gap: space.md + 'px', fontSize: text.sm, color: palette.text } },
        h('span', null, t(K + 'zeile.' + z.key), h('span', { style: { color: palette.mid, fontSize: text.xs } }, ' · ', t(K + 'zeitpunkt.' + z.zeitpunkt))),
        h('span', { style: { fontVariantNumeric: 'tabular-nums', fontWeight: weight.medium, color: mitZahl ? palette.text : palette.mid, whiteSpace: 'nowrap' } },
          mitZahl ? betragText(t, Math.abs(z.delta), undefined, vorzeichen(z.delta)) : t(K + 'keineZahl'))),
      !mitZahl && h('p', { style: klein }, grundText(t, z)),
      z.key === 'abzuege' && z.davonPensionskasse > 0 && h('p', { style: klein },
        t(K + (z.pkEintritt ? 'pkEintritt' : 'davonPk'), { betrag: betragsZahl(z.davonPensionskasse) })),
      z.key === 'steuern' && mitZahl && h('p', { style: klein }, t(K + 'steuerStand', { jahr: String(z.steuerjahr) })),
      z.key === 'ipv' && mitZahl && z.vorbehaltKey && h('p', { style: klein }, t(z.vorbehaltKey, z.noteParams || {}))
    );
  };

  const ergebnis = (labelKey, wert) => h('div', { style: { display: 'flex', justifyContent: 'space-between', gap: space.md + 'px', padding: space.sm + 'px 0', fontSize: text.sm, color: palette.text } },
    h('span', { style: { fontWeight: weight.semi } }, t(K + labelKey)),
    h('span', { style: { fontVariantNumeric: 'tabular-nums', fontWeight: weight.semi, color: palette.text, whiteSpace: 'nowrap' } },
      wert == null ? t(K + 'keineZahl') : betragText(t, wert)));

  const gesperrt = r.gesperrt.length > 0;
  const nichtGerechnet = r.nichtGerechnet.map((k) => t(K + 'nichtGerechnetListe.' + k)).join(', ');

  return h('div', { 'data-teil': 'schwelle' },
    feld,
    h('p', { style: { ...satz, fontWeight: weight.medium } }, t(K + 'vonZusatz', { zusatz: betragsZahl(zusatz) })),
    h('ul', { style: { listStyle: 'none', padding: 0, margin: space.sm + 'px 0 0' } }, r.zeilen.map(zeile)),
    h('div', { 'aria-live': 'polite', style: { marginTop: space.xs + 'px' } },
      ergebnis('sofort', r.bleibtSofort),
      ergebnis('spaeter', r.bleibtSpaeter),
      !gesperrt && r.bleibtSpaeter > 0 && zusatz > 0 && h('p', { style: klein },
        t(K + 'von100', { n: betragsZahl(Math.round((r.bleibtSpaeter / zusatz) * 100)) })),
      !gesperrt && r.bleibtSpaeter == null && h('p', { style: klein }, t(K + 'spaeterOffen'))
    ),
    r.gesperrt.map((g) => h('p', { key: g, role: 'note', style: { ...satz, color: palette.text } }, t(K + 'gesperrt.' + g))),
    r.gesperrt.includes('sozialhilfe') && h('button', {
      type: 'button', onClick: () => onNavigate('sozialhilfe'),
      style: { ...knopfStil(palette, 'neben'), marginTop: space.sm + 'px' },
    }, t(K + 'zurSozialhilfe')),
    stand === 'fehler' && h('p', { role: 'status', style: klein }, t(K + 'fehler')),
    r.hinweise.map((k) => h('p', { key: k, style: klein }, t(K + 'hinweis.' + k))),
    h('p', { style: klein }, t(K + 'nichtGerechnet', { liste: nichtGerechnet })),
    h('p', { style: klein }, t(K + 'hinweis.zeit')),
    h('p', { style: klein }, t(K + 'hinweis.modell'))
  );
}
