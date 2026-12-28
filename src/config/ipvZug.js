// Prämienverbilligung (IPV) Kanton Zug — Richtprämien minus 8 % Selbstbehalt, Jahre 2026 und 2027 (K31).
// Auf dem gemeinsamen Rahmen (config/kantonsModell.js).
//
// ⟨Neu gebaut 28.09.2026 abends nach der Fachprüfung #475. Die erste Fassung zeigte für niemanden
// einen Betrag, weil sie «tiefere, nicht bezifferte Grenzen für Einzelpersonen» annahm. Das war
// falsch — siehe «DER SATZ ÜBER EINZELPERSONEN» unten. Sie sagte ausserdem «kein Anspruch» aus einem
// Nettolohn-Vergleich; das ist jetzt eine Untergrenze (siehe «KEIN VERDIKT AUS DER NÄHERUNG»).⟩
//
// Belege (an der Quelle gelesen 28.09.2026), Wortlaute in docs/sources/ipv-kantone-2026.md,
// Abschnitt ZG:
//   [1] IPVG, BGS 842.6, «Aktuelle Version in Kraft seit: 01.01.2025 (Beschlussdatum: 11.04.2024)».
//       § 4 Abs. 2/3: Gesamtanspruch, Verhältnisse am 1. Januar · § 5: Richtprämien legt der
//       Regierungsrat fest · § 6 Abs. 1–3: Prozentsatz, Kinderabzug 8500, vorletzte Steuerperiode,
//       Obergrenzen und Mindestbeträge durch den Regierungsrat · § 6ter: Neuberechnung bei 25 %
//       tieferem Einkommen · § 7: Sonderfälle · § 7bis Abs. 2: Mindestanspruch Kinder · § 10/11:
//       Bescheinigung zu Beginn des Jahres, Gesuch bis 30. April, verspätet bis 30. September aus
//       wichtigen Gründen · § 18: Rückerstattung.
//   [2] V IPVG, BGS 842.61, «in Kraft seit: 01.01.2021», § 1 Abs. 1: massgebendes Einkommen.
//   [3] Ausgleichskasse Zug, Broschüre «Prämienverbilligung 2026 im Kanton Zug» (PDF 12.12.2025):
//       Richtprämien 2026 «vom Regierungsrat festgelegt», 8 %, 70'000 / 89'900, Mindestgarantie,
//       Frist 30. April 2026, unter 50 Franken keine Auszahlung.
//   [4] Regierungsrat Zug, Beschluss vom 26. November 2024 «Prämienverbilligung 2025» (cdn.zg.ch und
//       akzug.ch): Ziff. 1.1–1.6 — dieselbe Struktur, EINE Obergrenze für alle (Ziff. 1.5), der
//       Mindestanspruch Kinder 80 % als Vergleich mit dem Gesamtanspruch (Ziff. 1.6). Der Beschluss
//       für 2026 war bis 28.09.2026 nicht auffindbar (akzug.ch führt ihn nicht; die Amtsblatt-API
//       antwortet der Prüfung mit 401) — die Zahlen 2026 stammen darum aus [3], die Struktur aus [4].
//       ⟨Nachtrag 29.11.2026⟩ Inzwischen verlinkt auf zg.ch/de/gesundheit/krankenversicherung/
//       praemienverbilligung: Regierungsrat Zug, Sitzung vom 18. November 2025, versandt 20.11.2025,
//       «Prämienverbilligung 2026 in der Krankenpflegeversicherung», https://cdn.zg.ch/dam/jcr:c37d4258-
//       fd69-4e75-9ee4-69314bf79889/gd-2025-083-rrb-praemienverbilligung-2026%20(2).pdf (gelesen mit
//       pdftotext). Ziff. 1.1 Richtprämien «Fr. 4984.80 … Fr. 3472.80 … Fr. 1224.00», 1.2 «8,0 Prozent»,
//       1.3 «8500 Franken pro Kind», 1.4 «unter 50 Franken», 1.5 «70 000» / «89 900» und 0,5 Prozent je
//       100 Franken, 1.6 Kinder 80 %, junge Erwachsene in Ausbildung 50 % — deckt sich mit IPV_ZG unten.
//   [5] Ausgleichskasse Zug, Broschüre «Prämienverbilligung 2025» (PDF 07.01.2025, akzug.ch), S. 7/8:
//       zwei amtliche Beispiele (Einzelperson; Familie mit Mindestgarantie) — mit den Werten 2025,
//       als Prüfstein der Rechnung.
//   [6] Steuergesetz Zug, BGS 632.1, «Version in Kraft von: 01.01.2024 bis: 31.12.2025» (für die
//       Steuerperiode 2024), § 30 lit. g: Versicherungsabzug.
//       ⟨Fixrunde 2⟩ Dieselbe Fassung, «Stand 1. Januar 2024» (bgs.zg.ch/api/de/versions/2510/pdf_file):
//       § 15 Abs. 1 alle Einkünfte · § 16 Abs. 1 «Zulagen» aus dem Arbeitsverhältnis · § 22 lit. f
//       erhaltene Unterhaltsbeiträge (für sich und für Kinder unter der eigenen Obhut) steuerbar ·
//       § 25 Abs. 1 lit. a Fahrkosten «bis zu einem Maximalbetrag von 6000 Franken», Abs. 2
//       Pauschalansätze für Verpflegung und übrige Berufskosten · § 30 lit. c bezahlte Unterhalts-
//       beiträge (Ex-Ehegatte, minderjährige Kinder) · lit. g (s. u.) · lit. l Drittbetreuung
//       «höchstens 25'000 Franken» je Kind unter 14.
//   [7] KVV Art. 106c Abs. 5bis (SR 832.102, Stand 01.01.2026, Fedlex): Differenz an die versicherte
//       Person, kantonale Deckel vorbehalten.
//   [8] Steuerverwaltung Zug, «Wegleitung zur Steuererklärung für natürliche Personen» 2024 (PDF
//       Wegleitung_2024_StKtZug_A4_20241022.pdf, zg.ch), S. 32/33: übrige Berufskosten «3 % des
//       Nettolohnes, mindestens Fr. 2 000.– und höchstens Fr. 4 000.– pro Jahr», Fahrkosten bis
//       «Fr. 6 000.– (Kantons- und Gemeindesteuern)», auswärtige Verpflegung «Fr. 3 200.– im Jahr»;
//       S. 18 (Code 155): Kinder- und Familienzulagen, die nicht im Lohn stecken, sind Einkommen.
//       Die Pauschalen legt die Steuerverwaltung fest (V StG BGS 632.11 § 10, Stand 01.01.2022).
//
//   Belege 2027 (an der Quelle gelesen 28.12.2026, Wortlaute im Nachtrag 28.12.2026 im Abschnitt ZG der Quellendatei):
//   [9] Regierungsrat Zug, Beschluss vom 10. November 2026 «Prämienverbilligung 2027 in der Krankenpflegeversicherung»,
//       https://cdn.zg.ch/dam/jcr:805b725f-3b9c-41b9-b353-51d39bc6f91f/RRB_IPV_2027.pdf, Ziff. 1.1–1.6. Ziff. 2: 1.1, 1.2
//       und 1.5 «unter Vorbehalt des Ergebnisses der Budgetberatung im Kantonsrat» — der Vorbehalt ist erledigt, siehe [10].
//   [10] Amtsblatt des Kantons Zug vom 3. Dezember 2026, Meldung RS-ZG15-0000000202 (amtsblattportal.ch/api/v1/
//       publications/2d08bd9b-8171-43f4-bef9-fa7f261fbeea/xml): alle Parameter wörtlich wie [9], ohne Vorbehalt. Nach
//       Ziff. 3 [9] wird erst «nach der Budgetberatung im Kantonsrat» veröffentlicht.
//   [11] Ausgleichskasse Zug, Broschüre «Prämienverbilligung 2027 im Kanton Zug» (PDF 23.12.2026): Richtprämien,
//       Jahrgänge (Erwachsene bis 2001, junge Erwachsene 2002–2008, Kinder 2009–2026), Steuerveranlagung 2025,
//       Frist 30. April 2027, 8 %, 70'000 / 99'900, 1/3 % je 100 Franken, unter 50 Franken keine Auszahlung.
//   [12] Steuerverwaltung Zug, Wegleitung zur Steuererklärung 2025 (Wegleitung_2025_StKtZug_A4_20251119.pdf, cdn.zg.ch):
//       S. 32/33 Berufskosten, S. 37 Versicherungsabzug, S. 38 Drittbetreuung. § 45 Abs. 1 [6]: die Abzüge nach § 30
//       lit. g, h und l werden jährlich an den Landesindex angepasst — die Beträge im Gesetzestext gelten darum nicht
//       unverändert für 2025. ⚠️ Dasselbe trifft den Datensatz 2026 (Steuerperiode 2024): die Wegleitung 2024 S. 37 nennt
//       3'400 / 5'100 / 1'100 statt 3'000 / 4'500 / 1'000. Nur die Untergrenze des Verdikts, nicht der Betrag; für die
//       letzten Tage des Jahres 2026 bewusst nicht geändert (Quellendatei, Nachtrag 28.12.2026).
//   IPVG [1] (Version 2661) und V IPVG [2] (Version 2185) sind am 28.12.2026 unverändert, ohne künftige Version;
//   das Steuergesetz [6] in der Version bis 31.12.2025 gilt auch für die Steuerperiode 2025.
//
// ⟨Überholt 28.12.2026, bleibt als Beleg:⟩ 2027 geprüft am 29.11.2026 (curl von diesem Rechner): die Werte 2027 sind NICHT publiziert — kein IPV_ZG_2027,
// ab 01.01.2027 bleibt es beim Jahres-Riegel (`jahrVorbei` → keine Zahl). Geprüft:
//   · https://zg.ch/de/gesundheit/krankenversicherung/praemienverbilligung — führt nur «Informationsbroschüre
//     Prämienverbilligung 2026», «Online-Berechnung Prämienverbilligung 2026» und «Regierungsratsbeschluss vom
//     20.11.2025 betreffend Prämienverbilligung 2026» (cdn.zg.ch …/gd-2025-083-rrb-praemienverbilligung-2026);
//   · https://www.akzug.ch/dienstleistungen/praemienverbilligung und …/online-services/merkblaetter/praemienverbilligung-ipv
//     — nur Broschüre 2026; https://www.akzug.ch/uploads/PDF-sonstige/Broschuere_IPV_2027.pdf → HTTP 404;
//   · https://zg.ch/de/news/2026/November (u. a. «Infos des Regierungsrats» 18.11. und 25.11.2026) — kein
//     Beschluss «Prämienverbilligung 2027». Fehlend also alle Jahreswerte des Regierungsrats (§ 5, § 6 Abs. 3 [1]):
//     Richtprämien, Prozentsatz, Reduktionsgrenze/Obergrenze, Mindestbeträge. Nicht fortgeschrieben.
//
// DAS MODELL IN EINEM SATZ
// Verbilligt wird die Summe der Richtprämien, soweit sie 8 % des massgebenden Einkommens
// übersteigt; über 70'000 wird der Anspruch je angefangene 100 Franken um 0,5 % gekürzt, über 89'900
// entfällt er (Werte 2026). 2027: um 1/3 % je angefangene 100 Franken, der Faktor auf drei Nachkommastellen
// gerundet, Ende bei 99'900 ([9] Ziff. 1.5). Kinder erhalten bei ungekürztem Anspruch mindestens 80 % ihrer Richtprämie — «Anspruch
// (höherer Betrag)» [5] zwischen Gesamtanspruch und Summe der Mindestbeträge.
//
// DER SATZ ÜBER EINZELPERSONEN
// [3] S. 5: «Die Grenzwerte für das massgebende Einkommen fallen bei Einzelpersonen und gewissen
// Haushalten mit nur einer erwachsenen Person tiefer aus.» Derselbe Satz steht in der Broschüre 2025
// [5] — im Jahr, dessen Beschluss [4] nur EINE Grenze kennt, und neben einem Beispiel für eine
// Einzelperson, das ohne weitere Grenze rechnet. Der Satz beschreibt die Formel: für eine Einzelperson
// endet der Anspruch schon bei 4'984.80 / 8 % = 62'310, unter 70'000; mit einem Kind bei 77'610.
// 2027: 5'202 / 8 % = 65'025, mit einem Kind 81'105 (derselbe Satz steht in [11] S. 5).
// ⟨Bis zur Fachprüfung stand hier, diese Grenzen seien nicht beziffert, und ZG zeigte keinen Betrag.⟩
//
// DAS EINKOMMEN IM BETRAG ⟨Fixrunde 2, Re-Review B3⟩
// Gerechnet wird mit allen erfassten Einkünften, die das Steuergesetz zum Reineinkommen zählt:
// Nettolohn, Nebenerwerb, Renten, dazu ERHALTENE Unterhaltsbeiträge (§ 22 lit. f [6]) und
// Familienzulagen (§ 16 Abs. 1 [6], Wegleitung Code 155 [8]) — beide als eigene Felder der App,
// ×12. Die Familienzulagen zählen wie in data/haushaltsEinnahmen.js ZUSÄTZLICH zum Lohn; stecken
// sie schon im erfassten Nettolohn, wären sie doppelt (steht im Vorbehalt). Vorher fehlten beide:
// 1 Kind, 4'000 + 1'500 Alimente + 300 Zulagen ergab 3'049 statt 1'321.
// Die ABZÜGE bis zum Reineinkommen (Berufskosten, Versicherungsprämien, bezahlte Unterhaltsbeiträge,
// Drittbetreuung …) rechnet der Betrag NICHT ab: die App kennt deren tatsächliche Höhe nicht. Der
// Betrag liegt darum eher zu tief (Vorbehalt: beide Richtungen).
//
// 🛑 KEIN VERDIKT AUS DER NÄHERUNG
// Ein «kein Anspruch» oder «unter dem Mindestbetrag» sagt die App nur, wenn es auch auf einer
// UNTERGRENZE des Reineinkommens gilt (`zgUntergrenzeAbzug`): die höchsten Abzüge, die ohne
// Einzelnachweis vorstellbar sind — Versicherungsabzug voll (§ 30 lit. g [6]: 3'000, ohne AHV-/
// Vorsorgebeiträge 4'500, + 1'000 je Kind, unabhängig von der erfassten Prämie, denn auch Lebens-,
// Unfallprämien und Sparzinsen zählen), bei Erwerbseinkommen die Berufskosten-Pauschale (3 %, 2'000–
// 4'000 [8]) plus Fahrkosten bis 6'000 und Verpflegung 3'200 [8], bezahlte Unterhaltsbeiträge ×12
// (§ 30 lit. c) und erfasste Kinderbetreuung ×12 bis 25'000 je Kind unter 14 (§ 30 lit. l). Sonst
// `zgNaeherung`. Für eine Einzelperson ohne Kinder heisst das: «kein Anspruch» erst ab rund
// 76'200 Nettolohn im Jahr (≈ 6'350 im Monat), nicht schon ab 62'310 (2027: ab rund 79'500, nicht ab 65'025).
// ⟨Bis zur Fixrunde 2 zog die Untergrenze nur den Versicherungsabzug ab, und nur bis zur erfassten
// Prämie — ohne Prämie gar nichts; und bei erfassten bezahlten Alimenten gab es nie ein Verdikt.⟩
// Nicht in der Untergrenze (unbeschränkt oder der App unbekannt): nachgewiesene höhere Berufskosten,
// Weiterbildung (§ 30 lit. n, bis 12'000), Krankheitskosten (§ 31), Spenden, Schuldzinsen,
// Einkäufe. Wer solche Abzüge hat, liegt tiefer — die Verdikt-Texte raten darum zur Anmeldung.
// Ein Verdikt «unter dem Mindestbetrag» ist damit praktisch nie erreichbar: die Untergrenze liegt
// mindestens 3'000 tiefer, der Anspruch dort also mindestens 240 höher (über 70'000 wegen der Kürzung weniger,
// aber weiterhin über 50).
//
// BEWUSST NICHT GEBAUT:
//   · Paare, Konkubinat, mehrere Erwachsene (§ 4 Abs. 2 [1]).
//   · junge Erwachsene (Jg. 2001–2007, für 2027 Jg. 2002–2008): mit den Eltern nur bei Kinderabzug (§ 7bis Abs. 1 [1]), ihr
//     Einkommen zählt mit [3] — fehlt der App.
//   · Quellenbesteuerte (§ 7 Abs. 1), EL (Abs. 2), Sozialhilfe (Abs. 3), Mutterschaftsbeiträge (Abs. 4).
//   · freiwillige Einkäufe 2. Säule, Liegenschaftsunterhalt über 20 % (§ 1 lit. b1/c1 [2]).
import {
  vermoegenSumme, einkommenJahr, rohesEinkommenJahr, geburtsjahr,
  jahrVorbei, mehrereErwachsene, ERWACHSEN, SAEULE_3A, KEIN_PRAEMIENDECKEL,
  kinderAlter, ALTER_UNERFASST, UEBER_18,
  ergebnisOhneAnspruch, ergebnisMitAnspruch,
} from './kantonsModell.js';
import { hauptlohnMonate } from '../utils/dreizehnter.js';
import { zahl } from '../utils/geld.js';

// Werte 2026, wörtlich aus [1]–[3] (Struktur [4]). Alle Beträge sind Jahresbeträge in CHF.
export const IPV_ZG = {
  jahr: 2026,
  // § 6 Abs. 2 [1]: «der vorletzten Steuerperiode» — [3]: «definitive Steuerveranlagung 2024».
  basisjahrAbstand: 2,
  // [3] S. 4: «Für das Jahr 2026 hat der Regierungsrat folgende Richtprämien festgelegt:
  // Erwachsene Fr. 4'984.80 · junge Erwachsene (2001 – 2007) Fr. 3'472.80 · Kinder und
  // Jugendliche (2008 – 2025) Fr. 1'224.00».
  richtpraemie: { e: 4984.80, j: 3472.80, k: 1224.00 },
  // [3] S. 5 und [4] Ziff. 1.2: «soweit sie 8,0 Prozent des massgebenden Einkommens übersteigen».
  selbstbehalt: 0.08,
  // [3] S. 5 und [4] Ziff. 1.5: «Pro 100 Franken, die das massgebende Einkommen die Grenze von
  // 70 000 Franken übersteigt, wird der ordentliche Anspruch … um 0,5 Prozent reduziert … auf die
  // nächsten 100 Franken aufgerundet. Übersteigt das massgebende Einkommen 89 900 Franken, besteht
  // kein Anspruch». Eine Grenze für alle — nicht «für Haushalte» (⟨korrigiert, Fachprüfung W3⟩).
  reduktion: { ab: 70000, obergrenze: 89900, jeHundert: 0.005, nachkommastellen: null },
  // [4] Ziff. 1.6, [3] S. 5: Kinder «mindestens 80 Prozent» bei nicht reduziertem Gesamtanspruch.
  mindestanteilKind: 0.8,
  // § 1 Abs. 1 lit. b [2]: «zuzüglich 10 % des Reinvermögens».
  vermoegenAnteil: 0.10,
  // § 6 Abs. 1 [1] und § 1 Abs. 1 lit. d [2]: «Kinderabzug in der Höhe von 8500 Franken pro Kind».
  kinderabzug: 8500,
  // [3] S. 6 und [4] Ziff. 1.4: «Ein Prämienbeitrag unter 50 Franken pro Jahr wird nicht ausbezahlt.»
  mindestbetrag: 50,
  // § 30 lit. g [6] (Steuerperiode 2024): «bis zum Gesamtbetrag von … 3000 Franken für die übrigen
  // steuerpflichtigen Personen. Für steuerpflichtige Personen ohne Beiträge gemäss den Bst. d und e
  // erhöhen sich diese Ansätze um die Hälfte. Diese Abzüge erhöhen sich um 1000 Franken für jedes
  // Kind». Nur für die Untergrenze des Verdikts, nicht für den Betrag.
  versicherungsabzug: { alleinstehend: 3000, ohneBeitraege: 4500, jeKind: 1000 },
  // [8] S. 32/33 und § 25 [6] (Steuerperiode 2024). Nur für die Untergrenze des Verdikts.
  berufskosten: { satz: 0.03, min: 2000, max: 4000, fahrkostenMax: 6000, verpflegungMax: 3200 },
  // § 30 lit. l [6]: Drittbetreuung «höchstens 25'000 Franken» je Kind, das «das 14. Altersjahr
  // noch nicht vollendet hat». Nur für die Untergrenze des Verdikts.
  drittbetreuung: { jeKind: 25000, unterAlter: 14 },
  // § 11 Abs. 1/2 [1]: Gesuch «bis 30. April»; verspätet «bis 30. September …, wenn … wichtige Gründe».
  frist: { monatTag: '04-30', verspaetetBis: '09-30' },
};

// Werte 2027, wörtlich aus [9]–[12]; alles Übrige unverändert aus [1] und [2] (siehe Kopf).
export const IPV_ZG_2027 = {
  ...IPV_ZG,
  jahr: 2027,
  // [9]/[10] Ziff. 1.1: «Fr. 5202.00 für Erwachsene, Fr. 3591.60 für junge Erwachsene von 19-25 Jahren und
  // Fr. 1286.40 für Kinder bis zu 18 Jahren».
  richtpraemie: { e: 5202.00, j: 3591.60, k: 1286.40 },
  // [9]/[10] Ziff. 1.2: «soweit sie 8,0 Prozent des massgebenden Einkommens übersteigen».
  selbstbehalt: 0.08,
  // [9]/[10] Ziff. 1.5: «Pro 100 Franken, die das massgebende Einkommen die Grenze von 70 000 Franken übersteigt, wird
  // der ordentliche Anspruch auf Prämienverbilligung um ⅓ Prozent reduziert. Der resultierende Reduktionsfaktor wird
  // kaufmännisch auf drei Nachkommastellen gerundet und für dessen Berechnung das massgebende Einkommen auf die
  // nächsten 100 Franken aufgerundet. Übersteigt das massgebende Einkommen 99 900 Franken, besteht kein Anspruch».
  reduktion: { ab: 70000, obergrenze: 99900, jeHundert: 1 / 300, nachkommastellen: 3 },
  // [9]/[10] Ziff. 1.3, 1.4 und 1.6: Kinderabzug 8500, unter 50 Franken keine Auszahlung, Kinder mindestens 80 Prozent.
  kinderabzug: 8500,
  mindestbetrag: 50,
  mindestanteilKind: 0.8,
  // [12] S. 37 (Steuerperiode 2025, Kantonssteuer): mit Zahlungen an 2. Säule/3a «Fr. 3 500», ohne «Fr. 5 300», «plus pro
  // Kind … Kantonssteuer Fr. 1 100». Nur für die Untergrenze des Verdikts.
  versicherungsabzug: { alleinstehend: 3500, ohneBeitraege: 5300, jeKind: 1100 },
  // [12] S. 32/33, wie 2024: «3 % des Nettolohnes, mindestens Fr. 2 000.– und höchstens Fr. 4 000.–», Fahrkosten
  // «Fr. 6 000.–», Verpflegung «Fr. 3 200.– im Jahr».
  berufskosten: { satz: 0.03, min: 2000, max: 4000, fahrkostenMax: 6000, verpflegungMax: 3200 },
  // [12] S. 34: bei Nebenerwerb «20 % der Nettoeinkünfte, mindestens Fr. 800.– und höchstens Fr. 2 400.– pro Jahr,
  // ohne besonderen Nachweis». Nur für die Untergrenze; im Datensatz 2026 nicht enthalten (siehe Quellendatei).
  nebenerwerb: { satz: 0.20, min: 800, max: 2400 },
  // [12] S. 38: «bis maximal Fr. 25 400.– (Kantons- und Gemeindesteuern) … das 14. Altersjahr noch nicht vollendet».
  drittbetreuung: { jeKind: 25400, unterAlter: 14 },
};

// Werte je Anspruchsjahr, gewählt nach dem Kalenderjahr (Muster wie IPV_SH_JAHRE). Fehlt ein Jahr, rechnet die App
// nicht — der Jahres-Riegel. Für 2028: erst eintragen, wenn der Beschluss im Amtsblatt steht.
export const IPV_ZG_JAHRE = { 2026: IPV_ZG, 2027: IPV_ZG_2027 };

export function zgWerte(jahr = new Date().getFullYear()) {
  return IPV_ZG_JAHRE[jahr] || null;
}

// Reduktionsfaktor nach Ziff. 1.5 ([4] für 2026, [9] für 2027). `werte`: Datensatz des Anspruchsjahres (Vorgabe 2026).
// Ein Drittel ergibt nie genau eine halbe Tausendstelstelle; Math.round rundet hier darum kaufmännisch.
export function zgReduktionsfaktor(me, werte = IPV_ZG) {
  const r = werte.reduktion;
  if (me <= r.ab) return 1;
  if (me > r.obergrenze) return 0;
  const aufgerundet = Math.ceil(me / 100) * 100;
  const faktor = Math.max(0, 1 - r.jeHundert * ((aufgerundet - r.ab) / 100));
  if (r.nachkommastellen === null) return faktor;
  const stellen = 10 ** r.nachkommastellen;
  return Math.round(faktor * stellen) / stellen;
}

// Reine Rechnung wie die Beispiele [5]. `personen`: 'e' | 'j' | 'k'; `me` = massgebendes Einkommen.
// `werte`: Datensatz des Anspruchsjahres (Vorgabe 2026). `richtpraemie` nur für die Beispiele 2025 [5]
// überschreibbar; die App rechnet mit den Werten des Jahres.
export function ipvZugRechnen({ personen, me, werte = IPV_ZG, richtpraemie = werte.richtpraemie }) {
  const p = werte;
  const summe = personen.reduce((s, c) => s + richtpraemie[c], 0);
  const me0 = Math.max(0, me);
  const selbstbehalt = p.selbstbehalt * me0;
  // Auf Rappen, wie die Beispiele; sonst bleibt am Nullpunkt ein Gleitkomma-Rest.
  const differenz = Math.max(0, Math.round((summe - selbstbehalt) * 100) / 100);
  const faktor = zgReduktionsfaktor(me0, p);
  const ordentlich = Math.round(differenz * faktor * 100) / 100;
  // [4] Ziff. 1.6 / § 7bis Abs. 2 [1]: nur bei nicht reduziertem Gesamtanspruch. Junge Erwachsene
  // 50 % nur für die Beispiele; die App erfasst sie nicht.
  const mindestgarantie = faktor === 1 && differenz > 0
    ? Math.round(personen.reduce((s, c) => s + (c === 'k' ? p.mindestanteilKind * richtpraemie.k : c === 'j' ? 0.5 * richtpraemie.j : 0), 0) * 100) / 100
    : 0;
  // [5] Beispiel 2: «Anspruch (höherer Betrag)».
  const total = Math.max(ordentlich, mindestgarantie);
  return {
    summe, selbstbehalt, differenz, faktor, ordentlich, mindestgarantie, total,
    nullpunkt: summe / p.selbstbehalt,
    grund: total >= p.mindestbetrag ? null : (total > 0 ? 'mindestbetrag' : 'ueberGrenze'),
  };
}

// Monatsfeld → Jahresbetrag; unlesbar oder negativ ⇒ 0 (wie BS/UR).
const jaehrlich = (v) => { const x = Number(v); return Number.isFinite(x) && x > 0 ? x * 12 : 0; };

// Erhaltene Unterhaltsbeiträge (§ 22 lit. f [6]) und Familienzulagen (§ 16 Abs. 1 [6], Code 155
// [8]) im Jahr — zählen zum massgebenden Einkommen (Fixrunde 2, B3).
export function zgWeitereEinkuenfte(f) {
  return jaehrlich(f.alimenteReceived) + jaehrlich(f.familienzulagen);
}

// Höchste Abzüge bis zum Reineinkommen, die ohne Einzelnachweis vorstellbar sind — nur für die
// Untergrenze des Verdikts (siehe Kopf «KEIN VERDIKT AUS DER NÄHERUNG»). `kinderJahre` = Alter im
// Anspruchsjahr; die Drittbetreuung zählt für Kinder unter 14 im Basisjahr (2 Jahre früher).
// `werte`: Datensatz des Anspruchsjahres (Vorgabe 2026).
export function zgUntergrenzeAbzug(f, kinderJahre, werte = IPV_ZG) {
  const p = werte;
  const b = p.berufskosten;
  const haupt = Math.max(0, Number(f.monthlyIncome || 0) * hauptlohnMonate(f.dreizehnter));
  const neben = Math.max(0, Number(f.sideIncome || 0) * 12);
  const lohn = Math.max(0, Number(f.monthlyIncome || 0) * hauptlohnMonate(f.dreizehnter) + Number(f.sideIncome || 0) * 12);
  // [8] S. 32: «Beträgt Ihr Einkommen weniger als Fr. 2 000.– pro Jahr, entspricht der zulässige
  // Abzug diesem geringeren Einkommen.»
  const pauschale = (betrag, { satz, min, max }) => Math.min(betrag, Math.min(max, Math.max(min, satz * betrag)));
  // Haupt- und Nebenerwerb: je eigene Pauschale [12]; es zählt der höhere der beiden Wege (Untergrenze).
  const pauschalen = p.nebenerwerb && haupt > 0 && neben > 0
    ? Math.max(pauschale(lohn, b), pauschale(haupt, b) + pauschale(neben, p.nebenerwerb))
    : pauschale(lohn, b);
  const berufskosten = lohn > 0 ? pauschalen + b.fahrkostenMax + b.verpflegungMax : 0;
  // § 30 lit. g [6]: ohne AHV-/Vorsorgebeiträge (ohne Erwerb) um die Hälfte höher — für die
  // Untergrenze der höhere Satz, sobald kein Lohn erfasst ist.
  const versicherung = (lohn > 0 ? p.versicherungsabzug.alleinstehend : p.versicherungsabzug.ohneBeitraege)
    + p.versicherungsabzug.jeKind * kinderJahre.length;
  const kleine = kinderJahre.filter((a) => a - p.basisjahrAbstand < p.drittbetreuung.unterAlter).length;
  const betreuung = Math.min(jaehrlich(f.childcare), p.drittbetreuung.jeKind * kleine);
  return berufskosten + versicherung + jaehrlich(f.alimentePaid) + betreuung;
}

// Reinvermögen ≈ erfasste Posten − Kreditkarte − Darlehen (die App führt kein Reinvermögen).
export function zgReinvermoegen(f) {
  return Math.max(0, vermoegenSumme(f) - Number(f.creditCardBalance || 0) - Number(f.loans || 0));
}

// Aufruf aus calculateIPV (config/cantonalData.js) für ZG mit Beleg. Keine Prämienregion (BAG: eine
// Region; die Richtprämie gilt kantonsweit, [4] Ziff. 1.1) — `brauchtPLZ: false`.
export function ipvZug(data, hh, ipvData, youngAdultsCount, orientierung) {
  const b = data.basis || {};
  const f = data.finanzen || {};
  // Anspruchsjahr = laufendes Kalenderjahr; für ein Jahr ohne Eintrag keine Zahl.
  const p = zgWerte();
  if (!p) return orientierung('jahr');
  const jahr = p.jahr;
  // Zweite Sicherung, falls je ein Datensatz eines vergangenen Jahres hereingereicht wird.
  if (jahrVorbei(jahr)) return orientierung('jahr');
  if (mehrereErwachsene(hh, b)) return orientierung('haushalt');
  // [3]: junge Erwachsene «2001 – 2007» ([11]: 2027 «2002 – 2008») — erwachsen ist, wer im Anspruchsjahr 26 wird.
  const geburt = geburtsjahr(b);
  if (!geburt || !ERWACHSEN.imAnspruchsjahr(jahr, geburt)) return orientierung('alter');
  // [3]: Kinder «2008 – 2025» ([11]: 2027 «2009 – 2026»); § 4 Abs. 3 [1]: Verhältnisse am 1. Januar. Ein im Anspruchsjahr
  // geborenes Kind zählt darum für dieses Jahr nicht (Fachprüfung #475 K2).
  const kinderListe = (hh.children || []).filter((c) => !(/^\d{4}-/.test(c.birthDate || '') && Number(c.birthDate.slice(0, 4)) >= jahr));
  const kinderJahre = kinderAlter(kinderListe, jahr, 1);
  if (ALTER_UNERFASST(kinderJahre)) return orientierung('alter');
  if (UEBER_18(kinderJahre)) return orientierung('haushalt');
  const kinderZahl = kinderJahre.length;
  if (rohesEinkommenJahr(f) < 0) return orientierung('einkommenNegativ');

  // § 1 Abs. 1 [2]: Reineinkommen + 10 % Reinvermögen + Säule 3a (lit. c, aufgerechnet — das
  // Nettoeinkommen der App trägt sie schon, Regel `voll`) − 8500 je Kind. Erhaltene Alimente und
  // Familienzulagen sind Einkünfte [6] (Fixrunde 2, B3).
  const me = Math.max(0, einkommenJahr(f, SAEULE_3A.voll) + zgWeitereEinkuenfte(f)
    + p.vermoegenAnteil * zgReinvermoegen(f) - p.kinderabzug * kinderZahl);
  const personen = ['e', ...kinderJahre.map(() => 'k')];
  const r = ipvZugRechnen({ personen, me, werte: p });

  // Keine Prämie im Modell und kein Deckel — begründet in KEIN_PRAEMIENDECKEL.ZG.
  void KEIN_PRAEMIENDECKEL.ZG;

  const cantonData = { ...ipvData, maxIncome: null };
  const basisjahr = jahr - p.basisjahrAbstand;
  // Das Gesuch ist Pflicht (§ 11 [1]), und ob es gestellt ist, weiss die App nicht: im Budget wird
  // darum nichts abgezogen (`gesuchNoetig`, gelesen von data/ipvAbzug.js) — Muster Neuenburg.
  const fristVorbei = new Date() > new Date(`${jahr}-${p.frist.monatTag}T23:59:59`);
  const gemeinsam = {
    canton: 'ZG', cantonData, jahr, vorbehaltKey: 'ipv.vorbehaltZG',
    extra: {
      jahrKey: 'ipv.jahrEineRegion', basisjahr,
      gesuchNoetig: true, gesuchNichtAbgezogenKey: 'ipv.zgGesuchNichtAbgezogen',
    },
  };

  if (r.grund) {
    // Kein oder zu kleiner Anspruch — aber nur als Aussage, wenn auch die Untergrenze des
    // amtlichen Einkommens nicht reicht (siehe Kopf).
    const unten = ipvZugRechnen({ personen, me: Math.max(0, me - zgUntergrenzeAbzug(f, kinderJahre, p)), werte: p });
    if (unten.total >= p.mindestbetrag) return orientierung('zgNaeherung');
    return ergebnisOhneAnspruch({
      ...gemeinsam,
      noteKey: r.grund === 'mindestbetrag' ? 'ipv.zgUnterMindestbetrag' : 'ipv.zgKeinAnspruch',
      // Die Obergrenze wechselt mit dem Jahr und steht darum nicht fest im Text.
      noteParams: { obergrenze: zahl(p.reduktion.obergrenze) },
    });
  }
  const annual = Math.round(r.total);
  const maxAnnual = Math.round(ipvZugRechnen({ personen, me: 0, werte: p }).total);
  // Das Gesuch ist Pflicht (§ 11 [1]): statt des Häkchens «Berechtigt» die Überschrift «nur auf
  // Antrag» (`antragNoetig`, Mechanik von GE in PremiumSubsidy.jsx) — Fixrunde 2.
  return ergebnisMitAnspruch({
    ...gemeinsam, annual, maxAnnual, youngAdultsCount,
    noteKey: fristVorbei ? 'ipv.zgFristVorbei' : 'ipv.zgFristLaeuft',
    noteParams: { jahr, folgejahr: jahr + 1 },
    extra: { ...gemeinsam.extra, antragNoetig: true },
  });
}
