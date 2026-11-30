import React, { useState, useEffect } from 'react';
import { text, weight, space, leading, radius } from '../../config/tokens.js';
import { bereichFillColor } from '../../data/lebensbereiche.js';
import { auswahlLabel } from '../../utils/auswahlLabel.js';
import { steuernFuerProfil, steuerEingabenAusDaten } from '../../data/kantonaleSteuerdaten.js';
import { zahl } from '../../utils/geld.js';
import { linkStil, auswahlStil } from '../../components/PrimaryButton.jsx';
import { useEinkommen } from '../../components/EinkommenFeld.jsx';
import { ladeIPVModelle } from '../../config/cantonalData.js';
import { getCantonName } from '../../config/kantonPLZ.js';
import { Icon } from '../../IconSystem.jsx';
import { FamilienZeichen } from '../../IconAbzeichen.jsx';
import { LEITFORM_KAPITEL, astVariable } from '../../config/seitenZeichen.js';
import { steuerfristLage, gaengeLage, leistungenLage, WEG_NAME, sichereWebsite } from './rechnung.js';
import { CHAPTER_KEYS } from '../../config/constants.js';
import { Gemeindehaus, Wegweiser } from './bilder.jsx';
import { Kachelkarte } from '../wohnen/bilder.jsx';
import { Belege } from '../../components/Belege.jsx';
import { ExternerLink } from '../../components/ExternerLink.jsx';
import { FadenWeg } from '../../components/Faden.jsx';
import { useGemeinde } from '../../hooks/useGemeinde.js';
import { wohnadresse } from '../../utils/gemeinde.js';
import { PROGRAMM_KANTONE } from '../../data/mietzinsbeitraege.js';

// Lebensbereich Behörden · der Ort (Bauplan Lebensbereich, Stebler Studios 18.11.2026; Behörden 21.11.2026).
// Erste Runde: Skizze _werkbank/entwuerfe/behoerden-kapitel.html, PR #916. Zweite Runde (23.11.2026, «hmm ja guter anfang»
// → Skizze behoerden-kapitel-2.html, «Ja, so bauen»), nach dem Muster von Wohnen:
//   1 Kopf: wo die Steuern laufen, gross; Steuernummer, offene Erklärungen, zuletzt eingereicht klein; «ändern ›» am Kopf.
//   2 Fenster antippen: jedes Fenster ist ein Gang; die Karte darunter zeigt ihn mit Haken und Weg (statt der Liste).
//   3 Rand: Betreibungsregister, Rechtsbeistand, Testament, je mit eigenem Zeichen.
//   4 Erklärungen am Bild: Frist und Leistungen klappen unter der Szene auf; keine Abschnitte, kein «Mehr dazu».
//   BehoerdenStrasse  die Szene: Wegweiser mit Kompass auf dem Schild (C) · Gemeindehaus (B) mit dem Kalenderblatt der Steuerfrist
//                     über der Tür (A, seit 28.11.2026, vorher ein Anschlagbrett daneben); unter dem Haus zwei Zahlen, Gänge und Frist.
//   BehoerdenZuhause  Kapitel Behörden, gross 256.
// Ersetzt components/BehoerdenInstrument.jsx (Fassung 6, Runde 9 AD). Dessen Texte und Regeln bleiben: Frist mit
// Kalenderblatt und belegtem Hinweis bei verpasster Frist, Gänge mit Steuerjahr-Vorschlag, Testament mit Weg zur Vorsorge.

// Icon je Gang im Fenster des Gemeindehauses (Stebler Studios 23.11.2026, «vlt die icons in den fenstern»), aus dem Register.
// Zeichendurchgang 28.11.2026 (Stebler Studios: «alle Icons durchgehen, ob alles stimmt»), je nach Bedeutung im Register
// (config/iconInventar.js, «eine Bedeutung = ein Zeichen»): vorher Quittung («Beleg erfassen»), Kontakte («Personen») und
// das Haus der Startseite («home»). Jetzt Betreibungsauszug und Ausweis mit ihren eigenen Zeichen, Wohnsitz mit dem Chalet.
const GANG_IKON = { steuererklaerung: 'steuern', betreibungsauszug: 'ereignisBetreibungsauszug', ausweisRenewal: 'ereignisAusweis', wohnsitzbestaetigung: 'wohnen', strafregisterauszug: 'legal' };
const SPRACHE = { de: 'de-CH', fr: 'fr-CH', it: 'it-CH', en: 'en-GB', rm: 'de-CH' };
// Grösser, wie bei Ausbildung & Arbeit (Stebler Studios 29.11.2026: «die Zahlen grösser» → «Ja, angleichen»).
const zahlStil = { fontSize: text['3xl'], fontWeight: weight.semi, lineHeight: 1.1, fontVariantNumeric: 'tabular-nums' };
// Spaltenbreite wie Wohnen gross (bereiche/wohnen/zuhause.jsx, BILDHOEHE.gross). Seit dem Raster-Haus (28.11.2026) ist das
// Gemeindehaus höher und breiter: eigene Spalte und Bodenhöhe, damit Turm und Wegweiser auf demselben Boden stehen.
const BILD = 190;
const HAUS_BREITE = 240;
const BODEN = 236;

// «in 4 Monaten», «heute», «vor 12 Tagen»: dieselben Texte wie bisher im Kapitel.
const relativ = (t, ab) => {
  if (!ab) return '';
  if (ab.tage === 0) return t('behördenStatus.today');
  const k = ab.vorbei ? (ab.einheit === 'tage' ? 'behördenStatus.agoDays' : 'behördenStatus.ago') : (ab.einheit === 'tage' ? 'behördenStatus.inDays' : 'behördenStatus.inMonths');
  return t(k).replace('{n}', ab.n);
};
// Die Zahl unter dem Brett wie auf der Kachel: Zahl gross, Einheit klein («4 Monate», «12 Tage»), oder «heute».
// Einheit kleiner, damit sie in der schmalen Spalte unter dem Brett bleibt (gesehen 23.11.2026: «4 Monate» lief in «1/5»).
const fristZahl = (t, ab) => ab.tage === 0 ? t('behördenStatus.today') : [String(ab.n), React.createElement('span', {
  key: 'e', style: { fontSize: text.sm, fontWeight: weight.normal },
}, ' ' + t('instrumente.' + ab.einheit + (ab.n === 1 ? 'Eins' : '')))];

// Der Satz unter dem Kompass und in der Erklärung zu den Leistungen.
const kompassUnter = (t, k) => k.state === 'found' ? t(k.anzahl === 1 ? 'instrumente.kompassFoundOne' : 'instrumente.kompassFound', { n: k.anzahl })
  : k.state === 'none' ? t('instrumente.kompassNone') : t('instrumente.kompass');
const leistungenSatz = (t, k) => {
  if (k.state === 'laden') return t('common.loading');
  // Betrag da, aber brutto oder netto offen: derselbe Hinweis wie am Einkommensfeld der Übersicht.
  if (k.state === 'idle') return t(k.artOffen ? 'einkommensart.offenNetto' : 'schnellcheck.kompassIdle');
  if (k.state !== 'found') return t('schnellcheck.kompassNone');
  const namen = k.wege.map((w) => t(WEG_NAME[w.key] || w.key));
  return k.anzahl === 1 ? t('behoerdenZuhause.wegEins', { name: namen[0] }) : t('behoerdenZuhause.wege', { n: k.anzahl, liste: namen.join(', ') });
};
// Feldname aus dem Kapitel: manche Felder tragen ein Objekt { label, options }.
const feldName = (t, k) => { const v = t('chapters.behoerden.fields.' + k); return v && typeof v === 'object' ? v.label : v; };

// Name des Gangs, mit Steuerjahr, wenn «Steuererklärung eingereicht» aus «0 offen» folgt.
const gangName = (t, g) => (g.jahr != null ? t('behoerdenInstrument.steuererklaerungJahr', { jahr: g.jahr }) : t(g.key));

// Dritte Runde (Stebler Studios 23.11.2026 abends, «schau mal beim Wohnen, was es noch zu verbessern gibt»), Muster
// WohnenStrasse: jedes Bild in seiner Spalte, auf dem Telefon rutschen sie untereinander. Unter jedem Bild die Zahl gross,
// darunter in Textfarbe, was sie heisst (Bezug), dann klein die Werte, aus denen sie kommt (Detail).
// Der Wegweiser bekommt eine Zahl nur bei gefundenen Wegen: eine grosse «0» läse sich als «Nein» (anspruchWege.js: nie
// ein Nein-Verdikt). Ohne Weg trägt der Bezug den Satz und das Detail den Hinweis auf weitere Wege.
// Seit 28.11.2026 (Skizze behoerden-anschlagkasten.html, «vorerst so bauen»): die Steuerfrist hängt als Kalenderblatt über der
// Tür; unter dem Haus stehen zwei Zahlen nebeneinander, links die Gänge, rechts die Frist. Das Blatt antippen (`onKalender`)
// zeigt die Frist in der Karte unter dem Haus, wie ein Fenster seinen Gang.
// `aktiv`: 'frist' | 'tuer' | Index des Gangs. `tuer`: { name, onTuer, label } für die Tür (die eigene Gemeinde), oder null.
export const BehoerdenStrasse = ({ palette, t, frist, gaenge, leistungen, isDarkMode, lang = 'de', aktiv = null, onWaehle = null, onKalender = null, unterLeistungen = null, tuer = null }) => {
  const h = React.createElement;
  const farbe = bereichFillColor('behoerden', isDarkMode) || palette.mid;
  const loc = SPRACHE[lang] || 'de-CH';
  const boden = { height: BODEN + 'px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', borderBottom: '1px solid ' + palette.mid };
  const spalte = (teil, breite = BILD) => ({ 'data-teil': teil, style: { flex: '0 1 ' + breite + 'px', minWidth: 0, display: 'flex', flexDirection: 'column', marginBottom: space.md + 'px' } });
  const zahlDiv = (key, wert) => h('div', { 'data-instrument-zahl': key, 'aria-live': 'polite', style: { ...zahlStil, color: palette.text, marginTop: space.xs + 'px', overflowWrap: 'anywhere' } }, wert);
  const bezug = (s, teil) => h('div', { 'data-teil': teil, style: { fontSize: text.sm, color: palette.text, marginTop: '2px', lineHeight: leading.tight } }, s);
  const detail = (s, teil) => s && h('div', { 'data-teil': teil, style: { fontSize: text.xs, color: palette.mid, marginTop: '2px', lineHeight: leading.normal } }, s);
  const fenster = gaenge.liste.map((g) => ({ an: g.erledigt, ikon: GANG_IKON[g.id], label: gangName(t, g) + ', ' + t(g.erledigt ? 'behoerdenZuhause.erledigt' : 'behoerdenZuhause.offenWort') }));
  const offeneGaenge = gaenge.liste.filter((g) => !g.erledigt).map((g) => t('behoerdenZuhause.kurz.' + g.id));
  const fristDatum = frist && new Date(frist.iso + 'T12:00:00').toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' });
  const kalender = frist ? { iso: frist.iso, vorbei: frist.vorbei, aktiv: aktiv === 'frist', onWaehle: onKalender,
    label: t('behoerdenInstrument.faellig', { datum: fristDatum }) } : null;
  return h('div', { 'data-teil': 'behoerden-strasse', style: { display: 'flex', alignItems: 'flex-start', gap: '0 ' + space.lg + 'px', flexWrap: 'wrap', margin: '0 0 ' + space.xs + 'px' } },
    // Frage B und A · Gemeindehaus: die Fenster sind die Gänge, über der Tür die Steuerfrist. Seit 28.11.2026 links, der
    // Wegweiser rechts daneben wie bei Wohnen (vorher stand das Haus zuletzt, damit die Karte auf dem Telefon gleich folgt).
    h('div', spalte('strasse-gemeindehaus', HAUS_BREITE),
      h('div', { style: boden }, h('div', { style: { width: '100%' } },
        h(Gemeindehaus, { palette, fenster, aktiv: typeof aktiv === 'number' ? aktiv : null, onWaehle, farbe, label: t('behoerdenZuhause.hausAria'), kalender,
          ...(tuer ? { gemeinde: tuer.name, onTuer: tuer.onTuer, tuerAktiv: aktiv === 'tuer', tuerLabel: tuer.label } : {}) }))),
      h('div', { 'data-teil': 'haus-zahlen', style: { display: 'grid', gridTemplateColumns: frist ? '1fr 1fr' : '1fr', gap: '0 ' + space.md + 'px' } },
        h('div', { 'data-teil': 'zahl-gaenge', style: { minWidth: 0 } },
          zahlDiv('gaenge', gaenge.erledigt + '/' + gaenge.total),
          bezug(t('instrumente.gaengeSatz'), 'gaenge-unter'),
          detail(offeneGaenge.length ? t('behoerdenZuhause.offenListe', { liste: offeneGaenge.join(' · ') }) : t('behoerdenZuhause.alleErledigt'), 'gaenge-detail')),
        frist && h('div', { 'data-teil': 'strasse-frist', style: { minWidth: 0 } },
          frist.zeigen && zahlDiv('steuerfrist', fristZahl(t, frist.abstand)),
          frist.zeigen && bezug(t(frist.vorbei ? 'instrumente.steuerfristVorbeiSatz' : 'instrumente.steuerfristSatz'), 'frist-unter'),
          // Nur das Datum: die offenen Erklärungen stehen schon im Kopf.
          detail(fristDatum, 'frist-detail')))),
    // Frage C · Wegweiser rechts vom Haus, wie bei Wohnen in der Strasse (Stebler Studios 28.11.2026); der Kompass sitzt auf dem Schild
    h('div', spalte('strasse-wegweiser'),
      h('div', { style: boden }, h(Wegweiser, { palette, kompass: leistungen, farbe, breite: 120 })),
      leistungen.state === 'found' && zahlDiv('leistungen', String(leistungen.anzahl)),
      // Der Bezug wie in der Übersicht (Wächter bauplanBehoerden: Kapitel und Übersicht zeigen dasselbe). Ohne Weg steht
      // der ganze Satz nicht mehr darunter («weitere Wege» stand sonst zweimal), sondern in «Warum ›».
      bezug(kompassUnter(t, leistungen), 'kompass-unter'),
      detail(leistungen.state === 'found' ? t('behoerdenZuhause.hinweis') : '', 'kompass-detail'),
      unterLeistungen)
  );
};

// ── Kanton im Vergleich ─────────────────────────────────────────────────────────────────────────────────────────────
// Dritte Runde (Stebler Studios 23.11.2026 abends): wie das Dreier-Set «Mietbeiträge und Wohnungsmarkt» bei Wohnen
// (MarktSet): drei Kacheln mit kleiner Karte und dem Wert des Kantons, die angetippte zeigt darunter die grosse Karte mit
// Stufen. Nur Ebenen, die der Kantonsatlas schon geprüft führt (src/data/kantonskarten.js, nachgeladen): Steuern bei
// 80'000 Franken Lohn (ESTV), Sozialhilfequote (BFS), EL zur AHV (BSV). Eine Steuerfrist je Kanton gibt es dort nicht;
// sie wird nicht erfunden. Die Quellen stehen darunter in einer Zeile wie bei Wohnen, mit Text und Link aus dem Atlas.
const VERGLEICH = ['steuer', 'sozialhilfe', 'el'];
// Je Ebene eine eigene Gestalt (Stebler Studios 23.11.2026: «steuern könnten münzen sein gold», Sozialhilfe «Schirm»,
// EL «Puzzlestück ist ein cooler Anfang»). Steuern in einer eigenen Goldskala; Kürzel je Stufe in der Farbe, die
// mindestens 4,5:1 hält (gerechnet 23.11.2026: hell 1–3 dunkle Schrift 5,1–11,9:1, 4 helle 6,0:1; dunkel 1–2 helle
// 6,5–10,2:1, 3–4 dunkle 6,2–9,9:1). Goldrand an allen Münzen. Sozialhilfe und EL behalten die Atlasstufen.
const FORM = { steuer: 'muenze', sozialhilfe: 'schirm', el: 'puzzle' };
const GOLD = {
  hell: { 1: '#F3E3B3', 2: '#E2C46E', 3: '#B8912C', 4: '#7A5C10', rand: '#B8912C', hellAb: 4 },
  dunkel: { 1: '#3A3014', 2: '#5E4C18', 3: '#C9A64A', 4: '#EBD49A', rand: '#C9A64A', hellAb: 3 },
};
// Seit 29.11.2026 auch im Kapitel Ausbildung & Arbeit (Mindestlohn, Arbeitslosenquote): `ebenen` und `formen` wählen die
// Karten, `texte` ist der Ort der eigenen Texte (Titel, Einstieg, Satz, Legende), `allgemein` der Ort der gemeinsamen
// (Fehler, aria, Rang, Schweizer Wert). `ohneRang`: Ebenen ohne Zahl (Mindestlohn: gibt es / gibt es nicht) — kein Rang-Satz.
// `wertText(key, wert)` und `spanneText(key, spanne)`: Atlastexte in Wörtern («kein kantonaler Mindestlohn», «bis») übersetzen.
// `gross` (29.11.2026, «die Zahlen grösser», «Ja, angleichen»): Wert der Kachel und Kantonskürzel grösser, in allen Kapiteln.
export const KantonsVergleich = ({ palette, t, kanton, isDarkMode, ebenen = VERGLEICH, formen = FORM, texte = 'behoerdenZuhause.vergleich', allgemein = 'behoerdenZuhause.vergleich', ohneRang = [], wertText = null, spanneText = null, gross = true }) => {
  const h = React.createElement;
  const [aktiv, setAktiv] = useState(ebenen[0]);
  const [daten, setDaten] = useState(null);
  const [fehler, setFehler] = useState(false);
  useEffect(() => {
    let lebt = true;
    import('../../data/kantonskarten.js').then((m) => { if (lebt) setDaten(m); }).catch(() => { if (lebt) setFehler(true); });
    return () => { lebt = false; };
  }, []);
  const klein = { fontSize: text.xs, color: palette.mid, lineHeight: leading.normal };
  // Laden: nichts zeigen (wie Wohnen). Fehler: ein ruhiger Satz statt einer leeren Stelle.
  if (fehler) return h('p', { 'data-teil': 'vergleich-fehler', role: 'status', style: { ...klein, margin: 0 } }, t(allgemein + '.fehler'));
  if (!daten) return null;
  const name = kanton ? getCantonName(kanton, t) : '';
  const set = ebenen.map((key) => {
    const k = daten.KARTEN[key];
    if (!k) return null;
    // Münzen sind gold, wo immer sie stehen (Steuern; seit 30.11.2026 auch der Mindestlohn bei Arbeit, Stebler Studios
    // «ok aber in gelb ..»). Dieselbe Goldskala hält die gerechneten Kontraste der Kürzel (siehe GOLD).
    const gold = formen[key] === 'muenze' ? GOLD[isDarkMode ? 'dunkel' : 'hell'] : null;
    const stufen = gold || daten.STUFEN_FARBEN[k.frucht]?.[isDarkMode ? 'dunkel' : 'hell'] || {};
    const farbe = (c) => { const x = k.werte[c]; return x ? { fill: stufen[x.s], s: x.s, hellSchrift: x.s >= (gold ? gold.hellAb : 3), rand: gold ? gold.rand : null } : null; };
    const ihr = kanton && k.werte[kanton] ? (wertText ? wertText(key, k.werte[kanton], kanton) : k.werte[kanton].text) : null;
    const titel = t(texte + '.' + key);
    // Ihr Kanton deutlicher (Stebler Studios 23.11.2026): wie viele Kantone tiefer liegen, ohne Wertung «gut/schlecht».
    const zahlVon = (v) => Number(String(v ?? '').replace(/[’'\s%]/g, '').replace(',', '.'));
    const alle = Object.values(k.werte).map((v) => zahlVon(v.text)).filter(Number.isFinite);
    const tiefer = ihr && !ohneRang.includes(key) ? alle.filter((n) => n < zahlVon(ihr)).length : null;
    const rangSatz = tiefer == null ? null : tiefer === 0 ? t(allgemein + '.tiefster')
      : t(tiefer === 1 ? allgemein + '.tieferEins' : allgemein + '.tiefer', { n: tiefer, von: alle.length });
    // Für den Satz ohne Schweizer Wert: wie viele Kantone über der untersten Stufe liegen (Mindestlohn: wie viele einen haben).
    const anzahlMit = Object.values(k.werte).filter((v) => v.s > 1).length;
    return {
      key, titel, quellen: k.quellen || [],
      mini: h(Kachelkarte, { palette, kanton, isDarkMode, farbe, mini: true, teil: 'vergleich-mini', form: formen[key] }),
      zahl: ihr || (k.ch ? 'CH ' + k.ch : '–'),
      // Mit Schweizer Wert «Schweiz 2,9 %» (Gesamtwert der Schweiz, kein Mittel der Kantone, Fachprüfung 23.11.2026); die Steuer-Ebene hat keinen (Atlas: ch null), dort sagt der Satz, wovon.
      satz: k.ch ? t(allgemein + '.schweizWert', { ch: k.ch }) : t(texte + '.' + key + 'Satz', { n: anzahlMit }),
      gross: h(React.Fragment, null,
        ihr && h('p', { 'data-teil': 'vergleich-ihr', style: { margin: '0 0 ' + space.sm + 'px', fontSize: text.sm, color: palette.text, lineHeight: leading.normal } },
          h('span', { style: { fontWeight: weight.semi } }, name + ': ' + ihr + '.'), rangSatz ? ' ' + rangSatz : ''),
        h(Kachelkarte, { palette, t, kanton, isDarkMode, farbe, form: formen[key], teil: 'vergleich-' + key, kuerzelGross: gross, aria: t(allgemein + '.aria', { titel, kanton: name || '–', wert: ihr || '–' }) }),
        h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '2px ' + space.sm + 'px', marginTop: space.xs + 'px' } },
          (k.spannen || []).map((sp) => h('span', { key: sp.s, style: { ...klein, display: 'inline-flex', alignItems: 'center', gap: '4px' } },
            h('span', { 'aria-hidden': 'true', style: { width: '12px', height: '10px', borderRadius: radius.hair + 'px', background: stufen[sp.s], display: 'inline-block' } }), String(spanneText ? spanneText(key, sp) : sp.text).replace(/'/g, '’')))),
        h('p', { 'data-teil': 'vergleich-legende', style: { ...klein, margin: space.xs + 'px 0 0' } }, t(texte + '.' + key + 'Legende'))),
    };
  }).filter(Boolean);
  if (set.length === 0) return null;
  const offen = set.find((x) => x.key === aktiv) || set[0];
  const quellen = offen.quellen.map((q) => '[[' + q.text + '|' + q.url + ']]');
  return h('div', { 'data-teil': 'vergleich-set' },
    h('p', { 'data-teil': 'vergleich-einstieg', style: { margin: '0 0 ' + space.sm + 'px', fontSize: text.sm, color: palette.mid, lineHeight: leading.normal } },
      name ? t(texte + '.einstieg', { kanton: name }) : t(texte + '.einstiegOhne')),
    h('div', { role: 'group', 'aria-label': t(texte + '.titel'), style: { display: 'grid', gridTemplateColumns: 'repeat(' + set.length + ', minmax(0, 1fr))', gridTemplateRows: 'auto 60px auto auto', gap: '0 ' + space.sm + 'px' } },
      set.map((x) => {
        const an = x.key === offen.key;
        return h('button', {
          key: x.key, type: 'button', 'data-kachel': x.key, 'aria-pressed': an ? 'true' : 'false', 'aria-controls': 'mp-vergleich-offen', onClick: () => setAktiv(x.key),
          style: { display: 'grid', gridTemplateRows: 'subgrid', gridRow: 'span 4', rowGap: space.xs + 'px', minWidth: 0, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit',
            color: palette.text, background: an ? (palette.card || palette.surface) : 'transparent',
            border: (an ? 2 : 1) + 'px solid ' + (an ? palette.text : palette.border), borderRadius: radius.lg + 'px', padding: (an ? space.sm - 1 : space.sm) + 'px' },
        },
          h('span', { style: { fontSize: text.xs, fontWeight: weight.semi, color: palette.mid, lineHeight: leading.tight } }, x.titel),
          h('span', { 'aria-hidden': 'true', style: { display: 'flex', alignItems: 'flex-end', justifyContent: 'center', minHeight: 0 } }, x.mini),
          h('span', { style: { fontSize: gross ? text['2xl'] : text.lg, fontWeight: weight.semi, color: palette.text, fontVariantNumeric: 'tabular-nums', lineHeight: leading.tight } }, x.zahl),
          h('span', { style: { ...klein, lineHeight: leading.tight } }, x.satz || ''));
      })),
    // A11y-Prüfung 23.11.2026: die Kacheln steuern diesen Bereich (aria-controls), er trägt den Titel der gewählten.
    h('div', { id: 'mp-vergleich-offen', role: 'region', 'aria-label': offen.titel, 'aria-live': 'polite', 'data-teil': 'vergleich-offen', 'data-offen': offen.key, style: { marginTop: space.sm + 'px', border: '1px solid ' + palette.border, borderRadius: radius.lg + 'px', padding: space.md + 'px' } }, offen.gross),
    quellen.length > 0 && h(Belege, { palette, t, zeile: t('wohnenKarten.quellenWort') + ': ' + quellen.join(', ') + '.', style: { marginTop: space.xs + 'px' } }));
};

// ── Kapitel Behörden (Zuhause, gross) ───────────────────────────────────────────────────────────────────────────────
// `angaben` (aus ChapterView, wie bei Wohnen): { offen(k), umschalten(k), formular(k) }. Die Abschnitte Steuern
// ('cantoneOfTaxation'), Recht ('registryOffice') und Vertretung ('legalRepresentative') öffnen ihr Formular am Bild.
// `wahlAnfang`: was die Karte unter dem Haus anfangs zeigt ('frist', 'tuer' oder Index eines Gangs); ohne Angabe die Frist.
const BehoerdenKapitel = ({ palette, t, behoerden, allData, onNavigate, checked = {}, onToggle, lang = 'de', isDarkMode, angaben = null, wahlAnfang = null }) => {
  const h = React.createElement;
  const d = behoerden || {};
  const heute = new Date();
  const frist = steuerfristLage(d, heute);
  const gaenge = gaengeLage(checked, d, heute);
  // Netto wie Übersicht und Schnellcheck (useEinkommen); nach dem Laden der IPV-Modelle einmal neu zeichnen.
  const e = useEinkommen(allData);
  const [fertig, setFertig] = useState(false);
  useEffect(() => {
    let aktiv = true;
    const ende = () => { if (aktiv) setFertig(true); };
    ladeIPVModelle().then(ende, ende);
    return () => { aktiv = false; };
  }, []);
  // Was die Karte unter dem Haus zeigt: 'frist' (das Kalenderblatt über der Tür), 'tuer' (die Gemeinde, 23.11.2026) oder den
  // Index eines Gangs (ein Fenster). Anfangs die Frist, wie in der Skizze vom 28.11.2026; ohne Frist der erste Gang.
  const [wahlRoh, setWahl] = useState(() => wahlAnfang ?? (frist ? 'frist' : 0));
  const wahl = wahlRoh === 'frist' && !frist ? 0 : wahlRoh;
  const wohnen = allData?.wohnen || {};
  // Seit den Behörden-Fäden (28.11.2026) über hooks/useGemeinde.js, denselben Weg wie die Gemeinde bei Wohnen.
  const gemeinde = useGemeinde(wohnen.postalCode);
  const gemeindeName = gemeinde.state === 'eindeutig' ? gemeinde.gemeinde : null;
  const profil = { ...allData, finanzen: { ...allData?.finanzen, monthlyIncome: e.nettoMonat, incomeType: 'netto' } };
  const leistungen = { ...leistungenLage(profil, { fertig }), artOffen: e.offen };
  const loc = SPRACHE[lang] || 'de-CH';
  const klein = { fontSize: text.xs, color: palette.mid, lineHeight: leading.normal };
  const satz = { fontSize: text.sm, color: palette.text, lineHeight: leading.normal, margin: 0 };
  const trenner = { borderTop: '1px solid ' + palette.border + '88', paddingTop: space.sm + 'px', marginTop: space.md + 'px' };
  // F7-K5-1 (Stebler Studios 01.11.2026): dieselbe Steuerzahl wie Finanzen, nur mit erfasstem Lohn; Sperren in steuernFuerProfil.
  const steuerJahr = (Number(allData?.finanzen?.monthlyIncome) || 0) > 0
    ? steuernFuerProfil(steuerEingabenAusDaten(allData))?.kanton?.kantonal?.total : null;
  const zeilenKnopf = (key, titel, sub, onClick) => h('button', {
    key, type: 'button', className: 'mp-link', 'data-weg': key, onClick,
    style: { display: 'flex', alignItems: 'center', gap: space.sm + 'px', width: '100%', minHeight: '44px', textAlign: 'left', background: 'none', border: 'none', borderBottom: '1px solid ' + palette.border + '88', padding: space.xs + 'px 0', cursor: 'pointer', fontFamily: 'inherit', color: palette.text },
  },
    h('span', { style: { flex: 1, minWidth: 0 } },
      h('span', { style: { display: 'block', fontSize: text.sm, fontWeight: weight.medium, color: palette.text } }, titel),
      sub && h('small', { style: { display: 'block', fontSize: text.xs, color: palette.mid } }, sub)),
    h('span', { 'aria-hidden': 'true', style: { color: palette.mid } }, '›'));
  const weg = (label, ziel, key, voll = null) => onNavigate && h('button', {
    type: 'button', className: 'mp-link', 'data-weg': key, onClick: ziel, ...(voll ? { 'aria-label': voll } : {}),
    style: { ...linkStil(palette), minHeight: '44px', fontSize: text.sm, padding: 0, textAlign: 'left' },
  }, label + ' ›');
  // «ändern ›» / «ergänzen ›» am Bild und das Formular an seiner Stelle (wie Wohnen).
  const aendern = (k, wort = 'aendern') => angaben && !angaben.offen(k) && h('button', {
    type: 'button', className: 'mp-link', 'data-aendern': k, onClick: () => angaben.umschalten(k),
    style: { ...linkStil(palette), minHeight: '44px', fontSize: text.sm, padding: 0, fontWeight: weight.semi, color: palette.sandDeep || palette.goldDeep, textDecoration: 'none' },
  }, t('wohnenKopf.' + wort) + ' ›');
  const formular = (k) => angaben && angaben.offen(k) && h('div', { key: 'f-' + k, 'data-szene-formular': k, style: { margin: space.sm + 'px 0' } }, angaben.formular(k));

  // Behörden-Fäden (Stebler Studios 28.11.2026, «Alle vier bauen»): was an der Wohnung hängt, trägt das kleine Haus in
  // Wohnenfarbe vor dem Weg. Gegenstücke in bereiche/wohnen/zuhause.jsx (kleines Gemeindehaus in Behördenfarbe).
  const wohnenFarbe = bereichFillColor('wohnen', isDarkMode) || palette.sage;
  const zuWohnen = () => onNavigate('chapter', CHAPTER_KEYS.indexOf('wohnen'));
  const faden = (teil, label, ziel) => onNavigate && h(FadenWeg, { key: teil, palette, art: 'haus', farbe: wohnenFarbe, label, onClick: ziel, teil });
  const fadenZeile = (teil, ...kinder) => h('div', { 'data-teil': teil, style: { display: 'flex', gap: '0 ' + space.md + 'px', flexWrap: 'wrap' } }, ...kinder);
  const adresse = wohnadresse(wohnen);
  // Eigentum wie bei Wohnen (wohnkostenRechnung: mit Hypothek): dann kein Faden zur Schlichtung im Mietrecht.
  const eigentum = wohnen.mortgageStatus !== 'no' && (Number(wohnen.mortgagePayment) || 0) > 0;
  const wohnkanton = allData?.basis?.canton || '';

  // 1 · Kopf: wo die Steuern laufen, gross.
  const kantonCode = d.cantoneOfTaxation || allData?.basis?.canton || '';
  const offen = frist ? frist.offen : null;
  const eingereicht = gaenge.liste[0]?.id === 'steuererklaerung' ? gaenge.liste[0].jahr : null;
  const kleineZahl = (label, wert, teil) => h('div', { key: teil, 'data-kopf-teil': teil, style: { minWidth: 0 } },
    h('div', { style: { fontSize: text.xs, color: palette.mid, lineHeight: leading.tight } }, label),
    h('div', { style: { fontSize: text.lg, fontWeight: weight.semi, color: palette.text, fontVariantNumeric: 'tabular-nums', overflowWrap: 'anywhere' } }, wert));
  // Dritte Runde: «Steuerkanton» klein darüber statt «Steuern» klein daneben (stand verloren neben dem grossen Namen).
  const kopf = h('div', { 'data-teil': 'behoerden-kopf', style: { marginBottom: space.md + 'px' } },
    kantonCode && h('div', { 'data-teil': 'kopf-label', style: { fontSize: text.xs, color: palette.mid, lineHeight: leading.tight } }, feldName(t, 'cantoneOfTaxation')),
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: space.sm + 'px', flexWrap: 'wrap' } },
      h('div', { 'data-teil': 'kopf-kanton', style: { fontSize: text['2xl'], fontWeight: weight.semi, lineHeight: 1.15, color: palette.text } },
        kantonCode ? t('behoerdenZuhause.kanton', { kanton: getCantonName(kantonCode, t) }) : t('behoerdenZuhause.kantonOffen')),
      aendern('cantoneOfTaxation', kantonCode ? 'aendern' : 'ergaenzen')),
    h('div', { style: { display: 'flex', gap: space.xs + 'px ' + space.lg + 'px', flexWrap: 'wrap', marginTop: space.sm + 'px' } },
      String(d.taxId || '').trim() && kleineZahl(feldName(t, 'taxId'), String(d.taxId).trim(), 'steuernummer'),
      offen != null && kleineZahl(t('behoerdenZuhause.offen'), String(offen), 'offen'),
      eingereicht != null && kleineZahl(t('behoerdenZuhause.eingereicht'), String(eingereicht), 'eingereicht')),
    formular('cantoneOfTaxation'));

  // 4 · Erklärungen am Bild, je unter ihrem Bild zum Aufklappen (<details> wie «Warum ein Drittel? ›» bei Wohnen, dritte
  // Runde). Der Text steht im Dokument, vorlesbar und auffindbar; eine verpasste Frist steht offen da.
  const erklaerung = (teil, titel, ...inhalt) => h('details', { 'data-teil': teil, style: { marginTop: space.xs + 'px' } },
    h('summary', { style: { cursor: 'pointer', minHeight: '44px', display: 'flex', alignItems: 'center', fontSize: text.sm, fontWeight: weight.semi, color: palette.goldDeep, listStyle: 'none' } }, titel + ' ›'),
    h('div', { style: { paddingBottom: space.xs + 'px' } }, ...inhalt));
  const datum = frist ? new Date(frist.iso + 'T12:00:00') : null;
  // Die Frist in der Karte unter dem Haus (seit 28.11.2026; vorher «Frist ›» unter dem Anschlagbrett). Wortlaut unverändert.
  const fristInhalt = frist && h('div', { 'data-teil': 'steuerfrist', 'aria-live': 'polite' },
    h('p', { style: { ...satz, fontWeight: weight.medium } }, t('behoerdenInstrument.faellig', { datum: datum.toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' }) })),
    h('p', { style: { ...klein, margin: '2px 0 0' } }, relativ(t, frist.abstand)),
    onNavigate && h('div', { style: { marginTop: space.sm + 'px' } },
      zeilenKnopf('steuern', t('behoerdenInstrument.allesSteuern'), t('behoerdenInstrument.allesSteuernSub'), () => onNavigate('tax')),
      zeilenKnopf('finanzen', t('behoerdenInstrument.zuFinanzen'), steuerJahr != null
        ? t('instrumente.steuerGanz', { total: zahl(steuerJahr) }) + ' · ' + t('tax.roughEstimateBadge') + ' · ' + t('behoerdenInstrument.zuFinanzenSub')
        : t('behoerdenInstrument.zuFinanzenSub'), () => onNavigate('chapter', 2))));
  const fristVorbeiHinweis = frist && frist.vorbei && h('p', { role: 'note', 'data-teil': 'frist-vorbei', style: { ...satz, margin: space.sm + 'px 0', lineHeight: leading.relaxed } }, t('behördenStatus.pastHint'));
  // Ohne Weg sagt die Erklärung den ganzen Satz wie im Schnellcheck («Über das Einkommen nichts Direktes — aber es gibt
  // weitere Wege.»); unter dem Wegweiser steht nur das kurze «weitere Wege» wie in der Übersicht.
  const erklaerungLeistungen = erklaerung('leistungen', t('behoerdenZuhause.leistungenMehr'),
    h('p', { 'data-teil': 'leistungen-satz', style: satz }, leistungenSatz(t, leistungen)),
    onNavigate && h('div', { style: { marginTop: space.sm + 'px' } },
      zeilenKnopf('situationen', t('dashboard.anspruchTitle'), t('behoerdenZuhause.anspruchSub'), () => onNavigate('situationen')),
      zeilenKnopf('sozialhilfe', t('nav.sozialhilfe'), t('behoerdenInstrument.zuFinanzenSub'), () => onNavigate('sozialhilfe'))),
    // Faden 2: Mietbeiträge, nur wo der Wohnkanton ein Programm hat (data/mietzinsbeitraege.js, wie die Tür bei Wohnen).
    !eigentum && PROGRAMM_KANTONE.includes(wohnkanton) && fadenZeile('faeden-leistungen',
      faden('mietbeitraege', t('faeden.mietbeitraegeWohnen'), () => onNavigate('mietzins'))));

  // 2 · Die Karte unter dem Haus: die Frist, der gewählte Gang mit Haken und Weg, oder die Gemeinde (Tür). Die Leiste darunter
  // erreicht Frist und jeden Gang auch ohne Bild (Tastatur, Vorlesen).
  const g = typeof wahl === 'number' ? gaenge.liste[Math.min(wahl, gaenge.liste.length - 1)] : null;
  const gangInhalt = g && h('div', null,
    h('div', { 'data-teil': 'gang-karte', 'data-gang': g.id, 'aria-live': 'polite', style: { display: 'flex', alignItems: 'center', gap: space.sm + 'px', flexWrap: 'wrap' } },
      h('label', { style: { display: 'flex', alignItems: 'center', gap: space.sm + 'px', flex: '1 1 200px', minWidth: 0, minHeight: '44px', cursor: 'pointer', fontSize: text.sm, color: palette.text } },
        h('input', { type: 'checkbox', checked: g.erledigt, onChange: () => onToggle && onToggle(g.id, !g.erledigt), style: { accentColor: palette.sand, flexShrink: 0, width: '20px', height: '20px' } }),
        h('span', { style: { color: palette.text, fontWeight: weight.medium } },
          gangName(t, g),
          g.vorschlag && h('small', { style: { display: 'block', fontSize: text.xs, color: palette.mid, fontWeight: weight.normal } }, t('behoerdenInstrument.vorschlag')))),
      g.weg && weg(t(g.wegKey), () => onNavigate(g.weg), 'gang-' + g.id)),
    // Faden 4: die Wohnsitzbestätigung gilt für die Adresse bei Wohnen.
    g.id === 'wohnsitzbestaetigung' && h('div', { 'data-teil': 'faden-wohnsitz' },
      adresse && h('p', { style: { ...satz, margin: space.xs + 'px 0 0' } }, t('faeden.fuerAdresse', { adresse })),
      fadenZeile('faeden-wohnsitz', faden('wohnsitz', t(adresse ? 'faeden.adresseBeiWohnen' : 'faeden.adresseErgaenzen'), zuWohnen))),
    h('p', { style: { ...klein, margin: space.xs + 'px 0 0' } }, t('behoerdenInstrument.vonErledigt', { n: gaenge.erledigt, total: gaenge.total }) + ' ' + t('behoerdenZuhause.fensterTipp')));
  const knopfStil = (an) => ({ ...auswahlStil(palette, an), minHeight: '44px', padding: '0 ' + space.sm + 'px', fontSize: text.xs, fontWeight: weight.normal, display: 'inline-flex', alignItems: 'center', gap: space.xs + 'px', flexShrink: 0, whiteSpace: 'nowrap' });
  const leiste = h('div', { role: 'group', 'aria-label': t('behoerdenZuhause.gangWaehlen'), 'data-teil': 'gang-leiste', style: { display: 'flex', gap: space.xs + 'px', flexWrap: 'wrap', marginTop: space.xs + 'px' } },
    frist && h('button', { key: 'frist', type: 'button', 'data-wahl-knopf': 'frist', 'aria-pressed': wahl === 'frist' ? 'true' : 'false', onClick: () => setWahl('frist'), style: knopfStil(wahl === 'frist') },
      t('behoerdenZuhause.fristMehr')),
    // Dritte Runde geprüft: auf 375 px passen fünf Knöpfe nicht in eine Zeile; seitlich schieben versteckte zwei Gänge.
    // Darum bricht die Leiste um (alle fünf bleiben sichtbar), mit knapperem Innenabstand.
    ...gaenge.liste.map((x, i) => h('button', {
        key: x.id, type: 'button', 'data-gang-knopf': x.id, 'aria-label': gangName(t, x) + ', ' + t(x.erledigt ? 'behoerdenZuhause.erledigt' : 'behoerdenZuhause.offenWort'), 'aria-pressed': i === wahl ? 'true' : 'false', onClick: () => setWahl(i),
        style: knopfStil(i === wahl),
      },
        // Erledigt: ein kleines Fenster in Sand wie am Haus (kein Zeichen im Text, Wächter glyphenImText).
        h('span', { 'aria-hidden': 'true', style: { width: '10px', height: '10px', borderRadius: radius.hair + 'px', flexShrink: 0, background: x.erledigt ? palette.sand : 'transparent', border: '1.5px solid ' + (x.erledigt ? palette.sand : palette.mid) } }),
        t('behoerdenZuhause.kurz.' + x.id))));

  // 3 · Rand: was kein Gang und keine Frist ist, mit eigenem Zeichen (wie Wohndauer, Versicherung, Vermieterschaft).
  // Oben ausgerichtet (Zeichendurchgang 28.11.2026): seit den Fäden sind die Stücke höher, mittig schwebte das Zeichen neben
  // der Adresse statt neben der Überschrift.
  // `icon`: Name im Register (IconSystem) oder ein fertiges Bild (das Testament trägt ein Seiten-Zeichen mit Abzeichen).
  const randStueck = (teil, icon, ...inhalt) => h('div', { 'data-rand': teil, style: { display: 'flex', gap: space.sm + 'px', alignItems: 'flex-start', flex: '1 1 220px', minWidth: 0 } },
    h('div', { 'aria-hidden': 'true', style: { flex: '0 0 auto', display: 'flex', color: palette.text, marginTop: '2px' } }, typeof icon === 'string' ? h(Icon, { name: icon, size: 36 }) : icon),
    h('div', { style: { minWidth: 0 } }, ...inhalt));
  const randZahl = (s) => h('div', { style: { fontSize: text.lg, fontWeight: weight.semi, color: palette.text, overflowWrap: 'anywhere' } }, s);
  const randSatz = (s) => s && h('div', { style: { fontSize: text.sm, color: palette.mid, lineHeight: leading.normal } }, s);
  const zeile = (...kinder) => h('div', { style: { display: 'flex', gap: space.md + 'px', flexWrap: 'wrap' } }, ...kinder);
  const betreibung = auswahlLabel('behoerden', 'betreibungsStatus', d.betreibungsStatus, t);
  const gericht = auswahlLabel('behoerden', 'courtCases', d.courtCases, t);
  const beistand = String(d.legalRepresentative || '').trim();
  const telefon = String(d.representativePhone || '').trim();
  const testament = auswahlLabel('behoerden', 'willMade', d.willMade, t);
  const rand = [
    // Zeichendurchgang 28.11.2026: dasselbe Zeichen wie das Fenster «Betreibung» (vorher «document», ein beliebiges Blatt).
    randStueck('betreibung', 'ereignisBetreibungsauszug',
      randZahl(feldName(t, 'betreibungsStatus') + (betreibung ? ': ' + betreibung : '')),
      randSatz([String(d.registryOffice || '').trim() && feldName(t, 'registryOffice') + ': ' + String(d.registryOffice).trim(),
        gericht && t('behördenStatus.courtCases') + ': ' + gericht].filter(Boolean).join(' · ') || (betreibung ? '' : t('wohnenKopf.nochLeer'))),
      // Kurzer Name, damit «ändern ›» daneben Platz hat (dritte Runde; vorher stand es allein auf einer Zeile).
      zeile(weg(t('behoerdenZuhause.auszugBestellen'), () => onNavigate('betreibungsauszug'), 'betreibungsauszug', t('nav.betreibungsauszug')),
        aendern('registryOffice', betreibung ? 'aendern' : 'ergaenzen'))),
    randStueck('rechtsbeistand', 'legal',
      randZahl(feldName(t, 'legalRepresentative') + (beistand ? ': ' + beistand : '')),
      randSatz(beistand ? telefon : t('wohnenKopf.nochLeer')),
      zeile(telefon && h('a', { href: 'tel:' + telefon.replace(/[^+\d]/g, ''), className: 'mp-link', style: { ...linkStil(palette), display: 'inline-flex', alignItems: 'center', minHeight: '44px', fontSize: text.sm } }, t('wohnenKopf.anrufen') + ' ›'),
        aendern('legalRepresentative', beistand ? 'aendern' : 'ergaenzen')),
      // Faden 3: Streit um die Miete geht zuerst an die Schlichtungsbehörde. Nur zur Miete.
      !eigentum && onNavigate && h('div', { 'data-teil': 'faden-schlichtung' },
        randSatz(t('faeden.schlichtung')),
        fadenZeile('faeden-schlichtung',
          faden('mietesteigt', t('nav.mietesteigt'), () => onNavigate('mietesteigt')),
          faden('wohnunggekuendigt', t('nav.wohnunggekuendigt'), () => onNavigate('wohnunggekuendigt'))))),
    // Testament mit der Kerze (Stebler Studios 28.11.2026, «Ja, mit Kerze»; vorher «edit» = bearbeiten, kurz «document»).
    // Nach dem Seiten-Zeichen-System (config/seitenZeichen.js): Leitform = Kapitel Behörden (Helvetia), Abzeichen = Kerze
    // («Abschied», wie Todesfall und Bestattungswünsche), Farbe = Vorsorge spielt mit (violett, wie Bestattungswünsche).
    randStueck('fall-der-faelle', h(FamilienZeichen, { 'data-zeichen': 'testament', leitform: LEITFORM_KAPITEL.behoerden, zeichen: 'kerze', art: 'voll',
      farbe: astVariable('vorsorge'), formFarbe: astVariable('behoerden'), width: 36, height: 36 }),
      randZahl(t('behördenStatus.will') + ': ' + (testament || t('behoerdenInstrument.nichtErfasst'))),
      randSatz(t('behoerdenInstrument.fallSatz')),
      zeile(weg(t('behoerdenInstrument.vorsorgeImNotfall'), () => onNavigate('notfallvorsorge'), 'vorsorge'))),
  ];

  // Gemeinde-Karte (Tür angetippt): Name (aus data/plzGemeinde.js, swisstopo), ein belegter Satz, der eigene Link oder «Website ergänzen ›», das Formular hier.
  // Ohne PLZ bei Wohnen ein Weg dorthin; bei mehreren Gemeinden für die PLZ ein Satz, warum kein Name steht.
  const website = sichereWebsite(d.gemeindeWebsite);
  const wohnenName = t('chapters.wohnen.short');
  const gemeindeKarte = h('div', { 'data-teil': 'gemeinde-karte', 'data-gemeinde': gemeinde.state, 'aria-live': 'polite' },
    h('div', { style: { fontSize: text.lg, fontWeight: weight.semi, color: palette.text } },
      gemeindeName ? t('behoerdenZuhause.gemeinde.titel', { name: gemeindeName }) : t('behoerdenZuhause.gemeinde.titelOhne')),
    gemeinde.state === 'keinePlz' && h('p', { style: { ...klein, margin: '2px 0 0' } }, t('behoerdenZuhause.gemeinde.plzFehlt', { wohnen: wohnenName })),
    gemeinde.state === 'mehrdeutig' && h('p', { style: { ...klein, margin: '2px 0 0' } }, t('behoerdenZuhause.gemeinde.mehrdeutig', { wohnen: wohnenName })),
    h('p', { 'data-teil': 'gemeinde-satz', style: { ...satz, margin: space.xs + 'px 0 0' } }, t('behoerdenZuhause.gemeinde.satz')),
    // Faden 1: die Wohnadresse, von der die Gemeinde kommt, und die Wege zurück zu Wohnen und zum Umzug.
    adresse && h('p', { 'data-teil': 'gemeinde-adresse', style: { ...satz, margin: space.xs + 'px 0 0' } }, t('faeden.wohnadresse', { adresse })),
    adresse && fadenZeile('faeden-gemeinde',
      faden('adresse', t('faeden.adresseBeiWohnen'), zuWohnen),
      faden('umzug', t('faeden.umzugMelden'), () => onNavigate('umzug'))),
    h('div', { style: { display: 'flex', gap: space.md + 'px', flexWrap: 'wrap', alignItems: 'center' } },
      // Projektbauteil für externe Links (rel immer gesetzt, Zeichen und Ankündigung «neuer Tab»); der Hostname steht
      // dabei, damit sichtbar ist, wohin der Link führt (Sicherheitsprüfung 23.11.2026).
      website && h(ExternerLink, { t, href: website, className: 'mp-link', 'data-weg': 'gemeinde-website',
        style: { ...linkStil(palette), display: 'inline-flex', alignItems: 'center', gap: '4px', minHeight: '44px', fontSize: text.sm } },
        t('behoerdenZuhause.gemeinde.website') + ' · ' + new URL(website).hostname),
      angaben && !angaben.offen('gemeindeWebsite') && h('button', {
        type: 'button', className: 'mp-link', 'data-aendern': 'gemeindeWebsite', onClick: () => angaben.umschalten('gemeindeWebsite'),
        style: { ...linkStil(palette), minHeight: '44px', fontSize: text.sm, padding: 0, fontWeight: weight.semi, color: palette.sandDeep || palette.goldDeep, textDecoration: 'none' },
      }, (website ? t('wohnenKopf.aendern') : t('behoerdenZuhause.gemeinde.websiteErgaenzen')) + ' ›'),
      gemeinde.state === 'keinePlz' && onNavigate && weg(wohnenName, () => onNavigate('chapter', CHAPTER_KEYS.indexOf('wohnen')), 'zu-wohnen')),
    formular('gemeindeWebsite'),
    h('p', { style: { ...klein, margin: space.xs + 'px 0 0' } }, t('behoerdenZuhause.fensterTipp')));

  return h('div', { 'data-teil': 'behoerden-instrument', style: { marginBottom: space.lg + 'px' } },
    kopf,
    fristVorbeiHinweis,
    h(BehoerdenStrasse, { palette, t, frist, gaenge, leistungen, isDarkMode, lang, aktiv: wahl, onWaehle: (i) => setWahl(i), onKalender: () => setWahl('frist'),
      unterLeistungen: erklaerungLeistungen,
      tuer: { name: gemeindeName, onTuer: () => setWahl('tuer'),
        label: gemeindeName ? t('behoerdenZuhause.gemeinde.tuerAria', { name: gemeindeName }) : t('behoerdenZuhause.gemeinde.tuerAriaOhne') } }),
    h('div', { 'data-teil': 'behoerdengaenge', style: { marginTop: space.sm + 'px', border: '1px solid ' + palette.border, borderRadius: radius.lg + 'px', padding: space.sm + 'px ' + space.md + 'px' } },
      wahl === 'frist' ? fristInhalt : wahl === 'tuer' ? gemeindeKarte : gangInhalt,
      leiste),
    // Dritte Runde: der Kanton im Vergleich, wie «Mietbeiträge und Wohnungsmarkt» bei Wohnen.
    h('div', { 'data-teil': 'behoerden-vergleich', style: { marginTop: space.md + 'px' } },
      // Keine Überschrift (Kapitel 6 B: keine Überschriften unter der Kapitelüberschrift), nur die Zeile im selben Stil.
      h('div', { 'data-teil': 'vergleich-titel', style: { margin: space.lg + 'px 0 ' + space.xs + 'px', fontSize: text.sm, fontWeight: weight.semi, color: palette.text } }, t('behoerdenZuhause.vergleich.titel')),
      h(KantonsVergleich, { palette, t, kanton: kantonCode, isDarkMode })),
    h('div', { 'data-teil': 'behoerden-rand', style: { display: 'flex', flexWrap: 'wrap', gap: space.md + 'px ' + space.xl + 'px', ...trenner } }, ...rand),
    formular('registryOffice'), formular('legalRepresentative'));
};

// useEinkommen liest das Profil nur beim ersten Zeichnen: ändert sich das Einkommen (auch Beispiel an/aus), neu beginnen.
export const BehoerdenZuhause = (props) => {
  const f = props.allData?.finanzen;
  return React.createElement(BehoerdenKapitel, { ...props, key: [f?.monthlyIncome, f?.incomeType].join('|') });
};
