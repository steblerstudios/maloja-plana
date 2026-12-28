import React, { useState } from 'react';
import { AblaufStep, AblaufLink, EreignisFrist, AblaufFooter, ablaufStyles, ablaufTexte } from './AblaufSchale.jsx';
import { Fristenweg, Beleg } from './components/AblaufBilder.jsx';
import { plusTage } from './utils/fristen.js';

// Betreibung erhalten — geführter Ablauf als ruhige Anti-Panik-Orientierung. Die
// kritischste Frist zuerst: 10 Tage Rechtsvorschlag (stoppt die Betreibung vorerst,
// ohne Begründung). Dann: stimmt die Forderung (zahlen/Raten vs. Rechtsvorschlag),
// Budget/Existenzminimum schützen + kostenlose Schuldenberatung + leise Brücke zum
// Lebenszustand „Verschuldet oder in Betreibung". Würdevoll, kein Strafregister-Frame.
// Kein Rat — Orientierung, keine Rechtsberatung.

// Seit 24.10.2026 der Teil «Betreibung erhalten» der Seite «Rechnung nicht bezahlt» (RechnungOffen.jsx,
// seiten-buendeln.md Gruppe E). Schritte, Frist, Texte und Quellen unverändert.
export const BetreibungTeil = ({ palette, t, onNavigate }) => {
  const s = ablaufStyles(palette);
  const { absatz, warnung, mehr } = ablaufTexte(palette, t);
  // Zustelldatum hier gehalten, damit der Rechtsvorschlag-Brief dasselbe Datum übernimmt.
  const [zustelldatum, setZustelldatum] = useState('');

  return React.createElement(React.Fragment, null,
    // Schritt 1 — Ruhe, 10-Tage-Frist Rechtsvorschlag (das Wichtigste zuerst)
    React.createElement(AblaufStep, { palette, title: t('betreibung.step1Title') },
      React.createElement('p', { style: s.stepText }, t('betreibung.step1Text')),
      React.createElement(EreignisFrist, {
        palette, t, onNavigate, id: 'betreibung-frist', frist: (d) => plusTage(d, 10),
        labelKey: 'betreibung.fristLabel', hinweisKey: 'betreibung.fristHinweis', vorbeiKey: 'betreibung.fristVorbei',
        art: 'frist', buttonKey: 'betreibung.step1Button', doneKey: 'betreibung.step1Done', calendarKey: 'betreibung.step1CalendarLink',
        reminderTitle: t('betreibung.reminderTitle'), category: 'admin',
        wert: zustelldatum, onWert: setZustelldatum,
      }),
      // Rechtsvorschlag als Brief, vorgewählt (26.09.2026).
      onNavigate && React.createElement(AblaufLink, { palette, label: t('briefe.ablaufLink.debtObjection'), onClick: () => onNavigate('briefe', undefined, { template: 'debtObjection', angaben: zustelldatum ? { zustelldatum } : null }) })
    ),

    // Schritt 2 — Stimmt die Forderung? (zahlen/Raten vs. Rechtsvorschlag)
    React.createElement(AblaufStep, { palette, title: t('betreibung.step2Title') },
      absatz('betreibung.bild.kern'),
      React.createElement(Fristenweg, { palette, t, ns: 'betreibung' }),
      warnung('betreibung.bild.fristAchtung'),
      mehr('betreibung.step2Text'),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('betreibung.step2Link'), onClick: () => onNavigate('schulden') }),
      // Rückweg zur Stufe davor (27.09.2026): wer erst eine Mahnung hat, ist hier zu früh.
      onNavigate && React.createElement(AblaufLink, { palette, label: t('betreibung.step2LinkMahnung'), onClick: () => onNavigate('mahnung') })
    ),

    // Schritt 3 — Budget/Existenzminimum schützen + kostenlose Beratung + Brücke zum
    // andauernden Lebenszustand „Verschuldet oder in Betreibung" (sammelt die Tiefe)
    React.createElement(AblaufStep, { palette, title: t('betreibung.step3Title') },
      React.createElement(Beleg, { palette, t, ns: 'betreibung', posten: [['lohn', 'offen'], ['erspartes', 'ja'], ['rente', 'nein'], ['sachen', 'nein']], neutral: true }),
      absatz('betreibung.bild.beratung'),
      mehr('betreibung.step3Text'),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('betreibung.step3Link'), onClick: () => onNavigate('sync') }),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('betreibung.step3LinkSituation'), onClick: () => onNavigate('situationen') })
    ),

    React.createElement(AblaufFooter, { palette, t, quelle: t('betreibung.quelle'), notes: [t('betreibung.footerNote'), t('trust.localOnly')] })
  );
};

export default BetreibungTeil;
