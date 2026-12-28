import React, { useEffect, useState } from 'react';
import { text, weight, space, radius, leading, visuallyHiddenStyle } from '../../config/tokens.js';
import { ladeIPVModelle } from '../../config/cantonalData.js';
import { betragText } from '../../components/BetragText.jsx';
import { betrag, betraegeVerborgen } from '../../utils/geld.js';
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
// Ein Satz mit «CHF {x}» als Element: der Betrag über betragText, damit «Beträge verbergen» nicht als
// «Punkt Punkt Punkt» angesagt wird (a11y-Prüfung 06.12.2026 abends, BetragText.jsx). t(key) ohne Parameter gibt die
// Vorlage mit Platzhalter zurück; sie wird am «CHF {…}» geteilt. Ohne Treffer: der Satz wie bisher.
const PLATZHALTER = /CHF[\s\u00a0\u202f]?\{\w+\}/;
export function satzMitBetrag(t, key, wert) {
  const vorlage = t(key);
  const teile = typeof vorlage === 'string' ? vorlage.split(PLATZHALTER) : [];
  if (teile.length !== 2) return t(key, { betrag: wert, zusatz: wert, grenze: wert });
  return React.createElement(React.Fragment, null, teile[0], betragText(t, wert), teile[1]);
}

const grundText = (t, z) => {
  if (z.key === 'mietzins' && !GRUENDE_MIT_TEXT.includes(z.grund)) return t(K + 'grund.mietzinsNichtPruefbar');
  if (z.grund === 'mietzinsGrenze') return satzMitBetrag(t, K + 'grund.mietzinsGrenze', z.grenzeJahr);
  return t(K + 'grund.' + (GRUENDE_MIT_TEXT.includes(z.grund) ? z.grund : 'sonst'));
};

const vorzeichen = (n) => (n < 0 ? '− ' : n > 0 ? '+ ' : '');

// Für die Ansage: ein Betrag als Text, bei «Beträge verbergen» die gesprochene Fassung.
const betragGesprochen = (t, n) => (betraegeVerborgen() ? t('common.betragVerborgen') : betrag(n));

// Was als Mehrlohn zählt: leer = nichts; negativ, nicht lesbar oder über dem Höchstwert = ungültig (Hinweis am Feld).
export const ZUSATZ_MAX = 100000;
export function leseZusatz(eingabe) {
  const roh = String(eingabe ?? '').trim();
  if (roh === '') return { zusatz: 0, ungueltig: false };
  const n = Number(roh);
  if (!Number.isFinite(n) || n < 0 || n > ZUSATZ_MAX) return { zusatz: 0, ungueltig: true };
  return { zusatz: Math.round(n), ungueltig: false };
}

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
  const { zusatz, ungueltig } = leseZusatz(eingabe);
  const r = schwelleneffekt(data, { zusatzBruttoMonat: zusatz });
  // Ansage für Bildschirmleser erst beim Verlassen des Felds oder mit Enter, nicht bei jedem Tastendruck
  // (a11y-Prüfung 06.12.2026 abends, WCAG 4.1.3). Die Anzeige rechnet weiter live.
  const [ansage, setAnsage] = useState('');
  const ansagen = () => {
    if (!r.angeboten) return setAnsage(t(K + 'nichtAngeboten.' + r.grund));
    const teil = (label, wert) => t(K + label) + ': ' + (wert == null ? t(K + 'keineZahl') : betragGesprochen(t, wert));
    setAnsage(teil('sofort', r.bleibtSofort) + '. ' + teil('spaeter', r.bleibtSpaeter) + '.');
  };

  const feld = h('div', { style: { maxWidth: '260px' } },
    h('label', { htmlFor: 'schwelle-zusatz', style: { display: 'block', fontSize: text.xs, color: palette.mid, marginBottom: space.xs + 'px' } }, t(K + 'label')),
    h('input', {
      id: 'schwelle-zusatz', type: 'number', inputMode: 'numeric', min: 0, max: ZUSATZ_MAX, step: 1,
      value: eingabe, onChange: (ev) => setEingabe(ev.target.value),
      onBlur: ansagen, onKeyDown: (ev) => { if (ev.key === 'Enter') ansagen(); },
      'aria-invalid': ungueltig || undefined,
      'aria-describedby': 'schwelle-hinweis' + (ungueltig ? ' schwelle-fehler' : ''),
      style: {
        width: '100%', padding: '12px', fontSize: text.body, boxSizing: 'border-box',
        // feldrand statt border: border ist Schmuck-Haarlinie (~1,2:1), feldrand ≥ 3:1 (WCAG 1.4.11, Querschnitt 1 C-A).
        border: '1px solid ' + (palette.feldrand || palette.border), borderRadius: radius.md + 'px',
        background: palette.surface, color: palette.text, fontFamily: 'inherit',
      },
    }),
    ungueltig && h('p', { id: 'schwelle-fehler', style: { ...klein, color: palette.text, fontWeight: weight.medium } }, t(K + 'eingabeUngueltig')),
    h('p', { id: 'schwelle-hinweis', style: klein }, t(K + 'durchspielen')),
    h('div', { 'aria-live': 'polite', 'aria-atomic': true, style: visuallyHiddenStyle }, ansage)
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
        satzMitBetrag(t, K + (z.pkEintritt ? 'pkEintritt' : 'davonPk'), z.davonPensionskasse)),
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
    h('p', { style: { ...satz, fontWeight: weight.medium } }, satzMitBetrag(t, K + 'vonZusatz', zusatz)),
    h('ul', { style: { listStyle: 'none', padding: 0, margin: space.sm + 'px 0 0' } }, r.zeilen.map(zeile)),
    // «Von 100 Franken bleiben …» gestrichen (sozio 06.12.2026 abends): ein Durchschnitt über den Mehrlohn, der bei
    // Schwellen in Stufen falsch auf jeden Hunderter übertragen würde.
    h('div', { style: { marginTop: space.xs + 'px' } },
      ergebnis('sofort', r.bleibtSofort),
      ergebnis('spaeter', r.bleibtSpaeter),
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
