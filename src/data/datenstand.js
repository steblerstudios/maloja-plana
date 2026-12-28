// ─── Datenstand-Register: welche Schweizer Zahlen bis wann gelten ─────────────
//
// Warum (Architektur-Durchsicht 29.11.2026): Jahreswerte lagen in 19 einzelnen `*_DATA_VERSION`-
// Stempeln und rund einem Dutzend Jahrestabellen verteilt. Ob alles für das neue Jahr nachgetragen
// ist, liess sich nur Datei für Datei prüfen — bei Schweizer Rechts- und Finanzhilfe ist eine
// abgelaufene Zahl Haftung (CLAUDE.md, Wahrheits-Disziplin).
//
// Was dieses Register ist:
//   • EINE Liste aller Datensätze mit Jahresbezug. Es führt KEINE eigene Zahl: das abgedeckte Jahr
//     und eine allfällige Quelle werden zur Laufzeit aus den Konstanten der Datei selbst gelesen
//     («ein Ding, ein Ort»). Wer ein Jahr nachträgt, ändert nur die Datendatei.
//   • Nicht Teil der App: nichts in src/ importiert es (Startbündel 65 kB). Gelesen wird es von
//     scripts/datenstand-pruefen.mjs (Vortor, echte Uhr) und vom Test datenstand.test.js (feste Uhr).
//
// Prüfregel: Ein Datensatz, der das Jahr X abdeckt, ist bis zum 31.12.X zu prüfen. Danach rechnet die
// App mit dem letzten belegten Jahr weiter (data/jahrestabelle.js: `belegt: false`) oder zeigt bewusst
// keine Zahl — beides soll nicht unbemerkt passieren.
// Ausnahme mit eigenem Turnus: SL-Preise, 4 Monate ab Stand (Entscheid 27.10.2026, F7-K6-2,
// scripts/build-sl-preise.mjs --pruefen).
//
// Die Regel ist eine Prüf-Frist, keine Aussage über die Schweizer Werte: «abgelaufen» heisst
// «nachsehen, ob es neue Werte gibt», nicht «falsch». Manche Werte ändern sich nicht jährlich —
// dann nach der Prüfung das Jahr in der Datendatei nachführen, mit Quelle (maloja-swiss-facts).

import { IPV_MODULE } from '../config/cantonalData.js';

export const BALD_TAGE = 45;

// ── Lese-Helfer: aus einer Konstante das abgedeckte Jahr (und, wo vorhanden, die Quelle) ──

// Jahrestabelle `{ 2026: {...}, 2027: {...} }`: letztes Jahr, Quelle aus dessen Eintrag (quelle/source).
export function ausTabelle(tabelle) {
  const jahre = Object.keys(tabelle).map(Number).filter(Number.isInteger);
  if (jahre.length === 0) throw new Error('Jahrestabelle ohne Jahre');
  const bis = Math.max(...jahre);
  const e = tabelle[bis] || {};
  return { abgedecktBis: bis, quelle: e.quelle || e.source || null };
}

// Liste von Jahren `[2025, 2026]`: letztes Jahr.
export const ausJahren = (jahre) => ({ abgedecktBis: Math.max(...jahre.map(Number)), quelle: null });

// Stempel '2026', '2026-06', '2026-10-19', '07.2026', '2026 (Orientierung)': die vierstellige Jahreszahl.
export function ausStempel(stempel) {
  const m = String(stempel).match(/(?:^|\D)(20\d{2})(?:\D|$)/);
  if (!m) throw new Error('Kein Jahr im Stempel: ' + stempel);
  return { abgedecktBis: Number(m[1]), quelle: null };
}

// ── Das Register ──
// `namen`: die exportierten Konstanten, die dieser Eintrag abdeckt. Der Test prüft, dass jede
// Jahres-Konstante in src/data und src/config hier genannt ist — ein neuer Stempel ohne Eintrag fällt auf.
const D = (id, name, datei, namen, lesen, turnus = 'jahr') => ({ id, name, datei, namen, lesen, turnus });

export const DATENSAETZE = [
  D('ahv', 'AHV/IV: Renten, Beiträge, Grenzbeträge', 'src/data/ahvRechner.js', ['AHV_WERTE_JE_JAHR', 'AHV_DATA_VERSION'],
    async () => ausTabelle((await import('./ahvRechner.js')).AHV_WERTE_JE_JAHR)),
  D('bvg-mindestzins', 'BVG-Mindestzinssatz', 'src/data/ahvRechner.js', ['BVG_MINDESTZINS_JE_JAHR'],
    async () => ausTabelle((await import('./ahvRechner.js')).BVG_MINDESTZINS_JE_JAHR)),
  D('lohnabzuege', 'Lohnabzüge (BVG-Schwellen, ALV-Höchstbetrag)', 'src/data/lohnAbzuege.js', ['LOHN_WERTE_JE_JAHR'],
    async () => ausTabelle((await import('./lohnAbzuege.js')).LOHN_WERTE_JE_JAHR)),
  D('freiwillige-ahv', 'Freiwillige AHV/IV', 'src/data/freiwilligeAhv.js', ['FREIWILLIGE_AHV_JE_JAHR'],
    async () => ausTabelle((await import('./freiwilligeAhv.js')).FREIWILLIGE_AHV_JE_JAHR)),
  D('selbstaendig-ahv', 'AHV-Beiträge Selbständige', 'src/data/selbstaendigAhv.js', ['SELBST_AHV_JE_JAHR'],
    async () => ausTabelle((await import('./selbstaendigAhv.js')).SELBST_AHV_JE_JAHR)),
  D('hilflosenentschaedigung', 'Hilflosenentschädigung', 'src/data/hilflosenentschaedigung.js', ['HE_WERTE_JE_JAHR'],
    async () => ausTabelle((await import('./hilflosenentschaedigung.js')).HE_WERTE_JE_JAHR)),
  D('eo', 'EO / Mutterschaft / Vaterschaft', 'src/data/eoRechner.js', ['EO_QUELLE_JE_JAHR', 'EO_DATA_VERSION'],
    async () => ausTabelle((await import('./eoRechner.js')).EO_QUELLE_JE_JAHR)),
  // Wie ALV_JAHR in alvRechner.js: belegt ist nur das Jahr, für das BEIDE Tabellen Werte haben.
  D('alv', 'Arbeitslosenversicherung (Taggeld)', 'src/data/alvRechner.js', ['ALV_QUELLE_JE_JAHR', 'SATZ80_JE_JAHR', 'ALV_DATA_VERSION'],
    async () => {
      const m = await import('./alvRechner.js');
      const a = ausTabelle(m.ALV_QUELLE_JE_JAHR);
      const b = ausTabelle(m.SATZ80_JE_JAHR);
      return a.abgedecktBis <= b.abgedecktBis ? a : b;
    }),
  D('saeule3a', 'Säule 3a: Höchstabzug', 'src/data/saeule3a.js', ['SAEULE3A_HOECHSTABZUG_JE_STEUERJAHR'],
    async () => ausTabelle((await import('./saeule3a.js')).SAEULE3A_HOECHSTABZUG_JE_STEUERJAHR)),
  D('skos-grundbedarf', 'SKOS-Grundbedarf', 'src/data/skosGrundbedarf.js', ['SKOS_GBL_JE_JAHR'],
    async () => ausTabelle((await import('./skosGrundbedarf.js')).SKOS_GBL_JE_JAHR)),
  D('grundbedarf-kanton', 'Grundbedarf Sozialhilfe je Kanton (ältester Beleg)', 'src/data/grundbedarfKanton.js', ['GBL_KANTON_BELEGT_BIS'],
    async () => ({ abgedecktBis: Math.min(...Object.values((await import('./grundbedarfKanton.js')).GBL_KANTON_BELEGT_BIS).map((d) => Number(d.slice(0, 4)))), quelle: null })),
  D('skos-sozialhilfe', 'Sozialhilfe-Rechner (SKOS-Richtlinien)', 'src/data/sozialhilfeRechner.js', ['SKOS_DATA_VERSION'],
    async () => ausStempel((await import('./sozialhilfeRechner.js')).SKOS_DATA_VERSION)),
  D('armutsgrenze', 'Armutsgrenze', 'src/data/sozialhilfeRechner.js', ['ARMUTSGRENZE_DATA_VERSION'],
    async () => ausStempel((await import('./sozialhilfeRechner.js')).ARMUTSGRENZE_DATA_VERSION)),
  D('steuer-bund', 'Steuerrechner (Bund)', 'src/data/steuerRechner.js', ['STEUER_TARIF_JE_JAHR', 'STEUER_DATA_VERSION'],
    async () => ausTabelle((await import('./steuerRechner.js')).STEUER_TARIF_JE_JAHR)),
  D('kantonssteuer', 'Kantonssteuer-Tabelle (ESTV-Messpunkte)', 'src/data/kantonssteuerTabelle.js', ['KANTONSSTEUER_STEUERJAHR', 'KANTONAL_DATA_VERSION'],
    async () => ausJahren([(await import('./kantonssteuerTabelle.js')).KANTONSSTEUER_STEUERJAHR])),
  D('kapitalbezug', 'Kapitalbezugssteuer (Orientierung)', 'src/data/kapitalbezugSteuer.js', ['KAPITAL_DATA_VERSION'],
    async () => ausStempel((await import('./kapitalbezugSteuer.js')).KAPITAL_DATA_VERSION)),
  D('praemien-regionen', 'KVG-Prämien nach Region', 'src/data/praemienRegionen.js', ['PRAEMIEN_JAHRE', 'NATIONAL_AVG_PREMIUM_JE_JAHR', 'PRAEMIEN_DATA_VERSION'],
    async () => {
      const m = await import('./praemienRegionen.js');
      const a = ausJahren(m.PRAEMIEN_JAHRE);
      const b = ausTabelle(m.NATIONAL_AVG_PREMIUM_JE_JAHR);
      return a.abgedecktBis <= b.abgedecktBis ? { ...a, quelle: b.quelle } : b;
    }),
  D('praemien-detail', 'KVG-Prämien je Versicherer', 'src/data/praemienDetail.js', ['DETAIL_JAHRE', 'DETAIL_DATA_VERSION'],
    async () => ausJahren((await import('./praemienDetail.js')).DETAIL_JAHRE)),
  D('versicherer', 'Liste der Krankenversicherer', 'src/data/versichererListe.js', ['INSURER_DATA_VERSION'],
    async () => ausStempel((await import('./versichererListe.js')).INSURER_DATA_VERSION)),
  D('kvg-leistungen', 'KVG-Leistungen', 'src/data/kvgLeistungen.js', ['KVG_DATA_VERSION'],
    async () => ausStempel((await import('./kvgLeistungen.js')).KVG_DATA_VERSION)),
  D('taxpunktwert', 'Taxpunktwerte', 'src/data/kvgLeistungen.js', ['TAXPUNKTWERT_DATA_VERSION'],
    async () => ausStempel((await import('./kvgLeistungen.js')).TAXPUNKTWERT_DATA_VERSION)),
  D('mammografie', 'Mammografie-Screening nach Kanton', 'src/data/kvgLeistungen.js', ['MAMMO_GEO_STAND'],
    async () => ausStempel((await import('./kvgLeistungen.js')).MAMMO_GEO_STAND)),
  D('mietzins', 'Mietzinsbeiträge', 'src/data/mietzinsbeitraege.js', ['MIETZINS_DATA_VERSION'],
    async () => ausStempel((await import('./mietzinsbeitraege.js')).MIETZINS_DATA_VERSION)),
  D('lohncheck', 'Mindestlöhne', 'src/data/lohnCheck.js', ['LOHNCHECK_DATA_VERSION'],
    async () => ausStempel((await import('./lohnCheck.js')).LOHNCHECK_DATA_VERSION)),
  D('regionale-verguenstigungen', 'Regionale Vergünstigungen', 'src/data/regionaleVerguenstigungen.js', ['REGIO_DATA_VERSION'],
    async () => ausStempel((await import('./regionaleVerguenstigungen.js')).REGIO_DATA_VERSION)),
  D('stipendien', 'Stipendien', 'src/data/stipendienData.js', ['STIPENDIEN_DATA_VERSION'],
    async () => ausStempel((await import('./stipendienData.js')).STIPENDIEN_DATA_VERSION)),
  // Eigener Turnus (Entscheid Stebler Studios 10.12.2026, «Franken mit Wartungsterminen»): die festen Beträge
  // des Stipendien-Konkordats auf /stipendien/, alle 6 Monate ab dem Stand nachsehen, ob die Konferenz der
  // Vereinbarungskantone sie angepasst hat (Art. 15 Abs. 3).
  D('stipendien-konkordat', 'Stipendien-Konkordat: Höchstansätze und Alterslimite (/stipendien/)', 'src/data/stipendienData.js', ['STIPENDIEN_KONKORDAT'],
    async () => {
      const { STIPENDIEN_KONKORDAT } = await import('./stipendienData.js');
      return { stand: STIPENDIEN_KONKORDAT.stand, quelle: STIPENDIEN_KONKORDAT.quelle };
    }, 'monate:6'),
  D('asyl', 'Asyl', 'src/data/asylData.js', ['ASYL_GEPRUEFT_JE_JAHR', 'ASYL_DATA_VERSION'],
    async () => ausTabelle((await import('./asylData.js')).ASYL_GEPRUEFT_JE_JAHR)),
  D('plz', 'Postleitzahlen und Gemeinden', 'src/data/plzGemeinde.js', ['PLZ_DATA_VERSION'],
    async () => ausStempel((await import('./plzGemeinde.js')).PLZ_DATA_VERSION)),
  // Eigener Turnus (siehe Kopf): 4 Monate ab dem Stand der SL-Publikation.
  D('sl-preise', 'Medikamentenpreise (Spezialitätenliste)', 'src/data/medikamentPreise.js', ['SL_STAND'],
    async () => {
      const { SL_STAND } = await import('./medikamentPreise.js');
      return { stand: SL_STAND.datum, quelle: SL_STAND.url };
    }, 'monate:4'),
  // Prämienverbilligung: je Kanton ein Modul (config/cantonalData.js IPV_MODULE). Abgedeckt ist das
  // höchste `jahr` aller exportierten Modelle (z. B. IPV_ZH und IPV_ZH_2027).
  ...Object.entries(IPV_MODULE).map(([kt, m]) => D(
    'ipv-' + kt.toLowerCase(),
    'Prämienverbilligung ' + kt,
    'src/config/' + m.laden.toString().match(/ipv[A-Za-z]+\.js/)[0],
    ['IPV_' + kt + '_JAHRE'],
    async () => {
      const mod = await m.laden();
      const jahre = Object.values(mod)
        .filter((v) => v && typeof v === 'object' && Number.isInteger(v.jahr))
        .map((v) => v.jahr);
      return ausJahren(jahre);
    },
  )),
];

// ── Auswertung ──

const tagIso = (d) => {
  const j = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const t = String(d.getDate()).padStart(2, '0');
  return `${j}-${m}-${t}`;
};

// Bis wann ist ein gelesener Stand zu prüfen? (ISO-Datum, lokal)
export function pruefenBis(gelesen, turnus = 'jahr') {
  if (turnus.startsWith('monate:')) {
    const d = new Date(gelesen.stand + 'T00:00:00');
    d.setMonth(d.getMonth() + Number(turnus.slice(7)));
    return tagIso(d);
  }
  return `${gelesen.abgedecktBis}-12-31`;
}

// 'abgelaufen' (Frist vorbei) · 'bald' (≤ BALD_TAGE) · 'aktuell'
export function status(bis, stichtag = new Date(), baldTage = BALD_TAGE) {
  const heute = new Date(stichtag); heute.setHours(0, 0, 0, 0);
  const frist = new Date(bis + 'T00:00:00');
  const tage = Math.round((frist - heute) / 86400000);
  return { tage, status: tage < 0 ? 'abgelaufen' : tage <= baldTage ? 'bald' : 'aktuell' };
}

// Alle Datensätze lesen und bewerten. Ein Datensatz, der sich nicht lesen lässt, kommt als
// status 'fehler' zurück — nie als 'aktuell'.
export async function datenstandBericht(stichtag = new Date(), datensaetze = DATENSAETZE) {
  const zeilen = [];
  for (const d of datensaetze) {
    try {
      const gelesen = await d.lesen();
      const bis = pruefenBis(gelesen, d.turnus);
      zeilen.push({ id: d.id, name: d.name, datei: d.datei, turnus: d.turnus, ...gelesen, pruefenBis: bis, ...status(bis, stichtag) });
    } catch (e) {
      zeilen.push({ id: d.id, name: d.name, datei: d.datei, turnus: d.turnus, status: 'fehler', fehler: (e && e.message) || String(e) });
    }
  }
  return zeilen;
}
