import React, { useState } from 'react';
import { AblaufStep, AblaufLink, AblaufFooter, ablaufStyles, AblaufWarnung, RechtsText, Vertiefung } from './AblaufSchale.jsx';
import { Fristenweg, Kostenbeleg, Dauerbalken } from './components/MahnungBilder.jsx';
import { leseBetrag } from './briefGenerator.js';
import { verzugszins, zinsEingabeStatus, SATZ_GESETZ } from './utils/verzugszins.js';
import { zahl } from './utils/geld.js';
import { text, radius, space, weight } from './config/tokens.js';

// Mahnung erhalten — die Stufe VOR der Betreibung, gebaut 27.09.2026 auf Wunsch von
// Stebler Studios. Hier ist der Spielraum am grössten: prüfen, bestreiten, Raten anfragen.
// Jede Aussage am Gesetzeswortlaut (Fedlex-Filestore, gelesen 27.09.2026): OR Stand
// 1.1.2026 (Fassungen 1.10.2026 und 1.7.2027 für diese Artikel wortgleich), SchKG Stand
// 1.1.2026, KVG Stand 1.7.2026, KVV Stand 1.8.2026. «Mahngebühr» kommt im OR nicht vor
// (Volltextsuche in der Fassung 1.1.2026: 0 Treffer). Nachprüfung 27.09.2026 (Rechts- + Fach-
// Prüfer): 104 Abs. 2, 102 Abs. 2 «mit Ablauf», SchKG 149a, OR 137 Abs. 2, KVG 64a Abs. 7 ergänzt.
// Bewusst OHNE Frist-Knopf: die Zahlungsfrist einer Mahnung setzt der Gläubiger, nicht das
// Gesetz; die 30-Tage-Nachfrist der Krankenkasse steht auf der Zahlungsaufforderung selbst
// (KVG Art. 64a Abs. 1) — ab welchem Tag sie läuft, sagt das Gesetz nicht, also rechnen wir nicht.
// Keine Aussage zu Mahngebühren als Rechtslage: das OR nennt keine; die App fragt nach der
// Grundlage, statt sie zu behaupten oder abzustreiten. Orientierung, keine Rechtsberatung.

// Verzugszins-Rechner (27.09.2026) — Annäherung, 365 und 360 Tage nebeneinander, weil das
// Gesetz die Tageszählung nicht festlegt. Nichts wird gespeichert.
const ZinsRechner = ({ palette, t }) => {
  const s = ablaufStyles(palette);
  const [betrag, setBetrag] = useState('');
  const [seit, setSeit] = useState('');
  const [satz, setSatz] = useState(String(SATZ_GESETZ));
  const r = verzugszins({ betrag: leseBetrag(betrag), satz, seit });
  const status = zinsEingabeStatus({ betrag: leseBetrag(betrag), satz, seit });
  const feld = { padding: '12px 12px', borderRadius: radius.md, border: '1px solid ' + palette.feldrand, background: palette.up, color: palette.text, fontSize: text.sm, fontFamily: 'inherit', boxSizing: 'border-box', width: '100%', maxWidth: '220px' };
  const label = { fontSize: text.sm, color: palette.mid, display: 'block', margin: space.sm + 'px 0 ' + space.xs + 'px' };
  const hilfe = { fontSize: text.xs, color: palette.mid, margin: space.xs + 'px 0 0' };
  const eingabe = (id, lbl, value, set, type, extra) => [
    React.createElement('label', { key: id + 'l', htmlFor: id, style: label }, lbl),
    React.createElement('input', { key: id, id, type, value, onChange: (e) => set(e.target.value), style: feld, ...extra }),
  ];
  return React.createElement('div', { style: { marginTop: space.md + 'px', padding: space.md + 'px', border: '1px solid ' + palette.border, borderRadius: radius.lg } },
    React.createElement('div', { style: { fontSize: text.body, color: palette.text, fontWeight: weight.semi } }, t('mahnung.zins.title')),
    ...eingabe('mahnung-zins-betrag', t('mahnung.zins.betrag'), betrag, setBetrag, 'text', { inputMode: 'decimal', autoComplete: 'off' }),
    ...eingabe('mahnung-zins-seit', t('mahnung.zins.seit'), seit, setSeit, 'date'),
    React.createElement('p', { style: hilfe }, t('mahnung.zins.seitHilfe')),
    ...eingabe('mahnung-zins-satz', t('mahnung.zins.satz'), satz, setSatz, 'text', { inputMode: 'decimal', autoComplete: 'off', 'aria-describedby': 'mahnung-zins-satz-hilfe' }),
    React.createElement('p', { id: 'mahnung-zins-satz-hilfe', style: hilfe }, t('mahnung.zins.satzHilfe')),
    React.createElement('p', { role: 'status', 'aria-live': 'polite', style: { ...s.stepText, marginTop: space.sm + 'px', color: palette.text } },
      r ? t('mahnung.zins.ergebnis', { tage: String(r.tage), satz: zahl(r.satz, { hoechstens: 3 }), z365: zahl(r.zins365, { stellen: 2 }), z360: zahl(r.zins360, { stellen: 2 }) }) : t(status === 'satz' ? 'mahnung.zins.satzUngueltig' : status === 'zukunft' ? 'mahnung.zins.nochNicht' : 'mahnung.zins.ohne'))
  );
};

// Seit 24.10.2026 der Teil «Mahnung erhalten» der Seite «Rechnung nicht bezahlt» (RechnungOffen.jsx,
// seiten-buendeln.md Gruppe E). Schritte, Texte und Quellen unverändert.
export const MahnungTeil = ({ palette, t, onNavigate }) => {
  const s = ablaufStyles(palette);
  // Probe «Bildsprache» (28.12.2026): Bild statt Absatz, der volle Wortlaut unverändert unter «Mehr dazu».
  // Was Geld oder Rechte kostet, steht sichtbar im Bild oder in der Warnung daneben (Wächter: wenigerText.test.js,
  // GEDECKT). Verweise im Satz → §-Marke, wie bei «Die Miete steigt».
  const absatz = (key) => React.createElement('p', { key, style: { ...s.stepText, marginTop: '8px' } }, React.createElement(RechtsText, { palette, t }, t(key)));
  const warnung = (key) => React.createElement(AblaufWarnung, { palette }, t(key));
  const mehr = (...keys) => React.createElement(Vertiefung, { palette, t }, ...keys.map(absatz));
  const brief = (template) => () => onNavigate('briefe', undefined, { template });
  return React.createElement(React.Fragment, null,
    // Schritt 1 — Einordnen: Verzug ja, Betreibung nein (OR 102, SchKG 38 Abs. 2)
    React.createElement(AblaufStep, { palette, title: t('mahnung.step1Title') },
      absatz('mahnung.step1Text'),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('mahnung.step1LinkBetreibung'), onClick: () => onNavigate('betreibung') })
    ),

    // Schritt 2 — Stimmt die Forderung? Inkl. Verjährung und die Falle «Anzahlung = Anerkennung»
    React.createElement(AblaufStep, { palette, title: t('mahnung.step2Title') },
      React.createElement('p', { style: s.stepText }, t('mahnung.step2Text')),
      React.createElement(Dauerbalken, { palette, t }),
      warnung('mahnung.bild.dauerAchtung'),
      mehr('mahnung.step2Verjaehrung'),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('briefe.ablaufLink.claimDispute'), onClick: brief('claimDispute') })
    ),

    // Schritt 3 — Was dazukommen darf (Verzugszins 5 %, kein Zinseszins, Gebühren nur mit Grundlage)
    React.createElement(AblaufStep, { palette, title: t('mahnung.step3Title') },
      React.createElement(Kostenbeleg, { palette, t }),
      warnung('mahnung.bild.belegAchtung'),
      mehr('mahnung.step3Text'),
      // Inkassobüro statt Gläubiger: Vollmacht verlangen, nur Forderung + Zins + Betreibungskosten
      // (schuldeninfo.ch «Inkassobüros» 04.2024; SchKG Art. 27 Abs. 2, Fassung 1.1.2018)
      absatz('mahnung.step3Inkasso'),
      React.createElement(ZinsRechner, { palette, t }),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('mahnung.step3LinkSchulden'), onClick: () => onNavigate('schulden') })
    ),

    // Schritt 4 — Sonderfälle mit festen Regeln: Miete (OR 257d, Kündigungsandrohung),
    // Krankenkasse (KVG 64a, KVV 105a/105b) + IPV, direkte Bundessteuer (DBG 163–167)
    React.createElement(AblaufStep, { palette, title: t('mahnung.step4Title') },
      React.createElement(Fristenweg, { palette, t }),
      warnung('mahnung.bild.fristAchtung'),
      mehr('mahnung.step4Miete'),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('mahnung.step4LinkWohnung'), onClick: () => onNavigate('wohnunggekuendigt') }),
      absatz('mahnung.step4Kk'),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('mahnung.step4LinkIpv'), onClick: () => onNavigate('premium') }),
      // Bussen und Geldstrafen (27.09.2026): StGB 35, 36, 79a, 106.
      absatz('mahnung.step4Bussen'),
      // Steuern (27.09.2026): DBG 163/164/166/167 — Erlass nur VOR dem Zahlungsbefehl (167 Abs. 4).
      absatz('mahnung.step4Steuer'),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('mahnung.step4LinkSteuer'), onClick: () => onNavigate('tax') })
    ),

    // Schritt 5 — Nicht auf einmal zahlen können: Raten, Budget, Beratung
    React.createElement(AblaufStep, { palette, title: t('mahnung.step5Title') },
      React.createElement('p', { style: s.stepText }, t('mahnung.step5Text')),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('briefe.ablaufLink.installmentRequest'), onClick: brief('installmentRequest') }),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('mahnung.step5LinkBudget'), onClick: () => onNavigate('budget') }),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('mahnung.step5LinkBeratung'), onClick: () => onNavigate('direktlinks') })
    ),

    // Schritt 6 «Umgekehrt: Ihnen schuldet jemand Geld» ist seit F7-A10 (27.10.2026) ein eigener Ablauf
    // (SelbstMahnen.jsx, #/selbstmahnen) — unten bei den verwandten Ereignissen.

    React.createElement(AblaufFooter, { palette, t, quelle: t('mahnung.quelle'), notes: [t('mahnung.footerNote'), t('trust.localOnly')] })
  );
};

export default MahnungTeil;
