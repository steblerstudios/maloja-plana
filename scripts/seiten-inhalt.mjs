// ─── Inhalt der öffentlichen Erklärseiten ────────────────────────────────────
//
// Entscheid Stebler Studios, 20.09.2026: öffentliche Erklärseiten VOR dem Gate,
// die App dahinter. Erst dadurch gibt es überhaupt indexierbaren Inhalt —
// solange alles hinter BetaGate liegt, sieht auch Googlebot nur die Code-Wand.
// Befund: docs/audits/seo-audit-2026-09-20.md (Massnahme A + B + E + G).
//
// Daten, nicht HTML: scripts/build-seiten.mjs macht daraus statische Seiten,
// src/__tests__/oeffentlicheSeiten.test.js prüft dieselbe Quelle. Build-Zeit —
// liegt bewusst NICHT unter src/, damit nichts davon ins Bundle rutscht.
//
// ─── WAHRHEITS-DISZIPLIN (CLAUDE.md) ────────────────────────────────────────
// Diese Seiten sind öffentlich und behandeln Schweizer Sozial- und Steuerrecht.
// Darum die harte Regel für alles hier drin:
//
//   KEINE BETRÄGE. KEINE FRISTEN. KEINE EINKOMMENSGRENZEN. KEINE PROZENTSÄTZE.
//
// Nicht aus Vorsicht, sondern weil sie kantonal verschieden sind und jährlich
// ändern — eine Zahl auf einer statischen Seite ist in zwölf Monaten falsch und
// niemand merkt es. Die Zahlen leben in der App, wo sie versioniert, belegt und
// getestet sind. Diese Seiten erklären die STRUKTUR und verweisen für die Zahlen
// an die amtliche Stelle.
//
// Ausnahme, Entscheid Stebler Studios 08.12.2026: feste Brüche aus einem Bundesgesetz dürfen stehen,
// ausgeschrieben («einen Viertel des Altersguthabens», BVG Art. 37 Abs. 2; «ein Fünftel des Tarifs»,
// DBG Art. 38 Abs. 2). Sie ändern nicht jährlich. Beträge und jährlich angepasste Grenzen bleiben verboten.
// Ebenso nennen die Bundesrecht-Seiten (`bundesrecht: true`) Fristen und Altersgrenzen, die das
// Bundesrecht für alle gleich festlegt (Rechtsprüfung 16.11.2026); «KEINE FRISTEN» oben gilt für die übrigen.
//
// Rechtsnormen nur, wo sie sitzen: KVG (ohne Artikel — der Rahmen, nicht die
// Einzelregel), Bundesverfassung Art. 12 (Hilfe in Notlagen), DBG (direkte
// Bundessteuer). Nichts davon geraten.
//
// Alle externen Links am 20.09.2026 mit Gegenprobe geprüft: echter Titel gegen
// «404 / Seite nicht gefunden» bei einem erfundenen Pfad auf demselben Host.
// ch.ch ist bewusst NICHT verlinkt — es rendert clientseitig und liefert auch
// für erfundene Pfade HTTP 200, die Prüfung wäre dort wertlos gewesen.
// ─────────────────────────────────────────────────────────────────────────────

// Die vier übersetzten Fassungen. Diese Datei bleibt das deutsche Original und
// zugleich die Sammelstelle — ein Ort, an dem alle fünf Sprachen zu sehen sind.
// Die Übersetzungen liegen daneben, damit ein Sprach-Durchgang nicht durch
// 1600 Zeilen scrollen muss: scripts/seiten/<sprache>.mjs
import { SEITEN as SEITEN_FR, SONDERSEITEN as SONDERSEITEN_FR } from './seiten/fr.mjs';
import { SEITEN as SEITEN_IT, SONDERSEITEN as SONDERSEITEN_IT } from './seiten/it.mjs';
import { SEITEN as SEITEN_EN, SONDERSEITEN as SONDERSEITEN_EN } from './seiten/en.mjs';
import { SEITEN as SEITEN_RM, SONDERSEITEN as SONDERSEITEN_RM } from './seiten/rm.mjs';
// Die festen Konkordatsbeträge für /stipendien/ (Entscheid 10.12.2026): eine Quelle, in der App wie auf der Seite.
import { STIPENDIEN_KONKORDAT } from '../src/data/stipendienData.js';

// «12'000 Franken» wie auf den übrigen Seiten (Kantonsatlas: 80'000 Fr.).
const franken = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "'")} Franken`;
const datumLang = (iso) => {
  const [j, m, t] = iso.split('-').map(Number);
  const MONAT = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  return `${t}. ${MONAT[m - 1]} ${j}`;
};
const K = STIPENDIEN_KONKORDAT;

export const BASIS = 'https://malojaplana.ch';

// Sichtbares Stand-Datum. <lastmod> in der Sitemap ist für Leser:innen unsichtbar
// und wird beim Deploy ohnehin neu gesetzt — auch wenn inhaltlich nichts geprüft
// wurde. Dieses Datum ändert nur von Hand, wenn jemand den Inhalt wirklich
// gegengelesen hat. Zuletzt: Fachprüfung + Rechtsprüfung am 20.09.2026; Gruppe D am 11.11.2026.
export const GEPRUEFT = 'November 2026';

// Ein Datum je Seite (Entscheid Stebler Studios, 08.12.2026, Protokoll
// docs/entscheide/erklaerseite-vorsorge-2026-12.md): Eine Seite, die später
// oder einzeln geprüft wurde, trägt am Eintrag `geprueft: 'Dezember 2026'`.
// Ohne Eintrag gilt das gemeinsame Datum der Sprache (`sprache.geprueft`,
// für Deutsch = GEPRUEFT).
//
// Zwei Riegel:
// - Ist die Sprache nicht freigegeben (`sprache.geprueft` null), steht gar kein
//   Datum — auch dann nicht, wenn die Seite eines trägt. Sonst behauptete eine
//   ungelesene Übersetzung eine Prüfung.
// - Das Feld gilt nur in der Sprache, in deren Datei es steht. Ein Datum am
//   deutschen Eintrag sagt, wann der deutsche Inhalt geprüft wurde, nicht wann
//   eine Übersetzung gegengelesen wurde. Darum wird es nicht hinübergereicht.
export const pruefdatum = (seite, sprache) =>
  sprache.geprueft ? (seite.geprueft || sprache.geprueft) : null;

// Geprüfte amtliche Quellen. Beim Ergänzen: erst Gegenprobe, dann eintragen.
//
// ─── SPRACHEN DER QUELLEN, gemessen 21.09.2026 ──────────────────────────────
// `url` und `text` sind die deutsche Fassung und zugleich der Rückfall.
// `sprachen` enthält AUSSCHLIESSLICH Adressen, die einzeln mit `curl` geprüft
// wurden — HTTP 200 auf die echte, 404 auf eine erfundene Adresse desselben
// Hosts. Was dort fehlt, fehlt nicht aus Nachlässigkeit: es gibt die Quelle in
// jener Sprache nicht, und die Seite sagt das dann sichtbar an.
//
// 🛑 Geraten wird hier nichts. Beim ersten Versuch hatte ich die Slugs aus dem
// deutschen Pfad abgeleitet (`/fr/primes`, `/fr/steuerrechner-…`): alle 404.
// Das misst die eigene Vermutung, nicht den Bestand. Die Adressen unten
// stammen aus dem Sprachumschalter der Quellseiten selbst.
//
//   priminfo      de ✓ fr ✓ it ✓         — gleicher Slug; `/en/praemien` liefert
//                                          seit spätestens 24.09.2026 die deutsche
//                                          Seite (lang="de", deutscher Titel), genau
//                                          wie das erfundene `/xx/praemien` → en
//                                          entfernt, die Seite sagt «German only».
//   ahvMerkblatt  de ✓ fr ✓ it ✓ en ✓   — Endung .d/.f/.i/.e
//   skosRechner   de ✓ fr ✓             — der Umschalter bietet NUR DE und FR
//   estvRechner   de ✓                  — kein Sprachumschalter auffindbar
//   bwoKantone    de ✓ fr ✓ it ✓         — nachgemessen 05.11.2026, s. Eintrag
//   bsvEL         de ✓                  — dito
//   rm            keine einzige          — der Bund publiziert das nicht auf
//                                          Rumantsch. Tatsache, kein Mangel.
//
// Wer hier eine Sprache ergänzt, prüft sie vorher einzeln mit Gegenprobe.
// `src/__tests__/oeffentlicheSeiten.test.js` prüft die Form, nicht die
// Erreichbarkeit — ein Test, der ins Netz greift, ist kein Test.
export const QUELLEN = {
  // Systematische Sammlung des Bundesrechts (SR). Steht hier, weil das Impressum den Artikel
  // nennt, auf den es sich stützt — und wer einen Artikel nennt, soll ihn
  // belegen können. Dieselbe Adresse verwendet das Studio-Impressum
  // (stebler-studios/website/impressum.html, 22.09.2026), bewusst wörtlich
  // übernommen statt neu gebaut.
  //
  // 🛑 KEIN `rm`-EINTRAG, und das ist gemessen, nicht vergessen. Bundesrecht
  // erscheint durchgehend auf Deutsch, Französisch und Italienisch; auf
  // Rumantsch nur teilweise. Ob das UWG dazugehört, liess sich am 23.09.2026
  // NICHT feststellen: `curl` bekommt von Fedlex für /de, /fr, /it, /rm — und
  // für eine frei erfundene Sprache `xx` — dieselbe 77 151 Byte grosse
  // SPA-Hülle zurück, alle vier md5-identisch. Der Statuscode 200 misst dort
  // das Werkzeug, nicht den Bestand. Was nicht belegbar ist, wird nicht
  // behauptet: die rätoromanische Seite verlinkt die deutsche Fassung, wie es
  // die englische auch tut.
  //
  // Nachtrag 02.11.2026, über die Fedlex-Metadaten gemessen: rm hat für UWG und KVG
  // keine Datei. Englisch gibt es beim UWG (Stand 1.1.2025, ohne Rechtskraft), es
  // ist bewusst nicht verlinkt. Beim KVG gibt es keine englische Datei, /en leitete
  // am 01.11.2026 im Browser auf /de um.
  fedlexUwgArt3: {
    url: 'https://www.fedlex.admin.ch/eli/cc/1988/223_223_223/de#art_3',
    text: 'UWG Art. 3 Abs. 1 Bst. s Ziff. 1 (SR 241, Systematische Sammlung)',
    sprachen: {
      fr: 'https://www.fedlex.admin.ch/eli/cc/1988/223_223_223/fr#art_3',
      it: 'https://www.fedlex.admin.ch/eli/cc/1988/223_223_223/it#art_3',
    },
    texte: {
      fr: 'LCD art. 3 al. 1 let. s ch. 1 (RS 241, recueil systématique)',
      it: 'LCSl art. 3 cpv. 1 lett. s n. 1 (RS 241, raccolta sistematica)',
      en: 'Swiss Unfair Competition Act, Art. 3 para. 1 lit. s no. 1 (SR 241)',
      rm: 'LCSL art. 3 al. 1 lit. s cifra 1 (CS 241)',
    },
  },
  // Art. 65 KVG am 01.11.2026 im Browser gelesen, de/fr/it, Stand 1. Juli 2026
  // (`curl` bekommt von Fedlex nur die SPA-Hülle, s. o.). 🛑 In Abs. 3 decken sich
  // die Fassungen nicht: de «insbesondere auf Antrag», fr «notamment à la demande», it «su
  // richiesta particolare». Die italienische Seite folgt deshalb dem italienischen
  // Wortlaut. Art. 66 steht in der Angabe wegen des Bundesbeitrags.
  fedlexKvgArt65: {
    url: 'https://www.fedlex.admin.ch/eli/cc/1995/1328_1328_1328/de#art_65',
    text: 'KVG Art. 65 und 66 (SR 832.10, Systematische Sammlung)',
    sprachen: {
      fr: 'https://www.fedlex.admin.ch/eli/cc/1995/1328_1328_1328/fr#art_65',
      it: 'https://www.fedlex.admin.ch/eli/cc/1995/1328_1328_1328/it#art_65',
    },
    texte: {
      fr: 'LAMal art. 65 et 66 (RS 832.10, recueil systématique)',
      it: 'LAMal art. 65 e 66 (RS 832.10, raccolta sistematica)',
      en: 'Swiss Health Insurance Act (KVG), Art. 65 and 66 (SR 832.10)',
      rm: 'LAMal art. 65 e 66 (CS 832.10)',
    },
  },
  estvRechner: {
    url: 'https://www.estv.admin.ch/de/steuerrechner-steuern-berechnen',
    text: 'Steuerrechner der Eidgenössischen Steuerverwaltung',
    sprachen: {},
    texte: {
      fr: 'Calculateur d’impôts de l’Administration fédérale des contributions',
      it: 'Calcolatore d’imposta dell’Amministrazione federale delle contribuzioni',
      en: 'Tax calculator of the Federal Tax Administration',
      rm: 'Calculatur da taglia da l’Administraziun federala da taglias',
    },
  },
  priminfo: {
    url: 'https://www.priminfo.admin.ch/de/praemien',
    text: 'Prämienrechner des Bundesamts für Gesundheit (Priminfo)',
    sprachen: {
      fr: 'https://www.priminfo.admin.ch/fr/praemien',
      it: 'https://www.priminfo.admin.ch/it/praemien',
    },
    texte: {
      fr: 'Calculateur de primes de l’Office fédéral de la santé publique (Priminfo)',
      it: 'Calcolatore dei premi dell’Ufficio federale della sanità pubblica (Priminfo)',
      en: 'Premium calculator of the Federal Office of Public Health (Priminfo)',
      rm: 'Calculatur da premis da l’Uffizi federal da sanadad publica (Priminfo)',
    },
  },
  skosRechner: {
    url: 'https://skos.ch/dienstleistungen/hilfsmittel/sozialhilferechner',
    text: 'Sozialhilferechner der SKOS',
    sprachen: {
      fr: 'https://skos.ch/fr/services/outils/calculateur-daide-sociale',
    },
    texte: {
      fr: 'Calculateur d’aide sociale de la CSIAS',
      it: 'Calcolatore di aiuto sociale della COSAS',
      en: 'Social assistance calculator of SKOS',
      rm: 'Calculatur d’agid social da la SKOS',
    },
  },
  bwoKantone: {
    url: 'https://www.bwo.admin.ch/de/kantonale-hilfen',
    text: 'Kantonale Hilfen, Übersicht des Bundesamts für Wohnungswesen',
    // 05.11.2026 per curl gemessen: fr/it 200 mit passendem Titel, Gegenprobe
    // `/fr/xxyyzz-erfunden` 404. Eine en-Adresse ist nicht belegt.
    sprachen: {
      fr: 'https://www.bwo.admin.ch/fr/aides-cantonales',
      it: 'https://www.bwo.admin.ch/it/aiuti-cantonali',
    },
    texte: {
      fr: 'Aides cantonales, aperçu de l’Office fédéral du logement',
      it: 'Aiuti cantonali, panoramica dell’Ufficio federale delle abitazioni',
      en: 'Cantonal assistance, overview of the Federal Housing Office',
      rm: 'Agids chantunals, survista da l’Uffizi federal d’abitaziun',
    },
  },
  bsvEL: {
    url: 'https://www.bsv.admin.ch/de/el', // Gruppe D (11.11.2026): alte Adresse leitete hierher um
    text: 'Ergänzungsleistungen, Bundesamt für Sozialversicherungen',
    sprachen: {},
    texte: {
      fr: 'Prestations complémentaires, Office fédéral des assurances sociales',
      it: 'Prestazioni complementari, Ufficio federale delle assicurazioni sociali',
      en: 'Supplementary benefits, Federal Social Insurance Office',
      rm: 'Prestaziuns cumplementaras, Uffizi federal d’assicuranzas socialas',
    },
  },
  // Merkblatt 5.01, Stand 1. Januar 2025. Am 14.11.2026 per curl gemessen: .d/.f/.i liefern
  // je ein PDF (200, Titel «Ergänzungsleistungen zur AHV und IV» / «Prestations complémentaires
  // à l’AVS et à l’AI» / «Prestazioni complementari all’AVS e all’AI»), .e liefert 404 — eine
  // englische Fassung gibt es nicht. Gegenprobe /p/99.99.d: 404. Die Seite /ergaenzungsleistungen/
  // ist an diesem Merkblatt gegengelesen (Karenzfrist, EU/EFTA, Frist für Krankheitskosten,
  // Meldepflicht, Rückerstattung aus dem Nachlass, Haushaltabgabe).
  ahvMerkblattEL: {
    url: 'https://www.ahv-iv.ch/p/5.01.d',
    text: 'Merkblatt 5.01 «Ergänzungsleistungen zur AHV und IV»',
    sprachen: {
      fr: 'https://www.ahv-iv.ch/p/5.01.f',
      it: 'https://www.ahv-iv.ch/p/5.01.i',
    },
    texte: {
      fr: 'Mémento 5.01 « Prestations complémentaires à l’AVS et à l’AI »',
      it: 'Promemoria 5.01 «Prestazioni complementari all’AVS e all’AI»',
      en: 'Leaflet 5.01 “Supplementary benefits to the AHV and IV”',
      rm: 'Fegl d’infurmaziun 5.01 «Prestaziuns cumplementaras a l’AVS ed a l’AI»',
    },
  },
  // arbeit.swiss, das Portal von Arbeitslosenversicherung und öffentlicher Arbeitsvermittlung (SECO).
  // Am 16.11.2026 per curl gemessen: /de, /fr, /it, /en je 200 mit lang="de|fr|it|en" und passendem
  // Titel («Arbeitslosenversicherung und öffentliche Arbeitsvermittlung in der Schweiz» usw.);
  // Gegenprobe /de/xxyyzz-erfunden 404, /rm 404. Die alten Adressen /secoalv/<sprache>/home.html
  // leiten um oder laufen ins Leere — nicht mehr verwenden.
  // AVIG und AVIV als Fedlex-Quelle der Sätze auf /arbeitslosigkeit/ (Rechtsprüfung 07.12.2026: die Stand-Zeile
  // beruft sich auf Fedlex, also gehört Fedlex in die Quellenliste). ELI-Pfade wie im Filestore, aus dem der
  // Volltext am 06./07.12.2026 gelesen wurde (src/data/alvRechner.js, Kopf).
  fedlexAvig: {
    url: 'https://www.fedlex.admin.ch/eli/cc/1982/2184_2184_2184/de',
    text: 'Arbeitslosenversicherungsgesetz, AVIG (SR 837.0, Systematische Sammlung)',
    sprachen: {
      fr: 'https://www.fedlex.admin.ch/eli/cc/1982/2184_2184_2184/fr',
      it: 'https://www.fedlex.admin.ch/eli/cc/1982/2184_2184_2184/it',
    },
    texte: {
      fr: 'Loi sur l’assurance-chômage, LACI (RS 837.0, recueil systématique)',
      it: 'Legge sull’assicurazione contro la disoccupazione, LADI (RS 837.0, raccolta sistematica)',
      en: 'Swiss Unemployment Insurance Act (AVIG), SR 837.0',
      rm: 'AVIG, Arbeitslosenversicherungsgesetz (CS 837.0)',
    },
  },
  fedlexAviv: {
    url: 'https://www.fedlex.admin.ch/eli/cc/1983/1205_1205_1205/de',
    text: 'Arbeitslosenversicherungsverordnung, AVIV (SR 837.02, Systematische Sammlung)',
    sprachen: {
      fr: 'https://www.fedlex.admin.ch/eli/cc/1983/1205_1205_1205/fr',
      it: 'https://www.fedlex.admin.ch/eli/cc/1983/1205_1205_1205/it',
    },
    texte: {
      fr: 'Ordonnance sur l’assurance-chômage, OACI (RS 837.02, recueil systématique)',
      it: 'Ordinanza sull’assicurazione contro la disoccupazione, OADI (RS 837.02, raccolta sistematica)',
      en: 'Swiss Unemployment Insurance Ordinance (AVIV), SR 837.02',
      rm: 'AVIV, Arbeitslosenversicherungsverordnung (CS 837.02)',
    },
  },
  // Stipendien (10.12.2026). Das Konkordat als amtliches PDF der EDK auf edudoc.ch: de per curl 200 und Text
  // gelesen (06.12.2026), fr und it aus dem Sprachumschalter der EDK-Seite selbst, je per curl 200 mit
  // application/pdf und dem passenden Titel im Text (10.12.2026). en/rm gibt es nicht.
  edkKonkordat: {
    url: 'https://edudoc.ch/record/106358/files/Konkordat_Stip_d.pdf',
    text: 'EDK: Interkantonale Vereinbarung zur Harmonisierung von Ausbildungsbeiträgen (Stipendien-Konkordat)',
    sprachen: {
      fr: 'https://edudoc.ch/record/106357/files/Konkordat_Stip_f.pdf',
      it: 'https://edudoc.ch/record/106359/files/Konkordat_Stip_it.pdf',
    },
    texte: {
      fr: 'CDIP : Accord intercantonal sur l’harmonisation des régimes de bourses d’études (concordat sur les bourses d’études)',
      it: 'CDPE: Accordo intercantonale sull’armonizzazione dei criteri per la concessione dei sussidi all’istruzione (concordato sulle borse di studio)',
      en: 'EDK: Intercantonal Agreement on the Harmonisation of Training Grants (scholarship concordat)',
      rm: 'EDK: Concordat davart ils stipendis',
    },
  },
  // Teil «In der Lehre» auf /stipendien/: FamZG Art. 3 (Stand 1.1.2026) und AHVV Art. 49bis (Stand 1.1.2026) am
  // 10.12.2026 im Browser gelesen. Nur die deutsche Adresse: fr/it nicht einzeln geöffnet, also nicht eingetragen.
  fedlexFamzg: {
    url: 'https://www.fedlex.admin.ch/eli/cc/2008/51/de#art_3',
    text: 'Familienzulagengesetz, FamZG, Art. 3 und 5 (SR 836.2, Systematische Sammlung)',
    texte: {
      fr: 'Loi sur les allocations familiales, LAFam, art. 3 et 5 (RS 836.2)',
      it: 'Legge sugli assegni familiari, LAFam, art. 3 e 5 (RS 836.2)',
      en: 'Swiss Family Allowances Act (FamZG), Art. 3 and 5 (SR 836.2)',
      rm: 'FamZG, Familienzulagengesetz, art. 3 e 5 (CS 836.2)',
    },
  },
  fedlexAhvvArt49bis: {
    url: 'https://www.fedlex.admin.ch/eli/cc/63/1185_1183_1185/de#art_49_bis',
    text: 'AHV-Verordnung, AHVV, Art. 49bis (SR 831.101, Systematische Sammlung)',
    texte: {
      fr: 'Règlement sur l’AVS, RAVS, art. 49bis (RS 831.101)',
      it: 'Ordinanza sull’assicurazione per la vecchiaia e per i superstiti, OAVS, art. 49bis (RS 831.101)',
      en: 'Swiss Old-Age and Survivors’ Insurance Ordinance (AHVV), Art. 49bis (SR 831.101)',
      rm: 'AHVV, art. 49bis (CS 831.101)',
    },
  },
  // Zwei Aussagen stehen nur hier: die übrigen Kantone setzen viele Bestimmungen ebenfalls um, und ein gewisses
  // Einkommen ist ohne Kürzung möglich (Stand 27.10.2022, Wortlaut gelesen 27.12.2026). Nur die deutsche Adresse gelesen.
  edkKurzinfo: {
    url: 'https://edudoc.ch/record/213271/files/kurzinfo_stipendien_d.pdf',
    text: 'EDK: Kurz-Information «Das Stipendienkonkordat der EDK»',
    texte: {
      fr: 'CDIP : brève information sur le concordat sur les bourses d’études',
      it: 'CDPE: informazione breve sul concordato sulle borse di studio',
      en: 'EDK: brief information on the scholarship concordat',
      rm: 'EDK: curta infurmaziun davart il concordat da stipendis',
    },
  },
  // FamZV Art. 1: für die Ausbildungszulage gelten Art. 49bis und 49ter AHVV (gelesen 27.12.2026).
  fedlexFamzv: {
    url: 'https://www.fedlex.admin.ch/eli/cc/2008/52/de#art_1',
    text: 'Familienzulagenverordnung, FamZV, Art. 1 (SR 836.21, Systematische Sammlung)',
    texte: {
      fr: 'Ordonnance sur les allocations familiales, OAFam, art. 1 (RS 836.21)',
      it: 'Ordinanza sugli assegni familiari, OAFami, art. 1 (RS 836.21)',
      en: 'Swiss Family Allowances Ordinance (FamZV), Art. 1 (SR 836.21)',
      rm: 'FamZV, Familienzulagenverordnung, art. 1 (CS 836.21)',
    },
  },
  // EDK-Themenseite: curl bekommt 403 (Bot-Sperre), im Browser am 06. und 10.12.2026 gelesen; fr/it aus ihrem
  // eigenen Sprachumschalter, im Browser geöffnet (Titel «Bourses d’études - EDK», «Borse di studio - EDK»).
  // Darauf stehen die Liste der Beitrittskantone und die Stipendienstellen aller Kantone.
  edkStipendien: {
    url: 'https://www.edk.ch/de/themen/stipendien',
    text: 'EDK: Stipendien, mit Liste der Beitrittskantone und den Stipendienstellen aller Kantone',
    sprachen: {
      fr: 'https://www.edk.ch/fr/themes/bourses',
      it: 'https://www.edk.ch/it/temi/borse-di-studio',
    },
    texte: {
      fr: 'CDIP : Bourses d’études, avec la liste des cantons signataires et les services cantonaux des bourses',
      it: 'CDPE: Borse di studio, con l’elenco dei Cantoni aderenti e gli uffici cantonali delle borse di studio',
      en: 'EDK: Scholarships, with the list of member cantons and every canton’s scholarship office',
      rm: 'EDK: Stipendis, cun la glista dals chantuns participants e dals posts chantunals',
    },
  },
  arbeitSwiss: {
    url: 'https://www.arbeit.swiss/de',
    text: 'arbeit.swiss, Arbeitslosenversicherung und öffentliche Arbeitsvermittlung',
    sprachen: {
      fr: 'https://www.arbeit.swiss/fr',
      it: 'https://www.arbeit.swiss/it',
      en: 'https://www.arbeit.swiss/en',
    },
    texte: {
      fr: 'arbeit.swiss, assurance-chômage et service public de l’emploi',
      it: 'arbeit.swiss, assicurazione contro la disoccupazione e servizio pubblico di collocamento',
      en: 'arbeit.swiss, unemployment insurance and public employment service',
      rm: 'arbeit.swiss, assicuranza cunter la dischoccupaziun e intermediaziun publica da lavur',
    },
  },
  // Gesetzestexte (Rechtsprüfung 07.12.2026: die Seite nennt rund vierzig Artikel). Muster wie fedlexKvgArt65;
  // Fedlex rendert im Browser, darum am Fedlex-Filestore geprüft (SchKG Fassung 1.1.2026, OR 1.10.2026).
  fedlexSchkg: {
    url: 'https://www.fedlex.admin.ch/eli/cc/11/529_488_529/de',
    text: 'Bundesgesetz über Schuldbetreibung und Konkurs, SchKG (SR 281.1, Systematische Sammlung)',
    sprachen: {
      fr: 'https://www.fedlex.admin.ch/eli/cc/11/529_488_529/fr',
      it: 'https://www.fedlex.admin.ch/eli/cc/11/529_488_529/it',
    },
    texte: {
      fr: 'Loi fédérale sur la poursuite pour dettes et la faillite, LP (RS 281.1, recueil systématique)',
      it: 'Legge federale sulla esecuzione e sul fallimento, LEF (RS 281.1, raccolta sistematica)',
      en: 'Debt Enforcement and Bankruptcy Act, SchKG (SR 281.1)',
      rm: 'Lescha federala davart la scussiun e la concurrenza, LP (CS 281.1)',
    },
  },
  fedlexOr: {
    url: 'https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de',
    text: 'Obligationenrecht, OR (SR 220, Systematische Sammlung)',
    sprachen: {
      fr: 'https://www.fedlex.admin.ch/eli/cc/27/317_321_377/fr',
      it: 'https://www.fedlex.admin.ch/eli/cc/27/317_321_377/it',
    },
    texte: {
      fr: 'Code des obligations, CO (RS 220, recueil systématique)',
      it: 'Codice delle obbligazioni, CO (RS 220, raccolta sistematica)',
      en: 'Code of Obligations, OR (SR 220)',
      rm: 'Dretg d’obligaziuns, CO (CS 220)',
    },
  },
  // ─── Quellen der Seite /schulden/ (Konzept docs/entscheide/erklaerseite-schulden-2026-12.md) ───
  // Betreibungsschalter des Bundesamts für Justiz (Kopfzeile «Bundesverwaltung · EJPD · Bundesamt für Justiz»,
  // Rechtsprüfung 07.12.2026), mit «Zuständiges Amt
  // finden». Am 30.11. und 06.12.2026 per curl gemessen: /de/startseite/ 200, /fr/ 200 lang="fr-FR",
  // /it/ 200 lang="it-IT", /en/ 404, Gegenprobe /xxyyzz-erfunden/ 404. Die alte BJ-Seite
  // bj.admin.ch/bj/de/home/wirtschaft/schkg.html liefert 404 — nicht verwenden.
  betreibungsschalter: {
    url: 'https://www.betreibungsschalter.ch/de/startseite/',
    text: 'Betreibungsschalter des Bundesamts für Justiz: zuständiges Betreibungsamt finden',
    sprachen: {
      fr: 'https://www.betreibungsschalter.ch/fr/',
      it: 'https://www.betreibungsschalter.ch/it/',
    },
    texte: {
      fr: 'Guichet des poursuites de l’Office fédéral de la justice : trouver l’office des poursuites compétent',
      it: 'Sportello esecuzioni dell’Ufficio federale di giustizia: trovare l’ufficio d’esecuzione competente',
      en: 'Debt collection desk of the Federal Office of Justice: find the competent debt collection office',
      rm: 'Fanestrigl da scussiun da l’Uffizi federal da giustia: chattar l’uffizi da scussiun cumpetent',
    },
  },
  // Schuldenberatung Schweiz, Dachverband der Fachstellen (kein Amt). /fachstellen/ am 06.12.2026: 200,
  // Titel «Schuldenberatung Schweiz | Hilfe in Ihrer Region». Achtung: falsche Unterseiten leiten still auf
  // die Startseite um, eine Gegenprobe mit 404 gibt es hier nicht. Die französische Schwester dettes.ch ist
  // eine eigene Website; eine passende Unterseite ist nicht gemessen, darum keine Sprachfassung.
  schuldenFachstellen: {
    url: 'https://schulden.ch/fachstellen/',
    text: 'Schuldenberatung Schweiz: Fachstellen in Ihrer Region',
    sprachen: {},
    texte: {
      fr: 'Dettes Conseils Suisse : services spécialisés dans votre région',
      it: 'Consulenza debiti Svizzera: servizi specializzati nella sua regione',
      en: 'Debt Counselling Switzerland: specialist services in your region',
      rm: 'Cussegliaziun da debits Svizra: posts spezialisads en Vossa regiun',
    },
  },
  // Medien, als Beleg für die Gebühren-Frage (wie in der App, mahnung.step3Text). Am 30.11.2026: je 200
  // mit passendem Titel.
  ktippMahngebuehren: {
    url: 'https://www.ktipprechtsschutz.ch/service/ihre-rechte/muss-ich-die-mahngebuehren/',
    text: 'K-Tipp Rechtsschutz: Muss ich die Mahngebühren zahlen? (Medienbeitrag)',
    sprachen: {},
    texte: {
      fr: 'K-Tipp Rechtsschutz : dois-je payer les frais de rappel ? (média)',
      it: 'K-Tipp Rechtsschutz: devo pagare le spese di sollecito? (media)',
      en: 'K-Tipp Rechtsschutz: Do I have to pay reminder fees? (media)',
      rm: 'K-Tipp Rechtsschutz: Stoss jau pajar las taxas da monituri? (medium)',
    },
  },
  srfInkasso: {
    url: 'https://www.srf.ch/sendungen/kassensturz-espresso/rechtsfragen/kaufrecht/inkassogebuehren-keine-rechnung-bekommen-muss-ich-inkassogebuehren-bezahlen',
    text: 'SRF Kassensturz: Muss ich Inkassogebühren bezahlen? (Medienbeitrag)',
    sprachen: {},
    texte: {
      fr: 'SRF Kassensturz : que faire face à une demande d’encaissement (média)',
      it: 'SRF Kassensturz: come comportarsi con le richieste d’incasso (media)',
      en: 'SRF Kassensturz: how to deal with debt collection agency claims (media)',
      rm: 'SRF Kassensturz: co agir tar pretensiuns d’incasso (medium)',
    },
  },
  // Merkblatt 3.04 «Flexibler Rentenbezug», Stand 1. Januar 2026. Am 14.11.2026 per curl gemessen:
  // .d/.f/.i/.e je ein PDF (200) mit dem passenden Titel in der Sprache; Gegenprobe /p/99.99.d 404.
  // Die Seite /ahv-pensionierung/ ist an diesem Merkblatt und an 3.01 (Stand 1.1.2026) gegengelesen.
  ahvMerkblattFlex: {
    url: 'https://www.ahv-iv.ch/p/3.04.d',
    text: 'Merkblatt 3.04 «Flexibler Rentenbezug»',
    sprachen: {
      fr: 'https://www.ahv-iv.ch/p/3.04.f',
      it: 'https://www.ahv-iv.ch/p/3.04.i',
      en: 'https://www.ahv-iv.ch/p/3.04.e',
    },
    texte: {
      fr: 'Mémento 3.04 « Flexibilisation de la retraite »',
      it: 'Promemoria 3.04 «Riscossione flessibile della rendita»',
      en: 'Leaflet 3.04 “Flexible retirement”',
      rm: 'Fegl d’infurmaziun 3.04 «Retratg flexibel da la renta»',
    },
  },
  // Krank oder verunfallt (06.12.2026). Titel und Stand am PDF gelesen (pdftotext); englische
  // Fassungen gibt es von 4.04 und 6.05 nicht (die .e-Adresse liefert eine HTML-Seite statt PDF).
  ahvMerkblattUvg: {
    url: 'https://www.ahv-iv.ch/p/6.05.d',
    text: 'Merkblatt 6.05 «Obligatorische Unfallversicherung UVG»',
    sprachen: {
      fr: 'https://www.ahv-iv.ch/p/6.05.f',
      it: 'https://www.ahv-iv.ch/p/6.05.i',
    },
    texte: {
      fr: 'Mémento 6.05 « Assurance-accidents obligatoire LAA »',
      it: 'Promemoria 6.05 «Assicurazione obbligatoria contro gli infortuni LAINF»',
      en: 'Leaflet 6.05 “Compulsory accident insurance (UVG)”',
      rm: 'Fegl d’infurmaziun 6.05 «Assicuranza obligatorica cunter accidents LAA»',
    },
  },
  ahvMerkblattIvRente: {
    url: 'https://www.ahv-iv.ch/p/4.04.d',
    text: 'Merkblatt 4.04 «Invalidenrenten der IV»',
    sprachen: {
      fr: 'https://www.ahv-iv.ch/p/4.04.f',
      it: 'https://www.ahv-iv.ch/p/4.04.i',
    },
    texte: {
      fr: 'Mémento 4.04 « Rentes d’invalidité de l’AI »',
      it: 'Promemoria 4.04 «Rendite d’invalidità dell’AI»',
      en: 'Leaflet 4.04 “Invalidity pensions of the IV”',
      rm: 'Fegl d’infurmaziun 4.04 «Rentas d’invaliditad da l’AI»',
    },
  },
  bsvIV: {
    url: 'https://www.bsv.admin.ch/de/invalidenversicherung',
    text: 'Bundesamt für Sozialversicherungen: Invalidenversicherung (IV)',
    sprachen: {
      fr: 'https://www.bsv.admin.ch/fr/assurance-invalidite',
      it: 'https://www.bsv.admin.ch/it/assicurazione-invalidita',
      en: 'https://www.bsv.admin.ch/en/invalidity-insurance',
    },
    texte: {
      fr: 'Office fédéral des assurances sociales : assurance-invalidité (AI)',
      it: 'Ufficio federale delle assicurazioni sociali: assicurazione invalidità (AI)',
      en: 'Federal Social Insurance Office: invalidity insurance (IV)',
      rm: 'Uffizi federal per las assicuranzas socialas: assicuranza d’invaliditad (AI)',
    },
  },
  ahvMerkblatt: {
    url: 'https://www.ahv-iv.ch/p/3.01.d',
    text: 'Merkblatt 3.01 «Altersrenten und Hilflosenentschädigungen der AHV»',
    sprachen: {
      fr: 'https://www.ahv-iv.ch/p/3.01.f',
      it: 'https://www.ahv-iv.ch/p/3.01.i',
      en: 'https://www.ahv-iv.ch/p/3.01.e',
    },
    texte: {
      fr: 'Mémento 3.01 « Rentes de vieillesse et allocations pour impotent de l’AVS »',
      it: 'Promemoria 3.01 «Rendite di vecchiaia e assegni per grandi invalidi dell’AVS»',
      en: 'Leaflet 3.01 “Old-age pensions and helplessness allowances of the AHV”',
      rm: 'Fegl d’infurmaziun 3.01 «Rentas da vegliadetgna ed indemnisaziuns d’impotenza da l’AVS»',
    },
  },
  // Vorsorge: die drei Säulen (07.12.2026). Am 30.11.2026 vom link-checker gemessen: je 200 mit dem
  // genannten Titel, Gegenprobe auf demselben Host 404. Andere Sprachen nicht gemessen, darum nur Deutsch
  // (die Seite sagt das sichtbar). Konzept: docs/entscheide/erklaerseite-vorsorge-2026-12.md.
  // 🛑 Die Auffangeinrichtung ist aeis.ch — chaeis.net ist seit spätestens 30.11.2026 eine Casino-Seite.
  bsvBvg: {
    url: 'https://www.bsv.admin.ch/de/bvg-3-saeule',
    text: 'Bundesamt für Sozialversicherungen: Berufliche Vorsorge (BVG) und 3. Säule',
    texte: {
      fr: 'Office fédéral des assurances sociales : prévoyance professionnelle (LPP) et 3e pilier',
      it: 'Ufficio federale delle assicurazioni sociali: previdenza professionale (LPP) e 3° pilastro',
      en: 'Federal Social Insurance Office: occupational pensions (BVG) and pillar 3',
      rm: 'Uffizi federal per las assicuranzas socialas: prevenziun professiunala (LPP) e 3. pitga',
    },
  },
  bsvSaeule3a: {
    url: 'https://www.bsv.admin.ch/de/die-dritte-saeule',
    text: 'Bundesamt für Sozialversicherungen: Die dritte Säule (mit den Höchstbeträgen der Säule 3a)',
    texte: {
      fr: 'Office fédéral des assurances sociales : le troisième pilier (avec les montants maximaux du pilier 3a)',
      it: 'Ufficio federale delle assicurazioni sociali: il terzo pilastro (con gli importi massimi del pilastro 3a)',
      en: 'Federal Social Insurance Office: the third pillar (with the maximum amounts for pillar 3a)',
      rm: 'Uffizi federal per las assicuranzas socialas: la terza pitga (cun ils imports maximals da la pitga 3a)',
    },
  },
  zentralstelle2Saeule: {
    url: 'https://sfbvg.ch/aufgaben/suche-nach-guthaben',
    text: 'Zentralstelle 2. Säule (Sicherheitsfonds BVG): Suche nach vergessenen Guthaben',
    texte: {
      fr: 'Centrale du 2e pilier (Fonds de garantie LPP) : recherche d’avoirs oubliés',
      it: 'Ufficio centrale del 2° pilastro (Fondo di garanzia LPP): ricerca di averi dimenticati',
      en: 'Central Office 2nd Pillar (BVG Guarantee Fund): search for forgotten assets',
      rm: 'Post central 2. pitga (Fond da garanzia LPP): tschertga d’avairs emblidads',
    },
  },
  auffangeinrichtung: {
    url: 'https://aeis.ch/',
    text: 'Stiftung Auffangeinrichtung BVG',
    texte: {
      fr: 'Fondation institution supplétive LPP',
      it: 'Fondazione istituto collettore LPP',
      en: 'Substitute Pension Fund BVG (Stiftung Auffangeinrichtung BVG)',
      rm: 'Fundaziun instituziun da substituziun LPP',
    },
  },
  // Merkblätter 6.02, 6.04, 6.08, 6.11 für /familie/. Am 07.12.2026 per curl gemessen: .d/.f/.i (und .e
  // ausser 6.08: 404) je 200, PDF, erste Zeile passt zum Thema. Stand der deutschen Fassungen:
  // 6.02 1.1.2025, 6.04 1.1.2024, 6.08 1.1.2025, 6.11 1.1.2025.
  merkblattMutterschaft: {
    url: 'https://www.ahv-iv.ch/p/6.02.d',
    text: 'Merkblatt 6.02 «Mutterschaftsentschädigung»',
    sprachen: { fr: 'https://www.ahv-iv.ch/p/6.02.f', it: 'https://www.ahv-iv.ch/p/6.02.i', en: 'https://www.ahv-iv.ch/p/6.02.e' },
    texte: {
      fr: 'Mémento 6.02 « Allocation de maternité »',
      it: 'Promemoria 6.02 «Indennità di maternità»',
      en: 'Leaflet 6.02 “Maternity allowance”',
      rm: 'Fegl d’infurmaziun 6.02 «Indemnisaziun da maternitad»',
    },
  },
  merkblattAndererElternteil: {
    url: 'https://www.ahv-iv.ch/p/6.04.d',
    text: 'Merkblatt 6.04 «Entschädigung des andern Elternteils»',
    sprachen: { fr: 'https://www.ahv-iv.ch/p/6.04.f', it: 'https://www.ahv-iv.ch/p/6.04.i', en: 'https://www.ahv-iv.ch/p/6.04.e' },
    texte: {
      fr: 'Mémento 6.04 « Allocation à l’autre parent »',
      it: 'Promemoria 6.04 «Indennità per l’altro genitore»',
      en: 'Leaflet 6.04 “Allowance for the other parent”',
      rm: 'Fegl d’infurmaziun 6.04 «Indemnisaziun per l’auter genitur»',
    },
  },
  merkblattAdoption: {
    url: 'https://www.ahv-iv.ch/p/6.11.d',
    text: 'Merkblatt 6.11 «Adoptionsentschädigung»',
    sprachen: { fr: 'https://www.ahv-iv.ch/p/6.11.f', it: 'https://www.ahv-iv.ch/p/6.11.i', en: 'https://www.ahv-iv.ch/p/6.11.e' },
    texte: {
      fr: 'Mémento 6.11 « Allocation d’adoption »',
      it: 'Promemoria 6.11 «Indennità di adozione»',
      en: 'Leaflet 6.11 “Adoption allowance”',
      rm: 'Fegl d’infurmaziun 6.11 «Indemnisaziun d’adopziun»',
    },
  },
  merkblattFamilienzulagen: {
    url: 'https://www.ahv-iv.ch/p/6.08.d',
    text: 'Merkblatt 6.08 «Familienzulagen»',
    sprachen: { fr: 'https://www.ahv-iv.ch/p/6.08.f', it: 'https://www.ahv-iv.ch/p/6.08.i' },
    texte: {
      fr: 'Mémento 6.08 « Allocations familiales »',
      it: 'Promemoria 6.08 «Assegni familiari»',
      en: 'Leaflet 6.08 “Family allowances”',
      rm: 'Fegl d’infurmaziun 6.08 «Supplements per famiglias»',
    },
  },
  // ─── Mieten (07.12.2026) ───────────────────────────────────────────────────
  // Fedlex: ELI am 06.12.2026 gegen die Erlasse geprüft (link-checker); die Seite selbst liefert per curl
  // nur die SPA-Hülle (s. o.), Anker und Sprachen sind darum nicht per curl belegt. Wortlaut gelesen aus den
  // amtlichen Fedlex-Dateien: OR Fassung 01.10.2026, VMWG 01.10.2025, ZPO 01.07.2026 (swiss-precision 06.12.2026).
  // fr/it: dasselbe ELI-Muster wie fedlexKvgArt65 und fedlexUwgArt3; en/rm bewusst nicht verlinkt.
  fedlexOrMiete: {
    url: 'https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de#art_253',
    text: 'Obligationenrecht, Achter Titel: Die Miete, Art. 253–273c (SR 220, Systematische Sammlung)',
    sprachen: {
      fr: 'https://www.fedlex.admin.ch/eli/cc/27/317_321_377/fr#art_253',
      it: 'https://www.fedlex.admin.ch/eli/cc/27/317_321_377/it#art_253',
    },
    texte: {
      fr: 'Code des obligations, titre huitième : Du bail à loyer, art. 253–273c (RS 220, recueil systématique)',
      it: 'Codice delle obbligazioni, titolo ottavo: Della locazione, art. 253–273c (RS 220, raccolta sistematica)',
      en: 'Swiss Code of Obligations, Title Eight: Lease, Art. 253–273c (SR 220)',
      rm: 'Dretg d’obligaziuns, titel otg: La locaziun, art. 253–273c (CS 220)',
    },
  },
  fedlexVmwg: {
    url: 'https://www.fedlex.admin.ch/eli/cc/1990/835_835_835/de',
    text: 'Verordnung über die Miete und Pacht von Wohn- und Geschäftsräumen (VMWG, SR 221.213.11)',
    sprachen: {
      fr: 'https://www.fedlex.admin.ch/eli/cc/1990/835_835_835/fr',
      it: 'https://www.fedlex.admin.ch/eli/cc/1990/835_835_835/it',
    },
    texte: {
      fr: 'Ordonnance sur le bail à loyer et le bail à ferme d’habitations et de locaux commerciaux (OBLF, RS 221.213.11)',
      it: 'Ordinanza concernente la locazione e l’affitto di locali d’abitazione o commerciali (OLAL, RS 221.213.11)',
      en: 'Ordinance on the Lease of Residential and Commercial Premises (VMWG, SR 221.213.11)',
      rm: 'Ordinaziun davart la locaziun e la fittanza da localitads d’abitar e da fatschenta (VMWG, CS 221.213.11)',
    },
  },
  fedlexZpo: {
    url: 'https://www.fedlex.admin.ch/eli/cc/2010/262/de#art_197',
    text: 'Zivilprozessordnung, Schlichtungsverfahren und Kosten (ZPO, SR 272)',
    sprachen: {
      fr: 'https://www.fedlex.admin.ch/eli/cc/2010/262/fr#art_197',
      it: 'https://www.fedlex.admin.ch/eli/cc/2010/262/it#art_197',
    },
    texte: {
      fr: 'Code de procédure civile, procédure de conciliation et frais (CPC, RS 272)',
      it: 'Codice di procedura civile, procedura di conciliazione e spese (CPC, RS 272)',
      en: 'Swiss Civil Procedure Code, conciliation procedure and costs (CPC, SR 272)',
      rm: 'Urden da procedura civila, procedura da cunciliaziun e custs (CPC, CS 272)',
    },
  },
  // BWO, am 06.12.2026 per curl gemessen (link-checker): 200 mit passendem Titel, Gegenprobe erfundener Pfad 404.
  // fr/it-Adressen nicht gemessen → nur deutsch, mit sichtbarem Vermerk.
  bwoReferenzzins: {
    url: 'https://www.bwo.admin.ch/de/referenzzinssatz',
    text: 'Hypothekarischer Referenzzinssatz, Bundesamt für Wohnungswesen',
    sprachen: {},
    texte: {
      fr: 'Taux d’intérêt de référence, Office fédéral du logement',
      it: 'Tasso d’interesse di riferimento, Ufficio federale delle abitazioni',
      en: 'Reference interest rate, Federal Housing Office',
      rm: 'Tschains da referenza, Uffizi federal d’abitaziun',
    },
  },
  // Alte Adresse /bwo/de/home/mietrecht/schlichtungsbehoerden.html leitet hierher um. Die Seite verlinkt die
  // Adressliste der Schlichtungsbehörden (PDF, Stand 4.12.2026); auf die Seite verlinkt, weil der PDF-Name das
  // Datum trägt und bei jeder Neuauflage wechselt.
  bwoSchlichtung: {
    url: 'https://www.bwo.admin.ch/de/schlichtungsverfahren',
    text: 'Schlichtungsverfahren Miete und Pacht, mit den Adressen der Schlichtungsbehörden (Bundesamt für Wohnungswesen)',
    sprachen: {},
    texte: {
      fr: 'Procédure de conciliation en matière de bail, avec les adresses des autorités de conciliation (Office fédéral du logement)',
      it: 'Procedura di conciliazione in materia di locazione, con gli indirizzi delle autorità di conciliazione (Ufficio federale delle abitazioni)',
      en: 'Conciliation procedure for leases, with the addresses of the conciliation authorities (Federal Housing Office)',
      rm: 'Procedura da cunciliaziun per locaziuns, cun las adressas da las autoritads da cunciliaziun (Uffizi federal d’abitaziun)',
    },
  },
};

// Eine Quelle in einer Sprache. Gibt es die Adresse dort nicht, kommt die
// deutsche zurück — zusammen mit `nurDeutsch: true`, damit der Generator es
// sichtbar hinschreiben kann statt es zu verschweigen.
export const quelleFuer = (schluessel, sprache = 'de') => {
  const s = QUELLEN[schluessel];
  if (!s) throw new Error(`Unbekannte Quelle: ${schluessel}`);
  if (sprache === 'de') return { url: s.url, text: s.text, nurDeutsch: false };
  const url = (s.sprachen || {})[sprache];
  return {
    url: url || s.url,
    text: (s.texte || {})[sprache] || s.text,
    nurDeutsch: !url,
  };
};

const q = (schluessel) => QUELLEN[schluessel];

export const SEITEN = [
  // ─── Pillar ───────────────────────────────────────────────────────────────
  {
    pfad: 'was-steht-mir-zu',
    titel: 'Was steht mir zu? Überblick für die Schweiz',
    beschreibung:
      'Unterstützung in der Schweiz ist auf Bund, Kantone und Gemeinden verteilt — vieles bleibt ungenutzt, weil man es nicht kennt. Ein Überblick, Thema für Thema.',
    brotkrume: 'Was steht mir zu?',
    vorspann:
      'Es gibt in der Schweiz nicht einen Topf, aus dem Unterstützung kommt, sondern viele kleine — verteilt auf Bund, Kantone und Gemeinden. Wer worauf Anspruch hat, hängt deshalb stark vom Wohnort ab. Wird eine Leistung nicht bezogen, liegt das nicht immer am fehlenden Anspruch — manchmal weiss man schlicht nicht, dass es sie gibt.',
    // Drei Schichten (Brand Book §8, 09.11.2026), vorerst nur Deutsch.
    schichten: true,
    abschnitte: [
      {
        id: 'ebenen',
        bild: `<ol class="zeit kern" role="list" aria-label="Wer was tut">
          <li><span class="jahr">Bund</span><span class="was">setzt bei vielen Leistungen nur den Rahmen</span></li>
          <li><span class="jahr">Kantone</span><span class="was">füllen ihn aus, mit eigenen Grenzen, Formularen und Fristen</span></li>
          <li><span class="jahr">Gemeinden</span><span class="was">führen in mehreren Bereichen aus; in der Sozialhilfe oft die Stelle, mit der man zu tun hat</span></li>
        </ol>`,
        kurzAbsatz: 3,
        wege: ['kantone-im-vergleich', 'politsystem'],
        titel: 'Drei Ebenen, die sich nicht abstimmen',
        absaetze: [
          'Der <strong>Bund</strong> setzt bei vielen Leistungen nur den Rahmen: er schreibt vor, dass es etwas geben muss, und überlässt die Ausgestaltung weitgehend den Kantonen. Das gilt zum Beispiel für die Prämienverbilligung.',
          'Die <strong>Kantone</strong> füllen diesen Rahmen aus — mit eigenen Grenzen, eigenen Formularen, eigenen Fristen. Zwei Haushalte mit identischen Zahlen können in zwei Kantonen unterschiedlich behandelt werden. Der Föderalismus lässt diese Unterschiede bewusst zu.',
          'Die <strong>Gemeinden</strong> führen in mehreren Bereichen aus, was der Kanton beschliesst — in der Sozialhilfe sind sie oft die Stelle, mit der Sie tatsächlich zu tun haben.',
          'Praktisch heisst das: Eine allgemeine Antwort auf «steht mir das zu?» gibt es nicht. Es gibt nur die Antwort für Ihren Wohnort, Ihre Situation und Ihr Jahr.',
        ],
      },
      {
        id: 'themen',
        kurzAbsatz: 0,
        titel: 'Die Themen im Einzelnen',
        absaetze: [
          'Drei Bereiche betreffen die meisten Menschen. Bei allen dreien kann sich der Blick auch dann lohnen, wenn Sie meinen, es treffe Sie nicht:',
        ],
        verweise: ['praemienverbilligung', 'sozialhilfe', 'steuern'],
      },
      {
        id: 'liegen',
        bild: `<div class="kern">
          <p class="unter" id="huerden">Was Menschen von einem Antrag abhalten kann:</p>
          <ul class="chips" role="list" aria-labelledby="huerden">
            <li>nicht wissen, dass es die Leistung gibt</li>
            <li>Formulare in einer fremden Sprache</li>
            <li>Fristen, die nirgends zusammen stehen</li>
            <li>die Sorge, etwas falsch zu machen</li>
            <li>«Unterstützung ist etwas für andere»</li>
          </ul>
        </div>`,
        kurzAbsatz: 1,
        wege: ['praemienverbilligung'],
        titel: 'Warum so vieles liegen bleibt',
        absaetze: [
          'Ein Anspruch, von dem niemand weiss, wird nicht bezogen. Dazu kommen Hürden, die mit dem Anspruch selbst nichts zu tun haben: Formulare in einer Sprache, die man erst lernen muss. Fristen, die nirgends zusammen stehen. Die Sorge, etwas falsch zu machen. Und die verbreitete Annahme, Unterstützung sei etwas für andere.',
          'An den Voraussetzungen einer Leistung ändert nichts davon etwas. Aber jede dieser Hürden kann dazu führen, dass ein Antrag gar nicht erst gestellt wird.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wie finde ich heraus, was mir zustehen könnte?',
        antwort:
          'Der zuverlässigste Weg führt über die Stelle, die tatsächlich entscheidet — also über Ihren Kanton beziehungsweise Ihre Gemeinde. Rechner und Übersichten wie die hier verlinkten geben eine erste Orientierung, ob ein Antrag infrage kommt. Verbindlich ist immer erst die Verfügung der zuständigen Stelle.',
      },
      {
        frage: 'Warum ist es je nach Kanton anders?',
        antwort:
          'Weil der Bund bei vielen Leistungen bewusst nur den Rahmen setzt und die Kantone ihn ausfüllen. Sie legen eigene Einkommensgrenzen, Verfahren und Fristen fest. Ein Umzug über die Kantonsgrenze kann den Anspruch deshalb verändern, auch wenn sich sonst nichts geändert hat.',
      },
      {
        frage: 'Muss ich überall selbst einen Antrag stellen?',
        antwort:
          'Das ist je nach Leistung und Kanton unterschiedlich. Bei manchen Leistungen melden sich die Stellen von sich aus, bei anderen passiert ohne Antrag nichts. Im Zweifel fragen Sie bei der Stelle nach — ein nicht gestellter Antrag wird nie bewilligt. Ohne Schweizer Pass gilt für die Sozialhilfe eine Ausnahme: Der Bezug kann Folgen für die Aufenthaltsbewilligung haben; lassen Sie sich vor dem Antrag beraten (mehr dazu auf der Seite Sozialhilfe).',
      },
      {
        frage: 'Was kostet Maloja Plana?',
        antwort:
          'Nichts. Maloja Plana ist kostenlos und quelloffen. Es gibt kein Konto, keine Werbung und kein Tracking; alle Angaben bleiben auf Ihrem Gerät.',
      },
    ],
    quellen: ['bwoKantone', 'bsvEL', 'ahvMerkblatt'],
    // Hintergrundseiten (scripts/seiten/hintergrund.mjs), nur auf Deutsch verlinkt.
    // Kantonsatlas: Ergänzung B (Wege durch Maloja, 07.11.2026).
    hintergrund: ['krankenkasse', 'kantone-im-vergleich', 'kantonsatlas', 'politsystem'],
  },

  // ─── Prämienverbilligung ──────────────────────────────────────────────────
  {
    pfad: 'praemienverbilligung',
    titel: 'Prämienverbilligung: wer sie bekommen kann',
    beschreibung:
      'Die Prämienverbilligung (IPV) ist ein Beitrag an die Krankenkassenprämie. Der Bund setzt den Rahmen, die Kantone entscheiden — was das für Sie bedeutet.',
    brotkrume: 'Prämienverbilligung',
    vorspann:
      'Die individuelle Prämienverbilligung — meist kurz IPV — ist ein Beitrag der öffentlichen Hand an die Krankenkassenprämie. Sie ist im Krankenversicherungsgesetz (KVG) angelegt, aber der Bund führt sie nicht aus: das tun die Kantone, jeder nach eigenen Regeln, im Rahmen des Bundesrechts.',
    // Drei Schichten (Brand Book §8, 09.11.2026), vorerst nur Deutsch.
    schichten: true,
    abschnitte: [
      {
        id: 'bund-kanton',
        bild: `<ol class="zeit kern" role="list" aria-label="Wer was tut">
          <li><span class="jahr">Bund</span><span class="was">schreibt vor, dass es sie gibt, setzt Mindestvorgaben und zahlt mit</span></li>
          <li><span class="jahr">Kanton</span><span class="was">entscheidet im Rahmen dieser Vorgaben, wer sie bekommt und wie viel, mit Grenzen, Antrag und Fristen</span></li>
          <li><span class="jahr">Krankenkasse</span><span class="was">bekommt den Beitrag direkt vom Kanton, nicht die versicherte Person</span></li>
        </ol>`,
        kurzAbsatz: 3,
        wege: ['kantone-im-vergleich', 'kantonsatlas'],
        titel: 'Was der Bund vorgibt und was der Kanton entscheidet',
        absaetze: [
          'Der Bund schreibt vor, <em>dass</em> es eine Prämienverbilligung geben muss, setzt dafür Mindestvorgaben und beteiligt sich an der Finanzierung. Im Rahmen dieser Vorgaben entscheidet der Kanton, wer sie bekommt und wie viel.',
          'Drei Vorgaben gelten überall. Bei unteren und mittleren Einkommen verbilligen die Kantone die Prämien der Kinder um mindestens 80 Prozent und die der jungen Erwachsenen in Ausbildung um mindestens 50 Prozent (Art. 65 Abs. 1bis KVG). Jeder Kanton legt fest, welchen Anteil die Prämie am verfügbaren Einkommen höchstens ausmachen darf (Art. 65 Abs. 1ter KVG). Und ist der Anspruch festgestellt, muss die Auszahlung so erfolgen, dass Sie die Prämie nicht vorschiessen müssen (Art. 65 Abs. 3 KVG).',
          'Konkret unterscheiden sich von Kanton zu Kanton: die Einkommens- und Vermögensgrenzen, wie das massgebende Einkommen überhaupt berechnet wird, ob Sie einen Antrag stellen müssen oder angeschrieben werden, und die Fristen.',
          'Gleich ist dagegen überall, <strong>wohin das Geld fliesst</strong>: der Kanton zahlt den Beitrag direkt an die Krankenkasse, nicht an die versicherte Person. Das steht im KVG und ist nicht kantonaler Spielraum.',
          'Deshalb führt der Satz «bei uns bekommt man das ab Einkommen X» selten weiter. Er stimmt höchstens für einen Kanton, und dort auch nur für ein Jahr.',
        ],
      },
      {
        id: 'zahlen',
        bild: `<div class="kern">
          <ol class="zeit" role="list" aria-label="Woher die Zahlen kommen">
            <li><span class="jahr">Steuererklärung</span><span class="was">oft nicht die des laufenden Jahres</span></li>
            <li><span class="jahr">Veranlagung</span><span class="was">oft eine frühere, bereits rechtskräftige</span></li>
            <li><span class="jahr">Verbilligung</span><span class="was">stützt sich in der Regel darauf</span></li>
          </ol>
          <p class="unter">Haben sich Einkommen oder Familie seither deutlich verändert, fragen Sie bei der zuständigen Stelle nach (Art. 65 Abs. 3 KVG).</p>
        </div>`,
        kurzAbsatz: 0,
        wege: ['steuern'],
        titel: 'Welche Zahlen zählen',
        absaetze: [
          'Die Kantone stützen sich in der Regel auf die Steuerdaten — und oft nicht auf die des laufenden Jahres, sondern auf eine frühere, bereits rechtskräftige Veranlagung. Das hat eine Folge, die überrascht: Verdienen Sie dieses Jahr deutlich weniger, wird das in vielen Kantonen nicht automatisch berücksichtigt. Andere rechnen es erst mit der späteren definitiven Abrechnung nach.',
          'Das KVG verlangt jedoch, dass die Kantone bei der Überprüfung des Anspruchs die aktuellsten Einkommens- und Familienverhältnisse berücksichtigen, insbesondere auf Antrag (Art. 65 Abs. 3 KVG). Das Nähere, etwa Bedingungen, Nachweise, Fristen und Beginn der Wirkung, regelt Ihr Kanton. Ein Anspruch auf Verbilligung folgt daraus nicht von selbst. Auskunft gibt die zuständige Stelle — meist die kantonale Sozialversicherungsanstalt (SVA) oder die Ausgleichskasse, in einzelnen Kantonen aber die Steuerverwaltung oder die Wohngemeinde.',
        ],
      },
      {
        id: 'irrtum',
        bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Mit einem Erwerbseinkommen bekommt man grundsätzlich nichts.</span><span class="richtig"><span class="sr-only">Richtig: </span>Auch mit Lohn kann ein Anspruch bestehen.</span></li>
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Ein abgelehnter Antrag gilt für immer.</span><span class="richtig"><span class="sr-only">Richtig: </span>Er betrifft in der Regel ein Jahr. Ändert sich Ihre Lage, ist eine neue Anfrage möglich.</span></li>
        </ul>`,
        kurzAbsatz: 0,
        wege: ['was-steht-mir-zu'],
        titel: 'Zwei häufige Irrtümer',
        absaetze: [
          'Viele gehen davon aus, dass es mit einem Erwerbseinkommen grundsätzlich nichts gibt. Das trifft nicht zu: Prämienverbilligung ist keine Leistung nur für Menschen ohne Arbeit. Familien mit Kindern, Personen in Ausbildung und Haushalte mit mittlerem Einkommen fallen in vielen Kantonen darunter.',
          'Der zweite Irrtum ist, dass ein einmal abgelehnter Antrag für immer gilt. Er gilt für sein Jahr. Ändern sich Einkommen, Haushalt oder Wohnkanton, ist es eine neue Frage.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Habe ich Anspruch auf Prämienverbilligung?',
        antwort:
          'Das hängt vom Wohnkanton, vom massgebenden Einkommen und Vermögen und von der Haushaltsgrösse ab — alle drei werden kantonal unterschiedlich gewichtet. Eine allgemein gültige Grenze gibt es nicht. Verbindlich entscheidet die zuständige Stelle: meist die kantonale Sozialversicherungsanstalt oder die Ausgleichskasse, in einzelnen Kantonen die Steuerverwaltung oder die Wohngemeinde. Eine Ausnahme gilt im Asylbereich: Mit Ausweis N oder S ist der Anspruch sistiert, solange ganz oder teilweise Sozialhilfe bezogen wird (AsylG Art. 82a Abs. 7). Mit Ausweis F gilt das ebenso, ausser die Einreise liegt mehr als sieben Jahre zurück (AIG Art. 86 Abs. 2, AsylV 2 Art. 5b). Für vorläufig aufgenommene Flüchtlinge kann anderes gelten; das klärt die kantonale Stelle.',
      },
      {
        frage: 'Muss ich einen Antrag stellen?',
        antwort:
          'In manchen Kantonen werden Berechtigte von sich aus angeschrieben, in anderen muss der Antrag selbst eingereicht werden. Weil das kantonal geregelt ist und sich ändern kann, ist eine Nachfrage bei Ihrer kantonalen Stelle sinnvoll — auch dann, wenn Sie in einem früheren Jahr schon einmal etwas erhalten haben.',
      },
      {
        frage: 'Welches Einkommen wird gerechnet?',
        antwort:
          'In der Regel ein aus der Steuerveranlagung abgeleitetes Einkommen, häufig aus einem früheren Jahr, und oft mit kantonalen Zu- und Abrechnungen. Das Bruttoeinkommen des laufenden Monats ist dafür fast nie die massgebende Zahl.',
      },
      {
        frage: 'Was, wenn mein Einkommen stark gesunken ist?',
        antwort:
          'Dann kann es sich lohnen, nachzufragen. Das KVG verlangt, dass die Kantone bei der Überprüfung des Anspruchs die aktuellsten Einkommens- und Familienverhältnisse berücksichtigen, insbesondere auf Antrag (Art. 65 Abs. 3 KVG). Das Nähere, etwa Bedingungen, Nachweise, Fristen und Beginn der Wirkung, regelt Ihr Kanton. Ein Anspruch auf Verbilligung folgt daraus nicht von selbst. Fragen Sie bei der zuständigen Stelle nach, auch wenn die massgebende Veranlagung noch ein höheres Einkommen ausweist.',
      },
    ],
    quellen: ['priminfo', 'fedlexKvgArt65'],
    hintergrund: ['krankenkasse', 'kantone-im-vergleich', 'kantonsatlas'],
  },

  // ─── Sozialhilfe ──────────────────────────────────────────────────────────
  {
    pfad: 'sozialhilfe',
    titel: 'Sozialhilfe in der Schweiz — eine Orientierung',
    beschreibung:
      'Wer über Sozialhilfe entscheidet, woraus sie sich zusammensetzt und warum die SKOS-Richtlinien nicht automatisch Gesetz sind. Eine Einordnung ohne Zahlen.',
    brotkrume: 'Sozialhilfe',
    vorspann:
      'Sozialhilfe ist die unterste Stufe im schweizerischen Netz — sie greift dort, wo alles andere nicht oder nicht mehr reicht. Zuständig sind nicht der Bund, sondern die Kantone und, in vielen von ihnen, die Gemeinden.',
    // Drei Schichten (Brand Book §8, 09.11.2026), vorerst nur Deutsch.
    schichten: true,
    abschnitte: [
      {
        id: 'subsidiaer',
        bild: `<div class="kern">
          <p class="unter" id="zuerst">Zuerst geprüft:</p>
          <ul class="chips" role="list" aria-labelledby="zuerst">
            <li>Lohn</li><li>Arbeitslosenentschädigung</li><li>Renten</li><li>Ergänzungsleistungen</li>
            <li>Prämienverbilligung</li><li>Unterhaltsbeiträge</li><li>Stipendien</li><li>eigenes Vermögen, mit Freibetrag</li>
          </ul>
          <p class="dann">Reicht das nicht, kommt Sozialhilfe in Frage.</p>
          <p class="unter">Ohne Schweizer Pass: vorher beraten lassen, der Bezug kann Folgen für die Bewilligung haben.</p>
        </div>`,
        kurzAbsatz: 1,
        wege: ['praemienverbilligung', 'was-steht-mir-zu'],
        titel: 'Subsidiär heisst: zuerst alles andere',
        absaetze: [
          'Sozialhilfe ist <strong>subsidiär</strong>. Bevor sie in Frage kommt, werden andere Ansprüche geprüft: Lohn, Arbeitslosenentschädigung, Renten, Ergänzungsleistungen, Prämienverbilligung, Unterhaltsbeiträge, Stipendien. Auch eigenes Vermögen wird berücksichtigt, wobei die Kantone einen Freibetrag kennen, dessen Höhe sich unterscheidet.',
          'Das ist der Grund, warum eine Anmeldung oft mit vielen Fragen zu ganz anderen Leistungen beginnt. Es geht nicht um Misstrauen, sondern um die gesetzliche Reihenfolge.',
          'Ohne Schweizer Pass kann der Bezug von Sozialhilfe Folgen für den Aufenthalt haben. Mit einer Aufenthalts- oder Kurzaufenthaltsbewilligung (B, L) kann er ein Grund sein, die Bewilligung zu widerrufen; mit einer Niederlassungsbewilligung (C), wenn der Bezug dauerhaft und in erheblichem Mass erfolgt (AIG Art. 62 Abs. 1 Bst. e, Art. 63 Abs. 1 Bst. c). Mit Ausweis F kann er ein späteres Gesuch um Familiennachzug oder um eine Aufenthaltsbewilligung erschweren (AIG Art. 85c Abs. 1 Bst. c, Art. 84 Abs. 5). Für Staatsangehörige von EU/EFTA-Staaten gelten zum Teil andere Regeln. Lassen Sie sich vorher bei einer Beratungsstelle oder beim Sozialdienst beraten. Unabhängig vom Aufenthaltsstatus haben Sie in einer Notlage Anspruch auf das Nötigste zum Leben (BV Art. 12, weiter unten).',
        ],
      },
      {
        id: 'skos',
        bild: `<ol class="zeit kern" role="list" aria-label="Was gilt">
          <li><span class="jahr">SKOS-Richtlinien</span><span class="was">Empfehlungen</span></li>
          <li><span class="jahr">Kantonales Recht</span><span class="was">macht sie verbindlich, soweit es sie übernimmt</span></li>
          <li><span class="jahr">Verfügung</span><span class="was">der schriftliche Entscheid: was in Ihrem Fall gilt</span></li>
        </ol>`,
        kurzAbsatz: 1,
        wege: ['kantone-im-vergleich'],
        titel: 'Die SKOS-Richtlinien sind Empfehlungen, nicht Gesetz',
        absaetze: [
          'Dieser Punkt wird oft verwechselt. Die Richtlinien der Schweizerischen Konferenz für Sozialhilfe (SKOS) sind <strong>Empfehlungen</strong>. Verbindlich werden sie erst, soweit ein Kanton sie in sein eigenes Recht übernimmt — und das tun die Kantone in unterschiedlichem Umfang.',
          'Praktisch bedeutet das: Ein SKOS-Rechner gibt eine gute erste Orientierung, aber er ist keine Zusage. Was in Ihrem Fall gilt, steht im kantonalen Sozialhilfegesetz und in der Verfügung der zuständigen Stelle.',
        ],
      },
      {
        id: 'bausteine',
        bild: `<div class="kern">
          <ul class="zeit" role="list" aria-label="Drei Bausteine in den meisten Kantonen">
          <li><span class="jahr">Grundbedarf</span><span class="was">für den Lebensunterhalt</span></li>
          <li><span class="jahr">Wohnkosten</span><span class="was">im ortsüblichen Rahmen</span></li>
          <li><span class="jahr">Medizinische Grundversorgung</span></li>
          </ul>
          <p class="unter">In den meisten Kantonen; dazu können situationsbedingte Leistungen kommen.</p>
        </div>`,
        kurzAbsatz: 1,
        titel: 'Woraus sich die Unterstützung typischerweise zusammensetzt',
        absaetze: [
          'In den meisten Kantonen sind es drei Bausteine: ein <strong>Grundbedarf</strong> für den Lebensunterhalt, die <strong>Wohnkosten</strong> im ortsüblichen Rahmen, und die <strong>medizinische Grundversorgung</strong>. Dazu können situationsbedingte Leistungen kommen.',
          'Die Beträge nennen wir hier bewusst nicht: sie unterscheiden sich je nach Kanton und Haushaltsgrösse und werden regelmässig angepasst. Eine Zahl auf einer Seite wie dieser wäre nach kurzer Zeit falsch.',
        ],
      },
      {
        id: 'notlage',
        bild: `<figure class="kern">
          <p class="zahl">Die Untergrenze</p>
          <p class="unter">Bundesverfassung, Artikel 12: für alle, die in Not geraten und nicht für sich sorgen können.</p>
        </figure>`,
        kurzAbsatz: 0,
        titel: 'Recht auf Hilfe in Notlagen', // Randtitel BV Art. 12 (Fedlex, Fassung 3.3.2024); vorher absolut, vgl. BGE 130 I 71 E. 4.3 und 6
        absaetze: [
          'Unabhängig von allem oben steht in der <strong>Bundesverfassung, Artikel 12</strong>, das Recht auf Hilfe in Notlagen: Wer in Not gerät und nicht in der Lage ist, für sich zu sorgen, hat Anspruch auf Hilfe und Betreuung und auf die Mittel, die für ein menschenwürdiges Dasein unerlässlich sind.',
          'Dieses Recht steht allen Menschen in der Schweiz zu. Es ist nicht dasselbe wie Sozialhilfe und deckt weniger ab — aber es ist die Untergrenze, die nicht unterschritten werden darf.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wie wird Sozialhilfe bemessen?',
        antwort:
          'Das bemisst sich nach Wohnort, Haushaltsgrösse, Einkommen, Vermögen und den tatsächlichen Wohn- und Gesundheitskosten — und es richtet sich nach kantonalem Recht. Eine allgemein gültige Zahl gibt es nicht. Eine provisorische Orientierung geben Sozialhilferechner; verbindlich ist die Verfügung der zuständigen Stelle.',
      },
      {
        frage: 'Sind die SKOS-Richtlinien Gesetz?',
        antwort:
          'Nein. Es sind Empfehlungen der Schweizerischen Konferenz für Sozialhilfe. Verbindlich sind sie nur, soweit ein Kanton sie in sein eigenes Recht übernommen hat. Deshalb kann dieselbe Situation kantonal unterschiedlich beurteilt werden.',
      },
      {
        frage: 'Muss ich zuerst mein Vermögen aufbrauchen?',
        antwort:
          'Vermögen wird angerechnet, aber nicht vollständig: die Kantone kennen einen Freibetrag, der nicht angetastet wird. Wie hoch er ist, unterscheidet sich je nach Kanton und Haushalt. Die zuständige Stelle rechnet das im Einzelfall.',
      },
      {
        frage: 'Was ist der Unterschied zu Ergänzungsleistungen?',
        antwort:
          'Ergänzungsleistungen (EL) gehören zur ersten Säule und kommen in der Regel dann in Frage, wenn eine Leistung der AHV oder IV den Existenzbedarf, also das Nötigste zum Leben, nicht deckt. Sie sind bundesrechtlich geregelt und keine Sozialhilfe. Ein Anspruch auf EL geht der Sozialhilfe vor.',
      },
      {
        frage: 'Hat Sozialhilfe Folgen für meine Aufenthaltsbewilligung?',
        antwort:
          'Ohne Schweizer Pass kann sie welche haben. Mit Ausweis B oder L kann der Bezug ein Grund sein, die Bewilligung zu widerrufen, mit Ausweis C bei dauerhaftem Bezug in erheblichem Mass (AIG Art. 62 Abs. 1 Bst. e, Art. 63 Abs. 1 Bst. c). Mit Ausweis F kann er ein späteres Gesuch um Familiennachzug oder um eine Aufenthaltsbewilligung erschweren (AIG Art. 85c Abs. 1 Bst. c, Art. 84 Abs. 5). Mit Ausweis N oder S und mit Ausweis F in den ersten sieben Jahren nach der Einreise ruht zudem die Prämienverbilligung, solange Sozialhilfe bezogen wird (AsylG Art. 82a Abs. 7, AsylV 2 Art. 5b). Lassen Sie sich vorher bei einer Beratungsstelle oder beim Sozialdienst beraten.',
      },
      {
        frage: 'Muss ich Sozialhilfe zurückzahlen?',
        antwort:
          'Ob und wann, regelt der Kanton — etwa wenn später eine Erbschaft oder ein grösseres Vermögen dazukommt. Ausserdem können Verwandte in gerader Linie, etwa Eltern, Kinder, Grosseltern und Enkel, zur Unterstützung verpflichtet werden, wenn sie in günstigen Verhältnissen leben (ZGB Art. 328 Abs. 1). Was in Ihrem Fall gilt, sagt die zuständige Stelle.',
      },
    ],
    quellen: ['skosRechner', 'bsvEL', 'bwoKantone'],
    // Ergänzung B (07.11.2026): bisher ohne Weg zu den Kantonsseiten, obwohl der Atlas eine Karte Sozialhilfequote hat.
    hintergrund: ['kantone-im-vergleich', 'kantonsatlas'],
  },

  // ─── Steuern ──────────────────────────────────────────────────────────────
  {
    pfad: 'steuern',
    titel: 'Steuern in der Schweiz: Bund, Kanton, Gemeinde',
    beschreibung:
      'Warum dieselbe Lohnsumme je nach Wohnort sehr unterschiedlich besteuert wird — die drei Ebenen, der Steuerfuss und was das praktisch bedeutet.',
    brotkrume: 'Steuern',
    vorspann:
      'Wer in der Schweiz Einkommenssteuer zahlt, zahlt sie in der Regel an drei Stellen gleichzeitig: an den Bund, an den Kanton und an die Gemeinde. Nur die erste ist überall gleich. Die anderen beiden sind der Grund, warum derselbe Lohn an zwei Wohnorten zu spürbar verschiedenen Rechnungen führt.',
    // Drei Schichten (Brand Book §8, 09.11.2026), vorerst nur Deutsch.
    schichten: true,
    abschnitte: [
      {
        id: 'ebenen',
        bild: `<ol class="zeit kern" role="list" aria-label="Drei Stellen, an die Sie Steuern zahlen">
          <li><span class="jahr">Bund</span><span class="was">überall derselbe Tarif</span></li>
          <li><span class="jahr">Kanton</span><span class="was">eigener Tarif, meist mit Steuerfuss</span></li>
          <li><span class="jahr">Gemeinde</span><span class="was">meist eigener Steuerfuss</span></li>
        </ol>`,
        kurzAbsatz: 0,
        titel: 'Die direkte Bundessteuer ist überall dieselbe',
        absaetze: [
          'Die direkte Bundessteuer richtet sich nach dem Bundesgesetz über die direkte Bundessteuer (DBG) und kennt für die ganze Schweiz denselben Tarif. Sie unterscheidet nach Zivilstand und Haushalt, aber nicht nach Wohnort.',
          'Erhoben wird sie trotzdem vom Kanton — die Steuererklärung ist dieselbe.',
          'Anders bei der <strong>Quellensteuer</strong>: Wer ohne Niederlassungsbewilligung in der Schweiz arbeitet, etwa mit Ausweis B, dem zieht der Arbeitgeber die Steuer direkt vom Lohn ab (DBG Art. 83). Liegt der Bruttolohn unter einer gesetzlichen Grenze, gibt es in der Regel keine Steuererklärung. Weitere Abzüge, etwa für die Säule 3a, gibt es dann nur über eine nachträgliche ordentliche Veranlagung; sie muss bis zum 31. März des Folgejahres beantragt werden, beim Wegzug bis zur Abmeldung (DBG Art. 89a Abs. 3). Liegt er darüber, wird von Amtes wegen ordentlich veranlagt (DBG Art. 89, QStV Art. 9).',
        ],
      },
      {
        id: 'steuerfuss',
        bild: `<div class="kern">
          <p class="formel" role="img" aria-label="Der Tarif ergibt die einfache Steuer; mal den Steuerfuss von Kanton und Gemeinde, wo es einen gibt, ergibt das die kantonale und kommunale Steuer. So in den meisten Kantonen; Ausnahmen gibt es.">
            <span class="glied" aria-hidden="true"><strong>Tarif</strong>ergibt die einfache Steuer</span>
            <span class="op" aria-hidden="true">×</span>
            <span class="glied" aria-hidden="true"><strong>Steuerfuss</strong>je für Kanton und Gemeinde, wo es einen gibt</span>
            <span class="op" aria-hidden="true">=</span>
            <span class="glied" aria-hidden="true"><strong>Steuer</strong>von Kanton und Gemeinde</span>
          </p>
          <p class="unter">So in den meisten Kantonen; Ausnahmen gibt es.</p>
        </div>`,
        kurzAbsatz: 2,
        wege: ['kantone-im-vergleich', 'kantonsatlas'],
        titel: 'Kanton und Gemeinde: Tarif mal Steuerfuss',
        absaetze: [
          'Auf kantonaler und kommunaler Ebene kommen zwei Grössen zusammen. Der <strong>Tarif</strong> legt fest, wie viel Steuer ein bestimmtes steuerbares Einkommen auslöst — das ergibt die sogenannte einfache Steuer. Der <strong>Steuerfuss</strong> ist ein Faktor darauf, meist in Prozent angegeben, den Kanton und Gemeinde je für sich festlegen und jährlich anpassen können.',
          'Auf der Rechnung stehen je nach Kanton und Konfession noch weitere Posten, etwa die Kirchensteuer oder eine Personalsteuer. Sie sind meist klein, aber sie erklären, warum die Summe nicht genau dem entspricht, was ein reiner Einkommensrechner ausgibt.',
          'Zwei Gemeinden im selben Kanton haben deshalb denselben Tarif, aber je ihren eigenen Steuerfuss — der sich unterscheiden kann. Zwei Kantone haben beides verschieden. Das ist der eigentliche Hebel hinter den bekannten Kantonsvergleichen. In einzelnen Kantonen gibt es daneben Besonderheiten, etwa Gemeinden ohne eigene Gemeindesteuer.',
        ],
      },
      {
        id: 'abzuege',
        bild: `<div class="kern">
          <p class="unter" id="abzug">Vom Lohn zum steuerbaren Einkommen, je nach Situation abzüglich:</p>
          <ul class="chips" role="list" aria-labelledby="abzug">
            <li>Berufsauslagen</li><li>Beiträge an die Säule 3a</li><li>Krankheitskosten über einer Schwelle</li><li>Kinder- und Betreuungsabzüge</li><li>weitere</li>
          </ul>
        </div>`,
        kurzAbsatz: 1,
        wege: ['kantone-im-vergleich'],
        titel: 'Was vom Einkommen abgezogen wird',
        absaetze: [
          'Besteuert wird nicht der Lohn, sondern das <strong>steuerbare Einkommen</strong> — also das, was nach den zulässigen Abzügen bleibt. Dazu gehören je nach Situation Berufsauslagen, Beiträge an die Säule 3a, Krankheitskosten über einer Schwelle, Kinder- und Betreuungsabzüge und weitere.',
          'Welche Abzüge in welcher Höhe zulässig sind, unterscheidet sich zwischen Bund und Kanton und zwischen den Kantonen. Welche Abzüge möglich sind und welche Belege es braucht, steht in der Wegleitung Ihres Kantons.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Warum zahle ich anders als jemand im Nachbarkanton?',
        antwort:
          'Weil der Kanton den Tarif festlegt und Kanton und Gemeinde je ihren eigenen Steuerfuss beschliessen. Nur die direkte Bundessteuer ist überall gleich. Derselbe Lohn kann dadurch je nach Wohnort zu deutlich verschiedenen Rechnungen führen.',
      },
      {
        frage: 'Was ist der Steuerfuss?',
        antwort:
          'Ein Faktor auf die einfache Steuer, meist in Prozent angegeben, den Kanton und Gemeinde je für sich beschliessen. Der Tarif sagt, wie hoch die einfache Steuer ausfällt; der Steuerfuss sagt, mit welchem Faktor sie erhoben wird. Beide zusammen ergeben die kantonale und kommunale Steuer.',
      },
      {
        frage: 'Welche Abzüge kann ich machen?',
        antwort:
          'Das hängt von der Situation und vom Kanton ab — häufig sind Berufsauslagen, Beiträge an die Säule 3a, Krankheits- und Unfallkosten über einer Schwelle sowie Kinder- und Betreuungsabzüge. Höhe und Voraussetzungen unterscheiden sich zwischen Bund und Kanton; verbindlich ist die Wegleitung des eigenen Kantons.',
      },
      {
        frage: 'Wo rechne ich verbindlich?',
        antwort:
          'Verbindlich ist am Ende die Veranlagung der kantonalen Steuerverwaltung. Für eine belastbare Vorausberechnung stellt die Eidgenössische Steuerverwaltung einen Rechner bereit, der Bund, Kanton und Gemeinde berücksichtigt.',
      },
    ],
    quellen: ['estvRechner'],
    // Ergänzung B (07.11.2026): bisher ohne Weg zu den Kantonsseiten, obwohl der Atlas eine Karte Steuern hat.
    hintergrund: ['kantone-im-vergleich', 'kantonsatlas'],
  },

  // ─── Ergänzungsleistungen ─────────────────────────────────────────────────
  // Seitenlandkarte E3 / Organigramm C1 (06.11.2026): die erste der drei geplanten Seiten, im
  // Kapitel Versicherungen & Vorsorge unter «Zum Verstehen». Gebaut 14.11.2026.
  //
  // Belegt an: Merkblatt 5.01 (Stand 1.1.2025, s. QUELLEN.ahvMerkblattEL) und an den bereits
  // fachgeprüften App-Texten `ergaenzungsleistungen.*` in src/i18n/de.js (ELG Art. 4, 5, 9, 9a, 11a,
  // 12, 14, 16a, 21; ELV Art. 22). Neu gegenüber der App, darum besonders zu prüfen: ELG Art. 10
  // (Mietzins nach Region), Art. 11 (Liegenschaft), Art. 15 (Frist Krankheitskosten), ELV Art. 24
  // (Meldepflicht), AIG Art. 43/44 (Familiennachzug), RTVG Art. 69b (Haushaltabgabe).
  {
    pfad: 'ergaenzungsleistungen',
    bundesrecht: true,
    titel: 'Ergänzungsleistungen zur AHV und IV',
    beschreibung:
      'Wann Ergänzungsleistungen (EL) in Frage kommen, wie sie berechnet werden und warum sie keine Sozialhilfe sind. Eine Einordnung ohne Zahlen.',
    brotkrume: 'Ergänzungsleistungen',
    vorspann:
      'Ergänzungsleistungen, kurz EL, helfen dort, wo eine Rente der AHV oder IV und das übrige Einkommen nicht für das Nötigste zum Leben reichen. Sie sind im Bundesgesetz über Ergänzungsleistungen (ELG) geregelt und ein gesetzlicher Anspruch, kein Entgegenkommen. Ausgerichtet werden sie von den Kantonen.',
    schichten: true,
    abschnitte: [
      {
        id: 'voraussetzungen',
        // Knopf je Teil (06.12.2026, Stebler Studios im Durchgang der Vorschlagsliste): der Weg zur IV.
        app: { ansicht: 'iv', text: 'Krankheit und IV' },
        bild: `<ol class="zeit kern" role="list" aria-label="Was vorausgesetzt ist">
          <li><span class="jahr">AHV oder IV</span><span class="was">eine Rente, eine Hilflosenentschädigung oder ein länger laufendes Taggeld der IV</span></li>
          <li><span class="jahr">Schweiz</span><span class="was">Wohnsitz und gewöhnlicher Aufenthalt hier</span></li>
          <li><span class="jahr">Vermögen</span><span class="was">unter einer gesetzlichen Schwelle</span></li>
        </ol>`,
        kurzAbsatz: 0,
        wege: ['sozialhilfe'],
        titel: 'Ohne Leistung der AHV oder IV gibt es keine EL',
        absaetze: [
          'EL setzen eine Leistung der AHV oder IV voraus: eine Alters- oder Hinterlassenenrente der AHV, auch eine vorbezogene, eine Rente der IV, eine Hilflosenentschädigung der IV oder ein Taggeld der IV, das seit mindestens sechs Monaten ununterbrochen läuft. Dazu kommen Wohnsitz und gewöhnlicher Aufenthalt in der Schweiz (ELG Art. 4).',
          'Für Ausländerinnen und Ausländer gilt zusätzlich eine Mindestaufenthaltsdauer: in der Regel zehn Jahre ununterbrochen in der Schweiz, für Flüchtlinge und Staatenlose fünf Jahre (ELG Art. 5). Für Staatsangehörige eines EU- oder EFTA-Staates gilt sie nicht.',
          'Wer keine Rente hat, nur weil zu wenige Beitragsjahre zusammenkamen, kann unter gewissen Voraussetzungen trotzdem EL erhalten (ELG Art. 4). Wer ganz ohne Leistung der AHV oder IV in Not gerät, wendet sich an die Sozialhilfe der Wohngemeinde.',
        ],
      },
      {
        id: 'berechnung',
        bild: `<div class="kern">
          <p class="formel" role="img" aria-label="Anerkannte Ausgaben minus anrechenbare Einnahmen ergibt die jährliche Ergänzungsleistung, wenn die Ausgaben höher sind.">
            <span class="glied" aria-hidden="true"><strong>Ausgaben</strong>vom Gesetz anerkannt</span>
            <span class="op" aria-hidden="true">−</span>
            <span class="glied" aria-hidden="true"><strong>Einnahmen</strong>soweit anrechenbar</span>
            <span class="op" aria-hidden="true">=</span>
            <span class="glied" aria-hidden="true"><strong>EL</strong>wenn die Ausgaben höher sind</span>
          </p>
          <p class="unter">Die Beträge setzt das Gesetz fest. Ihren Anspruch rechnet die EL-Stelle aus.</p>
        </div>`,
        kurzAbsatz: 0,
        wege: ['kantonsatlas'],
        titel: 'Die Lücke zwischen Ausgaben und Einnahmen',
        absaetze: [
          'Die jährliche EL entspricht dem Betrag, um den die <strong>anerkannten Ausgaben</strong> die <strong>anrechenbaren Einnahmen</strong> übersteigen (ELG Art. 9). Zu den Ausgaben gehören etwa ein Betrag für den allgemeinen Lebensbedarf, die Miete bis zu einer Höchstgrenze und ein Betrag für die Krankenkassenprämie (ELG Art. 10). Zu den Einnahmen gehören Renten, ein Teil des Erwerbseinkommens und ein Teil des Vermögens (ELG Art. 11).',
          'Anspruch hat nur, wessen Vermögen unter einer gesetzlichen Schwelle liegt; eine selbst bewohnte Liegenschaft zählt dabei nicht mit (ELG Art. 9a). Vermögen, auf das jemand ohne Gegenleistung verzichtet hat, etwa durch eine Schenkung, wird mitgezählt (ELG Art. 11a).',
          'Die Beträge für den Lebensbedarf legt der Bund fest, die Höchstgrenzen für die Miete abgestuft nach drei Regionen (ELG Art. 10). Wir nennen sie hier bewusst nicht: Sie werden regelmässig angepasst, und eine Zahl auf einer Seite wie dieser wäre bald falsch. Wer im Heim lebt, wird nach eigenen Regeln berechnet; die Kantone können die anerkannten Heimkosten begrenzen.',
        ],
      },
      {
        id: 'krankheitskosten',
        bild: `<div class="kern">
          <p class="unter" id="kosten">Zusätzlich zur jährlichen EL vergütet, soweit der Kanton es vorsieht:</p>
          <ul class="chips" role="list" aria-labelledby="kosten">
            <li>Zahnarzt</li><li>Hilfe, Pflege und Betreuung zu Hause</li><li>Transport zur Behandlung</li><li>Hilfsmittel</li><li>Franchise und Selbstbehalt</li><li>Diät, wenn sie lebensnotwendig ist</li>
          </ul>
        </div>`,
        kurzAbsatz: 0,
        wege: ['krankenkasse', 'praemienverbilligung'],
        titel: 'Krankheits- und Behinderungskosten kommen dazu',
        absaetze: [
          'Neben der jährlichen EL vergütet der Kanton ausgewiesene Krankheits- und Behinderungskosten, etwa für den Zahnarzt, für Hilfe, Pflege und Betreuung zu Hause, für den Transport zur Behandlung, für Hilfsmittel sowie Franchise und Selbstbehalt der Krankenkasse (ELG Art. 14). Welche Kosten genau und bis zu welchem Betrag, bestimmt der Kanton.',
          'Auch wer wegen etwas zu hoher Einnahmen keine jährliche EL erhält, kann solche Kosten vergütet bekommen, soweit sie den Einnahmenüberschuss übersteigen.',
          'Heben Sie Rechnungen und Belege auf: Vergütet wird nur, was ausgewiesen ist, und nur, wenn Sie es innert einer gesetzlichen Frist nach der Rechnungsstellung geltend machen (ELG Art. 15).',
        ],
      },
      {
        id: 'anmelden',
        bild: `<ol class="zeit kern" role="list" aria-label="Der Weg zur EL">
          <li><span class="jahr">Anmeldung</span><span class="was">bei der Stelle, die Ihr Wohnkanton bestimmt</span></li>
          <li><span class="jahr">Anspruch</span><span class="was">beginnt in der Regel mit dem Monat der Anmeldung</span></li>
          <li><span class="jahr">Verfügung</span><span class="was">der schriftliche Entscheid, mit Berechnung</span></li>
        </ol>`,
        kurzAbsatz: 1,
        wege: ['was-steht-mir-zu'],
        titel: 'Anmelden: beim Wohnkanton, und früh',
        absaetze: [
          'Zuständig ist der Kanton, in dem Sie Wohnsitz haben. Welche Stelle die Anmeldung entgegennimmt, bestimmt er; meist ist es die kantonale Ausgleichskasse oder Sozialversicherungsanstalt, oft über die AHV-Zweigstelle der Wohngemeinde (ELG Art. 21).',
          'Der Anspruch beginnt in der Regel mit dem Monat, in dem die Anmeldung eingereicht wird (ELG Art. 12). Früher beginnen kann er nur in bestimmten Fällen, etwa wenn die Anmeldung innert sechs Monaten nach einer Rentenverfügung oder nach einem Eintritt ins Heim oder Spital erfolgt (ELG Art. 12 Abs. 2, ELV Art. 22). Wer zuwartet, kann darum Monate verlieren.',
          'Sind Sie unsicher, ob sich eine Anmeldung lohnt, fragen Sie bei der EL-Stelle nach. Sie prüft den Anspruch und begründet ihren Entscheid in einer Verfügung.',
        ],
      },
      {
        id: 'keine-sozialhilfe',
        bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>EL sind eine Form von Sozialhilfe.</span><span class="richtig"><span class="sr-only">Richtig: </span>EL sind ein Anspruch nach Bundesrecht und gehen der Sozialhilfe vor.</span></li>
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Wer EL bezieht, muss sie später zurückzahlen.</span><span class="richtig"><span class="sr-only">Richtig: </span>Rechtmässig bezogene EL werden erst aus dem Nachlass zurückerstattet, und nur über einem Freibetrag.</span></li>
        </ul>`,
        kurzAbsatz: 0,
        wege: ['sozialhilfe'],
        titel: 'EL sind keine Sozialhilfe',
        absaetze: [
          'EL werden oft mit Sozialhilfe verwechselt. Sie sind etwas anderes: ein Anspruch nach Bundesrecht, berechnet nach Regeln, die in der ganzen Schweiz gelten. Ein Anspruch auf EL geht der Sozialhilfe vor.',
          'Zu Lebzeiten müssen Sie rechtmässig bezogene EL nicht zurückzahlen. Nach dem Tod werden sie aus dem Nachlass zurückerstattet, aber nur aus dem Teil, der einen gesetzlichen Freibetrag übersteigt, bei Ehepaaren erst aus dem Nachlass der zweitverstorbenen Person (ELG Art. 16a).',
          'Ohne Schweizer Pass und ohne Staatsangehörigkeit eines EU- oder EFTA-Staates wird der Nachzug von Familienangehörigen in der Regel nicht bewilligt, wenn Sie jährliche EL beziehen oder wegen des Nachzugs beziehen würden (AIG Art. 43 Abs. 1 Bst. e, Art. 44 Abs. 1 Bst. e). Lassen Sie sich in diesem Fall vorher beraten.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Habe ich Anspruch auf Ergänzungsleistungen?',
        antwort:
          'Das hängt davon ab, ob Sie eine Leistung der AHV oder IV beziehen, wo Sie wohnen und wie Ihre Einnahmen, Ausgaben und Ihr Vermögen aussehen. Eine allgemein gültige Grenze gibt es nicht, weil die Miete, die Prämie und der Haushalt mitzählen. Eine erste Orientierung gibt der EL-Rechner der AHV/IV; verbindlich ist die Verfügung der EL-Stelle Ihres Kantons.',
      },
      {
        frage: 'Gibt es EL auch vor dem Rentenalter?',
        antwort:
          'Ja. Wer eine Rente der IV, eine Witwen-, Witwer- oder Waisenrente bezieht, kann auch vor dem Rentenalter EL erhalten. Auch wer die AHV-Rente vorbezieht, erfüllt die Voraussetzung einer Rente (ELG Art. 4); die gekürzte Rente zählt dann als Einnahme (ELG Art. 11). Wer ab sechzig von der Arbeitslosenversicherung ausgesteuert wird, kann unter Umständen Überbrückungsleistungen erhalten; auch diese meldet man bei der EL-Stelle an.',
      },
      {
        frage: 'Zählt mein Haus oder meine Wohnung?',
        antwort:
          'Bei der Vermögensschwelle zählt eine selbst bewohnte Liegenschaft nicht mit (ELG Art. 9a). In der Berechnung selbst wird ihr Wert berücksichtigt, aber mit einem Freibetrag (ELG Art. 11). Wie das in Ihrem Fall ausgeht, rechnet die EL-Stelle.',
      },
      {
        frage: 'Was gilt, wenn ich ins Heim muss?',
        antwort:
          'Dann wird die EL nach eigenen Regeln berechnet: Statt Lebensbedarf und Miete zählen die Tagestaxe des Heims, für die der Kanton einen Höchstbetrag festlegen kann, und ein Betrag für persönliche Auslagen, den der Kanton bestimmt (ELG Art. 10 Abs. 2). Melden Sie sich innert sechs Monaten nach dem Eintritt an; dann kann der Anspruch schon ab dem Monat des Eintritts beginnen, wenn die übrigen Voraussetzungen erfüllt sind (ELG Art. 12 Abs. 2).',
      },
      {
        frage: 'Muss ich Änderungen melden?',
        antwort:
          'Ja. Jede Änderung der persönlichen und jede grössere Änderung der wirtschaftlichen Verhältnisse muss der EL-Stelle sofort gemeldet werden, etwa ein Umzug, eine neue Miete, eine Erbschaft oder ein Heimeintritt (ELV Art. 24). Zu Unrecht bezogene Leistungen müssen zurückerstattet werden.',
      },
      {
        frage: 'Was bringt eine EL sonst noch?',
        antwort:
          'Wer jährliche EL zur AHV oder IV bezieht, ist von der Radio- und Fernsehabgabe befreit; die Befreiung beantragt man bei der Erhebungsstelle mit der Bestätigung der EL-Stelle. Der Betrag für die Krankenkassenprämie, der in der Berechnung mitzählt, geht direkt an die Krankenkasse. Fragen Sie im Zweifel bei der EL-Stelle nach.',
      },
    ],
    quellen: ['ahvMerkblattEL', 'bsvEL'],
    hintergrund: ['kantonsatlas', 'kantone-im-vergleich'],
  },

  // ─── Arbeitslosigkeit ─────────────────────────────────────────────────────
  // Seitenlandkarte E3 / Organigramm C1: die zweite der drei geplanten Seiten, im Kapitel Arbeit &
  // Ausbildung (CHAPTER_KEYS 'ausbildung') unter «Zum Verstehen». Gebaut 16.11.2026.
  //
  // Belegt an den fachgeprüften App-Texten `stelleVerloren.*`, `aussteuerung.*` und `alv.*` in
  // src/i18n/de.js (AVIG Art. 9, 10, 13, 14, 17, 22a, 23, 24, 27, 30; AVIV Art. 44, 45; ÜLG Art. 3,
  // 5, 19; UVG Art. 1a, 3; KVG Art. 8, 10; AHVG Art. 10; AVG Art. 26, 27). Neu gegenüber der App,
  // darum besonders zu prüfen: AVIG Art. 8 (Anspruchsvoraussetzungen), Art. 16 (Zumutbarkeit),
  // Art. 18 (Wartetage), Art. 22 (Satz höher mit Kindern, tiefem Lohn, IV-Rente), AVIV Art. 27
  // (kontrollfreie Tage), BVG Art. 2 Abs. 3 (Risikoversicherung Arbeitsloser), DBG Art. 23 Bst. a.
  //
  // Sätze seit 06.12.2026 (Entscheid Stebler Studios 06.12.2026 «Prozente, auch bei Arbeitslosigkeit»,
  // docs/entscheide/arbeitslosigkeit-saetze-2026-12.md, Hergang in erklaerseite-krank-unfall-2026-12.md):
  // feste Sätze und Anzahlen aus dem Gesetz ja, Frankenbeträge nein. Am Fedlex-Volltext gelesen am
  // 06.12.2026, AVIG Fassung 1.1.2026 (eine Fassung 1.1.2027 führt Fedlex nicht), AVIV Fassung 1.8.2026;
  // am 07.12.2026 die AVIV Fassung 1.1.2027 gegengelesen: Art. 6, 6a, 27a, 41b wortgleich (geändert nur Art. 46 Abs. 2):
  //   AVIG Art. 9 Abs. 1     «zweijährige Rahmenfristen»
  //   AVIG Art. 18 Abs. 1    Wartezeit «fünf Tagen»; ohne Kinder unter 25: 10 / 15 / 20 Tage (Grenzen in Franken → nicht genannt)
  //   AVIG Art. 18 Abs. 2    besondere Wartezeit für Befreite, «zusätzlich zur allgemeinen»
  //   AVIV Art. 6 Abs. 1, 2  besondere Wartezeit 120 Tage (Befreiung wegen Ausbildung, AVIG Art. 14 Abs. 1 Bst. a), übrige Befreite 5 Tage
  //   AVIV Art. 6a Abs. 1–3  allgemeine Wartezeit nur einmal je Rahmenfrist; keine bei tiefem Verdienst, mit Kindern auch bei mittlerem
  //   AVIG Art. 22 Abs. 1    «80 Prozent des versicherten Verdienstes» + Zuschlag in der Höhe der Familienzulagen
  //   AVIG Art. 22 Abs. 2    70 Prozent, wenn alle drei: keine Kinder unter 25, volles Taggeld über dem Mindestansatz, keine IV-Rente ab 40 Prozent
  //   AVIG Art. 27 Abs. 2    260 (12 Monate) / 400 (18 Monate) / 520 (22 Monate und ab 55 oder IV-Rente ab 40 Prozent)
  //   AVIG Art. 27 Abs. 3, AVIV Art. 41b  120 zusätzliche Taggelder in den letzten vier Jahren vor dem Referenzalter
  //   AVIG Art. 27 Abs. 4, 5, 5bis  90 für Befreite, 180 nach Wegfall einer IV-Rente; 200 bis 25 ohne Unterhaltspflicht gegenüber Kindern
//   AVIV Art. 6 Abs. 4, 27a  Saison-Wartezeit ein Tag je Kontrollperiode («jeder Kalendermonat»)
// Nachprüfung swiss-precision-pruefer und Rechtsprüfung rechts-pruefer 07.12.2026: keine Blocker; 180 als
// Untergruppe der Befreiten, Bild-Kurzformen, «mindestens 55», Quelle Art. 27 Abs. 2, Vorbehalt «auch Sätze
// ändern», Fedlex als Quelle, AVIV-Fassung 1.1.2027 eingearbeitet.
// Fachprüfung swiss-precision-pruefer 06.12.2026: vier Korrekturen (180 Taggelder, Wartetage im Bild,
// 520-Satz, 120 Taggelder als Anspruch ab Eröffnung der Rahmenfrist) und fünf Verbesserungen eingearbeitet.
  // Nicht genannt (Frankenbeträge): Höchstbetrag des versicherten Verdienstes (UVV Art. 22), Mindestansatz
  // nach AVIG Art. 22 Abs. 2 Bst. b, Einkommensgrenzen der Wartetage. `saetze.pruefenBis`: danach wird
  // src/__tests__/oeffentlicheSeiten.test.js rot, bis jemand die Fassungen auf Fedlex wieder gelesen hat.
  {
    pfad: 'arbeitslosigkeit',
    bundesrecht: true,
    saetze: {
      stand: 'AVIG in der Fassung vom 1. Januar 2026, AVIV in der Fassung vom 1. Januar 2027, am Gesetzestext auf fedlex.admin.ch gelesen am 6. und 7. Dezember 2026',
      pruefenBis: '2027-12-15',
    },
    titel: 'Arbeitslosigkeit: was die Versicherung leistet',
    beschreibung:
      'Wer Anspruch auf Arbeitslosenentschädigung hat, warum die Anmeldung beim RAV früh zählt, welche Sätze das Gesetz nennt und was nach der Aussteuerung kommt.',
    brotkrume: 'Arbeitslosigkeit',
    vorspann:
      'Die Arbeitslosenversicherung (ALV) ist für Angestellte obligatorisch: Wer arbeitet, zahlt mit dem Lohn Beiträge, und wer die Stelle verliert, erhält unter bestimmten Voraussetzungen ein Taggeld, das einen Teil des Lohns ersetzt. Sie ist im Arbeitslosenversicherungsgesetz (AVIG) geregelt und gilt in der ganzen Schweiz gleich. Die Kantone führen die Regionalen Arbeitsvermittlungszentren (RAV).',
    schichten: true,
    abschnitte: [
      {
        id: 'anspruch',
        bild: `<div class="kern">
          <p class="unter" id="voraus">Vorausgesetzt ist unter anderem:</p>
          <ul class="chips" role="list" aria-labelledby="voraus">
            <li>ganz oder teilweise arbeitslos</li><li>Wohnsitz in der Schweiz</li><li>genug Beitragszeit oder davon befreit</li><li>vermittlungsfähig</li><li>die Kontrollvorschriften erfüllt</li>
          </ul>
        </div>`,
        kurzAbsatz: 0,
        wege: ['was-steht-mir-zu'],
        titel: 'Wer Anspruch auf Taggeld hat',
        absaetze: [
          'Anspruch auf Arbeitslosenentschädigung hat unter anderem, wer ganz oder teilweise arbeitslos ist, einen anrechenbaren Arbeitsausfall erleidet, in der Schweiz wohnt, das Referenzalter noch nicht erreicht hat und keine Altersrente der AHV bezieht, genug Beitragszeit hat oder davon befreit ist, vermittlungsfähig ist und die Kontrollvorschriften erfüllt (AVIG Art. 8). Wer die AHV-Rente vorbezieht, verliert darum den Anspruch.',
          'Beitragszeit heisst: In einer bestimmten Zeit vor der Arbeitslosigkeit haben Sie lange genug als Angestellte oder Angestellter gearbeitet und Beiträge bezahlt (AVIG Art. 13). Wer in dieser Zeit wegen Ausbildung, Krankheit, Unfall oder Mutterschaft nicht angestellt war, oder wer nach einer Trennung, einer Scheidung oder dem Tod der Ehepartnerin oder des Ehepartners, auch in eingetragener Partnerschaft, eine Stelle suchen muss, kann von der Beitragszeit befreit sein (AVIG Art. 14).',
          'Selbständigerwerbende sind über ihre selbständige Tätigkeit nicht gegen Arbeitslosigkeit versichert; selbständige Tätigkeit zählt nicht als Beitragszeit. Ohne Schweizer Pass gehört zur Vermittlungsfähigkeit, dass Sie in der Schweiz arbeiten dürfen (AVIG Art. 15). Lassen Sie sich bei Fragen zur Bewilligung beraten.',
        ],
      },
      {
        id: 'anmelden',
        // Knopf je Teil (06.12.2026, Stebler Studios «Ja, die zwei klaren»): der Ablauf «Stelle verloren».
        app: { ansicht: 'stelleverloren', text: 'Stelle verloren: RAV, Versicherungen, Vorsorge' },
        bild: `<ol class="zeit kern" role="list" aria-label="Der Weg zum Taggeld">
          <li><span class="jahr">Kündigung</span><span class="was">schon jetzt Stellen suchen und die Bemühungen festhalten</span></li>
          <li><span class="jahr">Anmeldung</span><span class="was">beim RAV, spätestens am ersten Tag, für den Sie Taggeld wollen</span></li>
          <li><span class="jahr">Taggeld</span><span class="was">ab der Anmeldung, nicht rückwirkend, meist nach 0 bis 20 Wartetagen, länger ohne Beitragszeit nach einer Ausbildung</span></li>
        </ol>`,
        kurzAbsatz: 0,
        titel: 'Beim RAV anmelden, und zwar früh',
        absaetze: [
          'Taggeld gibt es frühestens ab dem Tag der Anmeldung, nicht rückwirkend. Melden Sie sich darum spätestens am ersten Tag, für den Sie Taggeld beanspruchen, beim zuständigen Regionalen Arbeitsvermittlungszentrum (RAV) an, online über arbeit.swiss oder persönlich (AVIG Art. 10, 17).',
          'Schon während der Kündigungsfrist müssen Sie sich um eine neue Stelle bemühen und die Bemühungen festhalten. Fehlen sie oder reichen sie nicht, gibt es Einstelltage, also Tage ohne Taggeld (AVIG Art. 17, 30).',
          'Nach der Anmeldung beginnt das Taggeld in der Regel erst nach einer Wartezeit von 5 Tagen, an denen Sie arbeitslos gemeldet sind und die Voraussetzungen erfüllen. Wer gegenüber keinem Kind unter 25 Jahren unterhaltspflichtig ist, wartet bei einem höheren versicherten Verdienst länger: 10, 15 oder 20 Tage (AVIG Art. 18 Abs. 1). Bei einem tiefen versicherten Verdienst entfällt diese allgemeine Wartezeit, mit Unterhaltspflicht gegenüber Kindern unter 25 Jahren auch bei einem mittleren (AVIV Art. 6a Abs. 2, 3). Sie fällt in der Rahmenfrist nur einmal an (AVIV Art. 6a Abs. 1). Wer von der Beitragszeit befreit ist, hat vor dem ersten Taggeld zusätzlich eine besondere Wartezeit: 120 Tage, wenn die Befreiung auch auf einer Ausbildung beruht, sonst 5 Tage (AVIG Art. 18 Abs. 2, AVIV Art. 6 Abs. 1, 2). Nach Saisonarbeit und in Berufen mit häufig befristeten Stellen kann ein Wartetag je Kontrollperiode, also je Kalendermonat, dazukommen (AVIV Art. 6 Abs. 4, Art. 27a).',
        ],
      },
      {
        id: 'taggeld',
        bild: `<ol class="zeit kern" role="list" aria-label="Wovon das Taggeld abhängt">
          <li><span class="jahr">Versicherter Verdienst</span><span class="was">der bisherige Lohn, bis zu einer Höchstgrenze</span></li>
          <li><span class="jahr">Taggeldsatz</span><span class="was">80 Prozent davon; 70 Prozent ohne Unterhaltspflicht für Kinder unter 25, ohne tiefen Verdienst und ohne IV-Rente ab 40 Prozent</span></li>
          <li><span class="jahr">Höchstzahl</span><span class="was">in der Regel 200 bis 520 Taggelder, je nach Beitragszeit und Alter</span></li>
        </ol>`,
        kurzAbsatz: 0,
        wege: ['steuern', 'kantonsatlas'],
        titel: 'Das Taggeld ersetzt einen Teil des Lohns',
        absaetze: [
          'Das Taggeld richtet sich nach dem <strong>versicherten Verdienst</strong>, also dem bisherigen Lohn bis zu einer gesetzlichen Höchstgrenze (AVIG Art. 23). Ein volles Taggeld beträgt <strong>80 Prozent</strong> davon. Nur <strong>70 Prozent</strong> erhalten Sie, wenn alle drei Bedingungen zusammen erfüllt sind: Sie sind gegenüber keinem Kind unter 25 Jahren unterhaltspflichtig, Ihr volles Taggeld liegt über einem gesetzlichen Mindestbetrag (Sie hatten also keinen tiefen versicherten Verdienst), und Sie beziehen keine Rente der IV ab einem Invaliditätsgrad von 40 Prozent. Wer im Arbeitsverhältnis Familienzulagen bekäme, erhält dazu einen Zuschlag in gleicher Höhe, ausser die Zulagen werden weiter ausbezahlt oder eine erwerbstätige Person hat für dasselbe Kind Anspruch darauf (AVIG Art. 22).',
          'Wie viele Taggelder es höchstens gibt, hängt von der Beitragszeit und vom Alter ab; sie werden innerhalb einer Rahmenfrist von in der Regel zwei Jahren ausgerichtet (AVIG Art. 9). Mit 12 Monaten Beitragszeit sind es höchstens 260 Taggelder, mit 18 Monaten höchstens 400. Höchstens 520 sind es mit mindestens 22 Monaten Beitragszeit, wenn Sie zudem mindestens 55 Jahre alt sind oder eine Rente der IV ab einem Invaliditätsgrad von 40 Prozent beziehen (AVIG Art. 27 Abs. 2). Unter 25 Jahren ohne Unterhaltspflicht gegenüber Kindern sind es höchstens 200 (AVIG Art. 27 Abs. 5bis). Wer von der Beitragszeit befreit ist, erhält höchstens 90; beruht die Befreiung darauf, dass eine IV-Rente weggefallen ist, höchstens 180 (AVIG Art. 27 Abs. 4, 5). Wird Ihre Rahmenfrist in den letzten vier Jahren vor dem Referenzalter der AHV eröffnet und haben Sie die Beitragszeit erfüllt, haben Sie nach der Verordnung Anspruch auf 120 zusätzliche Taggelder; die Rahmenfrist verlängert sich dann bis Ende des Monats vor Beginn der AHV-Rente (AVIG Art. 27 Abs. 3, AVIV Art. 41b). Wie viele es in Ihrem Fall sind, rechnet Ihre Arbeitslosenkasse verbindlich aus.',
          'Vom Taggeld werden wie vom Lohn Beiträge abgezogen, etwa für die AHV (AVIG Art. 22a). Es ist Ersatzeinkommen und wird wie Lohn versteuert (DBG Art. 23 Bst. a).',
        ],
      },
      {
        id: 'zumutbar',
        bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Wer eine schlechter bezahlte Arbeit annimmt, verliert das Taggeld.</span><span class="richtig"><span class="sr-only">Richtig: </span>Ein Zwischenverdienst wird teilweise ausgeglichen; zusammen bleibt meist mehr.</span></li>
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Man muss jede Stelle annehmen.</span><span class="richtig"><span class="sr-only">Richtig: </span>Annehmen muss man zumutbare Arbeit; was unzumutbar ist, sagt das Gesetz.</span></li>
        </ul>`,
        kurzAbsatz: 0,
        titel: 'Zwischenverdienst und zumutbare Arbeit',
        absaetze: [
          'Verdienen Sie während der Arbeitslosigkeit etwas, gilt das als Zwischenverdienst. Liegt er unter Ihrem versicherten Verdienst, gleicht die Arbeitslosenkasse einen Teil der Differenz aus; zusammen erhalten Sie so meist mehr als das Taggeld allein. Als Lohn zählt dabei mindestens, was für diese Arbeit am Ort üblich ist (AVIG Art. 24).',
          'Grundsätzlich müssen Sie jede zumutbare Arbeit annehmen. Unzumutbar ist eine Stelle etwa, wenn sie nicht den orts- und berufsüblichen Bedingungen entspricht, Ihrem Alter, Ihren persönlichen Verhältnissen oder Ihrer Gesundheit nicht angemessen ist oder einen sehr langen Arbeitsweg verlangt (AVIG Art. 16).',
          'Wer eine zumutbare Stelle ablehnt oder die eigene Stelle ohne zwingenden Grund selbst kündigt, wird eingestellt: Je nach Verschulden gibt es eine Zeit lang kein Taggeld (AVIG Art. 30). Lassen Sie sich vor einer eigenen Kündigung beraten.',
        ],
      },
      {
        id: 'aussteuerung',
        bild: `<ol class="zeit kern" role="list" aria-label="Wenn die Taggelder aufgebraucht sind">
          <li><span class="jahr">Aussteuerung</span><span class="was">keine Taggelder mehr; die Arbeitsvermittlung bleibt offen</span></li>
          <li><span class="jahr">Danach</span><span class="was">Sozialhilfe und Prämienverbilligung können in Frage kommen</span></li>
          <li><span class="jahr">Ab sechzig</span><span class="was">Überbrückungsleistungen, wenn die Voraussetzungen erfüllt sind</span></li>
        </ol>`,
        kurzAbsatz: 0,
        wege: ['sozialhilfe', 'praemienverbilligung', 'ergaenzungsleistungen'],
        titel: 'Wenn die Taggelder aufgebraucht sind',
        absaetze: [
          'Ausgesteuert ist, wer alle Taggelder bezogen hat oder wessen Rahmenfrist abgelaufen ist, ohne dass eine neue eröffnet werden kann. Die öffentliche Arbeitsvermittlung steht weiter offen und ist unentgeltlich (AVG Art. 26, 27). Wer wieder genug Beitragszeit sammelt, kann einen neuen Anspruch erwerben (AVIG Art. 9, 13).',
          'Danach können Sozialhilfe und Prämienverbilligung in Frage kommen. Wer ab sechzig ausgesteuert wird, kann unter weiteren Voraussetzungen Überbrückungsleistungen erhalten; angemeldet werden sie bei der EL-Stelle des Wohnkantons (ÜLG Art. 3, 5, 19).',
          'Mit dem letzten Taggeld endet nach einer kurzen Nachdeckung auch die Unfallversicherung über die Arbeitslosenversicherung. Melden Sie der Krankenkasse rechtzeitig, dass sie Unfälle wieder decken muss; sie zahlt dann wie bei Krankheit, mit Franchise und Selbstbehalt (UVG Art. 3 Abs. 2, KVG Art. 8, 10). Klären Sie bei der AHV-Ausgleichskasse, ob Sie als Nichterwerbstätige Beiträge zahlen müssen, damit keine Beitragslücke entsteht (AHVG Art. 10).',
        ],
      },
    ],
    faq: [
      {
        frage: 'Bekomme ich Taggeld, wenn ich selbst gekündigt habe?',
        antwort:
          'Ja, aber meist erst nach einer Einstellung: Wer ohne Zusicherung einer neuen Stelle selbst kündigt, erhält eine Zeit lang kein Taggeld. Das gilt in der Regel als schweres Verschulden, die schwerste Stufe mit 31 bis 60 Einstelltagen. Ausgenommen ist, wem das Bleiben an der Stelle nicht zuzumuten war (AVIG Art. 30, AVIV Art. 44, 45). Lassen Sie sich vorher beraten.',
      },
      {
        frage: 'Kann ich mich schon vor dem Ende der Stelle anmelden?',
        antwort:
          'Ja, und das ist sinnvoll. Spätestens müssen Sie sich am ersten Tag anmelden, für den Sie Taggeld beanspruchen (AVIG Art. 17). Arbeitsbemühungen werden schon für die Zeit der Kündigungsfrist verlangt.',
      },
      {
        frage: 'Bin ich während der Arbeitslosigkeit gegen Unfall versichert?',
        antwort:
          'Ja, solange Sie Taggeld beziehen, sind Sie über die Arbeitslosenversicherung gegen Unfall versichert (UVG Art. 1a). Danach endet diese Deckung nach einer kurzen Nachdeckung. Melden Sie der Krankenkasse, dass sie Unfälle wieder decken muss; sie zahlt dann wie bei Krankheit, mit Franchise und Selbstbehalt.',
      },
      {
        frage: 'Was geschieht mit meiner Pensionskasse?',
        antwort:
          'Beim Austritt müssen Sie der Pensionskasse mitteilen, auf welches Freizügigkeitskonto das Guthaben gehen soll, bis Sie eine neue Stelle haben (FZG Art. 4). Während Sie Taggeld beziehen, sind Sie in der Regel für die Risiken Tod und Invalidität weiter beruflich versichert (BVG Art. 2 Abs. 3); fürs Alter sparen Sie in dieser Zeit in der Regel nicht. Wer nach dem achtundfünfzigsten Geburtstag die Stelle verliert, kann unter Umständen in der bisherigen Pensionskasse bleiben (BVG Art. 47a).',
      },
      {
        frage: 'Darf ich während der Arbeitslosigkeit in die Ferien?',
        antwort:
          'Ja, in beschränktem Umfang: Sie haben Anspruch auf kontrollfreie Tage, die Sie vorher beim RAV melden müssen (AVIV Art. 27). Wie viele Ihnen zustehen, sagt Ihr RAV.',
      },
    ],
    quellen: ['arbeitSwiss', 'fedlexAvig', 'fedlexAviv'],
    hintergrund: ['kantonsatlas', 'kantone-im-vergleich'],
  },

  // ─── Stipendien ───────────────────────────────────────────────────────────
  // Kandidat 9 aus «Wo etwas fehlt» (docs/entscheide/app-ueberblick-2026-11.md), Konzept und Entscheide in
  // docs/entscheide/erklaerseite-stipendien-2026-12.md. Kapitel Ausbildung & Arbeit. Gebaut 10.12.2026 auf das
  // «bauen» von Stebler Studios.
  //
  // KEIN Bundesrecht: Stipendien sind kantonal. Was hier für mehrere Kantone gilt, steht im Stipendien-Konkordat
  // der EDK vom 18.6.2009 (Text gelesen im amtlichen PDF, edudoc.ch/record/106358), dem 22 Kantone beigetreten
  // sind (EDK-Liste Stand 2.9.2021; EDK-Seite am 10.12.2026: weiter 22). Nicht beigetreten: AI, NW, SO, SZ.
  // Darum sagt der Vorspann einmal, dass die Regeln nur für die Konkordatskantone gelten (Fachprüfung 06.12.2026:
  // zwingend), und die FAQ nennen es dort, wo es zählt.
  //
  // Belege je Aussage: Konkordat Art. 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19; Lesart Art. 11 und
  // 18 nach EDK-Kurzinfo 27.10.2022. Teil Lehre: FamZG Art. 3 Abs. 1 Bst. b und Abs. 2 (Fedlex, Stand 1.1.2026),
  // AHVV Art. 49bis Abs. 3 (Stand 1.1.2026), KVG Art. 65 Abs. 1bis (Stand 1.7.2026), alle am 10.12.2026 im
  // Browser gelesen.
  //
  // 🟡 AUSNAHME VON «KEINE BETRÄGE» (Entscheid Stebler Studios 07.12. und 10.12.2026, «Zahlen und Franken, aber
  // mit Wartungsterminen»): genau drei Frankenbeträge aus Art. 15 Abs. 1 und 2, die seit 2009 unverändert gelten,
  // als «tiefster erlaubter Höchstbetrag» beschriftet. Sie kommen aus STIPENDIEN_KONKORDAT
  // (src/data/stipendienData.js); `zahlen.erlaubt` sind die einzigen Franken, die der Wächter auf dieser Seite
  // durchlässt, und `zahlen.pruefenBis` ist der Wartungstermin (Register: src/data/datenstand.js). Andere
  // Beträge (Ausbildungszulage, Durchschnitte) stehen bewusst nicht hier, sondern auf dem Kantonsatlas.
  {
    pfad: 'stipendien',
    // Das Werkzeug rechnet keinen Betrag, es prüft zwei Mindestkriterien (Rechtsprüfung 27.12.2026).
    karteTitel: 'In der App prüfen Sie mit zwei Fragen, ob sich ein Gesuch lohnen kann.',
    titel: 'Stipendien: Geld für die Ausbildung',
    beschreibung:
      'Wer ein Stipendium bekommen kann, welcher Kanton zuständig ist und was Stipendium und Darlehen unterscheidet. Mit den Mindestregeln der Kantone.',
    brotkrume: 'Stipendien',
    vorspann:
      'Reicht das Geld der Familie für eine Ausbildung nicht, helfen die Kantone: mit <strong>Stipendien</strong>, die man nicht zurückzahlt, und mit <strong>Darlehen</strong>, die man zurückzahlt. Jeder Kanton hat sein eigenes Gesetz. 22 Kantone haben sich in einem Konkordat auf Mindestregeln geeinigt; <strong>Appenzell Innerrhoden, Nidwalden, Solothurn und Schwyz</strong> sind nicht dabei. Die Regeln hier gelten für die Konkordatskantone; die übrigen setzen laut EDK viele davon ebenfalls um.',
    schichten: true,
    zahlen: {
      stand: `Stipendien-Konkordat der EDK, gelesen am ${datumLang(K.stand)}; nächste Prüfung bis ${datumLang(K.pruefenBis)}`,
      pruefenBis: K.pruefenBis,
      erlaubt: [franken(K.hoechstansatzSekII), franken(K.hoechstansatzTertiaer), franken(K.zuschlagProKind)],
    },
    abschnitte: [
      {
        id: 'wer',
        bild: `<div class="kern">
          <p class="unter" id="stip-wer">Ein Gesuch stellen können:</p>
          <ul class="chips" role="list" aria-labelledby="stip-wer">
            <li>Schweizer Pass</li><li>Ausweis C</li><li>Ausweis B und seit fünf Jahren aufenthaltsberechtigt</li><li>anerkannte Flüchtlinge und Staatenlose</li><li>EU und EFTA, unter Bedingungen</li>
          </ul>
        </div>`,
        kurzAbsatz: 0,
        wege: ['was-steht-mir-zu'],
        titel: 'Wer ein Stipendium bekommen kann',
        absaetze: [
          'Stipendien gibt es, wenn das Geld der Person in Ausbildung, ihrer Eltern und anderer, die von Gesetzes wegen zahlen müssen, nicht reicht (Konkordat Art. 3). Ein Gesuch stellen können Schweizerinnen und Schweizer mit Wohnsitz in der Schweiz, Ausländerinnen und Ausländer mit Niederlassungsbewilligung (C), anerkannte Flüchtlinge und Staatenlose mit Wohnsitz in der Schweiz sowie Bürgerinnen und Bürger der EU und der EFTA, soweit sie nach den Abkommen mit EU und EFTA gleichgestellt sind. Schweizerinnen und Schweizer, deren Eltern im Ausland leben, können für eine Ausbildung in der Schweiz unter Bedingungen ebenfalls ein Gesuch stellen. Mit Aufenthaltsbewilligung (B) können Sie erst ein Gesuch stellen, wenn Sie seit fünf Jahren in der Schweiz aufenthaltsberechtigt sind (Konkordat Art. 5 Abs. 1).',
          'Wer nur für die Ausbildung in die Schweiz gekommen ist, erhält kein kantonales Stipendium (Konkordat Art. 5 Abs. 2).',
        ],
      },
      {
        id: 'kanton',
        bild: `<ol class="zeit kern" role="list" aria-label="Welcher Kanton zuständig ist">
          <li><span class="jahr">In der Regel</span><span class="was">der Kanton, in dem die Eltern wohnen, nicht der Studienort</span></li>
          <li><span class="jahr">Eigener Erwerb</span><span class="was">nach einer ersten Ausbildung zwei Jahre im Kanton gewohnt und vom eigenen Lohn gelebt: dieser Kanton</span></li>
          <li><span class="jahr">Eltern im Ausland</span><span class="was">für Schweizerinnen und Schweizer der Heimatkanton</span></li>
        </ol>`,
        kurzAbsatz: 0,
        titel: 'Welcher Kanton zuständig ist',
        absaetze: [
          'Das Gesuch geht an den Kanton des <strong>stipendienrechtlichen Wohnsitzes</strong> (Konkordat Art. 5 Abs. 3). Das ist in der Regel der Kanton, in dem die Eltern wohnen, nicht der Kanton, in dem Sie studieren (Konkordat Art. 6 Abs. 1 Bst. a).',
          'Haben Sie nach einer ersten Ausbildung, die zu einem Beruf befähigt, mindestens zwei Jahre in einem Kanton gewohnt und von Ihrer eigenen Arbeit gelebt, ist dieser Kanton zuständig (Konkordat Art. 6 Abs. 1 Bst. d). Vier Jahre, in denen Sie von Ihrer Arbeit gelebt haben, zählen wie eine abgeschlossene erste Ausbildung; als Arbeit gelten auch ein eigener Haushalt mit Kindern oder Pflegebedürftigen, Militär- und Zivildienst sowie Arbeitslosigkeit (Konkordat Art. 7).',
          'Wohnen die Eltern von Schweizerinnen und Schweizern im Ausland, ist der Heimatkanton zuständig; für anerkannte Flüchtlinge und Staatenlose, deren Eltern im Ausland wohnen, gilt ihr eigener Wohnsitz (Konkordat Art. 6 Abs. 1 Bst. b und c). Wohnen die Eltern in verschiedenen Kantonen, entscheidet in der Regel, wer die elterliche Sorge hat oder bei wem Sie hauptsächlich leben (Konkordat Art. 6 Abs. 2). Die Stipendienstellen aller Kantone verzeichnet die EDK.',
        ],
      },
      {
        id: 'ausbildung',
        bild: `<div class="kern">
          <p class="unter" id="stip-ausb">Unterstützt werden mindestens:</p>
          <ul class="chips" role="list" aria-labelledby="stip-ausb">
            <li>Berufslehre</li><li>Gymnasium und Fachmittelschule</li><li>Universität, Fachhochschule, Pädagogische Hochschule</li><li>höhere Berufsbildung</li><li>Passerellen und Brückenangebote</li>
          </ul>
        </div>`,
        kurzAbsatz: 0,
        titel: 'Welche Ausbildungen zählen',
        absaetze: [
          'Als Mindestregel unterstützen die Konkordatskantone die erste anerkannte Ausbildung auf der Sekundarstufe II, also Berufslehre, Gymnasium oder Fachmittelschule, und auf der Tertiärstufe, also Hochschule oder höhere Berufsbildung, dazu Passerellen und Brückenangebote (Konkordat Art. 8 Abs. 1, Art. 9, Art. 10 Abs. 1). Auf der Tertiärstufe reicht die Berechtigung mindestens bis zum Bachelor oder einem darauf aufbauenden Master; ein Studium nach einem Abschluss der höheren Berufsbildung zählt ebenfalls (Konkordat Art. 8 Abs. 2 und 3).',
          'Für eine zweite Ausbildung oder eine Weiterbildung <strong>können</strong> die Kantone Stipendien geben, müssen aber nicht (Konkordat Art. 10 Abs. 2). Ein Kanton kann auch weitere Ausbildungen unterstützen (Konkordat Art. 9 Abs. 3).',
          'Stipendien sind keine Belohnung für gute Noten: Vorausgesetzt ist, dass Sie die Aufnahme- und Promotionsbestimmungen Ihrer Ausbildung erfüllen (Konkordat Art. 11). Studienrichtung und Studienort wählen Sie frei; ist die gewählte Ausbildung nicht die günstigste, kann der Kanton den Beitrag angemessen kürzen (Konkordat Art. 14 Abs. 1 und 3).',
        ],
      },
      {
        id: 'form',
        bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Wer ein Stipendium bekommt, erhält ${franken(K.hoechstansatzTertiaer)} im Jahr.</span><span class="richtig"><span class="sr-only">Richtig: </span>Bis mindestens zu diesem Betrag muss ein Konkordatskanton bei einem Studium gehen können. Wie viel Sie erhalten, rechnet der Kanton aus Ihrem Budget; es kann deutlich weniger sein.</span></li>
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Ein Stipendium muss man später zurückzahlen.</span><span class="richtig"><span class="sr-only">Richtig: </span>Ein Stipendium nicht, ein Darlehen schon.</span></li>
        </ul>`,
        kurzAbsatz: 0,
        wege: [{ pfad: 'kantonsatlas', anker: 'karte-stipendien', text: 'Karte: Stipendienquote' }],
        titel: 'Stipendium oder Darlehen, wie viel, wie lange',
        absaetze: [
          'Ein <strong>Stipendium</strong> müssen Sie nicht zurückzahlen, ein <strong>Darlehen</strong> schon (Konkordat Art. 12 Abs. 1). Für ein Studium darf ein Teil des Beitrags als Darlehen kommen; das Stipendium soll aber mindestens zwei Drittel ausmachen (Konkordat Art. 15 Abs. 4).',
          `Wie viel es gibt, rechnet der Kanton mit einem Budget: Kosten für Ausbildung und Lebensunterhalt, abzüglich dessen, was Sie selbst und Ihre Eltern zumutbar beitragen können; ein Lehrlingslohn kann angerechnet werden (Konkordat Art. 17, Art. 18 Abs. 1). Für die Obergrenze gibt das Konkordat ein Minimum vor, den tiefsten erlaubten Höchstbetrag: Der Kanton muss im Jahr bis mindestens <strong>${franken(K.hoechstansatzSekII)}</strong> für eine Ausbildung auf der Sekundarstufe II und bis mindestens <strong>${franken(K.hoechstansatzTertiaer)}</strong> für eine Ausbildung auf der Tertiärstufe gewähren können, dazu <strong>${franken(K.zuschlagProKind)}</strong> mehr für jedes Kind, für das die Person in Ausbildung sorgen muss (Konkordat Art. 15 Abs. 1 und 2). Das sind Mindestregeln für das Gesetz des Kantons, keine Beträge, die jemand automatisch erhält.`,
          'Stipendien gibt es für die ganze Dauer der Ausbildung, bei mehrjährigen Ausbildungen bis zwei Semester über die vorgesehene Studienzeit hinaus. Wer die Ausbildung einmal wechselt, verliert den Anspruch nicht (Konkordat Art. 13). Müssen Sie aus sozialen, familiären oder gesundheitlichen Gründen in Teilzeit studieren, verlängert sich die Zeit (Konkordat Art. 16 Abs. 2).',
        ],
      },
      {
        id: 'lehre',
        bild: `<div class="kern">
          <p class="unter" id="stip-lehre">In der Lehre kommen zusammen:</p>
          <ul class="chips" role="list" aria-labelledby="stip-lehre">
            <li>Lehrlingslohn</li><li>Ausbildungszulage an die Eltern</li><li>Stipendium, wenn es nicht reicht</li><li>Prämienverbilligung</li>
          </ul>
        </div>`,
        kurzAbsatz: 0,
        wege: ['praemienverbilligung', { pfad: 'kantonsatlas', anker: 'karte-ausbildungszulage', text: 'Karte: Ausbildungszulage' }],
        titel: 'In der Lehre: Lohn, Zulage, Stipendium, Prämie',
        absaetze: [
          'Während der Lehre erhalten die Eltern statt der Kinderzulage eine <strong>Ausbildungszulage</strong>, bis zum Abschluss, längstens bis zum Ende des Monats, in dem Sie fünfundzwanzig werden (FamZG Art. 3 Abs. 1 Bst. b). Den Mindestbetrag legt der Bund fest (FamZG Art. 5 Abs. 2), die Kantone können mehr vorsehen (FamZG Art. 3 Abs. 2); wie viel Ihr Kanton zahlt, zeigt die Karte im Kantonsatlas. Verdienen Sie selbst im Durchschnitt pro Monat mehr als die höchste volle AHV-Altersrente im Monat, gelten Sie nicht mehr als in Ausbildung und die Zulage entfällt (AHVV Art. 49bis Abs. 3, FamZV Art. 1).',
          'Reicht das Geld trotzdem nicht, können Sie ein Stipendium beantragen; der Lehrlingslohn kann dabei im Budget angerechnet werden (Konkordat Art. 18 Abs. 1 Bst. a).',
          'Bei unteren und mittleren Einkommen verbilligt der Kanton die Krankenkassenprämie: für Kinder um mindestens vier Fünftel, für junge Erwachsene in Ausbildung um mindestens die Hälfte (KVG Art. 65 Abs. 1bis).',
        ],
      },
      {
        id: 'ablehnung',
        bild: `<ol class="zeit kern" role="list" aria-label="Wenn der Kanton ablehnt">
          <li><span class="jahr">Entscheid lesen</span><span class="was">warum abgelehnt: Einkommen, Ausbildung, Frist?</span></li>
          <li><span class="jahr">Frist prüfen</span><span class="was">oft am Ende des Entscheids; steht dort nichts, sofort die Stipendienstelle fragen</span></li>
          <li><span class="jahr">Weitere Hilfe</span><span class="was">private Stiftungen und Fonds; zuletzt die Sozialhilfe</span></li>
        </ol>`,
        kurzAbsatz: 0,
        wege: ['sozialhilfe'],
        titel: 'Wenn der Kanton ablehnt',
        absaetze: [
          'Lesen Sie zuerst, warum der Kanton abgelehnt hat und bis wann Sie sich wehren können. Das ist kantonal geregelt, und die Frist kann kurz sein. Schauen Sie am Ende des Entscheids nach; steht dort nichts, fragen Sie sofort die Stipendienstelle.',
          'Private Stiftungen und Fonds können ergänzen; viele Stipendienstellen kennen solche Adressen. In der App steht eine Liste mit Verzeichnissen, gratis und kostenpflichtige getrennt.',
          'Sozialhilfe ergänzt andere Ansprüche wie Stipendien. Reicht das Geld jetzt nicht zum Leben, warten Sie nicht auf den Entscheid über das Stipendium, sondern fragen Sie sofort beim Sozialdienst Ihrer Gemeinde nach. Wie die Sozialhilfe aufgebaut ist, erklärt die Seite zur Sozialhilfe.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Muss ich ein Stipendium zurückzahlen?',
        antwort:
          'Ein Stipendium nicht, ein Darlehen schon (Konkordat Art. 12 Abs. 1). Ob Ihr Kanton Ausnahmen kennt, steht in seinem Gesetz; die Stipendienstelle gibt Auskunft.',
      },
      {
        frage: 'Ich bin über dreissig. Bin ich zu alt?',
        antwort:
          `Nicht unbedingt. In den Konkordatskantonen darf die Altersgrenze für Stipendien nicht unter ${K.alterslimiteMindestens} Jahren bei Beginn der Ausbildung liegen; für Darlehen legen die Kantone sie frei fest (Konkordat Art. 12 Abs. 2 und 3). In Appenzell Innerrhoden, Nidwalden, Solothurn und Schwyz gilt diese Mindestregel nicht; fragen Sie dort die Stipendienstelle.`,
      },
      {
        frage: 'Zählt das Einkommen meiner Eltern auch, wenn ich ausgezogen bin?',
        antwort:
          'In der Regel ja. Der Kanton kann teilweise darauf verzichten, wenn Sie fünfundzwanzig sind, eine erste Ausbildung abgeschlossen und vor der neuen Ausbildung zwei Jahre von Ihrer eigenen Arbeit gelebt haben (Konkordat Art. 19).',
      },
      {
        frage: 'Darf ich nebenher arbeiten?',
        antwort:
          'Ja. Ein gewisses Einkommen ist ohne Kürzung möglich. Wegen eines Nebenverdienstes gekürzt werden kann, wenn Stipendium und übrige Einnahmen die anerkannten Kosten übersteigen; einen kleinen eigenen Beitrag darf der Kanton ohnehin anrechnen (Konkordat Art. 18 Abs. 1 Bst. a und Abs. 3).',
      },
      {
        frage: 'Ich habe die Ausbildung gewechselt. Was nun?',
        antwort:
          'Ein einmaliger Wechsel kostet den Anspruch nicht. Wie lange Sie weiter Stipendien erhalten, richtet sich nach der neuen Ausbildung; der Kanton kann die Zeit der ersten abziehen (Konkordat Art. 13 Abs. 2).',
      },
      {
        frage: 'Gibt es Stipendien für eine Ausbildung im Ausland?',
        antwort:
          'Das ist möglich. Vorausgesetzt ist, dass Sie die Aufnahmebedingungen für eine gleichwertige Ausbildung in der Schweiz grundsätzlich auch erfüllen würden (Konkordat Art. 14 Abs. 2).',
      },
    ],
    quellen: ['edkKonkordat', 'edkStipendien', 'edkKurzinfo', 'fedlexFamzg', 'fedlexFamzv', 'fedlexAhvvArt49bis', 'fedlexKvgArt65'],
    hintergrund: ['kantonsatlas', 'kantone-im-vergleich'],
  },

  // ─── AHV und Pensionierung ────────────────────────────────────────────────
  // Seitenlandkarte E3 / Organigramm C1: die dritte der drei geplanten Seiten, im Kapitel
  // Versicherungen & Vorsorge unter «Zum Verstehen». Gebaut 16.11.2026.
  //
  // Belegt an AHV/IV-Merkblatt 3.01 (Stand 1.1.2026: Anspruchsbeginn, Anmeldung und Stelle,
  // Berechnungselemente, Vollrente, Splitting, Erziehungs- und Betreuungsgutschriften, 13. Altersrente,
  // Hilflosenentschädigung) und 3.04 (Stand 1.1.2026: Vorbezug, Teilbezug, Aufschub, Anmeldung) sowie an
  // den fachgeprüften App-Texten `pensionierung.*` und `aussteuerung.step3Text` (AHVG Art. 3 Abs. 3, 10,
  // 21, 29ter, 40, 40a; AHVV Art. 55quater; BVG Art. 37, 37a; BVV 3 Art. 7). Neu gegenüber der App,
  // darum besonders zu prüfen: BV Art. 111–113 (Zweck der Säulen), AHVG Art. 16 (Nachzahlung),
  // AHVG Art. 29bis (Berechnungselemente), AHVG Art. 39 (Aufschub), AHVG Art. 43bis (HE), AHVV Art. 141 (IK-Auszug).
  {
    pfad: 'ahv-pensionierung',
    bundesrecht: true,
    titel: 'AHV und Pensionierung — eine Orientierung',
    beschreibung:
      'Wie die drei Säulen zusammenspielen, was die AHV-Rente bestimmt, warum man sie anmelden muss und was Vorbezug und Aufschub bedeuten. Ohne Zahlen.',
    brotkrume: 'AHV und Pensionierung',
    vorspann:
      'Die Alters- und Hinterlassenenversicherung (AHV) ist die erste Säule der Schweizer Altersvorsorge und für alle obligatorisch, die hier wohnen oder arbeiten. Wie hoch die Rente einmal ausfällt, entscheidet sich über viele Jahre: an den Beitragsjahren, den Einkommen und den Gutschriften für Kinder und Betreuung. Und sie kommt nicht von selbst: Man muss sie anmelden.',
    schichten: true,
    abschnitte: [
      {
        id: 'saeulen',
        bild: `<ol class="zeit kern" role="list" aria-label="Die drei Säulen">
          <li><span class="jahr">Erste Säule</span><span class="was">AHV, für alle obligatorisch; reicht sie nicht, kommen Ergänzungsleistungen dazu</span></li>
          <li><span class="jahr">Zweite Säule</span><span class="was">Pensionskasse, für Angestellte ab einem Mindestlohn obligatorisch</span></li>
          <li><span class="jahr">Dritte Säule</span><span class="was">freiwillig; die Säule 3a ist steuerlich begünstigt</span></li>
        </ol>`,
        kurzAbsatz: 0,
        wege: ['drei-saeulen', 'ergaenzungsleistungen'],
        titel: 'Drei Säulen mit verschiedenen Aufgaben',
        absaetze: [
          'Die Altersvorsorge ruht auf drei Säulen (BV Art. 111). Die <strong>AHV</strong> ist die erste: Ihre Renten sollen den Existenzbedarf angemessen decken (BV Art. 112). Reichen sie dafür nicht, kommen Ergänzungsleistungen dazu (BV Art. 112a).',
          'Die <strong>Pensionskasse</strong>, die berufliche Vorsorge, ist für Angestellte ab einem Mindestlohn obligatorisch. Zusammen mit der AHV soll sie die gewohnte Lebenshaltung in angemessener Weise ermöglichen (BV Art. 113).',
          'Die <strong>dritte Säule</strong> ist freiwillig. Einzahlungen in die Säule 3a können vom steuerbaren Einkommen abgezogen werden; einzahlen kann aber nur, wer ein Erwerbseinkommen hat (BVV 3 Art. 7).',
        ],
      },
      {
        id: 'beitraege',
        bild: `<div class="kern">
          <p class="unter" id="rente">Was die Höhe der AHV-Rente bestimmt:</p>
          <ul class="chips" role="list" aria-labelledby="rente">
            <li>Beitragsjahre</li><li>Erwerbseinkommen</li><li>Erziehungsgutschriften</li><li>Betreuungsgutschriften</li>
          </ul>
          <p class="unter">Jedes fehlende Beitragsjahr kürzt die Rente in der Regel lebenslang.</p>
        </div>`,
        kurzAbsatz: 0,
        wege: ['arbeitslosigkeit'],
        titel: 'Was die Rente bestimmt, und warum Lücken zählen',
        absaetze: [
          'Die Höhe der AHV-Rente hängt von den anrechenbaren <strong>Beitragsjahren</strong>, den <strong>Erwerbseinkommen</strong> und den <strong>Erziehungs- und Betreuungsgutschriften</strong> ab (AHVG Art. 29bis). Eine Vollrente erhält, wer vom Jahr nach dem zwanzigsten Geburtstag bis zum Jahr vor dem Referenzalter stets die Beitragspflicht erfüllt hat. Fehlt ein Beitragsjahr, wird die Rente in der Regel gekürzt, und zwar lebenslang (AHVG Art. 29ter, 38).',
          'Beitragspflichtig sind auch Nichterwerbstätige, etwa im Studium, nach einer Aussteuerung oder bei einer frühen Pensionierung (AHVG Art. 10). Für Verheiratete ohne Erwerbseinkommen gelten die Beiträge als bezahlt, wenn die Ehepartnerin oder der Ehepartner mindestens den doppelten Mindestbeitrag zahlt (AHVG Art. 3 Abs. 3). Nachzahlen lassen sich fehlende Beiträge nur für eine begrenzte Zeit zurück (AHVG Art. 16).',
          'Ob Sie Lücken haben, zeigt ein Auszug aus Ihrem individuellen Konto (IK), den Sie bei Ihrer Ausgleichskasse verlangen können (AHVV Art. 141). Ältere Lücken lassen sich nicht mehr schliessen (AHVG Art. 16).',
        ],
      },
      {
        id: 'anmelden',
        bild: `<ol class="zeit kern" role="list" aria-label="Der Weg zur Rente">
          <li><span class="jahr">Einige Monate vorher</span><span class="was">bei der Ausgleichskasse anmelden</span></li>
          <li><span class="jahr">Referenzalter</span><span class="was">die Rente beginnt im Monat danach</span></li>
          <li><span class="jahr">Jeden Dezember</span><span class="was">dazu eine dreizehnte Altersrente</span></li>
        </ol>`,
        kurzAbsatz: 0,
        titel: 'Die Rente kommt nicht von selbst',
        absaetze: [
          'Die AHV-Rente müssen Sie selbst anmelden, am besten einige Monate vor dem Referenzalter. Zuständig ist die Ausgleichskasse, die zuletzt Ihre Beiträge erhalten hat; haben Sie keine Beiträge bezahlt, die kantonale Ausgleichskasse Ihres Wohnkantons (Merkblatt 3.01).',
          'Der Anspruch entsteht am ersten Tag des Monats nach dem Erreichen des Referenzalters und erlischt mit dem Tod (AHVG Art. 21 Abs. 2). Das Referenzalter ist für Frauen und Männer gleich; für Frauen der Übergangsgeneration gelten Übergangsregeln.',
          'Wer im Dezember eine Altersrente bezieht, erhält zusätzlich eine dreizehnte Altersrente in der Höhe eines Zwölftels der jährlichen Altersrente. Hinterlassenen-, Invaliden- und Kinderrenten werden weiterhin nur zwölfmal ausbezahlt (Merkblatt 3.01).',
        ],
      },
      {
        id: 'flexibel',
        bild: `<ol class="zeit kern" role="list" aria-label="Früher, regulär oder später">
          <li><span class="jahr">Vorbezug</span><span class="was">ganz oder teilweise; die Rente wird lebenslang gekürzt</span></li>
          <li><span class="jahr">Referenzalter</span><span class="was">die Rente ohne Kürzung und ohne Zuschlag</span></li>
          <li><span class="jahr">Aufschub</span><span class="was">ganz oder teilweise; die Rente wird lebenslang erhöht</span></li>
        </ol>`,
        kurzAbsatz: 0,
        wege: ['ergaenzungsleistungen'],
        titel: 'Früher oder später beziehen',
        absaetze: [
          'Die Rente lässt sich ganz oder teilweise <strong>vorbeziehen</strong>, frühestens ab dem dreiundsechzigsten Geburtstag, für Frauen der Übergangsgeneration früher. Der vorbezogene Teil wird lebenslang gekürzt, auch über das Referenzalter hinaus (AHVG Art. 40, 40a). Während des Vorbezugs gibt es keine Kinderrenten. Den Vorbezug müssen Sie spätestens im Monat vor dem gewünschten Beginn anmelden; rückwirkend geht es nicht (Merkblatt 3.04).',
          'Sie können die Rente auch ganz oder teilweise <strong>aufschieben</strong>, um mindestens ein und höchstens fünf Jahre; sie wird dann lebenslang erhöht (AHVG Art. 39). Den Aufschub erklären Sie spätestens ein Jahr nach Erreichen des Referenzalters, sonst wird die Rente ohne Erhöhung ausbezahlt (AHVV Art. 55quater).',
          'Ein Vorbezug kann Folgen haben, die man nicht gleich sieht: Wer arbeitslos ist, verliert mit dem Vorbezug den Anspruch auf Taggeld, und wer Überbrückungsleistungen bezieht, ebenfalls (AVIG Art. 8, ÜLG Art. 5 Abs. 3). Lassen Sie sich vorher bei Ihrer Ausgleichskasse beraten.',
        ],
      },
      {
        id: 'mehr',
        // Knopf je Teil (06.12.2026, Stebler Studios im Durchgang der Vorschlagsliste): Angehörige pflegen.
        app: { ansicht: 'pflege', text: 'Angehörige pflegen' },
        bild: `<div class="kern">
          <p class="unter" id="zusatz">Was im Alter dazukommen kann:</p>
          <ul class="chips" role="list" aria-labelledby="zusatz">
            <li>Ergänzungsleistungen</li><li>Hilflosenentschädigung</li><li>Prämienverbilligung</li><li>Beratung, etwa bei Pro Senectute</li>
          </ul>
        </div>`,
        kurzAbsatz: 0,
        wege: ['drei-saeulen', 'ergaenzungsleistungen', 'praemienverbilligung'],
        titel: 'Was im Alter sonst noch zusteht',
        absaetze: [
          'Reichen Renten und Vermögen nicht für das Nötigste, kommen <strong>Ergänzungsleistungen</strong> in Frage. Sie sind ein gesetzlicher Anspruch und keine Sozialhilfe.',
          'Wer die ganze Altersrente oder Ergänzungsleistungen bezieht, in der Schweiz wohnt und im Alltag dauernd auf die Hilfe anderer angewiesen ist, etwa beim Ankleiden, bei der Körperpflege oder beim Essen, kann eine <strong>Hilflosenentschädigung</strong> der AHV erhalten, wenn die Hilflosigkeit seit mindestens sechs Monaten ununterbrochen besteht und kein Anspruch auf eine Hilflosenentschädigung der Unfall- oder Militärversicherung besteht. Sie hängt nicht von Einkommen und Vermögen ab (AHVG Art. 43bis, Merkblatt 3.01).',
          'Bei der <strong>Pensionskasse</strong> entscheiden Sie zwischen Rente und Kapital. Einen Viertel können Sie gesetzlich als Kapital verlangen, mehr nur, wenn das Reglement es vorsieht; bei Verheirateten braucht es die schriftliche Zustimmung (BVG Art. 37, 37a). Bis wann Sie wählen müssen, steht im Reglement; ist das Kapital einmal ausbezahlt, lässt sich das nicht rückgängig machen. Fragen Sie früh bei Ihrer Pensionskasse nach; zur Steuer gibt die Steuerverwaltung Ihres Kantons Auskunft.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wie hoch wird meine AHV-Rente?',
        antwort:
          'Das hängt von Ihren Beitragsjahren, Ihren Einkommen und Ihren Gutschriften ab. Verbindlich berechnen lässt sich die Rente in der Regel erst beim Erreichen des Referenzalters (Merkblatt 3.01). Eine Vorausberechnung können Sie bei Ihrer Ausgleichskasse verlangen.',
      },
      {
        frage: 'Was gilt für Ehepaare?',
        antwort:
          'Die Einkommen aus den Ehejahren werden geteilt und je zur Hälfte beiden angerechnet, unter anderem sobald beide rentenberechtigt sind und bei einer Scheidung. Die beiden Renten eines Ehepaars zusammen sind gegen oben begrenzt; diese Begrenzung fällt unter anderem weg, wenn der gemeinsame Haushalt durch ein Gericht aufgehoben wurde (Merkblatt 3.01).',
      },
      {
        frage: 'Ich habe auch im Ausland gearbeitet. Was nun?',
        antwort:
          'Zeiten im Ausland fehlen in der Schweizer AHV in der Regel, sie können aber im anderen Staat zu einer Rente führen. Mit Versicherungszeiten in einem EU- oder EFTA-Staat löst ein einziger Antrag im Wohnsitzland das Verfahren in allen beteiligten Staaten aus (Merkblatt 3.01).',
      },
      {
        frage: 'Bekomme ich als Lebenspartnerin oder Lebenspartner eine Hinterlassenenrente?',
        antwort:
          'Eine Witwen- oder Witwerrente der AHV gibt es nur nach einer Ehe oder eingetragenen Partnerschaft und nur unter weiteren Voraussetzungen. Für Paare ohne Ehe oder eingetragene Partnerschaft sieht die AHV keine Hinterlassenenrente vor. Kinder können eine Waisenrente erhalten (AHVG Art. 23, 25). Bei der Pensionskasse kann das Reglement eine Leistung an Lebenspartnerinnen und Lebenspartner vorsehen.',
      },
      {
        frage: 'Muss ich nach der Pensionierung noch AHV-Beiträge zahlen?',
        antwort:
          'Wer nach dem Referenzalter weiterarbeitet, zahlt weiter Beiträge. Unter gewissen Voraussetzungen kann die Rente dann neu berechnet werden. Wer die Rente vorbezieht und nicht mehr arbeitet, bleibt bis zum Referenzalter als nichterwerbstätige Person beitragspflichtig (AHVG Art. 10).',
      },
    ],
    quellen: ['ahvMerkblatt', 'ahvMerkblattFlex'],
    hintergrund: ['kantonsatlas'],
  },

  // ─── Vorsorge: die drei Säulen ────────────────────────────────────────────
  // Versicherungen & Vorsorge. Spiegelt den Vorsorge-Rechner (`vorsorge`). Konzept, Entscheide Stebler
  // Studios vom 30.11.2026 (neue Seite statt Ergänzung der AHV-Seite, Titel «die drei Säulen», zuerst nur
  // Deutsch geprüft) und Prüfprotokoll: docs/entscheide/erklaerseite-vorsorge-2026-12.md.
  //
  // Die AHV steht hier nur kurz, mit Weg zu /ahv-pensionierung/. Schwerpunkt: Pensionskasse und Säule 3a.
  // Fachprüfung (swiss-precision-pruefer) am Fedlex-Wortlaut am 30.11. (Konzept) und 07.12.2026 (Seite;
  // 2 Blocker, 11 «sollte» eingearbeitet): BVG Fassung 1.1.2025, FZG 1.1.2024, FZV 1.8.2026, BVV 3
  // 1.1.2025, BVV 2 1.8.2026, WEFV 1.10.2017, SR 837.174 1.1.2024, DBG 2.9.2026, StHG 1.1.2025,
  // ZGB 1.7.2026, BV 3.3.2024. Keine Jahreszahl in Ziffern (Zahlen-Regel der Tests): die Grenze fürs
  // Nachholen der 3a ist ausgeschrieben, die Übergangsbestimmung ohne ihr Datum genannt (Änderung der
  // BVV 3 vom 6.11.2024, AS 2024 622, in Kraft 1.1.2025).
  // 🛑 BVV 3 Art. 2 hat ab 1.6.2027 einen neuen Abs. 2 (AS 2026 325): die FAQ zu den Begünstigten der 3a
  // ist so formuliert, dass sie vorher und nachher stimmt. Am 1.6.2027 trotzdem gegenlesen.
  // Offen, nicht am Wortlaut geklärt: ob FZG Art. 25f auch für die 3a gilt (darum in der FAQ nicht behauptet).
  {
    pfad: 'drei-saeulen',
    bundesrecht: true,
    geprueft: 'Dezember 2026',
    titel: 'Vorsorge: die drei Säulen',
    beschreibung:
      'Wie AHV, Pensionskasse und Säule 3a zusammenspielen, was beim Stellenwechsel mit dem Geld geschieht und was Sie selbst tun müssen. Ohne Beträge.',
    brotkrume: 'Die drei Säulen',
    vorspann:
      'Neben der AHV, der ersten Säule, gibt es zwei weitere: die Pensionskasse als zweite Säule und die freiwillige Säule 3a als dritte. In beiden sammelt sich über die Jahre Geld an, auf das Sie Anspruch haben. Es kann aber liegen bleiben oder vergessen werden, zum Beispiel nach einem Stellenwechsel. Diese Seite zeigt, wie die drei Säulen zusammenspielen und an welchen Stellen Sie selbst handeln müssen.',
    schichten: true,
    abschnitte: [
      {
        id: 'aufgaben',
        bild: `<ol class="zeit kern" role="list" aria-label="Die drei Säulen und ihre Aufgabe">
          <li><span class="jahr">Erste Säule</span><span class="was">AHV, obligatorisch: soll das Nötigste zum Leben decken</span></li>
          <li><span class="jahr">Zweite Säule</span><span class="was">Pensionskasse: soll mit der AHV die gewohnte Lebenshaltung in angemessener Weise ermöglichen</span></li>
          <li><span class="jahr">Dritte Säule</span><span class="was">freiwillig; die Säule 3a ist steuerlich begünstigt</span></li>
        </ol>`,
        kurzAbsatz: 0,
        wege: ['ahv-pensionierung', 'ergaenzungsleistungen'],
        titel: 'Drei Säulen, drei Aufgaben',
        absaetze: [
          'Die Alters-, Hinterlassenen- und Invalidenvorsorge ruht auf drei Säulen (BV Art. 111 Abs. 1). Die <strong>AHV</strong> soll den Existenzbedarf angemessen decken, also das Nötigste zum Leben (BV Art. 112 Abs. 2 Bst. b). Die <strong>Pensionskasse</strong> soll zusammen mit der AHV die gewohnte Lebenshaltung in angemessener Weise ermöglichen (BV Art. 113 Abs. 2 Bst. a). Die <strong>dritte Säule</strong> ist freiwillig; Bund und Kantone fördern dieses eigene Sparen über die Steuern (BV Art. 111 Abs. 4). Steuerlich begünstigt ist dabei die Säule 3a.',
          'Wie die AHV-Rente entsteht, warum Beitragslücken zählen und wie Sie die Rente anmelden, steht auf der Seite AHV und Pensionierung. Dort steht auch, was das <strong>Referenzalter</strong> ist: das Alter, ab dem die AHV-Rente ohne Kürzung beginnt. Diese Seite geht weiter zur Pensionskasse und zur Säule 3a.',
        ],
      },
      {
        id: 'pensionskasse',
        bild: `<div class="kern">
          <p class="unter" id="ausweis">Was auf dem Vorsorgeausweis steht:</p>
          <ul class="chips" role="list" aria-labelledby="ausweis">
            <li>Altersguthaben</li><li>versicherter Lohn</li><li>Leistungen bei Invalidität und Tod</li><li>oft auch: möglicher Einkauf</li>
          </ul>
        </div>`,
        kurzAbsatz: 0,
        titel: 'Wer in der Pensionskasse ist, und was der Vorsorgeausweis sagt',
        absaetze: [
          'In der Pensionskasse sind Angestellte obligatorisch versichert, deren Lohn bei einer Arbeitgeberin oder einem Arbeitgeber über der <strong>Eintrittsschwelle</strong> liegt (BVG Art. 2 Abs. 1). Versichert sind Tod und Invalidität ab dem 1. Januar nach dem siebzehnten Geburtstag, das Alter ab dem 1. Januar nach dem vierundzwanzigsten Geburtstag (BVG Art. 7 Abs. 1). Ausgenommen sind unter anderem kurze befristete Stellen und ein Nebenerwerb neben einer versicherten Haupttätigkeit (BVV 2 Art. 1j).',
          'Versichert ist nicht der ganze Lohn, sondern der <strong>koordinierte Lohn</strong>: der Teil des Lohns, den das Gesetz mindestens zu versichern verlangt (BVG Art. 8). Viele Pensionskassen versichern mehr; was für Sie gilt, steht im Reglement Ihrer Kasse.',
          'Wer bei mehreren Stellen je unter der Schwelle verdient, kann sich unter Umständen freiwillig versichern (BVG Art. 46). Selbständige sind nicht obligatorisch versichert, können sich aber freiwillig versichern (BVG Art. 4, 44).',
          'Die Kasse muss Sie jedes Jahr informieren, unter anderem über Ihre Leistungsansprüche, den koordinierten Lohn, den Beitragssatz und das Altersguthaben (BVG Art. 86b Abs. 1 Bst. a). Dieses Blatt heisst meist <strong>Vorsorgeausweis</strong>. Darauf sehen Sie zum Beispiel, wie hoch Ihr Altersguthaben ist und oft auch, ob ein Einkauf möglich ist.',
        ],
      },
      {
        id: 'stellenwechsel',
        bild: `<ol class="zeit kern" role="list" aria-label="Was mit dem Geld beim Austritt geschieht">
          <li><span class="jahr">Neue Pensionskasse</span><span class="was">das Geld geht dorthin</span></li>
          <li><span class="jahr">Keine neue Pensionskasse</span><span class="was">Sie sagen der alten, ob es auf ein Freizügigkeitskonto oder in eine Freizügigkeitspolice soll</span></li>
          <li><span class="jahr">Keine Meldung</span><span class="was">frühestens nach sechs Monaten, spätestens nach zwei Jahren geht es an die Auffangeinrichtung</span></li>
        </ol>`,
        kurzAbsatz: 0,
        wege: ['arbeitslosigkeit'],
        titel: 'Stellenwechsel oder Stellenverlust: was mit dem Geld geschieht',
        absaetze: [
          'Verlassen Sie eine Pensionskasse, erhalten Sie eine <strong>Austrittsleistung</strong>, also Ihr angespartes Guthaben (FZG Art. 2 Abs. 1). Treten Sie in eine neue Pensionskasse ein, wird es dorthin überwiesen (FZG Art. 3 Abs. 1).',
          'Gibt es keine neue Kasse, müssen Sie der alten mitteilen, wohin das Geld soll (FZG Art. 4 Abs. 1): auf ein <strong>Freizügigkeitskonto</strong>, ein Sparkonto nur für dieses Geld, oder in eine Freizügigkeitspolice (FZV Art. 10 Abs. 1). Ohne Ihre Mitteilung überweist die Kasse das Geld frühestens sechs Monate und spätestens zwei Jahre nach dem Austritt an die <strong>Auffangeinrichtung</strong>, die Stiftung Auffangeinrichtung BVG (FZG Art. 4 Abs. 2). Treten Sie später wieder in eine Pensionskasse ein, müssen Sie das melden, damit Ihre Freizügigkeitsgelder dorthin überwiesen werden (FZG Art. 4 Abs. 2bis).',
          'Wer arbeitslos ist und Taggeld bezieht, ist über die Auffangeinrichtung gegen Tod und Invalidität versichert, sofern der versicherte Tageslohn über einer gesetzlichen Schwelle liegt (BVG Art. 2 Abs. 3, Art. 60 Abs. 2 Bst. e; Verordnung über die obligatorische berufliche Vorsorge von arbeitslosen Personen, Art. 1 Abs. 1). Fürs Alter wird in dieser Zeit nichts gutgeschrieben; das bisherige Guthaben liegt verzinst auf dem Freizügigkeitskonto. Die Altersvorsorge lässt sich freiwillig weiterführen (BVG Art. 47 Abs. 1).',
          'Wer nach dem achtundfünfzigsten Geburtstag aus der Pensionskasse ausscheidet, weil die Arbeitgeberin oder der Arbeitgeber gekündigt hat, kann verlangen, bei der bisherigen Kasse versichert zu bleiben. Das Reglement kann das schon ab dem fünfundfünfzigsten Geburtstag erlauben (BVG Art. 47a Abs. 1, 7).',
          'Haben Sie den Überblick über alte Konten verloren, hilft die <strong>Zentralstelle 2. Säule</strong>. Sie sammelt die Meldungen der Pensionskassen und Freizügigkeitseinrichtungen und gibt Ihnen auf Anfrage Auskunft (FZG Art. 24a, 24d Abs. 4).',
        ],
      },
      {
        id: 'einkauf',
        bild: `<div class="kern">
          <p class="unter" id="wohnen">Geld aus der Pensionskasse für eine eigene Wohnung:</p>
          <ul class="chips" role="list" aria-labelledby="wohnen">
            <li>nur für selbst bewohntes Eigentum</li><li>bis drei Jahre vor dem Anspruch auf Altersleistungen</li><li>bei Verheirateten mit schriftlicher Zustimmung</li><li>die späteren Leistungen werden kleiner</li>
          </ul>
        </div>`,
        kurzAbsatz: 0,
        wege: ['steuern'],
        titel: 'Einkauf in die Pensionskasse und Wohneigentum',
        absaetze: [
          'Fehlt Ihnen etwas zu den vollen Leistungen nach Reglement, können Sie sich in die Pensionskasse <strong>einkaufen</strong> (FZG Art. 9 Abs. 2, BVG Art. 79b Abs. 1). Einkäufe können Sie vom steuerbaren Einkommen abziehen (DBG Art. 33 Abs. 1 Bst. d, StHG Art. 9 Abs. 2 Bst. d). Was Sie eingekauft haben, dürfen Sie in den folgenden drei Jahren nicht als Kapital beziehen (BVG Art. 79b Abs. 3).',
          'Für <strong>selbst bewohntes Wohneigentum</strong> können Sie Geld aus der Pensionskasse vorbeziehen oder verpfänden (BVG Art. 30b, 30c). Vorbeziehen geht bis drei Jahre vor dem Anspruch auf Altersleistungen (BVG Art. 30c Abs. 1) und höchstens alle fünf Jahre (WEFV Art. 5 Abs. 3). Sind Sie verheiratet oder leben Sie in eingetragener Partnerschaft, braucht es die schriftliche Zustimmung der Partnerin oder des Partners (BVG Art. 30c Abs. 5).',
          'Ein Vorbezug macht die späteren Leistungen kleiner und wird besteuert; die Kasse muss Sie darauf hinweisen (WEFV Art. 11). Sie bietet eine Zusatzversicherung für Invalidität und Tod an oder vermittelt eine (BVG Art. 30c Abs. 4); die Kosten tragen Sie (WEFV Art. 17).',
          'Haben Sie Geld für Wohneigentum vorbezogen, können Sie sich erst wieder freiwillig einkaufen, wenn Sie den Vorbezug zurückgezahlt haben (BVG Art. 79b Abs. 3). Ausnahmen: wenn eine Rückzahlung nicht mehr zulässig ist und das Reglement den Einkauf erlaubt (BVV 2 Art. 60d), und wenn Sie wieder einkaufen, was bei einer Scheidung übertragen wurde (BVG Art. 79b Abs. 4).',
        ],
      },
      {
        id: 'saeule3a',
        bild: `<ol class="zeit kern" role="list" aria-label="Die Säule 3a im Lauf der Jahre">
          <li><span class="jahr">Mit Erwerbseinkommen</span><span class="was">jedes Jahr bis zum Höchstbetrag einzahlen und abziehen</span></li>
          <li><span class="jahr">Fünf Jahre vor dem Referenzalter</span><span class="was">frühester normaler Bezug</span></li>
          <li><span class="jahr">Referenzalter</span><span class="was">das Geld wird fällig, ausser Sie arbeiten weiter</span></li>
        </ol>`,
        kurzAbsatz: 0,
        titel: 'Die Säule 3a: wer einzahlen darf, und wann Sie an das Geld kommen',
        absaetze: [
          'In die Säule 3a einzahlen können Angestellte und Selbständige mit Erwerbseinkommen (BVV 3 Art. 7 Abs. 1). Wer eine Pensionskasse hat, darf jedes Jahr bis zu einem festen Höchstbetrag einzahlen. Wer keine hat, darf in der Regel mehr einzahlen, höchstens aber einen Teil des Erwerbseinkommens; bei kleinem Einkommen kann das weniger sein (BVV 3 Art. 7 Abs. 1 Bst. a, b). Die Höchstbeträge werden von Zeit zu Zeit angepasst; die aktuellen nennt das Bundesamt für Sozialversicherungen. Einzahlungen können Sie vom steuerbaren Einkommen abziehen (DBG Art. 33 Abs. 1 Bst. e, StHG Art. 9 Abs. 2 Bst. e).',
          'Wer nach dem Referenzalter weiterarbeitet, kann noch höchstens fünf Jahre lang einzahlen (BVV 3 Art. 7 Abs. 3).',
          'Haben Sie in einem Jahr nicht den ganzen Betrag eingezahlt, können Sie das unter Bedingungen nachholen. Es geht für bis zu zehn Jahre zurück, aber nur für Jahre, in denen Sie Erwerbseinkommen hatten und hätten einzahlen dürfen. Sie müssen im laufenden Jahr den vollen Betrag einzahlen und ein schriftliches Gesuch stellen. Haben Sie die Altersleistung der Säule 3a schon bezogen, geht es nicht mehr (BVV 3 Art. 7a, 7b). Nachholen lassen sich nur Lücken ab dem Jahr zweitausendfünfundzwanzig (Übergangsbestimmung der BVV 3 zu dieser Änderung).',
          'Ausbezahlt wird das Geld frühestens fünf Jahre vor dem Referenzalter. Es wird beim Referenzalter fällig, oder bis zu fünf Jahre später, wenn Sie weiter erwerbstätig sind (BVV 3 Art. 3 Abs. 1).',
          'Früher geht es nur aus einem dieser Gründe. Erstens: Sie beziehen eine ganze Invalidenrente der IV und haben das Invaliditätsrisiko nicht versichert. Zweitens: Sie verlassen die Schweiz endgültig. Drittens: Sie machen sich selbständig und sind nicht mehr obligatorisch versichert. Viertens: Ihr Guthaben ist sehr klein. Fünftens: Sie wechseln zu einer anderen selbständigen Tätigkeit. Sechstens: Sie brauchen das Geld für selbst bewohntes Wohneigentum, auch um eine Hypothek zurückzuzahlen; das geht höchstens alle fünf Jahre (BVV 3 Art. 3 Abs. 2 bis 4). Bei Verheirateten braucht es für einen frühen Bezug die schriftliche Zustimmung (BVV 3 Art. 3 Abs. 6). Für einen Einkauf in die Pensionskasse können Sie das Geld dorthin übertragen (BVV 3 Art. 3a Abs. 1 Bst. a).',
        ],
      },
      {
        id: 'rente-kapital',
        bild: `<div class="kern">
          <p class="unter" id="steuer">Wie Geld aus der Vorsorge besteuert wird:</p>
          <ul class="chips" role="list" aria-labelledby="steuer">
            <li>Rente: zusammen mit dem übrigen Einkommen</li><li>Kapital: getrennt, im Jahr der Auszahlung</li>
          </ul>
        </div>`,
        kurzAbsatz: 0,
        wege: ['ahv-pensionierung', 'steuern'],
        titel: 'Rente oder Kapital, früher oder später, und was die Steuer daraus macht',
        absaetze: [
          'Renten aus Pensionskasse und Säule 3a sind Einkommen. Sie werden zusammen mit dem übrigen Einkommen besteuert (DBG Art. 22 Abs. 1, StHG Art. 7 Abs. 1).',
          'Kapital wird getrennt vom übrigen Einkommen besteuert, für das Jahr der Auszahlung; beim Bund zu einem Fünftel des ordentlichen Tarifs (DBG Art. 38). Auch die Kantone besteuern es für sich allein (StHG Art. 11 Abs. 3); wie hoch, legt jeder Kanton selbst fest (StHG Art. 1 Abs. 3).',
          'Bei der Pensionskasse können Sie einen Viertel des Altersguthabens als Kapital verlangen; mehr nur, wenn das Reglement es vorsieht (BVG Art. 37 Abs. 2, Abs. 4 Bst. a). Das Reglement kann eine Frist setzen, bis wann Sie den Kapitalbezug anmelden müssen (BVG Art. 37 Abs. 4 Bst. b). Sind Sie verheiratet oder leben Sie in eingetragener Partnerschaft, braucht es die schriftliche Zustimmung der Partnerin oder des Partners (BVG Art. 37a Abs. 1). Kapital lässt sich in höchstens drei Schritten beziehen (BVG Art. 13a Abs. 2).',
          'Die Altersleistung der Pensionskasse können Sie nach Gesetz ab dem dreiundsechzigsten Geburtstag vorbeziehen und bis zum siebzigsten aufschieben (BVG Art. 13 Abs. 2); das Reglement kann einen Bezug in der Regel ab dem achtundfünfzigsten Geburtstag vorsehen (BVV 2 Art. 1i). Geld auf einem Freizügigkeitskonto wird frühestens fünf Jahre vor dem Referenzalter ausbezahlt (FZV Art. 16 Abs. 1). Ist Kapital einmal ausbezahlt, lässt sich das nicht rückgängig machen. Fragen Sie früh bei Ihrer Pensionskasse nach, bis wann Sie sich entscheiden müssen; zur Steuer gibt die Steuerverwaltung Ihres Kantons Auskunft.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wie finde ich vergessenes Geld aus einer früheren Pensionskasse?',
        antwort:
          'Fragen Sie bei der Zentralstelle 2. Säule nach. Sie gehört zum Sicherheitsfonds BVG und sagt Ihnen, bei welchen Pensionskassen oder Freizügigkeitseinrichtungen Guthaben auf Ihren Namen gemeldet sind (FZG Art. 24d Abs. 4). Den Anspruch machen Sie danach bei dieser Einrichtung geltend; die Zentralstelle selbst verwaltet kein Geld. Der Link steht unten bei den Quellen.',
      },
      {
        frage: 'Ich bin selbständig. Habe ich eine Pensionskasse?',
        antwort:
          'Nein, nicht obligatorisch. Sie können sich aber freiwillig versichern: bei der Vorsorgeeinrichtung Ihres Berufes oder Ihrer Angestellten, und wenn das nicht geht, bei der Auffangeinrichtung (BVG Art. 4 Abs. 1, 44). Haben Sie keine Pensionskasse, gilt für die Säule 3a eine eigene Grenze: ein Teil Ihres Erwerbseinkommens, bis zu einem höheren Höchstbetrag. Bei kleinem Einkommen kann das weniger sein als für Angestellte mit Pensionskasse (BVV 3 Art. 7 Abs. 1 Bst. b).',
      },
      {
        frage: 'Was geschieht bei einer Scheidung mit der Pensionskasse?',
        antwort:
          'Was beide während der Ehe bis zur Einleitung des Scheidungsverfahrens in der beruflichen Vorsorge angespart haben, wird grundsätzlich hälftig geteilt, auch Guthaben auf Freizügigkeitskonten und Vorbezüge für Wohneigentum (ZGB Art. 122, 123 Abs. 1). Es gibt Ausnahmen, und unter Bedingungen dürfen die Eheleute oder das Gericht davon abweichen (ZGB Art. 123 Abs. 2, 124b). Bezieht jemand schon eine Alters- oder Invalidenrente, gelten andere Regeln (ZGB Art. 124, 124a). Die Säule 3a wird nicht so geteilt; sie wird je nach Güterstand bei der Teilung des Vermögens berücksichtigt, und das Gericht kann Guthaben übertragen (BVV 3 Art. 4 Abs. 3).',
      },
      {
        frage: 'Ich ziehe ins Ausland. Kann ich das Geld mitnehmen?',
        antwort:
          'Wer die Schweiz endgültig verlässt, kann sich die Austrittsleistung bar auszahlen lassen; bei Verheirateten braucht es die schriftliche Zustimmung (FZG Art. 5 Abs. 1 Bst. a, Abs. 2). Ziehen Sie in einen Staat der EU oder der EFTA und sind Sie dort weiter obligatorisch versichert, können Sie den gesetzlichen Mindestteil Ihres Altersguthabens nicht bar beziehen; er bleibt auf einem Freizügigkeitskonto in der Schweiz. Für Liechtenstein genügt dafür schon der Wohnsitz dort (FZG Art. 25f). Die Säule 3a können Sie bei einem endgültigen Wegzug beziehen, bei Verheirateten mit schriftlicher Zustimmung (BVV 3 Art. 3 Abs. 2 Bst. d, Abs. 6).',
      },
      {
        frage: 'Was geschieht mit dem Geld, wenn ich sterbe?',
        antwort:
          'Die Pensionskasse richtet Leistungen an Hinterlassene aus, etwa an die Ehepartnerin oder den Ehepartner und an Kinder (BVG Art. 18 bis 22). Lebenspartnerinnen und Lebenspartner erhalten nur etwas, wenn das Reglement es vorsieht (BVG Art. 20a). Für die Säule 3a legt das Gesetz fest, wer das Geld in welcher Reihenfolge erhält. Sie können das in Grenzen anpassen (BVV 3 Art. 2).',
      },
    ],
    quellen: ['bsvBvg', 'bsvSaeule3a', 'zentralstelle2Saeule', 'auffangeinrichtung'],
    hintergrund: ['kantonsatlas'],
  },

  // ─── Krank oder verunfallt ────────────────────────────────────────────────
  // Gesundheit, die erste Erklärseite des Bereichs (Kapitelschlüssel `notfall`). Konzept und Entscheide
  // Stebler Studios vom 06.12.2026: docs/entscheide/erklaerseite-krank-unfall-2026-12.md. Spiegelt die
  // App-Seiten `unfallkrankheit`, `iv`, `kvg` und baut auf ihren fachgeprüften Texten auf
  // (src/i18n/de.js: unfallKrankheit.*, iv.*). Franchise und Selbstbehalt erklärt /krankenkasse/, hier
  // nur der Verweis.
  //
  // Sätze nach dem Entscheid «Prozente, auch bei Arbeitslosigkeit»: feste Sätze, Anzahlen und Fristen aus
  // dem Bundesrecht ja, Frankenbeträge nein. Alle Stellen am Fedlex-Volltext gelesen (swiss-precision-
  // pruefer 30.11.2026 für Teil 1–5, 06.12.2026 für die Ergänzungen); Fassungen siehe `saetze.stand`.
  // Belegliste je Aussage: Abschnitt «Prüfungen» im Konzept.
  {
    pfad: 'krank-oder-verunfallt',
    bundesrecht: true,
    geprueft: 'Dezember 2026',
    saetze: {
      stand: 'ATSG, UVG, UVV, KVG, KVV, IVG, OR, BVG, MVG und VVG in den am 6. Dezember 2026 geltenden Fassungen, am Gesetzestext auf fedlex.admin.ch gelesen am 6. Dezember 2026',
      pruefenBis: '2027-12-15',
    },
    titel: 'Krank oder verunfallt: wer zahlt was',
    beschreibung:
      'Wann die Unfallversicherung zahlt und wann die Krankenkasse, wie es mit dem Lohn weitergeht und was die IV tut, wenn es länger dauert.',
    brotkrume: 'Krank oder verunfallt',
    vorspann:
      'Ob etwas ein Unfall oder eine Krankheit ist, klingt nach einer Formsache. In der Schweiz entscheidet es, welche Versicherung zahlt, ob Sie etwas selbst tragen und wie es mit dem Lohn weitergeht. Für Unfälle gilt das Unfallversicherungsgesetz (UVG), für Krankheit das Krankenversicherungsgesetz (KVG), für die Invalidenversicherung das IVG. Gemeinsame Begriffe stehen im Allgemeinen Teil des Sozialversicherungsrechts (ATSG). Diese Bundesgesetze gelten in der ganzen Schweiz gleich.',
    schichten: true,
    abschnitte: [
      {
        id: 'unterschied',
        bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Ohne Sturz oder Schlag ist es nie ein Unfall.</span><span class="richtig"><span class="sr-only">Richtig: </span>Gewisse Verletzungen wie ein Meniskusriss zahlt die Unfallversicherung auch so, ausser sie kommen vorwiegend von Abnützung oder Krankheit.</span></li>
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Krank durch die Arbeit ist Sache der Krankenkasse.</span><span class="richtig"><span class="sr-only">Richtig: </span>Bei einer Berufskrankheit zahlt oft die Unfallversicherung, wie bei einem Unfall.</span></li>
        </ul>`,
        kurzAbsatz: 0,
        titel: 'Unfall oder Krankheit: der Unterschied zählt',
        absaetze: [
          'Bei einem Unfall zahlt in der Regel die Unfallversicherung, bei Krankheit die Krankenkasse. Darum lohnt es sich zu wissen, was als Unfall gilt.',
          'Ein <strong>Unfall</strong> ist eine plötzliche, nicht beabsichtigte schädigende Einwirkung eines ungewöhnlichen äusseren Faktors auf den Körper, die die Gesundheit beeinträchtigt oder zum Tod führt (ATSG Art. 4). Ob etwas «ungewöhnlich» war, ist oft genau die Frage, über die gestritten wird.',
          'Eine <strong>Krankheit</strong> ist jede Beeinträchtigung der körperlichen, geistigen oder psychischen Gesundheit, die nicht Folge eines Unfalls ist und die eine Untersuchung oder Behandlung braucht oder arbeitsunfähig macht (ATSG Art. 3 Abs. 1). Eine Ausnahme ist die <strong>Berufskrankheit</strong>: Wer durch die Arbeit krank wird, etwa durch Stoffe, mit denen er oder sie arbeitet, ist oft über die Unfallversicherung geschützt wie bei einem Unfall. Der Nachweis ist streng. Steht ein Stoff oder eine Arbeit auf der Liste des Bundesrats, muss die Krankheit vorwiegend dadurch entstanden sein. Bei anderen Krankheiten muss die Arbeit sie stark überwiegend verursacht haben (UVG Art. 9 Abs. 1 bis 3).',
          'Dazwischen gibt es eine Liste, die viele überrascht: Knochenbrüche, Verrenkungen von Gelenken, Meniskusrisse, Muskelrisse, Muskelzerrungen, Sehnenrisse, Bandverletzungen und Verletzungen des Trommelfells zahlt die Unfallversicherung auch ohne Unfall im engen Sinn, sofern sie nicht vorwiegend auf Abnützung oder Erkrankung zurückgehen (UVG Art. 6 Abs. 2).',
          'Die Krankenkasse zahlt bei Krankheit, bei Mutterschaft und bei einem Unfall, soweit dafür keine Unfallversicherung aufkommt (KVG Art. 1a Abs. 2).',
        ],
      },
      {
        id: 'unfall',
        bild: `<ul class="zeit kern" role="list" aria-label="Wer bei einem Unfall zahlt">
          <li><span class="jahr">Angestellt, mindestens 8 Stunden pro Woche</span><span class="was">bei derselben Arbeitgeberin oder demselben Arbeitgeber: Beruf und Freizeit über deren Unfallversicherung</span></li>
          <li><span class="jahr">Angestellt, weniger als 8 Stunden pro Woche</span><span class="was">Beruf und Arbeitsweg über die Unfallversicherung der Arbeitgeberseite, Freizeit über die Krankenkasse</span></li>
          <li><span class="jahr">Mit Arbeitslosenentschädigung</span><span class="was">in der Regel über die Suva</span></li>
          <li><span class="jahr">Ohne Anstellung</span><span class="was">zum Beispiel Kinder, in der Schule oder im Studium, selbständig, pensioniert: über die Krankenkasse</span></li>
        </ul>`,
        kurzAbsatz: 0,
        wege: ['krankenkasse', 'arbeitslosigkeit'],
        titel: 'Bei einem Unfall: wer versichert ist',
        absaetze: [
          'Wer angestellt ist, ist über die Stelle gegen Unfall versichert. Wer nicht oder nur wenig angestellt ist, über die Krankenkasse.',
          'Angestellte sind obligatorisch gegen Unfall versichert (UVG Art. 1a Abs. 1 Bst. a). Arbeiten Sie bei derselben Arbeitgeberin oder demselben Arbeitgeber mindestens 8 Stunden pro Woche, gilt das auch in der Freizeit (UVV Art. 13 Abs. 1). Darunter sind Unfälle in der Freizeit nicht über die Stelle versichert, der Arbeitsweg zählt dann aber als Berufsunfall (UVG Art. 7 Abs. 2, 8 Abs. 2; UVV Art. 13 Abs. 2).',
          'Wer Arbeitslosenentschädigung bezieht oder die Voraussetzungen dafür erfüllt, ist gegen Unfall versichert, in der Regel bei der Suva (UVG Art. 1a Abs. 1 Bst. b, 66 Abs. 3bis). Wer Militär-, Zivilschutz- oder Zivildienst leistet, ist über die Militärversicherung versichert, Krankheit und Unfall (MVG Art. 1a Abs. 1 Bst. a und n); die Unfallversicherung über die Stelle ruht in dieser Zeit (UVG Art. 3 Abs. 4).',
          'Wer nicht angestellt ist, zum Beispiel als Kind, in der Schule, im Studium ohne Stelle, als Selbständige oder Selbständiger oder nach der Pensionierung, ist über die Krankenkasse gegen Unfall versichert (KVG Art. 1a Abs. 2 Bst. b). Dann tragen Sie wie bei Krankheit einen Teil der Kosten selbst (KVG Art. 64 Abs. 1 und 2); für Kinder ist dieser Anteil kleiner (KVG Art. 64 Abs. 4). Selbständige können sich freiwillig nach dem UVG versichern (UVG Art. 4 Abs. 1).',
          'Muss ein Unfall ärztlich behandelt werden oder macht er arbeitsunfähig, melden Sie ihn sofort. Sie melden ihn der Arbeitgeberin oder dem Arbeitgeber oder direkt dem Versicherer; die Arbeitgeberseite meldet ihn weiter (UVG Art. 45 Abs. 1 und 2). Wer arbeitslos ist, meldet ihn der Arbeitslosenkasse oder dem Versicherer (UVG Art. 45 Abs. 2bis). Bei einem anerkannten Unfall über das UVG zahlen Sie keine Franchise und keinen Selbstbehalt. Sie haben Anspruch auf die zweckmässige Behandlung der Unfallfolgen, im Spital in der allgemeinen Abteilung (UVG Art. 10 Abs. 1). Ein Einzelzimmer ist über die obligatorische Unfallversicherung also nicht gedeckt; eine Zusatzversicherung kann es decken.',
          'Kehren die Folgen eines Unfalls später zurück oder zeigen sich Spätfolgen, zahlt die Unfallversicherung auch dann, sofern der Zusammenhang mit dem Unfall feststeht. Für Personen, die schon eine Invalidenrente beziehen, gelten engere Regeln (UVV Art. 11). Bewahren Sie darum die Unfallmeldung und die Arztberichte auch nach der Heilung auf.',
        ],
      },
      {
        id: 'krankheit',
        kurzAbsatz: 0,
        wege: ['krankenkasse', 'praemienverbilligung'],
        titel: 'Bei Krankheit: was die Krankenkasse zahlt',
        absaetze: [
          'Die Grundversicherung zahlt, was wirksam, zweckmässig und wirtschaftlich ist, und die Leistungen sind bei allen Kassen gleich. Einen Teil tragen Sie selbst; wie das mit Franchise und Selbstbehalt funktioniert, steht auf der Seite zur Krankenkasse.',
          'Die Grundversicherung übernimmt die Leistungen, die der Diagnose oder Behandlung einer Krankheit und ihrer Folgen dienen (KVG Art. 25 Abs. 1), wenn sie wirksam, zweckmässig und wirtschaftlich sind (KVG Art. 32 Abs. 1). Andere Leistungen darf sie nicht übernehmen (KVG Art. 34 Abs. 1). Welche es genau sind, steht in der Krankenpflege-Leistungsverordnung des Bundes.',
          'Zahnbehandlungen zahlt die Grundversicherung nur in engen Fällen, etwa bei einer schweren, nicht vermeidbaren Erkrankung des Kausystems, wegen einer schweren Allgemeinerkrankung oder nach einem Unfall, für den keine Unfallversicherung zahlt (KVG Art. 31).',
          'Was darüber hinausgeht, etwa ein Einzelzimmer im Spital, deckt höchstens eine freiwillige Zusatzversicherung. Dort müssen Sie die Gesundheitsfragen vor dem Abschluss ehrlich und vollständig beantworten, und die Versicherung entscheidet danach, ob und zu welchen Bedingungen sie Sie aufnimmt (VVG Art. 4 Abs. 1 und 2).',
          'Ohne andere Abmachung schulden Sie die Arztrechnung selbst und holen das Geld bei der Kasse zurück. Haben Kasse und Praxis vereinbart, dass die Kasse direkt zahlt, erhalten Sie unaufgefordert eine Kopie der Rechnung, die Sie prüfen können (KVG Art. 42 Abs. 1 bis 3). Bei einem Spitalaufenthalt zahlt die Kasse ihren Anteil immer direkt (KVG Art. 42 Abs. 2). Darum sehen Rechnungen verschieden aus.',
        ],
      },
      {
        id: 'lohn',
        bild: `<ul class="zeit kern" role="list" aria-label="Wovon Sie leben, wenn Sie nicht arbeiten können">
          <li><span class="jahr">Zuerst</span><span class="was">Lohnfortzahlung durch die Arbeitgeberseite, eine beschränkte Zeit</span></li>
          <li><span class="jahr">Bei Unfall</span><span class="was">Taggeld der Unfallversicherung ab dem dritten Tag nach dem Unfalltag, bei voller Arbeitsunfähigkeit 80 Prozent des letzten Lohns bis zu einer Obergrenze</span></li>
          <li><span class="jahr">Bei Krankheit</span><span class="was">Taggeld nur, wenn es eine Krankentaggeldversicherung gibt</span></li>
          <li><span class="jahr">Wenn es länger dauert</span><span class="was">die IV</span></li>
        </ul>`,
        kurzAbsatz: 0,
        wege: ['arbeitslosigkeit'],
        titel: 'Wenn Sie nicht arbeiten können: der Lohn',
        absaetze: [
          'Eine Zeit lang zahlt die Arbeitgeberin oder der Arbeitgeber den Lohn weiter, danach ein Taggeld, wenn es eines gibt.',
          '<strong>Bei Krankheit:</strong> Dauerte das Arbeitsverhältnis länger als drei Monate oder war es auf mehr als drei Monate angelegt, zahlt die Arbeitgeberseite den Lohn eine beschränkte Zeit weiter (OR Art. 324a Abs. 1 und 2). Im ersten Dienstjahr sind es drei Wochen, danach eine angemessen längere Zeit. Wie lange das ist, sagt nicht das Gesetz; es kommt auf die Praxis der Gerichte, den Arbeitsvertrag oder einen Gesamtarbeitsvertrag an. Durch schriftliche Abrede oder Gesamtarbeitsvertrag kann stattdessen eine Krankentaggeldversicherung gelten, wenn sie mindestens gleichwertig ist (OR Art. 324a Abs. 4). Vorgeschrieben ist eine solche Versicherung im Gesetz nicht (KVG Art. 1a Abs. 1, 67 Abs. 1). Ob Sie eine haben, steht im Arbeitsvertrag oder im Gesamtarbeitsvertrag.',
          '<strong>Bei einem Unfall:</strong> Die Unfallversicherung zahlt ein Taggeld ab dem dritten Tag nach dem Unfalltag (UVG Art. 16 Abs. 2), bei voller Arbeitsunfähigkeit 80 Prozent des versicherten Verdienstes, bei teilweiser entsprechend weniger (UVG Art. 17 Abs. 1). Massgebend ist der letzte Lohn vor dem Unfall, bis zu einer gesetzlichen Obergrenze (UVG Art. 15 Abs. 2 und 3). Wer arbeitslos ist, bekommt so viel wie von der Arbeitslosenkasse (UVG Art. 17 Abs. 2). Für die Wartezeit bis zum Taggeld zahlt die Arbeitgeberseite mindestens vier Fünftel des Lohns (OR Art. 324b Abs. 3). Liegt das Taggeld unter vier Fünfteln des Lohns, etwa wegen der Obergrenze, zahlt sie für die beschränkte Zeit wie bei Krankheit die Differenz (OR Art. 324b Abs. 1 und 2).',
          'Ist Ihr Kind, Ihre Partnerin, Ihr Partner oder ein anderes Familienmitglied krank, dürfen Sie für die nötige Betreuung bei vollem Lohn fehlen: bis drei Tage pro Fall und höchstens zehn Tage im Jahr (OR Art. 329h).',
          'Können Sie wegen Krankheit oder Unfall ohne eigenes Verschulden ganz oder teilweise nicht arbeiten, darf Ihnen die Arbeitgeberseite nach der Probezeit eine gewisse Zeit nicht kündigen: im ersten Dienstjahr 30 Tage, vom zweiten bis zum fünften 90 Tage, ab dem sechsten 180 Tage. Eine Kündigung in dieser Zeit gilt nicht; kam sie vorher, steht die Kündigungsfrist still und läuft danach weiter (OR Art. 336c Abs. 1 Bst. b und 2). Lassen Sie sich in diesem Fall beraten.',
          'Als arbeitsunfähig gilt, wer im bisherigen Beruf ganz oder teilweise keine zumutbare Arbeit mehr leisten kann. Dauert es lange, zählt auch, was in einem anderen Beruf zumutbar wäre (ATSG Art. 6). Ab wann Sie ein Arztzeugnis brauchen, regeln Arbeitsvertrag, Personalreglement oder Gesamtarbeitsvertrag.',
        ],
      },
      {
        id: 'iv',
        bild: `<ol class="zeit kern" role="list" aria-label="Eingliederung vor Rente">
          <li><span class="jahr">Früh anmelden</span><span class="was">mit dem Formular bei der IV-Stelle des Wohnkantons; eine Rente beginnt frühestens sechs Monate danach</span></li>
          <li><span class="jahr">Eingliederung</span><span class="was">Massnahmen, damit Sie im Arbeitsleben bleiben oder zurückkehren</span></li>
          <li><span class="jahr">Erst dann Rente</span><span class="was">wenn die Eingliederung nicht reicht</span></li>
        </ol>`,
        kurzAbsatz: 0,
        wege: ['ergaenzungsleistungen', 'sozialhilfe', 'was-steht-mir-zu'],
        titel: 'Wenn es länger dauert: die IV',
        absaetze: [
          'Melden Sie sich früh bei der IV an. Sie versucht zuerst, Sie im Arbeitsleben zu halten, und prüft eine Rente erst danach.',
          'Wer arbeitsunfähig ist oder es länger zu werden droht, kann sich bei der IV melden oder gemeldet werden (IVG Art. 3abis Abs. 2), auch von Angehörigen im gleichen Haushalt, der Arbeitgeberseite, der Ärztin oder dem Arzt, der Krankentaggeld- oder Unfallversicherung (IVG Art. 3b Abs. 2). Wer Sie meldet, muss Sie vorher informieren (IVG Art. 3b Abs. 3). <strong>Eine Meldung ersetzt Ihre eigene Anmeldung nicht.</strong> Leistungen der IV, auch eine Rente, gibt es erst, wenn Sie sich mit dem Formular bei der IV-Stelle anmelden. Eine Rente beginnt frühestens sechs Monate nach dieser Anmeldung (ATSG Art. 29 Abs. 1; IVG Art. 29 Abs. 1). Fordert die IV-Stelle Sie zur Anmeldung auf, melden Sie sich darum bald an; sonst können Leistungen gekürzt oder verweigert werden (IVG Art. 3c Abs. 6, 7b Abs. 2 Bst. a).',
          'Zuerst kommen Massnahmen, damit Sie Ihre Erwerbsfähigkeit wiederherstellen, erhalten oder verbessern können (IVG Art. 8 Abs. 1). Eine Rente gibt es erst, wenn das nicht reicht. Dazu müssen Sie ein Jahr lang ohne wesentlichen Unterbruch durchschnittlich zu mindestens 40 Prozent arbeitsunfähig gewesen sein und danach zu mindestens 40 Prozent invalid sein (IVG Art. 28 Abs. 1). Die Rente beginnt frühestens sechs Monate nach der Anmeldung, nicht nach der Meldung (IVG Art. 29 Abs. 1).',
          'Wie hoch die Rente ist, hängt vom Invaliditätsgrad ab (IVG Art. 28 Abs. 1 Bst. c, 28b Abs. 2 bis 4):<br>unter 40 Prozent: keine Rente;<br>40 bis 49 Prozent: eine Teilrente von 25 bis 47,5 Prozent einer ganzen Rente;<br>50 bis 69 Prozent: so viele Prozent einer ganzen Rente, wie der Invaliditätsgrad beträgt;<br>ab 70 Prozent: eine ganze Rente.',
          'Bevor die IV entscheidet, schickt sie einen Vorbescheid. Sind Sie nicht einverstanden, bringen Sie innert 30 Tagen Ihre Einwände vor (IVG Art. 57a Abs. 3). Gegen den Entscheid gibt es keine Einsprache: Sie erheben innert 30 Tagen direkt Beschwerde beim kantonalen Versicherungsgericht (IVG Art. 69 Abs. 1 Bst. a; ATSG Art. 60 Abs. 1). Das Verfahren vor dem Gericht kostet eine Gebühr; wer wenig Geld hat, kann eine unentgeltliche Vertretung beantragen (IVG Art. 69 Abs. 1bis; ATSG Art. 61).',
          'Daneben kann einiges mitlaufen. Nach einem Unfall kann die Unfallversicherung eine eigene Invalidenrente zahlen, ab einer Invalidität von 10 Prozent, wenn der Unfall vor dem Referenzalter geschah (UVG Art. 18 Abs. 1). Waren Sie in einer Pensionskasse versichert, zahlt diese Invalidenleistungen, wenn Sie im Sinn der IV zu mindestens 40 Prozent invalid sind und bei Beginn der Arbeitsunfähigkeit dort versichert waren (BVG Art. 23 Bst. a). Reicht das Einkommen nicht, kommen Ergänzungsleistungen zur IV, Prämienverbilligung und Sozialhilfe in Frage. Das sind Ansprüche, kein Entgegenkommen.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Ich habe mir beim Joggen das Knie verdreht, ohne zu stürzen. Zahlt die Unfallversicherung?',
        antwort:
          'Möglicherweise ja. Meniskus-, Band- und Sehnenrisse stehen auf der Liste in UVG Art. 6 Abs. 2, die die Unfallversicherung auch ohne Sturz übernimmt, sofern die Verletzung nicht vorwiegend auf Abnützung oder Erkrankung zurückgeht. Melden Sie es wie einen Unfall; entscheiden wird die Versicherung.',
      },
      {
        frage: 'Krankenkasse und Unfallversicherung schieben sich die Rechnung zu. Wer zahlt in der Zwischenzeit?',
        antwort:
          'Ist umstritten, ob die Kranken-, Unfall-, Militär- oder Invalidenversicherung zahlt, können Sie verlangen, dass die Krankenkasse die Behandlung vorläufig bezahlt, und ein Taggeld, falls Sie bei der Kasse eine Taggeldversicherung nach dem KVG haben (ATSG Art. 70 Abs. 1 und 2 Bst. a). Melden Sie sich dafür bei allen Versicherungen an, die in Frage kommen (ATSG Art. 70 Abs. 3).',
      },
      {
        frage: 'Ich arbeite weniger als 8 Stunden pro Woche. Bin ich in der Freizeit versichert?',
        antwort:
          'Nicht über die Stelle (UVV Art. 13 Abs. 1), sondern über die Krankenkasse (KVG Art. 1a Abs. 2 Bst. b). Die Unfalldeckung bei der Kasse ruhen lassen kann nur, wer nachweist, voll nach dem UVG versichert zu sein (KVG Art. 8 Abs. 1). Lassen Sie sie darum eingeschlossen.',
      },
      {
        frage: 'Was passiert mit der Unfallversicherung, wenn ich meine Stelle verliere?',
        antwort:
          'Sie endet nicht am letzten Arbeitstag, sondern mit dem 31. Tag nach dem Tag, an dem der Anspruch auf mindestens den halben Lohn aufhört (UVG Art. 3 Abs. 2). Mit einer besonderen Abrede lässt sie sich um bis zu sechs Monate verlängern (UVG Art. 3 Abs. 3). Beziehen Sie danach Arbeitslosenentschädigung, sind Sie bei der Suva versichert. Sonst deckt die Krankenkasse Unfälle von selbst wieder (KVG Art. 8 Abs. 2). Melden müssen Sie es ihr trotzdem; wer das nicht tut, von dem kann sie den Prämienanteil samt Verzugszins nachfordern (KVG Art. 10 Abs. 1 und 2).',
      },
      {
        frage: 'Was zahlt die Grundversicherung, wenn ich im Ausland krank werde?',
        antwort:
          'Wird bei einem vorübergehenden Aufenthalt im Ausland eine Behandlung nötig und ist die Rückreise nicht angemessen, übernimmt die Grundversicherung sie, aber höchstens bis zum Doppelten dessen, was sie in der Schweiz bezahlen würde (KVG Art. 34 Abs. 2; KVV Art. 36 Abs. 2 und 4). Für die EU- und EFTA-Staaten gelten zusätzlich besondere Regeln zwischen den Staaten (KVV Art. 36 Abs. 5). Franchise und Selbstbehalt gelten auch im Ausland. Gerade in Ländern mit hohen Arztpreisen kann das zu wenig sein; den Rest kann eine Reiseversicherung decken. Reisen Sie eigens für eine Behandlung ins Ausland, gilt das nicht als Notfall.',
      },
      {
        frage: 'Jemand anderes hat den Unfall verursacht. Muss ich mich selbst mit der Gegenseite streiten?',
        antwort:
          'Für das, was Ihre Versicherung bezahlt, nicht. Sie zahlt trotzdem und fordert das Geld danach selbst bei der verantwortlichen Person oder deren Versicherung zurück; bis zur Höhe ihrer Leistungen gehen Ihre Ansprüche auf sie über (ATSG Art. 72 Abs. 1). Was darüber hinausgeht, etwa Ihre eigene Kostenbeteiligung, ein Sachschaden oder eine Genugtuung, müssen Sie selbst geltend machen; lassen Sie sich dazu beraten.',
      },
      {
        frage: 'Ich habe mich in der Freizeit leichtsinnig verletzt. Zahlt die Unfallversicherung trotzdem?',
        antwort:
          'Die Behandlung zahlt sie. Haben Sie einen Unfall in der Freizeit grobfahrlässig verursacht, kürzt sie die Taggelder der ersten zwei Jahre; wer für Angehörige sorgt, verliert höchstens die Hälfte (UVG Art. 37 Abs. 2). Bei einem Wagnis, also wenn Sie sich ohne vernünftige Vorkehren einer besonders grossen Gefahr aussetzen, kürzt sie die Geldleistungen wie Taggeld und Rente um die Hälfte und verweigert sie in besonders schweren Fällen (UVG Art. 39; UVV Art. 50). Rettungen von Menschen sind davon ausgenommen. Im Zweifel fragen Sie die Versicherung.',
      },
      {
        frage: 'Wer hilft mir beim IV-Verfahren?',
        antwort:
          'Die IV-Stelle Ihres Wohnkantons gibt Auskunft. Beratungsstellen für Menschen mit Behinderung, etwa Pro Infirmis, beraten ebenfalls; fragen Sie dort nach den Kosten und ob sie beim Schreiben von Einwänden helfen.',
      },
    ],
    quellen: ['ahvMerkblattUvg', 'ahvMerkblattIvRente', 'bsvIV'],
    hintergrund: ['krankenkasse', 'kantonsatlas'],
  },

  // ─── Schulden, Mahnung und Betreibung ─────────────────────────────────────
  // Konzept, Quellen und Prüfvermerke: docs/entscheide/erklaerseite-schulden-2026-12.md. Gebaut auf das Ja von
  // Stebler Studios vom 06.12.2026 («Ja, mit Vorschlägen»): Adresse /schulden/, Teil «Wenn Ihnen jemand Geld
  // schuldet» drin, Privatkonkurs genannt ohne Empfehlung, nur Deutsch freigegeben, KEIN Prozentsatz (der
  // Verzugszins steht in der App, Rahmen «keine Sätze»).
  //
  // Belegt an den fachgeprüften App-Texten `mahnung`, `betreibung`, `betreibungsAuszug`, `selbstMahnen`
  // (de.js, geprüft September 2026) und am Wortlaut auf Fedlex: SchKG Fassung 1.1.2026, OR 1.10.2026,
  // KVG 1.7.2026, DBG 2.9.2026, StGB 1.11.2026 (Fach- und Rechtsprüfung 30.11.2026). Neu gegenüber der App,
  // darum besonders zu prüfen: SchKG Art. 8a Abs. 3 Bst. d (Wortlaut), 17, 33 Abs. 4, 56, 63, 67, 75, 85,
  // 85a, 86, 93 Abs. 2 und 4, 115, 149a Abs. 2–3, 191, 265 Abs. 2, 333; OR Art. 135 Ziff. 2.
  //
  // 🛑 Ablaufdatum: Das Parlament hat am 19.06.2026 zwei SchKG-Änderungen beschlossen (BBl, eli/fga/2026/1767
  // «Schweizweite Betreibungsauskunft …» und 1768 «Sanierungsverfahren für natürliche Personen»,
  // Referendumsfrist bis 8.10.2026). Ein Inkrafttreten war am 06.12.2026 auf Fedlex nicht eingetragen («Der Bundesrat bestimmt das
  // Inkrafttreten»); Fedlex führt aber schon eine SchKG-Fassung ab 1.1.2029. Sobald das Datum feststeht, neu lesen:
  // «zahlungsbefehl» (1767 ändert Art. 72 und 74 Abs. 1, Rechtsvorschlag auch elektronisch), «register» (1767),
  // «verlustschein», FAQ 5 und FAQ 6 (1768 ändert u. a. Art. 25, 81 Abs. 1, 191 Abs. 2). Erklärseiten kennen kein
  // `pruefenBis` wie die Hintergrundseiten; der Merker steht darum hier und im Konzept.
  {
    pfad: 'schulden',
    bundesrecht: true,
    titel: 'Schulden und Betreibung: was die Stufen bedeuten',
    beschreibung:
      'Was eine Mahnung bedeutet, was ein Zahlungsbefehl ist, welche Frist zählt, was bei einer Pfändung bleibt und wo es Hilfe gibt. Eine Einordnung ohne Beträge.',
    brotkrume: 'Schulden und Betreibung',
    vorspann:
      'Eine offene Rechnung führt in der Schweiz nicht von heute auf morgen zur Betreibung. Es gibt Stufen: meist zuerst die Rechnung und eine Mahnung, erst danach vielleicht eine Betreibung beim Betreibungsamt. Auf jeder Stufe gibt es Wege, und die meisten bleiben offen, wenn Sie reagieren. Geregelt ist das im Obligationenrecht (OR) und im Bundesgesetz über Schuldbetreibung und Konkurs (SchKG); beide gelten in der ganzen Schweiz.',
    schichten: true,
    // Eigener Satz unter den Quellen statt quellenLeiseOhneSkos (Rechtsprüfung 30.11.2026): hier stehen Medien
    // und ein Fachverband neben einer Behörde.
    quellenHinweis:
      'Maloja Plana steht mit diesen Stellen in keiner Verbindung. Die Verlinkung bedeutet keine Zusammenarbeit und keine Billigung. Nicht alle davon sind Behörden: K-Tipp und SRF sind Medien, Schuldenberatung Schweiz ist ein Verband von Fachstellen. Deren Einschätzungen sind keine amtliche Auskunft.',
    abschnitte: [
      {
        id: 'mahnung',
        bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Nach der Mahnung kommt von selbst das Betreibungsamt.</span><span class="richtig"><span class="sr-only">Richtig: </span>Das Betreibungsamt wird nur tätig, wenn die Gläubigerseite eine Betreibung verlangt.</span></li>
        </ul>`,
        kurzAbsatz: 0,
        titel: 'Die Mahnung: eine Erinnerung, noch keine Betreibung',
        absaetze: [
          'Eine Mahnung ist eine Erinnerung und setzt in Verzug, ist aber noch keine Betreibung. Eine Betreibung beginnt erst mit dem Zahlungsbefehl des Betreibungsamts (SchKG Art. 38 Abs. 2).',
          'Ist eine Rechnung fällig, setzt die Mahnung Sie in Verzug; war ein fester Zahltag vereinbart, sind Sie schon nach Ablauf dieses Tages in Verzug (OR Art. 102). Ab dann darf die Gläubigerseite Verzugszins verlangen (OR Art. 104). Die Zahlungsfrist auf der Mahnung setzt die Gläubigerseite, nicht das Gesetz. Wer sich innerhalb dieser Frist meldet, hält die meisten Wege offen.',
          'Prüfen Sie Betrag, Rechnungsnummer und Leistung. Haben Sie schon bezahlt, schicken Sie den Beleg; ist etwas falsch, bestreiten Sie die Forderung schriftlich. Eine Mahnung ist vor einer Betreibung nicht vorgeschrieben: Das Betreibungsbegehren braucht nur die gesetzlichen Angaben (SchKG Art. 67). Die Krankenkasse muss aber zuerst mahnen (KVG Art. 64a Abs. 1 und 2).',
        ],
      },
      {
        id: 'kosten',
        bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Mahngebühren muss man immer bezahlen.</span><span class="richtig"><span class="sr-only">Richtig: </span>Das Obligationenrecht sieht keine Mahngebühr vor; geschuldet ist sie in der Regel nur, wenn sie vorher vereinbart wurde.</span></li>
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Eine alte Rechnung verfällt von selbst.</span><span class="richtig"><span class="sr-only">Richtig: </span>Auf die Verjährung müssen Sie sich selbst berufen.</span></li>
        </ul>`,
        kurzAbsatz: 0,
        titel: 'Was dazukommen darf und was nicht',
        absaetze: [
          'Erlaubt ist der Verzugszins, aber kein Verzugszins auf Verzugszinsen (OR Art. 104, 105 Abs. 3). Eine Mahngebühr sieht das Obligationenrecht nicht vor; geschuldet ist sie in der Regel nur, wenn sie vorher vereinbart wurde.',
          'Nach K-Tipp und SRF Kassensturz gilt das auch für Inkassogebühren. Einen weiteren Schaden müsste die Gläubigerseite belegen (OR Art. 106); im Streitfall entscheidet ein Gericht. Meldet sich ein Inkassobüro, lohnt es sich, nach einer Vollmacht oder einer Abtretungserklärung zu fragen. Vertritt ein Inkassobüro die Gläubigerseite vor dem Betreibungsamt, dürfen die Kosten dieser Vertretung nicht Ihnen überbunden werden (SchKG Art. 27 Abs. 2).',
          'Private Forderungen verjähren meist nach zehn Jahren, Mietzinse sowie Handwerker- und Arztrechnungen nach fünf (OR Art. 127, 128). Die Verjährung müssen Sie selbst geltend machen (OR Art. 142). Eine Abschlagszahlung, eine Anerkennung oder eine Betreibung lässt sie neu beginnen (OR Art. 135); nach einer schriftlichen Schuldanerkennung beträgt die neue Frist immer zehn Jahre (OR Art. 137 Abs. 2). Steuern und Ausstände bei der Krankenkasse folgen eigenen Regeln.',
        ],
      },
      {
        id: 'feste-regeln',
        bild: `<div class="kern">
          <p class="unter" id="zuerst">Hier gelten Fristen und Folgen, die das Gesetz festlegt:</p>
          <ul class="chips" role="list" aria-labelledby="zuerst">
            <li>Miete</li><li>Krankenkasse</li><li>Steuern</li><li>Bussen</li>
          </ul>
        </div>`,
        kurzAbsatz: 0,
        wege: ['krankenkasse', 'steuern'],
        titel: 'Miete, Krankenkasse, Steuern, Bussen: hier gelten feste Regeln',
        absaetze: [
          'Bei Miete, Krankenkasse, Steuern und Bussen legt das Gesetz eigene Fristen und Folgen fest. Diese Rechnungen lohnt es sich darum zuerst anzuschauen.',
          'Miete: Ist der Mietzins im Rückstand, kann die Vermieterschaft schriftlich eine Zahlungsfrist setzen und die Kündigung androhen; bei Wohn- und Geschäftsräumen beträgt die Frist mindestens dreissig Tage (OR Art. 257d). Krankenkasse: Nach Mahnung und Zahlungsaufforderung mit Nachfrist muss die Kasse betreiben. Solange Ausstände offen sind, können Sie die Kasse in der Regel nicht wechseln (KVG Art. 64a).',
          'Steuern: Bei der direkten Bundessteuer kann die Bezugsbehörde bei erheblicher Härte mehr Zeit oder Raten bewilligen. Ein Gesuch um Erlass wird nur behandelt, wenn es vor der Zustellung eines Zahlungsbefehls eingereicht wird (DBG Art. 166, 167). Für Kantons- und Gemeindesteuern gilt kantonales Recht. Bussen: Die Behörde kann Raten anordnen und auf Gesuch mehr Zeit geben; auf Gesuch ist auch gemeinnützige Arbeit möglich. Wird eine Busse schuldhaft nicht bezahlt, tritt eine Ersatzfreiheitsstrafe an ihre Stelle (StGB Art. 35, 79a, 106). Für Ordnungsbussen gelten eigene Regeln.',
        ],
      },
      {
        id: 'zahlungsbefehl',
        bild: `<ol class="zeit kern" role="list" aria-label="Die Fristen nach dem Zahlungsbefehl">
          <li><span class="jahr">Zustellung</span><span class="sr-only">: </span><span class="was">das Datum steht auf dem Zahlungsbefehl</span></li>
          <li><span class="jahr">Innert zehn Tagen</span><span class="sr-only">: </span><span class="was">Rechtsvorschlag möglich, mündlich oder schriftlich, ohne Begründung</span></li>
          <li><span class="jahr">Frühestens nach zwanzig Tagen</span><span class="sr-only">: </span><span class="was">ohne Rechtsvorschlag kann die Gläubigerseite die Fortsetzung verlangen</span></li>
        </ol>`,
        kurzAbsatz: 0,
        titel: 'Der Zahlungsbefehl: zehn Tage für den Rechtsvorschlag',
        absaetze: [
          'Ein Zahlungsbefehl ist noch kein Urteil und kein Eintrag ins Strafregister. Erheben Sie innert zehn Tagen keinen Rechtsvorschlag, kann die Gläubigerseite frühestens zwanzig Tage nach der Zustellung die Fortsetzung der Betreibung verlangen, meist die Pfändung (SchKG Art. 74, 88). Sind Sie unsicher, fragen Sie innert der zehn Tage eine Schuldenberatung.',
          'Den Rechtsvorschlag erheben Sie beim Betreibungsamt, mündlich oder schriftlich, innert zehn Tagen ab Zustellung (SchKG Art. 74 Abs. 1). Er braucht keine Begründung (Art. 75 Abs. 1). Sie können ihn auch sofort gegenüber der Person erklären, die den Zahlungsbefehl überbringt. Bestreiten Sie nur einen Teil, nennen Sie den bestrittenen Betrag (Art. 74 Abs. 2). Die Betreibungsferien halten die Frist nicht an. Endet die Frist in den Betreibungsferien, verlängert sie sich bis zum dritten Tag danach; Samstage, Sonntage und Feiertage zählen nicht mit (Art. 56, 63). Für Wechselschulden gelten eigene, kürzere Regeln. Sie können den Rechtsvorschlag auch gleich zu Beginn der Frist erheben.',
          'Nach einem Rechtsvorschlag muss die Gläubigerseite ein Gericht anrufen oder, bei Behörden und der Krankenkasse, eine Verfügung erlassen, um die Betreibung weiterzuführen (Art. 79 bis 82). Stimmt die Forderung am Ende, tragen Sie die Betreibungskosten und allenfalls auch Prozesskosten (Art. 68, ZPO Art. 106).',
        ],
      },
      {
        id: 'register',
        bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Eine Betreibung steht im Strafregister.</span><span class="richtig"><span class="sr-only">Richtig: </span>Die Betreibung steht im Betreibungsregister; einsehen kann es nur, wer ein Interesse glaubhaft macht.</span></li>
        </ul>`,
        kurzAbsatz: 0,
        titel: 'Im Register: wer die Betreibung sieht und wie lange',
        absaetze: [
          'Eine Betreibung steht im Betreibungsregister, nicht im Strafregister. Einsehen kann es nur, wer ein Interesse glaubhaft macht, etwa vor dem Abschluss eines Mietvertrags (SchKG Art. 8a Abs. 1 und 2).',
          'Dritte sehen eine Betreibung bis fünf Jahre nach Abschluss des Verfahrens (Art. 8a Abs. 4). Nicht gezeigt wird sie, wenn sie nichtig ist oder aufgehoben wurde, wenn Sie eine Rückforderungsklage gewonnen haben oder wenn die Gläubigerseite sie zurückgezogen hat (Art. 8a Abs. 3 Bst. a bis c). Wer bezahlt, kann um den Rückzug bitten; ob sie zurückzieht, entscheidet die Gläubigerseite.',
          'Haben Sie Rechtsvorschlag erhoben, können Sie frühestens drei Monate nach der Zustellung verlangen, dass Dritte die Betreibung nicht mehr sehen. Das Amt setzt der Gläubigerseite dann zwanzig Tage für den Nachweis, dass sie ein Verfahren zur Beseitigung des Rechtsvorschlags eingeleitet hat. Bringt sie den Nachweis, bleibt die Betreibung sichtbar. Sie wird auch wieder sichtbar, wenn der Nachweis später kommt oder die Betreibung weitergeht (Art. 8a Abs. 3 Bst. d). Das Parlament hat eine schweizweite Betreibungsauskunft beschlossen; sie ist noch nicht in Kraft.',
        ],
      },
      {
        id: 'pfaendung',
        bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Bei einer Pfändung kann alles genommen werden.</span><span class="richtig"><span class="sr-only">Richtig: </span>Was zum Leben unbedingt nötig ist, bleibt; Sozialhilfe, AHV- und IV-Renten und Ergänzungsleistungen sind unpfändbar.</span></li>
        </ul>`,
        kurzAbsatz: 0,
        wege: ['sozialhilfe', 'ergaenzungsleistungen'],
        titel: 'Pfändung und Existenzminimum: was Ihnen bleibt',
        absaetze: [
          'Bei einer Lohnpfändung bleibt, was Sie und Ihre Familie unbedingt brauchen: das betreibungsrechtliche Existenzminimum (SchKG Art. 93 Abs. 1). Erspartes dagegen kann gepfändet werden.',
          'Unpfändbar sind unter anderem unentbehrliche Gegenstände des persönlichen Gebrauchs, Unterstützungen der Sozialhilfe, Renten der AHV und IV sowie Ergänzungsleistungen (SchKG Art. 92). Das Existenzminimum legt das Betreibungsamt fest; es ist nicht dieselbe Zahl wie der Grundbedarf der Sozialhilfe.',
          'Lohn wird höchstens ein Jahr lang gepfändet (Art. 93 Abs. 2). Auf Ihren Antrag lässt das Amt während der Pfändung zusätzlich den Betrag für die laufenden Prämien und Kostenbeteiligungen der Grundversicherung vom Lohn an das Amt überweisen und bezahlt damit die Krankenkasse direkt, soweit diese Beträge zum Existenzminimum gehören (Art. 93 Abs. 4).',
        ],
      },
      {
        id: 'verlustschein',
        bild: `<ol class="zeit kern" role="list" aria-label="Nach der Pfändung">
          <li><span class="jahr">Pfändung</span><span class="sr-only">: </span><span class="was">reicht das Gepfändete nicht, bleibt ein Rest offen</span></li>
          <li><span class="jahr">Verlustschein</span><span class="sr-only">: </span><span class="was">die Forderung bleibt, ohne Zins</span></li>
          <li><span class="jahr">Wege hinaus</span><span class="sr-only">: </span><span class="was">Beratung, Schuldenbereinigung, Privatkonkurs; ein Privatkonkurs löscht die Schulden nicht</span></li>
        </ol>`,
        kurzAbsatz: 0,
        wege: ['sozialhilfe'],
        titel: 'Der Verlustschein, und wie es weitergeht',
        absaetze: [
          'Reicht das Gepfändete nicht, erhält die Gläubigerseite einen Verlustschein. Die Forderung daraus verjährt zwanzig Jahre nach der Ausstellung, Zinsen sind darauf nicht geschuldet (SchKG Art. 149 Abs. 4, 149a Abs. 1). Auch ein Privatkonkurs löscht die Schulden nicht (Art. 265 Abs. 2). Lassen Sie sich vor jedem Schritt von einer Schuldenberatung beraten.',
          'War gar nichts pfändbar, gilt die Pfändungsurkunde selbst als Verlustschein; reichte das Gepfändete nicht ganz, gilt sie als provisorischer Verlustschein (Art. 115). Wird die Forderung beim Betreibungsamt bezahlt, das den Verlustschein ausgestellt hat, wird der Eintrag gelöscht (Art. 149a Abs. 2 und 3).',
          'Neben der Beratung gibt es zwei Wege über das Gericht: die einvernehmliche private Schuldenbereinigung beim Nachlassgericht (Art. 333) und die Insolvenzerklärung, den Privatkonkurs. Das Gericht eröffnet ihn nur, wenn keine Aussicht auf eine Schuldenbereinigung besteht, und es kann einen Kostenvorschuss verlangen (Art. 191, 194 Abs. 1, 169). Ein Privatkonkurs löscht die Schulden nicht: Aus den Verlustscheinen kann wieder betrieben werden, sobald neues Vermögen da ist (Art. 265 Abs. 2). Das Parlament hat ein Sanierungsverfahren für Privatpersonen beschlossen; es ist noch nicht in Kraft.',
        ],
      },
      {
        id: 'selbst-mahnen',
        bild: `<ol class="zeit kern" role="list" aria-label="Die drei Schritte">
          <li><span class="jahr">Erinnern</span><span class="sr-only">: </span><span class="was">freundlich, mit einer klaren Frist</span></li>
          <li><span class="jahr">Mahnen</span><span class="sr-only">: </span><span class="was">so, dass Sie den Versand belegen können</span></li>
          <li><span class="jahr">Betreiben</span><span class="sr-only">: </span><span class="was">beim Betreibungsamt am Wohnsitz der anderen Person</span></li>
        </ol>`,
        kurzAbsatz: 0,
        titel: 'Wenn Ihnen jemand Geld schuldet',
        absaetze: [
          'Schuldet Ihnen jemand Geld, setzt eine Mahnung die Person in Verzug, sofern die Forderung fällig ist (OR Art. 102 Abs. 1). Beginnen Sie freundlich, setzen Sie eine klare Frist und schicken Sie die Mahnung so, dass Sie den Versand belegen können.',
          'Eine Betreibung verlangen Sie mit dem Betreibungsbegehren beim Betreibungsamt am Wohnsitz der schuldenden Person, schriftlich oder mündlich (SchKG Art. 46 Abs. 1, 67). Die Kosten schiessen Sie vor; stimmt die Forderung, trägt sie am Ende die schuldende Person (Art. 68 Abs. 1). Das zuständige Amt finden Sie über den Betreibungsschalter des Bundesamts für Justiz.',
          'Erhebt die schuldende Person Rechtsvorschlag, braucht es für die Fortsetzung eine Rechtsöffnung beim Gericht oder eine Klage (Art. 79 bis 82). Eine Betreibung belastet auch die schuldende Person; oft lohnt sich vorher ein Gespräch.',
        ],
      },
    ],
    faq: [
      {
        frage: 'Steht eine Betreibung im Strafregister?',
        antwort:
          'Nein. Die Betreibung steht im Betreibungsregister. Dritte sehen sie nur, wenn sie ein Interesse glaubhaft machen, und höchstens bis fünf Jahre nach Abschluss des Verfahrens; Gerichte und Verwaltungsbehörden können auch danach noch Auszüge verlangen (SchKG Art. 8a).',
      },
      {
        frage: 'Muss ich Mahngebühren bezahlen?',
        antwort:
          'Das Obligationenrecht sieht keine Mahngebühr vor. Nach K-Tipp und SRF Kassensturz sind Gebühren in der Regel nur geschuldet, wenn sie vorher vereinbart wurden. Einen weiteren Schaden müsste die Gläubigerseite belegen (OR Art. 106). Im Streitfall entscheidet ein Gericht.',
      },
      {
        frage: 'Ich habe die zehn Tage verpasst. Was ist noch möglich?',
        antwort:
          'Die Gläubigerseite kann nun die Fortsetzung verlangen; darum lohnt es sich, rasch nachzufragen. Eine Wiederherstellung der Frist gibt es nur bei einem unverschuldeten Hindernis, mit begründetem Gesuch an die Aufsichtsbehörde oder das Gericht, innert derselben Frist ab Wegfall des Hindernisses (SchKG Art. 33 Abs. 4). Es bleiben andere Wege: die Aufhebung oder Einstellung beim Gericht, wenn Sie mit Urkunden belegen, dass die Schuld samt Zinsen und Kosten bezahlt oder gestundet ist (Art. 85), die Feststellungsklage (Art. 85a) und die Rückforderung einer bezahlten Nichtschuld innert eines Jahres (Art. 86). Fragen Sie rasch bei einer Schuldenberatung nach.',
      },
      {
        frage: 'Kann mir der ganze Lohn gepfändet werden?',
        antwort:
          'Nein. Gepfändet wird nur, was über dem Existenzminimum liegt, das das Betreibungsamt festlegt, und jede Lohnpfändung dauert höchstens ein Jahr (SchKG Art. 93 Abs. 1 und 2). Eine neue Betreibung kann eine neue Pfändung bringen.',
      },
      {
        frage: 'Kann mich jemand betreiben, obwohl ich nichts schulde?',
        antwort:
          'Ja, das ist möglich: Eine Betreibung verlangen kann jede Person. Die betreibende Person muss dem Betreibungsamt die Forderungsurkunde oder den Grund der Forderung angeben (SchKG Art. 67 Abs. 1 Ziff. 4). Ob die Forderung besteht, entscheidet erst ein Gericht oder, bei Behörden und der Krankenkasse, eine Verfügung, wenn Sie Rechtsvorschlag erheben (Art. 79 bis 84). Darum ist der Rechtsvorschlag innert zehn Tagen wichtig. Nach dem Rechtsvorschlag können Sie unter Umständen verlangen, dass Dritte die Betreibung nicht mehr sehen (Art. 8a Abs. 3 Bst. d). Gegen Verfügungen des Betreibungsamts gibt es die Beschwerde an die Aufsichtsbehörde innert zehn Tagen (Art. 17 Abs. 2). Eine nichtige Betreibung stellt die Aufsichtsbehörde auch ohne Beschwerde fest (Art. 22 Abs. 1).',
      },
      {
        frage: 'Wo finde ich eine Schuldenberatung, und was kostet sie?',
        antwort:
          'Fachstellen in Ihrer Region nennt Schuldenberatung Schweiz, der Verband der Fachstellen. Was eine Beratung kostet, sagt die Stelle. Das Parlament hat beschlossen, dass die Kantone künftig dafür sorgen, dass sich zahlungsunfähige Personen kostenlos beraten lassen können, wenn es um ein Sanierungs- oder Schuldenbereinigungsverfahren geht; diese Regel im neuen SchKG Art. 25 ist noch nicht in Kraft.',
      },
    ],
    quellen: ['fedlexSchkg', 'fedlexOr', 'betreibungsschalter', 'schuldenFachstellen', 'ktippMahngebuehren', 'srfInkasso'],
    hintergrund: ['kantonsatlas'],
  },

  // ─── Kinder und Geld ──────────────────────────────────────────────────────
  // Kandidat «Familie und Geld» aus der Landkarte (docs/entscheide/app-ueberblick-2026-11.md), Konzept und
  // Entscheide Stebler Studios 06./07.12.2026: docs/entscheide/erklaerseite-familie-2026-12.md. Zuschnitt eng
  // (ohne Heirat), Adresse /familie/, Adoption als eigener Teil, feste Werte aus dem Gesetz im Text, dazu die
  // Mindestansätze der Familienzulagen mit Stand und Prüfdatum (Feld `betraege`).
  //
  // Am Fedlex-Wortlaut gelesen 30.11.2026 (EOG 1.6.2026, FamZG 1.1.2026, ZGB 1.7.2026, OR 1.10.2026,
  // KVG 1.7.2026, DBG 2.9.2026), Fachprüfung swiss-precision-pruefer 30.11.2026 eingearbeitet:
  // EOG Art. 16b, 16c, 16d, 16e, 16f, 16i, 16j, 16k, 16t Abs. 1 und 5, 16u, 16v Abs. 2, 16w;
  // FamZG Art. 3, 5, 6, 7, 13, 15 Abs. 2, 19; KVG Art. 3, 5; ZGB Art. 255a, 260, 264, 264a, 264c, 276, 285,
  // 287, 289, 290, 293; OR Art. 329f, 329g, 329j, 336c; DBG Art. 23 Bst. f, 33, 35. Aus fachgeprüften
  // App-Texten (kind.*, adoption.*), nicht im Wortlaut gelesen: EOV Art. 29, ATSG Art. 24, AdoV Art. 4.
  // Mindestansätze FamZG Art. 5 Abs. 1 und 2 (Verordnung vom 28.08.2024, AS 2024 493, seit 1.1.2025);
  // auf Fedlex am 07.12.2026 keine Fassung ab 1.1.2027 (SPARQL, eli/cc/2008/51) — die Beträge gelten weiter.
  {
    pfad: 'familie',
    titel: 'Kinder und Geld: was Familien zusteht',
    beschreibung:
      'Welche Zulagen und Entschädigungen es rund um ein Kind gibt, wer sie beantragt und was gilt, wenn Unterhalt nicht bezahlt wird.',
    brotkrume: 'Kinder und Geld',
    vorspann:
      'Ein Kind bringt Ansprüche mit sich, die nicht von selbst kommen. Manches regelt der Bund für alle gleich, etwa den Erwerbsersatz nach der Geburt. Anderes legen die Kantone fest, etwa wie hoch die Familienzulagen sind und ob sie Alimente vorschiessen. Diese Seite ordnet, was es gibt und wer es anstossen muss.',
    schichten: true,
    // Benannte Ausnahme von der Regel «keine Beträge» (Entscheid Stebler Studios 07.12.2026, «Mit Betrag und
    // Prüftermin»): nur diese Textstellen und die Stand-Zeile. Nach `pruefenBis` wird oeffentlicheSeiten.test.js
    // rot: dann FamZG Art. 5 auf Fedlex lesen, Text und `stand` nachführen, `pruefenBis` neu setzen.
    betraege: {
      stand: 'gültig seit 1. Januar 2025, geprüft am 7. Dezember 2026',
      pruefenBis: '2027-12-15',
      texte: ['mindestens 215 Franken', 'mindestens 268 Franken'],
    },
    abschnitte: [
      {
        id: 'geburt',
        bild: `<ol class="zeit kern" role="list" aria-label="Urlaub und Erwerbsersatz nach der Geburt">
          <li><span class="jahr">Mutter</span><span class="was">14 Wochen ab der Geburt</span></li>
          <li><span class="jahr">Anderer Elternteil</span><span class="was">2 Wochen, innert sechs Monaten nach der Geburt</span></li>
          <li><span class="jahr">Taggeld</span><span class="was">80 Prozent des bisherigen Einkommens, bis zu einem Höchstbetrag</span></li>
        </ol>`,
        kurzAbsatz: 0,
        titel: 'Nach der Geburt: Urlaub und Erwerbsersatz',
        absaetze: [
          'Nach der Geburt haben Mütter Anspruch auf 14 Wochen Mutterschaftsurlaub (OR Art. 329f) und erhalten während 98 Tagen ein Taggeld der Erwerbsersatzordnung (EO). Es beträgt 80 Prozent des durchschnittlichen Einkommens vor der Geburt, bis zu einem Höchstbetrag (EOG Art. 16c, 16e, 16f). Vorausgesetzt ist, dass die Mutter in den neun Monaten vor der Geburt obligatorisch in der AHV versichert war, davon mindestens fünf Monate erwerbstätig, und bei der Geburt angestellt oder selbständig ist oder im Betrieb des Ehepartners gegen Barlohn mitarbeitet (EOG Art. 16b). Auch eine Mutter, die bei der Geburt arbeitslos ist, kann Anspruch haben (EOV Art. 29).',
          'Der andere Elternteil hat Anspruch auf zwei Wochen Urlaub und höchstens 14 Taggelder, zu beziehen innert sechs Monaten ab der Geburt (OR Art. 329g; EOG Art. 16i, 16j, 16k). Das gilt für den Vater, auch wenn er das Kind erst innert sechs Monaten nach der Geburt anerkennt, und für die Ehefrau der Mutter, wenn sie bei der Geburt rechtlich Elternteil ist; das ist sie, wenn das Kind durch eine Samenspende nach dem Fortpflanzungsmedizingesetz gezeugt wurde (ZGB Art. 255a).',
          'Während der Schwangerschaft und in den 16 Wochen nach der Geburt darf der Arbeitgeber nicht kündigen, aber erst nach Ablauf der Probezeit (OR Art. 336c). Den Antrag auf Erwerbsersatz stellen Sie bei der Ausgleichskasse, in der Regel über den Arbeitgeber.',
        ],
      },
      {
        id: 'zulagen',
        bild: `<div class="kern">
          <p class="unter" id="zulagen-arten">Familienzulagen pro Kind:</p>
          <ul class="chips" role="list" aria-labelledby="zulagen-arten">
            <li>Kinderzulage</li><li>Ausbildungszulage</li><li>in manchen Kantonen Geburts- oder Adoptionszulage</li>
          </ul>
          <p class="unter">Sie kommen nicht von selbst: beantragen über den Arbeitgeber oder die Ausgleichskasse.</p>
        </div>`,
        kurzAbsatz: 0,
        wege: ['kantonsatlas'],
        titel: 'Familienzulagen: pro Kind, über den Arbeitgeber',
        absaetze: [
          'Für jedes Kind gibt es eine Kinderzulage, vom Geburtsmonat bis zum Ende des Monats, in dem das Kind 16 wird. Danach folgt die Ausbildungszulage, solange es in Ausbildung ist, längstens bis zum Ende des Monats, in dem es 25 wird (FamZG Art. 3). Der Bund schreibt für die Kinderzulage mindestens 215 Franken und für die Ausbildungszulage mindestens 268 Franken im Monat vor; die Kantone dürfen mehr zahlen und zusätzlich Geburts- und Adoptionszulagen vorsehen (FamZG Art. 3, 5). Was Ihr Kanton zahlt, zeigt der Kantonsatlas.',
          'Anspruch haben Angestellte und Selbständige; bei Angestellten zahlt in der Regel der Arbeitgeber die Zulage mit dem Lohn aus (FamZG Art. 13, 15). Wer nur wenig verdient, etwa mit einem kleinen Teilzeitpensum, gilt dabei als nichterwerbstätig (FamZG Art. 13 Abs. 3, Art. 19). Auch Nichterwerbstätige haben Anspruch, wenn ihr steuerbares Einkommen eine Grenze nicht übersteigt und sie keine Ergänzungsleistungen beziehen (FamZG Art. 19).',
          'Für dasselbe Kind gibt es nur eine Zulage derselben Art. Haben beide Eltern Anspruch, legt das Gesetz fest, wer sie erhält, zuerst die erwerbstätige Person (FamZG Art. 6, 7). Verpasste Zulagen lassen sich bis fünf Jahre zurück nachfordern (ATSG Art. 24).',
        ],
      },
      {
        id: 'versichern',
        bild: `<ol class="zeit kern" role="list" aria-label="Das Kind versichern">
          <li><span class="jahr">Innert drei Monaten</span><span class="was">bei einer Krankenkasse anmelden: Die Deckung gilt dann ab der Geburt</span></li>
          <li><span class="jahr">Später</span><span class="was">Deckung erst ab der Anmeldung, allenfalls mit Prämienzuschlag</span></li>
        </ol>`,
        kurzAbsatz: 0,
        wege: ['krankenkasse', 'praemienverbilligung', 'steuern'],
        titel: 'Das Kind versichern, die Betreuung abziehen',
        absaetze: [
          'Melden Sie das Kind innert drei Monaten nach der Geburt bei einer Krankenkasse an; dann gilt die Deckung ab der Geburt. Wer später anmeldet, ist erst ab der Anmeldung versichert, und bei einer Verspätung ohne entschuldbaren Grund schulden die Eltern einen Prämienzuschlag (KVG Art. 3, 5).',
          'Für Kinder verbilligen die Kantone die Prämien bei unteren und mittleren Einkommen besonders stark; mehr dazu auf der Seite zur Prämienverbilligung.',
          'Bei den Steuern gibt es einen Abzug für jedes Kind (DBG Art. 35). Dazu lassen sich die Kosten abziehen, wenn Dritte ein Kind unter 14 Jahren betreuen, etwa eine Kita oder eine Tagesfamilie, und die Betreuung wegen Arbeit, Ausbildung oder Erwerbsunfähigkeit nötig ist; das Kind muss im selben Haushalt leben (DBG Art. 33 Abs. 3). Die Kantone haben eigene Abzüge; wie hoch der Abzug für die Betreuung ist, zeigt der Kantonsatlas.',
        ],
      },
      {
        id: 'adoption',
        bild: `<div class="kern">
          <p class="unter" id="adoption-voraus">Für eine Adoption vorausgesetzt ist unter anderem:</p>
          <ul class="chips" role="list" aria-labelledby="adoption-voraus">
            <li>mindestens 28 Jahre alt</li><li>als Ehepaar drei Jahre gemeinsamer Haushalt</li><li>eine Bewilligung vor der Aufnahme</li><li>ein Jahr Pflege vor der Adoption</li>
          </ul>
        </div>`,
        kurzAbsatz: 0,
        titel: 'Ein Kind adoptieren',
        absaetze: [
          'Wer ein Kind unter vier Jahren zur Adoption aufnimmt und erwerbstätig ist, hat Anspruch auf zwei Wochen Adoptionsurlaub und höchstens 14 Taggelder der EO, zu 80 Prozent des Einkommens wie nach einer Geburt. Die Bedingungen zu Versicherung und Erwerb sind dieselben; bezogen wird innert eines Jahres ab der Aufnahme. Adoptiert ein Paar gemeinsam, gibt es den Anspruch nur einmal; die beiden können ihn aufteilen, aber nicht gleichzeitig beziehen (OR Art. 329j; EOG Art. 16t, 16u, 16v, 16w). Für die Adoption des Kindes der Partnerin oder des Partners gibt es keine Entschädigung (EOG Art. 16t Abs. 5).',
          'Gemeinsam adoptieren können Ehepaare, die seit mindestens drei Jahren einen gemeinsamen Haushalt führen und beide mindestens 28 Jahre alt sind; allein adoptieren kann, wer mindestens 28 ist (ZGB Art. 264a, 264b). Paare ohne Trauschein können nur das Kind der Partnerin oder des Partners adoptieren (ZGB Art. 264c).',
          'Bevor ein Kind zur Adoption aufgenommen wird, braucht es eine Bewilligung der kantonalen Behörde, und vor der Adoption müssen Sie mindestens ein Jahr für das Kind gesorgt haben (AdoV Art. 4; ZGB Art. 264). Erste Anlaufstelle ist die Zentrale Behörde für Adoption Ihres Kantons.',
        ],
      },
      {
        id: 'unterhalt',
        bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Eine Abmachung unter den Eltern genügt.</span><span class="richtig"><span class="sr-only">Richtig: </span>Verbindlich wird der Unterhalt erst mit einem Vertrag, den die Behörde genehmigt, oder durch das Gericht.</span></li>
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Wird nicht bezahlt, muss man dem Geld allein nachrennen.</span><span class="richtig"><span class="sr-only">Richtig: </span>Eine Fachstelle des Kantons hilft unentgeltlich beim Einfordern.</span></li>
        </ul>`,
        kurzAbsatz: 0,
        wege: ['kantonsatlas', 'sozialhilfe'],
        titel: 'Unterhalt, wenn die Eltern getrennt leben',
        absaetze: [
          'Beide Eltern sorgen nach ihren Kräften für den Unterhalt des Kindes, mit Geld, aber auch mit Pflege und Betreuung (ZGB Art. 276). Wie viel ein Elternteil zahlt, richtet sich nach den Bedürfnissen des Kindes und danach, was die Eltern leisten können (ZGB Art. 285). Der Unterhalt steht dem Kind zu (ZGB Art. 289).',
          'Verbindlich wird er mit einem Unterhaltsvertrag, den die Kindesschutzbehörde genehmigt, oder durch das Gericht, etwa im Eheschutz (ZGB Art. 176, 287).',
          'Wird der Unterhalt nicht bezahlt, hilft eine Fachstelle des Kantons auf Gesuch hin und unentgeltlich beim Einfordern (ZGB Art. 290). Ob und wie viel der Kanton vorschiesst, regelt jeder Kanton selbst (ZGB Art. 293); wie hoch der Vorschuss höchstens ist, zeigt der Kantonsatlas. Bei den Steuern versteuert der Elternteil die Alimente, der sie für ein minderjähriges Kind unter seiner elterlichen Sorge erhält, und wer sie zahlt, zieht sie ab (DBG Art. 23 Bst. f, Art. 33 Abs. 1 Bst. c).',
        ],
      },
    ],
    faq: [
      {
        frage: 'Wir sind nicht verheiratet. Bekommt der Vater trotzdem die zwei Wochen?',
        antwort:
          'Ja, wenn er das Kind bei der Geburt oder innert sechs Monaten danach anerkennt und die übrigen Bedingungen erfüllt (EOG Art. 16i; ZGB Art. 260). Die sechs Monate für den Bezug laufen aber ab der Geburt, nicht ab der Anerkennung: Wer spät anerkennt, hat weniger Zeit (EOG Art. 16j).',
      },
      {
        frage: 'Wer bekommt die Kinderzulage, wenn beide Eltern arbeiten?',
        antwort:
          'Nur eine Person; die Reihenfolge steht im Gesetz (FamZG Art. 6, 7). Arbeiten die Eltern in verschiedenen Kantonen und schreibt der Kanton der zweiten Person einen höheren Mindestbetrag vor, erhält sie die Differenz (FamZG Art. 7 Abs. 2).',
      },
      {
        frage: 'Endet die Mutterschaftsentschädigung, wenn ich früher wieder arbeite?',
        antwort:
          'Ja. Nimmt die Mutter die Erwerbstätigkeit vor dem Ende der 98 Tage wieder auf, endet der Anspruch (EOG Art. 16d).',
      },
      {
        frage: 'Was gilt, wenn das Neugeborene lange im Spital bleibt?',
        antwort:
          'Bleibt das Kind unmittelbar nach der Geburt mindestens zwei Wochen ununterbrochen im Spital, verlängert sich die Entschädigung um die Dauer des Spitalaufenthalts, höchstens um 56 Tage. Die Mutter muss nachweisen, dass sie schon bei der Geburt beschlossen hatte, danach wieder zu arbeiten (EOG Art. 16c Abs. 3).',
      },
      {
        frage: 'Bekommen wir Familienzulagen, wenn niemand von uns arbeitet?',
        antwort:
          'Unter Umständen ja: wenn das steuerbare Einkommen eine Grenze nicht übersteigt und Sie keine Ergänzungsleistungen beziehen. Zuständig ist die Ausgleichskasse des Wohnkantons (FamZG Art. 19).',
      },
    ],
    quellen: ['merkblattMutterschaft', 'merkblattAndererElternteil', 'merkblattAdoption', 'merkblattFamilienzulagen'],
    hintergrund: ['kantonsatlas'],
  },

  // ─── Mieten ───────────────────────────────────────────────────────────────
  // Konzept docs/entscheide/erklaerseite-mieten-2026-12.md (Fach-, Rechts- und Link-Prüfung 06.12.2026),
  // Entscheide und Bau-Ja Stebler Studios 06./07.12.2026. Kapitel Wohnen & Leben, «Zum Verstehen».
  // Spiegelt die App-Seiten `wohnunggekuendigt`, `mietesteigt` und `mietzins`.
  //
  // Belegt an den fachgeprüften App-Texten `wohnungGekuendigt.*` (24.09. und 23.11.2026), `mieteSteigt.*`
  // (Fassung 3, 23.11.2026), `schlichtungMiete.*` und `mietzins.*` mit src/data/mietzinsbeitraege.js.
  // Neu gegenüber der App, darum besonders zu prüfen: OR Art. 253–273c als Fundstelle, OR Art. 266a Abs. 2
  // (zu kurz bemessene Kündigung), ZPO Art. 33 (Ort der Wohnung), BGE 140 III 598 (Kündigung bei uneinigen
  // Mitmietenden), BGE 143 III 15 E. 4.1 (Empfang «en règle générale le lendemain»), der Vergleich mit der
  // Prämienverbilligung in «Mietbeiträge».
  //
  // Eigener Vorbehalt statt des Bundes-Vorbehalts (Rechtsprüfung 06.12.2026): das Mietrecht ist Privatrecht,
  // es gibt keine «Verfügung», und eine verpasste Frist lässt sich meist nicht nachholen.
  // Abgrenzung zu «Umziehen» (Entscheid Stebler Studios 07.12.2026, zwei Seiten): selbst kündigen,
  // Wohnungsabgabe und Kaution stehen dort; hier nur ein Satz.
  {
    pfad: 'mieten',
    titel: 'Mieten: Kündigung, Mieterhöhung und Mietbeiträge',
    beschreibung:
      'Was bei einer Kündigung oder Mieterhöhung gilt, warum die Frist von 30 Tagen zählt und wo es Hilfe an die Miete gibt. Eine Einordnung ohne Beträge.',
    brotkrume: 'Mieten',
    vorspann:
      'Das Mietrecht steht im Obligationenrecht (OR Art. 253–273c). Es ist Bundesrecht und gilt in der ganzen Schweiz; die Formulare und einzelne Abläufe bestimmt der Kanton. Es schützt Mieterinnen und Mieter vor missbräuchlichen Mietzinsen und Kündigungen. Wer eine Kündigung oder eine Erhöhung prüfen lassen will, wendet sich an die Schlichtungsbehörde, und zwar in der Regel innert 30 Tagen. Mietbeiträge dagegen sind Sache der Kantone und Gemeinden und gibt es nur an einzelnen Orten.',
    kurzhinweis:
      'Orientierung, keine Rechts- oder Finanzberatung — massgebend ist die zuständige Stelle. Diese Seite nennt keine Beträge. Die Fristen im Mietrecht sind streng: Im Zweifel fragen Sie vor Ablauf der Frist die Schlichtungsbehörde.',
    vorbehalt:
      'Diese Seite ist eine <strong>Orientierungshilfe auf Basis öffentlicher Informationen — keine Rechts- oder Finanzberatung</strong>; Maloja Plana prüft keinen Einzelfall. Sie nennt bewusst keine Beträge und keinen Referenzzinssatz: die ändern regelmässig. Fristen nennt sie, wo das Gesetz sie festlegt. Diese Fristen sind streng, eine verpasste Frist lässt sich in der Regel nicht nachholen. Im Zweifel fragen Sie vor Ablauf der Frist die Schlichtungsbehörde; sie berät in Mietsachen. Massgebend sind das Gesetz, die Schlichtungsbehörde und das Gericht, bei den Mietbeiträgen die Auskunft der zuständigen Stelle von Kanton oder Gemeinde.',
    schichten: true,
    abschnitte: [
      {
        id: 'frist',
        bild: `<ol class="zeit kern" role="list" aria-label="Der Weg nach einem Brief der Vermieterschaft">
          <li><span class="jahr">Brief</span><span class="was">Kündigung oder Erhöhung kommt an, oft als Einschreiben</span></li>
          <li><span class="jahr">30 Tage</span><span class="was">Zeit, um bei der Schlichtungsbehörde anzufechten</span></li>
          <li><span class="jahr">Verhandlung</span><span class="was">Einigung, Vorschlag der Behörde oder Weg ans Gericht</span></li>
        </ol>`,
        kurzAbsatz: 0,
        app: [{ ansicht: 'wohnunggekuendigt', text: 'Frist ausrechnen: Wohnung gekündigt' }, { ansicht: 'mietesteigt', text: 'Frist ausrechnen: Die Miete steigt' }],
        titel: 'Die eine Frist: in der Regel 30 Tage ab Empfang',
        absaetze: [
          'Wer eine Kündigung oder eine Mieterhöhung anfechten will, reicht das Begehren in der Regel innert 30 Tagen nach Empfang bei der Schlichtungsbehörde ein. Sie müssen dafür noch nicht wissen, ob Sie im Recht sind: Die Frist zu wahren genügt für den Anfang. Eine verpasste Frist lässt sich in der Regel nicht nachholen.',
          'Bei einer Kündigung gilt die Frist für die Anfechtung und für das Begehren um Erstreckung, also um mehr Zeit für den Auszug (OR Art. 273 Abs. 1 und Abs. 2 Bst. a). Bei einem befristeten Vertrag verlangt man die Erstreckung spätestens 60 Tage vor Ablauf der Vertragsdauer (OR Art. 273 Abs. 2 Bst. b).',
          'Bei einer Erhöhung gelten die 30 Tage für die Anfechtung, ebenso wenn die Vermieterschaft neue Nebenkosten einführt oder bisherige Leistungen vermindert oder streicht (OR Art. 270b).',
          'Wann ein Brief als empfangen gilt, ist nicht immer derselbe Tag. Eine Kündigung per Einschreiben gilt nach dem Bundesgericht in der Regel am Tag nach der Abholungseinladung als empfangen, auch während der Ferien (BGE 143 III 15). Bei einer Erhöhung kann die Frist bei einem Einschreiben einige Tage später enden (BGE 137 III 208, 140 III 244). Vorsichtig ist, ab dem Tag zu zählen, an dem der Brief oder die Abholungseinladung im Briefkasten lag.',
        ],
      },
      {
        id: 'form',
        bild: `<div class="kern">
          <p class="unter" id="form-chips">Was die Vermieterschaft einhalten muss:</p>
          <ul class="chips" role="list" aria-labelledby="form-chips">
            <li>schriftlich</li><li>Formular des Kantons, ausser bei der Staffelmiete</li><li>bei der Familienwohnung: an beide separat</li><li>bei der Erhöhung: mit Begründung</li>
          </ul>
        </div>`,
        kurzAbsatz: 2,
        titel: 'Die Form ist streng — die Frist gilt trotzdem',
        absaetze: [
          'Eine Kündigung durch die Vermieterschaft muss schriftlich und mit einem vom Kanton genehmigten Formular kommen. Ist die Wohnung die Familienwohnung, muss sie beiden Ehe- oder eingetragenen Partnern separat zugestellt werden. Fehlt eines davon, ist die Kündigung nichtig (OR Art. 266l, 266n, 266o).',
          'Eine Erhöhung muss auf dem Formular und mit Begründung kommen. Nichtig ist sie, wenn das Formular oder die Begründung fehlt oder wenn die Vermieterschaft im selben Zug mit der Kündigung droht oder kündigt (OR Art. 269d Abs. 2). Sie muss mindestens zehn Tage vor Beginn der Kündigungsfrist mitgeteilt werden (OR Art. 269d Abs. 1); kommt sie zu spät, gilt sie erst auf den nächsten Termin (BGE 107 II 189). Bei einer Staffelmiete genügt die schriftliche Form (OR Art. 269d Abs. 5).',
          'Ob eine Kündigung oder eine Erhöhung nichtig ist, klärt die Schlichtungsbehörde. Die 30 Tage gelten trotzdem: Wer sich auf einen Formfehler verlässt und nichts unternimmt, riskiert, die Frist zu verpassen.',
          'Wer eine Erhöhung für falsch hält, kann sie anfechten. Einfach weniger zu zahlen, kann zu einem Rückstand führen, und wer mit Mietzinsen oder Nebenkosten im Rückstand ist, kann gemahnt und gekündigt werden (OR Art. 257d).',
        ],
      },
      {
        id: 'kuendigung',
        bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Eine Kündigung ohne Begründung gilt nicht.</span><span class="richtig"><span class="sr-only">Richtig: </span>Begründen muss die Vermieterschaft auf Verlangen. Anfechtbar ist eine Kündigung, die gegen Treu und Glauben verstösst.</span></li>
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Nach einer Kündigung muss man sofort ausziehen.</span><span class="richtig"><span class="sr-only">Richtig: </span>Es gilt der Kündigungstermin, und eine Erstreckung kann mehr Zeit geben.</span></li>
        </ul>`,
        kurzAbsatz: 0,
        app: { ansicht: 'wohnunggekuendigt', text: 'Zum Ablauf «Wohnung gekündigt»' },
        titel: 'Wann eine Kündigung anfechtbar ist — und mehr Zeit zum Auszug',
        absaetze: [
          'Eine Kündigung ist anfechtbar, wenn sie gegen Treu und Glauben verstösst; auf Verlangen muss sie begründet werden (OR Art. 271). Das Gesetz nennt Beispiele, etwa eine Kündigung, weil Sie nach Treu und Glauben Ansprüche aus dem Mietverhältnis geltend machen, oder während eines Schlichtungs- oder Gerichtsverfahrens zum Mietverhältnis (OR Art. 271a).',
          'Bis drei Jahre nach einem solchen Verfahren ist eine Kündigung ebenfalls anfechtbar, wenn die Vermieterseite zu einem erheblichen Teil unterlag, ihre Forderung zurückzog oder erheblich einschränkte, auf das Gericht verzichtete oder sich mit Ihnen einigte. Diese Sperren gelten unter anderem nicht bei dringendem Eigenbedarf oder Zahlungsrückstand (OR Art. 271a Abs. 3).',
          'Bedeutet die Kündigung für Sie oder Ihre Familie eine Härte, die sich durch die Interessen der Vermieterschaft nicht rechtfertigen lässt, können Sie eine Erstreckung verlangen, also mehr Zeit bis zum Auszug (OR Art. 272, 272b). Ausgeschlossen ist sie unter anderem nach einer Kündigung wegen Zahlungsrückstand, schwerer Pflichtverletzung oder Konkurs der Mieterin oder des Mieters (OR Art. 272a).',
        ],
      },
      {
        id: 'erhoehung',
        bild: `<ol class="zeit kern" role="list" aria-label="Referenzzinssatz und Miete">
          <li><span class="jahr">Satz steigt</span><span class="was">eine Erhöhung kann begründet sein, mit Obergrenze</span></li>
          <li><span class="jahr">Satz sinkt</span><span class="was">Sie können eine Senkung verlangen, schriftlich</span></li>
        </ol>`,
        kurzAbsatz: 0,
        app: { ansicht: 'mietesteigt', text: 'Zum Ablauf «Die Miete steigt»' },
        titel: 'Wann eine Mieterhöhung missbräuchlich ist — und wann man eine Senkung verlangen kann',
        absaetze: [
          'Missbräuchlich ist ein Mietzins, der der Vermieterschaft einen übersetzten Ertrag bringt oder auf einem offensichtlich übersetzten Kaufpreis beruht (OR Art. 269). Nicht missbräuchlich ist er in der Regel, wenn er etwa im Rahmen der orts- oder quartierüblichen Mieten liegt, durch gestiegene Kosten oder Mehrleistungen begründet ist oder nur die Teuerung ausgleicht (OR Art. 269a).',
          'Zwei häufige Gründe haben Obergrenzen: die Änderung des Referenzzinssatzes und die Teuerung (VMWG Art. 13, 16). Den aktuellen Referenzzinssatz gibt der Bund vierteljährlich bekannt (VMWG Art. 12a); er steht beim Bundesamt für Wohnungswesen. Wir nennen ihn hier nicht, weil er sich ändert.',
          'Sinken die Kosten wesentlich, etwa weil der Referenzzinssatz sinkt, können Sie eine Senkung auf den nächsten Kündigungstermin verlangen. Das Begehren geht zuerst schriftlich an die Vermieterschaft; sie hat 30 Tage für eine Antwort. Lehnt sie ab, senkt sie nur teilweise oder antwortet sie nicht, können Sie innert 30 Tagen die Schlichtungsbehörde anrufen (OR Art. 270a).',
          'Bei einer Staffelmiete steht im Vertrag, um welchen Betrag die Miete wann steigt; anfechten lässt sich dann nur der Mietzins beim Einzug. Bei einer Indexmiete folgt die Miete dem Landesindex der Konsumentenpreise (OR Art. 269b, 269c, 270c, 270d). Auch den Mietzins beim Einzug kann man innert 30 Tagen nach Übernahme anfechten, aber nur in zwei Fällen: bei einer persönlichen oder familiären Notlage oder Wohnungsnot am Ort, oder wenn er gegenüber der Vormiete erheblich gestiegen ist (OR Art. 270 Abs. 1).',
          'Nebenkosten schulden Sie nur, wenn sie im Vertrag besonders vereinbart sind; abgerechnet werden die tatsächlichen Aufwendungen, und Sie dürfen die Belege einsehen (OR Art. 257a, 257b). Bei Akontozahlungen kommt mindestens einmal im Jahr eine Abrechnung (VMWG Art. 4). Wer eine Abrechnung bestreitet, tut das am besten schriftlich und zahlt die unbestrittenen Beträge.',
          'Nicht für jede Wohnung gelten die Regeln zur Höhe der Miete: ausgenommen sind «luxuriöse Wohnungen und Einfamilienhäuser mit sechs oder mehr Wohnräumen (ohne Anrechnung der Küche)» sowie Wohnungen, die von der öffentlichen Hand gefördert sind und deren Mietzinse eine Behörde kontrolliert (OR Art. 253b, VMWG Art. 2). Kündigungsschutz und Erstreckung gelten auch dort.',
        ],
      },
      {
        id: 'schlichtung',
        bild: `<ol class="zeit kern" role="list" aria-label="Das Verfahren bei der Schlichtungsbehörde">
          <li><span class="jahr">Gesuch</span><span class="was">unterschrieben auf Papier oder mündlich, nicht per gewöhnlicher E-Mail</span></li>
          <li><span class="jahr">Verhandlung</span><span class="was">persönlich erscheinen</span></li>
          <li><span class="jahr">Danach</span><span class="was">Einigung, Vorschlag der Behörde (20 Tage) oder Klagebewilligung (30 Tage)</span></li>
        </ol>`,
        kurzAbsatz: 0,
        titel: 'Die Schlichtungsbehörde: ohne Gerichtskosten, mit Fristen danach',
        absaetze: [
          'Zuständig ist die Schlichtungsbehörde am Ort der Wohnung (ZPO Art. 33); sie steht auf dem Formular. Sie ist mit Vertretungen beider Seiten besetzt und in Mietsachen auch Rechtsberatungsstelle (ZPO Art. 200, 201). Im Schlichtungsverfahren werden bei Wohnungsmieten keine Gerichtskosten erhoben; eine eigene Anwältin oder einen eigenen Anwalt zahlen Sie aber selbst (ZPO Art. 113).',
          'Reichen Sie das Gesuch unterschrieben auf Papier ein, elektronisch nur mit qualifizierter elektronischer Signatur, oder geben Sie es mündlich zu Protokoll; eine gewöhnliche E-Mail genügt nicht (ZPO Art. 130, 202). Erscheinen Sie zur Verhandlung: Wer das Gesuch gestellt hat und nicht kommt, dessen Gesuch gilt als zurückgezogen (ZPO Art. 206).',
          'Die Behörde kann einen Entscheidvorschlag machen. Er gilt, wenn ihn niemand innert 20 Tagen ablehnt. Wer ihn ablehnt, erhält die Klagebewilligung und muss innert 30 Tagen ans Gericht, sonst gilt der Vorschlag doch, auch bei einer Erhöhung (ZPO Art. 210, 211).',
          'Kommt keine Einigung zustande und macht die Behörde keinen Vorschlag, erhält bei einer Erhöhung die Vermieterschaft die Klagebewilligung, sonst die Partei, die das Gesuch gestellt hat. Wer sie erhält und an der Sache festhalten will, klagt innert 30 Tagen beim Gericht (ZPO Art. 209). Vor Gericht können Kosten entstehen; fragen Sie vorher nach (ZPO Art. 95, 106, 114).',
          'Während des Verfahrens gilt der bisherige Mietvertrag unverändert weiter (OR Art. 270e).',
        ],
      },
      {
        id: 'mietbeitraege',
        bild: `<div class="kern">
          <p class="unter" id="beitraege-chips">In Maloja erfasst sind kantonale Programme in:</p>
          <ul class="chips" role="list" aria-labelledby="beitraege-chips">
            <li>Basel-Stadt</li><li>Basel-Landschaft, nur mit Kindern</li><li>Genf, für bestimmte Wohnungen</li><li>Zug, für geförderte Wohnungen</li>
          </ul>
          <p class="unter">Anderswo bei der Gemeinde oder beim Kanton nachfragen: Gemeinden können eigene Programme haben.</p>
        </div>`,
        kurzAbsatz: 0,
        app: { ansicht: 'mietzins', text: 'Mietbeiträge für Ihren Kanton prüfen' },
        wege: ['sozialhilfe', 'ergaenzungsleistungen'],
        titel: 'Wenn die Miete zu schwer wird: Mietbeiträge',
        absaetze: [
          'Mietbeiträge regeln Kantone und Gemeinden selbst. Anders als bei der Prämienverbilligung schreibt das Bundesrecht sie nicht allen Kantonen vor; es gibt sie nur in einzelnen Kantonen und Gemeinden.',
          'In Maloja Plana erfasst sind vier kantonale Programme: Basel-Stadt, Basel-Landschaft (nur für Haushalte mit Kindern), Genf (nur für bestimmte, vom Kanton anerkannte Wohnungen) und Zug (nur für Wohnungen, die nach dem kantonalen Wohnraumförderungsgesetz gefördert sind). Fehlt Ihr Kanton in dieser Liste, heisst das nicht, dass es nichts gibt: Fragen Sie bei der Gemeinde oder beim Kanton nach. Ob Sie etwas erhalten, entscheidet immer die zuständige Stelle.',
          'Reicht das Geld trotzdem nicht, berät der Sozialdienst der Gemeinde. Wer eine Rente der AHV oder IV bezieht und zu Hause lebt, dem rechnen die Ergänzungsleistungen die Miete samt Nebenkosten bis zu einem Höchstbetrag an (ELG Art. 10).',
        ],
      },
    ],
    faq: [
      {
        frage: 'Darf ich weniger zahlen, wenn ich die Erhöhung für falsch halte?',
        antwort:
          'Ohne Anfechtung gilt die Erhöhung ab dem Termin, und wer weniger zahlt, gerät in Rückstand (OR Art. 257d). Wer innert 30 Tagen anficht, zahlt während des Verfahrens die bisherige Miete weiter (OR Art. 270e). Die Differenz zur Seite zu legen ist vorsichtig, falls die Erhöhung bestätigt wird.',
      },
      {
        frage: 'Muss ich nach einer Kündigung sofort ausziehen?',
        antwort:
          'In der Regel nicht: Das Mietverhältnis endet auf den Termin, auf den gekündigt wurde; eine zu kurz bemessene Kündigung gilt auf den nächsten Termin (OR Art. 266a Abs. 2). Mit einer Erstreckung kann es länger werden (OR Art. 272). Nach einer Kündigung wegen Zahlungsrückstand ist die Frist kurz, und eine Erstreckung ist ausgeschlossen (OR Art. 257d Abs. 2, 272a).',
      },
      {
        frage: 'Was kostet das Verfahren bei der Schlichtungsbehörde?',
        antwort:
          'Bei Wohnungsmieten werden im Schlichtungsverfahren keine Gerichtskosten erhoben. Eine eigene Anwältin oder einen eigenen Anwalt zahlen Sie selbst (ZPO Art. 113). Vor Gericht können Kosten entstehen.',
      },
      {
        frage: 'Wir stehen zu zweit im Mietvertrag. Was gilt?',
        antwort:
          'Eine Erhöhung fechten Sie gemeinsam an, und alle unterschreiben; ficht nur eine Person an, kann die Erhöhung trotzdem gültig werden (BGE 136 III 431). Eine Kündigung darf eine Person auch allein anfechten, wenn sie die übrigen Mitmietenden mit ins Verfahren nimmt (BGE 140 III 598).',
      },
      {
        frage: 'Ich will selbst kündigen. Was gilt?',
        antwort:
          'Bei Wohnungen gilt schriftlich eine Frist von drei Monaten auf einen ortsüblichen Termin, sofern der Vertrag keine längere Frist oder keinen anderen Termin vorsieht; bei der Familienwohnung braucht es die ausdrückliche Zustimmung der Ehe- oder eingetragenen Partnerin oder des Partners (OR Art. 266a, 266c, 266l, 266m). Wohnungsabgabe und Kaution gehören zum Umzug.',
      },
      {
        frage: 'Gilt das auch für mein Einfamilienhaus?',
        antwort:
          'Die Ausnahme für luxuriöse Wohnungen und grosse Einfamilienhäuser betrifft nur die Höhe der Miete (OR Art. 253b, VMWG Art. 2). Kündigungsschutz und Erstreckung gelten auch dort. Im Zweifel wahren Sie die 30 Tage und fragen bei der Schlichtungsbehörde nach.',
      },
      {
        frage: 'Wer hilft mir?',
        antwort:
          'Die Schlichtungsbehörde berät in Mietsachen (ZPO Art. 201). Der Mieterinnen- und Mieterverband ist ein Interessenverband der Mietenden; er berät, teils nur Mitglieder. Bei Geldsorgen berät der Sozialdienst der Gemeinde.',
      },
    ],
    quellen: ['fedlexOrMiete', 'fedlexVmwg', 'fedlexZpo', 'bwoReferenzzins', 'bwoSchlichtung', 'bwoKantone'],
    hintergrund: ['kantonsatlas', 'kantone-im-vergleich'],
  },
];

export const seiteNachPfad = (pfad) => SEITEN.find((s) => s.pfad === pfad);
export const quelle = q;

// ─── Sonderseite: Rechtliches ────────────────────────────────────────────────
//
// Rechtsprüfung 20.09.2026, Blocker: Der Fussbereich sagte bis dahin nur
// «Datenschutz und Rechtliches stehen in der App». Das war wahr, aber nicht
// verlinkt — und der Weg dorthin nicht adressierbar, weil BetaGate vor dem
// Hash-Router läuft: /#/legal zeigt die Code-Wand, nicht die Rechtsansicht.
//
// Seit die vier Erklärseiten öffentlich sind, löst ihr Abruf beim Hoster eine
// Bearbeitung von Personendaten aus (IP in den Server-Logs). Art. 19 DSG
// verlangt, dass bei der Beschaffung angemessen informiert wird. Ein Satz ohne
// Link erfüllt das nicht. Also: eine eigene, statische, öffentliche Seite.
//
// Der Text ist KEINE Neuschöpfung. Er ist aus den bestehenden, bereits
// redigierten Dokumenten zusammengezogen:
//   docs/legal/impressum.md
//   docs/legal/datenschutzerklaerung-ndsg.md  (Abschnitte 1, 2, 5, 7, 11, 15)
// Bei Änderungen dort muss diese Seite mit — der Wächter prüft das nicht
// inhaltlich, das bleibt Handarbeit.
//
// ─── Die Postanschrift · Entscheid Stebler Studios 23.09.2026 ───────────────
//
// Genannt sind Name, Ort und E-Mail — KEINE Strasse. Das ist ein Entscheid,
// keine vergessene Zeile, und er ist hier bewusst dokumentiert.
//
// Was das Gesetz verlangt: UWG Art. 3 Abs. 1 Bst. s Ziff. 1 fordert Angaben
// über Identität und «Kontaktadresse einschliesslich derjenigen der
// elektronischen Post». Ob daraus eine Postanschrift folgt und ob ein
// kostenloses Angebot ohne Bestellvorgang überhaupt als «elektronischer
// Geschäftsverkehr» im Sinn der Bestimmung gilt, sind Auslegungsfragen. Sie
// werden hier NICHT beantwortet — sie liegen als Frage F0 in
// docs/legal/k48-fragen-juristin.md.
//
// Entscheid Stebler Studios 24.09.2026 (Deploy-Gate 0.1.40-beta): «nur
// Tatsachen». Der Satz «Eine Postanschrift schreibt die Bestimmung nicht in
// jedem Fall vor» war eine Auslegung und ist gestrichen. Die Seite sagt jetzt
// nur, was angegeben ist, und dass die Frage abgeklärt wird.
//
// Warum keine Adresse: Stebler Studios hat (Stand 23.09.2026) kein
// Geschäftsdomizil, und die Wohnadresse soll nicht ins öffentliche Repo. Das
// hängt am Handelsregister-Entscheid: ein Eintrag ist öffentlich (OR Art. 936
// Abs. 1: «Das Handelsregister ist öffentlich.»), deshalb wird beides zusammen
// entschieden. Die Eintragungspflicht für Einzelunternehmen regelt OR Art. 931
// Abs. 1 (Umsatzerlös ab 100 000 Franken). Beides gelesen an Fedlex, SR 220,
// Fassung 1.1.2026, am 24.09.2026. Dass die Domiziladresse zum Eintrag gehört,
// steht in HRegV Art. 38 Bst. b («der Sitz und das Rechtsdomizil»); nach
// Art. 117 Abs. 2 kann das Rechtsdomizil auch eine c/o-Adresse sein. Gelesen an
// Fedlex, SR 221.411, Fassung 1.1.2025, am 24.09.2026 (bis dahin stand hier
// «dort nicht gelesen»). Was das fürs Impressum heisst, ist Frage F0 in
// docs/legal/k48-fragen-juristin.md — hier wird es nicht beantwortet.
// (Bis 24.09. stand hier «OR Art. 931» für die Öffentlichkeit; das ist Art. 936.)
//
// 🛑 Dieselbe Stelle, dieselbe Begründung steht im Studio-Impressum
// (stebler-studios/website/impressum.html, Fassung vom 22.09.2026). Wer hier
// etwas ändert, ändert es dort mit — sonst laufen zwei Fassungen auseinander.
//
// Was sich am 23.09. geändert hat: vorher stand hier pauschal «Angaben gemäss
// Art. 3 Abs. 1 lit. s UWG» — eine Behauptung von Vollständigkeit ohne
// Begründung. Jetzt steht da, was der Artikel verlangt und was offen ist.
// Aufgeschlagen bei einer Durchsicht von aussen.
// ─────────────────────────────────────────────────────────────────────────────
export const SONDERSEITEN = [
  {
    pfad: 'rechtliches',
    titel: 'Impressum, Datenschutz und Haftungsausschluss',
    beschreibung:
      'Wer hinter Maloja Plana steht, welche Daten beim Aufruf dieser Seiten anfallen und wofür die Rechner ausdrücklich nicht einstehen.',
    brotkrume: 'Rechtliches',
    vorspann:
      'Diese Seite gilt für malojaplana.ch und die öffentlichen Erklärseiten. Für die Anwendung gilt zusätzlich die ausführliche Datenschutzerklärung in der App unter «Datenschutz & Rechtliches», auch sie ohne Zugangscode. Verbindlich sind diese beiden veröffentlichten Fassungen, für die Anwendung der Text in der App, nicht die Arbeitsfassungen im Quellcode (docs/legal).',
    abschnitte: [
      {
        titel: 'Anbieterin',
        absaetze: [
          'Sophie Stebler / Stebler Studios<br>Basel, Schweiz<br>E-Mail: <a href="mailto:info@malojaplana.ch">info@malojaplana.ch</a>',
          'Maloja Plana — Schweizer Lebensordner. Ein Open-Source-Projekt unter AGPL-3.0. Die Nutzung der App ist kostenlos; für White-Label und andere kommerzielle Nutzung gibt es auf Anfrage eine separate Lizenz.',
          'Zur Kontaktadresse: <a href="https://www.fedlex.admin.ch/eli/cc/1988/223_223_223/de#art_3" rel="noopener">UWG Art. 3 Abs. 1 Bst. s Ziff. 1</a> verlangt Angaben über Identität und Kontaktadresse «einschliesslich derjenigen der elektronischen Post». Angegeben sind Name, Ort und E-Mail; ob zusätzlich eine Postanschrift geschuldet ist, wird abgeklärt. Über die E-Mail-Adresse sind wir für alle Anliegen erreichbar, auch für rechtliche.',
        ],
      },
      {
        titel: 'Haftungsausschluss',
        absaetze: [
          'Maloja Plana ist ein <strong>Orientierungswerkzeug</strong>. Die Rechner und Übersichten stützen sich auf öffentlich zugängliche Rechtsgrundlagen und dienen ausschliesslich der persönlichen Information.',
          '<strong>Maloja Plana ersetzt keine Rechts-, Steuer-, Versicherungs- oder Finanzberatung.</strong>',
          'Die Anbieterin übernimmt keine Gewähr für die Richtigkeit, Vollständigkeit oder Aktualität der Berechnungen, für die Eignung der Ergebnisse für individuelle Entscheidungen, und für Schäden, die aus deren Nutzung entstehen. Die Haftung für vorsätzlich oder grobfahrlässig verursachte Schäden bleibt vorbehalten. Massgebend sind ausschliesslich die geltenden Gesetze und die zuständigen Behörden.',
        ],
      },
      {
        titel: 'Datenschutz auf diesen Seiten',
        absaetze: [
          'Die Erklärseiten sind statisches HTML. Sie laden <strong>keine Cookies und keine Ressourcen von Dritten</strong>; die Schriften liegen auf demselben Server. Die Startseite lädt zusätzlich eigene kleine Skripte vom selben Server: eines leitet alte App-Adressen nach /app/ weiter, eines bewegt die Bilder der Reise. Wer die App früher unter der Hauptadresse benutzt hat, erhält beim nächsten Besuch einer dieser Seiten einmal ein drittes: Es leert den alten Zwischenspeicher der App im Browser, meldet sich danach selbst ab und lädt die Seite einmal neu; Ihre Angaben auf dem Gerät fasst es nicht an. Auch die bewegten Seiten zur Krankenkasse (unter /krankenkasse/bewegt/) laden Skripte vom selben Server; sie zeichnen die bewegten Figuren. Diese Skripte setzen keine Cookies und senden keine Daten. Es gibt kein Tracking, keine Analyse und keine Werbung.',
          'Beim Abruf fallen dennoch technische Daten bei der Hosting-Anbieterin an — <strong>Infomaniak Network SA</strong>, Rue Eugène-Marziano 25, 1227 Les Acacias GE, mit Rechenzentren in der Schweiz: IP-Adresse in den Server-Logs, Browsertyp, Betriebssystem und Zeitpunkt des Zugriffs. Das ist für die Auslieferung und die Betriebssicherheit technisch notwendig. Infomaniak handelt dabei als Auftragsbearbeiterin (Art. 9 nDSG). Die Zugriffs- und Fehlerlogs bewahrt Infomaniak nach eigener Angabe mindestens 7 Tage auf (Infomaniak Support-FAQ 1926, abgerufen am 23.09.2026).',
          'Weitere Empfänger gibt es nicht: keine Analyse-Dienste, keine Social-Media-Einbindungen, keine Weitergabe und kein Verkauf von Daten.',
        ],
      },
      {
        titel: 'Kontakt per E-Mail',
        absaetze: [
          'Wenn Sie an <a href="mailto:info@malojaplana.ch">info@malojaplana.ch</a> schreiben, bearbeiten wir Ihre Adresse, den Inhalt der Nachricht und allfällige Anhänge, um zu antworten. Das Postfach liegt bei Infomaniak in der Schweiz. Die Korrespondenz bleibt so lange, wie die Anfrage und übliche Nachfragen es brauchen, danach wird sie gelöscht. Eine Weitergabe an Dritte findet nicht statt, ausser sie ist gesetzlich geschuldet.',
          '<strong>Warteliste:</strong> Wenn Sie sich für die Warteliste melden, bewahren wir Ihre Nachricht mit Ihrer E-Mail-Adresse nur zu diesem Zweck auf. Wir schreiben Ihnen höchstens zweimal: wenn die Beta endet und, falls es dazu kommt, wenn Maloja Plana im App Store erscheint. Danach löschen wir Nachricht und Adresse, spätestens am 31. Dezember 2027, auch wenn es bis dahin keine App-Store-Fassung gibt. Auf Wunsch löschen wir sie umgehend; eine Antwort mit «abmelden» genügt. Für etwas anderes verwenden wir die Adresse nicht, auch nicht für einen Newsletter.',
        ],
      },
      {
        titel: 'Daten in der Anwendung',
        absaetze: [
          'Was Sie in Maloja Plana erfassen, bleibt <strong>auf Ihrem Gerät</strong> (localStorage, IndexedDB und für geteilte Dateien der Cache im Browser). Es gibt kein Konto, keine Anmeldung und keine Übermittlung an die Anbieterin oder an Dritte. Wer die Daten löschen will, löscht sie im Gerät — es gibt keine zweite Kopie anderswo.',
          'Besonders schützenswerte Angaben (Gesundheit, Sozialhilfe, Weltanschauung) speichert die App ebenfalls nur lokal. Die automatischen Sicherungskopien im Browser sind nicht verschlüsselt.',
          'Weil nichts übermittelt wird, kann die Anbieterin zu Ihren Eingaben auch keine Auskunft erteilen: sie hat sie nie gesehen. Die ausführliche Fassung mit allen Rechten nach DSG steht in der App unter «Datenschutz & Rechtliches».',
        ],
      },
      {
        titel: 'Geistiges Eigentum',
        absaetze: [
          'Der Code steht unter <a href="https://www.gnu.org/licenses/agpl-3.0.html" rel="noopener">AGPL-3.0</a>, einsehbar auf <a href="https://github.com/steblerstudios/maloja-plana" rel="noopener">GitHub</a>. «Maloja Plana» ist eine Projektbezeichnung von Sophie Stebler. Für kommerzielle Nutzung gibt es eine Doppellizenz (Dual Licensing) — Anfragen an die oben genannte Adresse.',
        ],
      },
      {
        titel: 'Anwendbares Recht',
        absaetze: [
          // Gruppe E, L6: ein sichtbares Stand-Datum, im selben Absatz (die Sprachfassungen zählen die Absätze
          // gleich, erklaerseitenSprachen.test.js). Nur von Hand ändern, wenn der Text dieser Seite ändert.
          'Es gilt Schweizer Recht. Gerichtsstand ist Basel-Stadt, Schweiz. Stand dieser Seite: 11. November 2026.',
        ],
      },
    ],
    faq: [],
    quellen: [],
  },
];

// ─── Alle Sprachen an einem Ort ──────────────────────────────────────────────
//
// `SEITEN` und `SONDERSEITEN` oben bleiben unverändert das Deutsche — jeder
// bestehende Aufruf trifft weiter dasselbe. Neu ist nur der Zugriff je Sprache.
export const INHALT = {
  de: { seiten: SEITEN, sonderseiten: SONDERSEITEN },
  fr: { seiten: SEITEN_FR, sonderseiten: SONDERSEITEN_FR },
  it: { seiten: SEITEN_IT, sonderseiten: SONDERSEITEN_IT },
  en: { seiten: SEITEN_EN, sonderseiten: SONDERSEITEN_EN },
  rm: { seiten: SEITEN_RM, sonderseiten: SONDERSEITEN_RM },
};

export const inhaltFuer = (code) => {
  const i = INHALT[code];
  if (!i) throw new Error(`Keine Inhalte für Sprache: ${code}`);
  return i;
};

// Alle Seiten einer Sprache in Reihenfolge — Erklärseiten zuerst, dann die
// Sonderseite. Dieselbe Reihenfolge wie vor dem Sprachumbau.
export const alleSeiten = (code) => {
  const i = inhaltFuer(code);
  return [...i.seiten, ...i.sonderseiten];
};
