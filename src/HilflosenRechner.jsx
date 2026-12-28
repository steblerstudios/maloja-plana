import React, { useState, useEffect } from 'react';
import { ErgebnisArt } from './components/ErgebnisArt.jsx';
import { ExternerLink } from './components/ExternerLink.jsx';
import { text, weight, space, radius, leading } from './config/tokens.js';
import { betrag } from './utils/geld.js';
import { betragText } from './components/BetragText.jsx';
import { berechneHilflosenentschaedigung, heErgebnis, GRADE } from './data/hilflosenentschaedigung.js';
import { auswahlStil, linkStil, SecondaryButton } from './components/PrimaryButton.jsx';
import { Icon } from './IconSystem.jsx';
import { openPrintWindow } from './utils/helpers.js';
import { heBlattHtml } from './data/heVorbereitungsblatt.js';

// Hilflosenentschädigung — kleiner Rechner, eingebettet in die Abläufe «Angehörige pflegen» und
// «Krankheit & IV» (keine eigene Seite, Entscheid «Seiten bündeln» 24.10.2026).
// Fragt: wer zahlt (IV / AHV / Kind), Wohnform, Grad. Ohne Grad zeigt er nur die Spanne — den
// Grad legt die IV-Stelle fest. Beträge und Quellen: data/hilflosenentschaedigung.js.
// Nichts wird gespeichert; die Antworten leben nur in dieser Ansicht.
// 21.12.2026: Vorbereitungsblatt (data/heVorbereitungsblatt.js) — Druck aus den Antworten und dem Profil
// (`data`, nur gelesen). `fuerStandard`: im Pflege-Ablauf geht es um die begleitete Person, in «Krankheit & IV»
// meist um einen selbst. Der Rechner liegt nur in nachgeladenen Seiten, darum kostet der Import das Startbündel nichts.

const PERSON = ['iv', 'ahv', 'kind'];

// `onErgebnis` (optional): meldet das Ergebnis samt `person` nach oben — für die Übersicht im
// Pflege-Ablauf. Ohne das Prop (z. B. in IvVerfahren) verhält sich der Rechner wie bisher.
export const HilflosenRechner = ({ palette, t, onErgebnis, data, lang, fuerStandard = 'ich' }) => {
  const [fuer, setFuer] = useState(fuerStandard === 'andere' ? 'andere' : 'ich');
  const [person, setPerson] = useState('iv');
  const [wohnen, setWohnen] = useState('zuhause');
  const [grad, setGrad] = useState(null);
  const [besitzstandIV, setBesitzstandIV] = useState(false);
  const [intensivStunden, setIntensivStunden] = useState(0);

  const minderjaehrig = person === 'kind';
  const traeger = person === 'ahv' ? 'ahv' : 'iv';
  const r = berechneHilflosenentschaedigung({ traeger, grad, wohnen, minderjaehrig, besitzstandIV, intensivStunden });
  // Abhängig von den Eingaben, nicht von `r` (das ist bei jedem Rendern ein neues Objekt).
  useEffect(() => {
    if (onErgebnis) onErgebnis({ ...berechneHilflosenentschaedigung({ traeger, grad, wohnen, minderjaehrig, besitzstandIV, intensivStunden }), person });
  }, [onErgebnis, person, traeger, grad, wohnen, minderjaehrig, besitzstandIV, intensivStunden]);
  const chf = (v) => betrag(v); // utils/geld.js: verbirgt mit dem Sichtschutz

  const s = {
    wrap: { marginTop: space.sm + 'px' },
    frage: { fontSize: text.sm, color: palette.text, fontWeight: weight.medium, margin: space.sm + 'px 0 ' + space.xs + 'px' },
    row: { display: 'flex', flexWrap: 'wrap', gap: space.xs + 'px' },
    toggle: (active) => ({ ...auswahlStil(palette, active), padding: '8px 16px', fontSize: text.sm, fontWeight: active ? weight.semi : weight.normal, minHeight: '44px' }),
    result: { marginTop: space.md + 'px', padding: space.md + 'px', background: palette.sage + '22', border: '1px solid ' + palette.sage, borderRadius: radius.lg + 'px' },
    resultLabel: { fontSize: text.xs, color: palette.mid, marginBottom: '2px' },
    big: { fontSize: text.lg, fontWeight: weight.bold, color: palette.text, fontVariantNumeric: 'tabular-nums' },
    sub: { fontSize: text.xs, color: palette.mid, marginTop: '2px', lineHeight: leading.relaxed },
    note: { fontSize: text.xs, color: palette.mid, lineHeight: leading.relaxed, marginTop: space.sm + 'px' },
    blatt: { marginTop: space.md + 'px', paddingTop: space.sm + 'px', borderTop: '1px solid ' + palette.border },
    extLink: { ...linkStil(palette), display: 'inline-block', fontSize: text.sm, fontWeight: weight.medium, marginTop: space.sm + 'px' },
  };

  const auswahl = (frage, optionen, wert, setzen) =>
    React.createElement('div', { role: 'group', 'aria-label': frage },
      React.createElement('div', { style: s.frage }, frage),
      React.createElement('div', { style: s.row },
        optionen.map((o) => React.createElement('button', {
          key: String(o.v), type: 'button', 'aria-pressed': wert === o.v,
          style: s.toggle(wert === o.v), onClick: () => setzen(o.v),
        }, o.l))
      )
    );

  // Ergebnis-Box: Betrag, Spanne oder ein ruhiger Satz, warum es keinen Betrag gibt.
  let ergebnisInhalt;
  if (r.grund === 'minderjaehrig_heim') {
    ergebnisInhalt = React.createElement('div', { style: s.sub }, t('hilflos.kindHeim'));
  } else if (r.grund === 'besitzstand_klaeren') {
    ergebnisInhalt = React.createElement('div', { style: s.sub }, t('hilflos.besitzstandKlaeren'));
  } else if (r.grund === 'ahv_leicht_heim') {
    ergebnisInhalt = React.createElement('div', { style: s.sub }, t('hilflos.ahvLeichtHeim'));
  } else if (r.grund === 'grad_offen') {
    ergebnisInhalt = [
      React.createElement('div', { key: 'l', style: s.resultLabel }, t('hilflos.spanneLabel')),
      React.createElement('div', { key: 'b', style: s.big }, betragText(t, [r.spanne.min, r.spanne.max], {}, '', ' / ' + t('hilflos.monat'))),
      React.createElement('div', { key: 's', style: s.sub }, t('hilflos.gradWaehlen')),
    ];
  } else {
    ergebnisInhalt = [
      React.createElement('div', { key: 'l', style: s.resultLabel }, t('hilflos.resultLabel')),
      React.createElement('div', { key: 'b', style: s.big }, betragText(t, r.totalMonat, {}, '', ' / ' + t('hilflos.monat'))),
      React.createElement('div', { key: 's', style: s.sub },
        '≈ ' + chf(r.totalJahr) + ' / ' + t('hilflos.jahr')
        + (r.intensivMonat ? ' · ' + t('hilflos.davonIntensiv', { betrag: chf(r.intensivMonat) }) : '')),
      r.besitzstand && React.createElement('div', { key: 'bs', style: s.sub }, t('hilflos.besitzstandNote')),
    ];
  }

  const gradOptionen = [
    ...GRADE.map((g) => ({ v: g, l: t('hilflos.grad.' + g) })),
    { v: null, l: t('hilflos.grad.offen') },
  ];

  return React.createElement('div', { style: s.wrap },
    auswahl(t('hilflos.frageWer'), PERSON.map((p) => ({ v: p, l: t('hilflos.wer.' + p) })), person, setPerson),
    auswahl(t('hilflos.frageWohnen'), [
      { v: 'zuhause', l: t('hilflos.wohnen.zuhause') },
      { v: 'heim', l: t('hilflos.wohnen.heim') },
    ], wohnen, setWohnen),
    auswahl(t('hilflos.frageGrad'), gradOptionen, grad, setGrad),
    React.createElement('div', { style: s.note }, t('hilflos.gradErklaerung')),
    // Lebenspraktische Begleitung gilt nur bei der IV, für Erwachsene zu Hause (IVG Art. 42 Abs. 3,
    // Art. 42bis Abs. 5) — die AHV kennt sie nicht.
    person === 'iv' && wohnen === 'zuhause' && React.createElement('div', { style: s.note }, t('hilflos.gradBegleitung')),
    person !== 'kind' && React.createElement('div', { style: s.note }, t('hilflos.aufschubNote')),
    person === 'ahv' && auswahl(t('hilflos.frageBesitzstand'), [
      { v: false, l: t('common.no') },
      { v: true, l: t('common.yes') },
    ], besitzstandIV, setBesitzstandIV),
    minderjaehrig && wohnen === 'zuhause' && auswahl(t('hilflos.frageIntensiv'), [
      { v: 0, l: t('hilflos.intensiv.keine') },
      { v: 4, l: t('hilflos.intensiv.h', { n: 4 }) },
      { v: 6, l: t('hilflos.intensiv.h', { n: 6 }) },
      { v: 8, l: t('hilflos.intensiv.h', { n: 8 }) },
    ], intensivStunden, setIntensivStunden),
    React.createElement('div', { style: s.result, 'aria-live': 'polite' }, ergebnisInhalt),
    React.createElement(ErgebnisArt, { palette, t, ergebnis: heErgebnis({ grad }) }),
    React.createElement('div', { style: s.note }, t('hilflos.stand', { jahr: r.jahr })
      + (r.belegt ? '' : ' ' + t('hilflos.nichtNachgefuehrt'))),
    r.gerechnet && React.createElement('div', { style: s.note }, t('hilflos.gerechnetNote', { jahr: r.jahr })),
    minderjaehrig && React.createElement('div', { style: s.note }, t('hilflos.proTag')),
    React.createElement('div', { style: s.note },
      t(minderjaehrig ? 'hilflos.wartezeitKind' : r.traeger === 'ahv' ? 'hilflos.wartezeitAhv' : 'hilflos.wartezeitIv')),
    React.createElement('div', { style: s.note }, t('hilflos.unabhaengig')),
    React.createElement('div', { style: s.note }, t(r.traeger === 'ahv' ? 'hilflos.voraussetzungAhv' : 'hilflos.voraussetzungIv')),
    React.createElement('div', { style: s.note }, t(r.traeger === 'ahv' ? 'hilflos.folgenAhv' : 'hilflos.folgen')),
    React.createElement(ExternerLink, {
      t, style: s.extLink,
      // Merkblätter gibt es auf d/f/i; en und rm führen aufs deutsche (hilflos.merkblattSprache).
      href: 'https://www.ahv-iv.ch/p/' + (r.traeger === 'ahv' ? '3.01' : '4.13') + '.' + t('hilflos.merkblattSprache'),
    }, t(r.traeger === 'ahv' ? 'hilflos.linkAhv' : 'hilflos.linkIv')),
    // Vorbereitungsblatt: nur lesen, drucken. Beim Kind ist das Blatt immer für das Kind (eigene Angaben unter «Eltern»).
    React.createElement('div', { style: s.blatt },
      !minderjaehrig && auswahl(t('heBlatt.fuerWen'), [
        { v: 'ich', l: t('heBlatt.fuer.ich') },
        { v: 'andere', l: t('heBlatt.fuer.andere') },
      ], fuer, setFuer),
      !minderjaehrig && fuer === 'andere' && React.createElement('div', { style: s.note }, t('heBlatt.fuerAndereHinweis')),
      React.createElement(SecondaryButton, {
        palette, 'data-he-blatt': '', style: { minHeight: '44px', marginTop: space.sm + 'px' },
        icon: React.createElement(Icon, { name: 'drucker', size: 16 }),
        onClick: () => openPrintWindow(heBlattHtml({ daten: data, rechner: { person, wohnen, grad, besitzstandIV, intensivStunden }, fuer, t, lang })),
      }, t('heBlatt.knopf')),
      React.createElement('div', { style: s.note }, t('heBlatt.knopfHinweis'))
    )
  );
};

export default HilflosenRechner;
