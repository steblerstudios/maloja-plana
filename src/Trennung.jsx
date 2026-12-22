import React from 'react';
import { AblaufContainer, AblaufStep, AblaufLink, AblaufFooter, ablaufStyles } from './AblaufSchale.jsx';
import { VerstehenImWerkzeug, ErklaerseiteLink } from './components/ErklaerseiteLink.jsx';

// Trennung / Scheidung — geführter Ablauf, würdevoll und ruhig (kein Konflikt-Frame).
// Beratung & Trennung vs. Scheidung, Wohnen & Adresse, Kinder & Unterhalt (inkl.
// Alimentenbevorschussung), Finanzen & Steuern (getrennte Veranlagung, Tarifwechsel,
// AHV-Splitting & Vorsorgeausgleich). Schritt 5 prüft neu entstehende Ansprüche (IPV
// neu berechnen) und führt zum Lebenszustand „Alleinerziehend". Orientierung, keine
// Rechtsberatung.

// Karte Alimentenbevorschussung des Kantonsatlas an Schritt 3 (14.11.2026), VD als «nicht gesichert».
export const Trennung = ({ palette, t, onNavigate, kanton }) => {
  const s = ablaufStyles(palette);

  return React.createElement(AblaufContainer, {
    palette, t, onNavigate, ablauf: 'trennung', icon: 'ereignisTrennung',
    title: t('trennung.title'),
    intro: t('trennung.intro'),
  },
    React.createElement(AblaufStep, { palette, title: t('trennung.step1Title') },
      React.createElement('p', { style: s.stepText }, t('trennung.step1Text'))
    ),
    React.createElement(AblaufStep, { palette, title: t('trennung.step2Title') },
      React.createElement('p', { style: s.stepText }, t('trennung.step2Text')),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('trennung.step2Link'), onClick: () => onNavigate('umzug') })
    ),
    React.createElement(AblaufStep, { palette, title: t('trennung.step3Title') },
      React.createElement('p', { style: s.stepText }, t('trennung.step3Text')),
      React.createElement(VerstehenImWerkzeug, { palette, t, karte: 'alimente', kanton }),
      // 07.12.2026: Rückweg zur Erklärseite «Kinder und Geld», Teil Unterhalt.
      React.createElement(ErklaerseiteLink, { palette, t, view: 'trennung' })
    ),
    React.createElement(AblaufStep, { palette, title: t('trennung.step4Title') },
      React.createElement('p', { style: s.stepText }, t('trennung.step4Text')),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('trennung.step4LinkTax'), onClick: () => onNavigate('tax') }),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('trennung.step4LinkVorsorge'), onClick: () => onNavigate('vorsorge') })
    ),
    React.createElement(AblaufStep, { palette, title: t('trennung.step5Title') },
      React.createElement('p', { style: s.stepText }, t('trennung.step5Text')),
      React.createElement('p', { style: s.stepText }, t('trennung.step5TextAlv')),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('trennung.step5LinkIpv'), onClick: () => onNavigate('premium') }),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('trennung.step5LinkSituation'), onClick: () => onNavigate('situationen') }),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('trennung.step5LinkAlv'), onClick: () => onNavigate('alv') })
    ),
    React.createElement(AblaufFooter, { palette, t, quelle: t('trennung.quelle'), notes: [t('trennung.footerNote'), t('trust.localOnly')] })
  );
};

export default Trennung;
