import React from 'react';
import { nurMitZeiger } from '../utils/zeiger.js';
import { einnahmenErfasst } from '../utils/unterstuetzungseinheit.js';
import Icons from '../IconKern.jsx';
import { hatAusweisFNS, sozHinweisSchluessel } from '../data/ausweis.js';
import { text, weight, leading, space, radius, ease, duration } from '../config/tokens.js';
import { PanelTitle } from './Heading.jsx';
import { miniCompass } from './miniKompass.js';
import { wegeAusProbe, leistungsKompass } from '../data/anspruchWege.js';
import { sozialhilfePegelState } from '../data/pegel.js';
import { calculateIPV, calculateSozialhilfe, ipvJahreseinkommen, getGrundbedarf, ladeIPVModelle } from '../config/cantonalData.js';
import { zahl, betrag } from '../utils/geld.js';
import { betragText } from './BetragText.jsx';
import { useEinkommen, EinkommenFeld, istKnapp } from './EinkommenFeld.jsx';
import { gblStand } from '../data/skosGrundbedarf.js';
import { linkStil } from './PrimaryButton.jsx';

// Leistungsliste des Dashboard-Blocks «Was steht mir zu?» (seit 25.09.2026 eigene Datei,
// lazy geladen — vorher in Dashboard.jsx). Name QuickCheck bleibt: Tests und Übergabe-Logik
// (B-1/E22) hängen daran.
export const QuickCheck = ({ palette, t, onNavigate, data }) => {
  // F7-K2-4: Die IPV-Kantonsmodelle laden nach (cantonalData.js IPV_MODULE). Bis dahin sagt calculateIPV
  // «Orientierung offen»; danach einmal neu zeichnen — sonst blieb hier stehen, was vor dem Laden galt, und
  // Dashboard und Kapitel widersprachen sich (Entscheid O, «beobachtet, unbestätigt»). Muster wie PraemienOrientierung.
  const [, setIpvGeladen] = React.useState(0);
  React.useEffect(() => {
    let aktiv = true;
    ladeIPVModelle().then(() => { if (aktiv) setIpvGeladen((n) => n + 1); }).catch(() => {});
    return () => { aktiv = false; };
  }, []);
  // Brutto oder netto (EinkommenFeld); gerechnet wird mit netto.
  const e = useEinkommen(data);
  const income = e.nettoMonat;
  const canton = data?.basis?.canton;
  const fmt = (v) => zahl(v, { hoechstens: 2 });

  // Seit 25.09.2026 EINE Liste: Schnell-Check und die Leistungs-Kacheln waren zwei
  // Darstellungen derselben Frage. Jede Leistung ist eine Zeile; wo echte Logik
  // dahintersteht (IPV, Sozialhilfe), zeigt die Zeile das Ergebnis, sonst ihren Untertitel.
  // Nur POSITIVE, logisch gedeckte Hinweise, nie ein „Nein"-Verdikt (Würde). Die
  // Berechnung ist dieselbe wie in den vollständigen Tools (calculateIPV/
  // calculateSozialhilfe), damit Liste und Rechner nie widersprechen.
  // incomeType 'netto': das Feld hat schon umgerechnet — calculateSozialhilfe soll nicht nochmals.
  const probe = { ...data, finanzen: { ...(data?.finanzen || {}), monthlyIncome: income, incomeType: 'netto' } };
  const erfasst = einnahmenErfasst(probe.finanzen); // Lohn oder Rente, wie die Wege
  const found = {};
  let sozPegel = null;
  let knappSoz = false;
  let ipvLage = null;
  // Welche Wege es gibt, entscheidet EINE Rechnung für Übersicht, Schnellcheck und Lebenssituationen
  // (data/anspruchWege.js, Behörden-Durchgang 11.11.2026, Matrix B-R2). Hier stehen nur noch die Sätze dazu.
  // Bis dahin prüfte diese Liste die Gates selbst nach, und die Kompass-Nadel konnte hier anders zeigen als im
  // Schnellcheck (EL bei offener Einkommensart).
  const { wege } = wegeAusProbe(probe);
  const weg = (key) => wege.some((w) => w.key === key);
  try {
    // IPV: kantonal, einkommensgetrieben. Ohne Kanton kein erfundener Betrag.
    const ipv = (erfasst && canton) ? calculateIPV(probe) : null;
    // E9: ohne amtlich belegten Kanton kein Betrag, nur die Orientierung.
    // B-1/E22: das hier eingetippte Einkommen geht an den IPV-Rechner mit (nicht ins Profil).
    if (ipv && weg('ipv')) found.ipv = {
      // Übergabe nur mit einer eingetippten Netto-Zahl — eine aus brutto geschätzte gehört nicht
      // in den Rechner (und von dort womöglich ins Profil).
      uebergabe: e.geschaetzt ? undefined : { schnellcheck: { monthlyIncome: income } },
      monthly: ipv.eligible ? ipv.amount : 0,
      // Das Jahreseinkommen, mit dem die IPV rechnet (inkl. Nebenerwerb und Partnereinkommen) — nicht nur
      // der Hauptlohn (Abschluss-Prüfung #388). Bei offenem 13. steht die Annahme dabei.
      detail: ipv.eligible
        ? t('dashboard.quickCheckResult', { income: fmt(ipvJahreseinkommen(probe)), amount: fmt(ipv.annual) })
          + (ipv.annahmen?.ohneDreizehnten ? ' · ' + t('ipv.ohneDreizehntenKurz') : '')
          + (hatAusweisFNS(probe) ? ' ' + t('ipv.ruhtMitSozialhilfe') : '')
        : t(ipv.noteKey, ipv.noteParams),
    };
    // F7-K2-4 (Stebler Studios 27.10.2026): Ohne Anspruch stand hier «Hängt von Kanton und Einkommen ab — im
    // Rechner eingeben», während das Kapitel Finanzen aus denselben Daten «Einkommen über Grenze (CHF …)»
    // zeigte. Jetzt dieselbe sachliche Lage wie im Kapitel (FinanzAuswertung ipvKarte), kein Urteil.
    // Ohne amtlich belegten Kanton (belegt === false) bleibt der allgemeine Untertitel.
    else if (ipv && ipv.belegt !== false && ipv.canton) ipvLage = t(ipv.noteKey, ipv.noteParams);
    // Sozialhilfe: nur zeigen, wenn Mietkontext vorhanden (sonst wäre der Bedarf
    // unvollständig) UND Bedarf ungedeckt UND kein Vermögen über dem Freibetrag —
    // sonst wäre ein „Anspruch möglich" unehrlich.
    const rentContext = Number(data?.wohnen?.rentAmount || 0) > 0;
    if (erfasst && rentContext) {
      const sh = calculateSozialhilfe(probe);
      // Knapp: ist das Netto nur geschätzt und liegt es nahe am Bedarf, kann die Schätzung kippen.
      knappSoz = e.geschaetzt && istKnapp(sh, e.ohneAlter);
      // Rente oder Einkommen nicht erfasst: kein Betrag, nur der Grund (wie data/anspruchWege.js).
      // Gruppe A L1: ohne Schweizer Pass Folgen für die Bewilligung (AIG Art. 62, 63), an jedem Sozialhilfe-Weg.
      const bewilligung = sozHinweisSchluessel(probe) ? ' ' + t(sozHinweisSchluessel(probe)) : '';
      if (sh?.einkommenFehlt) {
        // Ob es den Weg gibt, entscheidet allein data/anspruchWege.js (dort auch sh.wegOhneBetrag).
        if (weg('soz')) found.soz = { monthly: 0, detail: t(sh.renteFehlt ? 'sozialhilfe.renteNichtErfasst' : 'sozialhilfe.einkommenNichtErfasst') + bewilligung };
      } else if (weg('soz')) found.soz = {
        monthly: sh.deficit,
        // R4: Freibetrag kantonal nicht bestätigt → leise mitsagen.
        detail: t('dashboard.anspruchMoeglich') + (sh.vfbUnbestaetigt ? ' · ' + t('sozialhilfe.assetLimitUnconfirmedShort') : '')
          // Ganze Miete eingerechnet (keine Mietzins-Limite bekannt).
          + (sh.mitGanzerMiete ? ' · ' + t('sozialhilfe.mitGanzerMiete') : '')
          + (sh.ansatzTiefer ? ' · ' + t('pegel.ansatzTiefer') : '')
          + (sh.ohneFreibetrag ? ' · ' + t('pegel.ohneFreibetrag') : '')
          + (sh.hinweise?.length ? ' · ' + t('pegel.rechnungOffen') : '')
          + (sh.vorBeitraegen ? ' · ' + t('pegel.vorBeitraegen') : '')
          + bewilligung,
      };
      // Sonst trotzdem eine Aussage (Wunsch 25.09.2026: «gleich dazuschreiben, ob einem
      // etwas zusteht»), sachlich statt als Urteil: Einkommen gegen SKOS-Bedarf, als Pegel.
      // Texte aus dem Pegel-Werkzeug (pegel.*), dieselbe Engine wie der Rechner.
      // Strich und Linie lesen dieselben zwei Zahlen wie das Glas in Schnellcheck und Lebenssituationen
      // (data/pegel.js, Matrix B-R6): bei einer Lücke das angerechnete Einkommen, sonst das ganze.
      const glas = (sh && !sh.einkommenFehlt && !weg('soz')) ? sozialhilfePegelState(probe) : null;
      if (glas) sozPegel = {
        bedarf: glas.bedarf, einkommen: glas.income,
        // Freibetrag-Fall: offen statt «keine Aufstockung nötig» (wie pegel.js, Predeploy 25.09.2026).
        detail: (sh.eligible ? t('pegel.vermoegen') : sh.efbEntscheidet ? t('sozialhilfe.efbEntscheidet') : sh.anspruchOffen ? t(sh.offenText) + (sh.hinweise?.includes('pegel.vermoegen') ? ' ' + t('pegel.vermoegen') : '') : t('pegel.covered')) + (sh.ansatzTiefer ? ' ' + t('pegel.ansatzTiefer') : '') + (sh.ohneFreibetrag ? ' ' + t('pegel.ohneFreibetrag') : '') + (sh.vorBeitraegen ? ' ' + t('pegel.vorBeitraegen') : ''),
      };
    }
    // EL (Predeploy 25.09.2026): nur im AHV-/IV-Renten-Kontext, qualitativ ohne Betrag — wie im
    // vollen Schnellcheck. Seit 03.11.2026 genügt der Rentenbezug (checkELEligibility), das Einkommen spielt
    // keine Rolle mehr. Die frühere Sperre «nicht, solange die Einkommensart offen ist» stammte aus der Zeit,
    // als die EL am Einkommen hing; sie liess die Nadel hier nach Süden zeigen, im Schnellcheck nach Norden.
    if (weg('el')) found.el = { monthly: 0, detail: t('schnellcheck.elNote') };
  } catch { /* Orientierung, nie blockierend */ }

  // Wie der volle Schnellcheck (Schnellcheck.jsx): bei Sozialhilfe steckt die IPV schon
  // im Bedarf — sie zählt dann nicht zusätzlich. Bis 25.09.2026 zählte das Dashboard
  // beide zusammen und zeigte damit mehr Entlastung als der Schnellcheck selbst.
  const ipvSubsumed = !!found.soz && found.soz.monthly > 0 && !!found.ipv && found.ipv.monthly > 0;
  const counted = ['ipv', 'soz'].filter(k => found[k] && found[k].monthly > 0 && !(ipvSubsumed && k === 'ipv'));
  const totalMonthly = counted.reduce((sum, k) => sum + found[k].monthly, 0);
  const maxMonthly = Math.max(0, ...counted.map(k => found[k].monthly));

  // Kompass-Peilung: dieselbe Funktion wie im Schnellcheck (data/anspruchWege.js leistungsKompass).
  const kompass = leistungsKompass(probe, wege);
  const anzahlGefunden = kompass.anzahl;

  const leistungen = [
    { key: 'ipv', label: t('dashboard.quickCheckIpv'), sub: t('dashboard.highlightIpvSub'), view: 'premium', icon: 'praemienverbilligung' },
    { key: 'soz', label: t('nav.sozialhilfe'), sub: t('dashboard.highlightSozialhilfeSub', { betrag: getGrundbedarf(1) }) + (gblStand().belegt ? '' : ' (' + t('sh.gblStandKurz', { jahr: gblStand().jahr }) + ')'), view: 'sozialhilfe', icon: 'health' },
    { key: 'stipendien', label: t('nav.stipendien'), sub: t('nav.sub.stipendien'), view: 'stipendien', icon: 'ausbildung' },
    { key: 'alv', label: t('nav.alv'), sub: t('nav.sub.alv'), view: 'alv', icon: 'family' },
    { key: 'eo', label: t('nav.eo'), sub: t('nav.sub.eo'), view: 'eo', icon: 'family' },
    // EL nur, wenn sie zutrifft (Rentenkontext) — sonst würde die Liste für alle länger.
    found.el && { key: 'el', label: t('schnellcheck.el'), sub: t('schnellcheck.elNote'), view: 'ergaenzungsleistungen', icon: 'vorsorge' },
  ].filter(Boolean);

  // Zeile statt Karte (dichte Liste: Linien, keine Rahmen). Rechts, wo ein Betrag
  // gezählt wird, ein dünner Balken auf GEMEINSAMER Skala (Grösse = Betrag), eine Farbe:
  // es ist dieselbe Grösse, keine Kategorie. Der Betrag steht als Text daneben.
  const row = (l) => {
    const f = found[l.key];
    const zaehlt = f && counted.includes(l.key);
    const IconFn = Icons[l.icon];
    return React.createElement('button', {
      key: l.key,
      onClick: () => (f && f.uebergabe) ? onNavigate(l.view, undefined, f.uebergabe) : onNavigate(l.view),
      style: {
        display: 'flex', alignItems: 'center', gap: '12px', width: '100%',
        padding: '12px 4px', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit',
        background: 'transparent', color: palette.text,
        border: 'none', borderTop: '1px solid ' + palette.border + '55', borderRadius: 0,
        transition: `background ${duration.normal}ms ${ease}`,
      },
      onMouseEnter: nurMitZeiger((e) => { e.currentTarget.style.background = palette.up; }),
      onMouseLeave: (e) => { e.currentTarget.style.background = 'transparent'; },
    },
      React.createElement('div', { style: { width: '20px', height: '20px', flexShrink: 0, color: f ? (palette.sageDeep || palette.sage) : palette.mid } }, IconFn ? IconFn() : null),
      React.createElement('div', { style: { minWidth: 0, flex: 1 } },
        React.createElement('div', { style: { fontSize: text.sm, fontWeight: weight.medium, color: palette.text } }, l.label),
        React.createElement('div', { style: { fontSize: text.xs, color: f ? (palette.sageDeep || palette.sage) : palette.mid, marginTop: '2px', lineHeight: leading.normal } },
          f ? (ipvSubsumed && l.key === 'ipv' ? t('schnellcheck.ipvSubsumed', { amount: fmt(f.monthly) }) : f.detail)
            : (l.key === 'soz' && sozPegel) ? sozPegel.detail : (l.key === 'ipv' && ipvLage) ? ipvLage : l.sub,
          l.key === 'soz' && knappSoz && React.createElement('span', { style: { display: 'block', color: palette.skyDeep, marginTop: '2px' } }, t('einkommensfeld.knapp')))
      ),
      // Pegel: Balken = Einkommen, Strich = SKOS-Bedarf, gemeinsame Skala (das Grössere).
      // Neutral eingefärbt — es ist eine Lage, kein Betrag, der zusteht.
      !f && l.key === 'soz' && sozPegel && (() => {
        const max = Math.max(sozPegel.bedarf, sozPegel.einkommen, 1);
        return React.createElement('div', { style: { flexShrink: 0, width: '116px', textAlign: 'right' } },
          React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, fontVariantNumeric: 'tabular-nums' } },
            t('pegel.bedarf') + ' ≈ ' + betrag(Math.round(sozPegel.bedarf))),
          React.createElement('div', { 'aria-hidden': true, style: { position: 'relative', height: '6px', marginTop: '4px', borderRadius: radius.full + 'px', background: palette.up } },
            React.createElement('div', { 'data-teil': 'soz-strich-einkommen', style: { height: '100%', width: (sozPegel.einkommen / max * 100).toFixed(1) + '%', background: palette.mid, opacity: 0.55, borderRadius: radius.full + 'px' } }),
            React.createElement('div', { 'data-teil': 'soz-strich-bedarf', style: { position: 'absolute', top: '-3px', bottom: '-3px', width: '2px', left: 'calc(' + (sozPegel.bedarf / max * 100).toFixed(1) + '% - 1px)', background: palette.text } })));
      })(),
      zaehlt && React.createElement('div', { style: { flexShrink: 0, width: '116px', textAlign: 'right' } },
        React.createElement('div', { style: { fontSize: text.sm, fontWeight: weight.semi, color: palette.text, fontVariantNumeric: 'tabular-nums' } }, betragText(t, f.monthly, { hoechstens: 2 }, '≈ ')),
        React.createElement('div', { 'aria-hidden': true, style: { height: '6px', marginTop: '4px', borderRadius: radius.full + 'px', background: palette.up, overflow: 'hidden' } },
          React.createElement('div', { style: { height: '100%', width: (maxMonthly > 0 ? f.monthly / maxMonthly * 100 : 0).toFixed(1) + '%', background: palette.sage, borderRadius: radius.full + 'px' } }))
      )
    );
  };

  return React.createElement('div', { style: { marginTop: space['2xl'] + 'px' } },
    // Kopf: Titel links, rechts der Leistungs-Kompass (bis 25.09.2026 ein Instrument).
    // Seine Nadel zählt, was die Liste darunter findet, und führt zum vollen Schnellcheck.
    React.createElement('div', {
      style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: space.md + 'px', marginBottom: space.sm + 'px' }
    },
      React.createElement(PanelTitle, {
        palette, style: { margin: 0, fontSize: text.sm, fontWeight: weight.semi, color: palette.text }
      }, t('schnellcheck.kompassLeistungen')),
      React.createElement('button', {
        onClick: () => onNavigate('schnellcheck'),
        style: {
          display: 'flex', alignItems: 'center', gap: '8px', padding: '4px 0',
          background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'right',
        },
      },
        React.createElement('span', { style: { minWidth: 0 } },
          React.createElement('span', { style: { ...linkStil(palette), display: 'block', fontSize: text.sm, fontWeight: weight.medium } }, t('instrumente.kompass')),
          React.createElement('span', { style: { display: 'block', fontSize: text.xs, color: palette.mid } },
            kompass.state === 'found'
              ? (anzahlGefunden === 1 ? t('instrumente.kompassFoundOne') : t('instrumente.kompassFound', { n: anzahlGefunden }))
              : kompass.state === 'none' ? t('instrumente.kompassNone') : t('instrumente.setup'))),
        miniCompass(palette, kompass.bearing, kompass.state))
    ),
    React.createElement('div', {
      style: { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: space.md + 'px', marginBottom: space.md + 'px' }
    },
      // F7-D5 (Stebler Studios 01.11.2026: Kombi): Mit Einkommen im Profil stehen die Ergebnisse vorne, durchspielen lässt es sich aufgeklappt.
      Number(data?.finanzen?.monthlyIncome) > 0
        ? React.createElement('details', { 'data-teil': 'kompass-durchspielen', style: { flex: '1 1 220px', minWidth: 0 } },
            React.createElement('summary', { style: { cursor: 'pointer', minHeight: '44px', lineHeight: '44px', fontSize: text.sm, color: palette.text } }, t('dashboard.quickCheckDurchspielen')),
            React.createElement(EinkommenFeld, { palette, t, e }))
        : React.createElement(EinkommenFeld, { palette, t, e }),
      // Die eine Kennzahl: geschätzte Entlastung pro Monat — nur wenn etwas gezählt wird.
      totalMonthly > 0 && React.createElement('div', { style: { textAlign: 'right' } },
        React.createElement('div', { style: { fontSize: text.xs, color: palette.mid } }, t('dashboard.quickCheckWithIncome')),
        React.createElement('div', { style: { fontSize: text.lg, fontWeight: weight.semi, color: palette.text, fontVariantNumeric: 'tabular-nums' } },
          betragText(t, totalMonthly, { hoechstens: 2 }, '≈ ', ' / ' + t('schnellcheck.monat')))
      )
    ),
    React.createElement('div', { style: { borderBottom: '1px solid ' + palette.border + '55' } }, leistungen.map(row)),
    React.createElement('div', {
      style: { fontSize: text.xs, color: palette.mid, marginTop: space.sm, lineHeight: leading.relaxed }
    }, erfasst ? (totalMonthly > 0 ? t('schnellcheck.barHint') : t('dashboard.quickCheckHint')) : t('schnellcheck.enterIncome')),
    React.createElement('button', {
      type: 'button', className: 'mp-link', 'data-teil': 'kompass-weg', onClick: () => onNavigate('situationen'),
      style: { ...linkStil(palette), minHeight: '44px', marginTop: space.xs + 'px', fontSize: text.sm, textAlign: 'left' },
    }, t('dashboard.anspruchTitle'), ' ›')
  );
};

