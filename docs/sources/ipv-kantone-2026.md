# Prämienverbilligung (IPV) 2026 — amtliche Belege je Kanton

Stand der Recherche: **16.09.2026** (alle Quellen an diesem Tag abgerufen).
Betrifft `CANTONAL_IPV` und `calculateIPV()` in `src/config/cantonalData.js`
(Bau-Liste M13, Entscheid E9; Befund «Swiss 2» in `docs/audits/voll-review-L-2026-09-15.md`).

Zweck: Grundlage, um die heute zurückgehaltenen IPV-Beträge Kanton für Kanton wieder
freizugeben — **nur** dort, wo das kantonale Rechenmodell und seine Zahlen amtlich belegt
sind. Dieses Dokument ändert keinen Code.

## Regeln dieser Erhebung

- Als Beleg zählen nur amtliche Quellen: kantonales Gesetz/Verordnung, Regierungsratsbeschluss,
  Merkblatt, Wegleitung oder Rechner der zuständigen kantonalen Stelle bzw. Ausgleichskasse/SVA.
  Keine Vergleichsportale, keine Zeitungen, keine KI-Zusammenfassungen.
- Zitate sind wörtlich und in der Originalsprache. Zahlen ohne Beleg stehen als «nicht belegt»,
  nicht als Schätzung.
- **Beurteilung:**
  - **abbildbar** — Modell und Zahlen reichen, um in der App einen Betrag nach Kantonsmodell zu rechnen.
  - **teilweise** — Modell bekannt, Zahlen unvollständig (oder nur 2025 gefunden).
  - **nicht belegt** — Modell oder Zahlen nicht amtlich auffindbar.
- «abbildbar» heisst nicht «mit dem heutigen App-Modell abbildbar»: die App rechnet heute
  einen einheitlichen linearen Abbau (voller Betrag bei Einkommen 0, null bei `maxIncome`),
  den kein Kanton so kennt. Wer einen Kanton freigibt, muss dessen Modell nachbauen.
- Werte ändern sich jährlich (Richtprämien, Prozentsätze, Grenzen). Vor jeder Freigabe den
  Stand an der Quelle erneut prüfen; ab Herbst 2026 erscheinen die Werte für 2027.

**Erfasst:** 26 von 26 Kantonen. 21× abbildbar · 5× teilweise

## Übersicht

| Kt. | Kanton | Modell | Abbildbar? | Hauptquelle |
|---|---|---|---|---|
| ZH | Zürich | Referenzprämie (70 % der regionalen Durchschnittsprämie) minus Eigenanteil 8,8 % (Alleinstehende/Alleinerziehende) bzw. 11,0 % (Verheiratete) des massgebenden Einkommens (2026, nachträglich erhöht: RRB 980/2026); 3 Prämienregionen; Vermögensgrenze 150'000 / 300'000 | abbildbar | <https://svazurich.ch/unsere-produkte/weitere-produkte/krankenversicherung--kvg-/praemienverbilligung/leistung.html> |
| BE | Bern | Stufentabelle: fester Monatsbetrag je Prämienregion (3), Altersgruppe und Einkommensstufe (bis 9'000 / 17'000 / 25'000 / 35'000; Familien bis 45'000); Kinder und junge Erwachsene in Ausbildung Pauschalbetrag | abbildbar | <https://www.asv.dij.be.ch/content/dam/asv_dij/dokumente/de/pr%C3%A4mienverbilligung--informationen/Berechnungsschema%202026_de.pdf> |
| LU | Luzern | Richtprämie (3 Regionen) minus Selbstbehalt; der Prozentsatz beträgt 10 % + 0,00006 Prozentpunkte je Franken massgebendes Einkommen (progressiv); Kinder 80 % und junge Erwachsene in Ausbildung 50 % Verbilligung bis zu einer Familien-Einkommensgrenze; Vermögensgrenze 100'000 / 200'000 (+50'000 je Kind) | abbildbar | <https://srl.lu.ch/app/de/texts_of_law/866a> |
| UR | Uri | Summe der Richtprämien (eine Prämienregion) minus Selbstbehalt 8,5 % des PV-Einkommens (Nettoeinkünfte + 15 % des steuerbaren Vermögens); bis PV-Einkommen 90'000 Kinder mind. 80 % und junge Erwachsene in Ausbildung mind. 50 % verbilligt | gebaut (PR #464) | <https://rechtsbuch.ur.ch/app/de/texts_of_law/20.2213> |
| SZ | Schwyz | Richtprämie (90 % der EL-Durchschnittsprämie, eine Region) minus Selbstbehalt 11 % des anrechenbaren Einkommens; Anspruch nur, wenn das anrechenbare Einkommen unter Durchschnittsprämie + EL-Lebensbedarf + EL-Mietzins liegt (Stufe/Klippe, kein Auslaufen auf 0); Kinder mind. 80 %, junge Erw. in Ausbildung mind. 50 % | teilweise (Betragsformel und alle Zahlen 2026 belegt; die Anspruchsgrenze hängt aber von EL-Lebensbedarf und EL-Mietzinsregion ab und ist amtlich nur als «minimales Höchsteinkommen» für Mietzinsregion 3 / Kinder unter 11 publiziert) — **gebaut (PR #470), 28.09.2026**; zeigt zwischen minimalem Höchsteinkommen und Nullpunkt bewusst keine Zahl | <https://www.sz.ch/public/upload/assets/6155/361_100.pdf> |
| OW | Obwalden | Richtprämie − Selbstbehalt (9,5 % des anrechenbaren Einkommens bis CHF 35'000, darüber +0,01 %-Punkt je CHF 100); Anspruch nur bei anrechenbarem Einkommen < CHF 50'000 (mit Kindern +25'000 = < 75'000); Mindestanspruch Kinder 80 %, junge Erwachsene in Ausbildung 50 % | gebaut (PR #476) | <https://gdb.ow.ch/app/de/texts_of_law/851.12> |
| NW | Nidwalden | Selbstbehalt 10 % der «Summe der Steuerwerte» (Reineinkommen + Aufrechnungen + 20 % Reinvermögen); IPV = Richtprämie − Selbstbehalt; Kinder 80 % (Eltern ≤ CHF 100'000), junge Erwachsene in Ausbildung 50 % | gebaut (PR #486) — Familien im mehrdeutigen Band ohne Zahl | <https://gesetze.nw.ch/app/de/texts_of_law/742.111> |
| GL | Glarus | Richtprämie − Selbstbehalt; Selbstbehalt in Stufen 9–14 % des ganzen anrechenbaren Einkommens (bis 40'000: 9 % … über 80'000: 14 %); Kinder mind. 80 %, junge Erwachsene in Ausbildung mind. 50 % bei Haushalts-AE ≤ CHF 85'000; Richtprämie = 85 % (Kinder 100 %) der EDI-Durchschnittsprämie | gebaut (PR #487) | <https://gesetze.gl.ch/app/de/texts_of_law/VIII%20D/21/3> |
| ZG | Zug | Richtprämien − Selbstbehalt 8 % des massgebenden Einkommens; reduzierter Anspruch bei ME 70'000–89'900 (−0,5 % je CHF 100 über 70'000), darüber kein Anspruch; tiefere Grenzen für Einzelpersonen (Betrag nicht publiziert gefunden); Kinder/junge Erw. in Ausbildung mind. 80 % / 50 % | ~~teilweise — gebaut (PR #475), zeigt bewusst keinen Betrag~~ ⟨korrigiert 28.09.2026 abends⟩ **gebaut (PR #475), rechnet** — eine Grenze für alle (RRB 2025) | <https://www.akzug.ch/uploads/PDF-sonstige/Broschuere_IPV_2026.pdf> |
| FR | Freiburg | Prozent der regionalen Durchschnittsprämie (1 %–65 %) nach Tabelle, abhängig davon, um wie viel Prozent das anrechenbare Einkommen unter der gesetzlichen Grenze liegt (Einzelperson 37'000; Paar 65'000; Alleinerziehende 43'400; +14'000 je Kind); Kinder mind. 80 %, junge Erw. in Ausbildung mind. 50 %; 2 Prämienregionen | gebaut (PR #472, nachgeprüft 28.09.2026) | <https://assets.caisseavsfr.ch/Htdocs/Files/v/c24c23cead959f6952ac7c90174e13792ee122b03d8191e785de70ac0df833dd.pdf/memento_rpi_f_2026.pdf?download=1> |
| SO | Solothurn | Richtprämie (Durchschnittsprämie −30 %) minus Eigenanteil 10–16 % des massgebenden Einkommens (linear), Grenze MGE 74'000; Kinder ≥80 %, junge Erw. ≥50 % bis 74'000 | teilweise — **gebaut (PR #481), 28.09.2026; zeigt bewusst keinen Betrag**, weil die Eckpunkte der linearen Skala nicht publiziert sind (nur «kein Anspruch», wo sicher) | <https://www.akso.ch/uploads/PDF-Formulare-AKSO/IPV/2026-01-27-Verfuegung-Parameter-Individuelle-Praemie.pdf> |
| BS | Basel-Stadt | Stufentabelle: 22 Beitragsgruppen nach massgeblichem Haushaltseinkommen und Haushaltsgrösse (1–8 Pers.), fester Monatsbeitrag je Person (Erwachsene / junge Erw. / Kinder), Zuschlag bei alternativem Versicherungsmodell (AVM) | gebaut (PR #473) | <https://www.gesetzessammlung.bs.ch/api/de/versions/6727/pdf_file> |
| BL | Basel-Landschaft | Jahresrichtprämie minus 7,75 % des massgebenden Jahreseinkommens, mit harter Einkommensobergrenze je Berechnungseinheit (Einzelperson 31'000); Kinder ≥80 %, junge Erw. ≥50 % der Richtprämie | gebaut (PR #479) | <https://bl.clex.ch/api/de/versions/4310/pdf_file> |
| SH | Schaffhausen | Selbstbehalt: Summe der Richtprämien (2 Prämienregionen) minus 15 % des anrechenbaren Einkommens, höchstens 65 % der anrechenbaren Prämien, unter Fr. 100 keine Auszahlung | gebaut (PR #471, an der Quelle nachgeprüft 28.09.2026) | <https://rechtsbuch.sh.ch/api/de/versions/2086/pdf_file> |
| AR | Appenzell Ausserrhoden | Richtprämie minus Selbstbehalt 46 % von (massgebendes Einkommen − allgemeiner Lebensbedarf − 2'000 je Kind); harte Obergrenzen Einkommen (Alleinstehende 35'000) und Vermögen (120'000 / 200'000); Kinder 80 %, junge Erw. in Ausbildung 50 % der Richtprämie | gebaut (PR #480, an der Quelle nachgeprüft 28.09.2026) | <https://www.sovar.ch/uploads/SOVAR/Formulare/AK/Beitraege/Merkblatt-IPV-2026.pdf> |
| AI | Appenzell Innerrhoden | Richtprämie (Summe Haushalt) minus Selbstbehalt 7–12 % des massgebenden Gesamteinkommens (gestuft +0,125 %/Fr. 1'000 zwischen 45'000 und 85'000); Kinder/JE in Ausbildung Mindest-IPV 80 %/50 % der Richtprämie bis MGE 75'000 | gebaut (PR #485, an der Quelle nachgeprüft 28.09.2026) | <https://www.ai.ch/themen/gesundheit-alter-und-soziales/individuelle-praemienverbilligung/merkblatt-ipv/merkblatt-ipv-2024/@@download/file/Merkblatt%20IPV%202026.pdf> |
| SG | St. Gallen | Regionale Referenzprämie (3 Regionen) minus Belastungsgrenze in % des massgebenden Einkommens; Satz steigt linear pro Franken über einem Sockel (z. B. Alleinstehend ohne Kinder: 12,16 % bis 18'700, +0,0002 Prozentpunkte je Franken darüber); Vermögensgrenze 100'000; Minimalgarantie Kinder 80 % / JE in Ausbildung 50 % bis Einkommens-Obergrenze | abbildbar | <https://www.gesetzessammlung.sg.ch/api/de/versions/3847/pdf_file_with_annexes> |
| GR | Graubünden | Regionale Richtprämie (3 Regionen, 90 % der BAG-Durchschnittsprämie) minus Selbstbehalt nach Einkommenskategorie (5 % / 6,5 % / 8 % / 9 % / 10 % des anrechenbaren Einkommens); Kinder und JE in Ausbildung alternativ 100/75/50/25 % Verbilligung bis 65'000/70'000/75'000/80'000, höherer Betrag gilt | gebaut (PR #467; Kinder bis 80'000 ohne Zahl, Lesart offen) | <https://formulare.sva.gr.ch/downloads/ipv_wegleitung_d.pdf> |
| AG | Aargau | Summe Richtprämien Haushalt minus Einkommenssatz 17,5 % × massgebendes Einkommen (bereinigtes steuerbares Einkommen + 1/5 steuerbares Vermögen − Einkommensabzug je Haushaltstyp − Fr. 2'500 je Kind/JE in Ausbildung); Kinder/JE in Ausbildung bei Anspruch mind. 50 % der effektiven Prämie | abbildbar | <https://gesetzessammlungen.ag.ch/api/de/versions/3878/pdf_file_with_annexes> |
| TG | Thurgau | Feste Pauschalbeträge nach Kategorie der **einfachen satzbestimmenden Steuer zu 100 %** (nicht nach Einkommen): Erwachsene A ≤ 400 → 3'408 · B ≤ 600 → 2'556 · C ≤ 800 → 1'704; Kinder D ≤ 1'600 (Eltern) → 1'236; nur ohne steuerbares Vermögen (Fr. 0 nach Abzug der steuerfreien Beträge, StG § 53) | teilweise — belegt, gebaut ohne Zahl (PR #474, Steuerbetrag fehlt der App) | <https://www.rechtsbuch.tg.ch/api/de/versions/3027/pdf_file_with_annexes> |
| TI | Tessin | Quadratische Formel: Normbetrag = PMR − PMR × RD²/RDM², × kantonaler Koeffizient 76,5 %; RDM = Konstante × 50 % der Laps-Bedarfsgrenze | abbildbar — gebaut für Alleinstehende (PR #484) | <https://m3.ti.ch/CAN/RLeggi/public/index.php/index/nuovafinestra/atto/370/volume//numLegge/853.100> |
| VD | Waadt | Zwei Stufen. (1) «Subside ordinaire»: Monatsbetrag nach Formel mit Parametern je Kategorie (Max. bis C, Kurve bis A, Minimum bis B, darüber 0). (2) «Subside spécifique»: Prämie (höchstens Referenzprämie) minus ordentlicher Subside, soweit über 10 % des RDU. | gebaut (PR #VD-PR) — subside ordinaire; subside spécifique nur als Hinweis | <https://www.vd.ch/fileadmin/user_upload/themes/social/Prestations__assurance_et_soutien/Assurance_maladie/Subside/Arr%C3%AAt%C3%A9_subsides_2026_du_17-12-2025_-_publi%C3%A9.pdf> |
| VS | Wallis | Degressive Einkommensskala mit 7 Klassen: 70/50/40/30/20/10/5 % der regionalen Referenzprämie (Kinder 80 %), Grenzen je Haushaltstyp (allein/Ehepaar) und Kinderzahl. EL/Sozialhilfe 100 %. | gebaut (PR #477, nachgeprüft 28.09.2026) | <https://lex.vs.ch/app/de/texts_of_law/832.105> |
| NE | Neuenburg | 15 Klassen (S1–S15) nach revenu déterminant und Haushaltstyp/Kinderzahl; fester Monats-Höchstbetrag je Klasse und Alterskategorie (% einer Referenzprämie) | gebaut (PR #478) — ~~mit Vorbehalt: Webseite und Erlass nennen ab S3 unterschiedliche Monatsbeträge~~ ⟨28.09.2026: aufgelöst, der Unterschied ist der Décret RSN 821.104⟩ | <https://rsn.ne.ch/DATA/program/books/rsne/pdf/821.102.pdf> |
| GE | Genf | 8 Gruppen (+ Gruppe 9 nur für Kinder/junge Erwachsene) nach RDU und Haushalt; fester Monatsbetrag je Gruppe und Person (Erw. 348 → 55, junge Erw. 231, Kind 132), Grenzen +6'000 je Unterhaltspflicht | **gebaut 28.09.2026 (K31, PR #469)** | <https://www.ge.ch/document/baremes-categories-2026-subsides-assurance-maladie> |
| JU | Jura | Stufentabelle in 1'000er-Schritten des revenu déterminant (korrigiertes steuerbares Einkommen 2024); Erwachsene 225 → 15 CHF/Monat bis RDU 26'999; Kinder 100 und junge Erw. in Ausbildung 196 CHF pauschal bis 52'999; Vermögensgrenze 150'000; Familienzuschlag bis RDU 17'999 | gebaut, zeigt bewusst keine Zahl (PR #483, nachgeprüft 28.09.2026: steuerbares Einkommen fehlt der App) | <https://www.ecasjura.ch/Htdocs/Files/v/5f96a91e0eb5f044bed32b1e94ba290c44619d65fb5d3f26f4180819cda93fe4.pdf/Arrete-2026-avec-annexes.pdf?download=1> |

## Auffällige Befunde

- **Kein Kanton rechnet wie die App.** Die App rechnet einen einheitlichen linearen Abbau von
  `subsidySingle` (bei Einkommen 0) auf null (bei `maxIncome`), Familie = 2× Einzel, Kind = ½.
  Die Kantone nutzen entweder *Richtprämie minus Selbstbehalt in % des massgebenden
  Einkommens* (linear, aber mit kantonalen Richtprämien, Prozentsätzen und eigener Rechnung für
  Kinder/junge Erwachsene) oder *Stufentabellen* mit festen Monatsbeträgen je Person. Die
  Stufenkantone (u. a. BS, NE, GE, JU) rechnen nicht linear.
- **ZH:** Das Berechnungsbeispiel der SVA nennt als Referenzprämie Region 1 «CHF 5'776»; aus der
  regionalen Durchschnittsprämie (640 × 12 × 70 %) und den publizierten Einkommensgrenzen ergibt
  sich 5'376. An der Quelle nachgeprüft. Vermutlich Tippfehler im Beispiel — nicht übernehmen.
  Die SVA hält fest, dass die Grundlagen 2026 «bis zum Herbst 2026 noch angepasst werden» können.
- **NE:** Widerspruch zwischen Kantonsseite «Classifications et montants» (geändert 08.09.2026)
  und dem Erlass RSN 821.102 ab Klasse S3 (z. B. Erwachsene S3: Seite 515, Erlass 514). An beiden
  Quellen nachgeprüft. Kein Änderungsbeschluss gefunden. **Verbindlich bis auf Weiteres der
  Erlass**; beim OCAB nachfragen. ⟨28.09.2026: **aufgelöst** — die höheren Beträge der Seite sind Arrêté RSN 821.102 **plus** die ausserordentlichen Subsides des Grossen Rates (Décret RSN 821.104 vom 2.12.2025). Das OCAB-Blatt «Normes de classification valables en 2026» überschreibt seine Tabelle mit «Arrêté du 12.11.2025 (CE) + Décret du 02.12.2025 (GC)». Die App rechnet die Summe.⟩
- **GE:** Beträge stammen aus dem amtlichen Tarif-PDF «Barème subsides 2026»; der
  Indexierungsbeschluss des Conseil d'État für 2026 (Art. 9B RaLAMal) wurde nicht gefunden. Der
  Gesetzestext enthält noch die nicht indexierten Beträge.
- **JU:** Im Arrêté-PDF steht im Textlayer der Tabellenseite zusätzlich eine verdeckte Überschrift
  «pour l'année 2025»; sichtbar steht «pour l'année 2026». Die Werte wurden am Seitenbild geprüft.
  Wer das PDF maschinell ausliest, muss das beachten.
- **AG:** Die SVA-Aargau-Seite nennt «für das Bezugsjahr 2026» Fr. 6'070 und 19,25 %, steht aber
  unter «Berechnungsbasis für die Prämienverbilligung 2027». Die Rechtssammlung (V KVGG, Anhang 1)
  nennt für 2026 Fr. 5'830 und 17,5 % — an der Quelle nachgeprüft und übernommen. Dass die
  SVA-Werte 2027 betreffen, ist eine Vermutung.
- **SZ:** ~~Die 11 % Selbstbehalt stehen in den Merkblättern der Ausgleichskasse; der festlegende
  Kantonsratsbeschluss wurde nicht gefunden.~~ ⟨korrigiert 28.09.2026: der Kantonsratsbeschluss
  SRSZ 361.110 ist gefunden und nennt in § 1 «11%», siehe Abschnitt SZ, Nachprüfung 28.09.2026⟩
  Einkommensgrenzen sind nur für Mietzinsregion 3 publiziert.
- **VS:** Einkommenstabelle der Ausgleichskasse («Echelle définitive RIP 2026», 19.12.2025) nennt
  für «Alleinstehende mit 1 Kind», Kinderzeile, 63'000; der Medienanhang vom 03.02.2026 (Sätze
  «provisorisch») nennt 61'000. An der Tabelle nachgeprüft (63'000). Bei der Ausgleichskasse
  klären. Der Staatsratsbeschluss selbst wurde nicht gefunden.
- **TI:** Die Einkommensgrenze ist nirgends als Betrag publiziert; sie ergibt sich aus der
  quadratischen Formel und der Laps-Bedarfsgrenze (Zuordnung 18'709 nur aus dem IAS-Merkblatt
  geschlossen). Gegenprobe mit dem IAS-Rechner steht aus.
- **VD:** Die Notice vom Oktober 2025 ist überholt (Kinder 74 statt 114 Fr.); massgebend ist das
  Arrêté vom 17.12.2025. Die Formeln des Reglements stehen nur als Bild im Text.
- **BS:** Eine Zelle widerspricht sich (Gruppe 09, Erwachsene mit alternativem Modell): Verordnung
  und Bericht 240, Beitragstabelle des Amts 230. Es gilt die Verordnung.
- **SH:** Die SVA-Seite zeigt noch die Richtprämien 2025; die Werte 2026 stehen nur in der
  Verordnung.
- **AR:** Gesetzessammlung online nur «Stand 1. Januar 2017»; Zahlen 2026 aus dem Merkblatt der
  Kasse. Gesetzesrevision hängig.
- **SO / GL / ZG / TG:** nur teilweise. SO: Ankerpunkte der linearen Eigenanteil-Skala (10–16 %)
  nicht publiziert, Richtprämien ohne Angabe Monat/Jahr. GL: Richtprämien 2026 nur abgeleitet (85 % der
  EDI-Durchschnittsprämie), gl.ch antwortet mit HTTP 403. ZG: Einzelpersonen-Grenze nicht
  beziffert, nur über den Online-Rechner ermittelbar (bewusst nicht abgeschickt). TG: rechnet mit
  dem Steuerbetrag (einfache Steuer), nicht mit dem Einkommen.

## Folge für die App

**Richtung der Abweichung: Die App-Höchstbeträge sind zu tief, nicht zu hoch.** In jedem
Kanton, für den ein belegter Höchstbetrag vorliegt, liegt `subsidySingle` (App 2'100–3'600
CHF/Jahr) unter dem amtlichen Betrag für eine erwachsene Einzelperson ohne Einkommen (amtlich
rund 2'650–7'330 CHF/Jahr, in den meisten Kantonen 4'400–6'100). Der lineare Abbau der App
drückt den Betrag zusätzlich. Die **Einkommensgrenzen** weichen in beide Richtungen ab: in FR,
BL, BS, BE, AR, VD, VS, TI, SG, SH und JU ist die App-Grenze für Einzelpersonen zu hoch (die App nennt Personen
berechtigt, die es nicht sind), in NW, OW, ZH, GE, NE und SO zu tief; in SZ ist die Grenze nur für eine Mietzinsregion publiziert und nicht vergleichbar. Grenzen mit «abgel.» sind aus den belegten Parametern gerechnet.

Zusätzliche Modell-Lücken der App: Prämienregionen (u. a. ZH, BE, LU, FR, SG, GR, SH, VS) fehlen;
Vermögen zählt in mehreren Kantonen zum massgebenden Einkommen oder schliesst aus (TG: jedes
steuerbare Vermögen über 0); Kinder und junge Erwachsene in Ausbildung haben bundesrechtlich
Mindestanteile (80 % / 50 %), die die App als «Kind = ½ Einzel» nicht abbildet; der Weg
(automatisch oder Antrag mit Frist) stimmt in der App nicht überall (z. B. GL: Antrag bis 31.01.,
die App sagt «automatisch aus Steuerdaten»).

Vergleich Einzelperson, erwachsen, ohne Kinder (App-Werte aus `src/config/cantonalData.js`;
«abgel.» = aus den belegten Parametern gerechnet, kein amtlich publizierter Wert; Regionen: R1 =
teuerste Region):

| Kt. | App `maxIncome` | App `subsidySingle` | Belegte Grenze / Nullpunkt | Belegter Höchstbetrag/Jahr |
|---|---|---|---|---|
| ZH | 54'900 | 3'000 | 64'000 (R1) | 5'376 (R1, abgel. aus 70 % × 640 × 12) |
| BE | 45'000 | 2'400 | 35'000 (R1) | 2'652 (R1, tiefste Stufe) |
| LU | 54'000 | 2'700 | ≈ 44'434 (abgel.) | 5'628 (R1) |
| SZ | 48'000 | 2'400 | 43'554 (Mietzinsregion 3; Grenze abhängig von EL-Beträgen) | 5'583.60 |
| UR | 42'000 | 2'100 | ≈ 51'388 (abgel.) | 4'368 |
| OW | 42'000 | 2'100 | ≈ 46'900 (abgel.), harte Grenze 50'000 | 5'018.40 |
| NW | 45'000 | 2'250 | 54'000 Summe Steuerwerte (abgel.) | 5'400 |
| GL | 42'000 | 2'100 | ≈ 50'000 (abgel.) | 5'446.80 (abgel., Richtprämie nicht amtlich beziffert) |
| ZG | 60'000 | 3'600 | ≈ 62'310 (abgel.); tiefere Einzelpersonen-Grenze nicht beziffert | 4'984.80 |
| FR | 48'000 | 2'400 | 37'000 | 4'438.20 (R1) · 4'087.20 (R2) |
| SO | 48'000 | 2'400 | 74'000 (inkl. 50 % des satzbestimmenden Vermögens) | nicht eindeutig: Richtprämie «422.-» ohne Angabe Monat/Jahr |
| BS | 54'000 | 3'000 | 49'375 | 5'328 (444/Monat, tiefste Gruppe) |
| BL | 51'000 | 2'700 | 31'000 | 4'596 |
| SH | 45'000 | 2'250 | ≈ 39'647 (abgel., R1; die SVA nennt den Wert als Schwelle für den Formularversand) | 3'865.55 (R1) |
| AR | 42'000 | 2'100 | 35'000 | 6'025.20 |
| AI | 42'000 | 2'100 | ≈ 55'000–56'000 (abgel.) | 4'640 |
| SG | 48'000 | 2'400 | ≈ 36'000–39'000 je Region (abgel.) | 5'681.40–6'285.60 je Region |
| GR | 45'000 | 2'250 | 52'320–59'160 je Region (abgel.) | 5'232–5'916 je Region |
| AG | 51'000 | 2'700 | ≈ 41'814 bereinigtes steuerbares Einkommen (abgel.) | 5'830 |
| TG | 48'000 | 2'400 | keine Einkommensgrenze (Stufen nach Steuerbetrag) | 3'408 (höchste Stufe) |
| TI | 45'000 | 2'400 | ≈ 35'547 verfügbares Einkommen (abgel.) | 6'132 |
| VD | 54'000 | 3'000 | 50'000 (revenu déterminant) | 3'972 (331/Monat, ordentlicher Subside; dazu allenfalls subside spécifique) |
| VS | 45'000 | 2'400 | 38'500 | 4'712 (Region I) · 4'040 (Region II), abgel. aus 70 % der Referenzprämie |
| NE | 48'000 | 2'400 | 50'600 | 7'332 (611/Monat, S1) |
| GE | ~~60'000~~ → null (Modul setzt 50'000 / 151'000 + 6'000 je weiteres Kind) | ~~3'600~~ → null | 50'000 | 4'176 (348/Monat, G1) — **gebaut 28.09.2026** |
| JU | 42'000 | 2'100 | 26'999 | 2'700 (225/Monat) |

---

## ZH — Zürich

**Beurteilung:** abbildbar
**Modell (kurz):** Referenzprämie (70 % der regionalen Durchschnittsprämie) minus Eigenanteil 8,8 % (Alleinstehende/Alleinerziehende) bzw. 11,0 % (Verheiratete) des massgebenden Einkommens (seit RRB 980/2026, vorher 8,4 % / 10,5 %); 3 Prämienregionen; Vermögensgrenze 150'000 / 300'000
**Zuständig / Weg:** SVA Zürich; Antragsformular wird automatisch zugestellt (Basis Steuerfaktoren 2023), sonst Online-Nachmeldung; Antrag 2026 bis spätestens 31. März 2027; provisorische Auszahlung von 80 %, definitive Abrechnung nach Steuerfaktoren 2026
**Gültigkeit:** 2026 festgelegt (RRB Nr. 947/2025), Auszahlung provisorisch; laut SVA können die Berechnungsgrundlagen «bis zum Herbst 2026 noch angepasst werden» (2025 wurde rückwirkend gesenkt)

### Rechenmodell
> «Die Höhe der Prämienverbilligung hängt ab vom massgebenden Einkommen, vom Eigenanteil und von der Referenzprämie.» — Quelle [1]

> «Die Referenzprämie im Kanton Zürich beträgt ab dem Jahr 2026 neu 70 Prozent der regionalen Durchschnittsprämie.» — Quelle [1]

> «Für 2026 beträgt dieser 10,5 Prozent des massgebenden Einkommens für Verheiratete und registrierte Partnerinnen und Partner sowie 8,4 Prozent für die übrigen Personen (gemäss Regierungsratsbeschluss Nr. 947/2025).» — Quelle [2]

> «Familien mit massgebendem Einkommen unterhalb dieser Grenzen zahlen für ihre minderjährigen Kinder nur 20 Prozent und für volljährige Kinder in Ausbildung 50 Prozent der massgebenden Prämien.» — Quelle [2]

Formel (aus [1]): IPV = Referenzprämie − Eigenanteil × massgebendes Einkommen. Beispiel [1]: «Referenzprämie (70 Prozent der regionalen Durchschnittsprämie, Region 1) CHF 5'776 · Abzüglich Eigenanteil (8.4 Prozent vom massgebenden Einkommen; CHF 20'000) - CHF 1'680 · Höhe der Prämienverbilligung 2026 CHF 4'096».

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Referenzprämie | 70 % der regionalen Durchschnittsprämie | [1], [2] |
| Eigenanteil Alleinstehende/Alleinerziehende | 8,8 % des massg. Einkommens (bis RRB 980/2026: 8,4 %) | [11] (vorher [1], [2]) |
| Eigenanteil Verheiratete/eingetr. Partnerschaft | 11,0 % des massg. Einkommens (bis RRB 980/2026: 10,5 %) | [11] (vorher [1], [2]) |
| Regionale Durchschnittsprämie 2026, Region 1 (Stadt Zürich) | Erw. 640 · junge Erw. (19–25) 459 · Kinder 154 CHF/Monat | [3] |
| Regionale Durchschnittsprämie 2026, Region 2 | Erw. 584 · junge Erw. 420 · Kinder 140 CHF/Monat | [3] |
| Regionale Durchschnittsprämie 2026, Region 3 | Erw. 544 · junge Erw. 389 · Kinder 130 CHF/Monat | [3] |
| Einkommensgrenze Einzelperson >25, keine Kinder | R1 64'000 · R2 58'400 · R3 54'400 | [4] |
| Einkommensgrenze Einzelperson 18–25, keine Kinder | R1 45'900 · R2 42'000 · R3 38'900 | [4] |
| Einkommensgrenze Einzelperson >25, 1/2/3 Kinder, R1 | 79'400 / 94'800 / 110'200 | [4] |
| Einkommensgrenze Einzelperson >25, 1/2/3 Kinder, R2 | 72'400 / 86'400 / 100'400 | [4] |
| Einkommensgrenze Einzelperson >25, 1/2/3 Kinder, R3 | 70'500 / 80'400 / 93'400 | [4] |
| Einkommensgrenze Verheiratete >25, 0/1/2/3 Kinder, R1 | 102'400 / 114'720 / 127'040 / 139'360 | [4] |
| Einkommensgrenze Verheiratete >25, 0/1/2/3 Kinder, R2 | 93'440 / 104'640 / 115'840 / 127'040 | [4] |
| Einkommensgrenze Verheiratete >25, 0/1/2/3 Kinder, R3 | 87'040 / 97'440 / 107'840 / 118'240 | [4] |
| Einkommensgrenze Verheiratete 18–25, 0 Kinder | R1 73'440 · R2 67'200 · R3 62'240 | [4] |
| Familien-Einkommensobergrenze (Kinder 20 % / junge Erw. in Ausbildung 50 %) | 70'500 (nur minderjährige Kinder) · 94'000 (mind. ein junger Erw. in Ausbildung) | [2] |
| Vermögensobergrenze | Alleinstehende 150'000 · Verheiratete und Alleinerziehende 300'000 | [1], [4] |
| Vermögensfreibetrag (10 % des Übersteigenden zählt als Einkommen) | Alleinstehende 75'000 · Verheiratete und Personen mit Kindern 150'000 | [1] |
| Provisorische Auszahlung | 80 % des IPV-Betrags | [5] |
| Eigenanteile 2027 (bereits publiziert, nur Hinweis) | 11,8 % Verheiratete · 9,4 % Alleinstehende | [1] |

Plausibilitätsprüfung (eigene Rechnung, kein Zitat): 640 × 12 × 70 % = 5'376; 64'000 × 8,4 % = 5'376 → die Einkommensgrenze [4] ist genau der Punkt, an dem Referenzprämie = Eigenanteil. Gleiches gilt für junge Erwachsene (459 × 12 × 0,7 = 3'855.60; 45'900 × 8,4 % = 3'855.60) und Verheiratete (2 × 5'376 = 10'752; 102'400 × 10,5 % = 10'752). Das Modell ist damit konsistent nachrechenbar.
⚠️ **Widerspruch in der Quelle:** Das Berechnungsbeispiel [1] nennt als Referenzprämie Region 1 «CHF 5'776»; aus [3] ergibt sich 5'376. Die Einkommensgrenzen [4] stützen 5'376. Das Beispiel auf der SVA-Seite ist vermutlich ein Tippfehler — in der App nicht übernehmen, bei SVA Zürich nachfragen.

### Massgebendes Einkommen
> «Total der Einkünfte (Ziff. 199 der Steuererklärung) abzüglich Total der Abzüge (Ziff. 299 der Steuererklärung) abzüglich Krankheits- und Unfallkosten (Ziff. 320 …) abzüglich Sozialabzüge für Kinder und unterstützte Personen (Ziff. 370, 372 und 374 …) zuzüglich Verluste aus der Nutzung von Liegenschaften und Privatvermögen (Ziff. 188 …) zuzüglich Beiträge an die gebundene Selbstvorsorge 3a (Ziff. 260 und 261 …) zuzüglich Beiträge an die AHV, IV und 2. Säule (Ziff. 280 …) zuzüglich Vermögensanteil» — Quelle [1]

> «Bei quellenbesteuerten Personen entspricht das massgebende Einkommen dem steuerbaren Einkommen unter Berücksichtigung des Kinderabzuges.» — Quelle [1]

Selbständige: «7.5 % der Einkünfte aus selbständiger Erwerbstätigkeit … Oder höchstens die Summe der Beiträge an die 2. und 3. Säule» — Quelle [1]. Basis: Steuerfaktoren des Antragsjahrs 2026 («frühestens ab Herbst 2027» bekannt) [4].

### Abweichung zur App
Der heutige App-Wert (maxIncome/subsidySingle ZH) lag dem Unteragenten nicht vor. Belegte Vergleichsgrössen: Einzelperson >25 ohne Kinder, Region 1: Einkommensgrenze 64'000, IPV bei Einkommen 0 = 5'376 CHF/Jahr (Region 2: 58'400 / 4'905.60; Region 3: 54'400 / 4'569.60, eigene Rechnung aus [3]). Der Abbau ist in ZH tatsächlich linear (8,4 % je Franken Einkommen) — das App-Modell «voll bei 0, null bei maxIncome» passt strukturell, aber nur mit regionsabhängiger Grenze und getrennter Rechnung für Kinder/junge Erwachsene.

### Offen / nicht gefunden
- Rechtstext RRB Nr. 947/2025 und EG KVG / Verordnung selbst nicht geöffnet (Zahlen aus Medienmitteilung Regierungsrat und SVA-Seiten).
- Ausdrückliche amtliche Bestätigung, dass die IPV-«regionale Durchschnittsprämie» identisch mit der EL-Tabelle [3] ist, fehlt; nur durch die Nachrechnung gestützt. Widerspruch 5'776 vs. 5'376 im SVA-Beispiel ungeklärt.
- Genaue Rechnung für Kinder (20 % bzw. 50 % der «massgebenden Prämien» unterhalb der Familiengrenze) und Zusammenspiel mit dem Eigenanteil nicht im Detail publiziert gefunden.
- Mögliche rückwirkende Anpassung 2026 im Herbst 2026 («bis zum Herbst 2026 noch angepasst») — Stand heute nicht geprüft, ob schon erfolgt.

### Quellen
1. Prämienverbilligung: Leistung, SVA Zürich, Stand ohne Datum (enthält bereits Eigenanteile 2027). https://svazurich.ch/unsere-produkte/weitere-produkte/krankenversicherung--kvg-/praemienverbilligung/leistung.html — abgerufen 16.09.2026
2. Medienmitteilung «Kanton legt Prämienverbilligungen 2026 fest», Kanton Zürich (Regierungsrat), 23.09.2025. https://www.zh.ch/de/news-uebersicht/medienmitteilungen/2025/09/kanton-legt-praemienverbilligungen-2026-fest.html — abgerufen 16.09.2026
3. Regionale Durchschnittsprämie (Höhe der regionalen Durchschnittsprämie 2026), SVA Zürich, Stand ohne Datum. https://svazurich.ch/unsere-produkte/weitere-produkte/weitere-leistungen/ergaenzungsleistungen/regionale-durchschnittspraemien.html — abgerufen 16.09.2026
4. Prämienverbilligung 2026: Einkommensgrenzen 2026, SVA Zürich, Stand ohne Datum. https://svazurich.ch/ihr-anliegen/privatpersonen/praemienverbilligung/praemienverbilligung_2026/einkommensgrenzen-2026.html — abgerufen 16.09.2026
5. Kundeninformation: Prämienverbilligung 2026, SVA Zürich, V 05.2025 (PDF). https://svazurich.ch/dam/sva-dokumente/4000_ipv/4000_vl3_ipv_kundeninformation_2026.pdf — abgerufen 16.09.2026

### Nachprüfung 19.09.2026 (K31, Einbau in die App)
Alle Quellen [1]–[5] erneut abgerufen. **Werte 2026 unverändert** (Eigenanteil 8,4 % / 10,5 %,
Referenzprämie 70 %, Durchschnittsprämien, alle 36 Einkommensgrenzen). Das Beispiel [1] nennt
weiterhin «CHF 5'776». Der Hinweis «Die Berechnungs­grundlagen können vom Regierungsrat bis zum
Herbst 2026 noch angepasst werden» steht weiter auf [4]; eine Anpassung 2026 wurde nicht gefunden.

Neu gefunden (schliesst die Lücken unter «Offen»):

- **Kinder-Mindestanspruch** — RRB Nr. 297/2025 vom 19.03.2025, Dispositiv II–IV [6]: «Die
  massgebenden Prämien zur Berechnung des Mindestanspruchs von Kindern und jungen Erwachsenen in
  Ausbildung nach Art. 65 Abs. 1bis KVG werden auf 84% der regionalen Durchschnittsprämien 2026
  festgesetzt.» · Familiengrenze 70 500 (nur minderjährige Kinder) bzw. 94 000 · «Zur Verminderung
  der Fehlanreize bei Einkommen über den […] Einkommensgrenzen wird für 2026 eine Abzugsquote von
  60% auf der Differenz zwischen Einkommen und Einkommensgrenze festgesetzt.»
- **Verteilung und Erhöhung** — EG KVG (LS 832.01) [7] § 6 Abs. 3/4: «Die Referenzprämien werden
  zusammengezählt.» «Die Prämienverbilligung wird entsprechend der Höhe der Referenzprämien auf
  die Personen der Gruppe aufgeteilt.» § 7 Abs. 1: «Wird mit einem gemäss § 6 Abs. 4 bestimmten
  Prämienverbilligungsanteil der Mindestanspruch einer Person gemäss Art. 65 Abs. 1bis KVG nicht
  eingehalten, wird die Prämienverbilligung dieser Person entsprechend erhöht.»
- **Deckel** — EG KVG § 4 Abs. 3: «Ist die Bruttoprämie einer anspruchsberechtigten Person tiefer
  als die Referenzprämie, erhält sie höchstens die Bruttoprämie als Prämienverbilligung.»
- **Gegenprobe**: alle 36 Einkommensgrenzen 2026 aus [4] ergeben sich exakt als Nullpunkt
  «Summe der Referenzprämien ÷ Eigenanteilssatz», mit minderjährigen Kindern mindestens 70 500
  (Test `src/config/__tests__/ipvZuerich.test.js`).
- **Nicht eindeutig**: ob die Abzugsquote 60 % über 70 500 je Kind oder je Familie abgezogen
  wird; die Tabelle [4] nennt in diesen Fällen 70 500 als Grenze, ohne Abbau-Zone. Die App rechnet
  in dieser Zone bewusst keinen Betrag. Die Erheblichkeitsgrenze (§ 22 EG KVG) ist in der
  geprüften Fassung der VEG KVG nicht beziffert.
- **2027 ist bereits amtlich publiziert** (nur Hinweis, nicht eingebaut): Eigenanteil 11,8 % /
  9,4 % [1]; Durchschnittsprämien 2027 Region 1/2/3 Erw. 665/607/566, junge Erw. 477/437/405,
  Kinder 160/146/136 CHF/Monat [3]; Einkommensgrenzen 2027 (z. B. Einzelperson >25, Region 1:
  59'420) [8]; Familiengrenze 2027 laut Tabelle 71 200 [8].

### Fachprüfung 20.09.2026 (swiss-precision-pruefer, alle Quellen erneut abgerufen)

Bestätigt: Modell, Sätze, Durchschnittsprämien, alle 36 Grenzen, Verteilung, Deckel,
Kinder-Mindestanspruch, Vermögensregel und die 37 Gemeinden der Region 2. Neu belegt und in
den Code übernommen:

- **Altersstichtag** — EG KVG § 8 [7]: «Richten sich die Prämienverbilligungsbeiträge nach dem
  Alter der anspruchsberechtigten Person, ist für das ganze Jahr das **Alter am Ende des
  Vorjahres** massgebend.» Für 2026 zählt also das Alter am 31.12.2025. Der Code rechnete
  zuerst das Alter *im* Anspruchsjahr — ein Jahr zu viel, wodurch 25-Jährige als Erwachsene
  galten und einen Betrag sahen. Korrigiert.
- **Säule 3a** — EG KVG § 5 Abs. 1 lit. b [7]: Beiträge an die gebundene Selbstvorsorge werden
  dem massgebenden Einkommen **hinzugerechnet**. Das Feld `finanzen.pension3a` fehlte in der
  Näherung; ohne es war das Einkommen zu tief und der Betrag zu hoch. Korrigiert.
- **Die beiden Eigenanteilssätze stützen sich gegenseitig** — EG KVG § 3 Abs. 3 [7]: «Der
  Eigenanteil für Einzelpersonen und Alleinerziehende beträgt 80% des Eigenanteils für
  Verheiratete» (8,4 = 0,8 × 10,5; 2027: 9,4 ≈ 0,8 × 11,8).
- **Abzugsquote über der Familiengrenze** — RRB 297/2025 [6], S. 4: «Ist die Einkommensgrenze
  erreicht, wird 60% des zusätzlichen Einkommens **vom Mindestanspruch** abgezogen.» Singular
  und eine Grenze je Familie sprechen für die Familien-Lesart; die App rechnet in dieser Zone
  weiterhin bewusst nicht.
- **Das Rechenbeispiel auf [2] ist ein Zahlendreher**, unabhängig bestätigt: 0,7 × 640 × 12 =
  5'376, und nur 5'376 erklärt die publizierte Grenze 64'000 (× 8,4 %). Ebenso 459 → 45'900 und
  2 × 5'376 → 102'400. Drei Tabellenwerte stützen 5'376, keiner 5'776. **Der SVA melden.**
- **Hinweis für den 2027-Einbau:** Die publizierten Grenzen 2027 sind *nicht* exakt
  «Summe ÷ Satz» (R1 Erw. 59'420 statt 59'425.53; R2 54'235 statt 54'242.55; R3 50'570 statt
  50'578.72). Der Exaktheits-Test müsste dafür angepasst werden.

Offen geblieben (nicht im Code): Das massgebende Vermögen ist amtlich das **steuerbare
Gesamtvermögen** (inkl. Liegenschafts-Steuerwert, abzüglich Schulden); die App summiert nur
Wertschriften, Sparkonto und übrige Vermögenswerte. Ebenso fehlen die amtlichen Abzüge
(Berufsauslagen, Versicherungsabzug, Sozialabzüge für Kinder). Beides ist in der Bau-Liste
vermerkt.

6. RRB Nr. 297/2025, Krankenversicherung (IPV 2026; Eckwerte erste Phase), Kanton Zürich. https://www.zh.ch/bin/zhweb/publish/regierungsratsbeschluss-unterlagen./2025/297/RRB-2025-0297.pdf — abgerufen 19.09.2026
7. Einführungsgesetz zum Krankenversicherungsgesetz (EG KVG), LS 832.01, Fassung «1. 10. 23 - 122». https://www.notes.zh.ch/appl/zhlex_r.nsf/WebView/B1FF7F0CFD47699AC12589F20029EC6C/$File/832.01_29.4.19_122.pdf — abgerufen 19.09.2026
8. Prämienverbilligung 2027: Einkommensgrenzen 2027, SVA Zürich. https://svazurich.ch/ihr-anliegen/privatpersonen/praemienverbilligung/praemienverbilligung_2027/einkommensgrenzen-2027.html — abgerufen 19.09.2026, erneut 28.09.2026

### Vorbereitung 2027 (28.09.2026, Werte je Jahr im Code)

Alle Quellen am 28.09.2026 zwischen 16:10 und 16:35 neu abgerufen (curl, Gegenprobe mit erfundener
Adresse je Host → 404). **Ergebnis: 2027 ist im Code vorbereitet, rechnet aber noch nicht.** Ab
01.01.2027 zeigt die App für ZH weiter keine Zahl (Grund `jahr`), bis Referenzprämie und
Durchschnittsprämien 2027 amtlich nachzulesen sind. Für 2026 ändert sich nichts.

Heute an der Quelle gelesen:

| Grösse 2027 | Wert | Quelle | Status |
|---|---|---|---|
| Eigenanteil | 9,4 % übrige · 11,8 % Verheiratete | [1] «Für das Jahr 2027 gelten folgende Eigenanteile» | ⟨überholt 19.10.2026: beschlossen, RRB 980/2026 Disp. I — Nachtrag unten⟩ **provisorisch** — [9] Disp. VI: Gesundheitsdirektion setzt ihn provisorisch fest; «Im September 2026 wird der Regierungsrat den Eigenanteilssatz für die IPV 2027 definitiv festlegen» (Erw. 4). Ein solcher Beschluss war am 28.09. nicht auffindbar (Medienmitteilung nach Vorjahres-Muster → 404, abgeleitete Adresse, kein Negativbefund). |
| Referenzprämie | ⟨überholt 19.10.2026: 70 %, RRB 980/2026 Disp. I⟩ **nicht publiziert** | [9] Erw. 3f: Gesundheitsdirektion ermächtigt, «eine höhere Referenzprämie provisorisch festzulegen»; definitiv «im September 2026». [1] sagt nur «ab dem Jahr 2026 neu 70 Prozent». | im Code `null` |
| Regionale Durchschnittsprämien | ⟨überholt 19.10.2026: provisorisch publiziert, Nachtrag unten⟩ **heute nicht nachzulesen** | [3] zeigt am 28.09.2026 nur die Tabellen 2023–2026; kein 2027-PDF verlinkt. | im Code `null` |
| Massgebende Prämie (Kinder-Mindestanspruch) | **83 %** der RDP 2027 (2026: 84 %) | [9] Disp. II | neu — stand in keiner früheren Notiz |
| Familiengrenze | 71 200 (nur minderjährige Kinder) · 94 900 (mind. ein junger Erw. in Ausbildung) | [9] Disp. III | belegt |
| Abzugsquote über der Familiengrenze | 60 % | [9] Disp. IV | belegt |
| Vermögensobergrenzen | 300 000 (Gruppen nach § 6 Abs. 1) · 150 000 (übrige) | [9] Disp. I | belegt |
| Einkommensgrenzen 2027 (48 Zellen) | wörtlich im Code (`IPV_ZH_2027.grenzen`) und im Test | [8] | «können vom Regierungsrat bis zum Herbst 2027 noch angepasst werden» |
| Antragsfrist 2027 | «bis spätestens 31. März 2028» | [10] Ziff. 4 | nur Doku (ZH führt keine Frist im Ergebnis) |
| Steuerjahr | provisorisch Steuerfaktoren 2024, definitiv Steuerfaktoren 2027 («frühestens ab Herbst 2028») | [8], [10] Ziff. 8 | Doku |
| Altersstichtag | § 8 EG KVG [7] unverändert: Alter am Ende des Vorjahres → für 2027 der 31.12.2026 | [7] | im Code: `jahr − 1` wandert mit |

⟨korrigiert 28.09.2026⟩ Die Notiz vom 19.09. («Durchschnittsprämien 2027 Region 1/2/3 Erw.
665/607/566, junge Erw. 477/437/405, Kinder 160/146/136 CHF/Monat [3]») ist heute an [3] **nicht**
nachzulesen. Ob die Tabelle zurückgezogen wurde oder die Notiz aus einer anderen Quelle stammt,
ist offen. Nach der Regel dieser Erhebung sind die Zahlen darum nicht eingebaut.

**Warum die Grenzen 2027 nicht exakt «Summe ÷ Satz» sind — was sich klären liess.** Mit den
Werten der Notiz (70 %, 665/607/566 usw., 9,4/11,8 %) liegen 38 der 40 Zellen, die nicht auf der
Familiengrenze 71 200 stehen, 5,53 bis 48,30 Franken **unter** dem Nullpunkt der Formel (z. B. R1 Erw. 59 420 statt
59 425.53; R2 54 235 statt 54 242.55; R3 50 570 statt 50 578.72), eine Zelle trifft exakt
(verheiratet R2 Erw. 3 Kinder 117 600), eine liegt 1 021.69 darunter (verheiratet R1 junge Erw.
1 Kind 78 280 — aus dem Muster der Nachbarzellen vermutlich 79 280, Tippfehler?). Die Abweichung
folgt **keiner** einheitlichen Rundung (nicht auf 5, nicht auf 10, nicht abwärts), und sie ist
auch kein fester Anteil. Naheliegend ist, dass die Tabelle mit den provisorischen internen Werten
der Gesundheitsdirektion ([9] Disp. VI) gerechnet wurde, die nicht publiziert sind — belegt ist das
nicht. Zudem ergibt die Zelle Einzel R1 junge Erw. 2 Kinder 71 210 statt 71 200: sie liegt knapp
über der Familiengrenze und ist mit der Formel verträglich.
**Folge im Code:** Für 2027 zeigt die App die **publizierte** Grenze (Tabelle als Datum), nie eine
selbst gerechnete; für 2026 prüft der Test «Grenze = Nullpunkt» (bis 14.10.2026 exakt; seit RRB 980/2026 abgerundet auf CHF 10, siehe Nachtrag unten). Der Test pinnt
damit die Sache — «angezeigt wird, was die SVA publiziert» — statt eine Toleranz zu raten.
Bekannte Unschärfe, sobald 2027 rechnet: knapp unter der publizierten Grenze kann die Formel einen
Betrag von wenigen Franken im Jahr ergeben, knapp darüber ebenso. Zu klären mit den definitiven
Werten aus dem September-Beschluss.

**Für die Fachprüfung offen:**
- Definitiver RRB September 2026 (Eigenanteil, Referenzprämie 2027) — sobald publiziert, Referenz
  und RDP 2027 eintragen; dann rechnet 2027 ohne weiteren Umbau.
- Zelle 78 280 (2027, verheiratet R1 junge Erw. 1 Kind): SVA fragen — vermutlich 79 280. Im Code NICHT korrigiert (die App rechnet 2027 ohnehin noch nicht).
- **Altersgruppe junge Erwachsene:** [10] führt für 2027 «Junge Erwachsene (Jahrgang 2002 bis
  2008)», [5] für 2026 «Jahrgang 2001 bis 2007» — das ist das Alter **im** Anspruchsjahr (19–25).
  Die App rechnet nach § 8 EG KVG das Alter am Ende des Vorjahres; damit gilt z. B. Jahrgang 2000
  im Jahr 2026 als 25 (junge Erw.), bei der SVA als 26 (Erw.). Die App zeigt dort vorsichtig keine
  Zahl (Grund `alter`); ob § 8 die Prämien-Altersgruppe überhaupt meint, gehört vor die Fachprüfung.
  Nicht geändert.

9. RRB Nr. 303/2026 vom 18.03.2026, «Krankenversicherung (Individuelle Prämienverbilligung 2027;
   Festlegung der Eckwerte für die erste Phase des Prämienverbilligungsprozesses)», 7 S., PDF erstellt
   20.03.2026. https://www.zh.ch/bin/zhweb/publish/regierungsratsbeschluss-unterlagen./2026/303/RRB-2026-0303.pdf — abgerufen 28.09.2026
10. Kundeninformation: Prämienverbilligung 2027, SVA Zürich, «V 06.2026» (PDF vom 18.09.2026).
    https://svazurich.ch/dam/sva-dokumente/4000_ipv/4000_vl3_ipv_kundeninformation_2027.pdf — abgerufen 28.09.2026

[1], [3], [5], [8] am 28.09.2026 erneut abgerufen; Werte 2026 unverändert, Beispiel [1] nennt weiter «CHF 5'776».

### Nachtrag 14.10.2026 — Eigenanteil 2026 nachträglich erhöht (RRB 980/2026)

**Der Satz 2026 oben (8,4 % / 10,5 %, RRB 947/2025) gilt nicht mehr.** Der Regierungsrat hat ihn am
16.09.2026 für die definitive Bestimmung der IPV 2026 erhöht. Alle Zahlen heute (14.10.2026) selbst an der Quelle gelesen:

[11] Regierungsrat Kanton Zürich, Auszug aus dem Protokoll, Sitzung vom 16. September 2026, Nr. 980
     «Krankenversicherung (Prämienverbilligung 2027, Festlegung weiterer Eckwerte und des
     Kantonsbeitrags, Prämienverbilligung 2026, Anpassung des Eigenanteilssatzes 2026)» (8 Seiten),
     https://www.zh.ch/bin/zhweb/publish/regierungsratsbeschluss-unterlagen./2026/980/RRB-2026-0980.pdf
     — abgerufen 14.10.2026 (curl, pdftotext).
     Dispositiv IV, wörtlich: «Die Eigenanteilssätze zur definitiven Bestimmung der Prämienverbilligung
     2026 werden wie folgt geändert: a. Eigenanteil für Verheiratete und für eingetragene Partnerinnen oder
     Partner: 11,0% (bisher: 10,5%). b. Eigenanteil für Einzelpersonen und Alleinerziehende: 8,8% (bisher: 8,4%).»
     Erw. 4: «Die angepassten Eigenanteilssätze 2026 kommen erst bei der Festlegung der definitiven
     IPV-Beiträge zur Anwendung, die gestützt auf die definitiven Steuerdaten 2026 erfolgen wird.»
     (Ausgangsbeschluss RRB 947/2025, «vorbehältlich einer späteren Anpassung im Anspruchsjahr», § 3 Abs. 2 Satz 2 EG KVG.)
[4'] SVA Zürich, «Einkommensgrenzen 2026» (Seite [4]) — am 14.10.2026 erneut abgerufen: alle 48 Zellen
     (Einzelpersonen und Verheiratete, 3 Regionen, junge Erwachsene/Erwachsene, 0–3 Kinder) liegen neu, z. B. Region 1,
     Erwachsene, keine Kinder: CHF 61'090 (vorher 64'000). Verheiratete Region 1 Erwachsene, keine Kinder: CHF 97'740
     (vorher 102'400). Die Tabelle steht im Test `TABELLE_A` (src/config/__tests__/ipvZuerich.test.js) wörtlich.

**Nicht nachgeführt bei der SVA:** das Rechenbeispiel auf «Prämienverbilligung: Leistung» [1] rechnet noch mit 8.4 %
(und 5'776); die Seite nennt auch den alten Satz 2026 noch. Massgebend ist der RRB.

**Neu: die Grenze ist nicht mehr «Summe ÷ Satz» auf den Franken.** Mit 8,8 % / 11,0 % liegt die SVA-Zahl in 40 von 48
Zellen 1 bis 9 Franken unter dem Nullpunkt der Formel (Region 1 Erw.: 5'376 ÷ 0,088 = 61'090.91, SVA 61'090). In
allen 48 Zellen ist die SVA-Zahl der **auf CHF 10 abgerundete** Nullpunkt (0 Ausnahmen). Das ist eine Beobachtung, kein
Zitat — ob die SVA so rundet, ist offen (Frage an die SVA). Die App zeigt die publizierte SVA-Zahl (61'090; `IPV_ZH.grenzen`, wie 2027), nicht den
Nullpunkt; der Betrag bleibt die Formel. Der Test hält «abgerundet auf 10 = SVA-Zahl» als Konsistenzwächter.

Folge im Rechner (von Hand gerechnet, Region 1, alleinstehend): Einkommen 40'000 → CHF 1'856 (vorher 2'016);
62'000 → kein Anspruch (vorher 168).

### Nachtrag 19.10.2026 — Stand 2027 eingetragen, Riegel bleibt zu (RRB 980/2026 Disp. I, SVA RDP 2027 provisorisch)

**Korrektur zum Nachtrag 14.10.2026:** Dort wurde aus RRB 980/2026 [11] **nur Dispositiv IV** (Satz 2026)
gelesen. Derselbe Beschluss legt in **Dispositiv I** bereits den Eigenanteil **2027** und die **Referenzprämie
2027** fest. Die Zeilen «Eigenanteil … provisorisch» und «Referenzprämie … nicht publiziert» der Tabelle
«Vorbereitung 2027 (28.09.2026)» oben sind damit überholt (stehen gelassen als Stand vom 28.09.).
Entscheid Stebler Studios, 19.10.2026: «Eintragen, Riegel zu».

Alle Zahlen heute (19.10.2026, 17:42–17:45 Europe/Zurich) selbst an der Quelle gelesen (curl; PDF mit pdftotext):

[11] RRB Nr. 980/2026 vom 16.09.2026 (URL wie oben) — **Dispositiv I, wörtlich:** «Die Eigenanteilssätze zur
     Festlegung der Prämienverbilligung 2027 werden mit einer Referenzprämie von 70% gemäss § 4 Abs. 2 Satz 2 EG
     KVG sowie unter Vorbehalt einer späteren Anpassung gemäss § 3 Abs. 2 Satz 2 EG KVG wie folgt festgelegt:
     a. Eigenanteil für Verheiratete und für eingetragene Partnerinnen oder Partner: 11,8%. b. Eigenanteil für
     Einzelpersonen und Alleinerziehende: 9,4%.»
     Dazu Disp. II (gebundene Ausgabe IPV 2027 Fr. 799 400 000) und Disp. III (Kantonsbeitrag 2027
     Fr. 638 400 000) — nur Doku, nicht im Code.
[3'] = [3], SVA Zürich, «Regionale Durchschnittsprämien» (Seite unter «Ergänzungsleistungen»),
     https://svazurich.ch/unsere-produkte/weitere-produkte/weitere-leistungen/ergaenzungsleistungen/regionale-durchschnittspraemien.html
     — erneut abgerufen 19.10.2026. Einleitung, wörtlich: «Die Höhe der Durchschnittsprämie legt das Eidgenössische
     Departement des Innern (EDI) jeweils im Herbst für das Folgejahr fest.» Abschnitt «Höhe der regionalen Durchschnittsprämie 2027 (provisorisch)», wörtlich:
     «Die Höhe der regionalen Durchschnittsprämien für das Jahr 2027 entspricht der obligatorischen
     Krankenpflegeversicherung für Erwachsene mit Franchise 300 (Kinder Franchise 0) und Unfall pro Monat.»

     | Region | Erwachsene (ab 26 Jahre) | Junge Erwachsene (19 bis 25 Jahre) | Kinder (0 bis 18 Jahre) |
     |---|---|---|---|
     | Region 1 | CHF 672 pro Monat | CHF 481 pro Monat | CHF 163 pro Monat |
     | Region 2 | CHF 614 pro Monat | CHF 441 pro Monat | CHF 148 pro Monat |
     | Region 3 | CHF 574 pro Monat | CHF 409 pro Monat | CHF 138 pro Monat |

     Die Tabelle 2026 darunter unverändert (R1 640/459/154 · R2 584/420/140 · R3 544/389/130).
[8'] SVA Zürich, «Einkommensgrenzen 2027» (Seite [8]) — am 19.10.2026 erneut abgerufen: **alle 48 Zellen
     unverändert** gegenüber `IPV_ZH_2027.grenzen` (auch die Zelle 78 280). Hinweis dort weiter: «Die
     Berechnungsgrundlagen können vom Regierungsrat bis zum Herbst 2027 noch angepasst werden.»

| Grösse 2027 | Wert | Quelle | Im Code (`IPV_ZH_2027`) |
|---|---|---|---|
| Eigenanteil | 11,8 % Verheiratete · 9,4 % übrige | [11] Disp. I | `satz` unverändert — jetzt **beschlossen, mit Vorbehalt** § 3 Abs. 2 Satz 2 EG KVG (kein bloss formaler Vorbehalt: derselbe RRB hebt in Disp. IV den Satz 2026 nachträglich an) |
| Referenzprämie | 70 % | [11] Disp. I | `referenz: 0.7` (vorher `null`) |
| Regionale Durchschnittsprämien | Tabelle oben | [3'], **provisorisch** | `rdp` wörtlich (vorher `null`) |
| Einkommensgrenzen | 48 Zellen | [8'] | unverändert |

**Warum der Riegel trotzdem zu bleibt.** Der alte Grund (`satzProvisorisch`) ist weg; neu hält `rdpProvisorisch: true`
2027 zu, `zhWerte(2027)` liefert weiter `null`, die App zeigt ab 01.01.2027 für ZH weiter keine Zahl (Grund `jahr`).
Zwei Gründe: (1) die SVA führt die Durchschnittsprämien selbst als «provisorisch»; (2) die publizierten
Einkommensgrenzen 2027 [8'] passen rechnerisch **nicht** zu diesen Durchschnittsprämien. Zurückgerechnet
(Grenze × 9,4 % ÷ (70 % × 12)) ergeben die sechs Zellen «Einzel, keine Kinder» 664.94 / 606.92 / 565.90
(Erwachsene R1/R2/R3) und 476.94 / 436.93 / 404.93 (junge Erwachsene) — also die Werte der Notiz vom 19.09.
(665/607/566, 477/437/405; siehe ⟨korrigiert 28.09.2026⟩ oben), nicht [3']. Beispiel R1 Erwachsene:
0,7 × 665 × 12 ÷ 0,094 = 59 425.53 → SVA 59 420; mit 672 wären es 60 051.06. Mit [3'] lägen die sechs Grenzen
rund 360 bis 720 Franken höher. Das ist eine **Beobachtung**, kein Befund über die SVA; welche Zahl gilt, ist
offen (FRAGEN-AN-DIE-AEMTER.md, ZH). Der Test pinnt sie als Wächter («Grenzen 2027 [G] passen zu RDP 665/607/566 …»).
Dazu ein drittes, älteres Risiko: dass die IPV-«regionale Durchschnittsprämie» dieselbe Zahl ist wie die
EL-Tabelle [3], ist amtlich nicht bestätigt (siehe «Offen / nicht gefunden» oben); für 2026 ist es nur durch
Nachrechnen gestützt. Die Abweichung 2027 kann genau ein Hinweis darauf sein, dass die IPV mit einer anderen Zahl
rechnet als die EL-Tabelle des EDI.
**Lösen erst, wenn (a) die Tabelle 2027 an [3'] nicht mehr «provisorisch» heisst, (b) Durchschnittsprämien und
Grenzen zusammenpassen (kinderlose Einzelzellen: Nullpunkt der Formel 0 bis unter 50 Franken über der publizierten
Grenze, wie am 28.09. beobachtet; mit 665 … sind es 5.53 bis 8.72) oder die SVA die Frage beantwortet hat, und (c) die Identität IPV-RDP = EL-Tabelle geklärt ist.** Dann [3'] und [8'] wörtlich neu
abgleichen und `rdpProvisorisch: false` setzen; die Mechanik ist mit Attrappe getestet. Ein zweiter Wächter im Test
schlägt an, sobald der Riegel offen ist und (b) nicht gilt — sonst zeigte die App die Grenze 59'420 und rechnete bis
rund 60'051 trotzdem einen Betrag. Bei der Freigabe gehört der SVA-Hinweis «Die Berechnungsgrundlagen können vom
Regierungsrat bis zum Herbst 2027 noch angepasst werden» mit in die Anzeige (Vorbehalt § 3 Abs. 2 Satz 2 EG KVG).
---

## BE — Bern

**Beurteilung:** abbildbar
**Modell (kurz):** Stufentabelle: fester Monatsbetrag je Prämienregion (3), Altersgruppe und Einkommensstufe (bis 9'000 / 17'000 / 25'000 / 35'000; Familien bis 45'000); Kinder und junge Erwachsene in Ausbildung Pauschalbetrag
**Zuständig / Weg:** Amt für Sozialversicherungen (ASV), Direktion für Inneres und Justiz, Ostermundigen; in der Regel automatisch aufgrund der definitiven Steuerdaten des Vorvorjahres; sonst Antrag (online/Post) für das laufende Jahr bis spätestens 31. Dezember; Auszahlung an den Krankenversicherer
**Gültigkeit:** 2026 definitiv («Gültig ab 1. Januar 2026»)

### Rechenmodell
> «Sie haben Anrecht auf Prämienverbilligung, wenn das massgebende Einkommen nicht höher als Fr. 35'000 ist … Bei Familien mit zur Familie zählenden Kindern darf das massgebende Einkommen aller Familienmitglieder nicht höher als Fr. 45'000 sein.» — Quelle [1]

> «Wie hoch ist Ihre monatliche Prämienverbilligung?» — Tabelle nach Prämienregion, Alter und «Massgebendes Einkommen bis 9'000 / bis 17'000 / bis 25'000 / bis 35'000 / bis 45'000 Franken» (letzte Spalte «gilt für Familien mit zur Familie zählenden Kindern») — Quelle [1]

> «Das Anrecht auf Prämienverbilligung wird in der Regel aufgrund der definitiven Steuerdaten des Vorvorjahres automatisch berechnet.» — Quelle [2]

### Zahlen 2026
Beträge in CHF **pro Monat** (Jahreswert = × 12, eigene Rechnung in Klammern).

| Grösse | Wert | Quelle |
|---|---|---|
| Einkommensgrenze ohne Kinder | massg. Einkommen ≤ 35'000 | [1] |
| Einkommensgrenze Familien mit Kindern | massg. Einkommen aller Familienmitglieder ≤ 45'000 | [1] |
| Region 1, Erwachsene >25, Stufen bis 9'000/17'000/25'000/35'000/45'000 | 221.00 / 147.00 / 107.00 / 67.00 / 33.50 (Jahr: 2'652 / 1'764 / 1'284 / 804 / 402) | [1] |
| Region 2, Erwachsene >25 | 196.00 / 132.00 / 96.00 / 60.00 / 30.00 (Jahr: 2'352 / 1'584 / 1'152 / 720 / 360) | [1] |
| Region 3, Erwachsene >25 | 183.00 / 123.00 / 89.00 / 56.00 / 28.00 (Jahr: 2'196 / 1'476 / 1'068 / 672 / 336) | [1] |
| Junge Erwachsene (>18, <25) zur Familie zählend, alle Stufen | R1 239.25 · R2 214.15 · R3 200.30 | [1] |
| Kinder bis 18, alle Stufen | R1 119.30 · R2 106.00 · R3 99.35 (Jahr: 1'431.60 / 1'272 / 1'192.20) | [1] |
| Junge Erwachsene nicht mehr bei Eltern, **nicht** in Ausbildung, R1 | 206.00 / 138.00 / 100.00 / 63.00 / 31.50 | [1] |
| dito R2 | 183.00 / 124.00 / 90.00 / 56.00 / 28.00 | [1] |
| dito R3 | 170.00 / 116.00 / 84.00 / 52.00 / 26.00 | [1] |
| Junge Erwachsene nicht mehr bei Eltern, **in** Ausbildung (auf Antrag) | R1 239.25 · R2 214.15 · R3 200.30 | [1] |
| Vermögensfreibetrag | Fr. 17'000 pro Familienmitglied; 5 % des korrigierten Vermögens werden dem Einkommen zugerechnet | [1] |
| Sozialabzüge | Ehepaar 13'000 · alleinstehende Eltern 9'750 · Alleinstehende 2'200 · 1. Kind 15'000 · 2. Kind 12'500 · jedes weitere 10'000 | [1] |
| Prämienregion | Wohnsitz am 1. Januar; R1 = u. a. Bern, Biel, Köniz, Ostermundigen …; R2 = Liste; R3 = «Alle übrigen» | [1] |

### Massgebendes Einkommen
> «Als Berechnungsgrundlage für ordentlich besteuerte Personen dient das Reineinkommen sowie das Vermögen gemäss Steuerdaten.» Aufgerechnet u. a. Beiträge 2. Säule (nicht im Nettolohn II), Säule 3a, Zweiverdienerabzug, Stipendien, Mitgliederbeiträge/Zuwendungen, auswärtiger Wochenaufenthalt; abgezogen «selbst getragene Krankheitskosten» → «korrigiertes Reineinkommen»; dann «korrigiertes Reineinkommen zuzüglich 5% des korrigierten Vermögens» minus Sozialabzüge = «massgebendes Einkommen» — Quelle [1]

> «Als Berechnungsgrundlage für Personen, die an der Quelle besteuert sind, werden 75 Prozent des Bruttoeinkommens als korrigiertes Reineinkommen berücksichtigt» — Quelle [1]

Hinweis [1]: massgebendes Einkommen «entspricht nicht dem steuerbaren Einkommen».

### Abweichung zur App
Der heutige App-Wert (maxIncome/subsidySingle BE) lag dem Unteragenten nicht vor. Belegte Vergleichsgrössen: Einzelperson >25, Region 1: Grenze 35'000 massg. Einkommen, Höchstbetrag 2'652 CHF/Jahr (Stufe bis 9'000). BE rechnet **in Stufen, nicht linear** — ein linearer Abbau bis maxIncome bildet Bern falsch ab; zudem ist das massgebende Einkommen um Sozialabzüge reduziert.

### Offen / nicht gefunden
- Rechtstext KKVV (BSG) mit den Beträgen nicht geöffnet; Zahlen aus dem amtlichen Berechnungsschema des ASV.
- Informationsblatt 2026 (auf der Publikationsseite verlinkt) nicht gelesen.
- Untergrenze der Stufe «bis 9'000» (ob auch negatives/Null-Einkommen) nicht ausdrücklich geregelt gefunden.
- Ob die Beträge 2026 beim Kind/jungen Erwachsenen die KVG-Mindestquoten (80 % / 50 %) abbilden, nicht geprüft.

### Quellen
1. Berechnungsschema, «Gültig ab 1. Januar 2026», Direktion für Inneres und Justiz, Amt für Sozialversicherungen, Abteilung Prämienverbilligung und Obligatorium (PDF, 5 S.). https://www.asv.dij.be.ch/content/dam/asv_dij/dokumente/de/pr%C3%A4mienverbilligung--informationen/Berechnungsschema%202026_de.pdf — abgerufen 16.09.2026
2. Prämienverbilligung beantragen, Amt für Sozialversicherungen Kanton Bern, Stand ohne Datum. https://www.asv.dij.be.ch/de/start/themen/pv/pv_anrecht-auf-pv-beantragen.html — abgerufen 16.09.2026
3. Publikationen (Informationsblatt 2026, Berechnungsschema 2026), Amt für Sozialversicherungen Kanton Bern. https://www.asv.dij.be.ch/de/start/themen/pv/formulare---publikationen.html — abgerufen 16.09.2026

### Nachprüfung 20.09.2026 (K31, Einbau in die App)

Quelle [1] erneut abgerufen und Seite für Seite gegen die Erhebung vom 16.09. gehalten:
**alle Werte 2026 unverändert** — Grenzen 35'000 / 45'000, die fünf Einkommensstufen, alle
42 Monatsbeträge der beiden Tabellen (3 Regionen × 7 Zeilen je Tabelle), Vermögensfreibetrag 17'000 je Familienmitglied, die
5 % Vermögenszuschlag und die sechs Sozialabzüge. **Keine Abweichung zur Recherche vom
16.09.** Neu gelesen wurden Quelle [3] (Publikationsseite), das Informationsblatt 2026 [4]
und der Rechtstext [5], den die Erhebung unter «Offen» offengelassen hatte.

Damit schliessen sich drei der vier offenen Punkte:

- **Rechtstext** — KKVV (BSG 842.111.1, Stand 01.12.2025) [5] trägt dieselben Zahlen wie das
  Berechnungsschema: Art. 9 Abs. 1 «Vom Reinvermögen sind für jedes Mitglied der Familie
  17'000 Franken abzuziehen», Art. 9 Abs. 2 «fünf Prozent des nach Absatz 1 reduzierten
  Reinvermögens» und die Abzüge a–f (13'000 Paar · 13'000 unverheiratetes Paar nach Art. 19
  Abs. 2 EG KUMV · 9'750 alleinstehender Elternteil · 2'200 alleinstehende Person · 15'000 /
  12'500 / 10'000 je Kind), Art. 10a Abs. 1/3 die Erwachsenenbeträge.
  **Die Abzüge a/a1, b und c schliessen sich gegenseitig aus**: b gilt dem «alleinstehenden
  Elternteil, der gemeinsam mit Personen nach Artikel 5 eine Familie bildet», c der
  «alleinstehende[n] Person, die nach Artikel 5 **nicht** zur Familie zählt». Eine
  alleinerziehende Person erhält also 9'750, nicht zusätzlich 2'200.
- **KVG-Mindestquoten** — belegt: Art. 10d Abs. 1 «Kinder erhalten 80 Prozent der Prämie
  verbilligt, wenn das massgebende jährliche Familieneinkommen 45'000 Franken nicht
  übersteigt»; Art. 10b Abs. 3/4 und Art. 10c Abs. 1 «50 Prozent der Prämie» für junge
  Erwachsene in Ausbildung. Massgebende Prämie ist jeweils «die durchschnittliche
  Vorjahresprämie … der 20 günstigsten Krankenversicherer der Region». Die festen
  Monatsbeträge im Berechnungsschema sind das Ergebnis dieser Quoten.
- **Untergrenze der ersten Stufe** — der Rechtstext schreibt «unter 9000 Franken» und dann
  «zwischen 9001 und 17'000 Franken»; das Berechnungsschema schreibt «bis 9'000». Damit
  bleibt genau der Wert 9'000 (und alles zwischen 9'000 und 9'001) im Erlass ungeregelt. Die
  App folgt der Tabelle des Amts, das die Verfügung erlässt: bis und mit 9'000 gilt die
  oberste Stufe. Nach unten ist nichts begrenzt — ein massgebendes Einkommen von 0 liegt in
  der obersten Stufe.
- **Informationsblatt 2026** [4] gelesen; drei Punkte, die die App braucht: Konkubinatspaare
  mit gemeinsamem Kind rechnen «wie bei einem verheirateten Paar» · ab einem ausgewiesenen
  **Bruttovermögen über Fr. 750'000** wird das Anrecht nicht mehr automatisch geprüft,
  sondern nur auf Antrag · junge Erwachsene zählen zur Familie der Eltern, wenn ihr
  korrigiertes Reineinkommen unter Fr. 14'000 liegt (KKVV Art. 5 Abs. 1).

**Prämienregionen — vollständige Liste jetzt belegt.** Das Berechnungsschema druckt die
Gemeinden von Region 1 (15) und Region 2 (212) vollständig ab, Region 3 ist «Alle übrigen».
Rechtlich massgebend ist die BAG-Zuteilung: KKVV Art. 10 Abs. 5 «Die Gemeinden werden den
Prämienregionen zugeteilt, die vom Bundesamt für Gesundheit gestützt auf Artikel 61 Absatz 2
KVG festgelegt werden.» Die App bestimmt die Region deshalb über `src/data/praemienRegionen.js`
(BAG, Stand 2026) und hält die Liste des Schemas als Gegenprobe dagegen (Test
`src/config/__tests__/ipvBern.test.js`). Beide Quellen decken sich bei 333 der 334 Berner
Gemeinden:

- ⚠️ **Reutigen (BFS 767)**: beim BAG Region 2, in der R2-Liste des Schemas nicht enthalten
  (dort also «alle übrigen» = Region 3). Unterschied: bis zu CHF 156 im Jahr je erwachsene
  Person (13.— im Monat auf der obersten Stufe) und CHF 79.80 je Kind. **Die App zeigt
  für diese Gemeinde keinen Betrag**, bis geklärt ist, welche Lesart gilt. Beim ASV nachfragen.
- **Schlosswil** steht in der R2-Liste des Schemas, hat aber weder im
  Ortschaftenverzeichnis (swisstopo 2025) noch in der BAG-Tabelle 2026 eine eigene
  BFS-Nummer. Ohne Folge für die Rechnung — über eine Postleitzahl erreicht die App diesen
  Namen nicht —, aber ein zweiter Hinweis darauf, dass die abgedruckte Liste nicht
  vollständig nachgeführt ist.

**2027 ist noch nicht publiziert** (geprüft 20.09.2026): die Publikationsseite [3] führt nur
Informationsblatt und Berechnungsschema 2025 und 2026; `Berechnungsschema 2027_de.pdf` und
`Informationsblatt 2027_de.pdf` antworten mit HTTP 404 — ebenso wie ein erfundener Dateiname
als Kontrollprobe, der 404 allein belegt also nichts, wohl aber zusammen mit [3]. Darum liegt
in der App derselbe Jahres-Riegel wie bei ZH: ab dem 01.01.2027 rechnet sie nicht weiter.

**Was die App mit BE rechnet und was nicht** (`src/config/ipvBern.js`): gerechnet wird nur die
alleinstehende Person über 25 mit Kindern bis 18. Keine Zahl — mit Grund in der Anzeige — bei
Paaren und Verheirateten, bei unbekanntem oder nicht eindeutigem Alter (die Tabelle kennt
«älter als 25» und «älter als 18 und noch nicht 25»; wer im Anspruchsjahr genau 25 wird, steht
in keiner Zeile), bei Kindern ohne Alter oder über 18, bei Bruttovermögen über 750'000, bei
nicht eindeutiger Gemeinde und ab 2027.

**Offen geblieben (nicht im Code):** wie in ZH ist das massgebende Einkommen in der App eine
Näherung — amtlich zählt das Reineinkommen aus den Steuerdaten mit den Aufrechnungen des
Schemas, die App summiert die erfassten Einkommen — die Säule 3a steckt im erfassten
Nettoeinkommen bereits drin und wird seit dem 20.09.2026 nicht mehr zusätzlich aufgerechnet;
seit dem 23.09.2026 wird der Teil ÜBER dem bundesrechtlichen Maximum des Bemessungsjahres
(2024: CHF 7'056) sogar abgezogen, wie es Art. 6 Abs. 4 lit. i verlangt. ⟨Hier stand «plus
Säule 3a» — überholt, der Satz bleibt als Beleg.⟩ Das Vermögen ist die Summe
der erfassten Posten, nicht das Reinvermögen inkl. Liegenschaft und abzüglich Schulden. **In
einer Stufentabelle wiegt das schwerer als in einem linearen Modell**: eine Stufe ist in
Region 1 bis zu CHF 888 im Jahr wert. Ebenfalls nicht gerechnet: Quellenbesteuerte (75 % des
Bruttoeinkommens als korrigiertes Reineinkommen), junge Erwachsene (Ausbildungsstatus und
eigenes Einkommen nicht erfasst), Sozialhilfe- und EL-Beziehende (eigener Weg).

### Fachprüfung 20.09.2026 (swiss-precision-pruefer, alle Quellen erneut abgerufen)

Bestätigt: **alle 42 Monatsbeträge** beider Tabellen (Schema **und** KKVV Art. 10a/10b, doppelt
gegengeprüft), die fünf Stufen, die Grenzen 35'000/45'000, der Vermögensfreibetrag mit den 5 %,
alle sechs Sozialabzüge samt ihrem gegenseitigen Ausschluss (Art. 9 Abs. 2 lit. c: «alleinstehende
Person, die nach Artikel 5 **nicht** zur Familie zählt»), die R1-/R2-Listen zeichengenau (15/212),
der stufenunabhängige Kinderbetrag (Art. 10d Abs. 1) und dass kein anderer Kanton verändert wird.

Drei Befunde eingearbeitet — alle drei betrafen **Aussagen**, nicht die Zahlenbasis:

- **Falsches Basisjahr in der Anzeige.** Der Vorbehalt stammte aus ZH und nannte die Steuerfaktoren
  des Anspruchsjahres. In BE gilt KKVV Art. 7 Abs. 1: «bestimmen sich das Reineinkommen und das
  Reinvermögen aufgrund der definitiven Veranlagung des **vorletzten Steuerjahres**»; das
  Informationsblatt 2026 zeigt dazu «01.01.2026 – 31.12.2026 → Grundlage: Steuerdaten 2024».
  Neu ein eigener BE-Vorbehalt, der das Basisjahr und die Neubeurteilung nennt.
- **Konkubinat rechnete durch.** Informationsblatt 2026, S. 1: «Leben Sie unverheiratet mit Ihrem
  Partner/Ihrer Partnerin im gleichen Haushalt und haben mindestens ein gemeinsames Kind, dann wird
  die Berechnung der Prämienverbilligung **wie bei einem verheirateten Paar** vorgenommen.» Der
  Guard prüfte nur `married`. Gemessen: CHF 340/Monat ohne das Einkommen der zweiten Person.
  Jetzt Orientierung statt Betrag — **auch in ZH**, wo derselbe Guard stand.
- **«Automatisch via Steuerdaten» ist für die ärmste Gruppe falsch.** Informationsblatt 2026, S. 2:
  Wer «mindestens 25 Jahre alt» ist, keine zur Familie zählenden Kinder hat und ein korrigiertes
  Reineinkommen **unter Fr. 14'000** ausweist, muss die Überprüfung bis 31.12. selbst beantragen.
  Neu ein eigener Hinweis samt Link zur Stelle; ohne ihn verliert diese Gruppe bis CHF 2'652 im Jahr.

Dazu übernommen: Der **Prämien-Deckel** (Art. 10 Abs. 1) gilt pro Person — mit Kindern wird jetzt
der Anteil der erwachsenen Person gedeckelt, statt den Deckel ganz entfallen zu lassen. Die
750'000 sind **kein Ausschluss**, sondern Antragspflicht; eigener Text. Bei **Reutigen** nennt die
App neu den richtigen Grund (Region strittig, nicht Gemeinde unklar).

**Stufengrenzen geprüft** (die gefährlichste Stelle): Der Code nimmt bei genau 9'000 / 17'000 /
25'000 / 35'000 / 45'000 die **günstigere** Stufe, wie das Schema des verfügenden Amts schreibt
(«bis 9'000 … bis 45'000 Franken»). Die KKVV deckt 17'000 aufwärts wörtlich; offen bleibt allein
der Wert 9'000, weil Art. 10a Abs. 1 von «unter 9000» auf «zwischen 9001 und 17'000» springt.

**Nicht eingearbeitet, bewusst:** Das massgebende Einkommen bleibt eine Näherung (erfasste
Einkommen + Säule 3a statt Reineinkommen nach StG; Vermögen ohne Liegenschaft und Schulden). In
einer Stufentabelle wiegt das schwerer als in ZHs linearem Modell — ein Schritt ist in Region 1
CHF 888 im Jahr wert, und `monthlyIncome` ist als Nettolohn erfasst, liegt also tendenziell zu
hoch. In der Anzeige benannt, nicht gerechnet. Ebenso offen: EL- und Sozialhilfe-Beziehende haben
einen eigenen Weg (Informationsblatt S. 3), die App rechnet ihre Renten heute als Einkommen mit.

4. Informationen zur Prämienverbilligung, «Gültig ab 1. Januar 2026», Direktion für Inneres und Justiz, Amt für Sozialversicherungen (PDF, 5 S.). https://www.asv.dij.be.ch/content/dam/asv_dij/dokumente/de/pr%C3%A4mienverbilligung--informationen/Informationsblatt%202026_de.pdf — abgerufen 20.09.2026
5. Kantonale Krankenversicherungsverordnung (KKVV), BSG 842.111.1, vom 25.10.2000, Stand 01.12.2025 (Beschlussdatum 22.10.2025). https://www.belex.sites.be.ch/app/de/texts_of_law/842.111.1 — abgerufen 20.09.2026

---

## LU — Luzern

**Beurteilung:** abbildbar — **in der App gebaut 23.09.2026 (K31)**, siehe «Nachprüfung 23.09.2026» unten
**Modell (kurz):** Richtprämie (3 Regionen) minus Selbstbehalt; der Prozentsatz beträgt 10 % + 0,00006 Prozentpunkte je Franken massgebendes Einkommen (progressiv); Kinder 80 % und junge Erwachsene in Ausbildung 50 % Verbilligung bis zu einer Familien-Einkommensgrenze; Vermögensgrenze 100'000 / 200'000 (+50'000 je Kind)
**Zuständig / Weg:** WAS Wirtschaft Arbeit Soziales, Ausgleichskasse Luzern (Sozialversicherungszentrum); Anmeldung nötig, «spätestens Ende Oktober des Vorjahres» (für 2026: bis 31.10.2025; für 2027: bis 31.10.2026); bei späterer Anmeldung werden nur die danach fällig werdenden Prämien verbilligt; Auszahlung an den Krankenversicherer
**Gültigkeit:** 2026 definitiv (Prämienverbilligungsverordnung, in Kraft seit 01.01.2026, Beschlussdatum 04.11.2025)

### Rechenmodell
> «Ein Anspruch auf Prämienverbilligung … besteht für das Jahr 2026, soweit die anrechenbaren Prämien das massgebende Einkommen um einen bestimmten Prozentsatz übersteigen. Dieser Prozentsatz beträgt für das Jahr 2026 mindestens 10 Prozent. Für jeden Franken des massgebenden Einkommens steigt er um 0,00006 Prozentpunkte an.» — § 2 Abs. 1 Prämienverbilligungsverordnung, Quelle [1]

> «Eltern oder Elternteile, unter deren Obhut Kinder bis zum vollendeten 18. Lebensjahr leben, haben für das Jahr 2026 Anspruch auf die Verbilligung der anrechenbaren Prämien für Kinder um 80 Prozent, sofern … ihr massgebendes Einkommen … eine bestimmte Einkommensgrenze nicht überschreitet.» — § 2a Abs. 1, Quelle [1]

> «Prämienverbilligungen gemäss § 2a sind von den Leistungen, die gemäss § 2 festgesetzt werden, abzuziehen.» — § 2b, Quelle [1]

> «Liegt der gesamte Anspruch auf Prämienverbilligung unter 100 Franken, wird der Betrag nicht ausbezahlt.» — § 7, Quelle [1]

Formel (aus [1], [2]): Anspruch = Summe der anrechenbaren Richtprämien − p(E) × E, mit p(E) = 10 % + 0,00006 Prozentpunkte × E (E = massgebendes Einkommen in CHF). Das Berechnungsbeispiel der WAS [4] bestätigt: «einem fixen Prozentsatz von 10% plus einem variablen Prozentsatz je nach massgebendem Einkommen».

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Richtprämie Region 1 (Ebikon, Emmen, Horw, Kriens, Luzern) | Erwachsene 5'628 · junge Erwachsene 4'044 · Kinder 1'308 CHF/Jahr | [1] § 3, [3] |
| Richtprämie Region 2 (Adligenswil … Wolhusen, Liste in [3]) | Erwachsene 5'304 · junge Erwachsene 3'780 · Kinder 1'224 CHF/Jahr | [1] § 3, [3] |
| Richtprämie Region 3 (übrige Gemeinden) | Erwachsene 5'100 · junge Erwachsene 3'660 · Kinder 1'176 CHF/Jahr | [1] § 3, [3] |
| Altersabgrenzung 2026 | Erwachsene «ab Jahrgang 2000» · junge Erwachsene «Jahrgang 2001-2007» · Kinder «Jahrgang 2008-2026» | [3] |
| Selbstbehalt-Prozentsatz | 10 % + 0,00006 Prozentpunkte je Franken massg. Einkommen | [1] § 2 |
| Gesetzliche Obergrenze des Prozentsatzes | höchstens 10 % + 0,00015 Prozentpunkte je Franken | [2] § 7 Abs. 1 |
| Einkommensgrenze Kinder (80 %) und junge Erw. in Ausbildung (50 %) | Eltern 96'392 · ein Elternteil 77'114 | [1] § 2a |
| Pauschalbetrag je Kind / jungem Erwachsenen in Ausbildung | 9'000 | [1] § 3b |
| BVG-Einkäufe werden zugerechnet, soweit über | 20'000 pro Steuerjahr | [1] § 3a |
| Vermögensgrenze (Reinvermögen) | Verheiratete 200'000 · Alleinstehende 100'000; +50'000 pro Kind/jungem Erw. in Ausbildung | [2] § 7 Abs. 2, [5] |
| Mindestauszahlung | Gesamtanspruch unter 100 CHF wird nicht ausbezahlt | [1] § 7 |
| Richtprämien-Untergrenze (Gesetz) | mindestens 84 % der EL-Durchschnittsprämien | [2] § 6 |

Eigene Rechnung (kein Zitat): Einzelperson Erwachsene, kein Vermögen — Anspruch endet dort, wo (0,10 + 0,0000006 × E) × E = Richtprämie, also bei E ≈ 44'434 (Region 1), ≈ 42'303 (Region 2), ≈ 40'942 (Region 3). Anspruch bei E = 0: voller Richtbetrag (5'628 / 5'304 / 5'100). Beispiel R1, E = 20'000: p = 10 % + 1,2 = 11,2 % → Selbstbehalt 2'240 → Anspruch 3'388.

### Massgebendes Einkommen
> «Zur Bestimmung des massgebenden Einkommens … ist vom Nettoeinkommen gemäss der Steuerveranlagung auszugehen. Als Nettoeinkommen gelten die um die Aufwendungen nach den §§ 33–39 sowie 40 Absatz 1a–g des Steuergesetzes … verminderten steuerbaren Einkünfte.» Hinzugezählt werden u. a. BVG-Einkäufe über dem Pauschalbetrag, Säule 3a, verrechenbare Geschäftsverluste, im vereinfachten Verfahren versteuerte Einkünfte, Liegenschaftsunterhalt über 20 % und «10 Prozent des Reinvermögens; als Reinvermögen gilt das Vermögen vor Abzug der steuerfreien Beträge» — § 7 Abs. 2 Prämienverbilligungsgesetz, Quelle [2]

> «Massgebend sind die Steuerwerte der letzten rechtskräftigen Steuerveranlagung gemäss Steuergesetz.» — § 7 Abs. 4, Quelle [2]

### Abweichung zur App
Der heutige App-Wert (maxIncome/subsidySingle LU) lag dem Unteragenten nicht vor. Belegte Vergleichsgrössen: Einzelperson Region 1 — voller Betrag 5'628 CHF/Jahr bei Einkommen 0; der Abbau ist **nicht linear**, sondern quadratisch (Prozentsatz steigt mit dem Einkommen), Nullpunkt rechnerisch bei ≈ 44'434. Ein linearer Abbau bis maxIncome überschätzt den Anspruch im mittleren Bereich.

### Offen / nicht gefunden
- Wortlaut von § 7 Abs. 2a Prämienverbilligungsgesetz (wie genau der Pauschalbetrag von 9'000 je Kind wirkt — vermutlich Abzug vom massgebenden Einkommen) wurde beim Auslesen der SRL-Daten nicht sauber getrennt; vor dem Umsetzen im Gesetzestext prüfen.
- Rundungsregel: Berechnungsbeispiel [4] sagt «Ungerade Beträge runden wir auf» — Genauigkeit (Franken?) nicht präzisiert.
- Merkblatt «Prämienverbilligung 2026 Anspruch» (Nr. 02/25) unter der alten Adresse https://www.was-luzern.ch/sites/default/files/documents/AK_Merkblatt_IPV_0.pdf → HTTP 404; ebenso die alte Richtprämien-Adresse mit «2026%20-%20Richtpr…» → HTTP 404. Genutzt wurde die neue Adresse [3].
- Faktoren 2027 werden laut WAS «erst Mitte November 2026 festgelegt»; Anmeldung 2027 läuft (Frist 31.10.2026).

### Quellen
1. Verordnung zum Gesetz über die Verbilligung von Prämien der Krankenversicherung (Prämienverbilligungsverordnung), SRL Nr. 866a, Kanton Luzern, Version in Kraft seit 01.01.2026 (Beschlussdatum 04.11.2025). https://srl.lu.ch/app/de/texts_of_law/866a (Daten über https://srl.lu.ch/api/de/texts_of_law/866a/show_as_json) — abgerufen 16.09.2026
2. Gesetz über die Verbilligung von Prämien der Krankenversicherung (Prämienverbilligungsgesetz), SRL Nr. 866, Kanton Luzern, Version in Kraft seit 01.07.2021. https://srl.lu.ch/app/de/texts_of_law/866 — abgerufen 16.09.2026
3. Richtprämien 2026 für die Berechnung der Prämienverbilligung im Kanton LU / Prämienregionen 2026, WAS Ausgleichskasse Luzern, November 2025 (PDF). https://www.was-luzern.ch/sites/default/files/documents/2026_Richtpr%C3%A4mien_Pr%C3%A4mienregion.pdf — abgerufen 16.09.2026
4. Berechnungsbeispiel Prämienverbilligung / Anspruch Prämienverbilligung 2026, WAS Ausgleichskasse Luzern, ohne Datum (PDF). https://www.was-luzern.ch/sites/default/files/documents/AK_IPV_Merkblatt_Berechnungsbeispiel_2026.pdf — abgerufen 16.09.2026
5. Berechnung der Prämienverbilligung (Online-Rechner-Seite), WAS Luzern. https://www.was-luzern.ch/berechnung-ipv — abgerufen 16.09.2026
6. News «Prämienverbilligung 2026 – jetzt anmelden», WAS Luzern, 18.08.2025 («Die Anmeldefrist läuft bis am 31. Oktober 2025.»). https://www.was-luzern.ch/news/praemienverbilligung-2026-jetzt-anmelden — abgerufen 16.09.2026

### Nachprüfung 23.09.2026 (K31, Einbau in die App)

Alle Quellen an diesem Tag neu abgerufen. **Gegenprobe je Adresse** mit einer erfundenen
Variante, weil manche Rechtssammlungen für jeden Pfad dieselbe Hülle liefern (Befund BELEX
23.09.2026). Nur wo echt und erfunden verschieden antworten, gilt der Abruf als Beleg.

| Adresse | echt | erfunden |
|---|---|---|
| `https://srl.lu.ch/api/de/texts_of_law/866a/show_as_json` | 200, 286'349 B, JSON | `…/866a9/…` → **404**, 0 B |
| `https://srl.lu.ch/api/de/texts_of_law/866/show_as_json` | 200, 179'651 B, JSON | `…/866zz/…` → **404**, 0 B |
| `https://www.was-luzern.ch/sites/default/files/documents/2026_Richtpr%C3%A4mien_Pr%C3%A4mienregion.pdf` | 200, 197'304 B, PDF | `…Pr%C3%A4mienregionXX.pdf` → **404**, HTML |
| `https://www.was-luzern.ch/sites/default/files/documents/AK_IPV_Merkblatt_Berechnungsbeispiel_2026.pdf` | 200, 293'506 B, PDF | `…Berechnungsbeispiel_2099.pdf` → **404**, HTML |
| `https://www.was-luzern.ch/praemienverbilligung` | 200 | `…praemienverbilligungxyz` → **404** |
| `https://www.lu.ch/verwaltung/GSD/Praemienverbilligung` (Link der App) | 200 | `…PraemienverbilligungXYZ` → **404** |

🛑 **Die `/app/…`-Adressen der SRL sind NICHT der Beleg**, sondern die `/api/…`-Adressen oben —
dieselbe Falle wie bei BELEX. Der Wortlaut unten stammt aus dem JSON (`selected_version`),
Version der Verordnung: «Aktuelle Version in Kraft seit: 01.01.2026 (Beschlussdatum:
04.11.2025)», `future_versions`: 0. Gesetz: «in Kraft seit: 01.07.2021», `future_versions`: 0.

**Verordnung SRL 866a** (Wortlaut):

> § 2 Abs. 1: «Ein Anspruch auf Prämienverbilligung nach § 7 Absatz 1 des Gesetzes über die Verbilligung von Prämien der Krankenversicherung (Prämienverbilligungsgesetz) vom 24. Januar 1995 besteht für das Jahr 2026, soweit die anrechenbaren Prämien das massgebende Einkommen um einen bestimmten Prozentsatz übersteigen. Dieser Prozentsatz beträgt für das Jahr 2026 mindestens 10 Prozent. Für jeden Franken des massgebenden Einkommens steigt er um 0,00006 Prozentpunkte an.»

> § 2a Abs. 1: «Eltern oder Elternteile, unter deren Obhut Kinder bis zum vollendeten 18. Lebensjahr leben, haben für das Jahr 2026 Anspruch auf die Verbilligung der anrechenbaren Prämien für Kinder um 80 Prozent, sofern die persönlichen Voraussetzungen gemäss § 5 des Prämienverbilligungsgesetzes erfüllt sind und ihr massgebendes Einkommen im Sinn von § 7 Absätze 2–6 des Prämienverbilligungsgesetzes eine bestimmte Einkommensgrenze nicht überschreitet. Diese Einkommensgrenze beträgt für das Jahr 2026 a. bei Eltern Fr. 96 392.– b. bei einem Elternteil Fr. 77 114.–»

> § 2a Abs. 2 (junge Erwachsene, nicht gebaut): «… werden für das Jahr 2026 um die Hälfte verbilligt, sofern diese … eine mindestens sechs Monate dauernde Ausbildung absolvieren, welche einen Anspruch auf eine Ausbildungszulage … begründet.»

> § 2b: «Prämienverbilligungen gemäss § 2a sind von den Leistungen, die gemäss § 2 festgesetzt werden, abzuziehen.»

> § 3 Abs. 1: Richtprämien pro Jahr in Franken — Region 1: Erwachsene 5628.–, junge Erwachsene 4044.–, Kinder 1308.–; Region 2: 5304.– / 3780.– / 1224.–; Region 3: 5100.– / 3660.– / 1176.–

> § 3a: BVG-Einkäufe werden hinzugerechnet, «soweit sie 20 000 Franken pro Steuerjahr übersteigen.»

> § 3b: «Der Pauschalbetrag für Kinder und junge Erwachsene in Ausbildung im Sinn von § 7 Absatz 2 des Prämienverbilligungsgesetzes beträgt pro Kind oder jungen Erwachsenen in Ausbildung 9000 Franken.»

> § 7: «Liegt der gesamte Anspruch auf Prämienverbilligung unter 100 Franken, wird der Betrag nicht ausbezahlt.»

**Gesetz SRL 866** (Wortlaut):

> § 5 Abs. 2: «Personen, die gemeinsam besteuert werden, haben einen Gesamtanspruch auf Prämienverbilligung, der bei getrennter Auszahlung nach Anzahl der berechtigten Personen aufgeteilt wird. Eine Teilzahlung darf in keinem Fall die anrechenbare Prämie der berechtigten Person übersteigen.»

> § 5 Abs. 3: «Massgebend sind die persönlichen und familiären Verhältnisse am 1. November des Jahres vor dem Jahr, für das Prämienverbilligung beansprucht wird.»

> § 7 Abs. 2 (Auszug): «… ist vom Nettoeinkommen gemäss der Steuerveranlagung auszugehen. … Hinzuzuzählen sind … b. Beiträge an anerkannte Formen der Selbstvorsorge gemäss § 40 Absatz 1e des Steuergesetzes, … e. 10 Prozent des Reinvermögens; als Reinvermögen gilt das Vermögen vor Abzug der steuerfreien Beträge gemäss § 52 des Steuergesetzes … Davon abzuziehen sind die krankheits-, unfall- und behinderungsbedingten Kosten (§ 40 Abs. 1h Steuergesetz) sowie ein Pauschalbetrag von mindestens 9000 Franken pro Kind und jungen Erwachsenen in Ausbildung.»

> § 7 Abs. 2ter: «Übersteigt das Reinvermögen bei Verheirateten 200 000 Franken und bei Alleinstehenden 100 000 Franken, besteht kein Anspruch auf Prämienverbilligung. Wohnen Kinder oder junge Erwachsene in Ausbildung bei den Eltern oder einem Elternteil, erhöht sich diese Vermögensgrenze um 50 000 Franken pro Kind und jungen Erwachsenen in Ausbildung.»

> § 7 Abs. 4 (Auszug): «Massgebend sind die Steuerwerte der letzten rechtskräftigen Steuerveranlagung gemäss Steuergesetz.»

> § 7 Abs. 7: «Die Prämienverbilligung darf die im Kalenderjahr geschuldeten Prämien für die Krankenpflege-Grundversicherung nicht übersteigen.»

> § 8a Abs. 2 (Auszug): «Das Gesuch um Erhöhung der Prämienverbilligung ist spätestens am letzten Tag des Jahres einzureichen, für das eine Änderung der Verhältnisse geltend gemacht wird.»

> § 12 Abs. 2/3: «Die Anmeldung ist … spätestens Ende Oktober des Vorjahres … einzureichen.» — «Wird das Gesuch erst im Jahr, für das Anspruch auf Prämienverbilligung geltend gemacht wird, eingereicht, werden nur diejenigen Prämien verbilligt, die nach der Gesuchstellung fällig werden.»

> § 8 Abs. 2/3: für EL- und Sozialhilfebeziehende «finden keine Anwendung» u. a. § 12 (Anmeldung).

**WAS, Richtprämien 2026** (Textlayer, PDF Seite 1): «Erwachsene (ab Jahrgang 2000)» ·
«junge Erwachsene (Jahrgang 2001-2007)» · «Kinder (Jahrgang 2008-2026)»; Beträge wie § 3
(Region 1: «Fr. 5'628.- … Fr. 4'044.- … Fr. 1'308.-»). Region 1 «Ebikon, Emmen, Horw, Kriens,
Luzern»; Region 2 «Adligenswil, Buchrain, Dierikon, Eich, Malters, Meggen, Meierskappel,
Neuenkirch, Nottwil, Oberkirch, Root, Rothenburg, Ruswil, Schenkon, Sempach, Sursee,
Udligenswil, Werthenstein, Wolhusen»; Region 3 «übrige Gemeinden».

**Abgleich der Regionen:** alle 79 Luzerner Gemeinden der BAG-Daten der App
(`src/data/praemienRegionen.js`) gegen diese Liste — **0 Abweichungen**, alle 24 namentlich
genannten Gemeinden gefunden; Gegenprobe mit erfundenem Namen: nicht gefunden. Als Test
festgehalten (`src/config/__tests__/ipvLuzern.test.js`).

**WAS, Berechnungsbeispiel 2026.** 🛑 Die Zahlen stehen **nur als Bild** im PDF (kein
Textlayer; `pdfimages` zeigt 5 Rasterbilder), gelesen am Seitenbild. Als Text vorhanden sind
nur die Erläuterungen, u. a.: «Für Kinder und Jugendliche in Ausbildung gibt es einen fixen
Kinderanteil, wenn das massgebende Einkommen CHF 77'114.00 bei einem Elternteil resp.
CHF 96'392.00 bei zwei Elternteilen nicht übersteigt.» · «Ungerade Beträge runden wir auf.» ·
«Der gesamte Prämienverbilligungs-Anspruch wird anteilsmässig (im Verhältnis der Richtprämie)
auf die in der Berechnung eingeschlossenen Personen aufgeteilt. Bei Kindern wird zudem 80% und
bei jungen Erwachsenen 50% der Richtprämie hinzugerechnet.»
Am Bild abgelesen (Steuerveranlagung 2024, Ehepaar, zwei Kinder): Nettoeinkommen 60'000 ·
+ 3a 5'000 · + Geschäftsverluste 7'000 · + 10 % von 25'000 Reinvermögen = 2'500 ·
− Krankheitskosten 3'000 · − Freibetrag Kinder 18'000 → **massgebend 53'500** · Prozentsatz
10.00 + 3.21 = **13.21 %** · anrechenbare Prämien **10'670.40** · fixer Kinderanteil
**1'881.60** · eigener Anteil **7'067.35** · Jahresanspruch **5'484.65** · Monatsanspruch je
Erwachsene **143.55**, je Kind **85.05**, total **457.20** / Jahr **5'486.40**.

**Was sich daraus ergibt (eigene Rechnung, kein Zitat):**
- Die Region steht im Beispiel nicht. 10'670.40 geht nur mit Region 3 auf:
  2 × 5'100 + 2 × 20 % × 1'176. Das Kind zählt in den anrechenbaren Prämien also mit den
  20 %, die der feste Anteil nicht deckt — so wirkt § 2b.
- Die Aufteilung gewichtet mit den **anrechenbaren** Prämien, nicht mit der vollen Richtprämie:
  (10'670.40 − 7'067.35) × 5'100 / 10'670.40 = 1'722.11 → 143.51 → **143.55**. Mit voller
  Gewichtung wären es 122.– im Monat.
- «Ungerade Beträge runden wir auf»: die Monatsbeträge je Person sind auf **5 Rappen
  aufgerundet** (143.51 → 143.55; 85.02 → 85.05). Die Einheit ist abgeleitet.
- Alle acht Zahlen des Beispiels rechnet die App exakt nach (Test «das amtliche
  Berechnungsbeispiel [4] — jede Zahl»).

**Erledigte offene Punkte vom 16.09.:**
- «Wie genau der Pauschalbetrag von 9000 je Kind wirkt»: ein **Abzug** vom massgebenden
  Einkommen — § 7 Abs. 2 letzter Satz [2] wörtlich («Davon abzuziehen sind … ein
  Pauschalbetrag»), bestätigt durch das Beispiel (− 18'000 für zwei Kinder).
- Rundung: siehe oben (5 Rappen je Monat und Person, abgeleitet; Frage an die WAS).

**Neu offen (in `FRAGEN-AN-DIE-AEMTER.md`, Abschnitt 7):** Rundungseinheit · Gewichtung der
Aufteilung · Kinder über der Kinder-Grenze in den anrechenbaren Prämien · Deckel § 7 Abs. 7
je Person oder je Haushalt.

**WAS-Seiten, 23.09.2026 abgerufen** (Gegenproben siehe Tabelle; `…/berechnung-ipv` → 200,
`…/berechnung-ipvxyz` → 404):
- `https://www.was-luzern.ch/praemienverbilligung`: «Bitte reichen Sie das Gesuch bis am
  31. Oktober des Vorjahres ein (Prämienverbilligung 2027 - Frist bis 31. Oktober 2026). …
  Eine rückwirkende Anmeldung ist nicht möglich.»
- `https://www.was-luzern.ch/berechnung-ipv`: «Die Faktoren für die Berechnung der
  Prämienverbilligung 2027 werden vom Regierungsrat erst Mitte November 2026 festgelegt.»

**Bewusst nicht gebaut:** Paare und mehrere Erwachsene · junge Erwachsene 19–25 · Kinder über
der Kinder-Grenze, wenn noch ein allgemeiner Anspruch bleibt (bei einer erwachsenen Person
erst ab fünf Kindern) · Quellenbesteuerte, EL- und Sozialhilfebeziehende · Werte 2027 (laut
WAS «erst Mitte November 2026»).

### Nachtrag 24.09.2026 — Beleg für den Luzern-Vorbehalt (K120)

Der Vorbehalt in der App (`premium.vorbehaltLU`: Anpassung bei geänderten Verhältnissen,
Frist 31. Dezember, Rückforderung) stützte sich auf SRL 866 § 8a und § 21. Beide standen
bisher weder hier noch im Kopf von `src/config/ipvLuzern.js` (Befund rechts-pruefer,
Vorab-Prüfung 24.09.2026). Am 24.09.2026 gelesen:
`https://srl.lu.ch/api/de/texts_of_law/866/show_as_json` → 200, 179'651 B (gleich gross wie
am 23.09.); Gegenprobe `…/999999/…` → **404**.

**§ 8a Änderung der Verhältnisse**
> ¹ «Haben sich die persönlichen, die familiären oder die wirtschaftlichen Verhältnisse seit
> dem 1. November des Jahres vor dem Jahr, für das Prämienverbilligung beansprucht wird,
> wesentlich geändert, wird die Prämienverbilligung auf begründetes Gesuch oder allenfalls von
> Amtes wegen angepasst.»
> ² «Das Gesuch um Erhöhung der Prämienverbilligung ist spätestens am letzten Tag des Jahres
> einzureichen, für das eine Änderung der Verhältnisse geltend gemacht wird. Wird die Frist
> nicht eingehalten, wird die Änderung erst ab dem Jahr berücksichtigt, in dem das Gesuch
> eingereicht wurde.»

**§ 21 Rückerstattung**
> ¹ «Das Sozialversicherungszentrum hat Leistungen aufgrund dieses Gesetzes, die zu Unrecht
> ausgerichtet wurden, von dem Krankenversicherer zurückzufordern, dem sie ausbezahlt wurden.»

**Abgleich mit dem App-Text:** stimmt in der Sache. Zwei Stellen sind ungenauer als der
Wortlaut — **nicht geändert**, nur festgehalten (ein Rechtstext in fünf Sprachen wird nicht
nebenbei umgeschrieben):
- «Frist 31. Dezember» gilt nach Abs. 2 für das Gesuch um **Erhöhung**; die App sagt allgemein
  «Anpassung».
- «Zu Unrecht bezogene Beträge werden zurückgefordert» nennt nicht, **von wem**: § 21 Abs. 1
  fordert beim **Krankenversicherer** zurück, dem ausbezahlt wurde. Ob und wie dieser es
  danach von der versicherten Person zurückholt, sagt § 21 nicht — **nicht geprüft**.

### Nachtrag 24.09.2026, Deploy-Gate 0.1.40-beta — Text an den Wortlaut angeglichen, § 8 und § 12 vollständig

Erneut gelesen 24.09.2026: `https://srl.lu.ch/api/de/texts_of_law/866/show_as_json` → 200,
179'651 B (gleich wie oben); Gegenprobe `https://srl.lu.ch/api/de/texts_of_law/999999/show_as_json`
→ **404**. Artikel aus dem JSON-Baum (Knoten `type: article`), nicht aus einer Volltextsuche.

**§ 8 Sonderfälle** (Abs. 2 und 3, soweit für die App wesentlich)
> ² «Personen, die Ergänzungsleistungen zur AHV/IV beziehen, haben Anspruch auf Verbilligung der
> Prämien gemäss dem Bundesgesetz über Ergänzungsleistungen zur Alters-, Hinterlassenen- und
> Invalidenversicherung (ELG) vom 6. Oktober 2006. Für das Verfahren gelten sinngemäss die
> Bestimmungen über die Ergänzungsleistungen. Die §§ 12, 13 Absatz 1, 14, 15 und 17 Absatz 1 finden
> keine Anwendung.»
> ³ (Anfang) «Personen, die wirtschaftliche Sozialhilfe gemäss den §§ 27 Absatz 1, 53 Absatz 1 oder
> 54 Absatz 1 des Sozialhilfegesetzes vom 16. März 2015 beziehen und deren Anspruch auf
> Prämienverbilligung von Bundesrechts wegen nicht sistiert ist, haben vorbehältlich § 7 Absatz 7
> Anspruch auf Verbilligung der vollen Richtprämie. […] Die §§ 12, 13 Absatz 1, 14 und 15 finden
> keine Anwendung.»

**§ 12 Anmeldung und Mitwirkungspflicht**
> ² «Die Anmeldung ist zusammen mit den nötigen Unterlagen spätestens Ende Oktober des Vorjahres vor
> dem Jahr, für das Anspruch auf Prämienverbilligung geltend gemacht wird, einzureichen.»
> ³ «Wird das Gesuch erst im Jahr, für das Anspruch auf Prämienverbilligung geltend gemacht wird,
> eingereicht, werden nur diejenigen Prämien verbilligt, die nach der Gesuchstellung fällig werden.»

**§ 21 Rückerstattung** (Abs. 2 und 3 ergänzt)
> ² «Der Rückforderungsanspruch verjährt innert eines Jahres nach dem Zeitpunkt, in dem das
> Sozialversicherungszentrum vom Sachverhalt Kenntnis erhielt.»
> ³ (Satz 1) «Der Rückforderungsanspruch verwirkt in der Regel fünf Jahre nach der Auszahlung.»

**Folge für den App-Text (K122, erledigt):** `ipv.vorbehaltLU` sagt jetzt in allen fünf Sprachen nur,
was § 7 Abs. 4, § 8a und § 21 Abs. 1 tragen: Anpassung «auf Gesuch … oder von Amtes wegen»
(§ 8a Abs. 1); die Frist 31. Dezember gilt für das **Gesuch um Erhöhung** (§ 8a Abs. 2);
zurückgefordert wird **beim Krankenversicherer, dem ausbezahlt wurde** (§ 21 Abs. 1). Ob der
Versicherer danach bei der versicherten Person zurückholt, sagt der Text nicht — nicht geprüft.
Offen: dass die «WAS Ausgleichskasse Luzern» das Sozialversicherungszentrum im Sinn des Gesetzes
ist, steht nicht im SRL 866 selbst (dort nur «Sozialversicherungszentrum»); der Name stammt aus
der WAS-Quelle weiter oben.

---

## UR — Uri

**Beurteilung:** abbildbar — **in der App gebaut 28.09.2026 (K31)**, siehe «Nachprüfung 28.09.2026» unten
**Modell (kurz):** Summe der Richtprämien (eine Prämienregion) minus Selbstbehalt 8,5 % des PV-Einkommens (Nettoeinkünfte + 15 % des steuerbaren Vermögens); bis PV-Einkommen 90'000 Kinder mind. 80 % und junge Erwachsene in Ausbildung mind. 50 % verbilligt
**Zuständig / Weg:** Sozialversicherungsstelle Uri (SVS Uri), Altdorf; automatisch von Amtes wegen für ordentlich Besteuerte mit Wohnsitz Uri am 1. Januar (Basis: Steuerveranlagung 2024); Antrag nötig für Quellenbesteuerte (bis 30. April des Anspruchsjahrs) und Zuzüger aus dem Ausland (bis 30. Juni); Auszahlung an die Krankenkasse
**Gültigkeit:** 2026 definitiv (Steuerungsgrössen in der Medienmitteilung vom 18.12.2025, bestätigt durch das amtliche Berechnungsformular 2026)

### Rechenmodell
> «Ein Anspruch auf Prämienverbilligung besteht, soweit die anrechenbaren Prämien einen vom Regierungsrat festzulegenden Prozentsatz des PV-Einkommens übersteigen.» — Art. 4 Abs. 2 Prämienverbilligungsreglement, Quelle [1]

> «Bis zur Obergrenze des mittleren PV-Einkommens werden die Prämien von Kindern um mindestens 80 Prozent und die Prämien von jungen Erwachsenen in Ausbildung um mindestens 50 Prozent verbilligt.» — Art. 4 Abs. 3, Quelle [1]

> «Bis zur Obergrenze des mittleren PV-Einkommens sind für Kinder höchstens 20 Prozent der Richtprämie und für junge Erwachsene in Ausbildung höchstens 50 Prozent der Richtprämie massgebend.» — Art. 6 Abs. 3, Quelle [1]

> «Selbstbehalt des PV-Einkommens 8,5 Prozent» — Quelle [2]

Formel (aus dem amtlichen Berechnungsformular [3]): Anspruch = max(0, Summe anrechenbare Prämien − 8,5 % × PV-Einkommen) + fixer Kinder-/Ausbildungsanteil (Kinder 80 %, junge Erw. in Ausbildung 50 % der Richtprämie, nur wenn PV-Einkommen ≤ 90'000; darüber zählen sie mit 100 % in die anrechenbaren Prämien und der fixe Anteil entfällt).

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Richtprämie Erwachsene (26 Jahre und älter) | Fr. 4'368 pro Jahr (2025: 4'164) | [2], [3] |
| Richtprämie junge Erwachsene (19–25 Jahre) | Fr. 2'844 pro Jahr (2025: 2'724) | [2], [3] |
| Richtprämie Kinder/Jugendliche (bis 18 Jahre) | Fr. 1'104 pro Jahr (2025: 1'068) | [2], [3] |
| Selbstbehalt | 8,5 % des PV-Einkommens | [2], [3] |
| Anrechnung steuerbares Vermögen | 15 % («unverändert») | [2], [3] |
| Obergrenze des mittleren PV-Einkommens (Kinder 80 % / junge Erw. in Ausbildung 50 %) | Fr. 90'000 | [2], [3] |
| Quellensteuer: PV-Einkommen | 75 % des der Quellensteuer zugrunde liegenden Einkommens | [1] Art. 7 Abs. 4 |
| EL-Beziehende | volle kantonale Durchschnittsprämie (höchstens tatsächliche Prämie) | [1] Art. 4 Abs. 4 |
| Sozialhilfe-Beziehende | volle Richtprämie | [1] Art. 4 Abs. 5 |
| Vermögensgrenze (fester Ausschluss) | keine gefunden — Vermögen wirkt nur über die 15 %-Anrechnung | [1], [3] |

Eigene Rechnung (kein Zitat): Einzelperson Erwachsene ohne Vermögen — Anspruch bei PV-Einkommen 0 = 4'368; Anspruch endet bei 4'368 / 0,085 ≈ 51'388. Ehepaar ohne Kinder: 8'736 / 0,085 ≈ 102'776. Abbau linear (8,5 Rappen je Franken).

⚠️ **Widerspruch zwischen zwei amtlichen Mitteilungen zum Vorjahreswert:** Die Medienmitteilung vom 18.12.2025 [2] nennt den Selbstbehalt 2025 in Klammern mit «9,75 %», jene vom 02.07.2026 [4] spricht von «9,25 Prozent im Vorjahr». Der Wert 2026 (8,5 %) ist in beiden gleich — für die App unerheblich, aber nicht als Vorjahreswert zitieren.

### Massgebendes Einkommen
> «Bei ordentlich besteuerten Personen bestimmt sich das PV-Einkommen aufgrund der massgebenden Nettoeinkünfte zuzüglich eines vom Regierungsrat festzulegenden Anteils des steuerbaren Vermögens.» — Art. 7 Abs. 1, Quelle [1]

> Massgebende Nettoeinkünfte: «den Einkünften (ohne Einkünfte aus Liegenschaften), wobei die Renteneinkommen aus beruflicher Vorsorge oder privater Versicherung zu 100 Prozent angerechnet werden», zuzüglich Mietwert, Miet-/Pachtzinse, Wohnrecht/Nutzniessung, «abzüglich: Liegenschaftsunterhalt und Schuldzinsen bis maximal zur Höhe des Liegenschaftsertrags, Berufskosten, berufsorientierte Aus- und Weiterbildungskosten, Unterhaltsbeiträge und Rentenleistungen, Krankheits- und Unfallkosten, behinderungsbedingte Kosten» — Art. 7 Abs. 2, Quelle [1]

> «Grundlage für die Berechnung bildet die rechtskräftige Steuerveranlagung des Steuerjahrs, das dem Anspruchsjahr zwei Jahre vorausgeht.» — Art. 7 Abs. 3, Quelle [1]

Hinweis: Uri zieht **keine** Sozialabzüge und keine BVG-/3a-Abzüge ab (Einkünfte minus nur die genannten Positionen) — das PV-Einkommen liegt damit nahe am Bruttoeinkommen minus Berufskosten.
⟨28.09.2026: «nahe am Bruttoeinkommen» ist zu stark. «Einkünfte» (Steuerziffern 1000–1700 im Rechenblatt der SVS) sind bei Angestellten die Nettolöhne laut Lohnausweis, also nach den AHV-/ALV-/BVG-Beiträgen — Annahme, nicht an einer Urner Wegleitung geprüft. Richtig bleibt: die Säule 3a wird nicht abgezogen.⟩

### Abweichung zur App
Der heutige App-Wert (maxIncome/subsidySingle UR) lag dem Unteragenten nicht vor. Belegte Vergleichsgrössen: Einzelperson — voller Betrag 4'368 CHF/Jahr, Nullpunkt rechnerisch ≈ 51'388 PV-Einkommen; Uri rechnet tatsächlich linear, das App-Modell passt strukturell, wenn maxIncome = Richtprämie / 0,085 gesetzt wird.
⟨28.09.2026: gebaut ist nicht der Muster-Abbau mit abgeleitetem `maxIncome`, sondern das Modell selbst (`src/config/ipvUri.js`); `maxIncome` bleibt `null`, weil Uri keine Einkommensgrenze als Zahl publiziert — die 51'388 wären unsere Rechnung.⟩

### Offen / nicht gefunden
- Der Regierungsratsbeschluss selbst (Festlegung der Steuerungsgrössen 2026) nicht gefunden; Zahlen aus der Medienmitteilung der Direktion und dem amtlichen Berechnungsformular der SVS Uri.
- ~~Rundungsregeln und Mindestauszahlungsbetrag nicht geprüft (Rest des Reglements ab Art. 12 nicht ausgewertet).~~ ⟨erledigt 28.09.2026: Art. 14 Abs. 3 rundet den Monatsbetrag je Person auf fünf Rappen; einen Mindestbetrag kennt das Reglement nicht — siehe unten⟩

### Quellen
1. Reglement über die Prämienverbilligung für die Krankenpflege-Grundversicherung (Prämienverbilligungsreglement), RB 20.2213, Kanton Uri, Version in Kraft seit 01.11.2024 (Beschlussdatum 24.09.2024). https://rechtsbuch.ur.ch/app/de/texts_of_law/20.2213 (Daten über https://rechtsbuch.ur.ch/api/de/texts_of_law/20.2213/show_as_json) — abgerufen 16.09.2026
2. Medienmitteilung «22,4 Millionen Franken für die Verbilligung der Krankenkassenprämien 2026», Kanton Uri, Gesundheits-, Sozial- und Umweltdirektion, 18.12.2025 (Abschnitt «Urner Steuerungsgrössen für die Prämienverbilligung 2026»). https://www.ur.ch/mmdirektionen/131963 — abgerufen 16.09.2026
3. Berechnung Prämienverbilligung 2026 (Excel-Berechnungsformular), Sozialversicherungsstelle Uri. https://www.svsuri.ch/uploads/PDF-sonstige/SVS.Uri.IPV.Berechnungsformular_2026.xlsx — abgerufen 16.09.2026 (verlinkt auf https://www.svsuri.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv)
4. Medienmitteilung «Deutlich mehr Urner Haushalte erhalten Prämienverbilligungen», Kanton Uri, 02.07.2026. https://www.ur.ch/mmdirektionen/136717 — abgerufen 16.09.2026
5. Prämienverbilligung (IPV) — Anmeldung und Fristen, Sozialversicherungsstelle Uri, Stand ohne Datum. https://www.svsuri.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App)

Alle Quellen an diesem Tag neu abgerufen, **jede mit Gegenprobe** (erfundene Variante muss etwas
anderes liefern):

| Adresse | echt | erfunden |
|---|---|---|
| `https://rechtsbuch.ur.ch/api/de/texts_of_law/20.2213/show_as_json` | 200, 55'437 B, JSON | `…/20.2299/…` → **404**, 0 B |
| `https://www.svsuri.ch/uploads/PDF-sonstige/SVS.Uri.IPV.Berechnungsformular_2026.xlsx` | 200, 20'125 B, xlsx | `…_2099.xlsx` → **404**, HTML |
| `https://www.ur.ch/mmdirektionen/131963` (Medienmitteilung 18.12.2025) | 200 | `…/9999999` → **404** |
| `https://www.svsuri.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv` | 200 | `…-ipvxyz` → **404** |
| `https://www.svsuri.ch/uploads/PDF-Formulare-Merkbl%C3%A4tter/IPV-OKP/SVS.Uri_Antrag.Praemienverbilligung.2026.pdf` | 200, 121'655 B, PDF | `…2099.pdf` → **404** |
| `https://rechtsbuch.ur.ch/api/de/texts_of_law/3.2211/versions/1087/show_as_json` (StG, Fassung 2025) | 200, JSON | `…/versions/9999999/…` → **500**, 0 B |

🛑 Wie bei SRL und BELEX: die `/app/…`-Adresse des Rechtsbuchs ist eine Hülle; Beleg ist das JSON
der API (`selected_version`). **Fassung Reglement:** «Aktuelle Version in Kraft seit: 01.11.2024
(Beschlussdatum: 24.09.2024)», `future_versions`: 0, Änderungstabelle: nur «Erstfassung».

**Reglement RB 20.2213** (Wortlaut, soweit gebaut):

> Art. 3 Abs. 1: «Personen, die gemeinsam besteuert werden, haben einen Gesamtanspruch auf Prämienverbilligung.»

> Art. 3 Abs. 3: «Abgesehen von der Grundlage für das PV-Einkommen nach Artikel 7 Absatz 3 sind die persönlichen und familiären Verhältnisse am 1. Januar des Anspruchsjahrs massgebend. Im Verlaufe des Jahrs eingetretene Änderungen werden im Folgejahr berücksichtigt. …»

> Art. 4 Abs. 2: «Ein Anspruch auf Prämienverbilligung besteht, soweit die anrechenbaren Prämien einen vom Regierungsrat festzulegenden Prozentsatz des PV-Einkommens übersteigen.»

> Art. 4 Abs. 3: «Bis zur Obergrenze des mittleren PV-Einkommens werden die Prämien von Kindern um mindestens 80 Prozent und die Prämien von jungen Erwachsenen in Ausbildung um mindestens 50 Prozent verbilligt. Der Regierungsrat legt die Obergrenze fest. Für minderjährige Kinder wird der Mindestanspruch auf Prämienverbilligung automatisch berechnet.»

> Art. 4 Abs. 4: «Für Personen, die Ergänzungsleistungen zur AHV/IV beziehen, entspricht die Prämienverbilligung der vollen vom Bund festgelegten kantonalen Durchschnittsprämie, höchstens jedoch der tatsächlichen Prämie.»

> Art. 4 Abs. 6: «Junge Erwachsene werden im Jahr nach dem erfüllten 18. Altersjahr eigenständig (unabhängig vom Einkommen der Eltern) berechnet.»

> Art. 5 Abs. 1: Richtprämien für «a) Erwachsene (26 Jahre und älter) b) junge Erwachsene (19 bis 25 Jahre) c) Kinder und Jugendliche (18 Jahre und jünger)».

> Art. 6 Abs. 3: «Bis zur Obergrenze des mittleren PV-Einkommens sind für Kinder höchstens 20 Prozent der Richtprämie und für junge Erwachsene in Ausbildung höchstens 50 Prozent der Richtprämie massgebend.»

> Art. 7 Abs. 1: «Bei ordentlich besteuerten Personen bestimmt sich das PV-Einkommen aufgrund der massgebenden Nettoeinkünfte zuzüglich eines vom Regierungsrat festzulegenden Anteils des steuerbaren Vermögens.»

> Art. 7 Abs. 2 lit. c: «abzüglich: Liegenschaftsunterhalt und Schuldzinsen bis maximal zur Höhe des Liegenschaftsertrags, Berufskosten, berufsorientierte Aus- und Weiterbildungskosten, Unterhaltsbeiträge und Rentenleistungen, Krankheits- und Unfallkosten, behinderungsbedingte Kosten» — **abschliessend; die Säule 3a steht nicht darin.**

> Art. 7 Abs. 3: «Grundlage für die Berechnung bildet die rechtskräftige Steuerveranlagung des Steuerjahrs, das dem Anspruchsjahr zwei Jahre vorausgeht. Wesentliche Änderungen der wirtschaftlichen Verhältnisse zwischen der verwendeten Steuerveranlagung und dem 31. Dezember vor dem Anspruchsjahr werden auf Antrag berücksichtigt. Als wesentlich gelten Änderungen der massgebenden Nettoeinkünfte um mindestens 25 Prozent. Für Neuzuziehende oder neu in die Steuerpflicht Eintretende ist die Steuerperiode des Zuzugs- oder Eintrittsjahrs massgebend.»

> Art. 10 Abs. 1: «Aufgrund der relevanten Steuerziffern prüft die Sozialversicherungsstelle Uri automatisch die Anspruchsvoraussetzungen und berechnet die Prämienverbilligung.»

> Art. 11 Abs. 2/3: Quellenbesteuerte «bis zum 30. April des Anspruchsjahrs»; aus dem Ausland Zugezogene «bis zum 30. Juni des Anspruchsjahrs».

> Art. 14 Abs. 2: «Muss die Prämienverbilligung an verschiedene Versicherer ausbezahlt werden, wird die Prämienverbilligung im Verhältnis der für die Berechnung anrechenbaren Richtprämien auf die Versicherer aufgeteilt. Der garantierte Mindestanspruch für Kinder und junge Erwachsene in Ausbildung ist immer an den Versicherer auszuzahlen, bei dem diese versichert sind.»

> Art. 14 Abs. 3: «Die monatliche Prämienverbilligung ist je berechtigte Person auf fünf Rappen zu runden.»

> Art. 18 Abs. 1: «Leistungen aufgrund dieses Reglements, die zu Unrecht ausgerichtet wurden, fordert die Sozialversicherungsstelle Uri von den Versicherern zurück.»

**Nicht im Reglement (gesucht im ganzen Text, Art. 1–20):** keine Vermögensgrenze, kein
Mindestbetrag, kein Deckel auf die tatsächliche Prämie ausser bei EL (Art. 4 Abs. 4).

**Medienmitteilung 18.12.2025** (Text der Seite, Abschnitt «Urner Steuerungsgrössen für die
Prämienverbilligung 2026 (in Klammern Werte 2025)»): «Erwachsene (26 Jahre und älter) Fr. 4'368
(Fr. 4'164) · Junge Erwachsene (19-25 Jahre) Fr. 2'844 (Fr. 2'724) · Kinder/Jugendliche (bis 18
Jahre) Fr. 1'104 (Fr. 1'068) · Anrechnung des steuerbaren Vermögens 15 Prozent (unverändert) ·
Selbstbehalt des PV-Einkommens 8,5 Prozent (9,75 %) · Obergrenze des mittleren PV-Einkommens 1)
Fr. 90'000 (unverändert)» — Fussnote 1: «Bis und mit einem Prämienverbilligungseinkommen von
90'000 Franken werden die Prämien von Kindern um mindestens 80 Prozent verbilligt. Liegt das
PV-Einkommen höher, entfällt diese Mindestgarantie; es erfolgt dann die ordentliche Berechnung
der individuellen Prämienverbilligung.» Dazu: «Wer keinen Entscheid der Sozialversicherungsstelle
Uri erhält, hat entweder keinen Anspruch auf Prämienverbilligung oder es liegen noch keine
rechtskräftig veranlagten Steuerdaten für 2024 vor.»

**Berechnungsformular 2026 der SVS** (xlsx, ein Blatt «Berechnungsformular», mit `openpyxl`
ausgelesen, Formeln und Werte). 🛑 **Kein durchgerechnetes Beispiel** — alle Eingabezellen sind
leer, der Anspruch steht auf 0. Prüfstein ist darum das Blatt selbst: M6 = 90000 · O30 = 0.15 ·
I39 = 4368 · I40/I41 = 2844 · I42 = 1104 · I46 = 0.085 ·
M42 `=IF(M45<=M6,I42*C42*0.2,I42*C42)` · R42 `=IF(M45<=M6,I42*C42*0.8,0)` ·
M41/R41 dasselbe mit 0.5 für junge Erwachsene in Ausbildung · O43 `=SUM(M39:M42)` ·
O46 `=I46*M45*-1` · R47 `=IF(SUM(O43:O46)>0,SUM(O43:O46),0)` · R49 `=SUM(R41:R47)` ·
R28 `=IF(AA28>=0,AA28*1,0)` (Nettoeinkünfte nie negativ) · Steuerziffer 4800 «steuerbares
Vermögen». Das Blatt teilt nicht auf Personen auf, rundet nicht und deckelt nicht.
Der Test `src/config/__tests__/ipvUri.test.js` schreibt diese Zellen als zweite, unabhängige
Rechnung nach und vergleicht sie über ein Raster (12 Einkommen × 5 Kinderzahlen × 1–2 Erwachsene).

**Steuergesetz RB 3.2211** — «steuerbar» heisst nach den Sozialabzügen:
> Art. 55 Abs. 1: «Zur Ermittlung des steuerbaren Vermögens werden vom Reinvermögen die Sozialabzüge nach Artikel 56 abgezogen.»
> Art. 56 Abs. 1 (Fassung 2025, in Kraft 01.01.–31.12.2025): «b) 105'800 Franken für alle übrigen steuerpflichtigen Personen · c) 31'700 Franken für jedes nicht selbstständig besteuerte Kind» (Fassung 2026: lit. c 31'800).
Die Fassung 2024 (Steuerperiode des PV-Einkommens 2026) ist im Rechtsbuch nicht mehr abrufbar;
die Änderungstabelle nach Artikel führt für Art. 56 Abs. 1 lit. b keine Änderung und für lit. c
nur die auf 01.01.2026 — die Werte 2025 galten also auch 2024 (Schluss aus der Tabelle, nicht
an der Fassung 2024 gelesen).

**Antragsformular 2026** (PDF, Textlayer): «Kinder bis zum 18. Altersjahr (Jahrgänge 2008 –
2025)»; «Anmeldefrist: 31. Dezember 2026»; «Sind Sie zwischen 19 und 25 Jahre alt und standen Sie
am 1. Januar des Anspruchsjahrs in Ausbildung?». **SVS-Webseite:** «Wer im Vorjahr zum
Anspruchsjahr in den Kanton Uri zieht und in bescheidenen finanziellen Verhältnissen lebt, muss
sich im ersten Anspruchsjahr für die Prämienverbilligung anmelden (… bis spätestens 31.
Dezember …)».

**Werte 2027:** am 28.09.2026 weder auf der SVS-Seite noch als Medienmitteilung gefunden (die
2026er kam am 18.12.2025). Ab 01.01.2027 zeigt die App für UR keinen Betrag mehr (`jahr`).

**Was gebaut ist (eigene Ableitung, kein Zitat):**
- PV-Einkommen = max(0, Nettoeinkommen der App) + 15 % × max(0, erfasstes Vermögen − 105'800 −
  31'700 je Kind). Beispiel: 150'000 Erspartes, 20'000 Einkommen → 26'630 → 2'104 im Jahr.
- Aufteilung auf die Personen nach Art. 14 Abs. 2 (anrechenbare Richtprämien: Erwachsene 4'368,
  Kind 20 % = 220.80), weil Art. 14 Abs. 3 je Person rundet; Kinderminimum beim Kind.
- Rundung «auf fünf Rappen zu runden» **kaufmännisch** (ohne Richtung im Wortlaut — anders als
  LU, «runden wir auf»): 2'668 → 222.33 → **222.35** im Monat.
- Alter: **gewählt** `mangelsStichtag` (Jahrgang 1999 und älter). Nach Jahrgang wäre der Jahrgang
  2000 erwachsen, nach Stichtag 1. Januar (Art. 3 Abs. 3) nur der 1.1.2000 — dort keine Zahl.
- Ein im Anspruchsjahr geborenes Kind zählt nicht (Art. 3 Abs. 3, Formular «Jahrgänge 2008 – 2025»).
- **Kein Prämiendeckel** (`KEIN_PRAEMIENDECKEL.UR`), keine Vermögensgrenze, kein Mindestbetrag.
- Von Amtes wegen: keine Anmeldefrist, `anmeldefristVorbei` wird nicht gesetzt; der Hinweis
  `ipv.urAutomatisch` nennt die Ausnahmen (Zuzug im Vorjahr: bis 31. Dezember selbst anmelden).
- Anzeige: `ipv.jahrUR` statt `ipv.jahrOhneRegion` (dieser Satz nennt den Aargau).

**Bewusst nicht gebaut:** Paare und Konkubinat (Art. 3 Abs. 1/2) · junge Erwachsene 19–25 ·
Quellenbesteuerte (Art. 7 Abs. 4), EL (Art. 4 Abs. 4), Sozialhilfe (Art. 4 Abs. 5, Art. 8) ·
Neuzuziehende (Art. 7 Abs. 3 Satz 4) und Härtefälle (Art. 9) · Liegenschaftseinkünfte ·
die amtlichen Abzüge vom PV-Einkommen (Berufskosten usw.; der Vorbehalt `ipv.vorbehaltUR` sagt,
dass der amtliche Betrag deshalb höher ausfallen kann) · Abrundung des steuerbaren Vermögens
auf 1'000 (Art. 55 Abs. 3 StG, Wirkung < 13 Franken im Jahr).

**Neu offen (in `FRAGEN-AN-DIE-AEMTER.md`, Abschnitt «SVS Uri»):** Deckel auf die eigene Prämie ·
Rundungsrichtung · Aufteilung ausserhalb des Mehr-Versicherer-Falls · Stichtag für das Alter
(Jahrgang 2000).

### Nachtrag 28.09.2026, abends — Fachprüfung PR #464 umgesetzt

- **Unterhaltsbeiträge (W1):** Art. 7 Abs. 2 lit. c zählt sie unter den Abzügen auf (Rechenblatt
  Zeile 25, Steuerziffern 2540–2560). Die App kennt `finanzen.alimentePaid` (monatlich) und zieht
  seither 12 × diesen Betrag ab, **vor** dem Boden 0 der Nettoeinkünfte (R28), der Vermögensanteil
  kommt danach dazu. Vorher: 1'000/Monat → 1'020 Fr. im Jahr zu wenig.
- **Gründe ohne Zahl (W3):** Jahrgang 2000 → `offenGrund.stichtagAlter`; 19–25 → `offenGrund.ausbildung`
  (Art. 4 Abs. 6: junge Erwachsene werden eigenständig gerechnet, der Mindestanspruch hängt an der
  Ausbildung am 1. Januar, Formular 2026 Frage 4). Vorher las man «Geburtsdatum fehlt» und «mit dem
  Einkommen der Eltern» — beides für Uri falsch.
- **Fristen (W4):** `vorbehaltUR` nennt den Antrag auf Neuberechnung bis 31. Dezember des
  Anspruchsjahres (Art. 7 Abs. 3, Art. 11 Abs. 1, Formular «Anmeldefrist: 31. Dezember 2026»);
  `urAutomatisch` nennt die Quellenbesteuerten (Art. 11 Abs. 2: 30. April; Art. 7 Abs. 4: 75 %).
- **Kein Deckel ist belegt (K1):** KVV Art. 106c Abs. 5bis (in Kraft seit 01.01.2024), gelesen am
  28.09.2026 im Fedlex-Filestore (`…/eli/cc/1995/3867_3867_3867/20260101/de/pdf-a/…` → 200, PDF
  1'342'590 B; derselbe Pfad mit `20260102` → HTML-Hülle 77'151 B): Versicherer zahlt die Differenz
  aus; kantonale Deckel vorbehalten. `KEIN_PRAEMIENDECKEL.UR` sagt das jetzt, Frage 8/1 erledigt.
- **Vorjahreswert Selbstbehalt (K5):** die Medienmitteilung vom 18.12.2025 nennt für 2025 «9,75 %»,
  die vom 02.07.2026 «9,25 Prozent im Vorjahr». Wert 2026 (8,5 %) in beiden gleich; der Wert 2025
  bleibt widersprüchlich und wird nirgends verwendet.
- **Nicht geändert (W2, Rahmen):** `rohesEinkommenJahr` liest `alimenteReceived`, `familienzulagen`,
  `incomeType` nicht — Entscheid für alle Kantone bei Stebler Studios.

---

## SZ — Schwyz

**Beurteilung:** teilweise — **in der App gebaut 28.09.2026 (K31)**, siehe «Nachprüfung 28.09.2026» unten (Betragsformel und alle Zahlen 2026 belegt; die Anspruchsgrenze hängt aber von EL-Lebensbedarf und EL-Mietzinsregion ab und ist amtlich nur als «minimales Höchsteinkommen» für Mietzinsregion 3 / Kinder unter 11 publiziert)
**Modell (kurz):** Richtprämie (90 % der EL-Durchschnittsprämie, eine Region) minus Selbstbehalt 11 % des anrechenbaren Einkommens; Anspruch nur, wenn das anrechenbare Einkommen unter Durchschnittsprämie + EL-Lebensbedarf + EL-Mietzins liegt (Stufe/Klippe, kein Auslaufen auf 0); Kinder mind. 80 %, junge Erw. in Ausbildung mind. 50 %
**Zuständig / Weg:** Ausgleichskasse Schwyz (SVA Schwyz); Anmeldung ein Jahr im Voraus (Start April 2025 für 2026); Vorjahresbezüger automatisch angemeldet, mögliche Neuberechtigte erhalten Formular; Anmelde- und Verwirkungsfrist 2026: 31. Dezember 2026 (online «IPV Digital» oder Post); Beträge unter Fr. 50 verfallen
**Gültigkeit:** 2026 definitiv (Richtprämien und Grenzwerte 2026 publiziert); Gesetzesrevision (u. a. Selbstbehalt 11 → 10 %) laut Kanton erst ab 2028 geplant — nicht belegt geprüft

### Rechenmodell
> «Berechtigte Personen erhalten Prämienverbilligung, wenn deren Richtprämie einen bestimmten Prozentsatz des anrechenbaren Einkommens (Selbstbehalt) übersteigt.» — § 6 Abs. 1 EGzKVG, Quelle [1]

> «Die Höhe der Prämienverbilligung entspricht der Differenz zwischen der Richtprämie und dem Selbstbehalt und darf die tatsächlich geschuldeten Prämien für die Krankenpflege-Grundversicherung nicht übersteigen.» — § 10 Abs. 1 EGzKVG, Quelle [1]

> Anspruch haben Personen, «deren anrechenbares Einkommen kleiner ist als die Summe der kantonalen Durchschnittsprämie und der anerkannten Ausgaben gemäss dem Bundesgesetz über Ergänzungsleistungen … für den allgemeinen Lebensbedarf und für den Mietzins» — § 5 Abs. 1 lit. c EGzKVG, Quelle [1]; für Kinder/junge Erw. in Ausbildung «erhöht sich die Summe … um 25 Prozent des Betrages für den allgemeinen Lebensbedarf» (§ 5 Abs. 2)

> «Der Selbstbehalt liegt gemäss der Volksabstimmung zur Teilrevision des EGzKVG vom 4. März 2018 bei 11 Prozent.» — Quelle [3] (gleichlautend im Merkblatt 2027 [4])

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Durchschnittsprämie Erwachsene (ab Jg. 2000) | Fr. 6'204.00 | [2] |
| Durchschnittsprämie junge Erwachsene (Jg. 2001–2007) | Fr. 4'368.00 | [2] |
| Durchschnittsprämie Kinder (Jg. 2008 und jünger) | Fr. 1'428.00 | [2] |
| Richtprämie (90 %) Erwachsene | Fr. 5'583.60 | [2] |
| Richtprämie junge Erwachsene | Fr. 3'931.20 | [2] |
| Richtprämie Kinder | Fr. 1'285.20 | [2] |
| Selbstbehalt | 11 % des anrechenbaren Einkommens | [3], [4] |
| Vermögensanteil | 10 % des Reinvermögens nach Freibetrag | [1] § 7, [2] |
| Vermögensfreibetrag | Alleinstehende 25'000 · Ehepaar 50'000 · je Kind 15'000 · je junge erw. Person in Ausbildung 15'000 | [2] |
| Vermögensobergrenze (nach Freibetrag) | Alleinstehende 250'000 · Ehepaar 500'000 | [1] § 5, [2] |
| Höchsteinkommen (minimal, Mietzinsregion 3, Kinder <11), Alleinstehende 0/1/2/3/4 Kinder | 43'554 / 56'052 / 65'845 / 74'343 / 80'161 | [2] |
| dito Ehepaar 0/1/2/3/4 Kinder | 63'573 / 74'631 / 84'184 / 90'882 / 96'700 | [2] |
| Höchstgrenze Mindestverbilligung Kinder 80 % / junge Erw. 50 %, Alleinstehende 0/1/2/3/4 Kinder | 43'554 / 63'117 / 74'491.25 / 84'306.75 / 91'222.25 | [2] |
| dito Ehepaar | 63'573 / 84'279.75 / 95'414 / 103'429.50 / 110'345 | [2] |
| Nicht ausgezahlte Kleinbeträge | unter Fr. 50.00 | [3] |

Eigene Rechnung (kein Zitat): Einzelperson ohne Vermögen — Anspruch bei 0 = 5'583.60; bei anrechenbarem Einkommen 43'554 noch 5'583.60 − 4'790.94 = 792.66; darüber (Mietzinsregion 3) **kein** Anspruch → Klippe von rund 790 CHF. Rechnerischer Nullpunkt des Selbstbehalts wäre 50'760, wird aber wegen § 5 lit. c nicht erreicht (in teureren Mietzinsregionen liegt die Grenze höher).
Plausibilität: 43'554 − 43'314 (Wert 2025 im Merkblatt 2026) = 240 = 6'204 − 5'964 (Anstieg der Durchschnittsprämie) → Grenzwert folgt § 5 lit. c (Lebensbedarf und Mietzins unverändert).

### Massgebendes Einkommen
> «Als Grundlage des anrechenbaren Einkommens gilt das Reineinkommen gemäss dem Bundesgesetz über die direkte Bundessteuer. Dieses wird erhöht um: a) 10% des Reinvermögens, von welchem Freibeträge von Fr. 25 000.-- pro erwachsene Person und Fr. 15 000.-- je Kind abgezogen werden; b) die Abzüge für den ausserordentlichen Liegenschaftsunterhalt; c) die Einkäufe in die berufliche Vorsorge (2. Säule).» — § 7 EGzKVG, Quelle [1]

> «Das Reinvermögen (Code 970) und das Reineinkommen (Code 820) gemäss der direkten Bundessteuer sind die Bemessungsgrundlagen … (in der Regel die Veranlagung 2023)» — Quelle [3]

### Abweichung zur App
Der heutige App-Wert (maxIncome/subsidySingle SZ) lag dem Unteragenten nicht vor. Belegte Vergleichsgrössen: Einzelperson — voller Betrag 5'583.60 CHF/Jahr, Höchsteinkommen (minimal) 43'554. Ein linearer Abbau auf 0 bei maxIncome bildet Schwyz falsch ab: der Abbau beträgt 11 % je Franken und bricht an der Grenze mit einem Restbetrag (~790 CHF) ab.

### Offen / nicht gefunden
- ~~Kantonsratsbeschluss zum EGzKVG (KRBzEGzKVG, SRSZ 361.110), in dem der Selbstbehalt festgelegt ist, nicht geöffnet (geratene Asset-Adressen auf sz.ch → HTTP 403; keine direkte Quelle gefunden). 11 % stützt sich auf die amtlichen Merkblätter 2026 und 2027 der Ausgleichskasse.~~ ⟨korrigiert 28.09.2026: über die Systematische Gesetzsammlung sz.ch gefunden und gelesen, § 1 «11%» — siehe Nachprüfung unten⟩
- Höchsteinkommen für andere Mietzinsregionen und Kinder über 11 nicht publiziert gefunden; sie ergeben sich aus den EL-Beträgen (Lebensbedarf, Mietzinsmaxima je Region) des Bundes — für die App müssten diese separat amtlich belegt werden.
- Merkblatt 2026 [3] (Stand März 2025) nennt noch die Werte 2025 (Durchschnittsprämien, Höchsteinkommen); massgebend für 2026 sind die Grenzwerte [2].
- Gesetzesrevision (RRB 503/2025, Gegenvorschlag zur Volksinitiative) nicht ausgewertet; betrifft nach Hinweisen erst 2028.

### Quellen
1. Einführungsgesetz zum Bundesgesetz über die Krankenversicherung (EGzKVG), SRSZ 361.100, Kanton Schwyz, Stand SRSZ 1.2.2026 (PDF). https://www.sz.ch/public/upload/assets/6155/361_100.pdf — abgerufen 16.09.2026
2. Prämienverbilligung 2026 — Durchschnittsprämien, Richtprämien, Kriterien Grenzwerte, Ausgleichskasse · IV-Stelle Schwyz, ohne Datum (PDF). https://www.sva-sz.ch/uploads/Dateien/Merkblaetter/Individuelle-Praemienverbilligung/Grenzwerte-IPV-2026.pdf — abgerufen 16.09.2026
3. 2026 Prämienverbilligung im Kanton Schwyz — Informationen / Berechnungshilfen, Ausgleichskasse Schwyz, Stand März 2025 (PDF). https://www.sva-sz.ch/uploads/Dateien/Formulare/Individuelle-Praemienverbilligung-IPV/2026-Praemienverbilligung-Kanton-Schwyz.pdf — abgerufen 16.09.2026
4. Merkblatt Prämienverbilligung 2027, Ausgleichskasse Schwyz (PDF; Beispielrechnung mit Richtprämie 5'583.60 und 11 %). https://www.sva-sz.ch/uploads/Dateien/Merkblaetter/Individuelle-Praemienverbilligung/Merkblatt-IPV-2027.pdf — abgerufen 16.09.2026
5. Prämienverbilligung (IPV), SVA Schwyz (Frist 31.12.2026). https://www.sva-sz.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App)

Alle Quellen an diesem Tag neu abgerufen (`curl`, dann `pdftotext -layout`). **Gegenprobe je
Adresse** mit einer erfundenen Variante — nur wo echt und erfunden verschieden antworten, gilt
der Abruf als Beleg.

| Adresse | echt | erfunden |
|---|---|---|
| `https://www.sz.ch/public/upload/assets/6155/361_100.pdf` (EGzKVG) | 200, 190'863 B, PDF | `…/6155/361_199.pdf` → **404**, HTML |
| `https://www.sz.ch/public/upload/assets/82770/361_110.pdf?fp=1` (KRBzEGzKVG) | 200, 432'592 B, PDF | `…/82770/361_119.pdf` → **404**, HTML |
| `https://www.sz.ch/public/upload/assets/6017/361_111.pdf?fp=20` (VVzEGzKVG) | 200, 63'895 B, PDF | `…/6017/361_119.pdf` → **404**, HTML |
| `https://www.sz.ch/kanton/gesetze/systematische-gesetzsammlung.html/8756-8757-10021-11689` (Verzeichnis mit den drei Links) | 200, 247'026 B | `…-99999` → **404** |
| `https://www.sva-sz.ch/uploads/Dateien/Merkblaetter/Individuelle-Praemienverbilligung/Grenzwerte-IPV-2026.pdf` | 200, 386'777 B, PDF (erstellt 05.11.2025, geändert 21.04.2026) | `…Grenzwerte-IPV-2099.pdf` → **404** |
| `https://www.sva-sz.ch/uploads/Dateien/Merkblaetter/Individuelle-Praemienverbilligung/Merkblatt-IPV-2027.pdf` | 200, 8'577'242 B, PDF (erstellt 23.03.2026) | `…Merkblatt-IPV-2099.pdf` → **404** |
| `https://www.sva-sz.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv` | 200 | `…-ipvxyz` → **404** |

**Fassungen:** EGzKVG «SRSZ 1.2.2026», letzte Änderung vom 21. Mai 2025, in Kraft 1. Januar 2026
(Fussnote 53). KRBzEGzKVG «SRSZ 1.2.2019», § 1 «Fassung vom 6. September 2017», in Kraft
1. Januar 2019. VVzEGzKVG «SRSZ 1.2.2026», letzte Änderung vom 10. Dezember 2025, in Kraft
1. Januar 2026. Werte 2027: laut Merkblatt 2027 «ab Anfang November 2026» — am 28.09.2026 **nicht**
publiziert.

**Der Selbstbehalt — jetzt im Erlass belegt** (KRBzEGzKVG, SRSZ 361.110):
> § 1: «Der Selbstbehalt des anrechenbaren Einkommens gemäss § 6 Abs. 1 des Gesetzes beträgt 11%.»

Gefunden über die Systematische Gesetzsammlung auf sz.ch (Kapitel 361), nicht über eine geratene
Adresse. Die Zuständigkeit steht in § 14 Abs. 1 EGzKVG: «Der Kantonsrat legt die Höhe des
Selbstbehaltes (§ 6 Abs. 1) fest.» Der RRB Nr. 503/2025 (24.06.2025) nennt den Beschluss als
geltendes Recht und kündigt eine Überprüfung im Zuge des Bundes-Gegenvorschlags an — für 2026
ohne Wirkung.

**EGzKVG** (Wortlaut, soweit gebaut):
> § 5 Abs. 1: Anspruch haben Personen, «c) deren anrechenbares Einkommen kleiner ist als die Summe der kantonalen Durchschnittsprämie und der anerkannten Ausgaben gemäss dem Bundesgesetz über Ergänzungsleistungen … für den allgemeinen Lebensbedarf und für den Mietzins, und d) deren Reinvermögen nach Abzug der Vermögensfreibeträge gemäss § 7 Abs. 2 und 3 bei Alleinstehenden und Alleinerziehenden Fr. 250 000.-- und bei Verheirateten Fr. 500 000.-- nicht übersteigt.»

> § 6 Abs. 1: «Berechtigte Personen erhalten Prämienverbilligung, wenn deren Richtprämie einen bestimmten Prozentsatz des anrechenbaren Einkommens (Selbstbehalt) übersteigt.»

> § 7 Abs. 1/2: «Als Grundlage des anrechenbaren Einkommens gilt das Reineinkommen gemäss dem Bundesgesetz über die direkte Bundessteuer. Dieses wird erhöht um: a) 10% des Reinvermögens, von welchem Freibeträge von Fr. 25 000.-- pro erwachsene Person und Fr. 15 000.-- je Kind abgezogen werden; b) die Abzüge für den ausserordentlichen Liegenschaftsunterhalt; c) die Einkäufe in die berufliche Vorsorge (2. Säule).»

> § 9: «Die Richtprämien entsprechen 90% der Durchschnittsprämien gemäss der jeweils anwendbaren Verordnung des Eidgenössischen Departements des Innern über die kantonalen Durchschnittsprämien …»

> § 10 Abs. 1/2: «Die Höhe der Prämienverbilligung entspricht der Differenz zwischen der Richtprämie und dem Selbstbehalt und darf die tatsächlich geschuldeten Prämien für die Krankenpflege-Grundversicherung nicht übersteigen.» — «Deckt der Betrag … bei Kindern … den Mindestanspruch gemäss § 6 Abs. 2 nicht, so wird die Prämienverbilligung bis zum Mindestanspruch erhöht.»

> § 12 Abs. 1: «Der Anspruch auf Prämienverbilligung beurteilt sich nach den persönlichen Verhältnissen am 1. April des dem Anspruchsjahr vorangehenden Jahres.»

> § 17 Abs. 1/2/4: «Wer Prämienverbilligung beansprucht, hat bei der Durchführungsstelle spätestens bis Ende des Anspruchsjahres ein Gesuch einzureichen.» — «Ansprüche, die nach Ablauf der Frist geltend gemacht werden, sind verwirkt.» — Vorjahresbezüger «gelten von Amtes wegen für das Anspruchsjahr als angemeldet».

> § 18 Abs. 2: «Beiträge von gesamthaft weniger als 50 Franken im Jahr werden nicht ausbezahlt und verfallen.»

> § 19 Abs. 1: «Leistungen nach diesem Gesetz, die zu Unrecht ausgerichtet wurden, sind bei dem Krankenversicherer zurückzufordern, dem sie ausbezahlt wurden.»

**VVzEGzKVG** (Wortlaut, soweit gebaut): § 7a Abs. 1: Richtprämien für Kinder «um mindestens
80 Prozent verbilligt» · § 9 Abs. 1: «die jüngste rechtskräftige Steuerveranlagung, die eine maximal
drei Jahre vor dem Beginn des Anspruchsjahres zurückliegende Steuerperiode … betrifft» · § 10:
wesentliche Änderungen (mindestens 10 Prozent) «auf Antrag», Antrag «spätestens bis 31. März des
dem Anspruchsjahr folgenden Jahres».

**SVA Schwyz, «Prämienverbilligung 2026 — Durchschnittsprämien, Richtprämien, Kriterien
Grenzwerte»** — alle Zahlen der Tabelle oben am 28.09.2026 im Textlayer wiedergefunden:
Richtprämien «Erwachsene (ab Jahrgang 2000) Fr. 5‘583.60 · Junge Erwachsene (Jahrgang 2001 - 2007)
Fr. 3‘931.20 · Kinder (Jahrgang 2008 und jünger) Fr. 1‘285.20»; Freibeträge; Vermögensobergrenzen;
«Höchsteinkommen» Alleinstehende 43'554 / 56'052 / 65'845 / 74'343 / 80'161; Hinweis: «Die
aufgeführten Werte betreffen die minimalen Höchsteinkommen im Kanton Schwyz (für Kinder unter
11 Jahren, Mietzinsregion 3).» und «Im Zweifelsfall empfehlen wir Ihnen, einen Antrag auf
Prämienverbilligung einzureichen.»

**Prüfstein — Merkblatt «Prämienverbilligung 2027» (Stand 23.03.2026), rechnet mit den Werten
2026** (5'583.60 / 1'285.20 / 3'931.20 und 11 %). Die App rechnet alle drei Beispiele auf den
Rappen nach (Test `src/config/__tests__/ipvSchwyz.test.js`):
- Beispiel 1, alleinstehend: 25'000 + 10 % × (35'000 − 25'000) = **26'000** → Selbstbehalt **2'860** →
  **2'723.60**. Durch die App (Nettolohn 25'000, Sparkonto 35'000, Prämie 450/Monat): **2'724/Jahr**.
- Beispiel 2, Ehepaar + Kind + junge erwachsene Person in Ausbildung: **62'000** → **6'820**;
  Richtprämien **16'383.60** → **9'563.60** (nur die reine Rechnung; Paare baut die App nicht).
- Beispiel 3, alleinstehend + zwei Kinder: **39'250** → **4'317.50**; **8'154.00** → **3'836.50**.
  Darunter nur: «Die SVA Schwyz prüft in jedem Einzelfall, dass die Prämien für Kinder um
  mindestens 80 Prozent … verbilligt werden.» Anteilig verteilt wären die Kinder bei 47 % —
  ob dann erhöht wird, zeigt das Beispiel nicht (Frage 2 an die SVA).
- Plausibilität der Grenze: 43'554 − 43'314 (Wert 2025 im Merkblatt 2026) = 240 = 6'204 − 5'964.

**Korrekturen und Ergänzungen zum 16.09.:**
- Selbstbehalt: ~~«Kantonsratsbeschluss … nicht gefunden»~~ ⟨korrigiert: SRSZ 361.110 § 1, siehe oben⟩.
- **Säule 3a: wird NICHT aufgerechnet.** § 7 Abs. 2 EGzKVG zählt die Aufrechnungen abschliessend auf
  (Vermögensanteil, ao. Liegenschaftsunterhalt, Einkäufe 2. Säule); das Merkblatt nennt dieselben.
  Im Reineinkommen DBG ist die 3a abgezogen, im Nettoeinkommen der App nicht — die App zieht sie
  darum ab, soweit sie sicher abziehbar ist (neue Regel `SAEULE_3A.imReineinkommenAbgezogen` in
  `src/config/kantonsModell.js`). Darüber keine Zahl (`saeule3aAbzugUnklar`).
- Durchführungsstelle ist seit 01.01.2026 die **Sozialversicherungsanstalt Schwyz (SVA Schwyz)**
  (§ 16 Abs. 1 EGzKVG, Fassung 21.05.2025); das Merkblatt 2026 sprach noch von der
  «Ausgleichskasse Schwyz». `noteKey` darum `ipv.noteApplySva` statt `noteApplyCompensation`.
- Anmeldung: ~~«Anmeldung ein Jahr im Voraus»~~ ⟨präzisiert: § 17 Abs. 1 EGzKVG — Gesuch
  «spätestens bis Ende des Anspruchsjahres», danach verwirkt; das Merkblatt empfiehlt die Anmeldung
  bis Herbst des Vorjahres, damit die Verbilligung ab Januar wirkt⟩. Website: «möglicherweise
  rückwirkend per 1. Januar 2026».
- Stichtag: § 12 Abs. 1 EGzKVG «1. April des … vorangehenden Jahres» gegen Merkblatt «1. Januar»
  — Widerspruch, Frage 3 an die SVA. Das Alter nimmt die App aus der Jahrgangstabelle.
- Merkblatt 2026 (Stand März 2025) enthält die Werte **2025** (Richtprämie 5'367.60 in den
  Beispielen) — nicht verwenden; die Werte 2026 stehen im Grenzwerte-Blatt und im Merkblatt 2027.

**Was die App daraus macht (`src/config/ipvSchwyz.js`):** rechnet für eine erwachsene Person mit
bis zu vier Kindern, wenn das anrechenbare Einkommen **unter dem minimalen Höchsteinkommen** liegt.
Ohne Kinder über dem Nullpunkt (5'583.60 / 11 % = 50'760): «kein Anspruch», gleich in welcher
Region. Dazwischen und ab dem 5. Kind: **keine Zahl** (`szGrenzeMietzinsregion`) — die Grenze der
Gemeinde hängt an der EL-Mietzinsregion, die die App nicht belegt kennt. Mit Kindern nur, solange
jedes Kind anteilig 80 % erhält; sonst `mindestanspruch`. `maxIncome` bleibt `null`: 43'554 ist
nicht die Grenze der Person, sondern die tiefste im Kanton.

**Bewusst nicht gebaut:** Paare, Konkubinat, mehrere Erwachsene · junge Erwachsene (Jg. 2001–2007),
allein oder mit den Eltern · Quellenbesteuerte (§ 5 VVzEGzKVG, 80 % des Bruttolohns), EL- und
Sozialhilfebeziehende · ao. Liegenschaftsunterhalt (nicht erfasst; senkt das Einkommen der App) und
Einkäufe 2. Säule (nicht erfasst; ~~senkt das Einkommen der App~~ ⟨korrigiert 28.09.2026: neutral —
im Reineinkommen abgezogen, nach lit. c wieder aufgerechnet, im Nettoeinkommen der App enthalten⟩) · Anpassung bei geänderten Verhältnissen (§ 10 VVzEGzKVG; im Vorbehalt genannt) ·
Werte 2027.

**Offen (FRAGEN-AN-DIE-AEMTER.md, Abschnitt 18 — Nummer nach Absprache):** Höchsteinkommen je Mietzinsregion und Gemeindeliste
· Verteilung des Kinder-Mindestanspruchs · Stichtag 1. April/1. Januar · Deckel je Person oder
Haushalt · Rückwirkung einer späten Anmeldung.

**Fachprüfung #470 (28.09.2026 abends) — Fixrunde 1:**
- ⚠️ 1: Die **zweite Tabelle** der Grenzwerte 2026 («Darüber hinaus haben Kinder bis zum 18. Altersjahr
  Anspruch auf eine Verbilligung von mindestens 80% der Richtprämie … Dafür gelten folgende
  Höchstgrenzen»: Alleinstehende 43'554 / 63'117 / 74'491.25 / 84'306.75 / 91'222.25) ist jetzt Konstante
  (`hoechsteinkommenKinderMinimal`). Unter ihr zeigt die App für Familien den neuen Grund
  `szKinderMindestanspruch` («für die Kinder besteht in jeder Gemeinde ein Anspruch»); ab 5 Kindern gilt
  der Wert für 4 Kinder als belegte Untergrenze («ab dem 5. Kind erhöht sich der Höchstwert weiter»).
  Der Grund `szGrenzeMietzinsregion` sagt nicht mehr «liegt über dem tiefsten Grenzwert».
- ⚠️ 2: `szKeinAnspruch` nennt, dass die SVA mit dem (meist tieferen) Reineinkommen rechnet und unter
  50'760 trotzdem ein Anspruch bestehen kann; «im Zweifel Antrag» (Grenzwerte 2026).
- ⚠️ 3: 604.71 → **604.69** (3'836.50 × 1'285.20 / 8'154).
- ⚠️ 4: `vorbehaltSZ` nennt Verordnung (§ 10 VVzEGzKVG) **und** Merkblatt («Änderungen … nach dem
  1. Januar … erst in den Folgejahren») und verweist an die SVA; Frage 6.
- 💡 3-a-Schwelle präzisiert: sicher abgezogen ist **min(7'056, 20 % des Netto-Erwerbseinkommens)**
  (Bemessungsjahre 2023/2024 — 2025 liegt am 1. April 2025 nach § 8 Abs. 1 EGzKVG nicht vor).

---


### Nachtrag 16.11.2026 — Werte 2027 (Zweig `feat/werte-2027-nov`)

Abgerufen mit `curl`, gelesen mit `pdftotext -layout`, Gegenprobe wie oben:

| Adresse | echt | erfunden |
|---|---|---|
| `https://www.sva-sz.ch/uploads/Dateien/Merkblaetter/Individuelle-Praemienverbilligung/Grenzwerte-Internet.pdf` | 200, 76'008 B, PDF (erstellt 06.11.2026 11:32, «Last-Modified: Fri, 06 Nov 2026», SHA-256 `c9296c61dc618740…`) | `…Grenzwerte-Internet-2099.pdf` → **404**, HTML |
| `…/Merkblatt-IPV-2027.pdf` | 200, 8'577'242 B, unverändert seit 23.03.2026 | — |

Wortlaut (Auszug) «Prämienverbilligung 2027»:
- «Für das Jahr 2027 gelten folgende Durchschnittsprämien»: Erwachsene (ab Jahrgang 2001) Fr. 6'456.00 · Junge Erwachsene (Jahrgang 2002 - 2008) Fr. 4'548.00 · Kinder (Jahrgang 2009 und jünger) Fr. 1'500.00
- «Verbilligt werden die Richtprämien, welche den 90% der Durchschnittsprämien entsprechen. Für das Jahr 2027 gelten folgende Richtprämien»: Fr. 5'810.40 · Fr. 4'093.20 · Fr. 1'350.00
- Freibeträge 25'000 / 50'000 (Ehepaar) / 15'000 je Kind und je junge erwachsene Person in Ausbildung; Vermögensobergrenzen 250'000 / 500'000 — wie 2026
- «Höchsteinkommen», Alleinstehende ohne Kind bis 4 Kinder: 43'806 · 56'376 · 66'241 · 74'811 · 80'701 (Ehepaar 64'077 · 75'207 · 84'832 · 91'602 · 97'492); «ab dem 5. Kind erhöht sich der Höchstwert weiter»; «minimalen Höchsteinkommen im Kanton Schwyz (für Kinder unter 11 Jahren, Mietzinsregion 3)»
- zweite Tabelle (Kinder mind. 80 %, junge Erwachsene in Ausbildung mind. 50 %), Alleinstehende: 43'806 · 63'441 · 74'887.25 · 84'774.75 · 91'762.25 (Ehepaar 64'077 · 84'855.75 · 96'062 · 104'149.50 · 111'137)

Selbstbehalt 2027: 11 % — KRBzEGzKVG § 1 unverändert; Merkblatt IPV 2027: «Der Selbstbehalt liegt gemäss der Volksabstimmung zur Teilrevision des EGzKVG vom 4. März 2018 bei 11 Prozent.» Die Teilrevision (RRB 710/2026 vom 22.09.2026: Selbstbehalt 10 %, Richtprämie 85–90 %) ist hängig; ihr Entwurf führt die Prämienverbilligung 2027 «nach bisherigem Recht» durch.

Im Code: `src/config/ipvSchwyz.js`, `IPV_SZ_2027` und `IPV_SZ_JAHRE`, Quelle [6].

## OW — Obwalden

**Beurteilung:** abbildbar — **in der App gebaut 28.09.2026 (K31)**, siehe «Nachprüfung 28.09.2026» unten
**Modell (kurz):** Richtprämie − Selbstbehalt (9,5 % des anrechenbaren Einkommens bis CHF 35'000, darüber +0,01 %-Punkt je CHF 100); Anspruch nur bei anrechenbarem Einkommen < CHF 50'000 (mit Kindern +25'000 = < 75'000); Mindestanspruch Kinder 80 %, junge Erwachsene in Ausbildung 50 %
**Zuständig / Weg:** Ausgleichskasse Obwalden (Sarnen). Antrag nötig (Einladung/Online-Formular); Frist 2026: 31. Mai 2026 (laut Merkblatt und Website abgelaufen), sonst verwirkt. EL- und Sozialhilfebeziehende ohne Antrag.
**Gültigkeit:** 2026 definitiv (Kantonsratsbeschluss vom 26.03.2026, rückwirkend in Kraft 01.01.2026; Richtprämien laut Merkblatt Stand Januar 2026)

### Rechenmodell
> «Ein Anspruch auf Prämienverbilligung besteht, soweit die kantonalen Richtprämien der obligatorischen Krankenpflegegrundversicherung den Selbstbehalt gemäss Absatz 2 übersteigen […]» — EG KVG Art. 2 Abs. 1, Quelle [2]

> «Der Selbstbehalt entspricht einem bestimmten Prozentsatz des anrechenbaren Einkommens und beträgt zwischen 9,0 und 12,0 Prozent. Der Prozentsatz verläuft linear und steigt ab einer bestimmten Grenze des anrechenbaren Einkommens an (linear-progressives System).» — EG KVG Art. 2 Abs. 2, Quelle [2]

> «Der Selbstbehalt […] beträgt für 2026 bis Fr. 35 000.– anrechenbares Einkommen 9,50 Prozent, danach steigt der Selbstbehalt pro Fr. 100.– anrechenbares Einkommen um je 0,01 Prozent.» — Kantonsratsbeschluss 2026 Ziff. 1, Quelle [1]

> «Anspruch auf Prämienverbilligung besteht, soweit die kantonale Richtprämie den gesetzlichen Selbstbehalt des anrechenbaren Einkommens übersteigt und das anrechenbare Einkommen weniger als Fr. 50 000.– beträgt.» / «Für Personen, welche Anspruch auf eine Prämienverbilligung für Kinder haben, erhöht sich das anrechenbare Einkommen um Fr. 25 000.–.» — EV KVG Art. 7 Abs. 1 und 2, Quelle [3]

Rechenweg (abgeleitet): Selbstbehalt-% = 9,5 % bei AE ≤ 35'000, sonst 9,5 % + 0,01 % × (AE − 35'000)/100; IPV = Summe der Richtprämien − Selbstbehalt-% × AE, mindestens 0, nur wenn AE < 50'000 (mit Kindern < 75'000). Kontrollwert der Quelle [4]: «Bei einem anrechenbaren Einkommen von 45'000 Franken beträgt er beispielsweise 10.5%.» Beispiel Einzelperson (abgeleitet, nicht amtlich): AE 0 → CHF 5'018.40; AE 35'000 → 5'018.40 − 3'325 = CHF 1'693.40; Anspruch endet rechnerisch bei rund AE 46'900.

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Richtprämie Erwachsene (Merkblatt: «ab Jahrgang 2000», d. h. Jg. 2000 und älter) | CHF 5'018.40 | [4] |
| Richtprämie junge Erwachsene (Jg. 2001–2007) | CHF 3'570.00 | [4] |
| Richtprämie Kinder und Jugendliche (bis Jg. 2008) | CHF 1'380.00 | [4] |
| Festlegung Richtprämien | Erw./j. Erw. 85 % der EDI-Durchschnittsprämie; Kinder 100 % | [3] Art. 5 |
| Selbstbehalt 2026 | 9,50 % bis AE 35'000; +0,01 % je CHF 100 darüber | [1] |
| Einkommensgrenze ohne Kinder | AE < CHF 50'000 | [3] Art. 7 Abs. 1, [4] |
| Einkommensgrenze mit Kindern | + CHF 25'000 (= < 75'000) | [3] Art. 7 Abs. 2, [4] |
| Mindestanspruch Kinder | 80 % der Richtprämie bei AE < 50'000; ab 4. Kind 100 % | [3] Art. 7 Abs. 4–5, [4] |
| Mindestanspruch junge Erwachsene in Ausbildung | 50 % bei eigenem AE < CHF 25'000 | [3] Art. 7 Abs. 3, [4] |
| Abzug Ehepaar / pro Kind | je CHF 7'000 | [3] Art. 7a |
| Vermögensanrechnung | 10 % des steuerbaren Vermögens | [3] Art. 7a Bst. i |
| Quellenbesteuerte | 75 % des quellensteuerpflichtigen Bruttoerwerbseinkommens 2024 | [4] |
| Bemessung | definitive Steuerveranlagung 2024 | [4] |

### Massgebendes Einkommen
> «Total der Einkünfte (Steuererklärung 2024, Ziffer 1990) – abzüglich Berufsauslagen, Unterhaltsbeiträge und dauernde Lasten, Versicherungsabzug, Krankheits-, Unfall- und Invaliditätskosten, Kinderbetreuungskosten durch Dritte, Schuldzinsen bis maximal in der Höhe des Liegenschaftsertrags, 7'000 Franken Abzug für verheiratete Paare in ungetrennter Ehe, 7'000 Franken pro Kind […] + zuzüglich allfällige Liegenschaftsverluste, 10% vom steuerbaren Vermögen» — Quelle [4] (Aufzählung zusammengezogen; Rechtsgrundlage EV KVG Art. 7a, Quelle [3])

### Abweichung zur App
App: maxIncome 42'000, subsidySingle 2'100, modelFlat. Belegt ist für eine erwachsene Einzelperson: bis CHF 5'018.40 (bei AE 0), Abbau nicht linear bis zu einer Grenze, sondern über einen progressiven Selbstbehalt; der Anspruch endet rechnerisch bei rund AE 46'900 (harte Grenze 50'000, mit Kindern 75'000). App-Höchstbetrag und Grenze sind damit zu tief, das Modell falsch bezeichnet.

### Offen / nicht gefunden
- Ob die Selbstbehalt-Steigerung stufenweise je volle CHF 100 oder stetig gerechnet wird: Wortlaut «pro Fr. 100.–» lässt beides zu; Rechner https://www.akow.ch/ipv-rechner nicht geöffnet. ⟨28.09.2026: Rechner-Quelltext gelesen — er rechnet stetig (`incomeDifference/100`, ohne Abrundung); die App folgt ihm, gewählt⟩
- Richtprämien 2026 nur im Merkblatt [4] gefunden, kein eigener Beschluss mit den Frankenbeträgen (Rechtsgrundlage: 85 % bzw. 100 % der EDI-Durchschnittsprämie, [3] Art. 5).
- Frist: Die heute geltende EV-Fassung (in Kraft seit 01.06.2026) nennt den 30. April; für 2026 nennen Merkblatt und Website den 31. Mai 2026. Für 2027 ist mit dem 30. April zu rechnen (nicht separat bestätigt).
- EG KVG (Fassung ab 01.04.2026) weist die Festlegung des Selbstbehalts künftig dem Regierungsrat «jeweils im Vorjahr» zu; für 2026 hat noch der Kantonsrat beschlossen.
- ~~⟨korrigiert 28.09.2026⟩ Oben (Rechenmodell) steht aus der Fassung ab 01.04.2026 «beträgt zwischen 9,0 und 12,0 Prozent». Der Beschluss 2026 (26.03.2026) fiel unter der Fassung **bis 31.03.2026**, die **keinen** Rahmen nennt («vom Kantonsrat jährlich … abschliessend festgelegt»). Für 2026 gibt es darum keine Obergrenze von 12 %; ab 60'000 liegt der Satz darüber.~~
  ⟨korrigiert nach Fachprüfung #476 (B2), 28.09.2026 abends: Der Satz war selbst eine Auslegung. Richtig ist: der Beschluss fiel unter der alten Fassung **und** seit 01.04.2026 gilt der Rahmen 9–12 % ohne Übergangsbestimmung, die Verfügungen 2026 ergehen danach. Zwei geltende Texte — die App zeigt dort, wo der Unterschied den Betrag ändert (Haushalte mit Kindern, AE über 60'000), keine Zahl (`offenGrund.owSelbstbehaltRahmen`); Frage 17/6 an die AK Obwalden.⟩
- Merkblatt-Variante ohne Datum (IPV26_Merkblatt.pdf) antwortet mit HTTP 404; verwendet wurde die Fassung «Stand Januar 2026».

### Quellen
1. GDB 851.12 Kantonsratsbeschluss über den Selbstbehalt bei der Individuellen Prämienverbilligung in der Krankenversicherung für das Jahr 2026, Kantonsrat Obwalden, vom 26.03.2026, in Kraft seit 01.01.2026 (OGS 2026, 007). https://gdb.ow.ch/app/de/texts_of_law/851.12 (Text über https://gdb.ow.ch/api/de/texts_of_law/851.12/show_as_json) — abgerufen 16.09.2026
2. GDB 851.1 Einführungsgesetz zum Krankenversicherungsgesetz (EG KVG) vom 28.01.1999, Fassung in Kraft seit 01.04.2026. https://gdb.ow.ch/app/de/texts_of_law/851.1 — abgerufen 16.09.2026
3. GDB 851.11 Verordnung zum Einführungsgesetz zum Krankenversicherungsgesetz (EV KVG) vom 28.01.1999, Fassung in Kraft seit 01.06.2026. https://gdb.ow.ch/app/de/texts_of_law/851.11 — abgerufen 16.09.2026
4. Merkblatt «Prämienverbilligung 2026», Ausgleichskasse / IV-Stelle Obwalden, Stand Januar 2026. https://www.akow.ch/uploads/PDF-Formulare-Merkblaetter/IPV/IPV26_Merkblatt_2026-01.pdf — abgerufen 16.09.2026
5. Webseite Prämienverbilligung, Ausgleichskasse Obwalden (Frist 31.05.2026 abgelaufen). https://www.akow.ch/ipv — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App)

Alle Quellen an diesem Tag neu abgerufen, jede mit Gegenprobe:

| Adresse | echt | erfunden |
|---|---|---|
| `https://gdb.ow.ch/api/de/texts_of_law/851.12/show_as_json` | 200, 22'527 B | `…/851.99/…` → **404**, 0 B |
| `https://gdb.ow.ch/api/de/texts_of_law/851.1/show_as_json` · `…/851.1/versions/1694/…` | 200 | — (gleiche Route) |
| `https://gdb.ow.ch/api/de/texts_of_law/851.11/show_as_json` · `…/851.11/versions/1966/…` | 200 | `…/versions/9999999/…` → **500**, 0 B |
| `https://gdb.ow.ch/api/de/texts_of_law/641.4/versions/1836/show_as_json` (StG 2024) | 200 | — |
| `https://www.akow.ch/uploads/PDF-Formulare-Merkblaetter/IPV/IPV26_Merkblatt_2026-01.pdf` | 200, 180'403 B, PDF (erstellt 03.02.2026) | `…_2099-01.pdf` → **404** |
| `https://www.akow.ch/ipv` · `https://www.akow.ch/ipv-rechner` | 200 | `…/ipvxyz` → **404** |

**Fassungen:** KRB 851.12 «Aktuelle Version in Kraft seit: 01.01.2026 (Beschlussdatum: 26.03.2026)»,
Erstfassung, keine künftige. EG KVG 851.1: aktuell seit 01.04.2026; Vorfassung 01.01.2022–31.03.2026
gelesen. EV KVG 851.11: aktuell seit 01.06.2026; Vorfassung 18.12.2025–31.05.2026 gelesen — Art. 7,
7a und 14 **zeichengleich**, Art. 10 Abs. 3 verschieden (31. Mai → 30. April).

**KRB 851.12** Ziff. 1: «Der Selbstbehalt gemäss Art. 2 Abs. 2 des Einführungsgesetzes zum
Krankenversicherungsgesetz beträgt für 2026 bis Fr. 35 000.– anrechenbares Einkommen 9,50 Prozent,
danach steigt der Selbstbehalt pro Fr. 100.– anrechenbares Einkommen um je 0,01 Prozent.»

**EG KVG** Art. 2 Abs. 2 (Fassung bis 31.03.2026): «Der Selbstbehalt entspricht einem bestimmten
Prozentsatz des anrechenbaren Einkommens. Der Prozentsatz verläuft linear und steigt ab einer
bestimmten Grenze des anrechenbaren Einkommens an (linear-progressives System). Er wird vom
Kantonsrat jährlich durch Kantonsratsbeschluss abschliessend festgelegt.» — Art. 2 Abs. 5 (beide
Fassungen): «Die Prämienverbilligung darf, vorbehältlich bundesrechtlicher Vorgaben, die im
Anspruchsjahr geschuldeten Prämien für die obligatorische Krankenpflegeversicherung nicht
übersteigen.»

**EV KVG** (Wortlaut, soweit gebaut):
> Art. 5 Abs. 1/2: Richtprämien Erwachsene und junge Erwachsene «85 Prozent der vom Eidgenössischen Departement des Innern festgelegten kantonalen Durchschnittsprämien»; Kinder, «welche am 1. Januar des Anspruchsjahres 18 Jahre und jünger sind», 100 %.
> Art. 6 Abs. 2: «Massgebend … sind die persönlichen und familiären Verhältnisse am 1. Januar … Im Laufe des Jahres eingetretene Änderungen werden im Folgejahr berücksichtigt.» Abs. 3: Gesamtanspruch der gemeinsam Besteuerten.
> Art. 7 Abs. 1: «… soweit die kantonale Richtprämie den gesetzlichen Selbstbehalt des anrechenbaren Einkommens übersteigt und das anrechenbare Einkommen weniger als Fr. 50 000.– beträgt.» Abs. 2: «Für Personen, welche Anspruch auf eine Prämienverbilligung für Kinder haben, erhöht sich das anrechenbare Einkommen um Fr. 25 000.–.» Abs. 4: unter 50 000 «mindestens … 80 Prozent der kantonalen Richtprämie (Mindestanspruch) pro Kind». Abs. 5: unter 50 000 «ab dem vierten Kind die maximale Prämienverbilligung». Abs. 6: «die vorletzte Steuerperiode».
> Art. 7a: Total der Einkünfte; Abzüge lit. b–f (Berufsauslagen, Unterhalt/dauernde Lasten, Versicherungsprämien und Sparzinsen, Krankheit/Unfall/Invalidität, Kinderbetreuung); lit. g 7 000 Ehepaare; lit. h «7 000.– pro Kind»; lit. i «Aufrechnung von 10 Prozent des steuerbaren Vermögens (Art. 43 bis 54 StG)»; lit. j Liegenschaftsverlust; lit. k Schuldzinsen bis zu den Liegenschaftseinkünften. **Die Säule 3a (Art. 35 Abs. 1 lit. e StG) ist nicht unter den Abzügen.**
> Art. 8 Abs. 5: 25 % weniger Einkommen im Jahr nach der Bemessung zählt nur mit begründetem Gesuch «innert 30 Tagen seit Zustellung der Verfügung».
> Art. 10 Abs. 3: Fassung bis 31.05.2026 «bis 31. Mai des Jahres, für das die Prämienverbilligung geltend gemacht wird»; seit 01.06.2026 «bis 30. April». Abs. 7: nicht fristgerecht ⇒ «verwirkt», ausser besondere Gründe.
> Art. 14 Abs. 2: Aufteilung «im gleichen Verhältnis … wie sich die kantonalen Richtprämien zusammensetzen». Abs. 3: der Mindestanspruch geht an den Versicherer der Kinder; «Kommt auf diese Weise die Auszahlung des Mindestanspruches zum Tragen, so sind die übrigen Prämienverbilligungen gemäss Absatz 2 anteilsmässig zu kürzen.» Abs. 4: «… so auf den Betrag aufzurunden, dass er einer monatlichen Prämienverbilligung entspricht, welche auf fünf Rappen gerundet ist.» Abs. 6: «Beiträge unter Fr. 100.– werden nicht ausbezahlt.»
> Art. 16 Abs. 1: «Unrechtmässig ausbezahlte Prämienbeiträge sind von der Person, Behörde oder Stelle zurückzuerstatten, welche sie bezogen hat.»

**Nicht in EG/EV:** keine Vermögensgrenze.

**StG 641.4** Art. 54 Abs. 1 (Fassung 2024): «a. für Ehegatten … Fr. 50 000.–; b. … Fr. 10 000.– für
jedes Kind; c. für alle andern Steuerpflichtigen Fr. 25 000.–» (lit. b zuletzt geändert 01.01.2016).

**Merkblatt 2026** (Textlayer): «Einsendeschluss: 31. Mai 2026 — Senden Sie das Anmeldeformular nach
dieser Frist ein, ist der Anspruch verwirkt.» · Richtprämien «Erwachsene ab Jahrgang 2000 5'018.40 ·
Junge Erwachsene mit Jahrgang 2001 bis 2007 3'570.00 · Kinder und Jugendliche bis Jahrgang 2008
1'380.00» · «Bei einem anrechenbaren Einkommen von 45'000 Franken beträgt er beispielsweise 10.5%» ·
«Ehepaare oder Familien mit Kindern (Jahrgang 2009 oder jünger) reichen einen gemeinsamen Antrag …
Jugendliche (ab Jahrgang 2008) reichen einen eigenen Antrag ein.» · «Grundlage … ist die definitive
Steuerveranlagung 2024.» · EL und wirtschaftliche Sozialhilfe: kein Anmeldeformular. (Der Satz «Der
Selbstbehalt wurde auf 9.5% festgesetzt (Stand 2025 …)» ist durch den KRB vom 26.03.2026 überholt —
gleicher Wert.)

**Rechner der AK Obwalden** (Seitenquelltext, nicht ausgefüllt): `window.ipv_settings = {"year":2026,
"prev_year":2024,"benchmark":{"adult":"5'018.40","teen":"3'570","children":"1'380"},
"taxable_income_limit":35000,"deductible_base_percentage":9.5,"increase_unit_percentage":0.01,
"bracket_amount":100,"deductible_pro_person":"7'000"}`; Schwelle `hasChildren?75000:50000`;
Steigerung `incomeDifference/100*0.01` (stetig); Kinder in der Summe der Richtprämien **voll**. Kein
Mindestanspruch, keine Rundung im Rechner. Der Rechner nimmt «10 % des Reinvermögens», die EV
«des steuerbaren Vermögens» — die App folgt der EV.

**Prüfstein:** kein amtlich durchgerechnetes Beispiel mit Franken-Ergebnis gefunden (Merkblatt nur
Kontrollwert 10,5 % bei 45'000). Die Tests prüfen diesen Kontrollwert, Handrechnungen (20'000 →
3'118.40 · 35'000 → 1'693.40 · 45'000 → 293.40 · Kind 40'000 → 2'398.40 · vier Kinder 30'000 →
7'688.40) und jede Grenze einzeln.

**Werte 2027:** am 28.09.2026 nicht publiziert gefunden. Ab 01.01.2027 zeigt die App für OW keinen Betrag.

**Gewählt, nicht belegt:** stetige Steigerung (Rechner) · Rundung und Aufteilung je Person ·
Mindestbetrag auf der Summe · Jahrgang 2008 ohne Zahl (EV Art. 5 Abs. 2 vs. Merkblatt) · Grenze 75'000
nach Merkblatt/Rechner (Wortlaut Art. 7 Abs. 2 «erhöht sich das anrechenbare Einkommen»).

**Ausserhalb des Moduls:** Nach dem 31. Mai sagen Budget und KK-Karte jetzt den Obwaldner Grund
(`fristKeys` → `ipv.owFristNichtAbgezogen`, `budget.ipvHintOwFristVorbei`); vorher gab es dort nur den
Luzerner Satz.

**Bewusst nicht gebaut:** Paare · junge Erwachsene · Quellenbesteuerte, EL, Sozialhilfe, Härtefälle,
Neuzuzüger · die amtlichen Abzüge Art. 7a lit. b–f, j, k (Betrag eher zu tief; Vorbehalt sagt es).

**Neu offen:** `FRAGEN-AN-DIE-AEMTER.md` Abschnitt 17 ⟨vorher 9⟩.

**Nachtrag 28.09.2026, spätabends — Fachprüfung #476 umgesetzt:**
- **B1:** Nach dem 31. Mai zeigte der Prämien-Beleg (Schnellcheck) den Luzerner Satz. Jetzt nennen alle
  drei Leser (KK-Karte, Prämien-Beleg, Budget) den Obwaldner Satz — Weg wie FR (`fristNichtAbgezogenKey`,
  `fristHinweisKey` in `data/ipvAbzug.js`); Anspruch **verwirkt** (EV Art. 10 Abs. 7), nicht anteilig.
- **B2:** 12-%-Frage offen statt gebaut (siehe Korrektur oben).
- **W1/W2:** Vorbehalt: die Grenze gilt für das anrechenbare Einkommen, nicht den Lohn; erhaltene
  Alimente und Familienzulagen sind nicht eingerechnet (Betrag kann auch tiefer ausfallen).
- **W3:** Kind Jahrgang 2008 → Grund `kind18` statt «Paare».
- **W4:** Versicherungsabzug gerechnet: StG Art. 35 Abs. 1 lit. g (Fassung 2024) «bis zum Gesamtbetrag
  von … Fr. 1 700.– für die übrigen Steuerpflichtigen», «um Fr. 700.- für jedes Kind» — abgezogen
  min(eigene Jahresprämie, 1'700 + 700 je Kind). Beispiel 20'000 → 3'280 statt 3'119.
- **K1–K5:** Jahrgang 2008 kein «Widerspruch» (Frage 1b zu 2007); `ausbildung` «je nach Einkommen»;
  «noch nicht eingearbeitet»; Prüfhinweis im «kein Anspruch»; «besondere Gründe» in `owFristLaeuft`.

**Nachtrag 28.09.2026, abends (Befunde der Uri-Prüfung #464 übertragen):** bezahlte Alimente
(`finanzen.alimentePaid` × 12) werden jetzt nach Art. 7a lit. c abgezogen; junge Erwachsene
(Jahrgang 2001–2007) zeigen den Grund `offenGrund.ausbildung` statt «alter».

---

## NW — Nidwalden

**Beurteilung:** abbildbar — **in der App gebaut 28.09.2026 (K31)**, Familien teilweise ohne Zahl; siehe «Nachprüfung 28.09.2026» unten
**Modell (kurz):** Selbstbehalt 10 % der «Summe der Steuerwerte» (Reineinkommen + Aufrechnungen + 20 % Reinvermögen); IPV = Richtprämie − Selbstbehalt; Kinder 80 % (Eltern ≤ CHF 100'000), junge Erwachsene in Ausbildung 50 %
**Zuständig / Weg:** Ausgleichskasse Nidwalden, Stans. Antrag (Formular oder online), Frist 30. April 2026 (Poststempel); mutmasslich Berechtigte erhalten das Formular bis Ende März 2026 zugestellt. EL-Beziehende (AHV/IV) brauchen keinen Antrag.
**Gültigkeit:** 2026 definitiv (Verordnung vom 09.12.2025, in Kraft seit 01.01.2026)

### Rechenmodell
> «Die Prämien werden im Rahmen der Richtprämien verbilligt, soweit sie den Selbstbehalt übersteigen.» — kKVG NW Art. 12 Abs. 1, Quelle [2]

> «Der Selbstbehalt für das Jahr 2026 beträgt 10 Prozent.» / «Der für die Berechnung des Selbstbehalts massgebende Anteil des anrechenbaren Reinvermögens beträgt 20 Prozent.» — Verordnung 2026 § 1, Quelle [1]

> «Die Prämien werden im Rahmen der Richtprämien für Kinder zu 80 Prozent vergütet, sofern die Summe der Steuerwerte der Eltern gemäss Art. 12 Abs. 2 Fr. 100'000.– nicht übersteigt.» — kKVG NW Art. 14 Abs. 1, Quelle [2]

> «Die Prämien werden im Rahmen der Richtprämien für junge Erwachsene in Ausbildung zur Hälfte vergütet.» — kKVG NW Art. 15 Abs. 1, Quelle [2]

Rechenweg (abgeleitet aus [1]/[2]): IPV = Summe der Richtprämien des Haushalts − 10 % × Summe der Steuerwerte, mindestens 0; Kinder/junge Erwachsene in Ausbildung mindestens die Sonderanteile; Plafonierung auf die effektive Prämie; Beträge unter CHF 100 werden nicht ausbezahlt.

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Richtprämie Erwachsene (Jg. 2000 und älter) | CHF 5'400 | [1] § 2 Abs. 2, [3] |
| Richtprämie junge Erwachsene (Jg. 2001–2007) | CHF 3'912 | [1] § 2 Abs. 2, [3] |
| Richtprämie Kinder (Jg. 2008 und jünger) | CHF 1'260 | [1] § 2 Abs. 2, [3] |
| Richtprämien EL-Beziehende (Erw. / j. Erw. / Kind) | CHF 5'928 / 4'296 / 1'380 | [1] § 2 Abs. 1 |
| Selbstbehalt | 10 % der Summe der Steuerwerte | [1] § 1 Abs. 1 |
| Anteil Reinvermögen | 20 % | [1] § 1 Abs. 2 |
| Kinder: besondere IPV | 80 % der Richtprämie, wenn Steuerwerte Eltern ≤ CHF 100'000 | [2] Art. 14, [3] |
| Junge Erwachsene in Ausbildung | 50 % der Richtprämie; entfällt bei Reineinkommen > CHF 30'240 | [2] Art. 15, [3] |
| Quellenbesteuerte | 80 % des der Quellensteuer zugrunde liegenden Einkommens, Periode 2025 | [1] § 4 |
| Mindestauszahlung | Beträge unter CHF 100 nicht ausbezahlt | [1] § 5 |
| Massgebende Steuerperiode | 2024 (ersatzweise 2023) | [1] § 3 |
| Gesetzlicher Rahmen Selbstbehalt | 7–11 %; Reinvermögensanteil 10–20 % | [2] Art. 12 Abs. 3 |

Wörtlich zum Grenzwert junge Erwachsene: «Übersteigt das Reineinkommen eines jungen Erwachsenen den Betrag von CHF 30'240, entfällt die Berechtigung ganz.» — Quelle [3] (im Gesetz: «Höchstbetrag der vollen AHV-Altersrente», [2] Art. 15 Abs. 3).

### Massgebendes Einkommen
> «Die massgebenden finanziellen Verhältnisse ergeben sich aus dem Reineinkommen (Code 330 der Veranlagungsverfügung) samt Aufrechnungen* und 20 Prozent des Reinvermögens (Code 470). Dieser Betrag wird als Summe der Steuerwerte bezeichnet.» — Quelle [3]

> «Zum Reineinkommen werden aufgerechnet: Einkommen nach dem vereinfachten Abrechnungsverfahren; Einkauf in die berufliche Vorsorge; Abzug aus dem Teileinkünfteverfahren und Abzug für Liegenschaftsunterhalt, abzüglich 15 Prozent der Erträge privater Liegenschaften.» — Quelle [3] (entspricht [2] Art. 12 Abs. 2; dort BGSA-Lohn zu 80 %)

### Abweichung zur App
App: maxIncome 45'000, subsidySingle 2'250, linearer Abbau. Belegt ist für eine erwachsene Einzelperson ohne Vermögen: CHF 5'400 bei Steuerwerten 0, Abbau um 10 Rappen je Franken, null bei Summe der Steuerwerte CHF 54'000 (Auszahlung erst ab CHF 100, also praktisch bis 53'000). Die App gibt also einen zu tiefen Höchstbetrag und eine zu tiefe Grenze an. Die Grenze gilt zudem nicht für das Einkommen allein, sondern für die Steuerwerte inkl. 20 % des Reinvermögens.

### Offen / nicht gefunden
- Online-Rechner der AK NW (https://www.aknw.ch/online-services/online-rechner/provisorische-berechnung-des-anspruchs-auf-praemienverbilligung) nicht geöffnet; für das Modell nicht nötig. ⟨28.09.2026: Seite gelesen (200, Gegenprobe 404) — die Rechnung läuft auf dem Server (`actions/calculators/calculation/formcheck`), im Quelltext steht keine Formel; nicht abgeschickt⟩
- Ob für junge Erwachsene ohne Ausbildung Besonderes gilt: nur die allgemeine Regel (Richtprämie CHF 3'912 minus Selbstbehalt) belegt.
- Wie Kinder in der allgemeinen IPV genau verrechnet werden (Reihenfolge der Sonder- und der allgemeinen IPV), ist nur allgemein belegt («wird diese zusätzlich ausgerichtet»). ⟨28.09.2026: bleibt offen — drei Lesarten, siehe unten; die App zeigt dort keine Zahl⟩

### Quellen
1. NG 742.111 Verordnung zur Prämienverbilligung für das Jahr 2026, Regierungsrat Nidwalden, vom 09.12.2025, in Kraft seit 01.01.2026. https://gesetze.nw.ch/app/de/texts_of_law/742.111 (Text über https://gesetze.nw.ch/api/de/texts_of_law/742.111/show_as_json) — abgerufen 16.09.2026
2. NG 742.1 Einführungsgesetz zum Bundesgesetz über die Krankenversicherung (kKVG) vom 25.10.2006, aktuelle Fassung. https://gesetze.nw.ch/app/de/texts_of_law/742.1 (Text über https://gesetze.nw.ch/api/de/texts_of_law/742.1/show_as_json) — abgerufen 16.09.2026
3. Merkblatt «Prämienverbilligung 2026 im Kanton Nidwalden», Ausgleichskasse Nidwalden, Stand Februar 2026. https://www.aknw.ch/uploads/PDF-Formulare-Merkbl%C3%A4tter/IPV-OKP-KVGRegress/Merkblatt-Praemienverbilligung-2026.pdf — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App)

Alle Quellen an diesem Tag neu abgerufen, jede mit Gegenprobe:

| Adresse | echt | erfunden |
|---|---|---|
| `https://gesetze.nw.ch/api/de/texts_of_law/742.111/show_as_json` | 200, 16'379 B | `…/742.199/…` → **404**, 0 B |
| `https://gesetze.nw.ch/api/de/texts_of_law/742.1/show_as_json` | 200, 243'752 B | (gleiche Route) |
| `https://gesetze.nw.ch/api/de/texts_of_law/521.1/show_as_json` (StG) | 200 | (gleiche Route) |
| `https://www.aknw.ch/uploads/PDF-Formulare-Merkbl%C3%A4tter/IPV-OKP-KVGRegress/Merkblatt-Praemienverbilligung-2026.pdf` | 200, 1'972'479 B, PDF (erstellt 29.01.2026, «im Februar 2026») | `…-2099.pdf` → **404** |
| `https://www.aknw.ch/dienstleistungen/praemienverbilligung-ipv` | 200 | `…-ipvxyz` → **404** |

**Fassungen:** NG 742.111 «Aktuelle Version in Kraft seit: 01.01.2026 (Beschlussdatum: 09.12.2025)».
NG 742.1 «Aktuelle Version in Kraft seit: 31.12.2025 (Beschlussdatum: 09.04.2025)». NG 521.1 aktuell
seit 01.01.2026.

**NG 742.111** (Wortlaut): § 1 «Der Selbstbehalt für das Jahr 2026 beträgt 10 Prozent.» / «Der für die
Berechnung des Selbstbehalts massgebende Anteil des anrechenbaren Reinvermögens beträgt 20 Prozent.» ·
§ 2 Abs. 2 «Die Richtprämien für die übrigen Personen betragen für Erwachsene Fr. 5'400.–, für junge
Erwachsene Fr. 3'912.– und für Kinder Fr. 1'260.–.» · § 3 Steuerperiode 2024, sonst 2023 · § 4
Quellensteuer 80 %, Periode 2025 · § 5 «Beträge unter Fr. 100.– sind von der Auszahlung ausgeschlossen.»

**NG 742.1 kKVG** (Wortlaut, soweit gebaut): Art. 12 Abs. 1 «Die Prämien werden im Rahmen der
Richtprämien verbilligt, soweit sie den Selbstbehalt übersteigen.» Abs. 2: Summe aus «1. dem gesamten
Reineinkommen; 2. 80 Prozent des im vereinfachten Verfahren abgerechneten Bruttolohns …; 3. dem Einkauf
in die berufliche Vorsorge; 4. der Aufrechnung der Abzüge aus Teileinkünfteverfahren; 5. der Aufrechnung
des Abzugs für Liegenschaftsunterhalt, abzüglich 15 Prozent der Erträge privater Liegenschaften; und
6. dem jährlich festgelegten Prozentsatz des gesamten Reinvermögens» — **keine 3a-Aufrechnung**. ·
Art. 14 Abs. 1/2 (Kinder, siehe unten) · Art. 16 Abs. 2 Gesamtanspruch · Art. 17 Abs. 1 «am 1. Januar»,
Abs. 2 «Geburten und Todesfälle werden bis Ende Kalenderjahr berücksichtigt.» · Art. 20a «Die Höhe der
Prämienverbilligung darf die tatsächlich geschuldete Prämie … nicht übersteigen.» · Art. 22 Abs. 1 «bis
zum 30. April des Kalenderjahres», Abs. 3 Neugeborene drei Monate, Abs. 6 «verwirkt» · Art. 28 Abs. 1
Rückforderung «bei den Personen, welche sie bezogen haben».

**NG 521.1 StG** Art. 35 Abs. 1: von den Einkünften abgezogen werden u. a. «3. die Unterhaltsbeiträge …»
und «5. Einlagen, Prämien und Beiträge … aus anerkannten Formen der gebundenen Selbstvorsorge» —
beide sind also im Reineinkommen (Code 330) schon abgezogen.

**Merkblatt 2026** (Textlayer): Jahrgänge «Erwachsene Jahrgang 2000 und älter Fr. 5'400.– · Junge
Erwachsene Jahrgang 2001 – 2007 Fr. 3'912.– · Kinder und Jugendliche Jahrgang 2008 und jünger Fr. 1'260.–»
· «Reineinkommen (Code 330 der Veranlagungsverfügung) samt Aufrechnungen* und 20 Prozent des
Reinvermögens (Code 470)» · «bis spätestens am 30. April 2026 (Poststempel)… Später eingereichte Gesuche
werden nicht mehr berücksichtigt.» · «Einzig Rentner und Rentnerinnen, die am 1.1. 2026
Ergänzungsleistungen zur AHV / IV erhalten haben, müssen keine Anmeldung ausfüllen.» · Plafonierung
«erfolgt durch den Krankenversicherer» · «Beiträge unter CHF 100 werden nicht ausbezahlt.»

**🛑 Die Kinder-Regel — drei Lesarten.** Art. 14 Abs. 1: 80 % der Richtprämie, «sofern die Summe der
Steuerwerte der Eltern … Fr. 100'000.– nicht übersteigt». Abs. 2: «Besteht nach Berücksichtigung der
besonderen Prämienverbilligung weiterhin ein Anspruch auf allgemeine Prämienverbilligung für die Kinder,
wird diese zusätzlich ausgerichtet.» Das Merkblatt wiederholt den Satz wörtlich; ein Beispiel gibt es
nicht, der Rechner läuft auf dem Server. Eigene Rechnung, Einelternhaushalt, ein Kind, Steuerwerte 30'000:
(a) wie LU/UR (Kind mit den restlichen 20 % in der allgemeinen Rechnung; gleichwertig max(80 %, Summe −
Selbstbehalt)) → **3'660** · (b) je Kind das Höhere aus 80 % und seinem Anteil → **3'975.57** · (c) 80 % plus
Anteil, gedeckelt auf die Richtprämie → **4'227.57**. Alle drei fallen zusammen, wo die Summe der
Richtprämien den Selbstbehalt nicht übersteigt. **Die App rechnet nur dort** (und über 100'000); darunter
zeigt sie keine Zahl (`offenGrund.mindestanspruch`) — wie ZH in seinem strittigen Band.

**Werte 2027:** am 28.09.2026 keine Verordnung für 2027 publiziert gefunden.

**Gewählt, nicht belegt:** Mindestbetrag auf der Summe · keine Rundung (keine Regel gefunden) · Erwachsen
nach Jahrgangstabelle («2000 und älter», `imAnspruchsjahr`) · 3a ohne Deckel auf das Bundesmaximum (siehe
`SAEULE_3A.abgezogen`).

**Rahmen:** neue Regel `SAEULE_3A.abgezogen` (NW) mit Riegel `widerlegt` (3a > Einkommen oder über ein
Jahr hinaus → `saeule3aUeberEinkommen`). Frist-Hinweise für Budget/KK-Karte über `fristKeys` wie OW.

**Bewusst nicht gebaut:** Paare · junge Erwachsene (Art. 15; Grund `ausbildung`) · Quellenbesteuerte, EL,
Sozialhilfe, Zuzug aus dem Ausland · Aufrechnungen Ziff. 2–5 · übrige Abzüge im Reineinkommen
(Berufskosten usw. — Betrag eher **zu tief**, Vorbehalt sagt es) · Kürzung für Neugeborene (zählen ganz).

**Neu offen:** `FRAGEN-AN-DIE-AEMTER.md` Abschnitt 16 ⟨bis 28.09. spätabends «10»; umnummeriert, 10 ist GR⟩.

**Nachtrag 28.09.2026, spätabends — Fachprüfung #486 umgesetzt:**
- **W2:** erhaltene Unterhaltsbeiträge werden eingerechnet — StG NW Art. 26 Abs. 1 Ziff. 6 (Wortlaut
  in den Fassungen 01.01.2023–31.12.2024, `versions/1107`, und seit 01.01.2026 gleich): «Unterhaltsbeiträge,
  die eine steuerpflichtige Person bei Scheidung, gerichtlicher oder tatsächlicher Trennung für sich
  erhält sowie Unterhaltsbeiträge, die ein Elternteil für die unter seiner elterlichen Sorge oder Obhut
  stehenden Kinder erhält.» ~~Familienzulagen nennt Art. 26 **nicht** (sie fallen als «Zulagen» unter
  Art. 18 Abs. 1, Lohn) — nicht eigens gerechnet, Vorbehalt nennt beide Richtungen.~~ ⟨korrigiert
  28.09.2026, Re-Review #486 N1: Art. 18 ist die Steuerbefreiung nach Gaststaatgesetz; «in Art. 26 nicht
  genannt» heisst nicht «nicht steuerbar» — siehe Fixrunde 2 unten.⟩
  Beispiel: 20'000 + 1'500/Monat erhalten → Steuerwerte 38'000 → **1'600** (vorher 3'400).
- **K8:** Art. 35 Abs. 1 Ziff. 3/5 in der Fassung 2023–2024 gelesen — gleich wie 2026.
- **W3:** Neugeborene 2026 zählen nur ab dem Geburtsmonat (gewählt; Frage 16/4). Dezember → 84, unter
  dem Mindestbetrag.
- **W1:** `origin/main` gemergt (UR, NE, später GR), Zähler nachgeführt.
- **Frist:** Weg wie FR (`fristNichtAbgezogenKey`, `fristHinweisKey`) — KK-Karte, Prämien-Beleg und Budget
  nennen Nidwalden; der eigene Budget-Schlüssel ist weg.
- **K5:** unlesbares Einkommen/Vermögen → keine Zahl (`offenGrund.eingabeUnlesbar`); LU verhält sich
  gleich (dort nur notiert), VD zeigt dafür 30 Fr./Monat (Beifund, nicht hier).
- **K3:** `nwFristLaeuft` nennt die Fristerstreckung (Art. 22 Abs. 7) und den EL-Stichtag 1. Januar.

**Nachtrag 28.09.2026, nachts — Re-Review #486 (Fixrunde 2):**
- **N1 Familienzulagen:** an der Quelle gelesen 28.09.2026 über die API
  (`https://gesetze.nw.ch/api/de/texts_of_law/521.1/show_as_json` → 200, 1,26 MB; erfundene 521.199 → 404),
  «Aktuelle Version in Kraft seit: 01.01.2026 (Beschlussdatum: 02.12.2025)», und als PDF die Fassung
  01.01.2023–31.12.2024 (`/api/de/versions/1107/pdf_file` → 200; erfundene `versions/99999` → 404),
  «Stand 1. Januar 2023» — Bemessungsjahr 2024. Wortlaut in beiden gleich:
  Art. 19 Abs. 1 «Der Einkommenssteuer unterliegen alle wiederkehrenden und einmaligen Einkünfte.» ·
  Art. 20 Abs. 1 «Steuerbar sind alle Einkünfte aus unselbstständiger Erwerbstätigkeit mit Einschluss der
  Nebeneinkünfte wie Entschädigungen für Sonderleistungen, Provisionen, Zulagen, …». Art. 27 (steuerfrei)
  nennt Familien- oder Kinderzulagen nicht (Volltext beider Fassungen: kein Treffer auf «Familienzulage»/
  «Kinderzulage»). Folge: sie stecken im Reineinkommen (Merkblatt: Code 330); die App rechnet
  `12 × familienzulagen` hinzu. Prüfstein: 2 Kinder, 97'000 + 480/Monat → Steuerwerte 102'760 > 100'000,
  keine besondere Prämienverbilligung; allgemein 7'920 − 10'276 < 0 → **0** (vorher 2'016). Vorbehalt in
  5 Sprachen: eingerechnet; steckt die Kinderzulage schon im erfassten Nettolohn, zählt sie doppelt (wie VS).
- **W3 Dezember-Geburt:** § 5 der Verordnung (Mindestbetrag 100) gilt nur dem **ungekürzten** Anspruch
  (1'008); die Monatskürzung ist der Deckel auf die geschuldete Prämie (Art. 20a kKVG), den der Versicherer
  anwendet. Dezember → **84** (vorher «wird nicht ausbezahlt»).
- **Unlesbare Zusatzfelder:** bezahlte/erhaltene Alimente und Familienzulagen = «abc» → keine Zahl
  (`offenGrund.eingabeUnlesbar`) statt still 0.

---

## GL — Glarus

**Beurteilung:** teilweise ⟨überholt 28.09.2026: gebaut (PR #487), Richtprämien amtlich gelesen — siehe «Korrekturen» unten⟩
**Modell (kurz):** Richtprämie − Selbstbehalt; Selbstbehalt in Stufen 9–14 % des ganzen anrechenbaren Einkommens (bis 40'000: 9 % … über 80'000: 14 %); Kinder mind. 80 %, junge Erwachsene in Ausbildung mind. 50 % bei Haushalts-AE ≤ CHF 85'000; Richtprämie = 85 % (Kinder 100 %) der EDI-Durchschnittsprämie
**Zuständig / Weg:** Kantonale Steuerverwaltung Glarus, Fachstelle IPV. Antrag jedes Jahr (Papier oder my.gl.ch), Frist 31. Januar 2026; später eingereichte Anträge gelten erst ab dem Folgemonat. EL-/Sozialhilfebeziehende ohne Antrag.
**Gültigkeit:** 2026 definitiv für Modell und Sätze (PVV Stand 01.01.2020, Merkblatt 2026); Richtprämien 2026 in Franken nicht in einer kantonalen Quelle gelesen (nur abgeleitet) ⟨überholt 28.09.2026: amtlich publiziert, Fachstelle IPV 18.11.2025, 5'447 / 3'896 / 1'500⟩

### Rechenmodell
> «Die Prämienverbilligung entspricht der Differenz zwischen Richtprämie und Selbstbehalt, höchstens aber der effektiven Jahresprämie für die obligatorische Krankenpflegeversicherung der anspruchsberechtigten Person.» — EG KVG Art. 14 Abs. 1, Quelle [2]

> «Der Selbstbehalt entspricht einem vom Landrat nach Einkommenskategorien festgelegten prozentualen Anteil des anrechenbaren Einkommens.» — EG KVG Art. 14 Abs. 3, Quelle [2]

> «a. bis 40 000 Franken anrechenbares Einkommen: 9 %; b. bis 50 000 Franken anrechenbares Einkommen: 10 %; c. bis 60 000 Franken anrechenbares Einkommen: 11 %; d. bis 70 000 Franken anrechenbares Einkommen: 12 %; e. bis 80 000 Franken anrechenbares Einkommen: 13 %; f. über 80 000 Franken anrechenbares Einkommen: 14 %.» — PVV Art. 1, Quelle [1]

> «Die Richtprämien je Personenkategorie entsprechen den folgenden Anteilen an den vom Bund jährlich festgelegten Durchschnittsprämien […]: a. für Erwachsene (über 25 Jahre): 85 %; b. für junge Erwachsene (18–25 Jahre): 85 %; c. für Kinder: 100 %.» — VV PV Art. 10 Abs. 1, Quelle [3]

> «Der Kanton verbilligt die Prämien der Kinder um 80 Prozent und die Prämien der jungen Erwachsenen in Ausbildung um 50 Prozent der jeweiligen Richtprämie, sofern die Berechnung gemäss Artikel 14 Absatz 1 einen tieferen Anspruch auf Prämienverbilligung ergibt und das anrechenbare Einkommen einen vom Landrat festgelegten Grenzbetrag nicht übersteigt.» — EG KVG Art. 16 Abs. 3, Quelle [2]; «Der Grenzbetrag im Sinne von Artikel 16 Absatz 3 EG KVG beträgt 85 000 Franken.» — PVV Art. 4, Quelle [1]

Rechenweg (abgeleitet): Der Satz der Einkommensstufe gilt nach Wortlaut von Art. 14 Abs. 3 auf das ganze anrechenbare Einkommen (kein Grenzsteuer-Prinzip) → Sprünge an den Stufengrenzen. Die massgebende Prämie ist die Summe der Richtprämien des Haushalts ([3] Art. 9 Abs. 1); IPV unter CHF 12 je Person und Jahr wird nicht ausgerichtet ([3] Art. 9 Abs. 3).

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Selbstbehalt-Stufen | 9 % (≤ 40'000) · 10 % (≤ 50'000) · 11 % (≤ 60'000) · 12 % (≤ 70'000) · 13 % (≤ 80'000) · 14 % (> 80'000) | [1] Art. 1 |
| Grenzbetrag Mindestanspruch Kinder / junge Erw. in Ausbildung | CHF 85'000 anrechenbares Einkommen | [1] Art. 4, [4] |
| Mindestanspruch | Kinder 80 %, junge Erwachsene in Ausbildung 50 % der Richtprämie | [2] Art. 16 Abs. 3 |
| Richtprämien-Regel | Erw. und junge Erw. 85 %, Kinder 100 % der EDI-Durchschnittsprämie | [3] Art. 10 |
| EDI-Durchschnittsprämie GL 2026 (Erw. / j. Erw. / Kind) | CHF 6'408 / 4'584 / 1'500 | [5] |
| Richtprämie Erwachsene 2026 (abgeleitet, 85 % von 6'408) | CHF 5'446.80 — **nicht kantonal publiziert gelesen** | [3]+[5] |
| Richtprämie junge Erwachsene 2026 (abgeleitet, 85 % von 4'584) | CHF 3'896.40 — **nicht kantonal publiziert gelesen** | [3]+[5] |
| Richtprämie Kinder 2026 (abgeleitet, 100 %) | CHF 1'500 — **nicht kantonal publiziert gelesen** | [3]+[5] |
| Vermögensanrechnung | 10 % des steuerbaren Vermögens | [1] Art. 2 |
| Kinderabzug | CHF 5'000 je minderjähriges Kind und jungen Erwachsenen in Ausbildung | [1] Art. 3 |
| Mindestauszahlung | CHF 12 je Person und Jahr | [3] Art. 9 Abs. 3 |
| Bemessung | definitive Steuerveranlagung 2024 | [4] |
| Eigenes Gesuch Kind in Ausbildung | wenn Nettoerwerbseinkommen > CHF 14'000 | [4] Ziff. 6 |

Plausibilitätsprobe der Ableitungsmethode: Für OW ergibt 85 % × 5'904 (EDI) genau die dort amtlich publizierte Richtprämie 5'018.40; für GL ist die kantonale Frankenzahl dennoch nicht gelesen.

### Massgebendes Einkommen
> «Anrechenbares Einkommen = Total der Einkünfte + zehn Prozent des steuerbaren Vermögens + Unterhaltskosten für Liegenschaften + mit der AHV direkt abgerechnete Nebenerwerbe - Mietwert von Liegenschaften oder Liegenschaftsteilen, die aufgrund von Eigentum oder eines unentgeltlichen Nutzungsrechts für den Eigengebrauch zur Verfügung stehen - 5000 Franken für jedes minderjährige Kind - Alimente für die geschiedenen oder getrennt lebenden Ehepartner und für minderjährige Kinder.» — Merkblatt 2026, Fussnote 1, Quelle [4] (Rechtsgrundlage PVV Art. 2–3, dort Kinderabzug auch für junge Erwachsene in Ausbildung)

> «Bei Personen, die einen Gesamtanspruch haben, werden die anrechenbaren Einkommen zusammengezählt.» — EG KVG Art. 15 Abs. 2, Quelle [2]

### Abweichung zur App
App: maxIncome 42'000, subsidySingle 2'100, modelFlat, Hinweis «automatisch aus Steuerdaten». Belegt ist ein Selbstbehalt-Modell mit Antrag (Frist 31. Januar), nicht automatisch. Mit der abgeleiteten Richtprämie 5'446.80 erhielte eine Einzelperson bis zu CHF 5'446.80 (AE 0), bei AE 40'000 CHF 1'846.80, bei AE 50'000 CHF 446.80, über 50'000 nichts; der App-Wert liegt damit deutlich zu tief (Richtprämie aber nur abgeleitet).

### Offen / nicht gefunden
- ~~Kantonal publizierte Richtprämien 2026 in Franken (laut Merkblatt im Amtsblatt, im Online-Schalter und in der Zeitung «Fridolin»): Die HTML-Seiten von gl.ch antworten auf Abruf mit **HTTP 403** («Zugriff verweigert»), auch https://www.gl.ch/verwaltung/finanzen-und-gesundheit/steuern/individuelle-praemienverbilligung-ipv.html/502. Nur die PDFs waren lesbar; das Anmeldeformular 2026 enthält keine Beträge.~~ ⟨korrigiert 28.09.2026: gl.ch antwortet wieder mit HTTP 200. Die Richtprämien 2026 stehen im Online-Schalter der Steuerverwaltung (Ordner «IPV Prämienverbilligung / 2026», Dokument «03 Richtprämien 2026», Fachstelle IPV, 18.11.2025): **5'447 / 3'896 / 1'500** — amtlich gerundet, die Ableitung 5'446.80 unten ist damit überholt.⟩
- ~~Stufenlogik: … nicht durch einen Rechner oder ein Rechenbeispiel bestätigt.~~ ⟨korrigiert 28.09.2026: bestätigt durch die amtlichen Berechnungsbeispiele 2026 (35'000 × 9 % = 3'150; 65'000 × 12 % = 7'800) — der Satz gilt auf das ganze Einkommen.⟩
- EG KVG ist in der aktuellen Fassung «in Kraft seit: 01.01.2023 bis: 31.12.2026»; eine Umstellung auf automatische IPV (Landsgemeinde 2026) ist in Pressemitteilungen von gl.ch angekündigt, aber wegen 403 nicht gelesen. Für 2027 neu prüfen. ⟨gelesen 28.09.2026: Version 2686 («Stand 1. Januar 2028») Art. 17 Abs. 1 «stellt die zuständige kantonale Verwaltungsbehörde eine Verfügung zu» — automatisch erst ab 2028; 2027 (Version 2683) bleibt beim Antrag. Der 403 kam von der WAF-Drosselung von gl.ch (ohne Browser-Kennung bzw. nach rund zehn Abrufen), nicht von fehlenden Seiten.⟩
- Der Grenzbetrag 85'000 steht im Merkblatt nur für Kinder; das Gesetz knüpft beide Mindestansprüche (Kinder und junge Erwachsene in Ausbildung) daran.

### Quellen
1. GS VIII D/21/3 Verordnung über die Prämienverbilligung (Prämienverbilligungsverordnung; PVV), Landrat Glarus, vom 21.12.2016, Stand 01.01.2020. https://gesetze.gl.ch/app/de/texts_of_law/VIII%20D/21/3 (Text über die API show_as_json) — abgerufen 16.09.2026
2. GS VIII D/21/1 Einführungsgesetz zum Bundesgesetz über die Krankenversicherung (EG KVG), vom 03.05.2015, Fassung in Kraft 01.01.2023 bis 31.12.2026. https://gesetze.gl.ch/app/de/texts_of_law/VIII%20D/21/1 — abgerufen 16.09.2026
3. GS VIII D/21/2 Verordnung über den Vollzug der Prämienverbilligung (VV PV), vom 23.12.2013, Stand 01.01.2020. https://gesetze.gl.ch/app/de/texts_of_law/VIII%20D/21/2 — abgerufen 16.09.2026
4. «Individuelle Prämienverbilligung (IPV) der obligatorischen Krankenpflegeversicherung — Merkblatt für das Jahr 2026», Kantonale Steuerverwaltung Glarus, Fachstelle IPV (ohne Datum, Jahr 2026). https://www.gl.ch/public/upload/assets/63123/02%20Merkblatt%20IPV%202026.pdf?fp=1 — abgerufen 16.09.2026
5. Verordnung des EDI über die Durchschnittsprämien der Krankenpflegeversicherung für die Berechnung der EL und ÜL, Anhang (Art. 3), Inkrafttreten 1. Januar 2026, Ziff. 3 (Kantone mit einer Prämienregion). https://www.bsv.admin.ch/dam/de/sd-web/juMQ1SfoExDq/DE%20Anhang%20(Art.%203)%20Durchschnittspr%C3%A4mien%202026.pdf — abgerufen 16.09.2026
6. Anmeldeformular Prämienverbilligung IPV 2026 (Frist 31. Januar 2026, Bearbeitung bis Ende Juni 2026). https://www.gl.ch/public/upload/assets/63122/01%20Anmeldeformular%20Pr%C3%A4mienverbilligung%20IPV%202026.pdf?fp=1 — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App)

**An der Quelle nachgeprüft am 28.09.2026.** Gesetzessammlung über die API
(`https://gesetze.gl.ch/api/de/texts_of_law/<Nummer URL-kodiert>` → Versionen,
`/api/de/versions/<id>/pdf_file_with_annexes` → PDF). Gegenprobe: erfundene Nummer `VIII D/21/77` →
HTTP 404, 0 Bytes (die Nummer `VIII D/21/9` existiert tatsächlich — Höchstzahlen Ärztinnen/Ärzte —
und taugt darum NICHT als Gegenprobe). Dokumente der Fachstelle über den Online-Schalter; erfundenes
Asset → HTTP 404.

| Quelle | Fassung (an der Quelle gelesen) |
|---|---|
| EG KVG, GS VIII D/21/1 | Version **2376**, «in Kraft seit: 01.01.2023 bis: 31.12.2026 (Beschlussdatum: 05.09.2021)». Künftig: **2683** (01.01.–31.12.2027) und **2686** (ab 01.01.2028), beide Beschluss 03.05.2026 (Landsgemeinde). In 2683 bleibt Art. 17 «auf Antrag». |
| PVV, GS VIII D/21/3 | Version **2130**, «in Kraft seit: 01.01.2020», keine künftige Fassung |
| VV PV, GS VIII D/21/2 | Version **2133**, «in Kraft seit: 01.01.2020», keine künftige Fassung |
| Richtprämien 2026 | Fachstelle IPV, «Richtprämien für die Berechnung der Prämienverbilligung 2026», Glarus, 18. November 2025 |
| Berechnungsbeispiele | Fachstelle IPV, «Erläuterungen und Berechnungsbeispiele zur IPV 2026» |
| Konkubinat | Fachstelle IPV, «Weisung IPV betreffend Gesamtanspruch im Konkubinat» (2026) |
| Steuergesetz, GS VI C/1/1 | Version **2445** (01.01.–31.12.2024, Bemessungsjahr) Art. 45: steuerfreie Beträge 76'300 / 152'600 / je Kind 25'400 |
| Wegleitung Steuererklärung 2024 | Kantonale Steuerverwaltung GL — Einkünfte Ziffern 1–7, Säule 3a Ziffer 11 (Abzug) |

**Wortlaute, die der Code zusätzlich zitiert:**

> «Richtprämien für die Berechnung der Prämienverbilligung 2026 … a. für Erwachsene (über 25 Jahre): 5’447 Fr. b. für junge Erwachsene (18–25 Jahre): 3’896 Fr. c. für Kinder: 1’500 Fr.» — Fachstelle IPV, 18.11.2025

> «Die massgebende Prämie ist die Summe der einzelnen Richtprämien. Der Gesamtanspruch wird im Verhältnis der Richtprämien aufgeteilt.» / «Eine Prämienverbilligung von weniger als 12 Franken je Person und Jahr wird nicht ausgerichtet.» — VV PV Art. 9 Abs. 1 und 3

> «Die persönlichen und familiären Verhältnisse bestimmen sich nach den Gegebenheiten am 31. Dezember des Vorjahres.» — EG KVG Art. 12 Abs. 2 (Alter; darum `ERWACHSEN.abEndeVorjahr`, belegt)

> «Für Neugeborene … beginnt die Berechtigung am 1. Januar des auf die Geburt … folgenden Jahres.» — EG KVG Art. 11 Abs. 2

> «Einen Gesamtanspruch auf Prämienverbilligung haben: a. Personen, die gemeinsam besteuert werden; b. Personen, die in eheähnlicher Lebensgemeinschaft leben» — EG KVG Art. 10 Abs. 1

> «Bei Anträgen, die nach dem 31. Januar … eingereicht werden, werden nur diejenigen Prämien verbilligt, die ab dem Folgemonat nach der Antragstellung fällig werden.» — VV PV Art. 6 Abs. 1a

> «Ab dem 1. Januar des Jahres, in dem das 18. Lebensjahr vollendet wird, besteht ein selbstständiger Anspruch auf Prämienverbilligung» — VV PV Art. 17

**Prüfstein (amtliche Beispiele 2026), Zahl für Zahl:** Alleinstehend, anrechenbares Einkommen 35'000,
9 % → 5'447 − 3'150 = **2'297**. Eltern mit 2 Kindern, 65'000, 12 % → 13'894 − 7'800 = **6'094**.
🛑 Das zweite Beispiel liegt unter dem Grenzbetrag 85'000; verteilt nach VV PV Art. 9 erhielte jedes
Kind 657.90, weniger als die garantierten 80 % (1'200). 6'094 passt nur zur Lesart «Boden auf dem
Ganzen» — nach der Lesart «Boden je Kind» wären es 7'178. Frage 23.1 an die Fachstelle.

**Korrekturen zu dieser Erhebung (16.09.):** Richtprämien jetzt amtlich (5'447 statt abgeleitet
5'446.80, s. o.) · Stufenlogik bestätigt · die App sagte für GL «Automatische Prüfung via
Steuerdaten» — falsch, EG KVG Art. 17 Abs. 1 «auf Antrag», VV PV Art. 6 Frist 31. Januar;
⟨korrigiert 28.09.2026: `noteKey` jetzt `ipv.noteApplyGl`⟩.

**So rechnet die App (config/ipvGlarus.js):** anrechenbares Einkommen = Hauptlohn × 12 (× 13) + Neben-
und Renteneinkommen × 12 (≈ Total der Einkünfte; die 3a bleibt drin — `SAEULE_3A.totalDerEinkuenfte`)
+ 10 % des erfassten Vermögens über 76'300 (mit Kindern 152'600 + 25'400 je Kind) − 5'000 je Kind.
Selbstbehalt = Satz der Stufe × ganzes Einkommen; Betrag = Summe der Richtprämien − Selbstbehalt,
verteilt im Verhältnis der Richtprämien, Anteil der erwachsenen Person auf ihre Prämie gedeckelt,
unter 12 je Person nichts (nach dem Deckel). ⟨28.09.2026, Fachprüfung #487: bezahlte Alimente × 12 werden
abgezogen (PVV Art. 3 Abs. 1 lit. c «Alimente für die geschiedenen oder getrennt lebenden Ehepartner und
für minderjährige Kinder», selbst gelesen, Version 2130); die 12-Franken-Regel gilt jetzt nach dem Deckel.⟩
⟨28.09.2026, Re-Review #487 🛑 R1: **erhaltene Alimente × 12 und Familienzulagen × 12 werden zum Total der
Einkünfte gerechnet.** Die Fachstelle nimmt das «Total der Einkünfte» aus der Veranlagung (Ziffer 215,
Erläuterungen 2026); das Steuergesetz GS VI C/1/1 (Version 2445, «Version in Kraft von: 01.01.2024 bis:
31.12.2024 (Beschlussdatum: 03.10.2023)», gelesen 28.09.2026 über
`gesetze.gl.ch/api/de/versions/2445/pdf_file_with_annexes`; Gegenprobe `versions/99999` → 404,
`texts_of_law/VI C/1/77` → 404; Wortlaut in Version 2668, seit 01.01.2026, gleich) sagt wörtlich:
Art. 23 Abs. 1 Ziff. 6 «Unterhaltsbeiträge, die ein Steuerpflichtiger bei Scheidung, gerichtlicher oder
tatsächlicher Trennung für sich erhält, sowie Unterhaltsbeiträge, die ein Elternteil für die unter seiner
elterlichen Sorge oder Obhut stehenden Kinder erhält» · Art. 17 Abs. 1 «alle Einkünfte aus … Arbeitsverhältnis
mit Einschluss der Nebeneinkünfte, wie … Zulagen …» · Art. 24 (steuerfrei) nennt Familienzulagen nicht und
nimmt die Unterhaltsbeiträge nach Art. 23 Ziff. 6 in Ziff. 7 ausdrücklich aus · Art. 25 Abs. 1: Abzüge
«von den gesamten steuerbaren Einkünften», bezahlte Unterhaltsbeiträge Art. 31 Ziff. 3 — darum nennt PVV
Art. 3 lit. c nur die bezahlten. Unlesbar oder negativ = 0. Beispiel (Test): alleinerziehend, 1 Kind,
1'500 netto + 800 Alimente + 230 Zulagen → 18'000 + 9'600 + 2'760 − 5'000 = 25'360 → die Lesarten der
Kindergarantie gehen auseinander (4'665 vs. 4'857) → keine Zahl (vorher 5'777).⟩ Keine Prämienregion, keine publizierte Einkommensgrenze. Nach dem
31. Januar setzt die App `anmeldefristVorbei` (Budget und KK-Last-Karte ziehen dann nichts ab und
nennen den Glarner Satz `ipv.glFristNichtAbgezogen`).

**Gewählt, nicht belegt:** Kindergarantie — Zahl nur, wo beide Lesarten gleich sind (Frage 23.1) ·
Stufengrenzen inklusive (Frage 23.2) · Vermögensfreibetrag ohne IV-Zuschlag (Frage 23.3).

**Bewusst nicht gebaut:** Paare, eingetragene Partnerschaft, Konkubinat (Gesamtanspruch); junge
Erwachsene in Ausbildung und Kinder, die im Anspruchsjahr 18 werden; Quellenbesteuerte; EL- und
Sozialhilfebeziehende (von Amtes wegen); Liegenschaften (Unterhalt +, Eigenmietwert −); ~~Alimente~~
⟨korrigiert 28.09.2026: bezahlte Alimente sind gebaut⟩. Mit Richtung (steht auch in `vorbehaltGL`):
~~erhaltene Alimente und Familienzulagen nicht eingerechnet — EG KVG/PVV nennen sie nicht (Frage 23.4) —
→ Zahl ZU HOCH~~ ⟨überholt 28.09.2026, Re-Review #487 🛑 R1: gerechnet, Frage 23.4 an der Quelle
beantwortet (s. o.); neu: Familienzulage schon im erfassten Nettolohn → doppelt gezählt → ZU TIEF⟩ ·
bezahlte Alimente an volljährige Kinder (PVV Art. 3 lit. c nennt nur Ehegatten und minderjährige Kinder;
die App fragt nicht, an wen) → ZU HOCH · bezahlte Alimente über dem Einkommen → anrechenbares Einkommen 0,
volle Richtprämie (Rechnung des Erlasses, kein Riegel) · Schulden nicht vom Vermögen abgezogen (StG Art. 45: Reinvermögen) → ZU TIEF ·
Kinderanteil nicht auf die Kinderprämie gedeckelt → ZU HOCH · Zuzug im Anspruchsjahr (EG KVG Art. 11
Abs. 2: Berechtigung erst ab dem Folgejahr) → ZU HOCH · IV-Freibetrag, brutto erfasster Lohn → ZU TIEF.

---

## ZG — Zug

**Beurteilung:** ~~teilweise — in der App gebaut 28.09.2026 (K31), zeigt bewusst keinen Betrag~~ ⟨korrigiert 28.09.2026 abends, Fachprüfung #475: **abbildbar — gebaut, rechnet**; siehe «Fachprüfung #475 — Fixrunde 1» unten⟩
**Modell (kurz):** Richtprämien − Selbstbehalt 8 % des massgebenden Einkommens; reduzierter Anspruch bei ME 70'000–89'900 (−0,5 % je CHF 100 über 70'000), darüber kein Anspruch; ~~tiefere Grenzen für Einzelpersonen (Betrag nicht publiziert gefunden)~~ ⟨korrigiert: eine Grenze für alle, RRB 2025 Ziff. 1.5⟩; Kinder/junge Erw. in Ausbildung mind. 80 % / 50 %
**Zuständig / Weg:** Ausgleichskasse Zug (Durchführung), Gemeindestellen (Eingang Papierformular). Antrag nötig (online mit Login aus dem Schreiben oder Papier), Frist 30. April 2026 (abgelaufen); EL-Beziehende automatisch.
**Gültigkeit:** 2026 definitiv (Werte vom Regierungsrat für 2026 festgelegt, laut Broschüre Stand Dezember 2025)

### Rechenmodell
> «Die massgebenden Prämien werden verbilligt, soweit sie einen vom Regierungsrat festgelegten Prozentsatz des massgebenden Einkommens übersteigen.» — IPVG § 6 Abs. 1, Quelle [2]

> «Sie haben Anspruch auf Prämienverbilligung, wenn die gesamten Richtprämien höher sind als 8 % Ihres massgebenden Einkommens. Die Differenz zwischen diesem Selbstbehalt und den Richtprämien wird verbilligt.» — Quelle [1], S. 5

> «Pro Fr. 100.–, die das massgebende Einkommen von Fr. 70’000.– übersteigen, reduziert sich Ihr Anspruch um 0,5 %. Für die Berechnung des Reduktionsfaktors wird das massgebende Einkommen auf die nächsten Fr. 100.– aufgerundet. Übersteigt ihr massgebendes Einkommen die Obergrenze von Fr. 89’900.–, besteht kein Anspruch auf Prämienverbilligung.» — Quelle [1], S. 5

> «Die Grenzwerte für das massgebende Einkommen fallen bei Einzelpersonen und gewissen Haushalten mit nur einer erwachsenen Person tiefer aus.» — Quelle [1], S. 5

Rechenweg (abgeleitet): IPV = (Summe Richtprämien − 8 % × ME) × Reduktionsfaktor; Reduktionsfaktor = 1 bis ME 70'000, sonst 1 − 0,005 × (aufgerundetes ME − 70'000)/100; 0 über 89'900. Beispiel Einzelperson ohne Reduktion (abgeleitet): ME 0 → CHF 4'984.80; Anspruch endet bei ME 62'310 (4'984.80 / 8 %), sofern die tiefere Einzelpersonen-Grenze nicht früher greift — diese ist nicht beziffert.

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Richtprämie Erwachsene | CHF 4'984.80 | [1] S. 4 |
| Richtprämie junge Erwachsene (Jg. 2001–2007) | CHF 3'472.80 | [1] S. 4 |
| Richtprämie Kinder und Jugendliche (Jg. 2008–2025) | CHF 1'224.00 | [1] S. 4 |
| Selbstbehalt | 8 % des massgebenden Einkommens | [1] S. 5 |
| Beginn reduzierter Anspruch (Haushalte) | ME CHF 70'000; −0,5 % je CHF 100 | [1] S. 5 |
| Obergrenze (Haushalte) | ME CHF 89'900 | [1] S. 5 |
| Grenzen Einzelpersonen / Einelternhaushalte | «tiefer» — **Betrag nicht gefunden** | [1] S. 5 |
| Mindestanspruch (nur bei nicht reduziertem Anspruch) | Kinder mind. 80 %, junge Erw. in Ausbildung mind. 50 % der Richtprämie | [1] S. 5 |
| Kinderabzug | CHF 8'500 pro Kind | [2] § 6 Abs. 1, [3] § 1 |
| Vermögenszuschlag | 10 % des Reinvermögens | [3] § 1 |
| Mindestauszahlung | Beiträge unter CHF 50 pro Jahr nicht ausbezahlt | [1] S. 6 |
| Bemessung | definitive Steuerveranlagung 2024 (Zuzug 2025 und 19-Jährige: 2025) | [1] S. 4 |
| Neuberechnung | wenn ME 2025 mindestens 25 % tiefer als 2024, Gesuch innert 20 Tagen nach Verfügung | [1] S. 4, [2] § 6ter |

Hinweis: Das Gesetz ([2] § 7bis) nennt als Mindestanspruch «mindestens die Hälfte der für sie massgebenden Prämie» für Kinder und junge Erwachsene in Ausbildung; die Broschüre 2026 nennt für Kinder 80 %. Die 80 % sind damit durch Regierungsratsfestlegung/Praxis belegt, nicht durch den Gesetzeswortlaut.

### Massgebendes Einkommen
> «a) Reineinkommen gemäss kantonalem Steuergesetz; b) zuzüglich 10 % des Reinvermögens gemäss kantonalem Steuergesetz; b1) zuzüglich allfällig abgezogener, freiwilliger Einkäufe in die 2. Säule […]; c) zuzüglich allfällig abgezogener Beiträge an die gebundene Selbstvorsorge (Säule 3a) […]; c1) zuzüglich das Total der Liegenschaftsunterhaltskosten […], soweit diese 20 % des Totals der steuerbaren Bruttoerträge der Liegenschaften des Privatvermögens […] übersteigen; d) abzüglich Kinderabzug in der Höhe von 8500 Franken pro Kind.» — Verordnung IPVG § 1 Abs. 1, Quelle [3]

Der Online-Rechner der AK Zug fragt entsprechend: Reineinkommen (Code 299), Beiträge Säule 2 (Code 250/251), Säule 3a (Code 220/221), Reinvermögen (Code 660), Steuerperiode 2024 — Quelle [4].

### Abweichung zur App
App: maxIncome 60'000, subsidySingle 3'600, linearer Abbau. Belegt ist für eine erwachsene Einzelperson ein Höchstbetrag von CHF 4'984.80 (bei ME 0) und ein Abbau um 8 Rappen je Franken, rechnerisch null bei ME 62'310; die App liegt beim Höchstbetrag zu tief, die Grenze ist ähnlich, aber die tiefere amtliche Einzelpersonen-Grenze ist nicht beziffert.

### Offen / nicht gefunden
- **Einkommensgrenzen für Einzelpersonen und Einelternhaushalte** (Beginn Reduktion, Obergrenze): nur «tiefer» belegt, keine Zahl. Der Online-Rechner (Quelle [4]) rechnet serverseitig; ich habe ihn nicht mit Testwerten abgeschickt (Formularversand). Der zugrunde liegende Regierungsratsbeschluss 2026 ist nicht in der BGS erfasst und wurde nicht gefunden.
- Die Medienmitteilung des Kantons vom 26.01.2026 (Quelle [5]) bestätigt Frist und Verfahren, nennt aber keine Parameter.
- Die Broschüre verweist auf eine «Berechnungsvorlage in diesem Dokument»; im Textlayer ist keine enthalten (die zwei eingebetteten Bilder wurden nicht ausgewertet).

### Quellen
1. «Prämienverbilligung 2026 im Kanton Zug — Informationen und Adressen» (Broschüre), Ausgleichskasse / IV-Stelle Zug, PDF erstellt 12.12.2025. https://www.akzug.ch/uploads/PDF-sonstige/Broschuere_IPV_2026.pdf — abgerufen 16.09.2026
2. BGS 842.6 Gesetz betreffend individuelle Prämienverbilligung in der Krankenpflegeversicherung (IPVG), vom 15.12.1994, Stand 01.01.2025. https://bgs.zg.ch/app/de/texts_of_law/842.6 (Text über https://bgs.zg.ch/api/de/texts_of_law/842.6/show_as_json) — abgerufen 16.09.2026
3. BGS 842.61 Verordnung zum Gesetz betreffend individuelle Prämienverbilligung, vom 19.12.2017, Stand 01.01.2021. https://bgs.zg.ch/app/de/texts_of_law/842.61 — abgerufen 16.09.2026
4. Online-Rechner «Prämienverbilligung 2026 – provisorische Berechnung als Einzelperson», Ausgleichskasse Zug. https://www.akzug.ch/online-services/online-rechner/praemienverbilligung-2026-provisorische-berechnung-des-anspruches/praemienverbilligung-2025-provisorische-berechnung-als-einzelperson — abgerufen 16.09.2026 (nur Eingabefelder gelesen)
5. Medienmitteilung «Gezielte Zusatzentlastung bei den Krankenkassenprämien», Kanton Zug, 26.01.2026. https://zg.ch/news/news~_2026_1_gezielte-zusatzentlastung-bei-den-krankenkassenpraemien~.html — abgerufen 16.09.2026
6. Webseite «Prämienverbilligung (IPV)», Ausgleichskasse Zug (Frist 30.04.2026 abgelaufen). https://www.akzug.ch/dienstleistungen/praemienverbilligung — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App)

Alle Quellen an diesem Tag neu abgerufen, jede mit Gegenprobe (erfundene Adresse muss anders
antworten).

| Adresse | echt | erfunden |
|---|---|---|
| `https://www.akzug.ch/uploads/PDF-sonstige/Broschuere_IPV_2026.pdf` | 200, 942'695 B, PDF (erstellt 12.12.2025) | `…Broschuere_IPV_2099.pdf` → **404** |
| `https://bgs.zg.ch/api/de/texts_of_law/842.6/show_as_json` | 200, 107'311 B | `…/842.69/…` → **404**, 0 B |
| `https://bgs.zg.ch/api/de/texts_of_law/842.61/show_as_json` | 200, 13'842 B | (dieselbe Gegenprobe) |
| `https://bgs.zg.ch/api/de/versions/2661/pdf_file` (IPVG) · `…/2185/pdf_file` (V IPVG) | 200, 400'522 B · 200, 164'973 B | `…/versions/999999/pdf_file` → **404**, 0 B |
| `https://www.akzug.ch/dienstleistungen/praemienverbilligung` | 200 | `…praemienverbilligungxyz` → **404** |
| `https://www.akzug.ch/uploads/PDF-Formulare-Merkbl%C3%A4tter/Praemienverbilligung/Grafik-IPV_2026_neu.pdf` | 200, 1'657'526 B (nur Ablaufgrafik, keine Grenzwerte) | `…Grafik-IPV_2099_neu.pdf` → **404** |

**Fassungen:** IPVG BGS 842.6 «Aktuelle Version in Kraft seit: 01.01.2025 (Beschlussdatum:
11.04.2024)», Stand 1. Januar 2025. V IPVG BGS 842.61 «Aktuelle Version in Kraft seit: 01.01.2021
(Beschlussdatum: 15.12.2020)». Broschüre 2026 der Ausgleichskasse Zug, PDF erstellt 12.12.2025.
Werte 2027: keine gefunden.

**Neu gelesen (Wortlaut):**
> IPVG § 4 Abs. 3: «Massgebend sind die persönlichen und familiären Verhältnisse am 1. Januar des Jahres, für welches Prämienverbilligung beansprucht wird.»

> IPVG § 6 Abs. 2/3: «Massgebend für die Berechnung der Prämienverbilligung sind die Steuerfaktoren der rechtskräftigen Veranlagung der vorletzten Steuerperiode beziehungsweise der letzten Steuerperiode für neu zugezogene Personen.» — «Der Regierungsrat kann die Auszahlung von minimalen Prämienbeiträgen ausschliessen und Obergrenzen für das massgebende Einkommen festlegen, ab denen nur noch ein reduzierter oder kein Anspruch mehr auf Prämienverbilligung besteht.»

> IPVG § 7bis Abs. 2: «Steht mehreren Personen ein nicht reduzierter Gesamtanspruch zu, so wird für Kinder und junge Erwachsene in Ausbildung mindestens die Hälfte der für sie massgebenden Prämie verbilligt.»

> IPVG § 11 Abs. 1/2: Bescheinigung und Versicherungsnachweis «bis 30. April bei jener Gemeinde …, wo sie am 1. Januar des Jahres Wohnsitz hatten» — «Verspätet eingereichte Gesuche können berücksichtigt werden, wenn sie bis 30. September gestellt werden und wichtige Gründe vorliegen.»

> IPVG § 18 Abs. 1: «Ungerechtfertigt bezogene Prämienbeiträge sind zurückzuerstatten. Die Ausgleichskasse macht die Rückforderung geltend.»

> V IPVG § 1 Abs. 1: Reineinkommen, «b) zuzüglich 10 % des Reinvermögens …; b1) zuzüglich allfällig abgezogener, freiwilliger Einkäufe in die 2. Säule …; c) zuzüglich allfällig abgezogener Beiträge an die gebundene Selbstvorsorge (Säule 3a) …; c1) … Liegenschaftsunterhaltskosten …, soweit diese 20 % … übersteigen; d) abzüglich Kinderabzug in der Höhe von 8500 Franken pro Kind.»

Broschüre 2026: alle Zahlen der Tabelle oben im Textlayer wiedergefunden (Richtprämien, 8 %,
70'000 / 89'900, 0,5 % je 100 mit Aufrundung, Mindestgarantie 80 % / 50 % nur bei «nicht reduzierter
Verbilligung», Frist 30. April 2026, unter 50 Franken keine Auszahlung, Veranlagung 2024, Kinder
«Jahrgang 2008 – 2025», junge Erwachsene «2001 – 2007»).

**Bestätigt offen:** «Die Grenzwerte für das massgebende Einkommen fallen bei Einzelpersonen und
gewissen Haushalten mit nur einer erwachsenen Person tiefer aus.» — keine Zahl, auch nicht in der
Ablaufgrafik, im Merkblatt-Verzeichnis (nur Broschüre und Gemeindestellen-Liste) oder in der
Medienmitteilung vom 26.01.2026 («Der Regierungsrat hat die Parameter … festgelegt»). Der
Regierungsratsbeschluss ist nicht in der BGS erfasst. Den Online-Rechner (serverseitig,
`actions/calculators/calculation/formcheck`) haben wir **nicht** mit Werten gefüttert. Die
«Berechnungsvorlage in diesem Dokument» enthält die Broschüre nicht (zwei Bilder: Titel, Schluss).

~~**Ein amtliches Berechnungsbeispiel gibt es nicht.**~~ ⟨korrigiert: die Broschüre 2025, S. 7/8, hat zwei — siehe Fixrunde unten⟩ Prüfstein der Tests sind die Wortlaute von
S. 5 als Handrechnung (Nullpunkt 4'984.80 / 8 % = 62'310, Kürzungsfaktor mit Aufrundung).

**Was die App daraus macht (`src/config/ipvZug.js`):** ⟨korrigiert 28.09.2026 abends, Fachprüfung #475 und
Fixrunde 2: der folgende Absatz ist überholt — ZG rechnet einen Betrag für Einzelpersonen und Familien, siehe
«Fixrunde 1» und «Fixrunde 2» unten⟩ Die App rechnet nur Haushalte mit einer
erwachsenen Person — genau die Gruppe mit den unbekannten Grenzen. Darum zeigt ZG **für niemanden
einen Betrag** (`zgGrenzeEinzelperson`), ausser «kein Anspruch», wo er sicher ist: ohne Kinder ab
massgebendem Einkommen 62'310 (Richtprämie ≤ 8 %), mit Kindern über 89'900. Säule 3a: Regel `voll`
(V IPVG § 1 lit. c, in `kantonsModell.js` eingetragen). `maxIncome` null.

**Bewusst nicht gebaut:** Paare, Konkubinat, mehrere Erwachsene · junge Erwachsene · Quellen-
besteuerte, EL, Sozialhilfe, Mutterschaftsbeiträge · BVG-Einkäufe und Liegenschaftsunterhalt ·
Mindestgarantie der Kinder (nur bei nicht reduziertem Anspruch, und Gesetz 50 % gegen Broschüre 80 %).

**Fachprüfung #475 — Fixrunde 1 (28.09.2026 abends):** Die Aussagen «Bestätigt offen», «Was die App
daraus macht» und die Fragen unten sind **überholt** und bleiben als Beleg stehen.
- **Beschluss 2025 an der Quelle gelesen:** Regierungsrat Zug, Sitzung vom 26. November 2024,
  «Prämienverbilligung 2025» (`https://cdn.zg.ch/dam/jcr:e30a2229-fec0-4fd2-8c93-bbf68758b247/RRB%20IPV%202025.pdf`
  → 200, 82'584 B; gleichlautend `akzug.ch/uploads/PDF-Formulare-Merkbl%C3%A4tter/Praemienverbilligung/2025-IPV_Regierungsratsbeschluss_kurz.pdf`
  → 200, Gegenprobe `…/2099-IPV_…` → 404). Ziff. 1.5: «Pro 100 Franken, die das massgebende Einkommen die
  Grenze von 70 000 Franken übersteigt, wird der ordentliche Anspruch auf Prämienverbilligung um
  0,5 Prozent reduziert. … Übersteigt das massgebende Einkommen 89 900 Franken, besteht kein Anspruch»
  — **eine Grenze, ohne Unterscheidung nach Haushalt**. Ziff. 1.6: «Steht mehreren Personen ein nicht
  reduzierter Gesamtanspruch zu, so wird für Kinder mindestens 80 Prozent … verbilligt. Beträgt der
  gemäss § 6 IPVG berechnete Gesamtanspruch weniger als dieser Mindestanspruch, so wird der
  Mindestanspruch vergütet.» Ziff. 3: Veröffentlichung im Amtsblatt.
- **Beschluss 2026 nicht gefunden** (`…/2026-IPV_Regierungsratsbeschluss_kurz.pdf` → 404 — eine geratene
  Adresse, kein Negativbefund über die Sache). Die Werte 2026 stammen aus der Broschüre 2026, die
  Struktur aus dem Beschluss 2025. Frage 5.
- **Broschüre 2025** (`akzug.ch/uploads/PDF-sonstige/Broschuere_IPV_2025_low.pdf` → 200, PDF 07.01.2025,
  12 S.) S. 7/8: Beispiel 1 «Alleinstehende Person ohne Kinder»: 25'000 + 500 + 1'000 + 2'000 = 28'500 →
  2'280 → **Anspruch 3'354.40**; Beispiel 2 Familie: 42'800 → 3'424; 17'814 → 14'390; Mindestgarantie
  1'958.60 + 2'102.40 = 4'061 → **«Anspruch (höherer Betrag)» 14'390**. Beide rechnet die App mit den
  Werten 2025 auf den Rappen nach. Derselbe Satz «bei Einzelpersonen … tiefer» steht auch hier — er
  beschreibt die Formel (Nullpunkt Einzelperson 4'984.80 / 8 % = **62'310**, mit einem Kind 77'610).
- **Deckel:** keiner (IPVG nur § 7 Abs. 3, Sozialhilfe); KVV Art. 106c Abs. 5bis (SR 832.102, Stand
  01.01.2026, Fedlex-Filestore PDF 200, 1'342'590 B; Datum 20260102 → HTML-Hülle 77'151 B) selbst gelesen:
  «Er bezahlt der versicherten Person den Differenzbetrag … aus. Kantonale Regelungen, wonach die Prämie
  höchstens bis zu ihrem vollen Umfang verbilligt werden kann …, bleiben vorbehalten.» → `KEIN_PRAEMIENDECKEL.ZG`.
- **Näherung (B2):** «Kein Anspruch» und «unter 50» nur, wenn es auch nach dem Versicherungsabzug gilt —
  Steuergesetz Zug BGS 632.1, «Version in Kraft von: 01.01.2024 bis: 31.12.2025» (`bgs.zg.ch/api/de/versions/2510/pdf_file`
  → 200), § 30 lit. g: «bis zum Gesamtbetrag von: 6000 Franken für verheiratete Personen …; 3000 Franken
  für die übrigen steuerpflichtigen Personen … Diese Abzüge erhöhen sich um 1000 Franken für jedes Kind»
  (höchstens die erfasste Prämie). Sonst Grund `zgNaeherung`. Bei erfassten bezahlten Alimenten nie ein Verdikt.
- **Gesuch:** § 11 IPVG (30. April; verspätet bis 30. September aus wichtigen Gründen) — im Budget wird
  nichts abgezogen (`gesuchNoetig`, wie NE); Frist-Sätze `zgFristLaeuft` / `zgFristVorbei`.
- Kind mit Geburtsjahr im Anspruchsjahr zählt nicht (§ 4 Abs. 3 IPVG, Broschüre «2008 – 2025»).

**Fixrunde 2 nach dem Re-Review #475 (28.09.2026 spätabends):**
- ~~Untergrenze nur mit dem Versicherungsabzug «höchstens die erfasste Prämie»~~ ⟨korrigiert: ohne erfasste
  Prämie war der Abzug 0⟩ — jetzt **immer** der volle Satz nach § 30 lit. g (3'000; ohne Beiträge nach lit. d/e,
  d. h. ohne Lohn, um die Hälfte höher: 4'500; + 1'000 je Kind), denn auch Lebens-, Unfallprämien und Sparzinsen
  zählen.
- **Berufskosten** an der Quelle gelesen: StG Zug BGS 632.1, «Stand 1. Januar 2024» (`bgs.zg.ch/api/de/versions/2510/pdf_file`
  → 200, 3'276'596 B; Gegenprobe `…/versions/9999991/pdf_file` → 404, 0 B) § 25 Abs. 1 lit. a: Fahrkosten «bis zu
  einem Maximalbetrag von 6000 Franken», Abs. 2: «Für die Berufskosten nach Abs. 1 Bst. b und c werden
  Pauschalansätze festgelegt» — festgelegt von der Steuerverwaltung (V StG BGS 632.11 § 10, «Stand 1. Januar 2022»,
  `…/versions/2286/pdf_file_with_annexes` → 200). Die Ansätze: Steuerverwaltung Zug, «Wegleitung zur Steuererklärung
  für natürliche Personen» 2024 (`zg.ch/dam/jcr:f2658eeb-c8c6-45d9-989c-908ce1a9c4ba/Wegleitung_2024_StKtZug_A4_20241022.pdf`
  → 200, 644'449 B, PDF; Gegenprobe mit erfundener Kennung → 404), S. 32: «Der Abzug beträgt 3 % des Nettolohnes,
  mindestens Fr. 2 000.– und höchstens Fr. 4 000.– pro Jahr. Beträgt Ihr Einkommen weniger als Fr. 2 000.– pro Jahr,
  entspricht der zulässige Abzug diesem geringeren Einkommen.» · Fahrkosten «Fr. 6 000.– (Kantons- und
  Gemeindesteuern)» · S. 33 Verpflegung «bei regelmässiger auswärtiger Verpflegung Fr. 3 200.– im Jahr». Das
  Steuerbuch auf zg.ch leitet auf `wissen.zg.ch` um und lieferte roh für echte und erfundene Seiten dieselbe
  Hülle (402'238 B) — **kein Beleg**, nicht verwendet.
- **Untergrenze des Verdikts** jetzt: massgebendes Einkommen − (bei Lohn: Pauschale 3 % [2'000–4'000] + 6'000
  Fahrkosten + 3'200 Verpflegung) − Versicherungsabzug voll − bezahlte Unterhaltsbeiträge ×12 (§ 30 lit. c) −
  erfasste Kinderbetreuung ×12, höchstens 25'000 je Kind unter 14 im Basisjahr (§ 30 lit. l). Einzelperson ohne
  Kinder: «kein Anspruch» erst ab rund 76'200 Nettolohn (≈ 6'350/Monat) statt ab 62'310. Nicht darin (unbeschränkt
  oder unbekannt): nachgewiesene höhere Berufskosten, Weiterbildung (lit. n, bis 12'000), Krankheitskosten (§ 31),
  Spenden, Schuldzinsen. «Unter dem Mindestbetrag» als Verdikt ist damit praktisch nicht mehr erreichbar.
- **Erhaltene Unterhaltsbeiträge und Familienzulagen** zählen jetzt zum massgebenden Einkommen: StG § 22 Abs. 1
  lit. f («Unterhaltsbeiträge, die eine steuerpflichtige Person bei Scheidung … für sich erhält, sowie
  Unterhaltsbeiträge, die ein Elternteil für die unter seiner elterlichen Sorge oder Obhut stehenden Kinder
  erhält») und § 16 Abs. 1 («Zulagen»), Wegleitung 2024 Code 155 («Kinder- und Familienzulagen …, welche direkt
  von der Ausgleichskasse ausgerichtet und nicht bereits im Erwerbseinkommen … berücksichtigt worden sind»).
  Prüffall: 1 Kind, 4'000 + 1'500 Alimente + 300 Zulagen → ME 61'100 → **1'320.80** (vorher 3'048.80). Bezahlte
  Alimente mindern nur die Untergrenze, nicht den Betrag (§ 30 lit. c gilt nur für Ex-Ehegatten und minderjährige
  Kinder; das App-Feld unterscheidet das nicht). Der Vorbehalt nennt beide Richtungen und die Doppelzählung,
  wenn Zulagen schon im Nettolohn stecken.
- **«Berechtigt»** mit Häkchen trotz Gesuchspflicht (§ 11 IPVG) → `antragNoetig` wie GE: «Möglicher Betrag — nur
  auf Antrag».

~~**Offen (FRAGEN-AN-DIE-AEMTER.md, Abschnitt 9):** Grenzen für Einzelpersonen und «gewisse» Haushalte
mit einer erwachsenen Person · welche Haushalte das sind · Mindestgarantie 80 % (Broschüre) gegen
«mindestens die Hälfte» (§ 7bis) · Parameter-Beschluss des Regierungsrats 2026.~~ ⟨neu: FRAGEN-AN-DIE-AEMTER.md § 20 — Beschluss 2026, Bedeutung des Broschüren-Satzes, verspätete Gesuche⟩

---

## FR — Freiburg / Fribourg

**Beurteilung:** ~~abbildbar~~ gebaut (K31, PR #472; an der Quelle nachgeprüft 28.09.2026)
**Modell (kurz):** Prozent der regionalen Durchschnittsprämie (1 %–65 %) nach Tabelle, abhängig davon, um wie viel Prozent das anrechenbare Einkommen unter der gesetzlichen Grenze liegt (Einzelperson 37'000; Paar 65'000; Alleinerziehende 43'400; +14'000 je Kind); Kinder mind. 80 %, junge Erw. in Ausbildung mind. 50 %; 2 Prämienregionen
**Zuständig / Weg:** Caisse cantonale de compensation AVS (ECAS), Givisiez. Antrag (Formular «Demande de réduction des primes 2026» oder online), Frist 31. August 2026 (Eingang); Anspruch frühestens ab dem Monat der Einreichung. Bisherige Bezügerinnen und Bezüger werden von Amtes wegen geprüft; EL-Beziehende ohne Antrag.
**Gültigkeit:** 2026 definitiv (Mémento 2026; ORP-Fassung in Kraft seit 01.01.2024; Durchschnittsprämien 2026 im Mémento)

### Rechenmodell
> «La réduction est calculée en pour-cent d'une moyenne des primes retenues par les assureurs. Elle ne peut dépasser 100 % de la prime nette due par l'assuré pour l'assurance de base.» — LALAMal art. 15 al. 1, Quelle [3]

> «Pour 2026, la réduction est calculée en pour-cent de la prime moyenne régionale pour l'assurance obligatoire des soins fixée par le Conseil d'Etat.» — Quelle [1], S. 3

> «Ont droit à une réduction minimale de 1% les assurés qui ont un revenu déterminant de moins de 1.03% inférieur à la limite légale applicable; Ont droit à une réduction maximale de 65% les assurés qui ont un revenu déterminant de 60.01% ou plus inférieur à la limite légale applicable.» — Quelle [1], S. 3 (vollständige Stufentabelle: ORP Annexe 1, Quelle [2], identisch mit Mémento S. 5–6)

> «Pour les enfants, le taux de la réduction s'élève au minimum à 80 % de la prime moyenne régionale et, pour les jeunes adultes en formation jusqu'à 25 ans, le taux de la réduction s'élève au minimum à 50 % de la prime moyenne régionale.» — ORP art. 6 al. 2, Quelle [2]

Amtliches Rechenbeispiel: «Limite de revenu CHF 93'000.-- (couple marié + 2 enfants) / Revenu déterminant CHF 62'000.-- […] Le revenu déterminant est de 33.33% […] inférieur à la limite applicable. Par conséquent, les parents ont droit à une réduction de primes de 35.71% et les enfants à une réduction de 80%.» — Quelle [1], S. 3

Rechenweg (abgeleitet): Abstand = (Grenze − anrechenbares Einkommen) / Grenze × 100; Satz aus der Tabelle (59 Stufen von 1,00 % bis 63,92 %, ab 60,01 % Abstand: 65 %); IPV je Person = Satz × Durchschnittsprämie der Region (Kinder mind. 80 %, junge Erw. in Ausbildung mind. 50 %); höchstens die Nettoprämie. Beispiel Einzelperson Region 1 (abgeleitet): Einkommen ≤ 14'796 → 65 % × 569 × 12 = CHF 4'438.20/Jahr; Einkommen knapp unter 37'000 → 1 % = CHF 68.28/Jahr; ab 37'000 nichts.

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Einkommensgrenze Einzelperson ohne Kind | CHF 37'000 | [2] art. 3, [1] |
| Einkommensgrenze Einzelperson mit Kind(ern) | CHF 43'400 + 14'000 je Kind (1 Kind: 57'400; 2: 71'400; 3: 85'400) | [2] art. 3, [1] |
| Einkommensgrenze Ehepaar / eingetragene Partnerschaft | CHF 65'000 + 14'000 je Kind (1 Kind: 79'000; 2: 93'000; 3: 107'000) | [2] art. 3, [1] |
| Ausschluss | Reineinkommen (Code 4.910) > CHF 150'000 oder steuerbares Vermögen (Code 7.910) > CHF 250'000; Veranlagung von Amtes wegen | [2] art. 4, [1] |
| Satzspanne | 1 % bis 65 % der Durchschnittsprämie, 60 Stufen | [2] Annexe 1, [1] |
| Durchschnittsprämie Region 1 (Saane/Sarine), Erwachsene | CHF 569 pro Monat (= 6'828/Jahr) | [1] Ziff. 8.1 |
| Region 1, junge Erwachsene 19–25 | CHF 415 pro Monat | [1] Ziff. 8.1 |
| Region 1, Kinder bis und mit 18 | CHF 136 pro Monat | [1] Ziff. 8.1 |
| Durchschnittsprämie Region 2 (Broye, Glâne, Gruyère, See/Lac, Sense/Singine, Vivisbach/Veveyse), Erwachsene | CHF 524 pro Monat (= 6'288/Jahr) | [1] Ziff. 8.1 |
| Region 2, junge Erwachsene 19–25 | CHF 386 pro Monat | [1] Ziff. 8.1 |
| Region 2, Kinder bis und mit 18 | CHF 124 pro Monat | [1] Ziff. 8.1 |
| Festlegung Durchschnittsprämie | 93 % des EDI-EL-Betrags, aufgerundet auf den Franken | [2] art. 6 al. 3 |
| Mindestanspruch | Kinder 80 %, junge Erw. in Ausbildung bis 25: 50 % | [2] art. 6 al. 2 |
| Vermögensanrechnung | 1/20 (5 %) des steuerbaren Vermögens | [2] art. 5, [1] |
| Quellenbesteuerte | 80 % des steuerbaren Bruttoeinkommens (Jahr x−2) + 1/20 des Vermögens | [2] art. 5 al. 2, [1] |
| Bemessung | Steuerperiode x−2 (für 2026: 2024) | [2] art. 5, [1] |

Plausibilitätsprobe (Mathematik, keine Quelle): 93 % × EDI-Jahreswert FR Region 1 (7'332 / 5'352 / 1'752, Quelle [5]) ÷ 12, aufgerundet = 569 / 415 / 136; Region 2 (6'756 / 4'968 / 1'596) = 524 / 386 / 124 — stimmt genau mit dem Mémento überein.

### Massgebendes Einkommen
> «Le revenu déterminant est donné par le revenu annuel net de l'avis de taxation du canton de Fribourg (code 4.910) de la période fiscale qui précède de deux ans l'année pour laquelle le droit à la réduction des primes est examiné (année x – 2 ans), auquel sont ajoutés: a) pour les personnes salariées ou rentières: 1. les primes et cotisations d'assurance (codes 4.110 à 4.140), 2. les intérêts passifs privés pour la part qui excède 30'000 francs (code 4.210), 3. les frais d'entretien d'immeubles privés pour la part qui excède 15'000 francs (code 4.310), 4. le vingtième (5 %) de la fortune imposable (code 7.910)» — ORP art. 5 al. 1, Quelle [2] (für Selbständige abweichende Liste in art. 5 al. 1 let. b)

Deutsche Fassung (amtlich, gleiche Quelle): «Als anrechenbares Einkommen gilt das Nettojahreseinkommen gemäss der Steuerveranlagung des Kantons Freiburg (Code 4.910) […] (Jahr x – 2 Jahre); das Einkommen wird erhöht […]» — VKP Art. 5 Abs. 1, Quelle [2]

### Abweichung zur App
App: maxIncome 48'000, subsidySingle 2'400, linearer Abbau. Belegt ist für eine alleinstehende Person ohne Kind eine Grenze von CHF 37'000 und ein Höchstbetrag von 65 % der regionalen Durchschnittsprämie (Region 1: CHF 4'438.20, Region 2: CHF 4'087.20 pro Jahr), der in 60 Stufen abnimmt. Die App-Grenze ist also zu hoch und der Höchstbetrag zu tief; der Wohnbezirk (Region) fehlt in der App.

### Offen / nicht gefunden
- Kein eigener Staatsratsbeschluss mit den Durchschnittsprämien 2026 in Franken gelesen; die Beträge stammen aus dem Mémento 2026 der ECAS und sind rechnerisch mit ORP art. 6 al. 3 und den EDI-Werten 2026 konsistent.
- Das Mémento trägt in der Fusszeile «06.2023/ECAS» (Vorlagenstand), im Titel und Inhalt aber 2026; Frist und Formular 2026 bestätigen das Jahr ([4]).
- ORP-Fassung stammt vom 09.10.2023 (in Kraft 01.01.2024); keine spätere Änderung in der BDLF verzeichnet — die Grenzen gelten also unverändert seit 2024.
- Deutschsprachige Fassung des Mémentos nicht geöffnet.

### Quellen
1. «Mémento concernant la réduction des primes d'assurance-maladie 2026», Caisse de compensation du canton de Fribourg (ECAS), 6 S., Fusszeile «06.2023/ECAS». https://assets.caisseavsfr.ch/Htdocs/Files/v/c24c23cead959f6952ac7c90174e13792ee122b03d8191e785de70ac0df833dd.pdf/memento_rpi_f_2026.pdf?download=1 — abgerufen 16.09.2026
2. RSF 842.1.13 Ordonnance concernant la réduction des primes d'assurance-maladie (ORP) / Verordnung über die Verbilligung der Krankenkassenprämien (VKP), Conseil d'Etat, du 08.11.2011, version en vigueur depuis le 01.01.2024 (adoption 09.10.2023), avec Annexe 1. https://bdlf.fr.ch/app/fr/texts_of_law/842.1.13 (PDF mit Anhang: https://bdlf.fr.ch/api/fr/versions/8445/pdf_file_with_annexes) — abgerufen 16.09.2026
3. RSF 842.1.1 Loi d'application de la loi fédérale sur l'assurance-maladie (LALAMal), du 24.11.1995. https://bdlf.fr.ch/app/fr/texts_of_law/842.1.1 — abgerufen 16.09.2026
4. «Demande de réduction des primes pour l'année 2026» (Formular, Frist 31.08.2026), ECAS. https://www.ecasfr.ch/Htdocs/Files/v/6141.pdf — abgerufen 16.09.2026; Übersichtsseite https://www.ecasfr.ch/fr/Assurances/Reduction-des-primes-d-assurance-maladie/Reduction-des-primes-d-assurance-maladie.html — abgerufen 16.09.2026
5. Verordnung des EDI über die Durchschnittsprämien der Krankenpflegeversicherung für die Berechnung der EL und ÜL, Anhang (Art. 3), Inkrafttreten 1. Januar 2026, Ziff. 2 (FR). https://www.bsv.admin.ch/dam/de/sd-web/juMQ1SfoExDq/DE%20Anhang%20(Art.%203)%20Durchschnittspr%C3%A4mien%202026.pdf — abgerufen 16.09.2026 (nur Plausibilitätsprobe)

### Nachprüfung 28.09.2026 (K31, Einbau in die App)

**An der Quelle nachgeprüft 28.09.2026**, alle Zahlen des Moduls `src/config/ipvFreiburg.js` heute gelesen:

| Quelle | Fassung | Weg | Gegenprobe |
|---|---|---|---|
| ORP RSF 842.1.13 mit Annexe 1 | «Version actuelle en vigueur depuis le 01.01.2024 (Date d'adoption: 09.10.2023)», Version 8445, `future_versions` leer | `https://bdlf.fr.ch/api/fr/versions/8445/pdf_file_with_annexes` → HTTP 200, 289'036 Bytes, 10 S.; Metadaten über `…/api/fr/texts_of_law/842.1.13` | `…/versions/9999999/…` → HTTP 404, 0 Bytes; `…/texts_of_law/842.1.99` → 404 |
| LALAMal RSF 842.1.1 | «Version actuelle en vigueur depuis le 01.01.2017», Version 6350, keine künftige | `…/api/fr/versions/6350/pdf_file` → 200 | wie oben |
| Mémento RPI 2026 (ECAS) | 6 S., Fusszeile «06.2023/ECAS» (Vorlage), Inhalt 2026 | Link auf der RPI-Seite der ECAS, 28.09.2026 unverändert; 194'767 Bytes | — |
| «Lissage des taux (60 paliers)» (ECAS) | ohne Datum | `assets.caisseavsfr.ch/…/6120.pdf/grille_lissage_des_taux_paliers_f.pdf` → 200 | — |
| EDI-Durchschnittsprämien 2026, Anhang | Inkrafttreten 1.1.2026 | BSV-PDF → 200 | 🛑 Dateiname ist Dekor: derselbe Pfad mit «2099» im Namen liefert dieselben 252'367 Bytes. Gemessen wird die ID: `…/zzZZ1SfoExDq/x.pdf` → 404 |
| BFS Amtliches Gemeindeverzeichnis | Stichtag 01.01.2026 | `agvchapp.bfs.admin.ch/api/communes/snapshot?date=01-01-2026` → 200, CSV | `…/snapshotX…` → 404 |

**Wortlaute, die der Code zitiert** (Originalsprache):

> «Ont droit à la réduction des primes les assuré-e-s ou les familles qui ont un revenu déterminant annuel inférieur à: a) 37'000 francs pour les personnes seules sans enfant; b) 43'400 francs pour les personnes seules avec un ou plusieurs enfants à charge; c) 65'000 francs pour les couples mariés et les partenaires enregistrés.» · «A ces montants s'ajoutent 14'000 francs par enfant à charge.» — ORP Art. 3 al. 1/2
>
> «Est considéré-e comme enfant à charge: a) un enfant mineur pour qui il existe une obligation d'entretien; b) une jeune personne adulte en formation … jusqu'à l'année de ses 25 ans …» — ORP Art. 3 al. 3
>
> «N'ont pas droit à la réduction des primes: a) les assuré e s ou les familles dont le revenu net (code 4.910) excède 150'000 francs ou dont la fortune imposable (code 7.910) excède 250'000 francs; b) les personnes faisant l'objet d'une taxation fiscale d'office.» — ORP Art. 4 al. 1
>
> «Pour les enfants, le taux de la réduction s'élève au minimum à 80 % de la prime moyenne régionale …» · «Le montant de la prime moyenne pris en compte équivaut à 93 % de celui qui est fixé par le Département fédéral de l'intérieur … arrondi au franc supérieur.» · «La réduction ne peut pas dépasser 100 % de la prime nette due par l'assuré-e pour l'assurance obligatoire des soins.» — ORP Art. 6 al. 2–4
>
> «La demande de réduction des primes doit être présentée au plus tard le 31 août de l'année en cours … Celle-ci n'entre pas en matière sur les demandes présentées après cette échéance.» — ORP Art. 2 al. 1; Ausnahmen al. 2 (aide sociale matérielle, arrivée de l'étranger, suppression des PC)
>
> «Le droit à la réduction naît … au plus tôt le premier jour du mois du dépôt de la demande» — ORP Art. 7a
>
> «Ont droit à une réduction minimale de 1% les assurés qui ont un revenu déterminant de moins de 1.03% inférieur à la limite légale applicable» — Mémento Ziff. 8

**Stufentabelle:** Annexe 1 der ORP, Mémento Ziff. 12.1 und die «Lissage des taux» der ECAS sind
zeichengleich (maschinell verglichen: je 59 Zeilen «de … jusqu'à …» + «de 60,01 % ou plus 65,00 %»).
Der Test `ipvFreiburg.test.js` trägt den Wortlaut und hält die Konstante dagegen.

**Säule 3a:** ORP Art. 5 al. 1 lit. a Ziff. 1 rechnet «les primes et cotisations d'assurance
(codes 4.110 à 4.140)» wieder auf. Code 4.130 ist in der Freiburger Steuererklärung «Formes
reconnues de prévoyance individuelle liée (3e pilier a)» — gelesen in den «Instructions générales»
des Service cantonal des contributions, **Ausgabe Januar 2022 (Steuerjahr 2021)**, abgelegt bei der
Stadt Freiburg: <https://www.ville-fribourg.ch/sites/default/files/2022-05/instructions-generales-concernant-la-declaration-d-impots_1.pdf>
— abgerufen 28.09.2026, HTTP 200, 1'047'979 Bytes, Wortlaut S. 23–24 «Code 4.130 Formes reconnues de
prévoyance individuelle liée (3e pilier a)». (Volle Adresse nachgetragen nach der Fachprüfung, K3.)
Eine neuere Ausgabe auf fr.ch war am 28.09.2026 nicht auffindbar (der gefundene Link lieferte 404).
Die Codes sind seit der ORP 2011 dieselben. Folge: Regel `SAEULE_3A.voll` (die 3a steckt im
Nettoeinkommen der App schon, kein Zuschlag).

**Prämienregionen gegen die Bezirke:** Das Mémento definiert Region 1 als «district de la Sarine»,
Region 2 als die sechs übrigen Bezirke. Gegen das BFS-Gemeindeverzeichnis 01.01.2026 (119
Gemeinden): alle 25 Saane-Gemeinden stehen in den BAG-Daten der App in Region 1, alle übrigen in
Region 2 — bis auf **Fétigny-Ménières (BFS 2056)**, Fusion auf 2026, die in den BAG-Daten noch
fehlt (dort noch Fétigny 2016 und Ménières 2027, beide Region 2). Das Modul ordnet 2056 ausdrücklich
Region 2 zu (Bezirk Broye). «Staatswald Galm» (BFS 2391, gemeindefrei) hat keine Region → keine Zahl.

**Durchschnittsprämien 2026** (Mémento Ziff. 8.1) nachgerechnet nach ORP Art. 6 al. 3: 93 % × EDI
÷ 12, aufgerundet — 7'332 → 569, 5'352 → 415, 1'752 → 136, 6'756 → 524, 4'968 → 386, 1'596 → 124.
Alle sechs stimmen. ⟨korrigiert 28.09.2026: oben steht «Kein eigener Staatsratsbeschluss … gelesen»
— bleibt richtig; die Beträge folgen aber aus der ORP selbst, nicht nur aus dem Mémento.⟩

**Prüfstein (amtliches Beispiel, Mémento Ziff. 8):** Ehepaar + 2 Kinder, Grenze 93'000, massgebend
62'000 → Abstand 33.33 % → Eltern 35.71 %, Kinder 80 %. Der Test rechnet jede dieser Zahlen nach.
Das Beispiel nennt **keine Frankenbeträge**; die Frankenwerte im Test sind eigene Rechnung.
Handrechnungen im Test: Einzelperson Region 1, 20'000 → 45.95 % → 49,81 % × 569 × 12 = 3'401.03;
Einkommen 0 → 65 % → 4'438.20 (Region 2: 4'087.20); 1 Kind, 40'000 → Grenze 57'400 → 30.31 % →
32,46 % + Kind 80 % × 136 × 12.

**Gewählt, nicht belegt** (Fragen an die ECAS, `FRAGEN-AN-DIE-AEMTER.md` § 12 — zuerst als 8, dann 9 notiert): Rundung des
Abstands auf Hundertstel (kaufmännisch) · unter 0,005 % Abstand gilt 1 % (Mémento-Text) · Rundung
des Betrags (Jahressumme auf Franken) · Kinder, die im Anspruchsjahr 18 werden: keine Zahl ·
Alter mangels Stichtag (`ERWACHSEN.mangelsStichtag`).

**Bewusst nicht gebaut:** Paare/Konkubinat/mehrere Erwachsene · eigene Anträge von 19- bis
25-Jährigen und junge Erwachsene in Ausbildung als Kind (Mindestsatz 50 %) · Kinder ab 18 ·
Quellenbesteuerte (Art. 5 al. 2: 80 % Brutto) · amtlich Veranlagte · Selbständige (Art. 5 al. 1
lit. b) · Zuzug (al. 8) · Neuberechnung bei 30 % Abweichung (al. 7, steht im Vorbehalt) ·
EL/Sozialhilfe · Schuldzinsen > 30'000 und Liegenschaftsunterhalt > 15'000.
Kein Mindestbetrag (in ORP, LALAMal und Mémento keiner gefunden).

**Frist in der App:** Nach dem 31. August des Anspruchsjahres setzt das Modul
`anmeldefristVorbei` — Budget, KK-Last-Karte und Prämien-Beleg ziehen dann nichts ab, mit einem
Freiburger Hinweis (`ipv.frFristNichtAbgezogen`), nicht dem Luzerner.

**2027:** Mémento 2027 am 28.09.2026 auf der ECAS-Seite nicht publiziert; ORP ohne künftige Version.
Ab 01.01.2027 zeigt die App für FR keine Zahl (`jahrVorbei`).

### Nachtrag nach der Fachprüfung #472 (28.09.2026, swiss-precision-pruefer: «mergen», jede Zahl bestätigt)

- **W4 Erwachsen:** ~~«Stichtag fürs Alter: weder ORP noch Mémento nennen einen» (`mangelsStichtag`)~~ ⟨korrigiert⟩
  ORP Art. 3 al. 3 lit. b/c «jeune personne adulte … jusqu'à l'année de ses 25 ans» und Mémento Ziff. 8.1
  «jeune adulte âgé de 19 à 25 ans» sind eine Jahrgangsregel → `ERWACHSEN.imAnspruchsjahr` (Jahrgang 2000
  ist 2026 erwachsen), belegt, eingetragen in `kantonsModell.js`.
- **W3:** Kinder ab 18 im Anspruchsjahr → eigener Grund `offenGrund.kindVolljaehrig` statt `haushalt`.
- **W1:** «Kein Anspruch» sagt jetzt, in welche Richtung die Näherung irrt (Einkommen eher zu hoch, weil
  die Veranlagung Abzüge abzieht, die der App fehlen — ORP Art. 5 al. 1) und empfiehlt nahe der Grenze
  die Prüfung (Klippe bei Familien: 1 Kind knapp unter 57'400 → 1'373.88, darüber 0).
- **W2/K5:** Der Frist-Text nennt fürs Folgejahr den Beginn frühestens im Antragsmonat (Art. 7a, Mémento
  Ziff. 4), die Ausnahmen nur für Ereignisse **nach** dem 31. August (Art. 2 al. 2 «après cette
  échéance») und die zweite Gruppe von Amtes wegen (Antrag im Vorjahr, Entscheid ausstehend, Ziff. 7).
- **W5 (Ruling):** Der Frist-Hinweis wird an EINER Stelle gewählt (`fristHinweisKey`, data/ipvAbzug.js):
  eigener Schlüssel des Kantons → Luzerner Text nur für LU → sonst neutral (`ipv.fristNichtAbgezogen`,
  `budget.ipvHintFristVorbei`). Wächter: jedes `config/ipv*.js` ausser LU, das `anmeldefristVorbei`
  setzt, muss `fristNichtAbgezogenKey` setzen.
- **K2:** Zitat Art. 2 al. 1 auf den ORP-Wortlaut («Celle-ci n'entre pas en matière …») korrigiert.
- **K4:** im Modulkopf benannt: Vermögen ohne Schulden (nach unten), 3a bei Selbständigen (nach unten),
  im Jahr geborene Kinder ganzjährig (nach oben, selten).
- **K7** (Anzeige «Max. Einkommen» meint das massgebende Einkommen, nicht den Lohn): gemeinsamer Text
  `premium.maxIncome` aller Kantone — nicht in diesem PR geändert, als Hinweis an die Koordination.

---

## SO — Solothurn

**Beurteilung:** teilweise — **in der App gebaut 28.09.2026 (K31), zeigt bewusst keinen Betrag**, siehe «Nachprüfung 28.09.2026» unten
**Modell (kurz):** Richtprämie (Durchschnittsprämie −30 %) minus Eigenanteil 10–16 % des massgebenden Einkommens (linear), Grenze MGE 74'000; Kinder ≥80 %, junge Erw. ≥50 % bis 74'000
**Zuständig / Weg:** Ausgleichskasse Solothurn (AKSO); Antragsformular wird ab Januar 2026 an voraussichtlich Berechtigte versandt (aus Steuerdaten), Rücksendung innert 30 Tagen, sonst verwirkt; Quellenbesteuerte: Antrag bis 31.12. des Anspruchsjahres
**Gültigkeit:** 2026 definitiv (Parameter-Verfügung Departement des Innern vom 27.01.2026)

### Rechenmodell
> «Personen, deren Aufwendungen für die Prämien der obligatorischen Krankenpflegeversicherung den vom Regierungsrat festgelegten Prozentsatz des massgebenden Einkommens übersteigen, haben Anspruch auf Beiträge zur Prämienverbilligung» — § 87 Abs. 1 SG, Quelle [3]

> «Anspruch auf Prämienverbilligung hat, wer über ein massgebendes Einkommen von 0 bis 84'000 Franken verfügt. Die prozentualen Eigenanteile werden abhängig von der Höhe des massgebenden Einkommens im Rahmen von 6 bis 12% linear festgelegt.» — § 70 Abs. 1 SV, Quelle [2] (das Departement kann Grenzwert um +/- 12'000 Fr. und Eigenanteile um +/- 4 % verändern, § 70 Abs. 2 SV)

> «Die anrechenbare Prämie entspricht für Kinder (bis zum vollendeten 18. Altersjahr), für junge Erwachsene (bis zum vollendeten 25. Altersjahr) und für ältere Versicherte (Erwachsene) je der kantonalen Durchschnittsprämie der obligatorischen Krankenversicherung minus 10%. Das Departement kann den Abschlag von 10% nach Massgabe der verfügbaren Mittel um +/- 20% verändern.» — § 68 Abs. 1 SV, Quelle [2]

> «Kindern werden die anrechenbaren Prämien bis zu einem massgebenden Einkommen von 84'000 Franken um mindestens 80% verbilligt, jungen Erwachsenen um mindestens 50%.» — § 70 Abs. 4 SV, Quelle [2]

> «Personen, die gemeinsam besteuert werden, haben einen Gesamtanspruch auf Prämienverbilligung.» — § 87 Abs. 2 SG, Quelle [3]

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Anteil des satzbestimmenden Vermögens im MGE | «50%» | [1] |
| Eigenanteile in % des massgebenden Einkommens | «10% bis 16%» | [1] |
| Einkommensgrenzwert Erwachsene | «74'000.- Franken» | [1] |
| Grenzwert 80 %-Verbilligung Kinder / 50 %-Verbilligung junge Erwachsene | «74'000.- Franken» | [1] |
| Auszahlungslimite pro erwachsene Person (darunter keine Auszahlung) | «240.- Franken» (pro Anspruchsjahr, § 70 Abs. 3 SV) | [1], [2] |
| Richtprämie Erwachsene | «422.- Franken (Durchschnittsprämie 602.- Franken)» | [1] |
| Richtprämie junge Erwachsene | «305.- Franken (Durchschnittsprämie 435.- Franken)» | [1] |
| Richtprämie Kinder | «98.- Franken (Durchschnittsprämie 139.- Franken)» | [1] |
| Stichtag Verhältnisse | «am 1. Januar des Anspruchsjahres» | [3] |
| Junge Erwachsene auf Antrag der Eltern | Jahrgänge 2001–2007, in Ausbildung am 1.1.2026, Sozialabzug Ziffer 630 | [4] |

Rechnerischer Hinweis (keine Quellenangabe, eigene Nachrechnung): 602 × 0,70 = 421,4 → 422; 435 × 0,70 = 304,5 → 305; 139 × 0,70 = 97,3 → 98. Der Abschlag 2026 beträgt demnach 30 % (10 % + 20 % nach § 68 SV). Die Beträge 422/305/98 sind der Grössenordnung nach **Monatsprämien**; die Verfügung nennt die Periode aber nicht ausdrücklich.

### Massgebendes Einkommen
> «Das massgebende Einkommen basiert auf Steuerwerten der letzten rechtskräftigen Steuerveranlagung nach kantonalem Steuergesetz und besteht aus einem korrigierten satzbestimmenden Einkommen und einem Anteil des satzbestimmenden Vermögens.» — § 89 Abs. 1 SG, Quelle [3]

> «Das für die Anspruchsberechnung massgebende Einkommen entspricht dem satzbestimmenden Einkommen der Steuerveranlagung unter Berücksichtigung der folgenden Einkommensvariablen: a) Aufrechnung der Pension zu 100%; b) Ausschluss von Kapitalabfindungen für wiederkehrende Leistungen; c) Aufrechnung von Geschäftsverlusten aus Vorjahren; d) Aufrechnung freiwilliger Zuwendungen; e) Aufrechnung der Beiträge an Einrichtungen der gebundenen Selbstvorsorge (Säule 3a) […]; f) Aufrechnung des Abzuges für Liegenschaftskosten; g) Anrechnung von 20% - 50% des satzbestimmenden Vermögens.» — § 69 Abs. 1 SV, Quelle [2] (2026: 50 %, Quelle [1])

Sonderfälle: EL-Beziehende erhalten die EDI-Durchschnittsprämie (in der EL enthalten); Sozialhilfebeziehende die effektive Grundversicherungsprämie, «maximal jedoch in der Höhe der kantonalen Richtprämie» (§ 71 Abs. 2–3 SV, Quelle [2]; erstmals für 2026, Quelle [5]). Ermessensveranlagte haben keinen Anspruch (§ 89 Abs. 3 SG, [3]).

### Abweichung zur App
Die App führt `maxIncome` 48'000 und `subsidySingle` 2'400 mit linearem Abbau; belegt ist ein Grenzwert von 74'000 (massgebendes Einkommen inkl. 50 % des satzbestimmenden Vermögens) und ein Modell «Richtprämie minus Eigenanteil 10–16 % des MGE», nicht ein linearer Abbau eines Festbetrags.

### Offen / nicht gefunden
- Ankerpunkte der linearen Eigenanteil-Skala (vermutlich 10 % bei MGE 0 bis 16 % bei 74'000) sind nicht wörtlich publiziert — nur «10% bis 16%» und «linear».
- ~~Periode der Richtprämien (Monat/Jahr) nicht ausdrücklich genannt; Grössenordnung spricht für Monat.~~ ⟨geklärt 28.09.2026: Monat — Botschaft SGB 0226/2025, «monatlichen Durchschnittsprämien 2026», siehe Nachprüfung unten⟩
- Genaue Rechenformel (Summe der Richtprämien des Haushalts × 12 minus Eigenanteil × MGE? Reihenfolge Kinder/junge Erwachsene) nicht wörtlich publiziert. Der AKSO-Online-Rechner (provisorische Berechnung) zeigt nur die Eingabemaske, keine Formel.
- Keine eigene Vermögensgrenze gefunden; Vermögen wirkt über den 50 %-Anteil im MGE.

### Quellen
1. Parameter für die Prämienverbilligung 2026, Vorgaben vom 27. Januar 2026, Departement des Innern Kanton Solothurn, Stand 27.01.2026. https://www.akso.ch/uploads/PDF-Formulare-AKSO/IPV/2026-01-27-Verfuegung-Parameter-Individuelle-Praemie.pdf — abgerufen 16.09.2026
2. Sozialverordnung (SV), BGS 831.2, §§ 68–71, Kanton Solothurn, Stand 01.04.2026. https://bgs.so.ch/api/de/versions/5624/pdf_file (Eintrag: https://bgs.so.ch/app/de/texts_of_law/831.2) — abgerufen 16.09.2026
3. Sozialgesetz (SG), BGS 831.1, §§ 86–91, Kanton Solothurn, Fassung in Kraft seit 01.09.2026. https://bgs.so.ch/api/de/versions/5665/pdf_file (Eintrag: https://bgs.so.ch/app/de/texts_of_law/831.1) — abgerufen 16.09.2026
4. Merkblatt Individuelle Prämienverbilligung (IPV) 2026, Ausgleichskasse des Kantons Solothurn, ohne Datum (2026). https://www.akso.ch/uploads/PDF-Formulare-AKSO/IPV/Merkblatt-IPV-2026.pdf und Seite https://www.akso.ch/dienstleistungen/praemienverbilligung-ipv — abgerufen 16.09.2026
5. Medienmitteilung «Anpassungen bei der individuellen Prämienverbilligung», Staatskanzlei Kanton Solothurn, 27.05.2025. https://so.ch/verwaltung/staatskanzlei/medien/medienmitteilung/news/anpassungen-bei-der-individuellen-praemienverbilligung/ — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App)

Alle Quellen an diesem Tag neu abgerufen, jede mit Gegenprobe.

| Adresse | echt | erfunden |
|---|---|---|
| `https://www.akso.ch/uploads/PDF-Formulare-AKSO/IPV/2026-01-27-Verfuegung-Parameter-Individuelle-Praemie.pdf` | 200, 79'771 B, PDF | `…/2099-01-27-Verfuegung-…pdf` → **404** |
| `https://bgs.so.ch/api/de/texts_of_law/831.2/show_as_json` (SV) · `…/831.1/…` (SG) | 200, 504'482 B · 200, 1'064'584 B | `…/831.29/…` → **404**, 0 B |
| `https://bgs.so.ch/api/de/versions/5624/pdf_file` (SV) · `…/5665/pdf_file` (SG) | 200, 1'499'179 B · 200, 3'048'634 B | `…/versions/999999/pdf_file` → **404**, 0 B |
| `https://www.akso.ch/uploads/PDF-Formulare-AKSO/IPV/Merkblatt-IPV-2026.pdf` | 200, 24'985 B (erstellt 18.12.2025) | `…Merkblatt-IPV-2099.pdf` → **404** |
| `https://www.akso.ch/dienstleistungen/praemienverbilligung-ipv` | 200 | `…-ipvxyz` → **404** |
| `https://so.ch/fileadmin/internet/pd/PD-Downloadcenter/Geschaefte/2025/2025-226_SGB-praemienverbilligung/0226-2025.pdf` (Botschaft SGB 0226/2025) | 200, 107'682 B (erstellt 28.10.2025) | — (über die Suche gefunden, nicht abgeleitet) |

**Fassungen:** SV BGS 831.2 «Aktuelle Version in Kraft seit: 01.04.2026 (Beschlussdatum: 26.01.2026)»,
keine künftige Version. SG BGS 831.1 «in Kraft seit: 01.09.2026 bis: 31.12.2026 (Beschlussdatum:
05.05.2026)», **eine künftige Version** erfasst (ab 2027, nicht ausgewertet). Parameter-Verfügung DDI
«Vorgaben vom 27. Januar 2026». Werte 2027: keine gefunden.

**Die Einheit der Richtprämien — geklärt.** Botschaft des Regierungsrates SGB 0226/2025 (RRB Nr.
2025/1755, 28.10.2025), Ziff. 2, Tabelle 1: «Die monatlichen Durchschnittsprämien 2026 präsentieren
sich für den Kanton Solothurn wie folgt: … Erwachsene 602.00 · Junge Erwachsene 435.00 · Kinder
139.00», und Ziff. 4.3: «Der Abschlag wird auf 30% festgelegt.» Die Verfügung nennt dieselben
Durchschnittsprämien neben den Richtprämien → **422 / 305 / 98 sind Monatsbeträge** (602 × 70 % =
421.40, 435 × 70 % = 304.50, 139 × 70 % = 97.30, je aufgerundet). ⟨Am 16.09. offen: «Periode … nicht
ausdrücklich genannt; Grössenordnung spricht für Monat».⟩

**Die Eckpunkte der Eigenanteil-Skala — weiterhin nicht publiziert.** Verfügung Ziff. 2: «Eigenanteile
in % des massgebenden Einkommens: 10% bis 16%.» § 70 Abs. 1 SV: «Anspruch auf Prämienverbilligung hat,
wer über ein massgebendes Einkommen von 0 bis 84'000 Franken verfügt. Die prozentualen Eigenanteile
werden abhängig von der Höhe des massgebenden Einkommens im Rahmen von 6 bis 12% linear festgelegt.»
Dass 10 % bei 0 und 16 % beim Grenzwert 74'000 gelten, liegt nahe, steht aber nirgends. Auch die
Botschaft nennt nur «Eigenanteil: 9%-15%» (provisorisch, vor der Verfügung). Der Online-Rechner der
AKSO rechnet serverseitig (`formcheck`) — **nicht** gefüttert. Ein amtliches Berechnungsbeispiel gibt
es nicht.

**Weitere Wortlaute:**
> § 69 Abs. 1 lit. e SV: «Aufrechnung der Beiträge an Einrichtungen der gebundenen Selbstvorsorge (Säule 3a) maximal bis zur Höhe des zulässigen Höchstabzuges gemäss Art. 7 Absatz 1 Buchstabe a der Verordnung über die steuerliche Abzugsberechtigung für Beiträge an anerkannte Vorsorgeformen (BVV 3)» — ⟨am 16.09. mit «[…]» gekürzt; der Deckel steht im Wortlaut⟩. In der App: Regel `bisBundesMaximum` wie BE (in `kantonsModell.js` um SO ergänzt).

> § 70 Abs. 3 SV: «Prämienverbilligungsbeiträge unter 240 Franken pro Anspruchsjahr und erwachsener anspruchsberechtigter Person werden nicht ausbezahlt.»

> § 87 Abs. 2/3 SG: Gesamtanspruch gemeinsam Besteuerter; «Massgebend sind die persönlichen und familiären Verhältnisse am 1. Januar des Anspruchsjahres.» · § 89 Abs. 3: «Personen, welche nach Ermessen steuerlich veranlagt werden, haben keinen Anspruch auf Prämienverbilligung.» · § 90 Abs. 2: bei wesentlich abweichendem späterem Einkommen «Antrag auf Nachvergütung … oder von Amtes wegen eine Rückerstattung».

> Merkblatt 2026: Antrag «innerhalb von 30 Tagen ab Zustellung», sonst verwirkt; junge Erwachsene «Jahrgänge 2001 - 2007»; «Die Auszahlung der IPV erfolgt rückwirkend per 1. Januar direkt an Ihre Krankenkasse»; «Ist die Prämienverbilligung höher als die tatsächlich geschuldete Krankenkassenprämie, wird nur die effektive Prämie verbilligt.»

Quellenbesteuerte (nicht gebaut): Merkblatt QS 2026 (April 2026): massgebend 75 % des Bruttoeinkommens,
«Maximal bezugsberechtigtes Bruttoeinkommen: eine erwachsene Person CHF 50'666.00». Das entspräche
einem massgebenden Einkommen von rund 38'000 — ein Hinweis, dass der Anspruch für Alleinstehende weit
unter 74'000 endet, aber kein Beleg für die Skala (eigenes Reglement BGS 832.215 von 2002).

**Was die App daraus macht (`src/config/ipvSolothurn.js`):** keine Zahl (`soSkalaUnklar`), ausser
«kein Anspruch», wo er für jeden Satz zwischen 10 und 16 % gilt: ohne Kinder ab massgebendem
Einkommen 50'640 (422 × 12 / 10 %), immer über 74'000. `maxIncome` null (74'000 ist nicht die Grenze,
bis zu der ein Betrag besteht). Für die 3a im Band 7'056–7'258 zählt die Untergrenze des Einkommens.

**Bewusst nicht gebaut:** Paare und Konkubinat mit Kindern · junge Erwachsene · Quellenbesteuerte,
EL, Sozialhilfe, Härtefälle, Ermessensveranlagte · Pension/Kapitalabfindungen/Geschäftsverluste/
Zuwendungen/Liegenschaftskosten (§ 69 lit. a–d, f SV) · Werte 2027 (SG hat eine künftige Fassung).

**Offen (FRAGEN-AN-DIE-AEMTER.md, Abschnitt 19):** Eckpunkte der linearen Skala · Rundung der
Richtprämie (aufgerundet?) · wie die Auszahlungslimite bei Kindern wirkt · ein Berechnungsbeispiel.

**Fachprüfung #481 (28.09.2026 abends) — Fixrunde 1:**
- 🛑 B1: Das Vermögen zählt jetzt zu 50 % **nach den Sozialabzügen** — SG § 89 Abs. 2 lit. a «Anteil des
  steuerbaren Vermögens»; Steuergesetz BGS 614.11 («Aktuelle Version in Kraft seit: 01.01.2025
  (Beschlussdatum: 03.09.2024)», `bgs.so.ch/api/de/versions/5504/pdf_file` 200, Gegenprobe `…/614.119/…`
  → 404), § 71 Abs. 1: «a) 100’000 Franken für in ungetrennter Ehe lebende Steuerpflichtige sowie für
  verwitwete, getrennt lebende, geschiedene und ledige Steuerpflichtige, die allein mit Kindern
  zusammenleben …; b) 60'000 Franken für die andern Steuerpflichtigen; c) 20'000 Franken für jedes Kind …»;
  Abs. 2: verdoppelt für AHV/IV-Rentenberechtigte «mit ungenügendem Reineinkommen und einem Reinvermögen von
  nicht mehr als 200’000 Franken». Die App nimmt für die Untergrenze die Verdoppelung an, sobald eine AHV/IV-
  Rente erfasst ist, und zieht erfasste Schulden (Kreditkarte, Darlehen) ab. ~~50 % der erfassten
  Brutto-Posten~~ ⟨korrigiert: falsches «kein Anspruch» für Rentnerin 30'000 + 45'000 Erspartes, Lohn
  2'500/Mt + 45'000, Alleinerziehende 5'000/Mt + Kind + 30'000⟩.
- ⚠️ W1: `soKeinAnspruch` sagt, dass die Ausgleichskasse mit dem satzbestimmenden Einkommen nach Abzügen
  rechnet (meist tiefer) und verweist auf den Online-Rechner. Bei erfassten **bezahlten Unterhaltsbeiträgen**
  (`alimentePaid`) sagt die App nie «kein Anspruch» — sie sind abziehbar, im Rahmen der App aber noch nicht
  abgezogen (Rahmen-Befund, alle Kantone).
- ⚠️ W2: SV § 75 Abs. 2 (Wortlaut an der Quelle, Versions-PDF 5624): «Versicherte, die kein
  Antragsformular erhalten haben … können bei der Ausgleichskasse bis spätestens am 31. Juli des
  Anspruchsjahres ein entsprechendes Gesuch stellen. Bei Fristversäumnis verwirkt der Anspruch … Vorbehalten
  bleiben … Personen, die per 31. Juli des Anspruchsjahres noch keine rechtskräftige Steuerveranlagung
  erhalten haben.» Abs. 3: Formular «innert 30 Tagen seit Zustellung». Quellenbesteuerte: Merkblatt QS 2026
  «Die letzte Frist für den Bezug des Antrags ist der 31. Dezember des Anspruchsjahres». Neuer Grund
  `soSkalaUnklarFristVorbei` ab 1. August; `anmeldefristVorbei` am «kein Anspruch»-Ergebnis.
- Rechner-Seite der AKSO (gelesen 28.09.2026): «Zahlen aus der Steuerperiode 2024», Felder «Total
  satzbestimmendes Einkommen (Steuerveranlagung 2024, Ziffer 690)» und «… Vermögen (… Ziffer 990)» —
  Beleg für das Bemessungsjahr (K4) und für den Text (K2). Die Rundung der Richtprämien ist als
  Plausibilitätsprobe benannt, nicht als Regel (K1).

---

## BS — Basel-Stadt

**Beurteilung:** abbildbar
**Modell (kurz):** Stufentabelle: 22 Beitragsgruppen nach massgeblichem Haushaltseinkommen und Haushaltsgrösse (1–8 Pers.), fester Monatsbeitrag je Person (Erwachsene / junge Erw. / Kinder), Zuschlag bei alternativem Versicherungsmodell (AVM)
**Zuständig / Weg:** Amt für Sozialbeiträge (ASB), Prämienverbilligung; **Antrag** mit Unterlagen nötig, keine Frist, Anspruch «ab dem Monat nach der Antragstellung» (Zuzug aus dem Ausland: Antrag innert 3 Monaten → ab Versicherungsbeginn)
**Gültigkeit:** 2026 definitiv (Anhang 2 KVO, Fassung RRB 21.10.2025, in Kraft 01.01.2026)

### Rechenmodell
> «Beiträge an die Krankenversicherungsprämien werden nur gewährt, wenn das massgebliche Einkommen der Haushaltseinheit gemäss § 6 Abs. 2 lit. d SoHaG die gemäss § 11 Abs. 2 SoHaV berechnete Leistungsgrenze nicht übersteigt. Bis zu einer Haushaltseinheit von acht Personen können die Leistungsgrenzen der unten stehenden Tabelle T 1 entnommen werden. Für Haushaltseinheiten von neun und mehr Personen erhöhen sich die Leistungsgrenzen […] um Fr. 4'000 pro Person.» — § 22 Abs. 1 KVO, Quelle [1]

> «Die Prämiengruppe sowie die Höhe der jeweiligen Beiträge an die Krankenversicherungsprämien ergeben sich, ausgehend vom jeweils massgeblichen Einkommen gemäss § 6 Abs. 2 lit. d SoHaG und unter Anwendung von § 21 dieser Verordnung, aus den unten stehenden Tabellen T 2, T 3 und T 4. Die maximale Höhe der Beiträge an die Krankenversicherungsprämien entspricht höchstens der im konkreten Fall tatsächlich geschuldeten Prämie» — § 22 Abs. 2 KVO, Quelle [1]

> «Anspruchsberechtigte Personen, die in einer besonderen Versicherungsform gemäss Art. 62 Abs. 1 KVG versichert sind, erhalten einen Zuschlag zum monatlichen Beitrag an die Krankenversicherungsprämien.» — § 21 Abs. 1bis KVO, Quelle [1]

Lesart der Tabelle (belegt durch das amtliche Berechnungsbeispiel [3]): Die T1-Werte sind **Obergrenzen** der jeweiligen Gruppe. Beispiel: «4-Personenhaushalt · Massgebliches Einkommen: 62'000.- · Einkommensgruppe: 5» (Gruppe 4 endet bei 61'000, Gruppe 5 bei 63'000). «Monatlicher Beitrag ohne AVM: 2 erwachsene Personen: 2 x 325.-, junge erwachsene Person: 247.-, Kind: 124.-» — Quelle [3]

### Zahlen 2026
Leistungsgrenzen (T1, massgebliches Einkommen in Fr. pro Jahr, Obergrenze der Gruppe) und Beiträge in Fr. **pro Monat** (T3 ohne AVM / T4 mit AVM) — Quelle [2] (Anhang 2 KVO, «Fassung vom 21. Oktober 2025»), abgeglichen mit [3] und [4]:

| Gr. | 1 P | 2 P | 3 P | 4 P | 5 P | 6 P | 7 P | 8 P | Kind | Junge Erw. | Erw. | Kind AVM | Junge Erw. AVM | Erw. AVM |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 | 23'125 | 37'000 | 47'000 | 55'000 | 61'000 | 65'000 | 69'000 | 73'000 | 157 | 329 | 444 | 163 | 335 | 474 |
| 02 | 24'375 | 39'000 | 49'000 | 57'000 | 63'000 | 67'000 | 71'000 | 75'000 | 146 | 308 | 415 | 152 | 314 | 445 |
| 03 | 25'625 | 41'000 | 51'000 | 59'000 | 65'000 | 69'000 | 73'000 | 77'000 | 137 | 289 | 385 | 143 | 295 | 415 |
| 04 | 26'875 | 43'000 | 53'000 | 61'000 | 67'000 | 71'000 | 75'000 | 79'000 | 129 | 266 | 352 | 135 | 272 | 382 |
| 05 | 28'125 | 45'000 | 55'000 | 63'000 | 69'000 | 73'000 | 77'000 | 81'000 | 124 | 247 | 325 | 130 | 253 | 355 |
| 06 | 29'375 | 47'000 | 57'000 | 65'000 | 71'000 | 75'000 | 79'000 | 83'000 | 124 | 232 | 296 | 130 | 238 | 326 |
| 07 | 30'625 | 49'000 | 59'000 | 67'000 | 73'000 | 77'000 | 81'000 | 85'000 | 124 | 229 | 266 | 130 | 235 | 296 |
| 08 | 31'875 | 51'000 | 61'000 | 69'000 | 75'000 | 79'000 | 83'000 | 87'000 | 124 | 229 | 237 | 130 | 235 | 267 |
| 09 | 33'125 | 53'000 | 63'000 | 71'000 | 77'000 | 81'000 | 85'000 | 89'000 | 124 | 229 | 210 | 130 | 235 | **240** ⚠️ |
| 10 | 34'375 | 55'000 | 65'000 | 73'000 | 79'000 | 83'000 | 87'000 | 91'000 | 124 | 229 | 179 | 130 | 235 | 209 |
| 11 | 35'625 | 57'000 | 67'000 | 75'000 | 81'000 | 85'000 | 89'000 | 93'000 | 124 | 229 | 148 | 130 | 235 | 178 |
| 12 | 36'875 | 59'000 | 69'000 | 77'000 | 83'000 | 87'000 | 91'000 | 95'000 | 124 | 229 | 118 | 130 | 235 | 148 |
| 13 | 38'125 | 61'000 | 71'000 | 79'000 | 85'000 | 89'000 | 93'000 | 97'000 | 124 | 229 | 91 | 130 | 235 | 121 |
| 14 | 39'375 | 63'000 | 73'000 | 81'000 | 87'000 | 91'000 | 95'000 | 99'000 | 124 | 229 | 61 | 130 | 235 | 91 |
| 15 | 40'625 | 65'000 | 75'000 | 83'000 | 89'000 | 93'000 | 97'000 | 101'000 | 124 | 229 | 43 | 130 | 235 | 73 |
| 16 | 41'875 | 67'000 | 77'000 | 85'000 | 91'000 | 95'000 | 99'000 | 103'000 | 124 | 229 | 37 | 130 | 235 | 67 |
| 17 | 43'125 | 69'000 | 79'000 | 87'000 | 93'000 | 97'000 | 101'000 | 105'000 | 124 | 229 | 33 | 130 | 235 | 63 |
| 18 | 44'375 | 71'000 | 81'000 | 89'000 | 95'000 | 99'000 | 103'000 | 107'000 | 124 | 229 | 30 | 130 | 235 | 60 |
| 19 | 45'625 | 73'000 | 83'000 | 91'000 | 97'000 | 101'000 | 105'000 | 109'000 | 124 | 229 | 26 | 130 | 235 | 56 |
| 20 | 46'875 | 75'000 | 85'000 | 93'000 | 99'000 | 103'000 | 107'000 | 111'000 | 124 | 229 | 23 | 130 | 235 | 53 |
| 21 | 48'125 | 77'000 | 87'000 | 95'000 | 101'000 | 105'000 | 109'000 | 113'000 | 124 | 229 | 20 | 130 | 235 | 50 |
| 22 | 49'375 | 79'000 | 89'000 | 97'000 | 103'000 | 107'000 | 111'000 | 115'000 | 124 | 229 | 17 | 124 | 229 | 26 |

| Grösse | Wert | Quelle |
|---|---|---|
| Leistungsgrenze Einzelperson / 4-Personen-Haushalt | 49'375 / 97'000 Fr. pro Jahr | [2], [5] |
| Leistungsgrenze ab 9 Personen | «um Fr. 4'000 pro Person» über 8-Personen-Grenze | [1] |
| Richtprämie (für Mindestverbilligung Kinder 80 % / junge Erw. 50 %) | «90 % der kantonalen Durchschnittsprämie der jeweiligen Personenkategorie» | [2] |
| Kantonale Durchschnittsprämie 2026 (Beitragstabelle ASB) | Erwachsene 694.-, Junge Erw. 507.-, Kinder 172.- | [3] |
| Junge Erwachsene | «unabhängig davon ob in Ausbildung oder nicht» | [2] |
| Vermögensfreibeträge | «für Alleinstehende CHF 37'500, für Paare CHF 60'000 und für Kinder je CHF 15'000» | [6] |
| Vermögensanteil | «um einen Zehntel des überschiessenden Teils» | [6] |
| Liegenschaften | «mit 25 Prozent des Steuerwerts» | [6] |
| Anpassung 2026 | «um 2.9 Prozent für Erwachsene, um 1.5 Prozent für 18- bis 25-Jährige und um 4.6 Prozent für Kinder» | [4] |

⚠️ Abweichung zwischen zwei amtlichen Dokumenten: Gruppe 09, Erwachsene mit AVM — **Verordnung (Anhang 2 KVO) und Bericht: 240**; ASB-Beitragstabelle 2026: 230. Massgebend ist die Verordnung (240; auch rechnerisch 210 + 30 AVM-Zuschlag).

### Massgebendes Einkommen
> «für die Anspruchsermittlung auf Prämienverbilligung […] da) das anrechenbare Einkommen gemäss § 7 dieses Gesetzes; db) nach § 1 Abs. 1 lit. a bis c dieses Gesetzes bezogene Leistungen; dc) Ausbildungsbeiträge; dd) Ergänzungsleistungen und Beihilfen» — § 6 Abs. 2 lit. d SoHaG, Quelle [7]

> «Es umfasst die Einnahmen und anrechenbaren Vermögensanteile der Haushaltseinheit gemäss § 5 dieses Gesetzes bereinigt um die anerkannten Abzüge.» — § 7 Abs. 2 SoHaG, Quelle [7]

> «Massgebliches Einkommen = Nettolohn inkl. Kinder- und Ausbildungszulagen, zzgl. vorgelagerte Leistungen (Alimentenhilfe, Stipendien) und allfälliger Vermögensanteil.» — Quelle [3]

Berechnungsgrundlage ist grundsätzlich die letzte Steuerveranlagung; bei Abweichung von mindestens 20 % aktuelle Unterlagen (Quelle [8]). Hypothetisches Einkommen wird angerechnet, wenn Haushaltsmitglieder weniger arbeiten als zumutbar (Quelle [8]; Details §§ 19 ff. SoHaV [6]).

### Abweichung zur App
Die App führt `maxIncome` 54'000 und `subsidySingle` 3'000/Jahr mit linearem Abbau; belegt sind für eine Einzelperson die Grenze 49'375 Fr. und 444 Fr. **pro Monat** (5'328 Fr./Jahr) in der tiefsten Gruppe, gestuft bis 17 Fr./Monat — die App liegt bei der Grenze zu hoch und beim Maximalbetrag deutlich zu tief.

### Offen / nicht gefunden
- Die genauen Bestandteile der «Einnahmen» und «anerkannten Abzüge» (§§ 16–17 SoHaV) sind komplex; für die App braucht es eine Vereinfachung (z. B. Nettolohn + Zulagen + Vermögensanteil, wie im ASB-Beispiel). ⟨28.09.2026: §§ 16–18 SoHaV gelesen, Vereinfachung und Auslassungen unten.⟩
- Die SoHaV-Fassung in der Gesetzessammlung ist die «Aktuelle Version in Kraft seit: 01.07.2021»; Freibeträge stimmen mit der ASB-Seite überein.
- ~~Höhe des hypothetischen Einkommens (ASB-Seite nennt 28'800 Fr./Jahr für Erwachsene) nicht in einer Rechtsquelle nachgeprüft.~~ ⟨korrigiert 28.09.2026: in der SoHaV gelesen — § 24 Abs. 2 «100 Prozent entsprechen dabei einem jährlichen Mindesterwerbseinkommen von CHF 36'000 (netto)», § 25 Abs. 1 lit. a «CHF 28'800 (netto) (80 Prozent von CHF 36'000)» für Selbständige. Siehe Nachprüfung unten.⟩

### Quellen
1. Verordnung über die Krankenversicherung im Kanton Basel-Stadt (KVO), SG 834.410, §§ 21–22, Stand «in Kraft seit 01.01.2026» (Beschluss 16.12.2025). https://www.gesetzessammlung.bs.ch/api/de/versions/6727/pdf_file (Eintrag: https://www.gesetzessammlung.bs.ch/app/de/texts_of_law/834.410) — abgerufen 16.09.2026
2. KVO Anhang 2 (Anhang zu § 22 Abs. 2), Fassung vom 21. Oktober 2025, in Kraft 01.01.2026. https://www.gesetzessammlung.bs.ch/api/de/versions/6727/annexes — abgerufen 16.09.2026
3. Einkommensgruppen, -grenzen und IPV-Beiträge ab 1. Januar 2026 (Beitragstabelle mit Berechnungsbeispiel), Amt für Sozialbeiträge Basel-Stadt, «Gemäss Beschluss des Regierungsrates vom 21. Oktober 2025». https://media.bs.ch/original_file/62d19a5c9191fdae44edc32c89b0e5090b1e1322/pv-beitragstabelle-berechnungsbeispiel-2026.pdf — abgerufen 16.09.2026
4. Bericht über die Prämienverbilligung 2026, Departement für Wirtschaft, Soziales und Umwelt, Oktober 2025. https://media.bs.ch/original_file/6728c0b091999dea9afc2a4c778dcb753b90e1d7/kvo2026-bericht-pv-0.pdf — abgerufen 16.09.2026
5. Prämienverbilligung (Themenseite), Kanton Basel-Stadt. https://www.bs.ch/themen/finanzielle-hilfe/leistungen/praemienverbilligung — abgerufen 16.09.2026
6. Verordnung über die Harmonisierung und Koordination von bedarfsabhängigen Sozialleistungen (SoHaV), SG 890.710, §§ 11, 28, 29, in Kraft seit 01.07.2021. https://www.gesetzessammlung.bs.ch/api/de/versions/5476/pdf_file — abgerufen 16.09.2026
7. Gesetz über die Harmonisierung und Koordination von bedarfsabhängigen Sozialleistungen (SoHaG), SG 890.700, §§ 6–7, in Kraft seit 01.07.2025. https://www.gesetzessammlung.bs.ch/api/de/versions/6622/pdf_file — abgerufen 16.09.2026
8. Merkblatt Prämienverbilligung (Ausgabe 01.2026), Amt für Sozialbeiträge. https://media.bs.ch/original_file/5fe6904e84baed32e2ffd98bb846fa9144cd536a/pv-merkblatt-2026.pdf — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App)

**An der Quelle nachgeprüft am 28.09.2026**, alle Erlasse über die API der Gesetzessammlung
(`https://www.gesetzessammlung.bs.ch/api/de/texts_of_law/<nr>` → JSON mit Versionen,
`…/api/de/versions/<id>/pdf_file_with_annexes` → PDF, `pdftotext -layout`). Gegenprobe: erfundene
Erlassnummer `834.419` → HTTP 404, 0 Bytes; erfundene Version `99999` → HTTP 404; erfundener
media.bs.ch-Hash → HTTP 404. Das Messgerät unterscheidet also.

| Quelle | Fassung (an der Quelle gelesen) |
|---|---|
| KVO, SG 834.410 | Version **6727**, «Aktuelle Version in Kraft seit: 01.01.2026 bis: 31.12.2026 (Beschlussdatum: 16.12.2025)»; Anhang 2 «in der Fassung vom 21. Oktober 2025 (KB 25.10.2025)» |
| KVO, künftige Fassung | Version **6935**, «Zukünftige Version in Kraft ab: 01.01.2027 (Beschlussdatum: 15.09.2026)» — ändert Ingress und fügt § 6a (Datenlieferung ambulante Pflege) ein; **Anhang 2 unverändert** (Fassung 21.10.2025). Die Beiträge 2027 sind am 28.09.2026 **nicht publiziert**. |
| SoHaG, SG 890.700 | Version **6622**, «in Kraft seit: 01.07.2025 (Beschlussdatum: 12.02.2025)», keine künftige Fassung |
| SoHaV, SG 890.710 | Version **5476**, «in Kraft seit: 01.07.2021 (Beschlussdatum: 27.04.2021)», keine künftige Fassung |
| ASB Beitragstabelle 2026 | «Gemäss Beschluss des Regierungsrates vom 21. Oktober 2025», media.bs.ch (Quelle [3] oben), HTTP 200 |
| ASB Merkblatt | «Ausgabe 01.2026», media.bs.ch (Quelle [8] oben), HTTP 200 |

**T 1–T 4 bestätigt:** Die Tabelle oben stimmt mit Anhang 2 der Version 6727 Zelle für Zelle überein
(abgeglichen im Textlayer). Zwei Druckbesonderheiten im Anhang: Gruppe 16, 4 PH steht als
«85.000» (Punkt statt Apostroph; gemeint 85'000, so auch in [3]); Gruppe 09, Erwachsene mit AVM
bleibt **240** in der Verordnung gegen **230** in der Beitragstabelle — es gilt die Verordnung.
Zusätzlich geprüft: die Spalten folgen in **jeder** Gruppe SoHaV § 11 Abs. 2 («160 Prozent eines
Einpersonenhaushalts», +10'000 / +8'000 / +6'000 / +4'000 je weitere Person).

**Wortlaute, die der Code zusätzlich zitiert:**

> «Der Kanton entrichtet auf Antrag von wirtschaftlich schwächer gestellten Personen mit Wohnsitz im Kanton Basel-Stadt … Beiträge an deren Krankenversicherungsprämien» — § 15 Abs. 1 KVO

> «Sollten Sie Anspruch auf Prämienverbilligung haben, erhalten Sie diese ab dem Monat nach der Antragstellung.» — Merkblatt 01.2026, Ziff. 5

> «Das Amt für Sozialbeiträge kann die für den Zuschlag zu berücksichtigenden Versicherungsmodelle von einem Mindestrabatt gegenüber der ordentlichen Krankenpflegeversicherung des entsprechenden Versicherers abhängig machen.» — § 21 Abs. 1bis KVO

> «von den anrechenbaren Einnahmen abziehbar sind a) bei unselbstständiger Erwerbstätigkeit die Beiträge an die Sozialversicherungen des Bundes sowie an Vorsorgeleistungen der zweiten Säule … Beiträge an die Säule 3a (gebundene Selbstvorsorge) können von Personen abgezogen werden, welche keiner zweiten Säule angehören.» — § 17 Abs. 1 SoHaV

> «Liegt kein Erwerbstätigkeitssurrogat gemäss § 22 und/oder kein Rechtfertigungsgrund gemäss § 23 dieser Verordnung vor, wird bei einer unselbstständig erwerbenden Person ein hypothetisches Erwerbseinkommen angerechnet, a) wenn eine allein stehende/allein erziehende Person nicht mindestens einer Erwerbstätigkeit von 80 Prozent nachgeht … 100 Prozent entsprechen dabei einem jährlichen Mindesterwerbseinkommen von CHF 36'000 (netto).» — § 24 Abs. 1/2 SoHaV

> «Eine Person hat das 60. Altersjahr überschritten.» (Rechtfertigungsgrund) — § 23 Abs. 1 lit. a SoHaV; «die überwiegende Betreuung eigener Kinder … bis zur Vollendung des 16. Altersjahres» (Erwerbstätigkeitssurrogat) — § 22 Abs. 1 lit. a SoHaV

> «Als Berechnungsgrundlage für das anrechenbare Einkommen gemäss § 7 SoHaG dient in der Regel die jeweils letzt vorliegende Steuerverfügung.» — § 13 Abs. 1 SoHaV

> «Unrechtmässig bezogene Leistungen gemäss § 1 Abs. 1 lit. a bis e dieses Gesetzes sind zurückzuerstatten.» — § 17 Abs. 1 SoHaG (die Prämienverbilligung ist lit. d)

Haushaltseinheit laut Merkblatt Ziff. 4 (Konkubinat): «die Konkubinatspartnerin / der
Konkubinatspartner im gemeinsamen Haushalt mit gemeinsamen Kindern» und «ohne Kinder / ohne
gemeinsame Kinder nach fünfjähriger Lebensgemeinschaft (unter Umständen auch früher)» — deckt
sich mit SoHaV § 1.

**Prüfstein (amtliches Beispiel [3]), Zahl für Zahl nachgerechnet:** 4-Personenhaushalt,
massgebliches Einkommen 62'000 → Gruppe 5 (61'000 < 62'000 ≤ 63'000); ohne AVM 2 × 325 + 247 + 124
= **1'021** im Monat; mit AVM 2 × 355 + 253 + 130 = **1'093**. Beide in
`src/config/__tests__/ipvBaselStadt.test.js`.

**Korrektur an der App (nicht an dieser Erhebung):** «Zuständig / Weg» oben bleibt richtig, aber
die App sagte bis heute für BS «Automatische Prüfung via Steuerdaten» (`noteAutoTaxData`) — falsch:
§ 15 Abs. 1 KVO gewährt Beiträge nur «auf Antrag». ⟨korrigiert 28.09.2026: `noteKey` jetzt
`ipv.noteApplyAsb` «Antrag beim Amt für Sozialbeiträge».⟩

**So rechnet die App (config/ipvBaselStadt.js):** massgebliches Einkommen = Hauptlohn × 12 (× 13 mit
13. Monatslohn) + Neben- und Renteneinkommen × 12 (der Nettolohn trägt die Beiträge an AHV/ALV/PK
bereits abgezogen, SoHaV § 17 lit. a) + ein Zehntel des erfassten Vermögens über 37'500 (+15'000 je
Kind, SoHaV § 28). Gruppe aus T 1 je Haushaltsgrösse (Erwachsene + Kinder bis 18; ab neun Personen
+4'000 je Person, § 22 Abs. 1 KVO), Beitrag aus T 3, der Anteil der erwachsenen Person auf ihre
Prämie gedeckelt (§ 22 Abs. 2 KVO). Keine Prämienregion, keine Vermögensgrenze, kein Mindestbetrag
(in KVO und SoHaV keiner gefunden; Gruppe 22 zahlt 17 im Monat).

**Gewählt, nicht belegt (steht so im Code und im PR):**
- Gruppengrenze «bis und mit» (analog «nicht übersteigt», § 22 Abs. 1 KVO) — Frage 21.3.
- **Hypothetisches Einkommen:** unter 28'800 Erwerbseinkommen im Jahr keine Zahl, ausser die Person
  ist am Ende des Vorjahres mindestens 61 oder betreut ein Kind, das im ganzen Anspruchsjahr unter 16
  ist — Frage 21.2. Darüber rechnet die App; der Vorbehalt nennt die 80-%-Regel.
- **Säule 3a:** beide Fälle (mit/ohne zweite Säule) gerechnet; ein erfasster Pensionskassenbeitrag
  (`versicherungen.bvgContribution` > 0) gilt als Beleg für eine zweite Säule; weichen die Gruppen
  sonst ab, keine Zahl (`offenGrund.bsSaeule3a`).
- **Zuschlag AVM (T 4):** nicht gerechnet, sondern als zweite Zahl im Hinweis genannt — das Feld
  `kkModel` reicht nicht, weil der Mindestrabatt (§ 21 Abs. 1bis) nicht publiziert ist — Frage 21.4.
- Alter: erwachsen erst, wenn am Ende des Vorjahres 26 (`ERWACHSEN.mangelsStichtag`, wie BE/SG) — Frage 21.5.

**Bewusst nicht gebaut:** Paare, eingetragene Partnerschaft, Konkubinat; volljährige Kinder in
Erstausbildung (gehören zur Haushaltseinheit, Ausbildung nicht erfasst); Antragstellende unter 25;
Kinder getrennt lebender Eltern (SoHaV §§ 4–7); Quellenbesteuerte, EL- und Sozialhilfebeziehende,
Personen nach Art. 65a KVG; nicht erfasste Einnahmen (Familienzulagen ausserhalb des Nettolohns,
Unterhaltsbeiträge, Vermögenserträge, Stipendien, Alimentenbevorschussung); Liegenschaften zu 25 %
des Steuerwerts; Zuzug im laufenden Jahr (§ 16 KVO); Erhöhung der Mindesterwerbseinkommen im
Einzelfall (§ 27 SoHaV); Erwerbstätigkeitssurrogate, die die App nicht kennt (Ausbildung,
Krankheit, Arbeitslosentaggeld, IV-Rente) — diese Personen sehen unter 28'800 keine Zahl.

**Fixrunde 28.09.2026 abends (Fachprüfung PR #473, «erst beheben»):**
- ⟨korrigiert⟩ Oben steht bei «Bewusst nicht gebaut»: «nicht erfasste Einnahmen (Familienzulagen ausserhalb
  des Nettolohns, Unterhaltsbeiträge, …)». **Falsch** — die App erfasst `finanzen.familienzulagen`,
  `alimenteReceived` und `alimentePaid`. BS rechnet sie jetzt selbst: SoHaV § 16 Abs. 1 lit. c Ziff. 3
  («Familienzulagen (wie Kinder-, Ausbildungs-, Unterhaltszulagen usw.)») und Ziff. 6
  («familienrechtliche Unterhaltsbeiträge») als Einnahmen, § 17 Abs. 1 lit. c/ca bezahlte als Abzug.
  Beispiel der Prüfung: alleinerziehend, 3'000 + 800 Alimente → 420 statt 601; 1'000 bezahlt → 444 statt 266.
- ⟨korrigiert⟩ «Den Beschäftigungsgrad kennt die App nicht» — falsch, `ausbildung.workHoursPerWeek` ist
  erfasst. Hypothetisches Einkommen jetzt nach SoHaV § 24 Abs. 2 am Pensum (Stunden ÷ 42, **gewählt**:
  die Vollzeit-Norm der App aus `data/lohnCheck.js`; SoHaV nennt keine Stundenzahl). 21 Std., 30'000 →
  +10'800 → Gruppe 16 → 37 statt 266. Ohne Stunden bleibt die Schwelle 28'800, und bei der Zahl steht die
  80-%-Annahme (`ipv.bsPensumAngenommen`).
- AVM-Zuschlag: das Merkblatt 01.2026 nennt keinen Mindestrabatt; mit erfasstem Hausarzt-/HMO-/Telmed-/
  Apothekenmodell ist die Hauptzahl jetzt aus T 4 («sofern die Police eingereicht ist»), mit «Standard»
  aus T 3; leer/Basic/Comfort wie bisher mit beiden Zahlen.
- Gruppe 09 = 240 zusätzlich durch den DWSU-Bericht 2026 (S. 10) gestützt; «Obergrenze» der Gruppe durch
  denselben Bericht (S. 4).
- Nicht in diesem PR (Rahmen): ein brutto erfasster Lohn wird wie in allen IPV-Modulen als netto
  gerechnet (Fachprüfung W6).

---

## BL — Basel-Landschaft

**Beurteilung:** abbildbar
**Modell (kurz):** Jahresrichtprämie minus 7,75 % des massgebenden Jahreseinkommens, mit harter Einkommensobergrenze je Berechnungseinheit (Einzelperson 31'000); Kinder ≥80 %, junge Erw. ≥50 % der Richtprämie
**Zuständig / Weg:** Ausgleichskasse Basel-Landschaft (SVA BL); Antragsformular wird «in der Regel von Amtes wegen» zugestellt (Basis: definitive Steuerveranlagung des Vor-Vorjahres), Rücksendung innert 1 Jahr seit Zustellung; sonst schriftliches Gesuch bis Ende des Anspruchsjahres
**Gültigkeit:** 2026 definitiv (PVV Stand 01.01.2026, Richtprämien geändert per RRB 18.11.2025; Dekret Stand 01.01.2014 weiterhin in Kraft)

### Rechenmodell
> «Die Höhe der Prämienverbilligung entspricht der Differenz zwischen der Jahresrichtprämie und einem Prozentanteil am massgebenden Jahreseinkommen.» — § 8 Abs. 2 EG KVG, Quelle [1]

> «Der ausbezahlte Betrag darf die tatsächlich bezahlte Prämie nicht übersteigen.» — § 8 Abs. 2bis EG KVG, Quelle [1]

> «Für anspruchsberechtigte Kinder werden mindestens 80 % und für anspruchsberechtigte junge Erwachsene bis 25 Jahre mindestens 50 % der entsprechenden kantonalen Jahresrichtprämie ausgerichtet.» — § 8 Abs. 3 EG KVG, Quelle [1]

> «Die anspruchsabschliessende Obergrenze des massgebenden Jahreseinkommens für die Prämienverbilligung beträgt für Berechnungseinheiten gemäss § 9 Absatz 4 EG KVG mit: […]» — § 1 Abs. 1 Dekret, Quelle [2]

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Prozentanteil am massgebenden Jahreseinkommen | «7,75%» | [2] § 2 |
| Richtprämie Erwachsene | «CHF 383.– im Monat» | [3] § 5 |
| Richtprämie junge Erwachsene | «CHF 318.– im Monat» | [3] § 5 |
| Richtprämie Kinder | «CHF 164.– im Monat» | [3] § 5 |
| Obergrenze 1 Erwachsene/r ohne Kinder | «CHF 31'000» | [2] |
| 1 Erwachsene/r mit 1 Kind | «CHF 52'000» | [2] |
| 1 Erwachsene/r mit 2 Kindern | «CHF 68'000» | [2] |
| 1 Erwachsene/r, pro weiteres Kind | «je CHF 11'000» | [2] |
| 2 Erwachsene ohne Kinder | «CHF 51'000» | [2] |
| 2 Erwachsene mit 1 Kind | «CHF 72'000» | [2] |
| 2 Erwachsene mit 2 Kindern | «CHF 88'000» | [2] |
| 2 Erwachsene, pro weiteres Kind | «je CHF 11'000» | [2] |
| «Erwachsene Person» im Sinne der Obergrenzen | «umfasst auch junge Erwachsene bis 25 Jahre» | [2] § 1 Abs. 2 |
| Mindestbetrag Auszahlung | «besteht kein Mindestbetrag» | [3] § 6 Abs. 2 |
| Junge Erwachsene mit Ausbildungszulage | kein Anspruch, wenn Eltern-MGE mehr als Faktor 2,75 × Obergrenze (plus Unterhaltszuschlag, z. B. «CHF 21‘000.–» für eine junge erwachsene Person) | [1] § 8 Abs. 1bis, [3] § 14c |
| Richtprämie Erwachsene rechtlich | «mindestens 20 % unter dem kantonalen Prämiendurchschnitt» | [1] § 8a Abs. 2 |

Eigene Nachrechnung (kein Beleg, nur zur Plausibilität): Einzelperson 383 × 12 = 4'596 Fr.; bei MGE 31'000 wären 7,75 % = 2'402.50 Fr. → 2'193.50 Fr. IPV; oberhalb 31'000 fällt der Anspruch ganz weg (Schwelleneffekt, keine lineare Auslaufzone).

### Massgebendes Einkommen
> «Das massgebende Jahreseinkommen entspricht dem Zwischentotal der steuerbaren Einkünfte (ohne Einkünfte aus Liegenschaften) vermehrt um: a. das Nettoeinkommen aus nicht selbst bewohnten Liegenschaften; b. 20 % des steuerbaren Vermögens, sowie vermindert um c. geleistete Unterhaltsbeiträge, für die bei der Staatsteuer ein Abzug gewährt wird; d. CHF 5'000 für jedes Kind, für welches bei der Staatssteuer ein Kinderabzug gewährt wird.» — § 9 Abs. 1 EG KVG, Quelle [1]

> «Massgebend ist die rechtskräftige Steuerveranlagung für das Vor-Vorjahr.» — § 9 Abs. 3 EG KVG, Quelle [1] (PVV § 3a: «definitiven Steuerveranlagung», Quelle [3])

Quellenbesteuerte: laut SVA-Seite 70 % vom Bruttoeinkommen des Vor-Vorjahres (Quelle [5]; aus Abruf-Zusammenfassung, Wortlaut nicht selbst geprüft). Anpassung bei Einkommensänderung über 20 % nur auf Gesuch (§ 9a EG KVG).

### Abweichung zur App
Die App führt `maxIncome` 51'000 und `subsidySingle` 2'700 mit linearem Abbau; belegt ist für eine Einzelperson eine Obergrenze von 31'000 (51'000 gilt für zwei Erwachsene ohne Kinder) und ein Betrag von 4'596 Fr. minus 7,75 % des massgebenden Einkommens.

### Offen / nicht gefunden
- Ordentlicher Anspruch laut SVA-Seite nur für Personen, die seit mindestens zwei Jahren im Kanton steuerpflichtig sind (aus Abruf-Zusammenfassung, Wortlaut nicht selbst geprüft); Zuziehende über separates Gesuch (Regeln §§ in PVV nicht vollständig ausgewertet). ⟨28.09.2026 an der Quelle gelesen, SVA-Seite «Ordentlicher Anspruch»: «Der ordentliche Anspruch besteht für Personen, welche seit mindestens zwei Jahren im Kanton Basel-Landschaft steuerpflichtig sind.» Zuziehende: PVV §§ 13/14, Gesuch bis 31.12. des dem Zuzugsjahr folgenden Anspruchsjahres.⟩
- Keine eigene Vermögensgrenze; Vermögen wirkt über 20 % des steuerbaren Vermögens im MGE.
- Sonderregeln Sozialhilfe/EL/Quellensteuer nicht im Detail ausgewertet.

### Quellen
1. Einführungsgesetz zum Bundesgesetz über die Krankenversicherung (EG KVG), SGS 362, §§ 8–9c, Kanton Basel-Landschaft, Version in Kraft seit 01.04.2023. https://bl.clex.ch/api/de/versions/4310/pdf_file (Eintrag: https://bl.clex.ch/app/de/texts_of_law/362) — abgerufen 16.09.2026
2. Dekret über die Einkommensobergrenzen und den Prozentanteil in der Prämienverbilligung, SGS 362.1, Stand 1. Januar 2014 (aktuelle Version). https://bl.clex.ch/api/de/versions/1922/pdf_file (Eintrag: https://bl.clex.ch/app/de/texts_of_law/362.1) — abgerufen 16.09.2026
3. Verordnung über die Prämienverbilligung in der Krankenpflegeversicherung (PVV), SGS 362.12, Stand 1. Januar 2026 (§ 5 geändert 18.11.2025, GS 2025.058). https://bl.clex.ch/api/de/versions/4361/pdf_file (Eintrag: https://bl.clex.ch/app/de/texts_of_law/362.12) — abgerufen 16.09.2026
4. Ordentlicher Anspruch IPV, SVA Basel-Landschaft. https://www.sva-bl.ch/de/ausgleichskasse/individuelle-praemienverbilligung-ipv/ordentlicher-anspruch — abgerufen 16.09.2026
5. Häufige Fragen IPV, SVA Basel-Landschaft. https://www.sva-bl.ch/de/ausgleichskasse/individuelle-praemienverbilligung-ipv/haeufige-fragen-ipv — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App)

**An der Quelle nachgeprüft am 28.09.2026** über die API von bl.clex.ch
(`/api/de/texts_of_law/<nr>` → Versionen, `/api/de/versions/<id>/pdf_file_with_annexes` → PDF).
Gegenprobe: erfundene Erlassnummer `362.19` → HTTP 404, 0 Bytes; erfundene Version `99999` → HTTP 404.

| Quelle | Fassung (an der Quelle gelesen) |
|---|---|
| EG KVG, SGS 362 | Version **4310**, «Aktuelle Version in Kraft seit: 01.04.2023 (Beschlussdatum: 16.03.2023)», keine künftige Fassung |
| Dekret, SGS 362.1 | Version **1922**, «in Kraft seit: 01.01.2014 (Beschlussdatum: 31.10.2013)», keine künftige Fassung |
| PVV, SGS 362.12 | Version **4361**, «in Kraft seit: 01.01.2026 (Beschlussdatum: 18.11.2025)», keine künftige Fassung → Richtprämien 2027 noch nicht publiziert |
| Wegleitung Steuererklärung BL 2024 | Steuerverwaltung BL, PDF über bl-api.webcloud7.ch (HTTP 200; erfundener Dateiname → 404) — Bemessungsjahr für 2026 |
| SVA BL | Seiten «Ordentlicher Anspruch» und «IPV Online-Rechner» (HTTP 200; erfundene Unterseite → 404) |

**Alle Zahlen der Tabelle oben bestätigt** (Richtprämien 383/318/164, 7,75 %, Obergrenzen, «kein
Mindestbetrag»). Zusätzlich gelesen:

> «Personen ab dem 1. Januar nach Vollendung des 25. Altersjahres, die aufgrund der definitiven Steuerveranlagung des Vor-Vorjahres die Voraussetzungen für eine Prämienverbilligung erfüllen» — PVV § 9 Abs. 1 lit. a (Erwachsene: wer im Anspruchsjahr 26 wird; Online-Rechner: «Erwachsene/r (ab Jahrgang 2000)»)

> «Die Ausgleichskasse stellt den Personen gemäss § 9 in der Regel von Amtes wegen ein Antragsformular zu.» / «… stellen es innert 1 Jahr seit Zustellung der Ausgleichskasse zu.» — PVV § 10 Abs. 1 und 3; «Gesuche um Prämienverbilligung sind bis Ende des Anspruchsjahres einzureichen, ansonsten der Anspruch verwirkt.» — EG KVG § 9c Abs. 1

> «Zwischentotal der steuerbaren Einkünfte 399 Nettoeinkommen» — SVA BL, IPV Online-Rechner (Feldbeschriftung)

> «In der Steuererklärung ist der Nettolohn (d.h. der Lohn nach Abzug von AHV-, IV-, EO- und ALV-Prämien, der laufenden Beiträge an Personalvorsorgeeinrichtungen sowie der Prämien an die obligatorische Nichtberufsunfallversicherung) einzutragen.» — Wegleitung 2024, Ziffer 100. Die Säule 3a ist dort ein Abzug unter **Ziffer 610**, also nach dem Zwischentotal 399.

> «Der Abzug beträgt CHF 180’000 für … Einelternfamilien» / «Der Abzug beträgt CHF 90’000 für alle anderen steuerpflichtigen Personen.» — Wegleitung 2024, Ziffern 900/905 (steuerfreie Beträge Vermögen)

> «Kein Abzug möglich; CHF 750 pro Kind» (Staatssteuer, Kinderabzug als Steuerbetrag) — Wegleitung 2024, Ziffer 750. Der Online-Rechner übersetzt «Kinderabzug gemäss Staatssteuer» 750 → 5'000 je Kind (EG KVG § 9 Abs. 1 lit. d).

> «Das Konkubinat ist für die Berechnung nicht relevant» — SVA BL, Online-Rechner

**Prüfstein:** kein amtliches Berechnungsbeispiel mit Beträgen gefunden (der Online-Rechner prüft nur
die Obergrenze und wurde bewusst nicht mit Daten gefüttert). Die Tests rechnen gegen den Wortlaut:
Einkommen 0 → 4'596; 20'000 → 3'046; 31'000 → 2'193.50; 31'001 → kein Anspruch.
**Korrektur zur Nachrechnung vom 16.09.** («bei MGE 31'000 … 2'193.50 Fr. IPV») — bestätigt.

**So rechnet die App (config/ipvBaselLandschaft.js):** massgebend = Hauptlohn × 12 (× 13) + Neben- und
Renteneinkommen × 12 (≈ Zwischentotal Ziffer 399; die 3a bleibt drin — `SAEULE_3A.nichtAbgezogen`)
+ 20 % des erfassten Vermögens über 90'000 (mit Kind 180'000) − 5'000 je Kind. Betrag = Summe der
Jahresrichtprämien − 7,75 % davon, bis zur Obergrenze; Anteil der erwachsenen Person auf ihre
Prämie gedeckelt. Keine Prämienregion, keine Vermögensgrenze, kein Mindestbetrag.

**Gewählt, nicht belegt:**
- Kinder-Mindestanteil 80 %: zwei Lesarten, Zahl nur wo sie übereinstimmen (sonst `mindestanspruch`) — Frage 22.1.
- Kind möglicherweise nach dem Bemessungsjahr geboren (tiefstmögliches Alter ≤ 1): keine Zahl (`offenGrund.blKindNeu`) — Frage 22.3.
- Obergrenze «bis und mit» — Frage 22.4.
- Kinderabzug 5'000 für jedes erfasste minderjährige Kind im Haushalt (die App prüft nicht, ob der Staatssteuer-Kinderabzug gewährt wurde).

**Bewusst nicht gebaut:** Paare / eingetragene Partnerschaft; Konkubinat (BL rechnet getrennt, aber
die Kinderzuordnung hängt am Kinderabzug); junge Erwachsene (§ 8 Abs. 1bis, PVV §§ 14a–14c);
Quellenbesteuerte (PVV § 18c); Zuziehende (PVV §§ 13/14); Sozialhilfe; Einkünfte aus
Liegenschaften und Unterhaltsbeiträge (§ 9 Abs. 1 lit. a/c).

**Fixrunde 28.09.2026 abends (Fachprüfung PR #479, «erst beheben»):**
- ⟨korrigiert⟩ «Liegenschaften und Unterhaltsbeiträge (lit. c) — die App erfasst sie nicht» war falsch.
  BL rechnet jetzt `alimentePaid` als Abzug (EG KVG § 9 Abs. 1 lit. c; «Abzug gewährt» **gewählt**:
  Regelfall), `alimenteReceived` (Wegleitung 2024 Ziffern 310/320, StG § 24 lit. f) und `familienzulagen`
  (Wegleitung Ziffer 100 «Zulagen» bzw. 380 «Familienzulagen … übrige Einkünfte») als Einkünfte vor
  Ziffer 399. Die Wegleitung 2024 ist mit curl und Browser-Kennung lesbar (HTTP 200; ohne Kennung 403):
  `bl-api.webcloud7.ch/…/unselbstaendig-erwerbende-2024/wegleitung-zur-steuererklarung_int_2_w_2024_240917.pdf`.
  Prüfbeispiele: 2'800 − 1'000 bezahlt → **2'922** (vorher «kein Anspruch»); 2'000 + 1'000 erhalten →
  **kein Anspruch** (vorher 2'736).
- ⟨korrigiert⟩ Obergrenze: «bei 31'000 → 2'193.50» war gegen den amtlichen Rechner der SVA (`math >= 0` →
  «NEIN»). Jetzt «ab der Grenze kein Anspruch» — Frage 22.4 um Bestätigung.
  ⟨überholt 09.11.2026, PR #801⟩ Genau auf der Grenze widerspricht die SVA-Seite «Häufige Anliegen»
  («darf nicht überschritten werden») dem Rechner. Seither genau auf der Grenze `orientierung('blGenauAufGrenze')`
  (kein Betrag, kein «kein Anspruch»), darüber weiter «kein Anspruch». Verglichen wird in ganzen Franken.
- Freibeträge zusätzlich belegt: StG BL § 50 Abs. 1 lit. a/b (180'000 / 90'000). Schulden (Reinvermögen)
  als bewusst nicht gebaut benannt.
- Texte: «kein Anspruch» nennt die Veranlagung {basisjahr} (Näherung an der Klippe); Gesuchsfrist
  31. Dezember (PVV § 18 Abs. 2) in Vorbehalt und Neugeborenen-Grund; Kinderanteil ungedeckelt benannt.
- Lesarten Kinder-80 %: Abstand wächst bis 1'644 (nicht «536»), (a) ist Untergrenze — Produktfrage in 22.1.

---

## SH — Schaffhausen

**Beurteilung:** abbildbar
**Modell (kurz):** Selbstbehalt: Summe der Richtprämien (2 Prämienregionen) minus 15 % des anrechenbaren Einkommens, höchstens 65 % der anrechenbaren Prämien, unter Fr. 100 keine Auszahlung
**Zuständig / Weg:** SVA Schaffhausen (AHV-Ausgleichskasse); Antragsformular wird bis 31.01.2026 an voraussichtlich Berechtigte versandt, sonst anfordern; **Antrag** bis 30.04.2026 (Nachfrist bei wichtigen Gründen 15.06.2026)
**Gültigkeit:** 2026 definitiv (Anhang 1 der Verordnung, «Durchführung der Prämienverbilligung im Jahre 2026», RRB 18.11.2025, in Kraft 01.01.2026). Hinweis: Die SVA-Seite «Berechnung» zeigt heute noch die **Richtprämien 2025** — nicht verwenden.

### Rechenmodell
> «Ein Anspruch auf Prämienverbilligung kann geltend gemacht werden, wenn die anrechenbaren Prämien der obligatorischen Krankenpflegeversicherung 15% des anrechenbaren Einkommens übersteigen» — § 10 Dekret, Quelle [2] (gleichlautend Art. 1 Abs. 2 Krankenversicherungsgesetz, Quelle [3])

> «Die Höhe der Beiträge entspricht der Differenz zwischen den anrechenbaren Prämien und dem gemäss § 10 massgeblichen Prozentsatz des anrechenbaren Einkommens.» — § 13 Abs. 1 Dekret, Quelle [2]

> «Beträgt die Differenz weniger als Fr. 100.00, wird kein Betrag ausbezahlt.» — § 13 Abs. 2 Dekret, Quelle [2]

> «Unter Vorbehalt von § 19 werden maximal 65 Prozent der anrechenbaren Prämien erstattet.» — § 13 Abs. 3 Dekret, Quelle [2] (§ 19 = Sozialhilfe: effektive Prämie bis EL-Durchschnittsprämie)

> «Die anrechenbaren Prämien entsprechen den folgenden Anteilen der vom Bund für die Ergänzungsleistungen zur AHV / IV im Kanton Schaffhausen festgelegten Durchschnittsprämien: a) 85% der Durchschnittsprämien bei Personen ab dem 26. Altersjahr sowie bei Kindern bis zum vollendeten 18. Altersjahr b) 75% der Durchschnittsprämien bei Personen vom 19. bis zum vollendeten 25. Altersjahr» — § 11 Dekret, Quelle [2]

> «Massgebende Jahresprämien = Summe der Richtprämien der gemeinsam besteuerten Personen» — Quelle [5]

Kinder/junge Erwachsene in Ausbildung: Betrag wird «primär zur Deckung der Mindestansprüche» nach Art. 65 Abs. 1bis KVG eingesetzt und bei Bedarf erhöht (§ 13bis Dekret, Quelle [2]).

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Selbstbehalt | 15 % des anrechenbaren Einkommens | [2], [3] |
| Maximale Erstattung | 65 % der anrechenbaren Prämien | [2] |
| Auszahlungsschwelle | unter Fr. 100.00 keine Auszahlung | [2] |
| Richtprämie Region 1 (Stadt Schaffhausen, Neuhausen), Jahrgänge 2000 und älter | «Fr. 5'947.00» (Jahresprämie) | [1] § A1-1 |
| Region 1, Jahrgänge 2001–2007 | «Fr. 3'879.00» | [1] |
| Region 1, Kinder (Jahrgänge 2008 und jünger) | «Fr. 1'387.00» | [1] |
| Richtprämie Region 2 (übrige Gemeinden), Jahrgänge 2000 und älter | «Fr. 5'620.00» | [1] |
| Region 2, Jahrgänge 2001–2007 | «Fr. 3'618.00» | [1] |
| Region 2, Kinder | «Fr. 1'295.00» | [1] |
| Grundabzug im anrechenbaren Einkommen | «Fr. 9'000.00 bei Haushalten mit Kindern bis zum vollendeten 20. Altersjahr, die mit den Eltern einen gemeinschaftlichen Anspruch haben, bzw. Fr. 4'500.00 bei den übrigen Haushalten» | [2] § 12 |
| Vermögenszuschlag | «15% des nach kantonalem Recht steuerpflichtigen Vermögens» | [2] § 12 |
| Versand-Grenzwerte Region 1 (keine Anspruchsgrenze, sondern Versandschwelle) | Alleinstehende Jg. 2000 und älter «Fr. 39'647.00»; Jg. 2001–2005 «Fr. 25'860.00»; Verheiratete «Fr. 79'294.00»; pro Kind Jg. 2008+ «Fr. 9'247.00»; pro Kind Jg. 2006/2007 «Fr. 25'860.00» | [1] § A1-2 |
| Versand-Grenzwerte Region 2 | «Fr. 37'467.00» / «Fr. 24'120.00» / «Fr. 74'934.00» / «Fr. 8'634.00» / «Fr. 24'120.00» | [1] § A1-2 |
| Fristen 2026 | Versand «bis 31. Januar 2026»; Einreichung «30. April 2026»; Nachfrist «15. Juni 2026» | [1] § A1-3 |
| Steuerdaten | «Steuerfaktoren, die […] im Januar 2026 verfügbar sind» | [1] § A1-1 Abs. 3 |
| Richtprämien laut Regierungsrat | «Erwachsene: 5'947 Franken pro Jahr; Junge Erwachsene (19 - 25 Jahre): 3'879 Franken pro Jahr; Kinder: 1'387 Franken pro Jahr» (Stadt/Neuhausen) | [4] |

Eigene Nachrechnung (kein Beleg): Die Versand-Grenzwerte entsprechen Richtprämie ÷ 15 % (5'947 ÷ 0,15 = 39'647) — also dem rechnerischen Nullpunkt. Einzelperson Region 1: Maximum 65 % × 5'947 = 3'865.55 Fr. (greift bis anrechenbares Einkommen ca. 13'876), danach 5'947 − 0,15 × Einkommen, unter 100 Fr. null (ab ca. 38'980).

### Massgebendes Einkommen
> «Als anrechenbares Einkommen gilt das Reineinkommen nach kantonalem Steuerrecht, korrigiert um die nachfolgenden Elemente: a) Grund-Abzug […] b) Entlastungsabzug gemäss Art. 37 Abs. 1 Bst. d des kantonalen Steuergesetzes […] c) Zuschlag 15% des nach kantonalem Recht steuerpflichtigen Vermögens d) Aufrechnung allfälliger Negativsaldi der Einkünfte aus Grundeigentum […] e) Aufrechnung allfälliger Abzüge für Einlagen in die gebundene Selbstvorsorge sowie für Zuwendungen an gemeinnützige Organisationen und politische Parteien» — § 12 Abs. 1 Dekret, Quelle [2]

> «Massgebend sind die definitiven Steuerwerte für das zweite dem Zahlungsjahr vorangehende Jahr.» — § 12 Abs. 2 Dekret, Quelle [2] (fehlen sie: letzte provisorische Werte, Abs. 3)

### Abweichung zur App
Die App führt `maxIncome` 45'000 und `subsidySingle` 2'250 (Modell «flat»); belegt ist für eine Einzelperson (Region 1) ein Höchstbetrag von 3'865.55 Fr. (65 % von 5'947) mit Abbau um 15 % des anrechenbaren Einkommens bis Nullpunkt ca. 39'647 — kein Pauschalbetrag.

### Offen / nicht gefunden
- ~~Entlastungsabzug nach Art. 37 Abs. 1 Bst. d Steuergesetz (Beträge) nicht nachgeschlagen — für die App-Vereinfachung nötig.~~ ⟨erledigt 28.09.2026, siehe «Nachprüfung 28.09.2026»⟩
- Jahrgangs-Abgrenzung: Anhang nennt für Erwachsene «Jahrgänge 2000 und älter», für junge Erwachsene «2001 – 2007», die Versandgrenzen aber «Jahrgang 2001 bis 2005» plus «Kind Jahrgang 2006 / 2007» (gemeinschaftlicher Anspruch mit Eltern). ⟨28.09.2026: aufgelöst durch das Merkblatt 2026 — Jahrgänge 2006/2007 haben in der Regel einen gemeinschaftlichen Anspruch mit den Eltern (Dekret § 9 Abs. 2: «bis zum vollendeten 20. Altersjahr»), einen eigenen erst ab einem Jahreseinkommen 2026 von CHF 37'600; für die App ohne Folge, junge Erwachsene sind nicht gebaut⟩
- SVA-Seite «Berechnung» (Quelle [5]) ist nicht auf 2026 nachgeführt (Richtprämien 2025, Steuerjahr 2023).

### Quellen
1. Verordnung über den Vollzug des Krankenversicherungsgesetzes, SHR 832.111, Anhang 1 «Durchführung der Prämienverbilligung im Jahre 2026», Kanton Schaffhausen, Stand 1. August 2026 (Anhang geändert 18.11.2025, in Kraft 01.01.2026). https://rechtsbuch.sh.ch/api/de/versions/2086/pdf_file (Eintrag: https://rechtsbuch.sh.ch/app/de/texts_of_law/832.111) — abgerufen 16.09.2026
2. Dekret über den Vollzug des Krankenversicherungsgesetzes, SHR 832.110, §§ 10–13bis, 19, Version in Kraft seit 01.01.2025. https://rechtsbuch.sh.ch/api/de/versions/1927/pdf_file (Eintrag: https://rechtsbuch.sh.ch/app/de/texts_of_law/832.110) — abgerufen 16.09.2026
3. Krankenversicherungsgesetz, SHR 832.100, Art. 1, Version in Kraft seit 01.01.2014. https://rechtsbuch.sh.ch/api/de/versions/1383/pdf_file — abgerufen 16.09.2026
4. «Aus den Verhandlungen des Regierungsrates vom 18. November 2025», Staatskanzlei Schaffhausen (Medienmitteilung). https://sh.ch/CMS/get/file/e85a1e0a-bb32-4954-b114-30bf8b4dbc21 — abgerufen 16.09.2026
5. Berechnung (IPV), SVA Schaffhausen (Stand: noch Werte 2025). https://www.svash.ch/ipv/berechnung/ und Anmeldung https://www.svash.ch/ipv/anmeldung/ — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App — `src/config/ipvSchaffhausen.js`)

**An der Quelle nachgeprüft 28.09.2026**, jede Zahl des Moduls. Messweg: API-Route der
Erlass-Sammlung (`rechtsbuch.sh.ch/api/de/texts_of_law/<nr>` und `…/api/de/versions/<id>/pdf_file`),
Gegenprobe mit erfundener Nummer (`texts_of_law/832.199` → HTTP 404, `versions/999999` → HTTP 404);
Merkblatt und Wegleitung als PDF über `curl` + `pdftotext`, Gegenprobe `zul99-merkblatt.pdf` → 404.

**Fassungen (abgerufen 28.09.2026):**
- Dekret SHR 832.110: «Aktuelle Version in Kraft seit: 01.01.2025 (Beschlussdatum: 02.12.2024)»,
  Version 1927, «Stand 1. Januar 2025». Keine künftige Version.
- Verordnung SHR 832.111: «Aktuelle Version in Kraft seit: 01.08.2026 (Beschlussdatum: 28.04.2026)»,
  Version 2086 ⟨korrigiert: die Quelle [1] oben nannte schon «Stand 1. August 2026», die Änderung vom
  28.04.2026 betrifft aber nur § 1 und nicht die Prämienverbilligung⟩. Anhang 1 «Durchführung der
  Prämienverbilligung im Jahre 2026», alle Werte «18.11.2025 / 01.01.2026 geändert, 2025-25».
  **Ein Anhang für 2027 ist nicht publiziert** (keine künftige Version).
- Steuergesetz SHR 641.100: Versionen 1967 (01.01.2024), 2022 (01.01.2025), 2078 (01.01.2026) und
  2079 (künftig, 01.01.2027) — Art. 37 Abs. 1 lit. d und Art. 48 Abs. 1 in allen vier wortgleich.
  Art. 240 Abs. 2: «Art. 37 Abs. 1 lit. d in der Fassung vom 8. November 2021 kommt für die
  Steuerperioden 2022 bis 2029 zur Anwendung».
- SVA Schaffhausen, «Merkblatt zum Anmeldeformular für die individuelle Prämienverbilligung 2026»,
  https://svash.ch/wp-content/uploads/zul01-merkblatt.pdf (PDF erstellt 10.12.2025, geändert 22.01.2026).
- Kantonale Steuerverwaltung, «Wegleitung zur Steuererklärung 2022», Tabelle Entlastungsabzug S. 37,
  https://sh.ch/CMS/get/file/c2891941-45ab-4eb7-8b15-daed3b71ff33 (eine Wegleitung 2024 lag nicht als
  PDF vor; das als «Steuererklärung 2024» verlinkte PDF ist das Merkblatt für Todesfälle).

**Bestätigt (wörtlich wie oben):** § 10 (15 %), § 11, § 12 Abs. 1 lit. a–e, § 12 Abs. 2–4, § 13
Abs. 1–3, § 13bis, alle Richtprämien § A1-1, alle Versand-Grenzwerte § A1-2, alle Fristen § A1-3.

**Neu gelesen:**
> «Vom Reineinkommen werden als steuerfreie Beträge abgezogen: […] d) als Entlastungsabzug: 1. für
> Personen, die eine AHV-Rente beziehen […], Fr. 14'100.00 für in ungetrennter Ehe lebende
> Steuerpflichtige mit einem Reineinkommen bis Fr. 25'200.00, Fr. 7'050.00 für Alleinstehende mit
> einem Reineinkommen bis Fr. 16'800.00. Für je Fr. 800.00 Reineinkommen mehr beträgt der Abzug
> Fr. 300.00 weniger» — Art. 37 Abs. 1 SHR 641.100

Die Tabelle der Steuerverwaltung liest «für je Fr. 800 mehr» als **je angefangene 800**:
«Reineinkommen bis 16'800 → Abzug für Rentner 7'050», «bis 17'600 → 6'750», «bis 18'400 → 6'450» …
«bis 35'200 → 150». Nach § 12 Abs. 1 lit. b Dekret gelten diese Rentner-Ansätze für alle, die
Paar-Ansätze auch für Alleinerziehende.

> «Vom Reinvermögen werden für die Berechnung des steuerpflichtigen Vermögens abgezogen: […]
> b) Fr. 50'000.00 für die übrigen Steuerpflichtigen c) Fr. 30'000.00 zusätzlich für jedes nicht
> selbständig besteuerte Kind, für das ein Kinderabzug gewährt wird» — Art. 48 Abs. 1 SHR 641.100

> «Beiträge, welche die Höhe der Prämie übersteigen, sind der auszahlenden Stelle zurückzuerstatten.»
> — § 17 Abs. 2 Dekret · Merkblatt 2026: «Übersteigt die Prämienverbilligung die effektive Prämie der
> obligatorischen Krankenversicherung, so geht der Überschuss an das SVA Schaffhausen zurück.»
> · svash.ch/ipv/berechnung: «Die Prämienverbilligung wird im Maximum bis zur effektiven Prämie der
> Grundversicherung vergütet.» ⇒ Deckel auf die Prämie (`praemieFehlt`, `deckelnProPerson`).

> «Der Selbstbehalt beträgt 15 Prozent des anrechenbaren Einkommens, im Minimum aber 35 Prozent der
> gesamten Richtprämien.» — Merkblatt 2026 (dieselbe Regel wie § 13 Abs. 3 Dekret, 65 %)

> «Gemäss Bundesgesetz über die Krankenversicherung müssen bei einem Anspruch auf Prämienverbilligung
> die Prämien der Kinder um mindestens 80 Prozent und diejenigen der jungen Erwachsenen in Ausbildung
> um mindestens 50 Prozent verbilligt werden. Dies kann zu einer Umverteilung der Prämienverbilligung
> innerhalb der Familie und wenn notwendig zu einer Erhöhung des Gesamtanspruchs führen.» — Merkblatt 2026

> «Kinder, die nach dem 1. Januar 2026 zur Welt gekommen sind, dürfen nicht aufgeführt werden.» ·
> «Die Anträge müssen bis 30. April 2026 beim SVA eingereicht werden.» — Merkblatt 2026

> «Die Eingabefrist für Anträge auf Prämienverbilligung 2026 endete am 30. April 2026.» —
> svash.ch, Formulare Prämienverbilligung, abgerufen 28.09.2026

**Weiterhin nicht nachgeführt (28.09.2026):** svash.ch/ipv/berechnung zeigt die Richtprämien 2025 und
«die endgültigen Steuerwerte des Jahres 2023»; die FAQ nennt «bis spätestens 30. April 2025».

**Prüfstein (kein amtliches Berechnungsbeispiel gefunden):** die zehn Versand-Grenzwerte § A1-2 sind
genau Richtprämie ÷ 15 %, aufgerundet — 5'947 → 39'647 · 3'879 → 25'860 · 2 × 5'947 → 79'294 ·
1'387 → 9'247 · 5'620 → 37'467 · 3'618 → 24'120 · 2 × 5'620 → 74'934 · 1'295 → 8'634. Im Test
Zahl für Zahl nachgerechnet. Sie prüfen Selbstbehalt und Richtprämien, **nicht** das anrechenbare
Einkommen.

**Handrechnung (eigene, kein Beleg), Region 1, alleinstehend, ohne Vermögen und 3a:**
Nettoeinkommen 36'000 → − 4'500 Grundabzug − 0 Entlastungsabzug (Reineinkommen über 35'200) =
31'500 → 5'947 − 15 % × 31'500 = **1'222**. Nettoeinkommen 20'000 → − 4'500 − 5'850 = 9'650 →
5'947 − 1'447.50 = 4'499.50, gedeckelt auf 65 % × 5'947 = **3'865.55**.

**Prämienregionen:** BAG-Daten der App (`data/praemienRegionen.js`, release-2026-04-30) gegen
Verordnung § A1-1 und Merkblatt vollständig abgeglichen: 26 Gemeinden, Region 1 genau Schaffhausen
(BFS 2939) und Neuhausen am Rheinfall (2937), alle übrigen Region 2 — 0 Abweichungen.

**Gewählt, nicht belegt** (Fragen an die SVA: FRAGEN-AN-DIE-AEMTER.md, Punkt 24 — ⟨umnummeriert 28.09.2026 abends, vorher 8⟩):
- Kinder-Mindestanspruch 80 % auf die **Richtprämie** des Kindes, sobald nach § 10 ein Anspruch besteht.
- Aufteilung des Rests nach § 13bis Abs. 1 mit oder ohne Kinder: geben beide Lesarten mit dem Deckel
  auf die eigene Prämie verschiedene Beträge, zeigt die App keinen (`offen: 'mindestanspruch'`).
- Mit Kindern und Differenz zwischen 0 und Fr. 100: keine Zahl (§ 13 Abs. 2 gegen § 13bis Abs. 2).
- Steuerliches Reineinkommen für den Entlastungsabzug = Nettoeinkommen − erfasste 3a-Einzahlung.
- Rundung auf ganze Franken (keine Regel gefunden).

**Bewusst nicht gebaut:** Paare/Konkubinat/mehrere Erwachsene · junge Erwachsene und Kinder über 18 ·
Quellenbesteuerte, Grenzgänger:innen, EL- und Sozialhilfebeziehende · Negativsaldo aus Grundeigentum
und Zuwendungen (§ 12 Abs. 1 lit. d/e) · `anmeldefristVorbei` (die Leser zeigen sonst den Luzerner
Fristtext — offen im PR).

**Nachtrag Fachprüfung #471 (28.09.2026 abends):**
- ⟨korrigiert⟩ Frist: `anmeldefristVorbei` jetzt gesetzt (Dekret § 15 Abs. 3, § 14 Abs. 3: ohne Antrag
  verwirkt), eigener Text `ipv.shFristNichtAbgezogen`; Budget, KK-Last und Prämienbeleg ziehen nach dem
  30.04. nichts mehr ab. Die Zeile «Bewusst nicht gebaut: `anmeldefristVorbei`» unten gilt nicht mehr.
- Richtung sichtbar: `vorbehaltSH` und `shKeinAnspruch` sagen, dass die SVA mit dem Reineinkommen rechnet
  (nach Berufskosten, mind. 2'000, und Versicherungsabzug, 3'750 — Wegleitung 2022, für 2024 nicht
  nachgeprüft) und der Betrag hier eher zu tief ist (36'000 netto: App 1'222, mit diesen Abzügen ≈ 2'377).
- Unterhaltsbeiträge (StG Art. 25 lit. f erhalten, Art. 35 Abs. 1 lit. c bezahlt): nicht gerechnet
  (Rahmen-PR), im Vorbehalt mit Richtung je Feld genannt.
- Kinder: zweiter Vorbehalt `ipv.shKinderVorbehalt` (Anteil über der Kinderprämie ⇒ zu hoch; Mindestanspruch
  nur mit Anspruch ⇒ allenfalls zu tief), neue Fragen 6–8 an die SVA.
- Junge Erwachsene und Kinder über 18: Grund `ausbildung` statt `alter`/`haushalt`.

**Folge:** `CANTONAL_IPV.SH` → `maxIncome` null (die Versand-Grenzwerte sind keine Anspruchsgrenze),
Musterwerte entfernt, `noteKey` von «Antrag bei AHV-Zweigstelle» auf «Antrag bei SVA SH» (Dekret
§ 15: Antrag bei der AHV-Ausgleichskasse).

---

## AR — Appenzell Ausserrhoden

**Beurteilung:** abbildbar
**Modell (kurz):** Richtprämie minus Selbstbehalt 46 % von (massgebendes Einkommen − allgemeiner Lebensbedarf − 2'000 je Kind); harte Obergrenzen Einkommen (Alleinstehende 35'000) und Vermögen (120'000 / 200'000); Kinder 80 %, junge Erw. in Ausbildung 50 % der Richtprämie
**Zuständig / Weg:** Sozialversicherungen Appenzell Ausserrhoden (SOVAR), Herisau; Berechtigte werden angeschrieben; **Antrag** 01.01.–31.03.2026, danach verwirkt (Frist für 2026 abgelaufen)
**Gültigkeit:** 2026 definitiv (Merkblatt 2026, Regierungsratsfestlegung laut Medienmitteilung 12.12.2025)

### Rechenmodell
> «Die Höhe der Prämienverbilligung entspricht der Differenz zwischen Richtprämie und Selbstbehalt.» — Art. 13 Abs. 1 EG zum KVG, Quelle [2]

> «Die Prämien werden verbilligt, soweit sie den vom Regierungsrat festgelegten Selbstbehalt übersteigen. Der Selbstbehalt entspricht 46% aus der Differenz zwischen dem massgebendem Einkommen und dem allgemeinen Lebensbedarf» — Quelle [1]

> «Anrechenbares Einkommen: Grundlage für die Berechnung des Selbstbehalts. Es bemisst sich aus dem massgebenden Einkommen abzüglich des allgemeinen Lebensbedarfs und abzüglich eines vom Regierungsrat festzulegenden Betrags je Kind und junger Erwachsener in Ausbildung» — Art. 2 Abs. 1 lit. f EG zum KVG, Quelle [2]

> «Wird eine (oder beide) dieser Obergrenzen überschritten, besteht kein Anspruch auf Prämienverbilligung.» — Quelle [1]

> «Bis zur Obergrenze der Bezugsberechtigung werden die Richtprämien für Kinder und junge Erwachsene in Ausbildung im Umfang des vom Regierungsrat festgelegten Prozentsatzes verbilligt.» — Art. 11 Abs. 2 EG zum KVG, Quelle [2]

> «Personen, die gemeinsam besteuert werden, haben einen gemeinsamen Anspruch auf Prämienverbilligung.» — Quelle [1]

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Selbstbehalt | «46%» der Differenz MGE − allgemeiner Lebensbedarf | [1], [3] |
| Richtprämie Erwachsene (Jahr) | «CHF 6'025.20» | [1] |
| Richtprämie junge Erwachsene | «CHF 4'233.60» | [1] |
| Prämie junge Erwachsene in Ausbildung (50%) | «CHF 2'116.80» | [1] |
| Prämie minderjährige Kinder (80%) | «CHF 1'114.80» | [1] |
| Allgemeiner Lebensbedarf Alleinstehende ohne Kinder | «CHF 20'670.00» | [1] |
| Allgemeiner Lebensbedarf Verheiratete und Alleinerziehende mit Kindern | «CHF 31'005.00» | [1] |
| Abzug pro Kind | «CHF 2'000.00» (Medienmitteilung [3] nennt ebenfalls 2'000 Fr.) | [1], [3] |
| Obergrenze MGE Alleinstehende ohne Kinder | «CHF 35'000.00» | [1] |
| Alleinerziehende mit 1 / 2 / 3 / 4 / 5+ Kindern | 46'200 / 47'000 / 50'400 / 56'700 / 63'000 | [1] |
| Verheiratete ohne Kinder | «CHF 55'000.00» | [1] |
| Verheiratete mit 1 / 2 / 3 / 4 / 5+ Kindern | 68'200 / 75'900 / 76'000 / 77'000 / 81'000 | [1] |
| Obergrenze steuerbares Vermögen Alleinstehende und Alleinerziehende | «CHF 120'000.00» | [1] |
| Obergrenze steuerbares Vermögen Verheiratete | «CHF 200'000.00» | [1] |
| Vermögensaufrechnung im MGE | «Aufrechnung 15 Prozent des steuerbaren Vermögens» | [1] |
| Höchstbetrag | nicht höher als Prämie «mit der ordentlichen Franchise (CHF 300.00)» | [1] |
| Kantonsrat-Kredit 2026 | 39,02 Mio. Fr. (Bund 23,2 / Kanton 15,8 Mio.) — aus Abruf-Zusammenfassung, nicht wörtlich geprüft | [3] |

Hinweis zur Rechtsgrundlage: Das Gesetz (Stand 1. Januar 2017) nennt andere Obergrenzen (z. B. Alleinerziehende mit 1 Kind Fr. 42 000.-, Vermögen Fr. 150 000.- / 250 000.-), erlaubt dem Regierungsrat aber, «von den Beträgen in Abs. 1 lit. a um maximal 10 % und von jenen in Abs. 1 lit. b um maximal 20 %» abzuweichen (Art. 12 Abs. 2, Quelle [2]). Die Merkblatt-Werte 2026 liegen innerhalb dieses Rahmens (Vermögen: genau −20 %; die Medienmitteilung [3] erwähnt die um 20 % herabgesetzte Vermögensgrenze — nur als Zusammenfassung gelesen, nicht wörtlich zitiert).

Eigene Nachrechnung (kein Beleg): Alleinstehende/r ohne Kinder: IPV = 6'025.20 − 0,46 × (MGE − 20'670); voller Betrag bis MGE 20'670, Nullpunkt bei ca. 33'768 (unter der Obergrenze 35'000).

### Massgebendes Einkommen
> «Das massgebende Einkommen entspricht dem steuerbaren Einkommen nach der letzten rechtskräftigen Steuerveranlagung, korrigiert um die nachstehenden Faktoren: Aufrechnung 15 Prozent des steuerbaren Vermögens · Aufrechnung Liegenschaftsaufwand · Aufrechnung Säule 3a von Personen, die zusätzlich über ihre Erwerbstätigkeit einer beruflichen Vorsorge unterstellt sind · Aufrechnung Säule 3a von Personen, die keiner beruflichen Vorsorge unterstellt sind, soweit der Betrag CHF 10'000 übersteigt · Aufrechnung Einkaufsbeiträge an Einrichtungen der beruflichen Vorsorge · Aufrechnung der Vorjahresverluste · […]» — Quelle [1] (Aufzählung gekürzt; Grundlage Art. 19 EG zum KVG, [2])

> «Steuerbares Einkommen: Gesamte steuerbare Einkünfte abzüglich der zu ihrer Erzielung notwendigen Kosten (= Reineinkommen) und abzüglich der Sozialabzüge» — Art. 2 Abs. 1 lit. c EG zum KVG, Quelle [2]

Sonderfälle: EL-Beziehende über die EL (ohne Antrag); Sozialhilfebeziehende «höchstens auf die ganze Richtprämie» ([1], Art. 15 EG zum KVG [2]).

### Abweichung zur App
Die App führt `maxIncome` 42'000 und `subsidySingle` 2'100 (Modell «flat»); belegt ist für Alleinstehende eine Obergrenze von 35'000 und ein Betrag von bis zu 6'025.20 Fr., abnehmend um 46 % des Einkommens über 20'670 — kein Pauschalbetrag.

### Offen / nicht gefunden
- Die Gesetzessammlung (ar.clex.ch) zeigt EG zum KVG und Verordnung nur mit «Stand 1. Januar 2017»; die Regierungsratsbeschlüsse mit den Werten 2026 selbst wurden nicht gefunden — Zahlen stammen aus dem SOVAR-Merkblatt 2026 und der Medienmitteilung. ⟨28.09.2026: «Stand 2017» ist der geltende Stand — Medienmitteilung 31.10.2025: «Das derzeit gültige Gesetz stammt aus dem Jahre 2017.»⟩
- Eine Teilrevision des EG zum KVG («flexibler gestalten», Medienmitteilung 31.10.2025) ist in Arbeit; Inkraftsetzung nicht genannt — für 2027 prüfen.
- ~~Mindestauszahlungsbetrag: Gesetz erlaubt Ausschluss (Art. 13 Abs. 2), Betrag 2026 nicht gefunden.~~ ⟨korrigiert 28.09.2026: V zum KVG Art. 13 Abs. 1 «Beträge unter 20 Franken werden nicht ausbezahlt.» — siehe Nachprüfung⟩
- Anwendung von Lebensbedarf für Verheiratete **ohne** Kinder (Merkblatt nennt nur «Verheiratete und Alleinerziehende mit Kindern» 31'005) — Wortlaut mehrdeutig; das Gesetz verweist auf Art. 10 Abs. 1 lit. a Ziff. 1/2 ELG (Ehepaare = Ziff. 2).

### Quellen
1. Merkblatt über die Verbilligung der Prämien für die obligatorische Krankenpflege-Grundversicherung im Jahr 2026, Sozialversicherungen Appenzell Ausserrhoden (SOVAR), ohne Datum (2026). https://www.sovar.ch/uploads/SOVAR/Formulare/AK/Beitraege/Merkblatt-IPV-2026.pdf (Seite: https://www.sovar.ch/dienstleistungen/pr%C3%A4mienverbilligung-ipv) — abgerufen 16.09.2026
2. Gesetz über die Einführung des Bundesgesetzes über die Krankenversicherung (EG zum KVG), bGS 833.14, Stand 1. Januar 2017. https://ar.clex.ch/api/de/versions/1156/pdf_file (Eintrag: https://ar.clex.ch/app/de/texts_of_law/833.14) — abgerufen 16.09.2026
3. Medienmitteilung «Regierungsrat legt individuelle Prämienverbilligung 2026 fest», Kanton Appenzell Ausserrhoden, 12.12.2025. https://ar.ch/schnellzugriff/medienmitteilungen-der-kantonalen-verwaltung/detail/news/regierungsrat-legt-individuelle-praemienverbilligung-2026-fest/ — abgerufen 16.09.2026
4. Medienmitteilung «Zustimmung zur flexibleren Ausgestaltung der Prämienverbilligung», Kanton Appenzell Ausserrhoden, 31.10.2025. https://ar.ch/schnellzugriff/medienmitteilungen-der-kantonalen-verwaltung/detail/news/zustimmung-zur-flexibleren-ausgestaltung-der-praemienverbilligung/ — abgerufen 16.09.2026
5. Verordnung zum EG zum KVG (V zum KVG), bGS 833.141, Stand 1. Januar 2017 (Vermögensanteil «15 Prozent des steuerbaren Vermögens»). https://ar.clex.ch/api/de/versions/1167/pdf_file — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App — `src/config/ipvAppenzellAusserrhoden.js`)

**An der Quelle nachgeprüft 28.09.2026.** Messweg: API-Route `ar.clex.ch/api/de/texts_of_law/<nr>` und
`…/api/de/versions/<id>/pdf_file`, Gegenprobe `texts_of_law/833.199` → 404, `versions/9999999` → 404;
Merkblatt über `curl` + `pdftotext`, Gegenprobe `Merkblatt-IPV-2099.pdf` → 404; Medienmitteilungen
Gegenprobe erfundener Pfad → 404.

**Fassungen:**
- EG zum KVG bGS 833.14: «Aktuelle Version in Kraft seit: 01.01.2017 (Beschlussdatum: 13.06.2016)», Version 1156.
- V zum KVG bGS 833.141: «Aktuelle Version in Kraft seit: 01.01.2017 (Beschlussdatum: 27.09.2016)», Version 1167.
- Medienmitteilung 31.10.2025: «Das derzeit gültige Gesetz stammt aus dem Jahre 2017.» Die Teilrevision
  («flexibler») ist vom Regierungsrat «zuhanden des Kantonsrates verabschiedet», nicht in Kraft.
- SOVAR «Merkblatt … im Jahr 2026» (PDF erstellt 18.12.2025) — alle Zahlen oben bestätigt, wörtlich.
- Medienmitteilung 12.12.2025: «Nach den Vorgaben des Bundes müssen die Prämien für Kinder zu 80 %
  verbilligt werden. […] Der Kinderabzug wird bei 2‘000 Franken belassen. Die herabgesetzten
  Obergrenzen beim Vermögen um 20 % und die Anpassungen beim Einkommen werden beibehalten. Der
  Selbstbehalt wird auf 46 % festgelegt.» ⟨korrigiert: die Zeile «nur als Zusammenfassung gelesen»
  oben ist jetzt wörtlich belegt⟩
- SOVAR «Prämienverbilligung bei Zuzug aus dem Ausland — Antrag für das Jahr 2026»: «Für Personen mit
  Jahrgang 2001 oder jünger: Befinden Sie sich am 1.1.2026 in Ausbildung?», «Kinder der Jahrgänge
  2008 - 2026», «Bitte das Antragsformular bei den Sozialversicherungen Appenzell Ausserrhoden einreichen.»
- Steuergesetz bGS 621.11, Versionen 1633 (01.03.2024) und 1634 (01.01.2025): Art. 38 Abs. 1 lit. a
  (Kinderabzug), Anhang 1 «Betrag per 1. Januar 2024»: Ziff. 1 **5'300**, Ziff. 2 **7'400**, Ziff. 3
  **11'600**; Art. 51 Abs. 1: «b) für alle übrigen steuerpflichtigen Personen Fr. 75 000.–; c) zusätzlich
  für jedes minderjährige Kind … Fr. 25 000.–». Alleinstehende ohne Kinder haben keinen Sozialabzug.

**Neu gelesen (Verordnung):**
> «Zum steuerbaren Einkommen werden hinzugezählt: a) der Betrag an die Säule 3a von Personen, die keiner
> Vorsorgeeinrichtung nach Art. 80 [BVG] angehören, der 10 000 Franken übersteigt; […] d) 15 Prozent des
> steuerbaren Vermögens.» — Art. 5 Abs. 1

> «Der Anspruch auf Prämienverbilligung beginnt: a) mit dem der Geburt folgenden Monat» — Art. 6 Abs. 1

> «Die Prämienverbilligung übersteigt die Höhe der Prämie für die obligatorische Krankenversicherung mit
> der ordentlichen Franchise und mit Unfalldeckung nicht.» — Art. 7 Abs. 1

> «Personen, die Anspruch auf Prämienverbilligung erheben, reichen ihren Antrag bis spätestens 31. März
> bei der AHV-Gemeindezweigstelle der Gemeinde ein […]» · Abs. 2: in Härtefällen «bis spätestens
> 30. April» — Art. 10

> «Beträge unter 20 Franken werden nicht ausbezahlt.» — Art. 13 Abs. 1

**Neu gelesen (Gesetz):** Art. 11 Abs. 2 (Kinder «bis zur Obergrenze … im Umfang des … Prozentsatzes
verbilligt»), Art. 12 Abs. 1/2 (Obergrenzen 2017 und Spielraum ±10 % / ±20 % — die Werte 2026 liegen
darin), Art. 16 Abs. 1 lit. c/d und Abs. 2 (Stichtag 1. Januar), Art. 19 Abs. 1 lit. a–i, Art. 20
(Abweichung über 20 %), Art. 21 (Rückerstattung), Art. 22 (Verwirkung).

**Kein amtliches Berechnungsbeispiel** (Merkblatt, SOVAR-Seite, Formular). Prüfsteine: Handrechnungen
aus dem Wortlaut — 24'000 → 6'025.20 − 46 % × 3'330 = **4'493.40**; Nullpunkt Alleinstehende
20'670 + 6'025.20 / 0,46 = **33'768.26** (unter der Obergrenze 35'000, die darum für Alleinstehende
nicht wirkt); Obergrenzen 2026 innerhalb ±10 % der Gesetzesbeträge.

**Prämienregion:** eine (BAG-Daten der App: alle 20 AR-Gemeinden Region 0); Richtprämie kantonsweit
(Art. 2 lit. a EG). Darum ohne PLZ und mit eigenem Satz `ipv.jahrAR` statt `ipv.jahrOhneRegion` (der den
Aargau nennt) — `jahrKey` in `PremiumSubsidy.jsx`, wortgleich wie in den Zweigen UR/SZ.

**Gewählt, nicht belegt** (FRAGEN-AN-DIE-AEMTER.md, Punkt 25 — ⟨umnummeriert 28.09.2026 abends, vorher 9, dann 11⟩): Kinder fest 80 % (Art. 11 Abs. 2) und
keine Zahl im Band Selbstbehalt > Richtprämie unter der Obergrenze · Deckel = Prämie mit Fr. 300
Franchise und Unfall ⇒ keine Zahl, wenn der Betrag über der erfassten Prämie liegt · Steuerjahr 2024 für
den Kinderabzug · erfasster BVG-Beitrag = Vorsorgeeinrichtung, sonst beide Fälle rechnen · Rundung auf
ganze Franken.

**Bewusst nicht gebaut:** Paare · junge Erwachsene · Kinder nach dem 1. Januar geboren · Quellen-
besteuerte/EU · EL/Sozialhilfe · Aufrechnungen Art. 19 lit. c–f, h, i · `anmeldefristVorbei`.

**Folge:** `CANTONAL_IPV.AR` → `maxIncome` 35'000 (amtlich publiziert, je Haushalt vom Modul gesetzt),
Musterwerte entfernt; `noteKey` bleibt «Antrag bei SVA AR» (Formular 2026: «bei den
Sozialversicherungen Appenzell Ausserrhoden einreichen»; Art. 10 V nennt noch die
Gemeindezweigstelle — Frage 6).

**Nachtrag Fachprüfung #480 (28.09.2026 abends):**
- ⟨korrigiert⟩ Antragsstelle: `noteKey` jetzt «Antrag bei AHV-Zweigstelle Gemeinde» und `arFristLaeuft`
  «bei der AHV-Zweigstelle der Wohngemeinde» (V Art. 10 Abs. 1); die SOVAR schreibt mutmasslich Berechtigte an
  (Medienmitteilung 12.12.2025). Das Formular mit der SOVAR als Stelle gilt nur bei Zuzug aus dem Ausland.
- Richtung der Näherung jetzt sichtbar: die App rechnet mit dem Nettoeinkommen, das steuerbare Einkommen ist
  wegen Berufskosten und Versicherungsabzug (StG Art. 35 Abs. 1 lit. g, bis Fr. 2'700) meist tiefer — mit 46 %
  Selbstbehalt wirkt das stark (Prüfung: 30'000 netto → App 1'733, mit −2'700 schon 2'975). `vorbehaltAR` und
  `arKeinAnspruch` sagen «eher höher» und «ein Antrag lohnt sich». Nicht gerechnet (Produktentscheid).
- Frist: `anmeldefristVorbei` jetzt gesetzt, mit eigenem Text `ipv.arFristNichtAbgezogen` (Leser wie FR,
  `fristNichtAbgezogenKey`). Budget, KK-Last und Prämienbeleg ziehen nach dem 31.03. nichts mehr ab.
- Säule 2: ein ausdrücklich erfasster BVG-Beitrag 0 gilt als «keine Pensionskasse» (wie GR), leer bleibt unbekannt.
- `offenGrund.praemieFranchise` nennt die belegte Untergrenze («mindestens so hoch wie die erfasste Prämie»).
  Eine Anzeige als Spanne «mindestens/höchstens» wäre ein neuer Zustand — Produktentscheid, im PR notiert.
- «höchstens möglich» = Richtprämie + Kinderbetrag, nicht mehr an der erfassten Prämie gedeckelt.
- `arFristVorbei` nennt die Ausnahme Zuzug aus dem Ausland (V Art. 6 Abs. 1 lit. b).

---

## AI — Appenzell Innerrhoden

**Beurteilung:** abbildbar
**Modell (kurz):** Richtprämie (Summe Haushalt) minus Selbstbehalt 7–12 % des massgebenden Gesamteinkommens (gestuft +0,125 %/Fr. 1'000 zwischen 45'000 und 85'000); Kinder/JE in Ausbildung Mindest-IPV 80 %/50 % der Richtprämie bis MGE 75'000
**Zuständig / Weg:** Gesundheitsamt AI; automatisch ermittelt, kein Antrag («Es muss kein Antrag gestellt werden»); provisorische IPV auf Gesuch mit Formular; EL-Beziehende über Kantonale Ausgleichskasse
**Gültigkeit:** 2026 definitiv (Merkblatt IPV 2026, PDF erstellt 09.12.2025)

### Rechenmodell
> «Die IPV berechnet sich aus der Differenz zwischen der Richtprämie und dem Selbstbehalt. Bei Personen, die einen Gesamtanspruch auf Prämienverbilligung haben, werden die Richtprämien zusammengezählt.» — Quelle [1], Ziff. 3

> «Bei einem Gesamteinkommen von bis und mit Fr. 45'000.– liegt der Selbstbehalt bei 7.00%, des massgebenden Gesamteinkommens; Bei einem Gesamteinkommen von Fr. 85'000.– und darüber liegt der Selbstbehalt bei 12.00%, […] dazwischen steigt der Selbstbehalt pro Fr. 1'000.– Gesamteinkommen schrittweise um 0.125%.» — Quelle [1], Ziff. 3.2

> «Die IPV für Kinder wird auf 80 % und für junge Erwachsene in Ausbildung auf 50 % der Richtprämien angehoben, sofern das massgebende Gesamteinkommen Fr. 75'000.- nicht übersteigt. Die IPV einer über 25-jährigen Person wird nie angehoben.» — Quelle [1], Ziff. 3.3

Rechenbeispiel im Merkblatt (Stufenlogik): «Selbstbehalt (7% + 15 x 0.125% = 8.875% von Fr. 60‘000.–)» — Quelle [1], Ziff. 3.4

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Richtprämie Erwachsene (Jg. 2000 und älter) | Fr. 4'640 / Jahr | [1] Ziff. 3.1 |
| Richtprämie junge Erwachsene (Jg. 2001–2007) | Fr. 3'446 / Jahr | [1] Ziff. 3.1 |
| Richtprämie Kinder (Jg. 2008 und jünger) | Fr. 1'034 / Jahr | [1] Ziff. 3.1 |
| Selbstbehalt bis MGE Fr. 45'000 | 7,00 % des MGE | [1] Ziff. 3.2 |
| Selbstbehalt ab MGE Fr. 85'000 | 12,00 % des MGE | [1] Ziff. 3.2 |
| Stufe dazwischen | +0,125 % pro Fr. 1'000 MGE | [1] Ziff. 3.2 |
| Mindest-IPV Kind (bis MGE 75'000) | 80 % Richtprämie = Fr. 827.20 («Erhöhung … auf Fr. 827.20 pro Kind») | [1] Ziff. 3.3/3.4 |
| Mindest-IPV junge Erwachsene in Ausbildung (bis MGE 75'000) | 50 % Richtprämie = Fr. 1'723 | [1] Ziff. 3.3/3.4 |
| Vermögensanrechnung | 10 % des steuerpflichtigen Gesamtvermögens (kein fester Vermögens-Grenzwert genannt) | [1] Ziff. 2 |
| Mindestanspruch für Auszahlung | Fr. 100 («ab einem Anspruch oder Gesamtanspruch von Fr. 100.–») | [1] Ziff. 4 |
| Schwelle Alleinanspruch junge Erwachsene | MGE über Fr. 12'000 | [1] Ziff. 2.2 |
| Sozialhilfebeziehende (Stichtag 1.1.2026) | volle Richtprämie ohne Selbstbehalt, max. tatsächliche Prämie | [1] Ziff. 3.5 |
| Einkommensgrenze | **keine publizierte Grenze** — ergibt sich rechnerisch aus Richtprämie = Selbstbehalt (abgeleitet, nicht amtlich: Einzelperson ohne Kinder ca. MGE Fr. 55'000–56'000; bei 55'000 Selbstbehalt 8,25 % = 4'537.50 < 4'640, bei 56'000 8,375 % = 4'690 > 4'640) | abgeleitet aus [1] |

Kontrolle mit amtlichem Beispiel: Alleinstehend, MGE 20'000 → 4'640 − 7 % × 20'000 = 3'240; Merkblatt: «Total IPV = Richtprämie minus Selbstbehalt Fr. 3'240.00» [1].

### Massgebendes Einkommen
> «steuerpflichtiges Gesamteinkommen; 10% des steuerpflichtigen Gesamtvermögens; Unterhalts- und Verwaltungskosten für Grundstücke des Privatvermögens, soweit sie den Pauschalabzug von 20% der entsprechenden Erträge übersteigen; Beiträge an anerkannte Formen der gebundenen Selbstvorsorge (Säule 3a); Einkaufsbeiträge an Einrichtungen der beruflichen Vorsorge; sämtliche Einkommen, die über das [BGSA] abgerechnet werden.» — Quelle [1], Ziff. 2

> «Das massgebende Gesamteinkommen wird in der Regel auf der Grundlage der definitiven Steuerveranlagung 2024 berechnet.» — Quelle [1], Ziff. 2

Quellensteuerpflichtige ohne ordentliche Veranlagung: «Bruttoeinkommen reduziert um einen Pauschalabzug von 20%» [1]. Einkünfte nach Art. 22ter und 23 Abs. 1bis StG werden auf 100 % aufgerechnet [1].

### Abweichung zur App
Der App-Wert (maxIncome/subsidySingle) wurde mir nicht übergeben; belegter Vergleichswert: Einzelperson erhält bei MGE 0 die volle Richtprämie Fr. 4'640 und nicht linear abnehmend, sondern 4'640 − gestufter Selbstbehalt; eine feste Einkommensgrenze gibt es in AI nicht (Nullpunkt Einzelperson rechnerisch ca. Fr. 55'000–56'000 MGE). Der lineare App-Abbau bildet die Stufenlogik nicht ab.

### Offen / nicht gefunden
- ~~Standeskommissionsbeschluss GS 832.501 (Rechtsgrundlage, Art. 5 Abs. 5 StKB) nicht selbst geöffnet; Werte stammen aus dem amtlichen Merkblatt, das auf den StKB verweist.~~ ⟨erledigt 28.09.2026, siehe Nachprüfung⟩
- Ob die 0,125-%-Stufe auf angefangene oder volle Fr. 1'000 wirkt, ist im Merkblatt nur über die Beispiele (60'000 → 15 Stufen, 75'000 → 30 Stufen) erkennbar; für Zwischenwerte (z. B. 60'500) nicht wörtlich geregelt.
- Keine separate Vermögensgrenze publiziert (nur 10 %-Anrechnung).

### Quellen
1. Merkblatt zur individuellen Prämienverbilligung (IPV) 2026 (AI 511.2-34.5-1358131), Kanton Appenzell Innerrhoden, Gesundheitsamt, Stand PDF 09.12.2025. https://www.ai.ch/themen/gesundheit-alter-und-soziales/individuelle-praemienverbilligung/merkblatt-ipv/merkblatt-ipv-2024/@@download/file/Merkblatt%20IPV%202026.pdf — abgerufen 16.09.2026 (HTTP 200, per curl + pdftotext gelesen)

### Nachprüfung 28.09.2026 (K31, Einbau in die App — `src/config/ipvAppenzellInnerrhoden.js`)

**An der Quelle nachgeprüft 28.09.2026.** Messweg: API-Route `ai.clex.ch/api/de/texts_of_law/<nr>` und
`…/api/de/versions/<id>/pdf_file(_with_annexes)`, Gegenprobe `texts_of_law/832.599` → 404,
`versions/99999999` → 404; Merkblatt über `curl` + `pdftotext` (gleiche Adresse wie oben, HTTP 200,
PDF 09.12.2025), ~~Gegenprobe «Merkblatt IPV 2099» → 404.~~ ⟨korrigiert 28.09.2026 nach der
Fachprüfung #485: die Gegenprobe, die 404 lieferte, hatte den **Objektpfad** geändert
(`…/merkblatt-ipv-2099/@@download/file/…`). Nur den **Dateinamen** zu ändern misst nichts — der Server
ignoriert ihn und liefert HTTP 200 mit derselben Datei (in der Prüfung byte-identisch gemessen). Gültige
Gegenprobe: Objektpfad `merkblatt-ipv-2099` → 404. Dazu: der Link zeigt auf einen Ablageort mit dem Namen
`merkblatt-ipv-2024`, der offenbar jährlich überschrieben wird — nach der nächsten Aktualisierung liefert er
still das Merkblatt 2027. Massgebend für 2026 ist AI 511.2-34.5-1358131, PDF vom 09.12.2025.⟩

**Fassungen:**
- StKB IPV GS 832.501: «Aktuelle Version in Kraft seit: 01.01.2026 (Beschlussdatum: 02.12.2025)»,
  Version 2395, «Stand 1. Januar 2026»; keine künftige Version (2027 nicht publiziert).
- Steuergesetz GS 640.000: «Aktuelle Version in Kraft seit: 01.01.2024 (Beschlussdatum: 30.04.2023)», Version 2302.

**Wortlaut StKB (neu gelesen, die Zahlen oben bestätigt):**
> «Die anrechenbaren Prämien werden verbilligt, soweit sie den von der Standeskommission im Anhang
> jährlich festzulegenden Prozentsatz der Summe übersteigen, die sich aus dem massgebenden
> Gesamteinkommen ergibt.» · Abs. 1bis: «Die Prämienverbilligung wird höchstens in der Höhe der
> effektiven Prämienlast gewährt.» · Abs. 2: «… die rechtskräftige definitive Steuerveranlagung im
> Kanton Appenzell I.Rh. des Vorvorjahres zum Anspruchsjahr …» · Abs. 5: Anhebung Kinder 80 % /
> junge Erwachsene in Ausbildung 50 % «sofern das massgebende Gesamteinkommen Fr. 75'000.-- nicht
> übersteigt» · Abs. 6: «ab einem Anspruch oder Gesamtanspruch von Fr. 100.-- pro Jahr» — Art. 5

> «Bezüglich der familiären und wirtschaftlichen Verhältnisse und des Wohnsitzes gilt als Stichtag der
> 1. Januar …» (Abs. 4) · «Der Gesamtanspruch … wird im Verhältnis der Richtprämien auf die
> berechtigten Personen aufgeteilt.» (Abs. 5) — Art. 3

> «Bei Personen mit einer Änderung des Zivilstandes im Vorjahr und bei Erwachsenen, deren
> massgebendes Gesamteinkommen im Vorvorjahr des Anspruchsjahres unter Fr. 12'000.-- lag, wird … auf
> die rechtskräftige definitive Steuerveranlagung für das Vorjahr gewartet …» — Art. 6 Abs. 5

> Anhang A1-1: «1. Die Richtprämien betragen für das Jahr 2026: a) für Kinder (Jahrgang 2008 und
> jünger) Fr. 1'034.--; b) für junge Erwachsene (Jahrgang 2001 bis 2007) Fr. 3'446.--; c) für
> Erwachsene (Jahrgang 2000 und älter) Fr. 4'640.--. 2. … a) 7% bei einem massgebenden
> Gesamteinkommen unter Fr. 45'000.--; b) 12% bei … Fr. 85'000.-- und darüber; c) dazwischen steigt
> der Selbstbehalt schrittweise um 0.125% pro Fr. 1'000.-- von 7% auf 12%.»
> ⟨Anmerkung: der StKB sagt «unter 45'000», das Merkblatt «bis und mit 45'000» — bei genau 45'000
> ergeben beide 7 %, keine Stufe.⟩

**Steuergesetz:** Art. 37 Abs. 1 lit. a «als Kinderabzug Fr. 6'000.-- für das erste und zweite und
Fr. 8'000.-- für jedes weitere … Kind» · Art. 38 Abs. 5 «Das steuerbare Gesamteinkommen wird auf die
nächsten hundert Franken abgerundet.» · Art. 45 Abs. 1 «a) für jeden Steuerpflichtigen Fr. 50'000.--;
b) für jedes minderjährige … Kind … zusätzlich Fr. 20'000.--», Abs. 3 auf 1'000 abgerundet.

**Prüfstein — alle vier Beispiele des Merkblatts (Ziff. 3.4) im Test Zahl für Zahl:** 20'000 → 1'400 /
**3'240** · Eltern + 2 Kinder, 60'000 → 11'348 − 5'325 = 6'023 + 556 = **6'579** · + junger Erwachsener
in Ausbildung, 75'000 → 14'794 − 8'062 = 6'732 + 867 = **7'599** · junger Erwachsener allein, 25'000 →
1'696 + 27 = **1'723**. Daraus abgeleitet (nicht zitiert): Selbstbehalt auf Franken **abgerundet**
(8'062.50 → 8'062), Anteile nach Art. 3 Abs. 5 auf Franken gerundet, Anhebung bis zum ganzen Franken
unter 80 % (827 statt 827.20).

**Prämienregion:** eine (BAG-Daten: alle 5 AI-Gemeinden Region 0) — ohne PLZ, eigener Satz `ipv.jahrAI`.

**Gewählt, nicht belegt** (FRAGEN-AN-DIE-AEMTER.md, Punkt 26 — ⟨umnummeriert 28.09.2026 abends, vorher 10⟩): Stufen je volle Fr. 1'000 ·
«steuerpflichtiges Gesamteinkommen» = steuerbares Einkommen nach Kinderabzug · Anhebung der Kinder bis
75'000 auch ohne Anspruch aus der Formel · Rundung.

**Nachtrag Fachprüfung #485 (28.09.2026):** erhaltene Alimente und Familienzulagen sind im Kanton
Einkommen (StG AI Art. 26 Abs. 1 lit. f, Art. 20 Abs. 1), fliessen in der App aber noch in keinem Kanton
ein — der Betrag ist dann zu hoch (Beispiel der Prüfung: 800 Alimente + 200 Zulage im Monat → 1'184 Fr./Jahr
zu viel). Nicht gerechnet (Rahmen-PR folgt), aber im sichtbaren Vorbehalt `ipv.vorbehaltAI` genannt. Ebenso
dort neu: alle drei gewählten Lesarten fallen zugunsten der Person aus — «der verfügte Betrag kann eher
tiefer ausfallen».

**Bewusst nicht gebaut:** Paare/Ehegatten/Konkubinat mit Kind · junge Erwachsene und Kinder über 18
(Gesamtanspruch nach Art. 3 Abs. 3 mit eigenem Einkommen unter 12'000) · Quellenbesteuerte, Art. 65a
KVG, EL, Sozialhilfe · Aufrechnungen Art. 5 Abs. 3 lit. c, e–g.

**Folge:** `CANTONAL_IPV.AI` → `maxIncome` null (keine publizierte Grenze; «ca. 55'000–56'000» oben ist
eigene Rechnung), Musterwerte entfernt, `noteKey` von «Antrag bei Sozialamt» auf «Automatische Prüfung
via Steuerdaten» (Merkblatt Ziff. 1: «Es muss kein Antrag gestellt werden»; StKB Art. 10).

---

## SG — St. Gallen

**Beurteilung:** abbildbar
**Modell (kurz):** Regionale Referenzprämie (3 Regionen) minus Belastungsgrenze in % des massgebenden Einkommens; Satz steigt linear pro Franken über einem Sockel (z. B. Alleinstehend ohne Kinder: 12,16 % bis 18'700, +0,0002 Prozentpunkte je Franken darüber); Vermögensgrenze 100'000; Minimalgarantie Kinder 80 % / JE in Ausbildung 50 % bis Einkommens-Obergrenze
**Zuständig / Weg:** SVA St.Gallen; Antrag nötig (vorausgefülltes elektronisches Anmeldeformular, Anschreiben voraussichtlich Berechtigter), Frist für ganzjährigen Anspruch 31. März 2026; EL-Beziehende ohne Anmeldung
**Gültigkeit:** 2026 definitiv (Regierungsbeschluss sGS 331.538 vom 9.12.2025, in Vollzug seit 1.1.2026)

### Rechenmodell
> «Die Verbilligung der Referenzprämien … beträgt 80 Prozent für Kinder und 50 Prozent für junge Erwachsene in Ausbildung.» — Quelle [2], Art. 19 Abs. 2

> «Für Alleinstehende ohne Kinder mit einem massgebenden Einkommen bis Fr. 18'700.– beträgt die Belastungsgrenze: 12,16 Prozent. Diese erhöht sich für das gesamte massgebende Einkommen um je 0,0002 Prozentpunkte für jeden Franken, um den es Fr. 18'700.– übersteigt.» — Quelle [1], Art. 5 Abs. 1

> «Für Verheiratete ohne Kinder mit einem massgebenden Einkommen bis Fr. 28'050.– beträgt die Belastungsgrenze: 12,16 Prozent. Diese erhöht sich … um je 0,0003 Prozentpunkte für jeden Franken, um den es Fr. 28'050.– übersteigt.» — Quelle [1], Art. 5 Abs. 2

Alleinstehende mit Kindern (Art. 5 Abs. 3): Sockel «Fr. 18'700.–, zuzüglich Fr. 9'350.– für jede weitere erwachsene Person bis zum vollendeten 25. Altersjahr und zuzüglich Fr. 5'610.– für jedes Kind», Satz «10,96 Prozent»; Zuwachs «0,0002 Prozentpunkte für die alleinstehende Person, zuzüglich 0,00005 … für jede weitere erwachsene Person bis zum vollendeten 25. Altersjahr und zuzüglich 0,00003 … für jedes Kind. Die maximale Erhöhung der Belastungsgrenze beträgt 0,0003 Prozentpunkte.» [1]

Verheiratete mit Kindern (Art. 5 Abs. 4): Sockel Fr. 28'050 (+9'350 je JE, +5'610 je Kind), Satz «12,41 Prozent»; Zuwachs «0,00025 Prozentpunkte für die Verheirateten, zuzüglich 0,00005 … je JE … und zuzüglich 0,00003 … für jedes Kind», maximal «0,00035 Prozentpunkte». [1]

Amtliches Beispiel: «Erwachsene, Region I, Referenzprämie CHF 6 285.60 / Abzüglich Selbstbehalt (Annahme: 12,16 Prozent von CHF 10 000.00) CHF 1 216.00 / Summe der Prämienverbilligung CHF 5 069.60» — Quelle [3], Ziff. 6

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Referenzprämie Erwachsene ab 26 — Region 1 / 2 / 3 | Fr. 6'285.60 / 5'879.40 / 5'681.40 | [1] Art. 3 |
| Referenzprämie Erwachsene bis 25 — Region 1 / 2 / 3 | Fr. 4'492.80 / 4'218.00 / 4'063.20 | [1] Art. 3 |
| Referenzprämie Kind — Region 1 / 2 / 3 | Fr. 1'462.80 / 1'351.20 / 1'306.80 | [1] Art. 3 |
| Belastungsgrenze Alleinstehend ohne Kinder | 12,16 % bis 18'700; +0,0002 Pp./Fr. darüber (auf gesamtes Einkommen) | [1] Art. 5 Abs. 1 |
| Belastungsgrenze Verheiratet ohne Kinder | 12,16 % bis 28'050; +0,0003 Pp./Fr. darüber | [1] Art. 5 Abs. 2 |
| Belastungsgrenze Alleinstehend mit Kindern | 10,96 % bis 18'700 (+9'350/JE, +5'610/Kind); Zuwachs 0,0002 (+0,00005/JE, +0,00003/Kind), max. 0,0003 Pp./Fr. | [1] Art. 5 Abs. 3 |
| Belastungsgrenze Verheiratet mit Kindern | 12,41 % bis 28'050 (+9'350/JE, +5'610/Kind); Zuwachs 0,00025 (+0,00005/JE, +0,00003/Kind), max. 0,00035 Pp./Fr. | [1] Art. 5 Abs. 4 |
| Obergrenze Einkommen für Minimalgarantie Kinder/JE (ordentlich besteuert) | Alleinst. 0 K. 41'700 · 1 K. 65'700 · 2 K. 65'700 · 3 K. 70'700 · 4 K. 75'700 · 5+ K. 80'700; Verh. 0 K. 62'600 · 1 K. 86'500 · 2 K. 86'500 · 3 K. 91'500 · 4 K. 96'500 · 5+ K. 101'500 | [1] Art. 6 |
| Obergrenze Bruttoeinkommen (quellenbesteuert) | Alleinst. 0 K. 55'600 … 5+ K. 107'500; Verh. 0 K. 83'500 … 5+ K. 135'400 (vollständig in [1] Art. 7) | [1] Art. 7 |
| Minimalgarantie Beträge R1/R2/R3 | JE in Ausbildung 2'246.40 / 2'109.20 / 2'031.60; Kinder 1'170.25 / 1'080.95 / 1'045.45 | [4] |
| Minimalgarantie Satz | Kinder 80 %, JE in Ausbildung 50 % | [2] Art. 19 Abs. 2 |
| Vermögensgrenze | steuerbares Vermögen über Fr. 100'000 → kein Anspruch; +20'000 je Kind bis 18, +40'000 je JE bis 25, höchstens 150'000 | [2] Art. 12 Abs. 3 |
| Kinderabzug vom massgebenden Einkommen | Fr. 4'000 je Kind/JE mit Familienzulage | [2] Art. 14 Abs. 1 |
| Mindestbetrag | «weniger als Fr. 100.– je Person und Jahr wird nicht ausgerichtet» | [2] Art. 20 |
| Einkommensgrenze allgemein | **keine publizierte feste Grenze** — ergibt sich aus Referenzprämie = Belastungsgrenze. Abgeleitet (nicht amtlich, eigene Rechnung mit 0,0002 Pp. = 0,000002 als Anteil), Alleinstehend ohne Kinder: IPV = 0 ab MGE ca. R1 38'833 / R2 37'112 / R3 36'255; unter Fr. 100 (keine Auszahlung) ab ca. R1 38'414 / R2 36'681 / R3 35'817 | abgeleitet aus [1], [2] |

### Massgebendes Einkommen
> «Grundlage für die Berechnung des massgebenden Einkommens bildet das nach kantonalem Steuerrecht ermittelte Reineinkommen der Steuerperiode des vorletzten Jahres vor dem Bezugsjahr» — Quelle [2], Art. 12 Abs. 1

> «Das massgebende Einkommen entspricht dem Reineinkommen: 1. zuzüglich 20 Prozent des steuerbaren Vermögens; 2. zuzüglich die Beiträge an die Gebundene Selbstvorsorge Säule 3a; 3. zuzüglich die Leistungen und Einkaufsbeiträge an Einrichtungen der beruflichen Vorsorge; 4. zuzüglich den Liegenschaftsaufwand, soweit dieser den Pauschalabzug von 20 Prozent der Mieteinnahmen übersteigt; 5. zuzüglich den Vorjahresverlusten …; 5bis. zuzüglich 75 Prozent des im vereinfachten Verfahren … abgerechneten Bruttolohns; … 6. abzüglich den Kinderabzug» (dazu 5ter freiwillige Zuwendungen/Parteispenden, 5quinquies–5septies je 30 % Eigenmietwert-/Beteiligungsabzug) — Quelle [2], Art. 12 Abs. 2

Für 2026 = Reineinkommen (Code 248) Steuerperiode 2024 [3]. Quellenbesteuerte: «Das massgebende Einkommen … wird zu 75 Prozent angerechnet.» [2] Art. 12bis Abs. 3

### Abweichung zur App
Der App-Wert (maxIncome/subsidySingle) wurde mir nicht übergeben. Belegt: Einzelperson erhält bei Einkommen 0 die regionale Referenzprämie (Fr. 5'681.40–6'285.60) und der Abbau ist nicht linear, sondern quadratisch (Satz steigt mit dem Einkommen); Nullpunkt Alleinstehend rechnerisch ca. Fr. 36'000–39'000 MGE je Region. Die Werte 41'700 usw. sind **keine** allgemeine Einkommensgrenze, sondern nur die Obergrenze für die Minimalgarantie Kinder/JE.

### Wortlaute, die der Code zitiert — nachgetragen 20.09.2026

Beim Bau von `src/config/ipvStGallen.js` wurden sechs Bestimmungen zitiert, die in dieser
Datei noch nicht standen. Die Fachprüfung vom 20.09. hat das gefunden: ein Zitat, das nur im
Code steht, ist aus dem Repo heraus nicht prüfbar — und genau so überlebt ein falsches Zitat.
Alle Texte unten aus den PDF der Gesetzessammlung, abgerufen 20.09.2026.

> «Für die Prämienverbilligung werden regionale Referenzprämien nach Massgabe der vom
> Bundesamt für Gesundheit festgelegten Prämienregionen angewendet.» — [1] Art. 1 Abs. 1

> «Die Zugehörigkeit zur Prämienregion richtet sich nach dem zivilrechtlichen Wohnsitz am
> 1. Januar des Jahres der Prämienverbilligung.» — [1] Art. 2 Abs. 1

> «Die Regierung legt jährlich bis 15. Dezember für das Folgejahr fest: a) die
> Referenzprämien; b) die Belastungsgrenze; c) die Obergrenze des Einkommens zur Verbilligung
> der Referenzprämien nach Art. 65 Abs. 1bis des Bundesgesetzes über die Krankenversicherung
> …; d) den Selbstbehalt für die Krankenpflege-Grundversicherung.» — [2] Art. 19 Abs. 1

> «Die Verbilligung der Referenzprämien nach Art. 65 Abs. 1bis des Bundesgesetzes über die
> Krankenversicherung vom 18. März 1994 beträgt 80 Prozent für Kinder und 50 Prozent für
> junge Erwachsene in Ausbildung. Vorbehalten bleibt eine weiter gehende Verbilligung nach
> Art. 65 Abs. 1 des Bundesgesetzes über die Krankenversicherung vom 18. März 1994.»
> — [2] Art. 19 Abs. 2

⚠️ Der zweite Satz trägt das ganze Garantie-Modell: **80 Prozent ist ein Boden, keine Decke.**
Die beiden Nennungen sind zwei verschiedene Bundesnormen — Abs. 1bis ist die
Mindestverbilligung für Kinder und junge Erwachsene, Abs. 1 die allgemeine kantonale
Verbilligung, die darüber hinausgehen darf. Ohne diesen zweiten Satz liest sich «beträgt
80 Prozent» wie eine Obergrenze; mit ihm ist die Lesart des Codes belegt.

> «Erhalten mehrere Personen eines Haushalts Prämienverbilligung, entspricht der Anteil einer
> Person dem Prozentsatz der Verbilligung der Referenzprämien.» — [2] Art. 21 Abs. 1

> «Für jedes in der Schweiz wohnhafte Kind bis zum vollendeten 18. Altersjahr oder für jede in
> der Schweiz wohnhafte junge erwachsene Person bis zum vollendeten 25. Altersjahr, für das
> oder für die eine Familienzulage … bezogen wird, vermindert sich das massgebende Einkommen
> um Fr. 4000.–.» — [2] Art. 14 Abs. 1

⚠️ **«für das eine Familienzulage bezogen wird»** ist eine Bedingung, die die App nicht prüft —
sie zieht den Abzug für jedes erfasste Kind ab. Das senkt das massgebende Einkommen und wirkt
damit nach oben. Im Modulkopf als bewusste Auslassung benannt.

> «Die massgebende Obergrenze des nach Art. 12 Abs. 2 Ziff. 1 bis 5septies der Verordnung …
> ermittelten Reineinkommens zur Verbilligung der Referenzprämien nach Art. 65 Abs. 1bis des
> Bundesgesetzes über die Krankenversicherung vom 18. März 1994 beträgt bei ordentlich
> besteuerten Personen: …» — [1] Art. 6 Abs. 1

⚠️ **«Ziff. 1 bis 5septies»** — der Kinderabzug ist Ziff. 6 und gehört ausdrücklich NICHT dazu.
Die Obergrenze misst also das Einkommen **vor** dem Kinderabzug. Der Code verglich zuerst das
Einkommen danach; korrigiert am 20.09.2026 nach der Fachprüfung.

### Deckel auf die effektive Prämie: Negativbefund mit Methode

ZH (§ 4 Abs. 3 EG KVG), BE (KKVV Art. 10 Abs. 1), AG (§ 7 Abs. 3 KVGG) und VD (LVLAMal
art. 16 al. 1bis) begrenzen die Verbilligung auf die tatsächlich fakturierte Prämie.
**Für St. Gallen wurde keine solche Bestimmung gefunden.**

Damit dieser Negativbefund nachvollziehbar ist — und nicht bloss eine Behauptung im Code —
hier die Methode (20.09.2026):

- Geprüfter Text: sGS 331.111, vollständiges PDF der Gesetzessammlung, 1524 Zeilen aus
  `pdftotext -layout`; dazu sGS 331.538 vollständig (6 Seiten).
- Suchbegriffe ohne Treffer: «effektiv», «tatsächlich», «nicht mehr als», «begrenzt»,
  «geschuldete Prämie», «Bruttoprämie».
- «höchstens» trifft **einmal** — die Vermögensobergrenze in Art. 12 Abs. 3 («höchstens
  jedoch bis zum Betrag von Fr. 150 000.–»). «übersteigt» trifft zweimal, beide Male im
  Liegenschaftsaufwand bzw. in einer Übergangsbestimmung von 1994.
- **Gegenprobe:** dieselbe Suche findet «Referenzprämie» (7×), «Belastungsgrenze» (7×),
  «Mindestbetrag» (1×) und «Kinderabzug» (4×) — und ein erfundenes Wort 0×. Die Suche
  funktioniert also; das Fehlen ist ein Befund, kein Messfehler.

🛑 **Was das NICHT beweist:** dass es die Regel nirgends gibt. Sie könnte in einer
Weisung, einem Kreisschreiben oder in der Praxis der SVA stehen. Das Risiko ist beträchtlich:
Wer in Region 1 eine günstige Prämie von 280/Monat zahlt, sähe 6'286 statt höchstens 3'360.
Darum steht die Frage auf der Liste an die Ämter, und der Vorbehalt in der App sagt
ausdrücklich, dass sich die Verbilligung an der Referenzprämie bemisst.

### Prämienregionen: gegen die SVA-Liste geprüft

Die Recherche vom 16.09. hielt fest, die Gemeinde-Zuordnung (Formular 4050) sei nicht erfasst.
Nachgeholt am 20.09.2026: `form_4050` (Stand 01.23) gegen die BAG-Daten der App
(`src/data/praemienRegionen.js`, Stand 2026), zwölf Gemeinden über alle drei Regionen —
Altstätten, Oberriet, Wattwil, St.Gallen, Wil, Gossau, Rapperswil-Jona, Bad Ragaz, Widnau,
Buchs (SG), Flawil, Mels. **Keine Abweichung.**

🛑 Zwei eigene Messfehler auf dem Weg dorthin, beide derselbe Typ:
1. Eine geratene BFS-Nummer (3231) wurde für Altstätten gehalten — sie gehört zu **Au (SG)**.
   Daraus entstand kurzzeitig der Befund «Altstätten weicht ab». Altstätten ist 3251.
2. Ein Prüfskript fiel bei unbekanntem Gemeindenamen auf den ersten Treffer der PLZ zurück.
   Weil die Gemeinde in den Daten «Buchs (SG)» heisst und nicht «Buchs», mass es **Grabs**.
   Daraus entstand kurzzeitig der Befund «Buchs weicht ab».

Beide Male: **ein Negativbefund aus geratener Eingabe misst die eigene Vermutung.**
Richtig ist, die Prüf-Eingabe aus der Quelle zu ziehen und den Rückfall laut scheitern zu
lassen, statt still etwas anderes zu messen.

### Offen / nicht gefunden
- Online-Rechner SVA (svasg.ch/ipv-berechnung) für eine Gegenprobe der abgeleiteten Nullpunkte per GET abgefragt: HTTP 500 — Gegenprobe nicht möglich.
- Wörtliche Auslegung «0,0002 Prozentpunkte für jeden Franken» als Anteil 0,000002 ist meine Umrechnung; amtliches Beispiel nur für Einkommen unter dem Sockel (12,16 % von 10'000) vorhanden.
- Zuordnung Gemeinde → Prämienregion (Formular 4050) nicht erfasst.
- Satz «Die Selbstbehalte beginnen … ab 10,96 Prozent» [3] bezieht sich auf Alleinstehende mit Kindern (Art. 5 Abs. 3 [1]).

### Quellen
1. Regierungsbeschluss über die Prämienverbilligung 2026 für Personen im Kanton St.Gallen (sGS 331.538, nGS 2025-071), Regierung des Kantons St.Gallen, vom 9.12.2025, Stand 1.1.2026. https://www.gesetzessammlung.sg.ch/api/de/versions/3847/pdf_file_with_annexes (kanonisch: https://www.gesetzessammlung.sg.ch/app/de/texts_of_law/331.538) — abgerufen 16.09.2026
2. Verordnung zum Einführungsgesetz zur Bundesgesetzgebung über die Krankenversicherung (sGS 331.111), Fassung in Vollzug seit 1.8.2026 (Erlassdatum 11.11.2025). https://www.gesetzessammlung.sg.ch/api/de/versions/3828/pdf_file_with_annexes — abgerufen 16.09.2026
3. Merkblatt Individuelle Prämienverbilligung (IPV) 2026, Form. 4100 01.26, SVA St.Gallen, PDF vom 22.12.2025. https://www.svasg.ch/online-schalter/pdf/form_4100.pdf — abgerufen 16.09.2026
4. Individuelle Prämienverbilligung (IPV) 2026 – Erläuterungen zur Verfügung, Form. 4200 01.26, SVA St.Gallen, PDF vom 03.12.2025. https://www.svasg.ch/online-schalter/pdf/form_4200.pdf — abgerufen 16.09.2026
5. Individuelle Prämienverbilligungen (IPV), SVA St.Gallen (Frist «jeweils bis 31. März»). https://www.svasg.ch/produkte/ipv/ — abgerufen 16.09.2026

---

## GR — Graubünden

**Beurteilung:** abbildbar — **gebaut (PR #467), an der Quelle nachgeprüft 28.09.2026**, siehe «Nachprüfung 28.09.2026» unten
**Modell (kurz):** Regionale Richtprämie (3 Regionen, 90 % der BAG-Durchschnittsprämie) minus Selbstbehalt nach Einkommenskategorie (5 % / 6,5 % / 8 % / 9 % / 10 % des anrechenbaren Einkommens); Kinder und JE in Ausbildung alternativ 100/75/50/25 % Verbilligung bis 65'000/70'000/75'000/80'000, höherer Betrag gilt
**Zuständig / Weg:** SVA Graubünden (AHV-Ausgleichskasse); Antrag (online oder bei SVA/AHV-Zweigstelle der Wohngemeinde), Frist 31.12.2026 (Posteingang); Vorschussleistung 65 % bei fehlender definitiver Veranlagung 2025; bisherige Beziehende erhalten von Amtes wegen Mitteilung über Vorschusszahlung und gelten als angemeldet
**Gültigkeit:** 2026 definitiv (Wegleitung IPV 2026, PDF vom 05.01.2026; Selbstbehalt-Stufen im Gesetz KPVG, Stand 1.1.2025)

### Rechenmodell
> «Die massgebenden Prämien werden verbilligt, soweit sie einen nach Einkommenskategorien abgestuften Selbstbehalt übersteigen.» — Quelle [2], Art. 8 Abs. 1

> «Der Selbstbehalt beträgt für anrechenbare Einkommen bis 10 000 Franken 5 Prozent, bis 20 000 Franken 6,5 Prozent und bis 30 000 Franken 8 Prozent. Er erhöht sich für jede weitere Einkommenskategorie von 10 000 Franken um je 1 Prozentpunkt bis 10 Prozent.» — Quelle [2], Art. 8 Abs. 2

> «Die massgebenden Prämien für Kinder und junge Erwachsene in Ausbildung werden wie folgt verbilligt: a) bis zu einem anrechenbaren Einkommen von 65 000 Franken um 100 Prozent; b) bis … 70 000 Franken um 75 Prozent; c) bis … 75 000 Franken um 50 Prozent; d) bis … 80 000 Franken um 25 Prozent. Als junge Erwachsene in Ausbildung gelten Personen bis zum erfüllten 25. Altersjahr.» — Quelle [2], Art. 8 Abs. 3

> «Zur Auszahlung gelangt der höhere der gemäss den Absätzen 2 und 3 berechneten Beträge.» — Quelle [2], Art. 8 Abs. 4

> «… werden die vom Bund pro Personenkategorie und Region festgelegten monatlichen Durchschnittsprämien für die obligatorische Krankenpflegeversicherung um 10 Prozent reduziert. Diese sind auf den nächsten Franken aufzurunden.» — Quelle [3], Art. 17 Abs. 1

Gesamtanspruch: «Bei Personen im Gesamtanspruch werden die anrechenbaren Einkommen sowie die Richtprämien aller Personen zusammengezählt.» — Quelle [1]

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Richtprämie Erwachsene ab 26 — Region 1 / 2 / 3 | Fr. 5'916 / 5'532 / 5'232 | [1] |
| Richtprämie junge Erwachsene 19–25 — Region 1 / 2 / 3 | Fr. 4'368 / 4'092 / 3'912 | [1] |
| Richtprämie Kinder bis 18 — Region 1 / 2 / 3 | Fr. 1'404 / 1'320 / 1'248 | [1] |
| Selbstbehalt anrechenbares Einkommen bis und mit 10'000 | 5,0 % | [1], [2] |
| … bis und mit 20'000 | 6,5 % | [1], [2] |
| … bis und mit 30'000 | 8,0 % | [1], [2] |
| … bis und mit 40'000 | 9,0 % | [1] |
| … ab 40'001 | 10,0 % | [1] |
| Kinder/JE in Ausbildung: Selbstbehalt bis 65'000 / 70'000 / 75'000 / 80'000 / ab 80'001 | 0 % / 25 % / 50 % / 75 % / 100 % (der Richtprämie) | [1], [2] Art. 8 Abs. 3 |
| Vermögen | 10 % des Reinvermögens wird angerechnet; keine separate Vermögensgrenze gefunden | [2] Art. 8a |
| Vorschussleistung | 65 % des provisorisch berechneten Werts | [1] |
| Volle Verbilligung | EL-, Sozialhilfe-, Mutterschaftsbeitrags-Beziehende | [2] Art. 9 |
| Einkommensgrenze allgemein | **keine publizierte feste Grenze**. Abgeleitet (nicht amtlich), Einzelperson ab 26 ohne Kinder: Selbstbehalt 10 % → IPV = 0 ab anrechenbarem Einkommen R1 59'160 / R2 55'320 / R3 52'320 | abgeleitet aus [1], [2] |
| Mindestbetrag für Auszahlung | nicht gefunden | — |

### Massgebendes Einkommen
> «Das anrechenbare Einkommen entspricht dem satzbestimmenden steuerbaren Einkommen gemäss den definitiven kantonalen Steuerdaten des Vorjahres zuzüglich: a) 10 Prozent des Reinvermögens gemäss der Steuerveranlagung, soweit der Wert nicht negativ ist; b) der nicht versteuerten Erträge aus massgeblichen Beteiligungen …; c) des absoluten Nettoertrags der Liegenschaften …, soweit der Wert negativ ist; d) der Beiträge einschliesslich der Einkaufsbeiträge an die berufliche Vorsorge …; e) der Beiträge an die gebundene Selbstvorsorge …; f) der gemeinnützigen Zuwendungen …; g) der Mitgliederbeiträge und Zuwendungen an politische Parteien …» — Quelle [2], Art. 8a Abs. 1

Für 2026 = definitive Steuerveranlagung 2025 [1]. «Zudem werden die Einkommen berücksichtigt, welche dem vereinfachten Abrechnungsverfahren unterliegen.» [1] Gesamtanspruch: anrechenbare Einkommen werden zusammengezählt [2] Art. 8a Abs. 2.

### Abweichung zur App
Der App-Wert (maxIncome/subsidySingle) wurde mir nicht übergeben. Belegt: Einzelperson erhält bei Einkommen 0 die volle regionale Richtprämie (Fr. 5'232–5'916), der Abbau ist stufig (5 %→10 % des Einkommens), nicht linear; Nullpunkt rechnerisch bei Fr. 52'320–59'160 je Region.

### Offen / nicht gefunden
- Ob der Stufen-Satz auf das **gesamte** anrechenbare Einkommen angewendet wird (dann Sprünge an den Stufengrenzen, z. B. 40'000 × 9 % = 3'600 vs. 40'001 × 10 % = 4'000) oder progressiv je Tranche, ist im Wortlaut nicht ausdrücklich geregelt; Leseart «gesamtes Einkommen» ist naheliegend, aber nicht durch ein amtliches Rechenbeispiel belegt. Gegenprobe mit dem SVA-Online-Rechner (formulare.sva.gr.ch/ipv.php, POST-Formular) nicht durchgeführt.
- Regierungsbeschluss mit den Richtprämien 2026 nicht selbst gefunden; Werte stammen aus der amtlichen SVA-Wegleitung 2026.
- Ob der Grosse Rat nach Art. 8 Abs. 5 KPVG für 2026 den Selbstbehalt erhöht hat: nicht gefunden; die Wegleitung 2026 nennt die gesetzlichen Stufen unverändert.
- Mindestbetrag (Bagatellgrenze) nicht gefunden.
- Gemeinde → Prämienregion: https://www.sva.gr.ch/files/sva/dienstleistungen/07_ipv/ipv_praemienregion_d.pdf (nicht geöffnet).

### Quellen
1. Wegleitung Individuelle Prämienverbilligung 2026, SVA Graubünden, PDF vom 05.01.2026. https://formulare.sva.gr.ch/downloads/ipv_wegleitung_d.pdf — abgerufen 16.09.2026 (unter https://www.sva.gr.ch/downloads/ipv_wegleitung_d.pdf: HTTP 404)
2. Gesetz über die Krankenversicherung und die Prämienverbilligung (KPVG, BR 542.100), Kanton Graubünden, aktuelle Version in Kraft seit 01.01.2025. https://www.gr-lex.gr.ch/api/de/versions/3445/pdf_file_with_annexes (kanonisch https://www.gr-lex.gr.ch/app/de/texts_of_law/542.100) — abgerufen 16.09.2026
3. Verordnung zum Gesetz über die Krankenversicherung und die Prämienverbilligung (VOzKPVG, BR 542.120), Stand 1.1.2026. https://www.gr-lex.gr.ch/api/de/versions/3606/pdf_file_with_annexes — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App)

An der Quelle nachgeprüft **28.09.2026**. Alle Abrufe mit `curl`, PDFs mit `pdftotext -layout`.

**Fassungen und Gegenproben**

| Quelle | Abruf | Fassung | Gegenprobe |
|---|---|---|---|
| KPVG, BR 542.100 — `https://www.gr-lex.gr.ch/api/de/versions/3445/pdf_file_with_annexes` | HTTP 200, 569'455 Bytes, 12 Seiten | «Aktuelle Version in Kraft seit: 01.01.2025 (Beschlussdatum: 14.06.2022)», keine künftige Version (API `…/api/de/texts_of_law/542.100`: `current_version` 3445, `future_versions` leer) | erfundene Version `…/versions/99999/…` → HTTP 404, 0 Bytes; erfundene Nummer `…/texts_of_law/542.999` → HTTP 404 |
| VOzKPVG, BR 542.120 — `…/api/de/versions/3606/pdf_file_with_annexes` | HTTP 200, 486'815 Bytes, 12 Seiten | «Aktuelle Version in Kraft seit: 01.01.2026 (Beschlussdatum: 16.12.2025)», keine künftige Version | wie oben |
| Wegleitung IPV 2026, SVA — `https://formulare.sva.gr.ch/downloads/ipv_wegleitung_d.pdf` | HTTP 200, 148'376 Bytes | PDF erstellt 05.01.2026 | erfundener Name `…/ipv_wegleitung_xq.pdf` → HTTP 404 |
| Prämienregionen 2026, SVA — `https://www.sva.gr.ch/files/sva/dienstleistungen/07_ipv/ipv_praemienregion_d.pdf` | HTTP 200, 72'610 Bytes, 1 Seite | «Prämienregionen Jahr 2026», PDF erstellt 07.01.2026 | — (Liste Zeile für Zeile gegen die BAG-Daten der App, siehe unten) |

**Bestätigt (Wortlaut wie oben):** Art. 8 Abs. 1–4 KPVG, Art. 8a Abs. 1 lit. a–g, Art. 6 Abs. 1 (Gesamtanspruch),
Art. 7 Abs. 1 (Abstufung nach Regionen), Art. 17 Abs. 1 VOzKPVG (Durchschnittsprämien − 10 %, aufgerundet). Die
Richtprämien der Wegleitung (5'916 / 5'532 / 5'232 · 4'368 / 4'092 / 3'912 · 1'404 / 1'320 / 1'248) und die beiden
Selbstbehalt-Tabellen stehen im Textlayer, nicht als Bild. Der Grosse Rat hat nach Art. 8 Abs. 5 nichts erhöht: die
Wegleitung 2026 nennt die gesetzlichen Stufen unverändert.

**Neu gelesen, vorher nicht erfasst:**
- Art. 14 Abs. 1 VOzKPVG: «Personen mit Wohnsitz im Kanton haben das Anmeldeformular bis spätestens Ende des
  anspruchsberechtigten Jahres bei der AHV-Zweigstelle ihrer Wohngemeinde einzureichen.» Abs. 2: «Personen, die von
  Amtes wegen eine Mitteilung über die Vorschusszahlung erhalten, gelten als angemeldet.»
- Art. 10 lit. a KPVG: Ansprüche verwirken, «wenn die Anmeldung nicht innerhalb der vorgeschriebenen Fristen
  eingereicht wird».
- Art. 22 Abs. 3 VOzKPVG: «Ein Gesamtanspruch wird den Versicherern anteilmässig im Verhältnis zur Summe der für die
  Berechnung des Anspruchs auf Prämienverbilligung massgebenden Richtprämien ausbezahlt.»
- Art. 13 Abs. 2 KPVG: unrechtmässig bezogene Leistungen können innert fünf Jahren zurückgefordert werden; die
  Wegleitung: Nachzahlungen und Rückforderungen laufen über den Krankenversicherer.
- **Mindestbetrag:** Art. 11 Abs. 5 und Art. 16 Abs. 4 KPVG: «Die Regierung kann die Auszahlung geringfügiger
  Beträge ausschliessen.» In der VOzKPVG und in der Wegleitung steht **keine** solche Grenze (Suche nach
  «geringfügig» über beide Volltexte: nur die zwei Gesetzesstellen). ⟨Der Eintrag «Mindestbetrag … nicht gefunden»
  oben bleibt richtig; die Ermächtigung ist jetzt benannt.⟩
- **Deckel auf die effektive Prämie:** weder KPVG noch VOzKPVG enthalten eine Begrenzung. Suche nach «effektiv»,
  «tatsächlich», «höchstens», «übersteig» über beide Volltexte: nur Art. 8 Abs. 1 («soweit sie … Selbstbehalt
  übersteigen») und Art. 11 Abs. 2 (Vorschuss) treffen. Gleiche Lage wie SG → `KEIN_PRAEMIENDECKEL.GR`.

**Prämienregionen:** Die SVA-Liste (100 Gemeinden) ist Zeile für Zeile gegen die BAG-Daten der App
(`data/praemienRegionen.js`) abgeglichen — **0 Abweichungen**. 14 Gemeinden führt die SVA unter einer Kurzform (Roveredo,
S.Vittore, Conters i.P., Schmitten, Sedrun-Tujetsch, Seewis i.P., Sils i.D., Sils i.E./Segl, Sta. Maria i.C., Ilanz,
Klosters-Serneus, LaPunt-Chamues-Ch, Zillis, Medel/Lucm. Curaglia); alle liegen in derselben Region wie beim BAG. Der
Test `ipvGraubuenden.test.js` hält die Liste wörtlich fest.

**Amtliches Berechnungsbeispiel:** keines gefunden — nicht in der Wegleitung 2026, nicht auf `sva.gr.ch/ipv.html`,
nicht in der Wegleitung 2015 (dort nur der Satz, dass für Kinder und junge Erwachsene «zusätzlich zur ordentlichen
Berechnung mit einer Vergleichsrechnung abgeglichen» wird). Der Online-Rechner der SVA rechnet serverseitig; er wurde
nur angesehen (GET), **nicht** mit Daten gefüttert.

**Zwei Lesarten, die die Quellen nicht entscheiden** (→ `FRAGEN-AN-DIE-AEMTER.md`, Frage 10):
1. *Satz aufs ganze Einkommen oder je Tranche?* ⟨Offen seit 16.09., siehe «Offen / nicht gefunden»⟩ Die App rechnet
   mit dem Satz aufs **ganze** anrechenbare Einkommen: «Der Selbstbehalt beträgt für anrechenbare Einkommen bis
   10 000 Franken 5 Prozent … Er erhöht sich … um je 1 Prozentpunkt» — der Selbstbehalt *ist* ein Satz je Kategorie,
   und die Wegleitung stellt ihn als eine Zeile je Einkommenskategorie dar. Gebaut, mit Vorbehalt in der Anzeige
   (`ipv.vorbehaltGR`). Bei 40'000 ergibt das 2'316, nach der Tranchen-Lesart wären es 3'066.
2. *Kinder-Vergleich für den Haushalt oder je Kind?* Art. 8 Abs. 4: «der höhere der gemäss den Absätzen 2 und 3
   berechneten Beträge». Für den Gesamtanspruch ist die massgebende Prämie die Summe (Art. 17 Abs. 2 VOzKPVG), das
   spricht für den Haushalt; Abs. 3 («Die massgebenden Prämien für Kinder … werden … um 100 Prozent» verbilligt)
   spricht für jedes Kind. Beispiel Region 1, ein Kind, 30'000: Haushalt 4'920, je Kind 5'380.33. **Nicht gebaut:**
   die App rechnet mit Kindern nur, wo beide Lesarten dasselbe ergeben (über 80'000, oder wo der allgemeine Anteil
   des Kindes den Kinder-Satz schon übersteigt), sonst `orientierung('grKinder')`.

**Bewusst nicht gebaut:** Paare/Gesamtanspruch · junge Erwachsene in Ausbildung · Quellenbesteuerte · EL-,
Sozialhilfe- und Mutterschaftsbeitrags-Beziehende · von Art. 8a Abs. 1: lit. b, c, f, g, BVG-Einkäufe (lit. d) und
Einkommen im vereinfachten Abrechnungsverfahren · alle Steuerabzüge (die App kennt das satzbestimmende steuerbare
Einkommen nicht) · Vorschuss (65 %). **Gebaut von Art. 8a Abs. 1:** lit. a (10 % der erfassten Vermögensposten),
lit. d (laufender BVG-Beitrag, wenn erfasst — das Feld «BVG-Beitrag monatlich» ist im Nettolohn schon abgezogen),
lit. e (Säule 3a, steckt im Nettoeinkommen, Regel `voll`).

**Gewählt, nicht belegt:** Alter nach `ERWACHSEN.mangelsStichtag` (kein Stichtag in KPVG/VOzKPVG; die Wegleitung
sagt «Erwachsene ab 26. Altersjahr» ohne Jahrgänge) · Rundung auf den Franken im Jahr (keine Rundungsregel
gefunden) · Kategoriengrenze «bis und mit» auf den Franken genau, Beträge dazwischen (40'000.50) gelten als über
der Grenze.

**Werte 2027:** am 28.09.2026 nicht publiziert (Wegleitung trägt 2026, API ohne künftige Version). Ab 01.01.2027
zeigt die App für GR keinen Betrag (`jahrVorbei`).

### Nachtrag 28.09.2026 abends — Fachprüfung PR #467 eingearbeitet

- **Alter:** ⟨korrigiert⟩ Oben steht «Alter nach `ERWACHSEN.mangelsStichtag` (kein Stichtag …)». Der Online-Rechner der
  SVA (`https://www.sva.gr.ch/ipv.html`, gelesen 28.09.2026, nur GET, nichts abgeschickt) nennt die Jahrgänge:
  «Anzahl junge Erwachsene (Jahrgang 2001 - 2007)», «Anzahl Kinder (Jahrgang 2008 - 2026)». Die App rechnet jetzt nach
  `ERWACHSEN.imAnspruchsjahr` (wie AG, LU): Jahrgang 2000 ist 2026 erwachsen.
- **Lesart Selbstbehalt:** ⟨korrigiert⟩ «Bei 40'000 ergibt das 2'316, nach der Tranchen-Lesart wären es 3'066» stimmt;
  der Unterschied wächst aber über 40'000 auf konstant **1'150 Fr.**, und zwischen 59'160 und 70'660 (R1) sagt die App
  «kein Anspruch», wo nach der Tranchen-Lesart einer bestünde. Richtung: zu tief. Vorbehalt und «kein Anspruch»-Satz
  nennen das jetzt in der Anzeige.
- **Kinder-Vergleich:** die Wegleitung, Abschnitt «Gesamtanspruch», «Bei Personen im Gesamtanspruch werden die
  anrechenbaren Einkommen sowie die Richtprämien aller Personen zusammengezählt», stützt die Haushalt-Lesart (die
  tiefere Zahl). Unterschied bis 2'411 (drei Kinder, 60'000). Weiterhin ohne Zahl (`grKinder`).
- **BVG-Beitrag:** ist keiner erfasst, zeigt die Anzeige den Zusatz-Vorbehalt `ipv.vorbehaltGRbvg` (Betrag sonst zu
  hoch, Beispiel der Prüfung: 2'352 statt 1'716).
- **Deckel:** nur kantonales Recht geprüft; Bundesrecht (KVG Art. 65 / KVV) nicht gelesen — in Frage 10.3 ergänzt (dort seit der Integration 28.09.2026 ein Verweis auf den Uri-Beleg KVV Art. 106c Abs. 5bis, für GR nicht selbst nachgelesen).

---

## AG — Aargau

**Beurteilung:** abbildbar
**Modell (kurz):** Summe Richtprämien Haushalt minus Einkommenssatz 17,5 % × massgebendes Einkommen (bereinigtes steuerbares Einkommen + 1/5 steuerbares Vermögen − Einkommensabzug je Haushaltstyp − Fr. 2'500 je Kind/JE in Ausbildung); Kinder/JE in Ausbildung bei Anspruch mind. 50 % der effektiven Prämie
**Zuständig / Weg:** SVA Aargau; SVA ermittelt Berechtigte aus Steuerdaten und schreibt sie an, Antrag innert sechs Wochen; spätestens 31. Dezember im Vorjahr (für 2026: 31.12.2025, abgelaufen), sonst verwirkt
**Gültigkeit:** 2026 definitiv (Anhang 1 V KVGG «Berechnungselemente für die Verteilung der Prämienverbilligung 2026», Stand 1.9.2025). ~~⚠️ Widerspruch auf der SVA-Seite, siehe «Offen».~~ **Am 20.09.2026 aufgelöst: die SVA-Seite schreibt heute durchgehend «Bezugsjahr 2027», siehe «Nachprüfung 20.09.2026».** In der App gebaut ist 2026. **⟨Nachtrag 19.10.2026⟩ 2027 eingetragen, aber verriegelt (`beschlussFehlt: true`): Kantons-PDF [6] liegt vor, SAR-Fassung fehlt — siehe «Nachtrag 19.10.2026».**

### Rechenmodell
> «Anspruch auf Prämienverbilligung besteht, wenn die Richtprämie einen prozentualen Anteil des massgebenden Einkommens übersteigt. Bei Mehrpersonenhaushalten werden die Richtprämien der einzelnen Haushaltsmitglieder zusammengezählt.» — Quelle [1], § 6 Abs. 1

> «Dazu gehören der Einkommenssatz (Prozentsatz, mit dem das massgebende Einkommen gemäss § 6 Abs. 1 multipliziert wird), der Einkommensabzug und die Richtprämien.» — Quelle [1], § 5 Abs. 1

> «Für Haushalte mit Kindern oder jungen Erwachsenen in Ausbildung, die zusammen mit den Eltern eingestuft werden, kommt neben dem Einkommensabzug ein zusätzlicher Kinderabzug zum Tragen.» — Quelle [1], § 5 Abs. 4

> «Besteht ein Anspruch gemäss § 6 Abs. 1, beträgt die Prämienverbilligung von Kindern und jungen Erwachsenen in Ausbildung mindestens 50 % der effektiven Prämie.» — Quelle [1], § 7 Abs. 2 (dazu V KVGG § 4 Abs. 5: Erhöhung, wenn der Mindestanspruch nach Art. 65 Abs. 1bis KVG nicht eingehalten ist [2])

> «Die Prämienverbilligung wird höchstens im Umfang der effektiven Prämie des Anspruchsjahres ausgerichtet.» — Quelle [1], § 7 Abs. 3

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Richtprämie Erwachsene | Fr. 5'830 / Jahr | [2] Anhang 1, [3] |
| Richtprämie junge Erwachsene (19–25) | Fr. 4'260 / Jahr | [2] Anhang 1, [3] |
| Richtprämie Kinder | Fr. 1'380 / Jahr | [2] Anhang 1, [3] |
| Einkommenssatz | 17,5 % | [2] Anhang 1, [3] |
| Einkommensabzug Alleinstehende | Fr. 8'500 | [2] Anhang 1 |
| Einkommensabzug Alleinstehende mit Kind(ern) | Fr. 12'200 | [2] Anhang 1 |
| Einkommensabzug Ehepaare | Fr. 0 | [2] Anhang 1 |
| Einkommensabzug Ehepaare mit Kind(ern) | Fr. 8'000 | [2] Anhang 1 |
| Zusatzabzug pro Kind / gemeinsam eingestuften JE in Ausbildung | Fr. 2'500 | [2] Anhang 1 |
| Vermögen | 1/5 (20 %) des steuerbaren Vermögens wird angerechnet; keine separate Vermögensgrenze | [1] § 6 Abs. 2 |
| Säule 3a ohne Pensionskasse | nur aufgerechnet, soweit über 10 % des Nettoerwerbseinkommens | [2] § 5 Abs. 1 |
| Grenzwert selbstständiger Lebensunterhalt JE | steuerbares Einkommen höher als Fr. 24'000 | [2] § 5 Abs. 2 |
| Datenzugriff SVA (Vorauswahl) | steuerbares Einkommen + 20 % Vermögen bis Tarif A Fr. 44'000 / Tarif B Fr. 140'000 | [2] § 5 Abs. 3 |
| Einkommensgrenze (§ 5 Abs. 5 KVGG: «das höchste massgebende Einkommen, bis zu welchem Prämienverbilligung bezogen werden kann») | **nicht als Zahl publiziert gefunden**. Abgeleitet (nicht amtlich), Einzelperson: 5'830 / 0,175 = massgebendes Einkommen Fr. 33'314; + Abzug 8'500 → bereinigtes steuerbares Einkommen (+20 % Vermögen) ca. Fr. 41'814 | abgeleitet aus [1], [2] |

Rechenbeispiel (eigene Rechnung, nicht amtlich): Einzelperson, bereinigtes steuerbares Einkommen 20'000, kein Vermögen → massgebend 11'500 → 5'830 − 17,5 % × 11'500 = 3'817.50.

**Säule 3a ohne Säule 2 — Wortlaut** (gelesen 26.10.2026 auf gesetzessammlungen.ag.ch, im eingebauten Browser):
- KVGG § 6 Abs. 5 (SAR 837.200, Version in Kraft seit 01.12.2025): «Bei Personen, die keiner Einrichtung der
  beruflichen Vorsorge (Säule 2) angehören, werden Beiträge an die Säule 3a in Abweichung von Absatz 3 lit. b nur
  soweit aufgerechnet, als sie einen vom Regierungsrat durch Verordnung festzulegenden Prozentsatz des
  Nettoerwerbseinkommens übersteigen.»
- V KVGG § 5 Abs. 1 (SAR 837.211, Version in Kraft seit 01.09.2026): «Personen, die keiner Einrichtung der
  beruflichen Vorsorge angehören, werden Beiträge an die Säule 3a gemäss § 6 Abs. 3 lit. b KVGG nur aufgerechnet,
  soweit sie 10 % des Nettoerwerbseinkommens übersteigen.»
- Was der Wortlaut NICHT sagt: ob Zugehörigkeit nur während eines Teils des Jahres genügt, und ob
  «Nettoerwerbseinkommen» vor oder nach Berufsauslagen gemeint ist. App: `saeule2()` und
  `SAEULE_3A.schwelleOhneSaeule2` (src/config/kantonsModell.js), Vorbehalt `ipv.vorbehaltAG3aTeiljahr`.

### Massgebendes Einkommen
> «Das massgebende Einkommen besteht aus dem bereinigten steuerbaren Einkommen, zuzüglich einem Fünftel des steuerbaren Vermögens des massgebenden Steuerjahres, abzüglich eines Einkommensabzugs.» — Quelle [1], § 6 Abs. 2

> «Das bereinigte steuerbare Einkommen entspricht dem rechtskräftig veranlagten steuerbaren Einkommen ohne Berücksichtigung a) der Abzüge für Liegenschaftsunterhaltskosten, soweit sie über dem Pauschalabzug liegen, b) der Abzüge für Einkaufsbeiträge an die Säule 2 und Beiträge an die Säule 3a, c) der Abzüge für freiwillige Zuwendungen, d) der Abzüge für Zuwendungen an politische Parteien, e) der Abzüge für Verluste früherer Geschäftsjahre bei Selbstständigerwerbenden, f) des zusätzlichen Sozialabzugs für tiefe Einkommen.» — Quelle [1], § 6 Abs. 3 (+ BGSA-Einkommen nach Abs. 4)

> «Das massgebende Steuerjahr ist dasjenige Jahr, das drei Jahre vor dem Anspruchsjahr begonnen hat.» — Quelle [1], § 7 Abs. 1 (für 2026 also Steuerjahr 2023)

### Abweichung zur App
Der App-Wert (maxIncome/subsidySingle) wurde mir nicht übergeben. Belegt: Einzelperson bei Einkommen 0 erhält Fr. 5'830 (Richtprämie; begrenzt auf effektive Prämie); der Abbau ist in AG tatsächlich linear (17,5 % je Franken massgebendes Einkommen), aber erst nach dem Einkommensabzug von Fr. 8'500 — Nullpunkt Einzelperson ca. Fr. 41'814 bereinigtes steuerbares Einkommen (abgeleitet).

### Offen / nicht gefunden
- ⚠️ **Widerspruch SVA-Seite:** Die SVA-Aargau-Seite «Allgemeine Informationen» nennt heute «Sie betragen für das Bezugsjahr 2026: für Erwachsene: 6'070 Franken jährlich» und «Der Einkommenssatz beträgt 19.25 Prozent», steht aber im Satz davor unter «Berechnungsbasis für die Prämienverbilligung 2027». Die Rechtssammlung (Anhang 1 V KVGG, «Prämienverbilligung 2026») und das Kantons-PDF nennen für 2026 Fr. 5'830 und 17,5 %. Wahrscheinlich sind 6'070 / 4'440 / 1'450 / 19,25 % die Werte **2027** und «2026» auf der SVA-Seite ist ein Beschriftungsfehler — **nicht belegt**; der Regierungsratsbeschluss für 2027 ist in der Gesetzessammlung noch nicht eingepflegt (aktuelle Fassung V KVGG in Kraft seit 1.9.2025). Für 2026 gilt die Rechtssammlung.
- Genaue Formel für Haushalte mit Kindern (Einkommensabzug 12'200 bzw. 8'000 **plus** 2'500 je Kind) aus Wortlaut § 5 Abs. 4 KVGG abgeleitet; kein amtliches Rechenbeispiel geöffnet.
- Online-Rechner (www.sva-aargau.ch/rechner) steht bereits auf 2027; keine Gegenprobe für 2026 möglich.
- Mindestbetrag (Bagatellgrenze) nicht gefunden.

### Quellen
1. Gesetz zum Bundesgesetz über die Krankenversicherung (KVGG, SAR 837.200), Kanton Aargau, aktuelle Version in Kraft seit 01.12.2025. https://gesetzessammlungen.ag.ch/api/de/versions/3878/pdf_file_with_annexes (kanonisch https://gesetzessammlungen.ag.ch/app/de/texts_of_law/837.200) — abgerufen 16.09.2026
2. Verordnung zum Gesetz zum Bundesgesetz über die Krankenversicherung (V KVGG, SAR 837.211) mit Anhang 1 «Berechnungselemente für die Verteilung der Prämienverbilligung 2026» (Stand 1. September 2025), Version in Kraft seit 01.09.2025 (Beschluss 27.08.2025). https://gesetzessammlungen.ag.ch/api/de/versions/3870/pdf_file_with_annexes — abgerufen 16.09.2026
3. Anhang 1 Berechnungselemente für die Verteilung der Prämienverbilligung 2026 (AGS 2025/…), Kanton Aargau, Handbuch Soziales, PDF geändert 05.11.2025. https://www.ag.ch/media/kanton-aargau/dgs/dokumente/gesellschaft/soziales/handbuch-soziales/kapitel-7/richtpr-mien-2026.pdf — abgerufen 16.09.2026
4. Allgemeine Informationen (Prämienverbilligung), SVA Aargau (widersprüchliche Jahresangabe, s. oben). https://www.sva-aargau.ch/private/ihre-private-situation/finanzielle-unterstuetzung/praemienverbilligung/allgemeine — abgerufen 16.09.2026
5. Informationsblatt Prämienverbilligung 2027, SVA Aargau (enthält keine Zahlen). https://www.sva-aargau.ch/informationsblattpv — abgerufen 16.09.2026
6. Anhang (Stand 1. September 2026) «Berechnungselemente für die Verteilung der Prämienverbilligung 2027», Kanton Aargau, Handbuch Soziales, PDF «Richtprämien 2027» (Kopfzeile «Beilage 2 zum bereinigten Bericht»), SHA-256 cee5dd41…17246. https://www.ag.ch/media/kanton-aargau/dgs/dokumente/gesellschaft/soziales/handbuch-soziales/kapitel-7/richtpraemien2027.pdf — abgerufen 19.10.2026

### Nachprüfung 20.09.2026 (K31, Einbau in die App)

Alle fünf Quellen an diesem Tag erneut abgerufen, bevor eine Zeile Code entstand.

**Der Zahlen-Widerspruch vom 16.09. besteht nicht mehr.** Die SVA-Seite [4] schreibt heute
durchgehend 2027:

> «Berechnungsbasis für die Prämienverbilligung 2027 ist das steuerbare Einkommen der
> rechtskräftigen Steuerveranlagung 2024.»

> «Die Richtprämien sind im Krankenversicherungsgesetz sowie in der dazugehörenden Verordnung
> geregelt. Sie betragen für das Bezugsjahr 2027: für Erwachsene: 6'070 Franken jährlich /
> 505.85 Franken pro Monat …» · «Der Einkommenssatz beträgt 19.25 Prozent.»

Die am 16.09. notierte Jahresangabe «2026» bei denselben Zahlen steht dort nicht mehr.
6'070 / 4'440 / 1'450 und 19,25 % sind die Werte **2027**. Damit ist keine Frage an die SVA
nötig — die Beschriftung war der Fehler, und er ist behoben.

**Für 2026 gilt unverändert die Rechtssammlung**, wörtlich nachgelesen in [2] und [3]:

> «Berechnungselemente für die Verteilung der Prämienverbilligung 2026 · Richtprämien · … a) für
> Erwachsene: Fr. 5'830.–, b) für junge Erwachsene: Fr. 4'260.–, c) für Kinder: Fr. 1'380.–.»
> · «Der Einkommenssatz gemäss § 5 KVGG beträgt 17,5 %.»

**Kein Regierungsratsbeschluss für 2027 in der Gesetzessammlung.** Die API zu SAR 837.211
(20.09.2026) meldet als aktuelle Fassung weiterhin Version 3870, «in Kraft seit: 01.09.2025
(Beschlussdatum: 27.08.2025)», dazu `future_versions: 0` und kein Änderungsdokument aus 2026
(jüngstes: Publikation 20.10.2025). Dasselbe Bild bei SAR 837.200 (Version 3878, in Kraft seit
01.12.2025, keine künftige Fassung). Ein PDF «richtpr-mien-2027.pdf» an der Stelle von [3] gibt
es nicht (404). **Die Werte 2027 sind damit nur auf der SVA-Seite belegt, nicht im Erlass** —
darum in der App gebaut: 2026. Offener Punkt → `FRAGEN-AN-DIE-AEMTER.md`, Frage 4.

**Frist bestätigt — und für 2026 abgelaufen.** [1] § 10 Abs. 4:

> «Anträge auf Ausrichtung der Prämienverbilligung sind in jedem Fall bis spätestens
> 31. Dezember im Vorjahr des Anspruchsjahres zu stellen, andernfalls der Anspruch auf
> Prämienverbilligung für das betreffende Anspruchsjahr verwirkt ist.»

Das Informationsblatt [5] sagt dasselbe in Alltagssprache und nennt das laufende Verfahren:

> «Mit dem Anmeldecode können Sie sich ab September 2026 bis am 31. Dezember 2026 online für
> die Prämienverbilligung 2027 anmelden – vorher sind noch keine Anmeldungen möglich.»

> «Der Code ist 6 Wochen gültig. Bitte reichen Sie Ihren Antrag spätestens bis am 31. Dezember
> 2026 ein – danach können Sie die Prämienverbilligung 2027 nicht mehr beantragen.»

Für das Anspruchsjahr **2026** war die Frist der 31.12.2025 — sie ist abgelaufen. Ausnahmen
nennt der Erlass nur für besondere Lagen: Sozialhilfe- und EL-Beziehende erhalten die
Verbilligung ohne Antrag ([1] § 17 Abs. 1 «Der Eintritt in die Sozialhilfe gilt als Antrag auf
Prämienverbilligung», Informationsblatt [5] ausdrücklich auch für EL), und das ausserordentliche
Verfahren ([1] §§ 11–16) steht bei wesentlicher Verschlechterung, veränderten persönlichen
Verhältnissen oder Zuzug offen. Die App sagt das an jedem AG-Betrag (`ipv.agFristAbgelaufen`).

**Massgebendes Steuerjahr: drei Jahre zurück.** [1] § 7 Abs. 1 «Das massgebende Steuerjahr ist
dasjenige Jahr, das drei Jahre vor dem Anspruchsjahr begonnen hat» — für 2026 also 2023. Die
SVA-Seite bestätigt die Mechanik am Jahr 2027 (Veranlagung 2024). Eigener Anzeige-Vorbehalt
`ipv.vorbehaltAG`, weil BE mit zwei Jahren rechnet und der BE-Satz hier falsch wäre.

**Keine Prämienregionen — bestätigt, und bewusst nicht gebaut.** [1] § 5 Abs. 2 kennt nur die
drei Alterskategorien, [2] § 4 Abs. 1 definiert die Richtprämie als «Durchschnittswert der
jeweils zehn günstigsten Prämien **im Kanton Aargau**», und Anhang 1 nennt je einen einzigen
Betrag. Die App baut für AG darum keine Gemeinde- und keine Regionenlogik (Test hält es fest).

**Zwei Lücken der Erhebung geschlossen:**
- Die Formel für Haushalte mit Kindern ist jetzt amtlich belegt: Das Rechenbeispiel der SVA [4]
  (verheiratetes Paar, 2 Kinder, 1 junger Erwachsener in Ausbildung) rechnet «Einkommensabzug
  für Haushalt mit Kindern − 8'000» **plus** «Kinderabzüge total − 7'500» (= 3 × 2'500, also
  auch für den gemeinsam eingestuften jungen Erwachsenen) und anschliessend «Total Richtprämien
  19'480 − Einkommenssatz 19.25 Prozent von 30'397 Franken = 13'628.55». Struktur bestätigt.
- Die Verteilung im Haushalt steht in [2] § 4 Abs. 4: «Die Verteilung des Haushaltsanspruchs auf
  die Haushaltsmitglieder erfolgt anteilmässig im Verhältnis der Richtprämien.» Die effektive
  Prämie ist dabei personenbezogen ([2] § 4 Abs. 3: «die effektive KVG-Prämie am 1. Januar des
  Anspruchsjahres»), Deckel und Mindestanspruch gelten also je Person.

**Weiterhin offen:**
- **Einkommensgrenze nach § 5 Abs. 5 KVGG**: an keiner der fünf Quellen als Zahl gefunden
  (auch nicht bei der SVA, die stattdessen die Regel nennt: Anspruch, «sofern die
  durchschnittlichen Krankenkassenprämien mehr als 19.25 Prozent Ihres Haushaltseinkommens
  ausmachen»). Die abgeleitete Grenze (5'830 ÷ 17,5 % = Fr. 33'314 massgebendes Einkommen)
  bleibt **unsere Rechnung**. Die App nennt darum für AG **keine Grenze als Zahl**; bei
  fehlendem Anspruch steht der Grund statt eines Betrags (`ipv.agKeinAnspruch`).
- Online-Rechner der SVA steht auf 2027 — für 2026 nach wie vor keine Gegenprobe möglich.
- Mindestbetrag (Bagatellgrenze) weiterhin nicht gefunden.
- **Bewusst nicht gerechnet: Haushalte mit Kindern.** [1] § 7 Abs. 2 gibt Kindern und jungen
  Erwachsenen in Ausbildung «mindestens 50 % der **effektiven Prämie**» — anders als in ZH, wo
  der Mindestanspruch an der Richtprämie hängt. Die App erfasst nur eine einzige
  Krankenkassenprämie, nicht die der Kinder; der Mindestanspruch bindet ab rund Fr. 20'000
  massgebendem Einkommen und würde den Betrag ohne ihn um mehrere hundert Franken zu tief
  zeigen. Die reine Rechenfunktion kann ihn (getestet), die App zeigt bis auf Weiteres eine
  Orientierung mit Grund.
- Ebenfalls nicht gerechnet: Paare — [1] § 9 Abs. 2 stellt eingetragene Partnerschaft **und**
  Konkubinat den Ehepaaren gleich und nimmt das Konkubinat «bei einem gemeinsamen Haushalt» an.
  ⟨korrigiert 20.09.2026, Fachprüfung⟩ Hier stand «strenger als BE» — das war eine eigene
  Auslegung. [2] § 7a Abs. 2 führt aus, wann die Lebensgemeinschaft vermutet wird: «a) seit
  mindestens 2 Jahren ein gemeinsamer Haushalt geführt wird, b) 2 Personen mit einem gemeinsamen
  Kind … zusammenleben, oder c) auf Grund anderer konkreter Umstände …». Junge Erwachsene 19–25 ([1] § 9 Abs. 3: Einstufung mit den
  Eltern unter Fr. 24'000). Quellenbesteuerte ([2] § 2).

### Fachprüfung 20.09.2026 (swiss-precision-pruefer, Quellen selbst nachgemessen)

Bestätigt, Zeichen für Zeichen gegen Anhang 1 V KVGG und KVGG: Richtprämien 5'830 / 4'260 /
1'380 · Einkommenssatz 17,5 % · alle vier Einkommensabzüge und der Kinderabzug · die
1/5-Vermögensregel · Verteilung im Verhältnis der Richtprämien · Deckel je Person ·
Kinder-Mindestanspruch nur bei bestehendem Anspruch · Basisjahr drei Jahre zurück (2023 für
2026, von der SVA-Mechanik für 2027 gegengeprüft) · Altersschnitt · keine Regionen · keine
publizierte Einkommensgrenze. Der Widerspruch vom 16.09. ist auch in der unabhängigen
Nachmessung verschwunden, und für 2027 ist **keine** Fassung in Kraft (`future_versions: 0`).

Drei Befunde eingearbeitet:

- **Die unterdrückte Einkommensgrenze kam in der Finanzübersicht zurück** — als «Einkommen über
  Grenze (CHF )», eine Grenze ohne Zahl. Die Kachel zeigt jetzt denselben Grund wie die
  Detailseite. *Die Datenzeile war sauber, die zweite Anzeigestelle nicht — genau die Sorte
  Fehler, die nur auffällt, wenn jemand den ganzen Weg bis zur Ausgabe geht.*
- **Der Fristhinweis war zu absolut.** Er sagte, für das laufende Jahr lasse sich nichts mehr
  beantragen. [1] §§ 11–16 KVGG kennen aber das **ausserordentliche Verfahren**: «Personen, die
  von einer wesentlichen Verschlechterung der wirtschaftlichen Verhältnisse betroffen sind,
  können Antrag stellen» (§ 13 Abs. 1), konkretisiert in § 11 Abs. 2 («mindestens sechs Monate
  … mindestens 20 %»). Wer gerade die Stelle verloren hat, las bei uns, die Tür sei zu. Der
  Satz steht jetzt in allen fünf Sprachen dabei.
- **Ohne erfasste Prämie fiel der Deckel still weg** ([1] § 7 Abs. 3). Gemessen: Einkommen 0,
  keine Prämie erfasst → Fr. 5'830 im Jahr, also die volle Richtprämie statt des Anspruchs.
  Dasselbe Muster steckte in BE ([5] Art. 10 Abs. 1) und ZH (§ 4 Abs. 3 EG KVG). **Alle drei
  zeigen jetzt keine Zahl, bis die Prämie dasteht** — mit eigenem Grund in der Anzeige.

Kleinere Korrekturen: die Zusage «Sozialhilfe und EL erhalten ohne Antrag» ist für die EL-Hälfte
durch die SVA-Seite [4] belegt, nicht durch § 17 Abs. 1 KVGG (der nur die Sozialhilfe regelt) ·
die Rundungsregel des amtlichen Rechenbeispiels (5'851.45 statt exakt 5'851.4225) ist ungeklärt
und für die App ohne Folge · [2] § 5 Abs. 3 publiziert zwar Zahlen (Tarif A Fr. 44'000, Tarif B
Fr. 140'000), das sind aber die Schwellen für den Datenzugriff der SVA, nicht die
Einkommensgrenze nach § 5 Abs. 5.

**Nicht nachgemessen:** die zwei Zitate aus dem Informationsblatt (Anmeldefenster, Code sechs
Wochen gültig) — die Seite liefert heute HTML statt PDF. Tragend sind sie nicht; die Frist steht
wörtlich in § 10 Abs. 4 KVGG.

### Nachtrag 19.10.2026 — Werte 2027 eingetragen, Riegel zu (`beschlussFehlt`)

Alle Quellen am **19.10.2026, 17:45 MESZ** neu abgerufen (curl; PDF mit `pdftotext -layout`).

**[6] Kanton Aargau, DGS, Handbuch Soziales, Kap. 7.3.1, PDF «Richtprämien 2027»** —
https://www.ag.ch/media/kanton-aargau/dgs/dokumente/gesellschaft/soziales/handbuch-soziales/kapitel-7/richtpraemien2027.pdf
(verlinkt auf der Kapitelseite 7.3.1 als «Richtprämien 2027 (PDF, 1 Seite, 128 KB)», neben
«Richtprämien 2026»). 1 Seite, 128 464 Bytes, SHA-256
`cee5dd41be4791f3f5dcfe5da5ce9f483019f5aecc6f891fec87e70240517246`; PDF-Metadaten: Autor
«Staatskanzlei des Kantons Aargau», erstellt 20.08.2026, geändert 23.09.2026. Wortlaut:

> «Beilage 2 zum bereinigten Bericht» (Kopfzeile) · «837.211» · «Anhang (Stand 1. September 2026)» ·
> «Berechnungselemente für die Verteilung der Prämienverbilligung 2027» ·
> «Die Richtprämien gemäss § 5 KVGG und § 3 Abs. 1 der Verordnung zum Gesetz zum Bundesgesetz
> über die Krankenversicherung (V KVGG) betragen: a) für Erwachsene: Fr. 6'070.–, b) für junge
> Erwachsene: Fr. 4'440.–, c) für Kinder: Fr. 1’450.–.» ·
> «Die Einkommensabzüge gemäss § 5 KVGG betragen: a) für Alleinstehende: Fr. 8'500.–, b) für
> Alleinstehende mit Kind(ern): Fr. 12'200.–, c) für Ehepaare: Fr. 0.–, d) für Ehepaare mit
> Kind(ern): Fr. 8'000.–, e) pro Kind/gemeinsam eingestuften jungen Erwachsenen in Ausbildung:
> Fr. 2’500.–.» · «Der Einkommenssatz gemäss § 5 KVGG beträgt 19,25 %.»

**[4] SVA Aargau, «Allgemeine Informationen»** —
https://www.sva-aargau.ch/private/ihre-private-situation/finanzielle-unterstuetzung/praemienverbilligung/allgemeine

> «Berechnungsbasis für die Prämienverbilligung 2027 ist das steuerbare Einkommen der
> rechtskräftigen Steuerveranlagung 2024.» · «Sie betragen für das Bezugsjahr 2027: für
> Erwachsene: 6'070 Franken jährlich / 505.85 Franken pro Monat · für junge Erwachsene: 4'440
> Franken jährlich / 370.00 Franken pro Monat · für Kinder: 1'450 Franken jährlich / 120.85
> Franken pro Monat» · Einkommensabzüge 8'500 / 12'200 / 0 / 8'000 / 2'500 · «Der
> Einkommenssatz beträgt 19.25 Prozent.» · Rechenbeispiel (Paar, 2 Kinder, 1 junger Erwachsener):
> massgebendes Einkommen 30'397, Total Richtprämien 19'480, Tabellenzeile «Einkommenssatz 19.25
> Prozent von 30'397 Franken» | «- 5'851.45», Verbilligungsanspruch 13'628.55. «Junge Erwachsene (Jahrgang 2002 - 2008)».

Beide Quellen stimmen in **allen** Zahlen überein. Die Abzüge sind gegenüber 2026 unverändert;
das Basisjahr 2024 bestätigt «drei Jahre vor dem Anspruchsjahr» ([1] § 7 Abs. 1).

**[2] Gegenprobe Gesetzessammlung** —
https://gesetzessammlungen.ag.ch/api/de/texts_of_law/837.211/show_as_json:
`current_version` = «Aktuelle Version in Kraft seit: 01.09.2025 (Beschlussdatum: 27.08.2025)»,
`future_versions` = `[]`, `abrogated_scheduled` = `false`; jüngstes Änderungsdokument
«AGS 2025/06-13, Publikationsdatum 20.10.2025». **Keine Fassung mit dem Anhang 2027.**
Zum Vergleich der Takt der Vorjahre: Beschluss 28.08.2024 → AGS 18.10.2024; Beschluss
27.08.2025 → AGS 20.10.2025. Eine Aufnahme 2026 im selben Takt wäre also bald zu erwarten —
das ist eine Beobachtung, kein Beleg.

**RRB / Medienmitteilung:** gesucht (Websuche auf ag.ch, gesetzessammlungen.ag.ch, sva-aargau.ch
sowie allgemein), **nichts gefunden**. Die einzige Medienmitteilung «Regierungsrat beschliesst
Berechnungsparameter für die Prämienverbilligung …», die die Suche liefert, betrifft das Jahr
**2023**. Gefunden wurde nur der Kantonsbeitrag 2027 (Grosser Rat, Dekret zur Prämienverbilligung,
AGS 2026/06-03 — https://gesetzessammlungen.ag.ch/app/de/change_documents/1820); er legt die
Berechnungselemente nicht fest.

**Gebauter Zustand:** `IPV_AG_2027` in `src/config/ipvAargau.js` trägt alle Zahlen oben,
wörtlich, mit `beschlussFehlt: true`. `agWerte()` liefert für 2027 darum `null`, die App zeigt ab
01.01.2027 für AG weiterhin die Orientierung «jahr» ohne Betrag — wie bisher. Kantonsquelle
liegt vor, **SAR-Fassung bzw. Beschluss fehlt**. Öffnen (`false`) erst mit der Fassung in der SAR
oder einem RRB, oder auf ausdrücklichen Entscheid von Stebler Studios. Das SVA-Rechenbeispiel ist
mit den Werten 2027 im Test nachgerechnet (exakt 13'628.5775; im Beispiel ist der Abzug auf
5 Rappen aufgerundet, 5'851.4225 → 5'851.45 — eine Regel lässt sich aus einem Beispiel nicht
ableiten). Wortlaut-Treue: Apostrophe wie im PDF (’ bei 1’450 und 2’500). Fachprüfung
19.10.2026 (swiss-precision-pruefer): kein Blocker, alle Zahlen gegen beide Quellen bestätigt.

---

## TG — Thurgau

**Beurteilung:** teilweise — **belegt, an der Quelle nachgeprüft 28.09.2026, zeigt bewusst keine Zahl** (siehe «Nachprüfung 28.09.2026» unten)
**Modell (kurz):** Feste Pauschalbeträge nach Kategorie der **einfachen satzbestimmenden Steuer zu 100 %** (nicht nach Einkommen): Erwachsene A ≤ 400 → 3'408 · B ≤ 600 → 2'556 · C ≤ 800 → 1'704; Kinder D ≤ 1'600 (Eltern) → 1'236; nur ohne steuerbares Vermögen (Fr. 0)
**Zuständig / Weg:** Krankenkassenkontrollstelle der Wohnsitzgemeinde (Grenzgänger: Gemeinde des Arbeitsorts); reines Antragsprinzip, jährlich; Gemeinde stellt Berechtigten im Frühjahr ein Formular zu; Frist 31.12.2026, sonst verfällt der Anspruch
**Gültigkeit:** 2026 definitiv (TG KVV § 14, Version in Kraft seit 01.01.2026; Merkblatt Amt für Gesundheit vom 16.12.2025)

Warum «teilweise»: Modell und alle Beträge sind amtlich vollständig; die App rechnet aber mit Einkommen. Der Kanton knüpft an den **Steuerbetrag** (einfache Steuer) an — eine Einkommensgrenze in Franken Einkommen ist nicht publiziert. Abbildbar wird es erst, wenn die App die einfache Steuer abfragt (steht auf der Steuerrechnung) oder den TG-Einkommenssteuertarif nachbildet (nicht erhoben).

### Rechenmodell
> «Die Prämienverbilligungen betragen: 1. Fr. 3'408 bis zum Steuerbetrag von Fr. 400 einfache satzbestimmende Steuer zu 100 % und ohne steuerbares Vermögen 2. Fr. 2'556 bis zum Steuerbetrag von Fr. 600 … 3. Fr. 1'704 bis zum Steuerbetrag von Fr. 800 … 5. Fr. 1'236 für Kinder bis zum Steuerbetrag von Fr. 1'600 einfache satzbestimmende Steuer zu 100 % und ohne steuerbares Vermögen der Eltern 6. Fr. 6'132 für erwachsene Sozialhilfeempfänger 7. Fr. 1'236 für Sozialhilfeempfänger bis zum 18. Altersjahr» — Quelle [1], § 14 Abs. 1

> «Massgebend ist die einfache satzbestimmende Steuer zu 100 % per 1. Januar 2026 (provisorische Steuerdaten des Vorjahres). Das provisorisch veranlagte steuerbare Vermögen darf zudem Fr. 0 nicht übersteigen.» — Quelle [2]

> «Versicherte Kinder werden auf Basis der einfachen Steuer zu 100 % der Eltern per 1. Januar (provisorische Steuerdaten des Vorjahres) bemessen.» — Quelle [2]

> «Junge Erwachsene in bescheidenen wirtschaftlichen Verhältnissen, die sich am 31. Dezember 2026 in einer Ausbildung befinden, haben Anspruch auf 50 % der effektiven KVG-Prämie, maximal 50 % der kantonalen Durchschnittsprämie (Jahr 2026: Fr. 4'752, davon 50 % = Fr. 2'376). Die bezugsberechtigten Personen erhalten im laufenden Jahr die zustehende IPV nach Kat. A – C. Sie können im Folgejahr eine Neubeurteilung beantragen.» — Quelle [2]

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Kat. A Erwachsene: einfache Steuer bis Fr. 400 | IPV Fr. 3'408 | [1] § 14, [2] |
| Kat. B Erwachsene: einfache Steuer bis Fr. 600 | IPV Fr. 2'556 | [1] § 14, [2] |
| Kat. C Erwachsene: einfache Steuer bis Fr. 800 | IPV Fr. 1'704 | [1] § 14, [2] |
| Kat. D Kinder (Jg. 2008–2025): einfache Steuer der Eltern bis Fr. 1'600 | IPV Fr. 1'236 | [1] § 14, [2] |
| Vermögensgrenze | steuerbares Vermögen Fr. 0 (bei Kindern: der Eltern) | [1] § 14, [2] |
| Junge Erwachsene in Ausbildung (Jg. 2001–2007) | 50 % der effektiven Prämie, max. Fr. 2'376 (50 % der kant. Durchschnittsprämie Fr. 4'752); im laufenden Jahr zuerst Kat. A–C | [2] |
| Erwachsene Sozialhilfebeziehende | Fr. 6'132 | [1] § 14 Ziff. 6 |
| Kinder Sozialhilfebeziehende | Fr. 1'236 | [1] § 14 Ziff. 7 |
| Bagatellgrenze bei Neubemessung | Differenzbeträge unter Fr. 30 werden nicht ausbezahlt/zurückgefordert | [1] § 15 Abs. 2bis |
| Einkommensgrenze in Franken Einkommen | **nicht publiziert** (Anknüpfung an Steuerbetrag) | — |
| Einzelperson Einkommen 0 (einfache Steuer 0, kein Vermögen) | Fr. 3'408 (Kat. A) | [1] § 14 |

Ergänzend (Medienmitteilung Kanton): höchster IPV-Ansatz Erwachsene «um 0.4 Prozent angehoben» auf 52,1 % der kantonalen Durchschnittsprämie — Quelle [3] (nur Hinweis; Beträge laut [1]).

### Massgebendes Einkommen
> «Massgebend ist die einfache satzbestimmende Steuer zu 100 % per 1. Januar 2026 (provisorische Steuerdaten des Vorjahres).» — Quelle [2]

> «Die Bezugsberechtigten werden per 1. Januar aufgrund der Steuerdaten des Vorjahres ermittelt.» — Quelle [1], § 15 Abs. 1

«Nach dem 1. Januar 2026 angepasste Steuerdaten werden nicht berücksichtigt.» [2] Neubemessung nur auf Antrag innert 30 Tagen ab rechtskräftiger Feststellung veränderter Verhältnisse [1] § 15 Abs. 2. Kurzaufenthalter/Grenzgänger: «das gesamte Einkommen und Vermögen der antragstellenden Person und ihrer Familienmitglieder», kaufkraftbereinigt [1] § 16.

### Abweichung zur App
Der App-Wert (maxIncome/subsidySingle) wurde mir nicht übergeben. Belegt: Thurgau kennt keinen linearen Abbau, sondern drei Stufen (3'408 / 2'556 / 1'704) nach Steuerbetrag und schliesst jede Person mit steuerbarem Vermögen über Fr. 0 aus; eine Einkommensgrenze in Franken Einkommen existiert amtlich nicht.

### Offen / nicht gefunden
- Umrechnung Einkommen → einfache satzbestimmende Steuer (TG-Steuertarif) nicht erhoben; ohne diese oder eine direkte Abfrage des Steuerbetrags kann die App keinen TG-Betrag rechnen.
- § 14 Ziff. 4 KVV ist aufgehoben («…»); keine vierte Erwachsenen-Kategorie.
- Behandlung junger Erwachsener **nicht** in Ausbildung: im Merkblatt nicht ausdrücklich; gemäss § 14 vermutlich Kat. A–C wie Erwachsene (nicht belegt).
- Ob «Steuerbetrag von Fr. 400» den Kantons- oder einen anderen Steueranteil meint, ist nur als «einfache satzbestimmende Steuer zu 100 %» umschrieben (TG: Steuer vor Anwendung der Steuerfüsse).

### Quellen
1. Krankenversicherungsverordnung (TG KVV, RB 832.10), Kanton Thurgau, aktuelle Version in Kraft seit 01.01.2026 (Beschlussdatum laut Rechtsbuch 31.03.2026). https://www.rechtsbuch.tg.ch/api/de/versions/3027/pdf_file_with_annexes (kanonisch https://www.rechtsbuch.tg.ch/app/de/texts_of_law/832.10) — abgerufen 16.09.2026
2. Information zur Prämienverbilligung 2026, Kanton Thurgau, Amt für Gesundheit, PDF vom 16.12.2025. https://gesundheit.tg.ch/public/upload/assets/183453/Merkblatt%20IPV%202026.pdf — abgerufen 16.09.2026
3. «192.8 Millionen Franken für die individuelle Prämienverbilligung», Medienmitteilung Kanton Thurgau, 27.11.2025. https://www.tg.ch/news.html/485/news/76767 — abgerufen 16.09.2026 (nur Hinweis)
4. Prämienverbilligung, Amt für Gesundheit Kanton Thurgau (Übersichtsseite). https://gesundheit.tg.ch/bevoelkerung/krankenversicherung/praemienverbilligung.html/5578 — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App) — belegt, zeigt bewusst keine Zahl

An der Quelle nachgeprüft **28.09.2026**, Abrufe mit `curl`, PDFs mit `pdftotext -layout`.

| Quelle | Abruf | Fassung | Gegenprobe |
|---|---|---|---|
| TG KVV, RB 832.10 — `https://www.rechtsbuch.tg.ch/api/de/versions/3027/pdf_file_with_annexes` | HTTP 200, 364'334 Bytes | «Krankenversicherungsverordnung (TG KVV) vom 20. Dezember 2011 (Stand 1. Januar 2026)»; API `…/api/de/texts_of_law/832.10`: `current_version` 3027, «Aktuelle Version in Kraft seit: 01.01.2026 (Beschlussdatum: 31.03.2026)», keine künftige Version. § 14 Abs. 1 Ziff. 1–3 und 5 laut Änderungstabelle zuletzt geändert 25.11.2025 (48/2025), in Kraft 01.01.2026 | `…/versions/99999/…` → HTTP 404, 0 Bytes; `…/texts_of_law/832.99` → HTTP 404 |
| Merkblatt «Information zur Prämienverbilligung 2026», Amt für Gesundheit — `https://gesundheit.tg.ch/public/upload/assets/183453/Merkblatt%20IPV%202026.pdf` | HTTP 200, 126'823 Bytes | PDF erstellt 16.12.2025 | `…/Merkblatt%20IPV%202099.pdf` → HTTP 404 (HTML-Fehlerseite) |

**Bestätigt (Wortlaut wie oben):** § 14 Abs. 1 Ziff. 1–3, 5–7 (Beträge 3'408 / 2'556 / 1'704 / 1'236 / 6'132 /
1'236), § 14 Ziff. 4 aufgehoben, § 15 Abs. 1 («per 1. Januar aufgrund der Steuerdaten des Vorjahres»), § 15 Abs. 2bis
(Differenzen unter Fr. 30), Merkblatt: Kat. A–D, Kinder Jahrgang 2008–2025, junge Erwachsene in Ausbildung Jahrgang
2001–2007 (50 %, max. Fr. 2'376), «Das unterzeichnete Formular ist bis zum 31. Dezember 2026 bei der
Krankenkassenkontrollstelle der zuständigen Gemeinde einzureichen. Wird diese Frist verpasst, verfällt der Anspruch.»

**Neu gelesen:** § 18 Abs. 1 TG KVV: «Bei leiblichen Eltern im Konkubinat sind die steuerlichen Verhältnisse der
Mutter …» massgebend (Kinder). Merkblatt: EL-Beziehende erhalten eine Prämienpauschale, «Ein IPV-Antrag ist nicht
notwendig».

**Warum keine Zahl — geprüft, nicht angenommen:** Die App hat kein Feld für die einfache Steuer zu 100 %. Ihr
Steuerrechner (`data/kantonaleSteuerdaten.js`) schätzt die Kantons- und Gemeindesteuer am Hauptort aus einer
interpolierten Stütztabelle des ESTV-Rechners, nach eigenem Kopf «grobe Schätzung»; die einfache Steuer ist eine
andere Grösse (vor den Steuerfüssen, auf dem satzbestimmenden Einkommen), und das steuerbare Vermögen des Vorjahres
kennt die App ebenfalls nicht. Eine Stufe hängt an ein paar Franken Steuer und ist bis Fr. 3'408 wert. → Modul
`ipvThurgau.js` mit der Rechnung nach § 14 (getestet gegen die Tabelle), Register, Beleg — Anzeige in jeder Lage
`orientierung('tgSteuerbetrag')` mit den amtlichen Ansätzen im Text. Ob ein Feld «einfache Steuer» kommt, ist ein
Produktentscheid von Stebler Studios.

**Korrektur:** ⟨korrigiert 28.09.2026⟩ In `CANTONAL_IPV` stand für TG `noteApplySva` («Antrag bei SVA TG»). Zuständig
ist laut Merkblatt die Krankenkassenkontrollstelle der Wohnsitzgemeinde → neuer Schlüssel `noteApplyKkKontrollstelle`.
Die Übersichtszeile oben («Zuständig / Weg») war richtig.

**Offen (unverändert):** «Steht auf der Steuerrechnung» ist nicht nachgeprüft — die App sagt es darum nicht.
Junge Erwachsene nicht in Ausbildung: im Merkblatt nicht geregelt.

**Werte 2027:** am 28.09.2026 nicht publiziert (keine künftige Version im Rechtsbuch). Ab 01.01.2027 Grund `jahr`.

### Nachtrag 28.09.2026 abends — Fachprüfung PR #474 eingearbeitet

- **«ohne steuerbares Vermögen (Fr. 0)»** ⟨präzisiert⟩: gemeint ist das steuerbare Vermögen nach den steuerfreien
  Beträgen. TG StG (RB 640.1), Rechtsbuch-Version 2929, in Kraft 01.01.2025–31.12.2028 ⟨28.12.2026: neu bis 31.12.2026, danach Version 3083 mit gleichem § 53 Abs. 1⟩, selbst gelesen 28.09.2026:
  § 53 Abs. 1 «Vom Reinvermögen werden abgezogen: 1. bei Steuerpflichtigen in ungetrennter Ehe Fr. 200'000 2. bei allen
  übrigen Steuerpflichtigen Fr. 100'000 3. für jedes nicht selbständig besteuerte Kind zusätzlich Fr. 100'000». Die
  Anzeige nennt die Beträge.
- **«einfache Steuer»** ⟨Offen-Punkt geschlossen⟩: StG § 6 Abs. 1 «Die nach den gesetzlichen Steuersätzen berechnete
  Steuer von Einkommen, Vermögen, Gewinn und Kapital gilt als einfache Steuer zu 100 Prozent.»
- **Kein Formular erhalten:** TG KVV § 15 Abs. 2 (Neubemessung innert 30 Tagen ab rechtskräftiger Feststellung, u. a.
  gestützt auf die definitive Steuerschlussrechnung) und Merkblatt («Wurde in den Vorjahren nicht automatisch ein
  Antragsformular zugestellt …», «Eine Neubemessung von Amtes wegen ist nicht zulässig») — steht jetzt im Grund-Text.
- «provisorische» Steuerdaten ergänzt; in fr/it/en/rm steht der Amtsname «Krankenkassenkontrollstelle» in Klammern.

---

## TI — Ticino

**Beurteilung:** abbildbar — **gebaut für Alleinstehende, an der Quelle nachgeprüft 28.09.2026** (siehe «Nachprüfung 28.09.2026» unten)
**Modell (kurz):** Quadratische Formel: Normbetrag = PMR − PMR × RD²/RDM², × kantonaler Koeffizient 76,5 %; RDM = Konstante × 50 % der Laps-Bedarfsgrenze
**Zuständig / Weg:** Istituto delle assicurazioni sociali (IAS), Servizio sussidi assicurazione malattia · Antrag (Erneuerungs- oder Antragsformular, auch online); EL-/Laps-Beziehende von Amtes wegen · Anspruch ab Folgemonat der Einreichung, ab Januar 2026 nur bei Einreichung bis 31.12.2025
**Gültigkeit:** 2026 definitiv (Decreto esecutivo 19.11.2025, gültig 1.1.–31.12.2026; LCAMal Stand 1.1.2026)

### Rechenmodell
> «RD = [RL + qSOST] - [PMR + CS + ALIM + SPPROF + SPINT].» — LCAMal art. 31 cpv. 2, Quelle [1]

> «Per le unità di riferimento senza figli, il reddito disponibile massimo è definito come segue: RDM = costante del 3.8 x 50% del limite di fabbisogno, senza computo della pigione, ai sensi della Laps applicabile all’unità di riferimento.» — LCAMal art. 32a cpv. 2, Quelle [1]

> «Per le UR con figli, il reddito disponibile massimo è definito come segue: RDM = [costante del 4.7 + (1 - (n. figli) / 10)] x 50% del limite di fabbisogno, senza computo della pigione, ai sensi della Laps applicabile all’unità di riferimento.» — LCAMal art. 32a cpv. 3 (in Kraft seit 1.1.2025), Quelle [1]

> «L’importo normativo di riduzione dei premi è determinato come segue: [ PMR - ( PMR x RD2 ) / RDM2 ].» — LCAMal art. 35, Quelle [1] (im Original als Bruch gesetzt: PMR × RD² / RDM²)

> «L’importo effettivo di riduzione dei premi si ottiene moltiplicando l’importo normativo per il coefficiente cantonale di finanziamento.» / «Il coefficiente cantonale di finanziamento è pari al 76.5%.» — LCAMal art. 37 cpv. 1–2, Quelle [1]

> «L’importo massimo normativo di riduzione dei premi corrisponde alla somma dei premi medi di riferimento, per categoria di assicurato, dell’unità di riferimento.» — LCAMal art. 34, Quelle [1]

Aufteilung: Berechnung je Einheit (UR), dann Verteilung «proporzionalmente al premio di riferimento di ciascun membro»; Kinder/junge Erwachsene in Ausbildung vorab (mind. 80 % bzw. 50 % des PMR) — Quelle [3] Ziff. 1.4.

Besitzstand (Untergrenze) für Einheiten mit RD ≤ Laps-Bedarfsgrenze: PMR 2014 (fr. 4’965 / 4’594 / 1’156) × 73,5 % (RD ≤ 50 %) bzw. × 70 % (50–100 %) — LCAMal art. 43a, Quelle [1].

### Zahlen 2026
| Grösse | Wert | Quelle |
|---|---|---|
| Premio medio di riferimento (PMR) Erwachsene | «fr. 8'016 per gli adulti» | [2] art. 2 |
| PMR junge Erwachsene | «fr. 6'143 per i giovani adulti» | [2] art. 2 |
| PMR Minderjährige | «fr. 1'827 per i minorenni» | [2] art. 2 |
| Altersgrenzen der Kategorien | «adulto: dall’anno seguente al compimento dei 25 anni; giovane adulto: dall’anno seguente al compimento dei 18 anni; minorenne: fino alla fine dell’anno di compimento dei 18 anni» | [3] Ziff. 1.2 |
| Konstante ohne Kinder | 3.8 | [1] art. 32a cpv. 2 (Decreto 2026 [2] ändert sie nicht) |
| Konstante mit Kindern | 4.7 + (1 − Anzahl Kinder/10) | [1] art. 32a cpv. 3 |
| Kantonaler Finanzierungskoeffizient | 76.5 % | [1] art. 37 cpv. 2 |
| Laps-Schwelle («soglia d’intervento») 2025 und 2026: Titular | «18'709 franchi» | [4] art. 1 lett. a |
| … 1. zusätzliche Person | «9'215 franchi» | [4] art. 1 lett. b |
| … 2. zusätzliche Person | «6'869 franchi» | [4] art. 1 lett. c |
| … 3. zusätzliche Person | «5'253 franchi» | [4] art. 1 lett. d |
| … 4. und jede weitere Person | «5'233 franchi» | [4] art. 1 lett. e |
| Bestätigung: Laps-Bedarfsgrenze 2026 Einzelperson | «per il 2026 corrisponde a CHF 18'709 annui» | [3] Ziff. 1.1 |
| Vermögen | «1/15 della sostanza netta» wird zum Einkommen gezählt (keine separate Vermögensgrenze gefunden) | [1] art. 31, [3] |
| Pauschalabzug Berufsauslagen | max. CHF 4'000/Jahr pro UR | [1] art. 31, [3] |
| Abzug Schuldzinsen | max. CHF 3'000/Jahr pro UR | [1] art. 31, [3] |
| Mindestbetrag | «CHF 120 per ogni singolo membro dell'UR» | [3] Ziff. 1.4 |
| Steuerperiode | «classificazioni dell’imposta cantonale per l’anno 2023» | [2] art. 1 |

Abgeleitet (eigene Rechnung aus [1]+[4], nicht amtlich publiziert, nur zur Plausibilisierung):
- RDM Einzelperson ohne Kinder = 3.8 × 50 % × 18'709 = CHF 35'547.10 (verfügbares Einkommen RD, nicht Bruttoeinkommen).
- RDM Paar ohne Kinder = 3.8 × 50 % × (18'709 + 9'215) = CHF 53'055.60.
- Höchstbetrag Einzelperson Erwachsen bei RD = 0: 8'016 × 76.5 % = CHF 6'132.24/Jahr (begrenzt auf die effektive Prämie, art. 37 cpv. 3).

⚠️ Annahme: Dass «limite di fabbisogno … ai sensi della Laps» in art. 32a der «soglia d’intervento» nach Laps art. 10 / Decreto 870.130 entspricht, schliesse ich aus dem identischen Betrag 18'709 in [3]. ⟨korrigiert 28.09.2026: nicht mehr nur aus dem Betrag geschlossen — siehe «Nachprüfung 28.09.2026» unten (RLCAMal Art. 18 unter dem Titel «soglie Laps», IAS Ziff. 1.3, Decreto 870.130). Der IAS-Simulator wurde bewusst nicht gefüttert.⟩ Der Zusatz «senza computo della pigione» ist in [4] nicht ausdrücklich erwähnt. Vor Umsetzung mit dem IAS-Simulator (www.iasticino.ch) gegenprüfen.

### Massgebendes Einkommen
> «Per principio, il RD è determinato a partire dai dati accertati del calcolo dell’imponibile per l’imposta cantonale IC 2023 (notifica di tassazione).» — Quelle [3] Ziff. 1.2

> «somma di tutti i redditi dell’UR (al lordo delle eventuali spese di gestione e manutenzione immobili) [punto 8 (+ ev. punto 5.5)] + 1/15 della sostanza netta [punto 34] - premio medio di riferimento (PMR) dell'anno 2026 - contributi sociali obbligatori (AVS, AI, IPG, AD, AINP, LPP) - pensioni alimentari pagate (per figli ed ex-coniuge) - spese professionali per salariati (massimo 4'000 CHF/anno per UR) - spese per interessi passivi privati e aziendali (max. 3'000 CHF/anno per UR)» — Quelle [3] Ziff. 1.2 (Tabellenform, Zeilen zusammengezogen)

Neuberechnung ausserhalb der Steuerveranlagung u. a. bei Quellensteuer, Tod, Scheidung/Trennung, Aufgabe der Erwerbstätigkeit; auf Antrag bei Einkommens-/Vermögensänderung (Vermögen ± CHF 10'000) — Quelle [3] Ziff. 1.2 lett. a–l.

### Abweichung zur App
App: `maxIncome` 45'000, `subsidySingle` 2'400, linearer Abbau. Belegt ist ein quadratischer Abbau auf das *verfügbare* Einkommen (RDM Einzelperson abgeleitet CHF 35'547) mit einem Höchstbetrag von 76,5 % × 8'016 = CHF 6'132 für eine erwachsene Einzelperson. Der App-Betrag ist also rund 2,5-mal zu tief, und Grenze und Kurvenform stimmen nicht.

### Offen / nicht gefunden
- Ob der Zusatz «senza computo della pigione» die Laps-Schwelle 18'709 weiter verändert: im Decreto 870.130 nicht erwähnt (siehe Annahme oben). Gegenprobe mit dem IAS-Simulator steht aus.
- Regolamento RLCAMal (853.110) nicht im Wortlaut geprüft (Verteilung, Mindestbetrag). Die Angaben dazu stammen aus dem IAS-Merkblatt [3]. ⟨erledigt 28.09.2026: RLCAMal Art. 11, 17, 18, 21 im Wortlaut gelesen, siehe unten.⟩
- Keine amtliche Tabelle mit ausgerechneten Einkommensgrenzen je Haushaltsgrösse gefunden. Das IAS verweist auf den Simulator.

### Quellen
1. Legge di applicazione della legge federale sull’assicurazione malattie (LCAMal), RL 853.100, Gran Consiglio del Cantone Ticino, Stand 1° gennaio 2026 (ultimo aggiornamento RL 04.09.2026). https://m3.ti.ch/CAN/RLeggi/public/index.php/index/nuovafinestra/atto/370/volume//numLegge/853.100 — abgerufen 16.09.2026
2. Decreto esecutivo concernente le basi di calcolo per l’applicazione delle riduzioni di premio LAMal per l’anno 2026, RL 853.310, Consiglio di Stato, 19.11.2025 (Stand 1.1.2026, BU 2025, 315). https://m3.ti.ch/CAN/RLeggi/public/index.php/raccolta-leggi/legge-piatta/num/863 — abgerufen 16.09.2026
3. Istruzioni per la richiesta di riduzione di premio (sussidio) nell'assicurazione malattie (RIPAM) per l’anno 2026, IAS, Dicembre 2025 (inhaltsgleich: Informazioni periodiche RIPAM 2026, «Informazioni valide dal 1° gennaio 2026»). https://www4.ti.ch/fileadmin/DSS/IAS/pdf/approfondimenti/Istruzioni_per_la_richiesta_di_RIPAM_2026.pdf · https://www4.ti.ch/fileadmin/DSS/IAS/pdf/informazioni_periodiche/2026_Info_periodiche_RIPAM.pdf — abgerufen 16.09.2026
4. Decreto esecutivo sull’armonizzazione e il coordinamento delle prestazioni sociali, RL 870.130, Consiglio di Stato, 25.09.2024 (Stand 1.1.2025, «Per gli anni 2025 e 2026»). https://m3.ti.ch/CAN/RLeggi/public/index.php/raccolta-leggi/legge-piatta/num/829 — abgerufen 16.09.2026
5. Scheda RIPAM, IAS (Frist «Entro il 31 dicembre dell'anno che precede quello di richiesta»). https://www4.ti.ch/dss/ias/prestazioni-e-contributi/scheda/p/s/dettaglio/riduzione-dei-premi-dellassicurazione-malattia-ripam-1/riduzione-dei-premi-dellassicurazione-malattia-ripam — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App) — gebaut für Alleinstehende

An der Quelle nachgeprüft **28.09.2026** mit `curl` (HTML der Raccolta delle leggi, PDF mit `pdftotext -layout`).
Gegenprobe der Raccolta: erfundene Nummer `…/numLegge/853.999` → «L'atto normativo cercato non è contenuto nella
Raccolta delle leggi»; `…/legge-piatta/num/99863` → «L'atto normativo cercato non è presente!» — das Werkzeug misst.

| Quelle | Abruf | Fassung |
|---|---|---|
| LCAMal RL 853.100 — `m3.ti.ch/…/nuovafinestra/atto/370/volume//numLegge/853.100` | HTTP 200, 371'719 Bytes | «(stato 1° gennaio 2026)», «ULTIMO AGGIORNAMENTO: 18.09.2026 (Bollettino Ufficiale: 32/2026)» |
| Decreto esecutivo RL 853.310 — `…/legge-piatta/num/863` | HTTP 200 | vom 19.11.2025, «(stato 1° gennaio 2026)», gültig bis 31.12.2026, BU 2025, 315; voller Text = Art. 1–3 |
| RLCAMal RL 853.110 — `…/legge-piatta/num/371` | HTTP 200 | vom 29.05.2012, «(stato 1° gennaio 2025)» |
| Decreto esecutivo RL 870.130 — `…/legge-piatta/num/829` | HTTP 200 | vom 25.09.2024, «(stato 1° gennaio 2025)», «Per gli anni 2025 e 2026» |
| Laps RL 870.100 — `…/legge-piatta/num/340` | HTTP 200 | vom 05.06.2000, «(stato 1° agosto 2026)» |
| IAS Istruzioni RIPAM 2026 — `www4.ti.ch/…/Istruzioni_per_la_richiesta_di_RIPAM_2026.pdf` | HTTP 200, 160'885 Bytes | «Dicembre 2025», PDF erstellt 17.12.2025; Gegenprobe `…_2099.pdf` → 404 |
| IAS Informazioni periodiche RIPAM 2026 | HTTP 200, 156'112 Bytes | «Informazioni valide dal 1° gennaio 2026», inhaltsgleich |

**Bestätigt (Wortlaut wie oben):** Art. 31, 32a, 34, 35, 37 Abs. 1–2, 43a LCAMal; PMR 8'016 / 6'143 / 1'827 und
Steuerperiode 2023 (Decreto 853.310); Schwelle 18'709 / 9'215 / 6'869 / 5'253 / 5'233 (Decreto 870.130); 120 Fr. je
Mitglied (RLCAMal Art. 21, «(art. 39 LCAMal)»). Der Decreto 2026 ändert die Konstanten (Art. 40 lit. c) **nicht**.

**Neu gelesen:**
- Art. 37 Abs. 3 LCAMal: «L'importo di riduzione dei premi non può oltrepassare l'ammontare del premio effettivo a
  carico dei membri dell'unità di riferimento.» → Deckel auf die Prämie (für die ganze UR).
- Art. 25 Abs. 2/3 LCAMal: Antrag bis Ende des Vorjahres ⇒ ab 1. Januar; später im Anspruchsjahr ⇒ ab dem Folgemonat.
- Art. 27 LCAMal und RLCAMal Art. 11: Personen bis 30, ledig, ohne Kinder, Einkommen unter der Bedarfsgrenze und in
  Erstausbildung gehören zur UR der Eltern.
- RLCAMal Art. 17: Aufteilung nach PMR; Minderjährige und junge Erwachsene in Ausbildung zuerst (80 % / 50 %).
- **RLCAMal Art. 18** (Titel «Limite di fabbisogno minimo (art. 32a LCAMal)»): «Il limite di fabbisogno minimo ai
  sensi della Laps corrisponde a quello valido per l'anno precedente all'anno di competenza.»
- Laps Art. 10: «La soglia d'intervento corrisponde alla somma di: a) per il titolare del diritto: fr. 17'441.– …»
  (Gesetzeswert, durch Decreto 870.130 für 2025/2026 auf 18'709 angehoben); Art. 9: Wohnkosten als eigene Ausgabe.
  Den Ausdruck «limite di fabbisogno» verwendet die Laps selbst **nicht**.
- IAS: «Le spese professionali sono riconosciute per un importo annuo forfettario massimo di CHF 4'000 alle UR nelle
  quali almeno un membro esercita un'attività salariata a titolo principale. Se la somma dei redditi (netti) … è
  inferiore al forfait di CHF 4'000, le spese professionali sono riconosciute unicamente fino all'ammontare di tale
  reddito.» — und: Altersgrenzen der PMR-Kategorien «adulto: dall'anno seguente al compimento dei 25 anni».

**Zuordnung RDM** ⟨Offen seit 16.09.: «Zuordnung 18'709 nur aus dem IAS-Merkblatt geschlossen»⟩ — jetzt aus drei
amtlichen Texten gestützt: RLCAMal Art. 18 (Jahr) + Decreto 870.130 (Betrag 18'709) + IAS «limite di fabbisogno
esistenziale definito ai sensi della Laps (per il 2026 corrisponde a CHF 18'709 annui)»; die Laps führt Wohnkosten
getrennt (Art. 9), die Schwelle ist also «ohne Miete». Wörtlich gleichgesetzt sind «limite di fabbisogno» (Art. 32a)
und «soglia d'intervento» (Laps Art. 10) aber nirgends → gebaut, im Vorbehalt genannt, Frage 14 ans IAS.
RDM Einzelperson = 3.8 × 50 % × 18'709 = **35'547.10**.

**Amtliches Berechnungsbeispiel:** keines gefunden; das IAS verweist auf seinen Simulator (nicht gefüttert).
Prüfstein: Handrechnungen, z. B. angestellt, 3'000 netto/Monat: RD = 36'000 − 8'016 − 4'000 = 23'984 → Normbetrag
8'016 × (1 − 23'984²/35'547.10²) = 4'366.84 → × 76,5 % = **3'340.63** (App: 3'341/Jahr, 278/Monat).

**Gebaut:** nur Alleinstehende (UR = 1 Person, erwachsen). Näherungen: RL − CS = Nettoeinkommen der App (Sozialabzüge
inkl. BVG sind im Nettolohn abgezogen) + erhaltene Alimente; Vermögen = erfasste Posten; bezahlte Alimente
(`alimentePaid`); Berufsauslagen-Pauschale 4'000 (bis zum Lohn), wenn ein Hauptlohn erfasst und der Anstellungstyp
«Angestellt» oder leer ist (**gewählt**). **Nicht gebaut:** Kinder und Paare (`tiKinder`, `haushalt`), mögliche UR der
Eltern (`tiEltern`: bis 30 — vorsichtig Jahrgang ≥ Anspruchsjahr − 32 — und Einkommen unter 18'709), Schuldzinsen,
Quellenbesteuerte, EL/Laps/Sozialhilfe. `anmeldefristVorbei` bewusst nicht gesetzt (die lesenden Stellen zeigen heute
den Luzerner Satz) — das Budget zieht darum den ganzen Jahresbetrag ab.

**Werte 2027:** am 28.09.2026 nicht publiziert (Decreto 2026 gilt bis 31.12.2026). Ab 01.01.2027 Grund `jahr`.

### Nachtrag 28.09.2026 abends — Fachprüfung PR #484 eingearbeitet

- **Frist (Blocker):** LCAMal Art. 25 Abs. 3 + IAS Ziff. 2 («Solo se la domanda … entro il 31 dicembre 2025, il diritto
  alla RIPAM può essere concesso da gennaio 2026») → das Ergebnis setzt `anmeldefristVorbei` und
  `fristNichtAbgezogenKey: 'ipv.tiFristNichtAbgezogen'`; Budget, KK-Last-Karte und Prämien-Beleg ziehen nach der Frist
  nichts ab (Leser-Mechanismus zeichengleich aus FR `8ee1904b`).
- **Stärkste Brücke für die RDM-Zuordnung:** RLCAMal, «Capitolo sesto — Anno di riferimento delle soglie Laps»,
  darunter Art. 18 «Limite di fabbisogno minimo (art. 32a LCAMal)». Der Vorbehalt sagt jetzt «bestätigt ist sie vom
  IAS noch nicht, die Frage liegt bereit» (die Frage 14 ist ein Entwurf, nicht gesendet).
- **Berufsauslagen:** nur bei Anstellungstyp «Angestellt»; leer → ohne Abzug, mit Zusatz-Vorbehalt (Betrag bei
  Anstellung höher). Vorher galt leer als angestellt (+1'009 Fr./Jahr für Selbständige ohne Angabe).
- **Richtung im Vorbehalt:** fehlende Schuldzinsen und Schulden ⇒ der Betrag liegt eher zu tief.
- **Säule 3a:** `SAEULE_3A.voll` um TI ergänzt (Beleg Art. 31 Abs. 1 lit. d); offen: Ziffer 10.3 (Frage 14.4).

---

## VD — Vaud

**Beurteilung:** abbildbar
**Modell (kurz):** Zwei Stufen. (1) «Subside ordinaire»: Monatsbetrag nach Formel mit Parametern je Kategorie (Max. bis C, Kurve bis A, Minimum bis B, darüber 0). (2) «Subside spécifique»: Prämie (höchstens Referenzprämie) minus ordentlicher Subside, soweit über 10 % des RDU.
**Zuständig / Weg:** Office vaudois de l’assurance-maladie (OVAM); Antrag online (www.vd.ch/ovam) oder über die agence d’assurances sociales (AAS) der Wohnregion; jährliche Erneuerung durch das OVAM; Anspruch ab dem 1. Tag des 2. Monats nach Antrag (RI/PC-Beziehende ab Leistungsbeginn)
**Gültigkeit:** 2026 definitiv (Arrêté du Conseil d’État du 17.12.2025, in Kraft 1.1.2026; ersetzt Arrêté vom 1.10.2025)

### Rechenmodell
> «Le subside est progressif en fonction inverse du revenu déterminant au sens des articles 11 et 12.» / «Il est calculé à l'aide d'une formule mathématique dont les paramètres sont fixés par le Conseil d'Etat.» — LVLAMal art. 17, Quelle [3]

> «Si le revenu déterminant est égal ou inférieur à C1, le subside est maximum et vaut F1. […] Si le revenu déterminant est supérieur à C1 et inférieur ou égal à A1, le subside est déterminé par la formule 1 de l'alinéa 2. […] Si le revenu déterminant est supérieur à A1 et inférieur ou égal à B1, le subside est minimum et vaut E1. […] Si le revenu déterminant est supérieur à B1, aucun subside n'est accordé.» — RLVLAMal art. 21 al. 1 let. a (Erwachsene ab 26, allein), Quelle [4]

Formeln (RLVLAMal art. 21 al. 2, im amtlichen Text als Bild. Hier abgeschrieben, Quelle [4]):
- Formel 1 (26+ allein): Subside = E1 + ([F1 − E1] × {1 − ((RD − C1)/(A1 − C1))²}^P1)
- Formel 2 (26+ in Familie, RD ≤ C2): Subside = F2 + ([D2 − F2] × {(C2 − RD)/C2}^R2)
- Formel 3 (26+ in Familie, C2 < RD ≤ A2): Subside = E2 + ([F2 − E2] × {1 − ((RD − C2)/(A2 − C2))²}^P2)
- Formel 4 (Kinder, C3 < RD ≤ A3): Subside = E3 + ([F3 − E3] × {1 − ((RD − C3)/(A3 − C3))²}^P3)
- Formel 5 (Kinder, A3 < RD ≤ B3): Subside = G3 + ([E3 − G3] × {(B3 − RD)/(B3 − A3)}^Q3)
- Formeln 6–13 analog für die Kategorien 4–8 (junge Erwachsene allein / in Familie / in Ausbildung, Paare ohne Kinder)
- «le montant ainsi calculé est arrondi au franc supérieur» — art. 21 al. 1

> «Le subside spécifique correspond à la différence entre le total des primes définies selon l'art. 8 al. 1 et 2 pour le calcul du taux d'effort, diminuées du subside octroyé au titre des art. 11 à 13 LVLAMal, et 10% du RDU de l'UER au sens de l'art. 7 al. 1.» — Arrêté 2026 art. 9 al. 1, Quelle [1]

> «Les primes de l'assurance obligatoire des soins sont subsidiables jusqu'à concurrence de la prime facturée par l'assureur.» — LVLAMal art. 16 al. 1bis (Modif. 17 du 17.12.2025, in Kraft 01.03.2026), Quelle [3]

### Zahlen 2026
Subside ordinaire, Parameter in CHF pro **Monat**, Einkommensgrenzen in CHF pro Jahr (Revenu déterminant OVAM), Arrêté 2026 art. 2, Quelle [1]:

| Kategorie | Max. | Wert bei C | Min. | C | A | B (ab hier 0) | Exponent |
|---|---|---|---|---|---|---|---|
| a) 26+ allein | F1 = 331 | – | E1 = 30 | 17'000 | 40'000 | 50'000 | P1 = 2.5 |
| b) 26+ mit Kind(ern) | D2 = 336 | F2 = 300 | E2 = 20 | 24'200 | 55'000 | 69'000 | R2 = 1, P2 = 2.3 |
| c) Kinder 0–18 | F3 = 114 | E3 = 114 (bei A3) | G3 = 114 | 26'000 | 63'000 | 76'000 | P3 = 2.3, Q3 = 0.25 |
| d) 19–25 allein | F4 = 255 | – | E4 = 20 | 16'000 | 34'000 | 39'000 | P4 = 2.3 |
| e) 19–25 in Familie | D5 = 255 | F5 = 240 | E5 = 20 | 20'000 | 55'000 | 69'000 | R5 = 1, P5 = 2.3 |
| f) 19–25 in Ausbildung, allein, unabhängig | F6 = 255 | E6 = 186 (bei A6) | G6 = 20 | 16'000 | 40'000 | 45'000 | P6 = 2.3, Q6 = 0.8 |
| g) 19–25 in Ausbildung, in Familie/abhängig | F7 = 220 | E7 = 186 (bei A7) | G7 = 186 | 20'000 | 58'000 | 76'000 | P7 = 2.3, Q7 = 0.5 |
| h) 26+ Paar ohne Kind | D8 = 336 | F8 = 300 | E8 = 20 | 24'200 | 70'000 | 72'500 | R8 = 1, P8 = 3.0 |

Wortlaut-Stichproben: «E1. Le subside minimum est fixé à 30 fr.» · «F1. Le subside maximum est fixé à 331 fr.» · «B1. La limite supérieure de revenu déterminant, à partir de laquelle l'assuré ne bénéficie plus de subside, est fixée à 50'000 fr.» · «F3. Le subside maximum est fixé à 114 fr.» · «B3. […] est fixée à 76'000 fr.» — Quelle [1]

Weitere Werte:

| Grösse | Wert | Quelle |
|---|---|---|
| Abzug pro Kind vom Einkommen | «6'000 fr. pour le premier enfant et 7'000 fr. de plus par enfant supplémentaire» | [1] art. 4 |
| Schwelle subside spécifique (taux d'effort) | «supérieur à 10%» des RDU | [1] art. 7 |
| Referenzprämie/Monat, 1 Person, RDU ≤ 62'500 | Erwachsene R1 563 / R2 527 · Junge R1 390 / R2 366 | [1] art. 13 al. 1 |
| … RDU 62'501–70'000 | Erw. 538 / 502 · Junge 366 / 342 | [1] art. 13 al. 1 |
| … RDU > 70'000 | Erw. 488 / 452 · Junge 318 / 293 | [1] art. 13 al. 1 |
| Referenzprämie/Monat, mehrere Personen, RDU ≤ 86'300 | Erw. 563/527 · Junge 390/366 · Kinder 161/152 | [1] art. 13 al. 2 |
| … RDU 86'301–96'600 | Erw. 538/502 · Junge 366/342 · Kinder 161/152 | [1] art. 13 al. 2 |
| … RDU > 96'600 | Erw. 488/452 · Junge 318/293 · Kinder 161/152 | [1] art. 13 al. 2 |
| Mindestbetrag subside spécifique | «20 fr. par mois» (Ausnahmen art. 10 al. 4) | [1] art. 10 al. 3 |
| Höchstprämie Sonderkategorien (RI u. a., art. 18a LVLAMal) | Erw. R1 557 / R2 526 · Junge 373 / 337 · Kinder 157 / 147 | [1] art. 3 |
| PC-AVS/AI-Beziehende (Notice) | Erw. R1 699 / R2 656 · Junge 510 / 481 · Kinder 170 / 161 | [2] Ziff. 2 |
| Prämienregionen | «Région 1 : Lausanne, l’Ouest lausannois, Nyon, La Côte, Lavaux, la Riviera» · Région 2: übrige (Chablais, Pays d’Enhaut, Oron, Cossonay, Broye, Vully, Gros-de-Vaud, Jura, Nord vaudois) | [2] |
| Vermögensfreibetrag | 59'000 fr. (allein / Einelternfamilie) bzw. 118'000 fr. (Paar); Zuschlag 1/15 (= 6,7 %) auf den Überschuss | [2] Ziff. 1 |
| Pauschalabzug KK-Prämien (LHPS) | 2'200 fr. (1 Erwachsener) · 4'400 fr. (2 Erwachsene) · +1'300 fr. je Kind | [2] Ziff. 1 |
| Steuerperiode | letzte definitive Veranlagung, «entrée en force au 17 octobre 2025» | [1] art. 6 al. 3 |

Notice-Beispiel zur Plausibilisierung: Familie mit 4 Personen, Region 1, RDU 76'000: ordentlicher Subside 3'216/Jahr, spezifischer Subside «(16’836 – 3’216) – (76’000 x 10 %) = 6’020» — Quelle [2] Ziff. 3.
Gegenprobe (eigene Rechnung): Revenu OVAM = 76'000 − 13'000 (2 Kinder) = 63'000 → Erwachsene zwischen A2 und B2 = Minimum 20/Monat. Kinder 114/Monat. 2 × 20 × 12 + 2 × 114 × 12 = 3'216 ✓. Die Parameter aus [1] erklären das amtliche Beispiel.

### Massgebendes Einkommen
> «La loi sur l'harmonisation et la coordination de l'octroi des prestations sociales et d'aide à la formation et au logement cantonales vaudoises est applicable en ce qui concerne le calcul du revenu déterminant, la composition de l'unité économique de référence et la hiérarchisation des prestations sociales.» — LVLAMal art. 11 al. 1, Quelle [3]

Aufbau laut Notice (Quelle [2] Ziff. 1): «① du revenu net, au sens de la décision de taxation (DT) définitive la plus récente entrée en force au moment du traitement de votre demande de subside» + Einkäufe 2. Säule (nach Freibetrag 20'000 fr.) + Einzahlungen Säule 3a + Liegenschaftsunterhalt über dem Pauschalabzug + steuerlich abgezogene KK-Prämien − KK-Pauschale (2'200 / 4'400 / +1'300 je Kind) + «majoration de 1/15 (= 6.7 %) de la fortune qui excède 59’000 fr. pour une personne seule ou une famille monoparentale, 118’000 fr. pour un couple» = **A: Revenu déterminant unifié (RDU)**; − Abzug für Kinder (6'000 / 13'000 / +7'000) = **B: Revenu déterminant OVAM** (massgebend für den subside ordinaire). Der subside spécifique rechnet mit dem RDU (A).

Liegenschaften: Freibetrag 300'000 fr. auf selbst bewohntem Wohneigentum, Schulden werden nicht abgezogen; Geschäftsvermögen: Freibetrag 100'000 fr. — Quelle [2].

### Abweichung zur App
App: `maxIncome` 54'000, `subsidySingle` 3'000/Jahr, linearer Abbau. Belegt für eine alleinstehende erwachsene Person: Anspruch endet über 50'000 (Revenu déterminant OVAM, kein Brutto). Der Höchstbetrag ist 331 × 12 = CHF 3'972/Jahr. Dazu kommt allenfalls der subside spécifique (10-%-Regel). Die Kurve ist nicht linear (Plateau bis 17'000, Exponent 2.5, Mindestbetrag 30/Monat bis 50'000).

### Offen / nicht gefunden
- Formeln 6–13 nur aus dem Formelbild gelesen, nicht maschinenlesbar. Für die Umsetzung Formel für Formel mit dem Bild vergleichen (lokale Kopie `VD_formule_0.png`). ⟨28.09.2026: Formeln 1–13 am Bild gelesen; gebaut sind 1–5⟩
- Offizielle Seite `prestations.vd.ch/pub/blv-publication/actes/consolide/832.01.1` (direkter Link von vd.ch) liefert beim Laden **HTTP 500** (API `api/actes/CONSOLIDE?cote=832.01.1`). Der Text wurde über die Suche derselben BLV-Anwendung abgerufen (aktuelle Version, «en l'état de cette version au 01.11.2025»).
- Link `prestations.vd.ch/fileadmin/…/Notice_explicative_2026.pdf` → HTTP 403. Dieselbe Datei unter `www.vd.ch/fileadmin/…` → 200.
- Die ältere Notice (Oktober 2025, «Si les mesures annoncées par le Conseil d’Etat sont adoptées») nennt für Kinder noch 74 fr. und eine Referenzprämie von 121/112. **Überholt**, massgebend sind Arrêté 17.12.2025 und Notice vom 19.12.2025 (114 fr. bzw. 161/152).
- Widerspruch zu klären: LVLAMal art. 16 al. 1bis (Prämie bis zur fakturierten Prämie) ist laut BLV erst ab **01.03.2026** in Kraft. Die Notice nennt dafür «dès le 1er janvier 2026». ⟨28.09.2026: für die Rechnung aufgelöst — RLVLAMal art. 22 al. 1 deckelt seit Erlass auf «la prime exigée par l'assureur»; siehe Nachprüfung 28.09.2026⟩
- Beträge für RI-Beziehende (art. 3 Arrêté: 557/526 usw.) und PC-Beziehende (699/656 usw.) sind Sonderregeln, nicht Teil des Einkommensmodells.

### Quellen
1. Arrêté concernant les subsides aux primes de l'assurance-maladie obligatoire en 2026, du 17 décembre 2025, Conseil d'État du canton de Vaud (Dokument generiert 18.12.2025, in Kraft 1.1.2026). https://www.vd.ch/fileadmin/user_upload/themes/social/Prestations__assurance_et_soutien/Assurance_maladie/Subside/Arr%C3%AAt%C3%A9_subsides_2026_du_17-12-2025_-_publi%C3%A9.pdf — abgerufen 16.09.2026
2. Notice explicative : Les subsides 2026, OVAM, «Selon l’arrêté du Conseil d’Etat du 17.12.2025», PDF vom 19.12.2025. https://www.vd.ch/fileadmin/user_upload/themes/social/Prestations__assurance_et_soutien/Assurance_maladie/Subside/Notice_explicative_2026.pdf — abgerufen 16.09.2026 (ältere Fassung vom 13.10.2025: …/De%C3%8C_pliant_Notice_Subsides_26_-_3_WEB.pdf, überholt)
3. Loi d'application vaudoise de la loi fédérale sur l'assurance-maladie (LVLAMal), BLV 832.01, Version en vigueur dès le 01.03.2026, Base législative vaudoise. https://prestations.vd.ch/pub/blv-publication/api/actes/49b14f20-1d20-4c2b-9cd1-af2c83c6fc7a/html — abgerufen 16.09.2026
4. Règlement concernant la LVLAMal (RLVLAMal), BLV 832.01.1, Version en vigueur dès le 01.11.2025, Base législative vaudoise. https://prestations.vd.ch/pub/blv-publication/api/actes/81172851-0af6-4cb2-8896-59408b0037ea/html — abgerufen 16.09.2026
5. Subside à l'assurance-maladie, État de Vaud (Antragsweg, Anspruchsbeginn). https://www.vd.ch/sante-soins-et-handicap/assurance-maladie/subside-a-lassurance-maladie — abgerufen 16.09.2026

### Nachprüfung 20.09.2026 (K31, Einbau in die App)

*Stand des Zweigs `feat/k31-ipv-vd` (nie gemergt). Übernommen am 28.09.2026 als Beleg des Wegs; wo
er nicht mehr gilt, steht ⟨korrigiert 28.09.2026⟩ daneben — siehe den Abschnitt danach.*

Gebaut in `src/config/ipvVaud.js`, Tests in `src/config/__tests__/ipvVaud.test.js` und
`src/__tests__/ipvVaudAnzeige.test.js`. Gebaut ist **nur der «subside ordinaire»** und davon
nur die drei Kategorien, die die App belegen kann: a) 26+ allein · b) 26+ mit Kind(ern) ·
c) Kinder 0–18.

**Die Formeln sind aus einem Bild abgeschrieben — was davon nachgerechnet wurde.**
Das Formelbild selbst konnte nicht gelesen werden. ⟨korrigiert 28.09.2026: am Formelbild gelesen, siehe unten.⟩ Geprüft wurde deshalb die Abschrift gegen
alles, was unabhängig davon feststeht:

| Prüfung | Ergebnis |
|---|---|
| a) RD = C1 (17'000) → Maximum F1 | 331 ✓ |
| a) RD = A1 (40'000) → Minimum E1 | 30 ✓ (Formel 1 hängt dort stetig an) |
| a) RD = B1 (50'000) / B1+1 | 30 / 0 ✓ |
| b) RD = 0 → D2 · RD = C2 (24'200) → F2 | 336 / 300 ✓ |
| b) Formeln 2 und 3 treffen sich bei C2 | beide 300 ✓ |
| b) RD = A2 (55'000) → E2 · B2 (69'000) / B2+1 | 20 / 20 / 0 ✓ |
| c) RD = C3 / A3 / B3 / B3+1 | 114 / 114 / 114 / 0 ✓ |
| Monotonie aller drei Kategorien über 0…90'000 | fällt, steigt nie ✓ |
| **Amtliches Beispiel der Notice (Ziff. 3)** | **geht auf den Franken auf ✓** |

Zum Beispiel: Familie, 4 Personen, RDU 76'000 → Revenu OVAM 76'000 − 13'000 = 63'000.
Erwachsene liegen dort zwischen A2 und B2 → je Minimum E2 = 20/Monat; die Kinder liegen genau
auf A3 → je 114/Monat. (2 × 20 + 2 × 114) × 12 = **3'216** — genau der Betrag der Notice.
Die Region kommt darin nicht vor: der subside ordinaire ist in VD **nicht** nach Prämienregion
abgestuft (anders als in ZH und BE). Die Region bestimmt nur die Referenzprämie (art. 13).

🛑 **Was damit NICHT geprüft ist:** die Exponenten im Innern der Kurven — **P1 (2.5), R2 (1),
P2 (2.3)**. Sie verändern die Eckpunkte nicht, und im amtlichen Beispiel liegen beide
Erwachsenen auf dem Minimum, also auf keiner Kurve. Grössenordnung des Risikos: in Kategorie a)
läge der Monatsbetrag bei einem RD von 30'000 mit P1 = 2.3 statt 2.5 rund CHF 9 höher
(154 statt 145). **P3 (2.3) und Q3 (0.25) sind gegenstandslos**, weil F3 = E3 = G3 = 114 ist —
die Kinderkurve ist über den ganzen Bereich flach. Zum Schliessen dieser Lücke braucht es das
Formelbild oder einen zweiten amtlichen Rechenfall, der mitten auf einer Kurve liegt.

**Prämienregionen.** VD hat in der BAG-Tabelle (`src/data/praemienRegionen.js`, priminfo 2026)
genau zwei Regionen: 300 Gemeinden, 117 in Region 1, 183 in Region 2. Die Notice [2] beschreibt
die Regionen nur mit Landschaftsnamen, nicht als Gemeindeliste — ein Abgleich Gemeinde für
Gemeinde ist mit dieser Quelle **nicht möglich**. Geprüft ist darum nur, was prüfbar ist: alle
in der Notice genannten Räume liegen richtig (Stichproben Lausanne · Renens · Villars-Sainte-Croix
· Nyon · Morges · Rolle · Lutry · Pully · Vevey · Montreux = R1; Aigle · Bex · Château-d'Oex ·
Oron · Cossonay · Payerne · Avenches · Yverdon-les-Bains · Le Chenit = R2). Drei PLZ liegen über
beide Regionen (1053, 1080, 1607) — ohne Ortsnamen zeigt die App dort keine Zahl.

**Das Revenu déterminant ist nicht das Einkommen der App.** Abgebildet ist die Kette der Notice
Ziff. 1, soweit die App die Posten hat: laufende Einkünfte × 12 ~~+ Säule-3a-Einzahlung~~ ⟨korrigiert 28.09.2026: Doppelzählung, die 3a steckt im Nettoeinkommen schon⟩
− KK-Pauschale (2'200 / +1'300 je Kind) + 1/15 des Vermögens über 59'000 = RDU; davon der
Kinderabzug (6'000 / +7'000) = Revenu déterminant OVAM. **Näherung**, benannt in der Anzeige:
amtlich zählt das «revenu net» der letzten rechtskräftigen Veranlagung — Berufsauslagen,
Sozialabzüge, Schulden und der Freibetrag von 300'000 auf selbst bewohntem Wohneigentum fehlen,
ebenso die Einkäufe in die 2. Säule und der Liegenschaftsunterhalt. Die Näherung rechnet damit
systematisch **zu hoch**, der angezeigte Subside ist eher zu tief als zu hoch.

**Subside spécifique: bewusst kein Betrag.** Er braucht die Prämien aller Personen der UER und
den genauen RDU — beides hat die App nicht. Stattdessen ein Hinweis ohne Zahl, wenn die
erfasste Prämie (gedeckelt auf die Referenzprämie nach art. 13) abzüglich des Anteils der
erwachsenen Person am ordentlichen Subside mehr als 10 % des RDU ausmacht. Jede weitere Person
im Haushalt vergrössert die linke Seite (Kinder: Referenzprämie 161/152 gegen 114 Subside) —
der Hinweis erscheint also eher zu selten als zu oft. Er steht auch über der Grenze des
ordentlichen Subsides, weil der spezifische keine Einkommensgrenze kennt.

**Korrigiert beim Einbau:** Die App führte VD mit `noteKey: 'ipv.noteAutoTaxData'`
(«automatische Prüfung via Steuerdaten»). Das stimmt nicht — der erste Subside muss beim OVAM
oder bei der AAS **beantragt** werden, erst die jährliche Erneuerung läuft von selbst
(Quelle [5]), und der Anspruch beginnt erst am 1. Tag des 2. Monats nach dem Antrag. Neuer
Schlüssel `ipv.noteApplyOvam`, dazu ein eigener Vorbehalt `ipv.vorbehaltVD` (der Berner Satz
nennt ein Basisjahr, der Zürcher die Steuerfaktoren des Anspruchsjahres — beides wäre hier falsch).

**Abweichungen zur Recherche vom 16.09.2026:** keine bei den Zahlen. Alle Parameter, Grenzen,
Abzüge und Referenzprämien wurden unverändert übernommen. Die Recherche hat sich in allen
nachrechenbaren Punkten bestätigt.

**Offen bleibt (VD):** Paare (Kategorie h), junge Erwachsene 19–25 (Kategorien d–g, alle vier
hängen am Ausbildungsstatus und an der wirtschaftlichen Unabhängigkeit), Sonderkategorien
RI/PC, der Betrag des spezifischen Subsides, die Exponenten im Innern der Kurven, der
Widerspruch beim Inkrafttreten von LVLAMal art. 16 al. 1bis (BLV 01.03.2026 gegen Notice
01.01.2026 — die App wendet den Deckel an, das ist die tiefere und damit vorsichtigere Lesart ⟨korrigiert 28.09.2026: der Widerspruch ist durch RLVLAMal art. 22 al. 1 aufgelöst, und «tiefer» ist nach kantonsModell.js nicht die vorsichtige Seite⟩),
und die Werte 2027 (am 20.09.2026 noch nicht publiziert; Jahres-Riegel greift ab 01.01.2027).

### Nachprüfung 28.09.2026 (K31, Port auf den gemeinsamen Rahmen)

Anlass: Auftrag «alle 26 bis Oktober» (Stebler Studios, 28.09.2026). VD war am 28.09. im Ledger
als «ruht» notiert (FRAGEN-AN-DIE-AEMTER.md, Frage 3: «bewusst nicht eingereicht»); der Auftrag
«alle 26» hebt das auf. Das Modul vom 20.09. wurde auf `src/config/kantonsModell.js` portiert
und **jede Zahl an der Quelle neu gelesen** (curl + `pdftotext -layout`, Gegenprobe je Weg).

**Quellen, heute gelesen:**

| # | Quelle | Fassung | Weg · Gegenprobe |
|---|---|---|---|
| [1] | Arrêté concernant les subsides … en 2026, du 17 décembre 2025 | «Document généré le 18.12.2025», in Kraft 01.01.2026, hebt den Arrêté vom 1.10.2025 auf (art. 16) | vd.ch-PDF, 200, 101'252 Bytes, 11 Seiten, SHA-256 `f608b66a…`; erfundener Dateiname im selben Ordner → 404 |
| [2] | OVAM, Notice explicative : Les subsides 2026 | PDF erstellt 19.12.2025, «Selon l'arrêté du Conseil d'Etat du 17.12.2025» | vd.ch-PDF, 200, 533'588 Bytes, 7 Seiten |
| [3] | LVLAMal, BLV 832.01 | «en l'état de cette version au 01.03.2026»; Lexfind (tol 23389) führt dieselbe Fassung als «current» | BLV-API `…/api/actes/49b14f20-…/html` 200; erfundene ID `…/81172851-…-000000000000/html` → 500 |
| [4] | RLVLAMal, BLV 832.01.1 | «en l'état de cette version au 01.11.2025» (letzte Änderung Modif. 12 du 01.10.2025) | BLV-API `…/api/actes/81172851-…/html` 200. Ob Lexfind eine neuere Fassung führt, nicht gefunden (Nummer dort nicht auffindbar) |
| [5] | LHPS, BLV 850.03 | Lexfind «current», in Kraft seit 01.09.2023 (tolv 255090) | Lexfind-PDF 200; erfundene tolv-Nummer → 404 |
| [5a] | RLHPS, BLV 850.03.1 | Lexfind «current», in Kraft seit 01.07.2025 (tolv 254208) | Lexfind-PDF 200 |
| [6] | vd.ch, «Subside à l'assurance-maladie» | abgerufen 28.09.2026 | Seite 200; Werte 2027 **nicht** publiziert |

**Bestätigt, Zahl für Zahl:** alle Parameter der Kategorien a), b), c) (art. 2 [1]: E1 30 · F1 331
· C1 17'000 · A1 40'000 · P1 2.5 · B1 50'000 · E2 20 · F2 300 · D2 336 · C2 24'200 · A2 55'000 ·
R2 1 · P2 2.3 · B2 69'000 · E3 114 · F3 114 · C3 26'000 · A3 63'000 · P3 2.3 · G3 114 · B3 76'000 ·
Q3 0.25), Kinderabzug 6'000 / +7'000 (art. 4 al. 1), 10 % (art. 7 al. 1), Referenzprämien art. 13
al. 1 und 2, KK-Pauschale 2'200 / 4'400 / +1'300 und Vermögensfreibetrag 59'000 / 118'000 mit 1/15
([2] Ziff. 1), die Tabelle der Notice Ziff. 2 für alle drei gebauten Spalten.

**Neu gelesen und eingebaut:**
- **Formelbild gelesen.** Das Bild aus art. 21 al. 2 [4] (PNG, 423 × 796 px, in der BLV-Seite
  eingebettet) wurde am 28.09.2026 am Bild gelesen. Formeln 1–5 stimmen mit der Abschrift vom
  16.09. überein, die Exponenten stehen je ausserhalb der geschweiften Klammer:
  «Subside = E1 + ([F1 − E1] × {1 − ((RD − C1)/(A1 − C1))²}^P1)». Die Parameterwerte selbst stehen
  maschinenlesbar in [1]. **Restrisiko bleibt benannt:** kein amtliches Beispiel liegt im Innern
  einer Kurve; eine falsch gelesene Klammer verschöbe nur den Verlauf zwischen C und A.
- **Deckel: RLVLAMal art. 22 al. 1** — «Le montant du subside ne peut être supérieur à la prime
  exigée par l'assureur.» Ohne Änderungsvermerk, also seit Erlass in Kraft. Damit ist der in
  «Offen» notierte Widerspruch (LVLAMal art. 16 al. 1bis erst ab 01.03.2026) für die Rechnung
  gegenstandslos: der Deckel gilt das ganze Jahr 2026.
- **Säule 3a: LHPS art. 6 al. 2 lit. a** — «du revenu net au sens de la loi sur les impôts directs
  cantonaux …, majoré des montants affectés aux formes reconnues de prévoyance individuelle liée
  (3e pilier A)». Unbedingte Zurechnung auf eine Grösse, in der sie abgezogen ist ⇒ im Rahmen die
  Regel `SAEULE_3A.voll` (VD dort eingetragen). Das Modul vom 20.09. addierte `pension3a` ein
  zweites Mal — derselbe Befund wie am 20.09. in ZH/BE/AG. Behoben.
- **13. Monatslohn** zählt jetzt wie in allen Kantonsmodulen (`einkommenJahr`, ×13 bei «ja»).
- **Negatives Einkommen** zeigt keine Zahl mehr (`offen: 'einkommenNegativ'`); vorher ergab es
  über das auf 0 geklemmte RDU den Höchstbetrag.
- **Kein Anspruch** hat einen eigenen Satz `ipv.vdKeinAnspruch` mit der Grenze B der Kategorie
  (in [1] art. 2 als Zahl publiziert) statt des allgemeinen `ipv.incomeAboveLimit`.
- **Der Hinweis auf den subside spécifique** läuft über `zusatzVorbehaltKey` (vorher ein neues
  Feld `zusatzHinweisKey` mit eigener Zeile in PremiumSubsidy.jsx). Die Anzeige bleibt dadurch
  unverändert; der Satz steht im Vorbehalt-Block, nur wo er zutrifft, nie mit Betrag.
- **Weg und Vorbehalt** an der Quelle geschärft: Antrag online oder bei der agence d'assurances
  sociales; «Le droit au subside prend naissance le premier jour du deuxième mois qui suit le
  dépôt de la demande» ([2] Ziff. 4); die jährliche Erneuerung führt das OVAM (art. 6 al. 3 [1]:
  «Lors du renouvellement annuel du droit aux subsides …»); Meldepflicht und Rückforderung
  («demande de restitution des subsides indûment perçus», [2] Ziff. 4).

**Befund, ohne Folge für die Rechnung:** Das Beispiel der Notice nennt für den subside spécifique
«primes de référence, soit 16'836.-» (2 Erwachsene, 2 Kinder, Region 1). Aus art. 13 al. 2 [1]
ergibt sich für RDU 76'000 (Band bis 86'300) 2 × 563 + 2 × 161 = 1'448 im Monat = **17'376** im
Jahr, nicht 16'836 (16'836 / 12 = 1'403, mit keiner Kombination der Tabellenwerte erreichbar).
Das ordentliche Beispiel (3'216) geht auf; den spezifischen Betrag rechnet die App nicht.
→ FRAGEN-AN-DIE-AEMTER.md, Frage 3.

**Bewusst nicht gebaut (unverändert):** Paare (Kategorie h), junge Erwachsene 19–25 (d–g),
Sonderkategorien RI/PC (art. 3 [1]), Quellenbesteuerte, der Betrag des subside spécifique, die
Einkäufe in die 2. Säule, Liegenschaften und Geschäftsvermögen, der Beginn im zweiten Monat nach
dem Antrag (im Vorbehalt genannt), die Prämie nach Abzug der CO2-Rückverteilung ([2]).

**Gewählt, nicht belegt:** Erwachsen ab 26 nach `ERWACHSEN.mangelsStichtag` (kein Stichtag in
[1]/[4]) · Kinder nach dem Alter im Anspruchsjahr (für den Kinderabzug belegt: LVLAMal art. 11
al. 2 «jusqu'à la fin de l'année des 18 ans») · Gemeinde über eine PLZ mit beiden Regionen ⇒
keine Zahl, obwohl der ordentliche Subside nicht an der Region hängt (die Region trägt nur den
Hinweis und die Anzeige; siehe PR).

**Werte 2027:** am 28.09.2026 auf vd.ch nicht publiziert. Jahres-Riegel ab 01.01.2027.

### Nachtrag 19.10.2026 — Werte 2027 (Arrêté vom 7.10.2026)

Anlass: Erhebung der Kantonswerte 2027 vom 19.10.2026 (Freigabe Stebler Studios). Alles an der
Quelle gelesen (curl + `pdftotext -layout`), Abruf **19.10.2026, 17:42–17:50 CEST**.

**Quellen, heute gelesen:**

| # | Quelle | Fassung | Weg · Gegenprobe |
|---|---|---|---|
| [6] | Arrêté concernant les subsides aux primes de l'assurance-maladie obligatoire en 2027, du 7 octobre 2026 | «Document généré le 08.10.2026», in Kraft 01.01.2027 (art. 14), hebt den Arrêté vom 17.12.2025 auf (art. 13) | https://sieldocs.vd.ch/ecm/app18/service/siel/getContent?ID=2394289 — 200, PDF, 95'773 Bytes, 10 Seiten, SHA-256 `0dac6b7e…7353` (erster Versuch Verbindungs-Timeout, zweiter 200); erfundene ID `9999999123` → 404 |
| [7] | Règlement modifiant le RLVLAMal, du 7 octobre 2026 | «Document généré le 08.10.2026», in Kraft 01.01.2027 (Art. 2) | …getContent?ID=2394296 — 200, PDF, 96'729 Bytes, 11 Seiten, SHA-256 `90e3a0d8…a1c6` |
| [8] | Règlement modifiant le RLHPS, du 7 octobre 2026 | in Kraft 01.01.2027 | …getContent?ID=2394293 — 200, PDF, 56'797 Bytes, 2 Seiten |
| [9] | vd.ch, Entscheid des Conseil d'État vom 7.10.2026 «Subsides aux primes d'assurance maladie obligatoire pour 2027» | — | https://www.vd.ch/actualites/decisions-du-conseil-detat/seance-du-conseil-detat/decision/id/2d8b98e8-cf99-4994-a740-881bfaf020ee — 200; verlinkt genau [6], [7], [8] |
| [10] | vd.ch, «Subside à l'assurance-maladie» | — | 200; verlinkt Arrêté 2025/2026 und Notice 2026, **keine Notice 2027** |

**Wortlaute [6], die die App braucht (Kategorien a–c):**

- art. 2 let. a: «E1. Le subside minimum est fixé à 30 fr.» · «F1. Le subside maximum est fixé à
  331 fr.» · C1 «17'000 fr.» · A1 «40'000 fr.» · «P1. … est fixé à 2.5.» · B1 «50'000 fr.» —
  **unverändert** gegenüber 2026.
- art. 2 let. b: «E2. Le subside minimum est fixé à 20 fr.» · «F2. Le subside est fixé à 300 fr.
  lorsque le revenu déterminant est égal à C2.» · «D2. Le subside maximum est fixé à 336 fr.» ·
  C2 «24'200 fr.» · A2 «55'000 fr.» · R2 «1» · P2 «2.3» · B2 «69'000 fr.» — **unverändert**.
- art. 2 let. c: «E3. Le subside est fixé à 118 fr. lorsque le revenu déterminant est égal à A3.» ·
  «F3. Le subside maximum est fixé à 118 fr.» · C3 «26'000 fr.» · A3 «63'000 fr.» · P3 «2.3» ·
  «G3. Le subside minimum est fixé à 118 fr.» · B3 «76'000 fr.» · Q3 «0.25» — **Kinder 118 statt
  114**, die Kurve bleibt flach.
- art. 4 al. 1: «6'000 fr. pour le premier enfant et 7'000 fr. de plus par enfant supplémentaire»
  — unverändert.
- art. 7 al. 3: Steuerperiode «la plus récente ayant fait l'objet d'une décision de taxation
  définitive entrée en force au 22 octobre 2026» (2026: 17.10.2025).
- art. 10 al. 1 (UER aus einer Person), Erwachsene je Monat: RDU ≤ 62'500 «Région 1 : 580.-
  Région 2 : 543.-» · 62'500–70'000 «555.- / 518.-» · über 70'000 «505.- / 468.-». al. 2 (mehrere
  Personen): dieselben Erwachsenenwerte mit den Bändern 86'300 / 96'600; «Enfants Région 1 :
  165.- Région 2 : 156.-» in allen drei Bändern. (2026: art. 13, 563/527 · 538/502 · 488/452,
  Kinder 161/152.)
- **NEU** art. 12 al. 3: «Les seuils de fortune mobilière au-delà desquels aucun droit au subside
  n'est accordé sont les suivants : a. UER composées d'une seule personne adulte : 130'000 fr.
  b. UER composées de plusieurs personnes adultes : 260'000 fr.» al. 2: fortune mobilière =
  Ziffern 410 (titres et autres placements), 420 (numéraire …), 430 (autos, bijoux …), 445
  (autres fortunes) der Veranlagung. al. 4: junge Erwachsene in Ausbildung zählen nicht als
  Erwachsene.
- Weitere, nicht gebaut: art. 3 (Sonderkategorien, Kinder dort 165/153), art. 6
  (volljährige abhängige Kinder), art. 8/9 (Herleitung der Referenzprämien, Franchisen-Grenzen).

**Wortlaute [7] (RLVLAMal, in Kraft 01.01.2027):**

- art. 17 al. 2 (neu): «Le Conseil d'Etat arrête les seuils de fortune mobilière au-delà desquels
  les assurés ne peuvent être considérés comme étant de condition économique modeste …»; al. 3:
  «Si un membre de l'unité économique de référence ne peut être considéré comme étant de
  condition économique modeste, aucun membre de l'unité économique de référence n'a droit à un
  subside.»
- art. 21a al. 1 (neu): subside spécifique, wenn die Prämien nach Abzug der Subsides «un
  pourcentage de leur revenu déterminant unifié … (taux d'effort) supérieur à 10%» ausmachen;
  art. 21b (Berechnung, Prämien je Person höchstens die Referenzprämie des Arrêté), al. 4:
  «Lorsque le RDU applicable à l'UER est inférieur ou égal à 0 fr., le taux d'effort est égal à
  100%.»; art. 21c (Betrag), al. 6: kein spezifischer Subside, wenn ein Mitglied nicht «de
  condition économique modeste» ist; art. 21d (Höchstbetrag, Minimum 20 fr.).
- art. 25 al. 1 (neu): «Le droit au subside prend naissance le premier jour du mois suivant celui
  où la demande de subside est déposée» (bisher «du deuxième mois suivant»). art. 33c:
  Anträge vom 1.–31.12.2026 → Anspruch ab 1.1.2027.
- art. 23 (Calcul du revenu déterminant) aufgehoben; das RDU bleibt das der LHPS art. 6
  (art. 21a al. 1, Arrêté art. 9 al. 1).

**[8] RLHPS:** ändert nur art. 6 (Aktualisierung der finanziellen Lage, neues al. 4). Nichts an
den Abzügen, Pauschalen oder Freibeträgen.

**Betrifft die RLVLAMal-Änderung den Hinweis auf den subside spécifique?** Inhaltlich nein. Die
Regel ist aus dem Arrêté (2026: art. 7–10) in den Règlement gewandert (art. 21a–21d), mit
derselben 10-%-Schwelle, derselben Begrenzung auf die Referenzprämie und derselben Formel. Neu
sind art. 21b al. 4 (RDU ≤ 0 ⇒ 100 %), was die Ungleichung der App bei RDU 0 schon so ergibt,
und art. 21c al. 6: kein spezifischer Subside, wenn ein Mitglied nicht «de condition
économique modeste» ist (Verweis auf art. 9 al. 1, 3 und 4 LVLAMal). Das umfasst die neue
Vermögensgrenze, die der Vermögens-Riegel vorher abfängt, aber auch die Fälle von RLVLAMal art. 17
al. 1, die die App nicht kennt. Der Hinweistext `ipv.vdSpezifischerSubside` («mehr als 10
Prozent») bleibt richtig. Geändert hat sich für den Hinweis nur die Fundstelle und die
Referenzprämie (art. 10 statt art. 13). Ebenfalls neu, und von der App nicht abgefragt:
art. 21a al. 4 (wer eine Sonderkategorie nach art. 18 al. 1/2 LVLAMal bezieht, z. B. RI, hat
keinen spezifischen Subside, dort kann der Hinweis zu Unrecht erscheinen) und art. 21a al. 2
(PC Familles zählen zum RDU). Den Vergleich mit dem Arrêté 2026 hat die Fachprüfung nicht
selbst nachgelesen, weil er nicht im Prüfordner lag. Er beruht auf den Wortlauten weiter oben
in diesem Abschnitt.

Bandgrenze 86'300: art. 9 al. 3 leitet die Franchise-Grenze als B2 × 1,25 = 86'250 her, die
Tabelle in art. 10 al. 2 nennt 86'300. Der Code folgt der Tabelle (62'500, 70'000 und 96'600 gehen
auf).

**Eingebaut** (`src/config/ipvVaud.js`, `IPV_VD_2027`, `IPV_VD_JAHRE`, `vdWerte(jahr)`, nach dem
Muster von ZH): 2027 ist ein eigenes Jahresobjekt, die App wählt nach Kalenderjahr. 2026 ist
unverändert (derselbe Datensatz `IPV_VD`, alle bisherigen Tests grün). Neu für 2027: der
Vermögens-Riegel (erfasstes Vermögen über 130'000 ⇒ keine Zahl, Grund `vermoegen`) und ein
eigener Vorbehalt `ipv.vorbehaltVD2027` mit dem Anspruchsbeginn im Folgemonat (5 Sprachen).

🛑 **2027 rechnet trotzdem noch nicht.** Zwei Grössen der Einkommensrechnung stehen weder in [6]
noch in [7] noch in [8]:

- **Pauschalabzug KK-Prämien** (2026: 2'200 / 4'400 / +1'300 je Kind). LHPS art. 6 al. 2 lit. a
  nennt nur «un forfait fixe pour frais de maladie», den der Conseil d'État festsetzt (al. 7);
  RLHPS nennt keine Zahl. Die Frankenwerte 2026 stehen allein in der Notice 2026 [2].
- **Vermögensfreibetrag** (2026: 59'000 / 118'000). RLHPS art. 4 al. 1 verweist auf «des
  franchises équivalentes aux seuils d'imposition au sens des articles 58 et 60» LI; die
  Frankenwerte stehen wieder nur in der Notice 2026.

Eine Notice 2027 lag am 19.10.2026 nicht vor [10]. Den Freibetrag könnte LI art. 58/60
(BLV 642.11) gesetzlich belegen. Nicht gelesen, und offen bleibt, welche Fassung gilt (die der
Referenz-Steuerperiode oder die des Anspruchsjahres). Für die KK-Pauschale gibt es keinen solchen
Weg, sie allein hält den Riegel zu. Beide Grössen stehen im Code als `null`, der
Jahres-Riegel bleibt damit ab 01.01.2027 zu (dieselbe Orientierung wie bisher). Der Fünfzehntel
steht im Gesetz (LHPS art. 6 al. 2 lit. b) und ist eingetragen.

⚠️ **Im Dezember 2026 erneut prüfen.** 2026 wurde der Oktober-Arrêté (1.10.2025) am 17.12.2025
durch einen neuen ersetzt, der den Kinderbetrag änderte (74 → 114). Dasselbe kann mit [6]
geschehen. Darum im Dezember 2026: Arrêté **und** Notice 2027 neu lesen, jede Zahl gegen
`IPV_VD_2027` halten, dann KK-Pauschale und Freibetrag eintragen und den Riegel öffnen.

**Gewählt, nicht belegt:** Das erfasste Vermögen der App (Wertschriften, Sparkonto, übriges
Vermögen) wird als fortune mobilière genommen. Liegt es über 130'000, zeigt die App keine Zahl;
der Vermögensposten der Veranlagung kann davon abweichen. Ein Haushalt mit einer erwachsenen
Person und Kindern gilt als «UER composée d'une seule personne adulte» (Kinder sind nach art. 12
keine Erwachsenen, und die App baut nur diesen Haushalt).

**Fachprüfung 19.10.2026 (swiss-precision-pruefer):** kein Blocker, jede Zahl wörtlich bestätigt.
Umgesetzt: eigener Grund `ipv.offenGrund.vermoegenVD` (der allgemeine Text nannte das «steuerbare
Gesamtvermögen», massgebend ist hier nur die fortune mobilière). Der Vorbehalt 2027 sagt jetzt,
dass es rückwirkend nur ausnahmsweise etwas gibt (art. 25 al. 1 Satz 2: «exceptionnellement …
au plus tôt dès le début de la période de subside en cours»). Dazu die Präzisierungen oben (art.
21c al. 6, art. 21a al. 2/4, Bandgrenze). **Nicht in diesem Schritt, weil sie die Anzeige 2026
ändern:** derselbe Rückwirkungssatz im Vorbehalt 2026; der Zuzug aus einem anderen Kanton im
laufenden Jahr (RLVLAMal art. 25 al. 4, Fassung bis 31.12.2026: «ne peut bénéficier d'un subside
pour l'année considérée»); ein Hinweis im Herbst 2026 für Haushalte über 130'000 fortune mobilière,
deren Antrag oder Erneuerung schon unter die Regeln 2027 fällt (art. 33c, Arrêté art. 7 al. 3).

**Tests:** `src/config/__tests__/ipvVaud.test.js`, Blöcke «VD 2027»: Werte wörtlich gepinnt, eine
Handrechnung je Kategorie (a: RD 28'500 → 177; b: RD 12'100 → 318; c: 118 bis B3; Haushalt RD 0
→ 572/Monat), die Mechanik des Jahreswechsels mit einer ausdrücklich benannten Attrappe für die
zwei fehlenden Zahlen, Mutationsprobe (118 → 117, 130'000 → 131'000, 555 → 556: je rot gesehen,
zurückgesetzt).

### Nachtrag 19.10.2026 (abends) — Anzeige 2026 an die Fachprüfung angeglichen

Anlass: die drei Punkte «Nicht in diesem Schritt» oben. An der Quelle gelesen **19.10.2026,
18:14 CEST**: RLVLAMal [4] über die BLV-API (200, 719'379 Bytes; die Seite führt unter art. 25
schon «Modif. 13 du 07.10.2026 … entrée en vigueur au 01.01.2027»), dazu [6] und [7] erneut
(SHA-256 identisch mit dem Abruf von 17:42).

**(1) Rückwirkung 2026.** [4] art. 25 al. 1 (geltende Fassung): «Le droit au subside prend
naissance le premier jour du deuxième mois suivant celui où la demande de subside est déposée
… Lorsque le requérant établit avoir été empêché sans sa faute de déposer plus tôt sa demande, ou
lorsqu'il dépose sa demande à la suite d'une information périodique au sens de l'article 10 de la
loi, il peut être accordé exceptionnellement un subside avec effet rétroactif, mais au plus tôt
dès le début de la période de subside en cours.» al. 3: «la décision d'octroi couvre la période
allant jusqu'à la fin de l'année civile» (daher «laufendes Jahr»). Der Satz 2 steht in [7]
unverändert. `ipv.vorbehaltVD` sagte «nichts rückwirkend» — falsch, jetzt wie im Vorbehalt 2027,
mit dem Beginn im **zweiten** Monat.

**(2) Zuzug.** [4] art. 25 al. 4 (Fassung bis 31.12.2026): «Le requérant en provenance d'un autre
canton au cours de l'année ne peut bénéficier d'un subside pour l'année considérée, à moins qu'il
bénéficie de prestations complémentaires à l'AVS/AI ou du revenu d'insertion.» In [7] wird al. 4
**ersetzt** (neu: Verweis auf art. 25a bei Änderungen während der Instruktion). Darum steht der
Satz nur in `ipv.vorbehaltVD`, nicht in `ipv.vorbehaltVD2027`. Die App fragt den Zuzug nicht ab;
der Satz steht für alle VD-Haushalte im Vorbehalt.

**(3) Hinweis Vermögensgrenze 2027.** Neuer Schlüssel `ipv.vdVermoegen2027`, nur Text, nur 2026,
nur wenn das erfasste Vermögen über `IPV_VD_2027.vermoegensGrenze.allein` (130'000, [6] art. 12
al. 3 lit. a) liegt — «au-delà», also strikt darüber. Die Rechnung 2026 bleibt unverändert
(Fünfzehntel). Begründung, warum schon im Herbst: die Erneuerung 2027 nimmt die Veranlagung
«entrée en force au 22 octobre 2026» ([6] art. 7 al. 3); ein Antrag im November beginnt nach
[4] art. 25 al. 1 am 1.1.2027, einer im Dezember nach [7] art. 33c («Le droit à la prestation
débute au 1er janvier 2027 pour toutes les demandes de subside déposées entre le 1er décembre
et le 31 décembre 2026»). Gesteuert über den Datensatz des Folgejahres, kein Datum im Code.
Treffen spezifischer Subside und Vermögenshinweis zusammen, trägt `zusatzVorbehaltKey` eine
Liste; PremiumSubsidy.jsx zeigt beide Sätze.

**Tests:** `ipvVaud.test.js`, Blöcke «VD 2026: Hinweis auf die Vermögensgrenze 2027» (130'000
kein Hinweis, 130'001 Hinweis bei gleichem Betrag, Liste mit spezifischem Subside, auch ohne
Anspruch, 2027 ohne Vorschau) und «VD 2026: Vorbehalt und Vermögenshinweis in allen fünf
Sprachen»; `ipvVaudAnzeige.test.js` (beide Sätze im HTML, ohne Betrag). Mutationsprobe `>` → `>=`:
rot gesehen, zurückgesetzt. Eine zweite Bedingung (`!werte.vermoegensGrenze`) überlebte die
Mutation, weil 2027 über der Grenze schon vorher mit `vermoegenVD` zurückkehrt — entfernt.

**Fachprüfung 19.10.2026 abends (swiss-precision-pruefer, copy-pruefer):** kein Blocker. Umgesetzt:
- **Ziffer 420** heisst «Numéraire, billets de banques et autres métaux précieux» ([6] art. 12 al.
  2 lit. b) — Banknoten, nicht Bankguthaben. Der Text sagte «Bargeld und Bankguthaben», auch im
  schon bestehenden `ipv.offenGrund.vermoegenVD`. Beide jetzt nach den vier Ziffern. **Offen:**
  ob Bank- und Sparguthaben unter 410 «titres et autres placements» fallen, steht in [6] nicht;
  die App zählt das Sparkonto in `vermoegenSumme` so oder so mit (vorsichtige Seite).
- **Rückwirkung abschliessend:** art. 25 al. 1 Satz 2 nennt genau zwei Fälle (ohne Verschulden
  verhindert, «établit» = Nachweis bei der Person; Antrag nach einer «information périodique au
  sens de l'article 10 de la loi»). Das «etwa» ist weg, beide Fälle stehen da — in
  `vorbehaltVD` **und** `vorbehaltVD2027` (dort derselbe Satz). LVLAMal art. 10 nicht gelesen;
  der Text sagt darum nur «periodische Information des Kantons».
- **«laufendes Jahr»** ist eine Schlussfolgerung aus art. 25 al. 3 («jusqu'à la fin de l'année
  civile»), kein Zitat von al. 1 («période de subside en cours»).
- **Zuzug:** «vom Kanton Waadt keine Verbilligung» und der Rat, beim bisherigen Wohnkanton
  nachzufragen. Wie der Herkunftskanton den Wegzug regelt, ist **nicht** geprüft; der Text sagt
  darum nur «nachfragen», keinen Anspruch.
- **Massgebend ist die Veranlagung** ([6] art. 12 al. 2, art. 7 al. 3), nicht das erfasste
  Vermögen — als Halbsatz in `ipv.vdVermoegen2027`.
- **Für weiterhin offen erklärt:** rm-Texte provisorisch (`TODO(rm)`), insbesondere die
  rätoromanische Bezeichnung der EL.

---

## VS — Wallis / Valais

**Beurteilung:** ~~abbildbar~~ gebaut (K31, PR #477; an der Quelle nachgeprüft 28.09.2026)
**Modell (kurz):** Degressive Einkommensskala mit 7 Klassen: 70/50/40/30/20/10/5 % der regionalen Referenzprämie (Kinder 80 %), Grenzen je Haushaltstyp (allein/Ehepaar) und Kinderzahl. EL/Sozialhilfe 100 %.
**Zuständig / Weg:** Ausgleichskasse des Kantons Wallis; **automatisch** aufgrund der Steuerveranlagung 2024 (Mitteilung Ende Februar 2026). Quellenbesteuerte (Ausweis B, F, L, N) und neue C-Bewilligungen stellen ein Gesuch bis spätestens 31.12.2026. Ohne Entscheid: begründetes Gesuch, rückwirkend 2 Jahre.
**Gültigkeit:** 2026. Die Tabelle heisst im Dateititel «Echelle définitive RIP 2026» (19.12.2025). Der Medienanhang vom 3.2.2026 bezeichnet die Sätze als «(Provisorisch)» und weicht in einer Zelle ab (siehe Offen).

### Rechenmodell
> «Die Prozentsätze der individuellen Prämienverbilligung werden auf Grundlage der Referenzprämie gemäss einer vom Staatsrat festgelegten degressiven Einkommensskala berechnet.» — VüIPV Art. 6 Abs. 1, Quelle [1]

> «Die Prämienverbilligung für Kinder und junge Erwachsene bis zum Alter von 20 Jahren aus Familien mit unterem und mittlerem Einkommen darf nicht weniger als 80 Prozent der durchschnittlichen Referenzprämie betragen.» — VüIPV Art. 6 Abs. 2, Quelle [1]

> «Die Referenzprämien für die Berechnung der Prämienverbilligung für die anderen Bezüger sind diejenigen, die vom Bund jährlich für die Berechnung der Ergänzungsleistungen bestimmt werden und die durch einen Koeffizient von 0.95 multipliziert und auf einen Franken gerundet werden.» — VüIPV Art. 5 Abs. 2, Quelle [1]

> «Die kantonale Unterstützung beträgt gemäss einer aufgrund des Einkommens erstellten Tabelle zwischen 5% und 70% (80% für Kinder) der durchschnittlichen regionalen Referenzprämien.» — Quelle [2]

> «Die individuelle Prämienverbilligung darf die tatsächliche obligatorische Krankenversicherungsprämie nicht überschreiten.» — VüIPV Art. 6 Abs. 6, Quelle [1]

Junge Erwachsene 21–25 in Ausbildung mit weniger als 50 %: Gesuch um Zusatz «bis zu 50 Prozent der durchschnittlichen Referenzprämie» — VüIPV Art. 6 Abs. 3, Quelle [1].

Lesart der Tabelle (eigene Auslegung, im Text nicht wörtlich erklärt): Massgebendes Einkommen ≤ Grenze der Zeile → Satz dieser Zeile. Es gilt die erste (höchste) Zeile, deren Grenze nicht überschritten ist. Über der 5-%-Grenze gibt es keine IPV.

### Zahlen 2026
Monatliche Referenzprämien (CHF) — Quelle [3] (identisch in [4]):

| Kategorie | Ordentlich Reg. I | Ordentlich Reg. II | EL/Sozialhilfe Reg. I | EL/Sozialhilfe Reg. II |
|---|---|---|---|---|
| Erwachsene | 561 | 481 | 591 | 506 |
| Junge Erwachsene | 401 | 359 | 422 | 378 |
| Kinder | 133 | 110 | 140 | 116 |

Regionen: «Region 1: Die meisten Gemeinden des Mittel- und Unterwallis.» · «Region 2: Gemeinden des Oberwallis, Anniviers, Evolène, Hérémence, Mont-Noble, Saint-Martin und Vex.» — Quelle [4]

Einkommensgrenzen (massgebendes Einkommen, CHF/Jahr) — «Einkommenstabelle zur Berechnung der Krankenkassensubventionen 2026», Quelle [3]:

**Alleinstehende Personen**

| Satz | ohne Kind | 1 Kind | 2 Kinder | 3 Kinder | 4 Kinder | 5 Kinder | 6 Kinder |
|---|---|---|---|---|---|---|---|
| 100 % | Sozialhilfe- und EL-Beziehende (AHV/IV) | | | | | | |
| 70 % | 21'000 | 38'250 | 48'250 | 56'250 | 62'250 | 68'250 | 74'250 |
| 50 % | 23'917 | 41'896 | 51'896 | 59'896 | 65'896 | 71'896 | 77'896 |
| 40 % | 26'833 | 45'542 | 55'542 | 63'542 | 69'542 | 75'542 | 81'542 |
| 30 % | 29'750 | 49'188 | 59'188 | 67'188 | 73'188 | 79'188 | 85'188 |
| 20 % | 32'667 | 52'833 | 62'833 | 70'833 | 76'833 | 82'833 | 88'833 |
| 10 % | 35'583 | 56'479 | 66'479 | 74'479 | 80'479 | 86'479 | 92'479 |
| 5 % | 38'500 | 60'125 | 70'125 | 78'125 | 84'125 | 90'125 | 96'125 |
| Kinder 80 % | – | 63'000 | 70'125 | 78'125 | 84'125 | 90'125 | 96'125 |

**Ehepaar**

| Satz | ohne Kind | 1 Kind | 2 Kinder | 3 Kinder | 4 Kinder | 5 Kinder | 6 Kinder |
|---|---|---|---|---|---|---|---|
| 70 % | 36'750 | 48'750 | 58'750 | 66'750 | 72'750 | 78'750 | 84'750 |
| 50 % | 41'854 | 53'854 | 63'854 | 71'854 | 77'854 | 83'854 | 89'854 |
| 40 % | 46'958 | 58'958 | 68'958 | 76'958 | 82'958 | 88'958 | 94'958 |
| 30 % | 52'063 | 64'063 | 74'063 | 82'063 | 88'063 | 94'063 | 100'063 |
| 20 % | 57'167 | 69'167 | 79'167 | 87'167 | 93'167 | 99'167 | 105'167 |
| 10 % | 62'271 | 74'271 | 84'271 | 92'271 | 98'271 | 104'271 | 110'271 |
| 5 % | 67'375 | 79'375 | 89'375 | 97'375 | 103'375 | 109'375 | 115'375 |
| Kinder 80 % | – | 116'000 | 116'000 | 116'000 | 116'000 | 116'000 | 116'000 |

(Tabelle [3] reicht bis 9 Kinder. Ab dem 7. Kind: Kinderzeile Ehepaar = 5-%-Grenze, 121'375 / 127'375 / 133'375.)

| Weitere Grösse | Wert | Quelle |
|---|---|---|
| Kinder-Zuschläge («Limite») | 1. Kind 12'000 · 2. Kind 10'000 · 3. Kind 8'000 · 4. Kind usw. 6'000 | [3] |
| Hinweis Medienanhang | «Ab dem 4. Kind steigen die Einkommensgrenzen um je 6’000 Franken an.» | [4] |
| Vermögensgrenze | «Versicherte oder Familien, deren neu eingeschätztes Bruttovermögen von CHF 1 Million übersteigt, haben kein Anrecht auf Subventionen (vom Staatsrat festgelegter Betrag).» | [2] |
| Vermögensanteil im Einkommen | «5 Prozent des eingeschätzten Nettovermögens» | [1] Art. 8 |
| EL/Sozialhilfe | «eine Prämienverbilligung gewährt, die 100 Prozent der Referenzprämie entspricht» | [1] Art. 6 Abs. 5 |
| Steuerperiode | «Das Anrecht auf Subventionen 2026 wird aufgrund der Steuerveranlagung 2024 bestimmt.» | [2] |
| Altersgrenze Familie | Kinder bis 20 im Haushalt der Eltern. Wer am 31.12. des Vorjahres 20 ist, wird einzeln berechnet. | [1] Art. 3 Abs. 3, Art. 9; [2] |

Abgeleitet (eigene Rechnung, nicht amtlich publiziert): alleinstehende erwachsene Person, 70 %, Region I = 561 × 70 % × 12 = CHF 4'712.40/Jahr, Region II = 481 × 70 % × 12 = CHF 4'040.40/Jahr. Kind 80 %, Region I = 133 × 80 % × 12 = CHF 1'276.80/Jahr.

### Massgebendes Einkommen
> «Das massgebende Einkommen für eine Gewährung der finanziellen Unterstützung entspricht dem Nettoeinkommen vor den persönlichen Abzügen (Ziffer 2400) der Steuerrechnung. Dabei wird die Steuerperiode berücksichtigt, die 2 Jahre vor dem Jahr liegt, für welches eine individuelle Prämienverbilligung angestrebt wird (Jahr x - 2 Jahre).» — VüIPV Art. 8 Abs. 1, Quelle [1]

> «5 Prozent des eingeschätzten Nettovermögens sowie die Beiträge für die verschiedenen, anerkannten individuellen Altersvorsorgen (3. Säule) bis zum Maximalbetrag des Angestelltenlohns, den im Ausland erworbenen Einkommens- und Vermögenselementen, der negativen Einkommen aus Liegenschaften sowie der nicht verrechneten Verluste einer selbstständigen Erwerbstätigkeit dazugerechnet;» / «die aufgrund des Familienrechts oder einer Vereinbarung bezahlten Unterhaltsbeiträge sowie die erhaltenen Kapitalleistungen abgezogen.» — VüIPV Art. 8 Abs. 1 lit. a–b, Quelle [1]

> «Für quellenbesteuerte Personen entspricht das Einkommen 80 Prozent des im Vorjahr oder im laufenden Jahr der Steuer unterliegenden Bruttoeinkommens zuzüglich der Vermögenselemente.» — VüIPV Art. 8 Abs. 5, Quelle [1]

Einkommen von Kindern bis 20 im selben Wohnsitz zählt nicht mit (Art. 8 Abs. 1ter). Einkommen aus Ermessenseinschätzung gibt keinen Anspruch (Art. 8 Abs. 4) — Quelle [1].

### Abweichung zur App
App: `maxIncome` 45'000, `subsidySingle` 2'400, linearer Abbau. Belegt für eine alleinstehende Person ohne Kind: Anspruch endet über 38'500 (massgebendes Einkommen). Der Höchstbetrag ist 70 % der Referenzprämie, abgeleitet CHF 4'712 (Region I) bzw. 4'040 (Region II) pro Jahr. Der Abbau erfolgt stufenweise in 7 Klassen, nicht linear.

### Offen / nicht gefunden
- ⟨aufgelöst 28.09.2026, siehe Nachtrag Fachprüfung #477⟩ **Widerspruch in amtlichen Unterlagen:** Kinderzeile «Alleinstehende mit 1 Kind» = **63'000** in der Einkommenstabelle [3] (Dateititel «Echelle définitive RIP 2026», 19.12.2025), aber **61'000** im Medienanhang [4] (3.2.2026, Spalte «Subventionsansatz (Provisorisch)»). Alle anderen geprüften Zellen stimmen überein. Vor Umsetzung bei der Ausgleichskasse klären. Bis dahin gilt [3], weil die Ausgleichskasse diese Datei als «Vollständige Einkommenstabelle 2026» verlinkt.
- Der Staatsratsbeschluss selbst (Art. 7 VüIPV) wurde nicht im Wortlaut gefunden. Die Zahlen stammen aus den Unterlagen der Ausgleichskasse und des Kantons. Eine Amtsblatt-Veröffentlichung 2026 (Art. 23) wurde nicht gefunden, nur die von 2025 (nicht geöffnet).
- Wie der Satz für junge Erwachsene (Referenzprämie «Junge Erw.») bestimmt wird: Die Tabelle hat nur die Zeilen «Erwachsene» und «Kinder». Vermutlich gilt für junge Erwachsene ab 20 die Erwachsenenzeile mit der Referenzprämie «Junge Erw.». Das ist nicht wörtlich belegt.
- Die Lesart «erste nicht überschrittene Grenze = Satz» ist aus dem Tabellenaufbau abgeleitet, nicht wörtlich belegt.
- Der Link in der Suche (`vs.ch/documents/…/PP+Anhang+an+die+Medienmitteilung+IPV+2024.pdf`) liefert trotz «2024» im Dateinamen den Anhang **2026** (PDF-Titel «2026 02 03 - PP Anhang an die Medienmitteilung IPV 2026»).

### Quellen
1. Verordnung über die obligatorische Krankenversicherung und die individuellen Prämienverbilligungen (VüIPV), SGS 832.105, Staatsrat des Kantons Wallis, vom 16.11.2011 (Stand 01.05.2026, letzte Änderung 20.05.2026, RO/AGS 2026-066). https://lex.vs.ch/app/de/texts_of_law/832.105 — abgerufen 16.09.2026
2. Prämienverbilligung (IPV), Ausgleichskasse des Kantons Wallis, ohne Datumsangabe (Inhalt für 2026). https://www.ahvwallis.ch/de/Versicherungen/IPV-Pramienverbilligungen-in-der-Krankenversicherung/Pramienverbilligung/Praemienverbilligung.html — abgerufen 16.09.2026
3. Einkommenstabelle zur Berechnung der Krankenkassensubventionen 2026 (PDF-Titel «Echelle définitive RIP 2026 - F+D»), Ausgleichskasse des Kantons Wallis, erstellt 19.12.2025. https://www.ahvwallis.ch/Htdocs/Files/v/998819276e6a3d4d72971862e9c685628b0b29b732860905db939232a7de9cda.pdf/Vollstaendige-Einkommenstabelle-2026.pdf — abgerufen 16.09.2026
4. Individuelle Prämienverbilligung (IPV) 2026 im Wallis — Anhang zur Medienmitteilung vom 3. Februar 2026, Kanton Wallis (PDF erstellt 23.03.2026). https://www.vs.ch/documents/8841577/8881906/PP+Anhang+an+die+Medienmitteilung+IPV+2024.pdf/c29a188b-8096-d1e8-743d-657ac8ed9807?t=1703232568501&v=1.3 — abgerufen 16.09.2026. Referenzprämien-Folie auch als https://www.ahvwallis.ch/Htdocs/Files/v/8d3d15d310e5aa9490b3d8e4c130fa9b39cd184fce902d836a6c849d0a17fca8.pdf/2026-02-03---Individuelle-Praemienverbilligung.pdf


### Nachprüfung 28.09.2026 (K31, Einbau in die App)

**An der Quelle nachgeprüft 28.09.2026**, jede Zahl des Moduls `src/config/ipvWallis.js` heute gelesen:

| Quelle | Fassung | Weg | Gegenprobe |
|---|---|---|---|
| VüIPV SGS 832.105 | «Aktuelle Version in Kraft seit: 01.05.2026 (Beschlussdatum: 20.05.2026)», Version 3609, `future_versions` leer | `https://lex.vs.ch/api/de/texts_of_law/832.105` → 200; PDF `…/api/de/versions/3609/pdf_file` → 200, 18 S. | `…/texts_of_law/832.999` → 404, 0 Bytes |
| Einkommenstabelle 2026 [3] | PDF-Titel «Echelle définitive RIP 2026 - F+D», erstellt 19.12.2025 | Link auf der Seite der Ausgleichskasse, am 28.09.2026 unverändert; **Werte am Seitenbild geprüft** (gerendert mit `pdftoppm`), Textlayer stimmt überein | — |
| Seite «Prämienverbilligung» der Ausgleichskasse [2] | Inhalt 2026 | `ahvwallis.ch/de/…/Praemienverbilligung.html` → 200 | — |
| Anhang Medienmitteilung 3.2.2026 [4] | PDF erstellt 23.03.2026, Spalte «(Provisorisch)» | → 200 | — |
| EDI-Durchschnittsprämien 2026 | Anhang Ziff. 2 | (siehe FR) | ID-Gegenprobe → 404 |
| BFS-Gemeindeverzeichnis | 01.01.2026 | API → 200 | → 404 |

**Wortlaute, die der Code zitiert** (VüIPV, Stand 01.05.2026):

> «Als Versicherte in bescheidenen wirtschaftlichen Verhältnissen gelten Personen, deren massgebendes Einkommen gleich oder kleiner ist als die in der vorliegenden Verordnung in Artikel 7 vom Staatsrat festgelegte Einkommensgrenze.» — Art. 2 Abs. 2
>
> «Versicherte, die am 31. Dezember des Jahres vor der gewährten Prämienverbilligung 20 Jahre alt sind, werden individuell behandelt.» — Art. 3 Abs. 3
>
> «Massgebend ist das familiäre Verhältnis am 31. Dezember des Vorjahres …» · «Abweichend zu Absatz 2 wird die neue familiäre Situation ab Beginn des Monats, in dem ein Kind geboren oder adoptiert wird, berücksichtigt.» — Art. 10 Abs. 2/2bis
>
> «Personen, … die keinen Entscheid über die Gewährung einer individuellen Prämienverbilligung erhalten, müssen bei der Ausgleichskasse ein begründetes Gesuch einreichen. Die Frist beträgt rückwirkend 2 Jahre …» — Art. 11 Abs. 2
>
> Seite der Ausgleichskasse [2], Berechnungsschema: «Reineinkommen vor den persönlichen Abzügen (Ziffer 2400*) + 5% des aufgewerteten Nettovermögens + negative Einkommen aus Liegenschaften … + Beiträge der gebundenen Selbstvorsorge (Säule 3a) (Ziffern 2210 et 2220) ./. bezahlte Unterhaltsbeiträge (Ziffer 2531) ./. erhaltene Kapitalleistungen … = massgebendes Einkommen»

**Korrekturen und Ergänzungen zum Stand 16.09.:**
- Die 63'000 (Kinderzeile, allein, 1 Kind) sind am **Seitenbild** der Einkommenstabelle bestätigt; der Medienanhang (Folie 8) zeigt 61'000. Der Widerspruch bleibt → die App zeigt in diesem Band **keine Zahl** (`orientierung('mindestanspruch')`), Frage an die Ausgleichskasse `FRAGEN-AN-DIE-AEMTER.md` ~~Nr. 9 (vorläufig)~~ § 27. Eine Frage zu VS stand dort bisher **nicht**.
- **Neu gefunden: Säule 3a.** Art. 8 Abs. 1 lit. a rechnet 3a «bis zum Maximalbetrag des Angestelltenlohns» dazu, die Seite der Ausgleichskasse ohne Obergrenze. Unter dem Maximum rechnen beide gleich; darüber zeigt die App keine Zahl (`saeule3aStrittig`). Regel `SAEULE_3A.bisBundesMaximum` nennt jetzt «BE, VS».
- **Neu: bezahlte Unterhaltsbeiträge** werden abgezogen (Art. 8 Abs. 1 lit. b, Ziffer 2531) — die App kennt `alimentePaid` und zieht es ab.
- Referenzprämien nachgerechnet nach Art. 5 Abs. 2 (EDI × 0,95, gerundet): 561/401/133 und 481/359/110 — stimmt.
- Regionen: [4] beschreibt Region 2 als «Gemeinden des Oberwallis, Anniviers, Evolène, Hérémence, Mont-Noble, Saint-Martin und Vex». Gegen das BFS-Verzeichnis (Bezirke Brig, Goms, Leuk, Raron, Visp = 63 Gemeinden) + die sechs genannten = 69 Gemeinden; die BAG-Daten der App führen genau diese 69 in Region 2, die übrigen 53 in Region 1 (Test).
- Der Staatsratsbeschluss nach Art. 7 bleibt unauffindbar (Amtsblatt 2026: nur «Krankenkassenprämien 2026» vom 02.10.2025 mit dem Budget, nicht die Skala).
- **Weg:** automatisch (Entscheid Ende Februar); `noteKey` von «Antrag bei Dienststelle für Gesundheit» auf `ipv.noteAutoTaxData` korrigiert. Quellenbesteuerte stellen ein Gesuch bis 31.12.2026 (nicht gebaut). Neue Berechtigte senden eine Kopie der Police.
- **Kein amtliches Rechenbeispiel** mit Franken gefunden. Prüfstein ist die Tabelle selbst: jede der 80 Zellen wörtlich im Test, jede Grenze an der Kante und einen Franken darüber.

**Gewählt, nicht belegt:** Lesart «erste nicht überschrittene Grenze» (gestützt auf Art. 2 Abs. 2) · Alter `mangelsStichtag` · Rundung (Jahressumme auf Franken).

**Bewusst nicht gebaut:** Ehepaare/Konkubinat · Personen 20–25 · Kinder über 18 und im Anspruchsjahr geborene Kinder (`kindImJahrGeboren`) · über 9 Kinder · EL/Sozialhilfe (100 %) · Quellenbesteuerte · Ermessenseinschätzung · Neuberechnung bei 30 % Rückgang (im Vorbehalt genannt) · Kapitalleistungen, Liegenschaftsverluste, Auslandelemente · kein Mindestbetrag gefunden.

**2027:** am 28.09.2026 nicht publiziert. Ab 01.01.2027 keine Zahl (`jahrVorbei`).


### Nachtrag nach der Fachprüfung #477 (28.09.2026, Verdikt «erst beheben» → behoben)

**Neue Quellen, heute selbst gelesen:**
- [5] Dienststelle für Gesundheitswesen, «Modalités de subventionnement des primes d'assurance-maladie 2026»
  (Datei «Directives et BO - RIP 2026_fr», PDF erstellt 22.12.2025),
  <https://www.vs.ch/documents/8841577/8881906/Directives+et+BO+-+RIP+2026_fr.pdf/0fa8dbfc-4049-4dcd-7795-d662e75ab422?t=1767607967668&v=2.1>
  → 200, 114'603 Bytes, 6 S.
- [6] Kantonale Steuerverwaltung, «Wegleitung Zusammenfassung 2024» (Steuerjahr 2024 = Bemessungsjahr),
  <https://www.vs.ch/documents/508074/36083053/Guide_simplifi%C3%A9_2024_D.pdf/07c812f7-5eea-82c7-3435-809ce4b9c252?t=1736164914951> → 200.

**Wortlaute** (Originalsprache):
> «En complément aux limites précitées, les enfants des personnes seules dont le revenu est compris entre CHF 60'125.- et CHF 63'000.- ont droit à un subside de 80%.» — [5] Ziff. 4.1
>
> «Les personnes ne figurant pas au fichier fiscal (titulaires d'un permis B, L, N ou F) devront présenter une requête de subvention personnelle pour 2026. … Ces demandes devront être déposées auprès de la Caisse de compensation du canton du Valais pour le 31 décembre 2026 au plus tard.» — [5] Ziff. 6.2
>
> «Revenu net avant les déductions personnelles (chiffre 2400) + 5% de la fortune revalorisée nette … + les cotisations à des formes reconnues de prévoyance liée (pilier 3a) … ./. les pensions alimentaires versées ./. les prestations en capital reçues» — [5] Ziff. 6.1 · «Les dettes fiscales et les déductions forfaitaires sont déduites.» — Ziff. 6.3
>
> «220 Kinder- und Familienzulagen — Die von Bund und Kanton entrichteten Kinder- und Familienzulagen sind steuerpflichtig (Art. 13 StG)» · «1410+1420 Unterhaltsbeiträge — Vom getrennt lebenden oder geschiedenen Partner erhaltene Zahlungen» — [6]

**Behoben:**
- **B1 (Ruling):** Erhaltene Unterhaltsbeiträge und Familienzulagen zählen zum Einkommen (sie liegen vor Ziffer
  2400), bezahlte werden abgezogen — das VS-Modul liest alle drei Felder selbst. Beispiel der Prüfung
  (1 Kind, 3'000 netto, 300 Zulagen, 800 Alimente): **2'623** statt 5'989. Ein Rahmen-PR muss VS ausnehmen.
- **B2:** Ausweis B oder L (`ausbildung.workPermit`) → keine Zahl, Grund `vsQuellensteuer` (Gesuch bis 31.12.).
  N und F kennt die App nicht; neue C-Bewilligungen erkennt sie nicht — beides nennt der Vorbehalt.
- **Kinderzeile 1 Kind = 63'000:** ~~«Widerspruch … Bei der Ausgleichskasse klären.»~~ ⟨aufgelöst⟩ [5] Ziff. 4.1 und
  der FR-Medienanhang nennen 63'000; nur die DE-Fassung 61'000. Kein Band ohne Zahl mehr, Grenze wird angezeigt.
- **Vorbehalt:** Police für neue Berechtigte, 31.12. für Gesuche/Sondergesuche, EL/Sozialhilfe 100 %, beide
  Richtungen der Näherung (ohne Berufsauslagen/Schulden eher zu tief; Alimente/Zulagen eingerechnet).
- **21–25:** eigener Grund `vsJungeErwachsene` statt `alter`.
- **Säule 3a:** «keine Zahl» bleibt — auch [5] Ziff. 6.1 nennt die 3a ohne Obergrenze; Verordnung gegen beide Vollzugsstellen.
- **Lesart** «≤ Grenze» belegt ([5] Ziff. 4.1, Art. 2 Abs. 2).
- Fragen an die Ausgleichskasse: ~~Nr. 10 (8 = Uri, 9 = FR)~~ **§ 27** (Integration 28.09.2026); Frage 1 beantwortet, neu Frage 5 (31.12. vs. 2 Jahre).

**Nachträge bei der Integration (28.09.2026)** — VüIPV [1] erneut gelesen: `lex.vs.ch/api/de/versions/3609/pdf_file`
→ 200, «Stand 01.05.2026», `pdftotext`.
- **Unter 26:** `vsJungeErwachsene` griff auch für allein lebende 18-/19-Jährige, der Text nannte nur «20 bis 25»
  und den Zuschlag ohne Altersgrenze. Der Text nennt jetzt beide Gruppen und den Zuschlag erst ab 21:
  > «Versicherte, die am 31. Dezember des Jahres vor der gewährten Prämienverbilligung 20 Jahre alt sind, werden individuell behandelt. Vorbehalten bleibt Artikel 9 Absatz 2.» — Art. 3 Abs. 3
  >
  > «Junge Erwachsene zwischen 21 und 25 Jahren, die sich noch in Ausbildung befinden und denen eine Prämienverbilligung von weniger als 50 Prozent gewährt wird, können bei der Ausgleichskasse des Kantons Wallis … zusätzliche finanzielle Unterstützung bis zu 50 Prozent der durchschnittlichen Referenzprämie beantragen.» — Art. 6 Abs. 3
  >
  > «Zur Berechnung der finanziellen Unterstützung der Eltern werden Kinder bis zum 20. Altersjahr mit einbezogen.» · «Personen zwischen 18 und 20 Jahren, die nicht denselben gesetzlichen und steuerlichen Wohnort wie die Eltern haben, können eine individuelle Prämienverbilligung beantragen.» — Art. 9 Abs. 1 und 2
- **Ausweis G:** rechnete wie Wohnsitz im Wallis → keine Zahl, Grund `vsGrenzgaenger`:
  > «am 1. Januar des Jahres, für das eine individuelle Prämienverbilligung angestrebt wird, im Wallis wohnhaft sind. Vorbehalten bleiben von Bundesrecht vorgesehene Vorgaben namentlich im Bereich der bilateralen Abkommen (EU und EFTA)» — Art. 3 Abs. 1 lit. b
- **Bezahlte Alimente ≥ übriges massgebendes Einkommen:** vorher auf 0 geklemmt → Höchstsatz 4'712 → jetzt keine
  Zahl, Grund `vsUnterhaltUeberEinkommen` (Riegel wie `einkommenNegativ`).

---

## NE — Neuchâtel

**Beurteilung:** abbildbar (mit Vorbehalt: Webseite und Erlass nennen ab S3 unterschiedliche Monatsbeträge, siehe «Offen»)
**Modell (kurz):** 15 Klassen (S1–S15) nach revenu déterminant und Haushaltstyp/Kinderzahl; fester Monats-Höchstbetrag je Klasse und Alterskategorie (% einer Referenzprämie)
**Zuständig / Weg:** OCAB (Office cantonal de l'assurance-maladie et des bourses d'études) aufgrund der Steuerveranlagung 2025; Bisherige automatisch, Neuberechtigte erhalten nach Veranlagung einen Coupon-réponse (Rücksendung innert 30 Tagen, sonst Verlust des Anspruchs); 19–25-Jährige ledig, Quellenbesteuerte, amtlich Veranlagte, Neuzuzüger: Antrag beim Guichet social régional (GSR)
**Gültigkeit:** 2026 definitiv (Arrêté vom 12.11.2025, in Kraft 1.1.2026)

### Rechenmodell
> «les bénéficiaires de subsides sont répartis en fonction de leur revenu déterminant dans l'une des classifications prévues dans l'annexe.» / «La classification détermine le montant maximum des subsides» — Art. 2 Arrêté 821.102 [1]

> «Les montants maximums des subsides, par classification, pour la franchise annuelle […] sont les suivants : Subsides mensuels LAMal 2026» — Art. 11 al. 1 [1]

> «Les montants prévus à l'alinéa 1 sont diminués dans la même mesure que les réductions accordées par les assureurs en cas de formes particulières d'assurances» — Art. 11 al. 2 [1]

> «Les limites de revenu déterminant varient en fonction du nombre d'enfants mineurs à charge conformément à l'annexe.» — Art. 3 al. 2 [1]

Hinweis: Kinder (S1–S15) und junge Erwachsene/Erwachsene in Ausbildung erhalten in S1–S11 bzw. S1–S15 100 % der Referenzprämie resp. abgestufte Prozente; übrige Erwachsene/junge Erwachsene 95 % (S1) bis 4 % (S15). Für Alleinstehende ohne Kind endet die Skala bei S10.

### Zahlen 2026
Monatsbeträge CHF gemäss Arrêté Art. 11 (verbindlich) [1]; identisch im PDF «Subsides mensuels assurance-maladie 2026» vom 28.11.2025 [3]:

| Klasse | Kinder 0–18 | Junge Erw. in Ausbildung 19–25 | Junge Erw. 19–25 | Erw. in Ausbildung ab 26 | Erwachsene ab 26 | Quelle |
|---|---|---|---|---|---|---|
| PC-AVS/AI (PMC) | 157 | 502 | 502 | 687 | 687 | [1] |
| Aide sociale (PARC) | 133 | 420 | 420 | 590 | 590 | [1] |
| Referenzprämie (ordentl. Klassen) | 160 | 484 | 484 | 643 | 643 | [1] |
| S1 | 160 | 484 | 460 (95%) | 643 | 611 (95%) | [1] |
| S2 | 160 | 484 | 436 (90%) | 643 | 579 (90%) | [1] |
| S3 | 160 | 484 | 387 (80%) | 643 | 514 (80%) | [1] |
| S4 | 160 | 484 | 339 (70%) | 643 | 450 (70%) | [1] |
| S5 | 160 | 484 | 290 (60%) | 643 | 386 (60%) | [1] |
| S6 | 160 | 484 | 242 (50%) | 643 | 322 (50%) | [1] |
| S7 | 160 | 484 | 198 (41%) | 643 | 264 (41%) | [1] |
| S8 | 160 | 484 | 155 (32%) | 643 | 206 (32%) | [1] |
| S9 | 160 | 484 | 116 (24%) | 643 | 154 (24%) | [1] |
| S10 | 160 | 484 | 73 (15%) | 643 | 96 (15%) | [1] |
| S11 | 160 | 484 | 58 (12%) | 643 | 77 (12%) | [1] |
| S12 | 160 | 387 (80%) | 48 (10%) | 514 (80%) | 64 (10%) | [1] |
| S13 | 160 | 290 (60%) | 39 (8%) | 386 (60%) | 51 (8%) | [1] |
| S14 | 160 | 198 (41%) | 29 (6%) | 264 (41%) | 39 (6%) | [1] |
| S15 | 160 | 116 (24%) | 19 (4%) | 154 (24%) | 26 (4%) | [1] |

Einkommensgrenzen (revenu déterminant, CHF/Jahr, Obergrenze der Klasse) — Annexe [1], deckungsgleich mit [2]:

| Haushalt | S1 bis | S10 bis | S15 bis (= höchste Grenze) | Quelle |
|---|---|---|---|---|
| Erwachsene/r allein, kein Kind | 22'800 | 50'600 | – (Skala endet bei S10) | [1] |
| Erwachsene/r allein, 1 Kind | 33'000 | 44'400 | 65'089 | [1] |
| Erwachsene/r allein, 2 Kinder | 40'800 | 52'200 | 72'824 | [1] |
| Erwachsene/r allein, 3 Kinder | 46'800 | 58'200 | 80'560 | [1] |
| Paar Erwachsene, kein Kind | 30'000 | 67'551 | – (endet bei S10) | [1] |
| Paar Erwachsene, 1 Kind | 37'500 | 60'300 | 100'939 | [1] |
| Paar Erwachsene, 2 Kinder | 44'400 | 67'200 | 104'317 | [1] |
| Paar Erwachsene, 3 Kinder | 50'400 | 73'200 | 104'755 | [1] |
| Junge/r Erwachsene/r allein, kein Kind | 22'800 | 34'348 | – (endet bei S10) | [1] |
| Paar junge Erwachsene, kein Kind | 30'000 | 52'955 | – (endet bei S10) | [1] |
| Paar Erwachsene/r + junge/r Erw., kein Kind | 30'000 | 63'602 | – (endet bei S10) | [1] |

Klassenbreite Erwachsene/r allein ohne Kind S1–S9: je 1'140 (z. B. «22'800 à 23'940»); Paar ohne Kind: je 2'280. Die Annexe enthält vollständige Tabellen für 0–10 Kinder und alle fünf Haushaltstypen [1].

| Weitere Grösse | Wert | Quelle |
|---|---|---|
| Vermögensanrechnung | 30 % der fortune effective nach Abzug 4'000 (allein) / 8'000 (Paar) / 2'000 je minderjähriges Kind, Abzug max. 10'000 je UER | [1] Art. 12 |
| Vermutete Nichtberechtigung | revenu effectif < 15'000 (allein) / < 20'000 (Paar), +3'000 je Kind; ebenso Ledige < 25 J. ohne Kind (Revision auf Gesuch möglich) | [1] Art. 16 |
| Budget 2026 | 160,9 Mio. CHF | [4] |

### Massgebendes Einkommen
> «Le revenu déterminant se fonde sur les données disponibles résultant de la taxation fiscale 2025 et se compose : a) du revenu effectif tel qu'il ressort du chiffre 5.5 (colonne revenu) de la déclaration fiscale, à l'exclusion de la valeur locative privée (chiffre 4.1), et sous seules déductions des cotisations AVS/AI/APG/AC versées par des personnes assurées sans activité lucrative (chiffre 6.7), des dépenses professionnelles liées au revenu d'une activité dépendante principale (chiffre 6.4), des frais pour activité dépendante accessoire (chiffre 6.5) et des pensions alimentaires […] (chiffre 6.10). […] b) du trente pourcent de la fortune effective selon le chiffre 6.16 (colonne fortune) après déduction de 4'000 francs pour une personne seule, 8'000 francs pour un couple et 2'000 francs par enfant mineur à charge, mais, par UER, au maximum 10'000 francs.» — Art. 12 al. 1 [1]

Zusätzlich: Abzüge 6.4 max. 10'000, 6.5 max. 2'400 (Art. 12 al. 5); Geschäftsverluste nicht abziehbar (al. 4); Renten voll angerechnet (al. 2) [1].

### Abweichung zur App
App-Wert (maxIncome/subsidySingle) wurde mit dem Auftrag nicht mitgegeben. Belegte Vergleichswerte: Erwachsene/r allein ohne Kind max. revenu déterminant 50'600, Höchstbetrag S1 611 CHF/Monat (= 7'332 CHF/Jahr), in 15 Stufen und nicht linear abnehmend — ein linearer Abbau bildet NE nicht ab.

### Offen / nicht gefunden
- **Widerspruch Webseite ↔ Erlass:** Die Seite «Classifications et montants» [2] (Drupal-Metadatum «Modified: 08/09/2026») nennt für Junge Erwachsene / Erwachsene ab S3 andere Beträge als der Erlass und das PDF vom 28.11.2025, z. B. Erwachsene S3 **515** (Erlass 514), S4 453 (450), S10 110 (96), S15 **41** (26); Junge Erw. S15 30 (19); Junge Erw. in Ausbildung S15 124 (116); Erw. in Ausbildung S12 515 (514), S15 166 (154). S1, S2 und Referenzprämien stimmen überein. Kein Änderungsbeschluss gefunden (CE-Kurzinformation 6.7.2026 [5] erwähnt nur Nachtragskredite und «prorogation des mesures transitoires» ohne Zahlen). Die Seite sagt selbst, sie basiere auf dem Arrêté. → Verbindlich ist bis auf Weiteres RSN 821.102; beim OCAB nachfragen, ob eine Änderung (z. B. Erhöhung per Mitte 2026) beschlossen ist. ⟨28.09.2026: aufgelöst, siehe Nachprüfung 28.09.2026 — kein Widerspruch, sondern eine zweite Rechtsgrundlage⟩
- Merkblatt «Subsides à l'assurance-maladie, informations détaillées (20251202)» nicht geöffnet.
- Die Klassen gelten als Höchstbetrag; der Subside ist auf die effektive Prämie begrenzt (Art. 11 al. 2 für besondere Versicherungsformen) — genaue Kappungsregel (RALILAMal) nicht separat geprüft. ⟨28.09.2026: geprüft — LILAMal Art. 14 al. 4 «Le montant du subside ne peut être supérieur à la prime exigée par l'assureur»; Art. 11 al. 2 betrifft nicht den Deckel, sondern die **Kürzung bei Wahlfranchise** (LAMal Art. 62 al. 2 lit. a)⟩

### Quellen
1. Arrêté fixant les normes de classification et le montant des subsides en matière d'assurance-maladie obligatoire des soins pour l'année 2026 (RSN 821.102), Conseil d'État NE, vom 12.11.2025, État au 1er janvier 2026, FO 2025 No 47. https://rsn.ne.ch/DATA/program/books/rsne/pdf/821.102.pdf — abgerufen 16.09.2026
2. Subsides assurance-maladie (LAMal) 2026 : Classifications et montants selon le revenu déterminant, État de Neuchâtel, publiziert 14.07.2025, geändert 08.09.2026. https://www.ne.ch/themes/social/assurance-maladie/subsides-assurance-maladie-lamal-classifications-et-montants-selon-le-revenu-determinant — abgerufen 16.09.2026
3. Subsides mensuels assurance-maladie 2026 (PDF), État de Neuchâtel, Stand 28.11.2025. https://www.ne.ch/medias/Documents/25/12/20251128_montants%20mensuels_subsides%20LAMal%202026.pdf — abgerufen 16.09.2026
4. Communiqué «Subsides à l'assurance-maladie 2026 : maintien des mesures et introduction d'un nouveau modèle d'octroi», État de Neuchâtel, 28.11.2025. https://www.ne.ch/communiques-de-presse/subsides-lassurance-maladie-2026-maintien-des-mesures-et-introduction-dun-nouveau-modele-doctroi — abgerufen 16.09.2026
5. Informations brèves de la séance du Conseil d'État du 6 juillet 2026, État de Neuchâtel. https://www.ne.ch/communiques-de-presse/informations-breves-de-la-seance-du-conseil-detat-du-6-juillet-2026 — abgerufen 16.09.2026
6. Subsides assurance-maladie (LAMal) — Verfahren/Coupon-réponse/FAQ, État de Neuchâtel. https://www.ne.ch/themes/social/assurance-maladie/subsides-assurance-maladie-lamal — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App)

Gebaut in `src/config/ipvNeuchatel.js` (Stufentabelle wie BE, auf `kantonsModell.js`), Tests in
`src/config/__tests__/ipvNeuchatel.test.js` und `src/__tests__/ipvNeuchatelAnzeige.test.js`.
Gebaut ist die **erwachsene Person ab 26, allein, mit 0–10 minderjährigen Kindern**.

**Quellen, heute gelesen (curl + `pdftotext -layout`, Gegenprobe je Weg):**

| # | Quelle | Fassung | Weg · Gegenprobe |
|---|---|---|---|
| [1] | Arrêté RSN 821.102 du 12.11.2025 | «État au 1er janvier 2026», FO 2025 No 47, PDF erzeugt 06.01.2026, SHA-256 `aaa6ad61…` | rsn.ne.ch-PDF 200, 197'335 Bytes; erfundene Nummer 821.109 → 404. Die Kopie unter `books/20261/` ist byte-gleich. |
| [2] | **Décret RSN 821.104 du 2.12.2025** instituant des subsides extraordinaires … pour l'année 2026 (Grand Conseil) | «État au 15 janvier 2026», FO 2025 No 50, promulgiert 14.01.2026, in Kraft 15.01.2026, «caduc de plein droit le 31 décembre 2027» | rsn.ne.ch-PDF 200 = Lexfind tolv 258772 (gleiche Grösse). Tabelle Art. 4 im Textlayer verschoben — **am Seitenbild gelesen** (pdftoppm, Seite 2) |
| [3] | OCAB, «Normes de classification valables en 2026», Réf. OCAB25-006 — <https://www.ne.ch/sites/default/files/2026-01/Normes%202026_02.12.2025_0.pdf> | publiziert 11.12.2025 | ne.ch-PDF 200, 5 Seiten |
| [4] | LILAMal RSN 821.10 | «Etat au 1er janvier 2026» | rsn.ne.ch-PDF 200 |
| [5] | RALILAMal RSN 821.101 | «État au 1er janvier 2026» | rsn.ne.ch-PDF 200 |
| [6] | LAMal SR 832.10 | «État le 1er juillet 2026» | Fedlex-SPARQL nennt die Fassung 2026-07-01; Filestore-PDF 200 (1'054'273 Bytes), erfundenes Datum → HTML-Hülle 9'148 Bytes |
| [7] | ne.ch «Classifications et montants» | «dateModified 08/09/2026» | Seite 200; erfundener Pfad → 404 |
| [8] | ne.ch «Subsides assurance-maladie (LAMal)» | «dateModified 17/09/2026» | Seite 200 |

**Der Widerspruch vom 16.09. ist aufgelöst.** Der Grosse Rat hat am 2.12.2025 — drei Wochen nach
dem Arrêté — ausserordentliche Subsides beschlossen [2]. Art. 3 al. 2: «Ils viennent augmenter les
montants maximums des subsides prévus par l'article 11 de l'ANO 2026, le subside total accordé ne
pouvant être supérieur à la prime exigée par l'assureur.» Art. 6 al. 1: «simplement ajoutés aux
subsides ordinaires», al. 2: ohne Gesuch. Zuschläge Erwachsene ab 26 (Art. 4 al. 1, am Seitenbild):
S1 – · S2 – · S3 1 · S4 3 · S5 4 · S6 6 · S7 8 · S8 10 · S9 12 · S10 14 · S11 14 · S12 14 · S13 15 ·
S14 14 · S15 15. **[1] + [2] ergibt Zeile für Zeile die Tabelle des OCAB [3] und der Seite [7]:**
611 · 579 · 515 · 453 · 390 · 328 · 272 · 216 · 166 · 110 · 91 · 78 · 66 · 53 · 41 (auch junge
Erwachsene und Personen in Ausbildung gehen auf, nicht gebaut). Die App rechnet die Summe. Wer
nur [1] rechnete, läge ab S3 bis CHF 15 im Monat zu tief.

**Weitere Befunde, heute gelesen:**
- **Kürzung bei Wahlfranchise:** [1] Art. 11 al. 2 und [2] Art. 4 al. 2 — die Beträge «sont
  diminués dans la même mesure que les réductions accordées par les assureurs en cas de formes
  particulières d'assurances au sens de l'article 62, alinéa 2, lettre a LAMal»; LAMal Art. 62
  al. 2 lit. a [6] ist die höhere Kostenbeteiligung gegen Prämienrabatt (Wahlfranchise). Das OCAB
  [3] präzisiert: «diminués du même taux que le rabais accordé par l'assureur» und rechnet ein
  Beispiel (450.– bei Franchise 300; bei 2'500 und Rabatt −32,24 % 304.90). Den Rabatt kennt die
  App nicht ⇒ **Zahl nur bei Franchise 300**, sonst `offen: 'neFranchise'`. Das OCAB-Beispiel ist
  der einzige amtliche Rechenfall; er betrifft genau diesen nicht gebauten Teil.
- **Deckel:** LILAMal Art. 14 al. 4 [4] und [2] Art. 3 al. 2.
- **Unter 15'000 nur auf Gesuch:** [1] Art. 16 (revenu effectif < 15'000 allein, +3'000 je Kind)
  und RALILAMal Art. 36 [5] ⇒ `offen: 'neRevenuMinimum'` mit dem Weg zum GSR.
- **Alter:** [1] Art. 6/7 nach Kalenderjahr («fin de l'année civile des 25 ans», «dès le début de
  l'année civile des 26 ans»), [8]: «Dès le 1er janvier de l'année de vos 26 ans» ⇒
  `ERWACHSEN.imAnspruchsjahr`, **belegt**. Kind [1] Art. 5 «fin de l'année civile des 18 ans».
- **Säule 3a:** [1] Art. 12 al. 1 lit. a «sous seules déductions» von 6.4, 6.5, 6.7, 6.10 — die 3a
  ist nicht darunter ⇒ Regel `SAEULE_3A.voll` (NE dort eingetragen).
- **Weg:** «Automaticité mixte» [8], RALILAMal Art. 31 [5]: Bisherige automatisch; neu
  Berechtigte erhalten einen Coupon-réponse und bestätigen «dans un délai de 30 jours», sonst
  verfällt der Anspruch. `noteKey` neu `ipv.noteAutoOcab` (vorher «Automatische Prüfung via
  Steuerdaten» — für neu Berechtigte unvollständig).
- **Grenzen** Annexe [1] = [3] für die Tabelle «adulte seul», 0–10 Kinder, vollständig verglichen.
- **Werte 2027:** am 28.09.2026 nicht publiziert. Jahres-Riegel ab 01.01.2027; der Décret [2]
  gilt ohnehin nur für die Monate 2026.

**Gewählt, nicht belegt:** Klassengrenzen einschliesslich ([1] Art. 3 «égal ou inférieur»; die
Seite [7] schreibt «22'800 à 23'940», die Nahtstelle ist dort doppelt genannt) · revenu effectif
Ziff. 5.5 ≈ Nettoeinkommen der App (Annahme: Lohn netto laut Lohnausweis) · Kind ohne Geburtsdatum
+1 Jahr (vorsichtig an der 18).

**Bewusst nicht gebaut:** Paare/Konkubinat (eigene Tabellen) · junge Erwachsene und Personen in
Ausbildung (Art. 6–8, 15) · PC-/Sozialhilfe-Beziehende · Quellenbesteuerte, amtlich Veranlagte,
Selbständige · Wahlfranchise-Kürzung · Abzüge 6.4/6.5/6.7/6.10 (Einkommen zu hoch, Betrag eher zu
tief — eine Klasse ist 1'140 Franken breit) · Mietertrag · Anspruchsbeginn nach Art. 17 ·
Rückforderung nach Art. 21 (im Vorbehalt genannt).

### Fixrunde 1 nach der Fachprüfung 28.09.2026 (PR #478)

Fachprüfung (swiss-precision-pruefer): **Erlass + Dekret zusammen rechnen bestätigt.** Behoben:
- **Blocker 2 — Selbständige:** RALILAMal Art. 30 al. 1/3 («perçoivent un subside chaque année sur
  demande», Gesuch beim GSR innert 12 Monaten). `employmentType` `selfEmployed`/`freelance` ⇒
  `offen: 'neIndependant'` statt einer Zahl mit dem Weg «automatisch».
- **Blocker 1 — nur Text:** `familienzulagen`, `alimenteReceived` (gehören zum revenu effectif) und
  `alimentePaid` (Ziff. 6.10 abziehbar) liest der gemeinsame `rohesEinkommenJahr` nicht. Das betrifft
  alle Module und wird in einem eigenen Rahmen-PR behoben. ~~«Unterhaltsbeiträge; die App kennt sie
  nicht»~~ ⟨korrigiert 28.09.2026⟩ — `vorbehaltNE` sagt jetzt: erfasste Familienzulagen und erhaltene
  Unterhaltsbeiträge fliessen noch nicht ein (Betrag zu hoch), bezahlte werden noch nicht abgezogen
  (Betrag zu tief). Rechenkern unverändert.
- **Wichtig 3 — Art. 16 nach Abzügen:** Band von **2'000 Franken** über der Schwelle (GEWÄHLT, nicht
  amtlich) ⇒ Zahl mit Hinweis `ipv.neRevenuMinimumNahe` (Gesuch beim GSR). Richtungssatz im
  Vorbehalt eingeschränkt («meist eher zu tief; knapp über 15'000 kann es umgekehrt sein»).
- **Wichtig 4 — Kinderanteil:** Vorbehalt nennt 160/Monat je Kind und die Kürzung bei tieferer
  Kinderprämie oder Wahlfranchise.
- **Kann 3:** «mehr als 20 Prozent» (Art. 21 al. 2 «dépasse 20%»). **Kann 4:** Personen unter 26 mit
  Geburtsdatum ⇒ eigener Grund `neJeuneAdulte` (Ledige 19–25 ohne Kind nur auf Gesuch, Art. 16 al. 1,
  OCAB Fall B). **Kann 5:** `maxAnnual` mit Kindern gepinnt, alle elf Grenzzeilen (0–10 Kinder).
  **Kann 2:** URL OCAB oben. **Kann 6:** Vermögen = erfasste Posten ohne Schulden; ob Ziff. 6.16
  Schulden abzieht, nicht gelesen — als Annahme im Modulkopf.
- **Offen, Produktentscheid (Kann 1):** bei Franchise über 300 statt keiner Zahl «höchstens CHF X
  (bei Franchise 300)» zeigen — nie in Budget/Abzug/Dossier. Nicht gebaut.

---

## GE — Genève

**Beurteilung:** abbildbar — **in der App gebaut 28.09.2026 (K31)**, siehe «Nachprüfung 28.09.2026» unten
**Modell (kurz):** 8 Gruppen (+ Gruppe 9 nur für Kinder/junge Erwachsene) nach RDU und Haushalt; fester Monatsbetrag je Gruppe und Person (Erw. 348 → 55, junge Erw. 231, Kind 132), Grenzen +6'000 je Unterhaltspflicht
**Zuständig / Weg:** Service de l'assurance-maladie (SAM); grundsätzlich automatisch aufgrund der Steuerveranlagung von vor zwei Jahren (2024); Antrag nötig u. a. für junge Erwachsene (Jg. 2001–2007), Quellenbesteuerte, Zuzüger 2025/2026, sehr tiefe RDU (< 15'000 allein / < 20'000 Paar), Brutto-Einkommen > 200'000 oder Brutto-Vermögen > 250'000; Frist: vor dem 30. November des Anspruchsjahres
**Gültigkeit:** 2026 definitiv (Barème 2026 des Kantons; Gesetzesbeträge 2024 indexiert)

### Rechenmodell
> «le droit aux subsides est ouvert lorsque le revenu déterminant ne dépasse pas les montants suivants : a) Groupe 1 : 1° assuré seul, sans charge légale : 30 000 francs, 2° couple, sans charge légale : 45 000 francs; […] h) Groupe 8 : 1° assuré seul, sans charge légale : 50 000 francs, 2° couple, sans charge légale : 115 000 francs.» / «Ces limites sont majorées de 6 000 francs par charge légale.» — Art. 21 al. 1–2 LaLAMal [2]

> «Le montant des subsides est de : Groupe 1 : 320 francs par mois; […] Groupe 8 : 50 francs par mois.» (Gesetzesbasis, indexiert) — Art. 22 al. 1 LaLAMal [2]; Indexierung: «indexés chaque année par le Conseil d'Etat par voie d'arrêté pour le 1er janvier de l'année suivante» — Art. 9B RaLAMal [3]

> «Une personne assumant une charge légale est assimilée à un couple.» — Art. 21 al. 4 LaLAMal [2]; «Le montant des subsides accordés ne peut dépasser le montant de la prime effective de l'assuré.» — Art. 22 al. 4 [2]

> «Dans le calcul des charges, une majoration de CHF 6'000.- par charge est consentie.» — Barème subsides 2026 [1]

Gruppe 9 (Art. 21 al. 5–7 [2]): nur Subsidien für Kinder / junge Erwachsene, wenn die Eltern über Gruppe 8 liegen, bis «151 000 francs» (allein oder Paar mit einer Unterhaltspflicht), +6'000 je weitere.

### Zahlen 2026
Aus «BAREME SUBSIDES 2026» [1] (CHF pro Monat):

| Grösse | G1 | G2 | G3 | G4 | G5 | G6 | G7 | G8 | G9 | Quelle |
|---|---|---|---|---|---|---|---|---|---|---|
| Subside adulte | 348 | 294 | 240 | 196 | 164 | 120 | 87 | 55 | – | [1] |
| Subside jeune adulte | 231 | 231 | 231 | 231 | 231 | 231 | 231 | 231 | 106 | [1] |
| Subside enfant | 132 | 132 | 132 | 132 | 132 | 132 | 132 | 132 | 67 | [1] |
| RDU Person allein ohne Kind | 0–30'000 | –35'000 | –37'500 | –40'000 | –42'500 | –45'000 | –47'500 | –50'000 | – | [1] |
| RDU Paar ohne Kind | 0–45'000 | –55'000 | –65'000 | –75'000 | –85'000 | –95'000 | –105'000 | –115'000 | – | [1] |
| RDU allein/Paar + 1 Kind | 0–51'000 | –61'000 | –71'000 | –81'000 | –91'000 | –101'000 | –111'000 | –121'000 | –151'000 | [1] |
| RDU allein/Paar + 2 Kinder | 0–57'000 | –67'000 | –77'000 | –87'000 | –97'000 | –107'000 | –117'000 | –127'000 | –157'000 | [1] |
| RDU allein/Paar + 3 Kinder | 0–63'000 | –73'000 | –83'000 | –93'000 | –103'000 | –113'000 | –123'000 | –133'000 | –163'000 | [1] |
| RDU allein/Paar + 4 Kinder | 0–69'000 | –79'000 | –89'000 | –99'000 | –109'000 | –119'000 | –129'000 | –139'000 | –169'000 | [1] |
| Haushaltstotal Person allein ohne Kind | 348 | 294 | 240 | 196 | 164 | 120 | 87 | 55 | – | [1] |
| Haushaltstotal Paar ohne Kind | 696 | 588 | 480 | 392 | 328 | 240 | 174 | 110 | – | [1] |
| Haushaltstotal allein + 1 Kind | 480 | 426 | 372 | 328 | 296 | 252 | 219 | 187 | 67 | [1] |
| Haushaltstotal Paar + 1 Kind | 828 | 720 | 612 | 524 | 460 | 372 | 306 | 242 | 67 | [1] |

(Gruppengrenzen jeweils «x'001 à y'000»; Einelternfamilien und Paare mit Kindern haben dieselben Grenzen, weil eine Person mit Unterhaltspflicht als Paar gilt.)

| Weitere Grösse | Wert | Quelle |
|---|---|---|
| Vermutung «nicht bescheiden»: Brutto-Vermögen | > 250'000 | [3] Art. 10 al. 1 |
| Vermutung «nicht bescheiden»: Brutto-Einkommen | > 200'000 | [3] Art. 10 al. 2 |
| Ersatz-Einkommen in diesen Fällen | Bruttoeinkommen × 0,95 + 1/15 Brutto-Vermögen | [3] Art. 10 al. 3 |
| Untergrenze (Antrag mit Nachweis nötig) | RDU < 15'000 allein / < 20'000 Paar, +3'000 je Unterhaltspflicht | [3] Art. 10 al. 4–5 |
| Junge Erwachsene | gelten als zusätzliche Unterhaltspflicht der Eltern (RDU Eltern + RDU junge Person) | [3] Art. 10 al. 7 |
| Antragsfrist (Antragsfälle) | vor dem 30. November des Anspruchsjahres | [3] Art. 10A |

### Massgebendes Einkommen
> «Le revenu déterminant est celui résultant de la loi sur le revenu déterminant unifié, du 19 mai 2005.» — Art. 21 al. 3 LaLAMal [2]

> «Le socle du revenu déterminant unifié est égal au revenu calculé en application des articles 4 et 5, augmenté d'un quinzième de la fortune calculée en application des articles 6 et 7.» — Art. 8 al. 2 LRDU [4]; «calculé automatiquement sur la base de la dernière taxation fiscale définitive» — Art. 9 al. 1 LRDU [4]

Abzüge nach Art. 5 LRDU u. a. Säule-3a/2.-Säule-Beiträge, NBU-Prämien, Berufskosten, Kinderbetreuungskosten, Unterhaltsbeiträge, behinderungsbedingte Kosten, Krankheitskosten über 5 % [4]. Ehegatten/eingetragene Partner und Konkubinatspaare mit gemeinsamem Kind: RDU werden addiert (Art. 9 RaLAMal [3]).

### Abweichung zur App
App-Wert (maxIncome/subsidySingle) wurde mit dem Auftrag nicht mitgegeben. Belegte Vergleichswerte: Person allein ohne Kind max. RDU 50'000, Höchstbetrag 348 CHF/Monat (= 4'176 CHF/Jahr) in 8 festen Stufen (nicht linear); Kinderbetrag in G1–G8 konstant 132 CHF/Monat, junge Erwachsene 231 CHF/Monat.

### Nachprüfung 28.09.2026 (Einbau in die App, `src/config/ipvGenf.js`)

Alle Zahlen oben heute an der Quelle neu gelesen, jeder Abruf mit Gegenprobe: `ge.ch/document/99999999/telecharger` → 404 (HTML), `silgeneve.ch/legis/data/rsg_j9_99.htm` → 404, 0 Bytes; die echten Adressen liefern 200 mit verschiedenen Inhalten (SHA-256 je Datei verschieden). Fassungen unverändert gegenüber dem 16.09.: LaLAMal «Dernières modifications au 2 novembre 2024», RaLAMal und LRDU «au 1er janvier 2025». Barème-PDF [1]: eine Seite, **Textlayer vorhanden** (pdftotext), PDF-Metadaten «erstellt 11.02.2026», Dokumentseite «Date de publication 21 avril 2026». **Keine Korrektur** an den Tabellen oben nötig — jede Zelle des Barème (fünf Haushaltszeilen mit einer erwachsenen Person, je 8 bzw. 9 Gruppen: Grenze, Grenze + 1, Haushaltssumme) ist in `ipvGenf.test.js` gepinnt.

**Ergänzungen aus der Lektüre:**
- **Alter:** Barème [1], Fussnote: «Sont considérés comme jeunes adultes, les personnes nées entre 2001 et 2007.» LaLAMal Art. 20 al. 3 lit. b: «les assurés ayant atteint leur majorité avant le 1er janvier de l'année civile et jusqu'à 25 ans révolus». ⇒ erwachsen für 2026 ist Jahrgang 2000 und älter (Regel `ERWACHSEN.imAnspruchsjahr`, belegt); Kinder = Jahrgänge ab 2008 («enfants mineurs à charge», Art. 21 al. 5, Art. 22 al. 2 LaLAMal). ⟨korrigiert 28.09.2026 abends, Rechts- und Fachprüfung: hier stand «Stichtag Alter: RaLAMal Art. 10 al. 8» — der Wortlaut lautet vollständig «**Pour l'application de l'alinéa 7**, est déterminant l'âge de l'assuré le 1er janvier de l'année d'ouverture du droit aux subsides», gilt also nur für junge Erwachsene. Das Ergebnis trägt sich über Art. 20 al. 3 lit. b und das Barème.⟩
- **Negativer RDU:** RaLAMal Art. 9A — «est considéré comme équivalent à zéro».
- **Indexierung — belegt (Abgleich der Cockpit-Sitzung, 28.09.2026 abends):** Communiqué hebdomadaire du Conseil d'Etat du 5 novembre 2025 [8], «Indexation des subsides d'assurance-maladie pour 2026», «indice de base: 2024»: «adultes: 8,7% · jeunes adultes (âgés de 19 à 25 ans le 31 décembre de l'année concernée): 5,3% · enfants: 10,9%», mit Tabelle aller Beträge 2024 → 2026 (320 → 348 … 50 → 55; Gruppe 9 jeunes adultes 100 → 106; enfants 60 → 67). Jeder Betrag = Gesetzesbetrag × (1 + Satz), aufgerundet (RaLAMal Art. 9B al. 1 «arrondis au franc supérieur»); der Test rechnet alle zehn nach. ⟨Hier stand am Nachmittag «Arrêté nicht gefunden», ein Faktor 1,0875 für die Erwachsenen und die Vermutung «Kinder und junge Erwachsene folgen eigenen Durchschnittsprämien» — mit drei Sätzen statt einem ist alles erklärt. Frage 15.1 und 15.4 (vorher 8.1/8.4, dann 10.1/10.4) sind damit erledigt.⟩
- **RDU-Posten, die die App kennt (Fachprüfung 28.09.2026, Blocker — die erste Fassung nahm nur Lohn, Nebenerwerb und Renten und behauptete, alle Auslassungen wirkten in dieselbe Richtung):** gebaut sind die Berufskosten-Pauschale −3 % des Hauptlohns, min. 600, max. 1'700 (LIPP Art. 29 al. 2 via LRDU Art. 5 al. 1 lit. d; ohne sie sah eine Person mit 15'000–15'600 Netto «automatisch», obwohl ihr RDU unter 15'000 liegt) und das Säule-3b-Guthaben als Vermögen (LRDU Art. 6 lit. f «assurances-vie … pour leur valeur de rachat»; lit. g nimmt das Vorsorgekapital 3a aus). **Nicht gebaut, weil Rahmen-Ruling der Runde 28.09.2026** (derselbe Befund in UR, GE, VS, NE, SO — kein Kantonsmodul liest die Felder; ein Rahmen-PR nach den Merges und vor dem Deploy rechnet sie für alle, mit benannter Regel je Kanton): Familienzulagen (LIPP Art. 18 al. 1 «y compris … les allocations» — ob die Kinder-/Ausbildungszulagen gemeint sind: Frage 15.4), erhaltene Alimente (LRDU Art. 4 al. 1 lit. c «les pensions alimentaires»; LIPP Art. 26 lit. e) — beides hebt den RDU; bezahlte Unterhaltsbeiträge (Art. 5 lit. f) und Kinderbetreuung (lit. e, LIPP Art. 35) — beides senkt ihn. Der Vorbehalt `ipv.vorbehaltGE` nennt die vier Posten als «erfasst, hier nicht eingerechnet». ⟨Zwischen 18:53 und 20:30 rechnete das Modul Alimente und Familienzulagen selbst (`5d6f8373`) — zurückgebaut.⟩ Es fehlen weiter: Schulden (Art. 7 lit. b), Krankheitskosten über 5 % (lit. h), Nebenerwerbs-Pauschale (LIPP Art. 29A: 20 %, 800–2'400) — Richtung «RDU zu hoch».
- **Untergrenze für den Antrag — belegt (Abgleich 28.09.2026 abends):** ge.ch, «Revenus 2024 (RDU 2026) particulièrement bas» [9], Stand 18.09.2026: «Personne seule 15'000 · avec 1 enfant 18'000 · 2 enfants 21'000 · 3 enfants 24'000 · 4 enfants 27'000 · Couple seul sans enfant 20'000 · avec 1 enfant 23'000 · …», Frist «avant le 30 novembre 2026», Antrag mit Formular und Belegen. ⟨Am Nachmittag rechnete das Modul Alleinerziehende mit der Paar-Zeile (23'000) und nannte das «gewählt» — falsch: RDU 18'000–22'999 bekam «nur auf Antrag» und nach dem 30.11. «tritt nicht ein». Korrigiert, Frage 10.2 erledigt.⟩
- **Vermutung bei Bruttovermögen > 250'000 / Bruttoeinkommen > 200'000:** ge.ch, «Revenu brut sup. à 200'000 ou fortune brute sup. à 250'000» [10], Stand 18.09.2026: «Revenu déterminant 2026 = (revenu brut 2024 * 0.95) + (fortune brute 2024 /15)», Antrag per Brief «avant le 30 novembre 2026» (= RaLAMal Art. 10 al. 3). Steht jetzt im Text `vermoegenAntragGE`. **Wohneigentum** (Fachprüfung W2): LRDU Art. 6 lit. a zählt «tous les immeubles» zum Vermögen, RaLAMal Art. 10 al. 1 zum Bruttovermögen nach Steuerwert ohne Abattement — die Hypothek zählt nicht dagegen. Die App kennt nur `propertyValue` (Verkehrswert) und `mortgageStatus`; mit Liegenschaft ist die 250'000-Vermutung meist erreicht ⇒ keine Zahl, Grund `wohneigentumGE` (eine erfasste Hypothek gilt als Eigentum — **gewählt**, warnt eher zu oft).
- **Neuberechnung bei Verschlechterung, Kind im Laufe des Jahres, Verbesserung (RaLAMal Art. 13B–13E; Fachprüfung 28.09.2026 — «Art. 9–12 gelesen» hatte sie ausgelassen):** Art. 13B al. 1–5: «durablement» = «depuis plus de 6 mois», «notable» = «diminution de 20% ou plus du revenu déterminant actualisé», «demande écrite», «avant le 30 novembre … si l'aggravation … se produit durant le deuxième semestre … jusqu'au 30 juin de l'année suivante». Art. 13C: «groupe familial s'agrandit en cours d'année d'un ou de plusieurs enfants mineurs» → schriftlicher Antrag, Fristen wie 13B al. 5 (App: Hinweis `ipv.geAntragKindNeu` bei Jahrgang > Basisjahr; ob das auch für Jahrgang 2025 gilt: Frage 15.5). Art. 13D: 13B gilt analog für die Vermutungsfälle nach Art. 20 al. 2/3. Art. 13E al. 1/2: Verbesserung «sans délai» melden; ab «10 000 francs» über dem aktualisierten RDU «indûment touchés», Rückerstattung nach Art. 33. Alles im Vorbehalt `ipv.vorbehaltGE`.
- **Anzeige «Max. Einkommen»** zeigt mit Kindern die Grenze der Gruppe 8 (Erwachsenenbeitrag, z. B. 121'000 bei einem Kind); Gruppe 9 (151'000) nennt nur `geNurKinder`. ⟨Fachprüfung 28.09.2026: vorher 151'000, die Grenze nur des Kinderbeitrags.⟩
- **Säule 3a im RDU:** LRDU Art. 5 al. 1 lit. a verweist auf «article 31, lettre a, LIPP», lit. c auf «article 31, lettre b, LIPP». LIPP (rsGE D 3 08, Stand 01.01.2026) Art. 31: lit. a = AHV/IV/EO/ALV/UVG-Beiträge, lit. b = berufliche Vorsorge, **lit. c = gebundene Selbstvorsorge (3a)** — lit. c ist in der LRDU **nicht** genannt. ⟨korrigiert 28.09.2026: oben unter «Massgebendes Einkommen» steht «Abzüge nach Art. 5 LRDU u. a. Säule-3a/2.-Säule-Beiträge» — die **3a** gehört nicht dazu, nur die 2. Säule. Der Satz bleibt als Beleg stehen.⟩ Folge für die App: das Nettoeinkommen trägt die 3a bereits und ist damit für Genf richtig (Regel `SAEULE_3A.voll`, Abzug 0).
- **Vermögen im RDU:** LRDU Art. 6 (Bruttovermögen inkl. Liegenschaften, Wertschriften, Bargeld/Konten, Rückkaufswerte; ohne Hausrat und Vorsorgekapital) minus Art. 7 (Schulden). Die App kennt nur `securitiesValue` + `otherAssets` + `savingsAccount` ohne Schulden — der RDU-Zuschlag (1/15) fällt tendenziell **zu hoch** aus, der Betrag zu tief.
- **Rückerstattung:** LaLAMal Art. 33 — «Les subsides indûment touchés doivent être restitués» (Beleg für `ipv.vorbehaltGE`).
- **Antragsfälle** (ge.ch [5], Stand 9. Juli 2026, und RaLAMal Art. 10): junge Erwachsene 2001–2007, Quellenbesteuerte 2024, Zuzug 2025/2026, RDU 2024 unter 15'000 allein / 20'000 Paar (+3'000 je Unterhaltspflicht), Bruttoeinkommen > 200'000 oder Bruttovermögen > 250'000, keine Veranlagung 2024 / Ermessensveranlagung, veränderte Lage. Frist Art. 10A: «avant le 30 novembre de l'année d'ouverture du droit».

**Was die App rechnet (Stand nach Fach-, Rechtsprüfung und Abgleich, 28.09.2026 abends):** eine erwachsene Person (Jahrgang ≤ 2000) allein oder mit minderjährigen Kindern (Jahrgang ≥ 2008), ohne Wohneigentum; RDU = Nettoeinkommen (Hauptlohn × 12 bzw. × 13, Neben- und Renteneinkommen × 12) − Berufskosten-Pauschale (3 % des Hauptlohns, 600–1'700) + (erfasstes Vermögen + Säule-3b-Guthaben) ÷ 15; Gruppe nach Art. 21 (mit Kindern: Paar-Spalte + 6'000 je Kind, Art. 21 al. 2 und 4), Beträge nach Barème [1], Gruppe 9 nur Kinder; «kein Anspruch» vor dem Prämien-Riegel; Deckel auf die erfasste Prämie der erwachsenen Person (Art. 22 al. 4); «Max. Einkommen» = Grenze der Gruppe 8. Verfahrens-Hinweis «in der Regel automatisch» (ge.ch nennt Antragsfälle, die die App nicht erfragt). Unter 15'000 + 3'000 je Kind (SAM-Tabelle [9]): Überschrift «Möglicher Betrag — nur auf Antrag», Karte «Antrag nötig», Hinweis mit Frist «vor dem 30. November»; ab dem 30.11. ein Frist-Satz mit den Ausnahmen (13B al. 5, 11D al. 2), `anmeldefristVorbei` und der Genfer Text `geFristNichtAbgezogen` in den drei Lesern (KK-Last-Karte, Prämien-Beleg, Budget — Mechanismus `fristNichtAbgezogenKey` wie FR). Kind mit Jahrgang nach dem Basisjahr: gerechnet, Hinweis «nur auf schriftlichen Antrag» (Art. 13C). Junge Erwachsene (eigene Person 2001–2007 oder Kind über 18 im Haushalt): Orientierung mit Grund `geJungeErwachsene` (nur auf Antrag, Frist 30.11.). Anzeige-Feld `jahrKey` (wie UR/NE).

**Bewusst nicht gebaut:** Paare, eingetragene Partnerschaften, Konkubinat (mit und ohne gemeinsames Kind; RaLAMal Art. 9 addiert die RDU), junge Erwachsene (eigener Betrag 231/106, RDU der Eltern + eigener bei gemeinsamem Wohnsitz oder eigenem RDU < 15'000, RaLAMal Art. 10 al. 7 lit. a/b), Quellenbesteuerte (Art. 24 LaLAMal, Art. 12 RaLAMal), Zuzug (Art. 25 LaLAMal), EL-/PCFam-/Sozialhilfe-Beziehende (Art. 22 al. 7–9 LaLAMal, Art. 11A–11C RaLAMal), im Ausland Wohnende (Art. 24A), Ermessensveranlagte (Art. 27 lit. b), die Vermutung beim Bruttoeinkommen > 200'000 (Art. 10 al. 2 RaLAMal — die App kennt das Brutto nicht sicher; über jeder Grenze ohnehin; die App rechnet nach Art. 21 al. 8 auch über vier Kinder hinaus), die Ersatzrechnung «Brutto × 0,95 + 1/15 Bruttovermögen» (Art. 10 al. 3), die Neuberechnung nach Art. 13B (die App kennt den RDU 2024 nicht und kann −20 % nicht feststellen; Bedingungen und Fristen stehen im Vorbehalt), Rundung des RDU (ungerundet verglichen — gewählt, keine Quelle).

### Offen / nicht gefunden
- ~~Der Indexierungs-Arrêté des Conseil d'État für 2026 (Art. 9B RaLAMal) wurde nicht separat gefunden~~; die Beträge stammen aus dem amtlichen Barème-PDF des Kantons [1]. Silgeneve-Stände: LaLAMal «Dernières modifications au 2 novembre 2024», RaLAMal «au 1er janvier 2025» — Gesetzestext enthält die unindexierten Beträge (320/270/…/50). ⟨28.09.2026 abends: **gefunden** — Communiqué du Conseil d'Etat vom 5.11.2025 [8], siehe «Indexierung» oben.⟩
- Die Seite «Barèmes» (ge.ch/informations-generales-subside-assurance-maladie/baremes) lieferte per curl HTTP 403 («Zone sécurisée»); das verlinkte Dokument war frei abrufbar. ⟨28.09.2026: die Dokumentseite `ge.ch/document/baremes-categories-2026-subsides-assurance-maladie` liefert 200 und verlinkt das PDF.⟩
- Beträge für PC-AVS/AI-, PCFam- und Sozialhilfe-Beziehende (Durchschnittsprämie) nicht erfasst.
- ~~Ob die Gleichstellung «Person mit Unterhaltspflicht = Paar» (Art. 21 al. 4 LaLAMal) auch für die Untergrenzen von RaLAMal Art. 10 al. 4/5 gilt (15'000 / 20'000): nicht gefunden~~ ⟨28.09.2026 abends: **gilt nicht** — SAM-Tabelle [9]: Alleinerziehende 15'000 + 3'000 je Kind.⟩
- Offen bleibt (Frage 15 in `FRAGEN-AN-DIE-AEMTER.md`): Deckel je Person · Familienzulagen als «allocations» · Kind mit Jahrgang 2025 (Art. 13C) · Rundung des RDU.
- Kein amtliches Rechenbeispiel mit Einzelfall gefunden; Prüfstein sind die Haushaltssummen des Barème [1] (z. B. «Personne seule + 2 enfants, Groupe 3: fr. 504.00» = 240 + 2 × 132).

### Quellen
1. BAREME SUBSIDES 2026 (PDF, Dokumentseite «Barèmes et catégories 2026 pour les subsides d'assurance-maladie»), République et canton de Genève, Date de publication 21 avril 2026 (PDF-Metadaten: erstellt 11.02.2026). https://www.ge.ch/document/baremes-categories-2026-subsides-assurance-maladie → https://www.ge.ch/document/43271/telecharger — abgerufen 16.09.2026, erneut 28.09.2026 (44'794 Bytes, Textlayer)
2. Loi d'application de la loi fédérale sur l'assurance-maladie (LaLAMal), rsGE J 3 05, Dernières modifications au 2 novembre 2024. https://silgeneve.ch/legis/data/rsg_j3_05.htm — abgerufen 16.09.2026, erneut 28.09.2026 (Art. 19–27, 33 gelesen)
3. Règlement d'exécution de la LaLAMal (RaLAMal), rsGE J 3 05.01, Dernières modifications au 1er janvier 2025. https://silgeneve.ch/legis/data/rsg_j3_05p01.htm — abgerufen 16.09.2026, erneut 28.09.2026 (Art. 9–12 gelesen)
4. Loi sur le revenu déterminant unifié (LRDU), rsGE J 4 06, Dernières modifications au 1er janvier 2025. https://silgeneve.ch/legis/data/rsg_j4_06.htm — abgerufen 16.09.2026, erneut 28.09.2026 (Art. 3–10 gelesen)
5. Demander un subside d'assurance-maladie 2026, ge.ch (SAM), Dernière mise à jour 9 juillet 2026. https://www.ge.ch/demander-subside-assurance-maladie-2026 — abgerufen 16.09.2026, erneut 28.09.2026
6. Informations générales sur le subside de l'assurance-maladie, ge.ch, Dernière mise à jour 28 mai 2026. https://www.ge.ch/informations-generales-subside-assurance-maladie — abgerufen 16.09.2026, erneut 28.09.2026
7. Loi sur l'imposition des personnes physiques (LIPP), rsGE D 3 08, Dernières modifications au 1er janvier 2026, Art. 18, 26, 29, 31. https://silgeneve.ch/legis/data/rsg_d3_08.htm — abgerufen 28.09.2026
   ⟨28.09.2026: Modul `ipvGenf.js` und Text oben nummerieren jetzt wie diese Liste (vorher im Modul [6] = Communiqué, im Text [6]/[7] = die Unterseiten 9/10).⟩
8. Communiqué hebdomadaire du Conseil d'Etat du 5 novembre 2025, «Indexation des subsides d'assurance-maladie pour 2026», République et canton de Genève. https://www.ge.ch/document/communique-hebdomadaire-du-conseil-etat-du-5-novembre-2025 — abgerufen 28.09.2026 (Cockpit-Sitzung 19:10, hier 20:35)
9. ge.ch, «Revenus 2024 (RDU 2026) particulièrement bas», Unterseite von [5], Dernière mise à jour 18 septembre 2026. https://www.ge.ch/demander-subside-assurance-maladie-2026/revenus-2024-rdu-2026-particulierement-bas — abgerufen 28.09.2026 (Gegenprobe `…-bas-xyz` → 404). ⟨Im Text oben als «[6] SAM-Tabelle» zitiert.⟩
10. ge.ch, «Revenu brut sup. à 200'000 ou fortune brute sup. à 250'000», Unterseite von [5], Dernière mise à jour 18 septembre 2026. https://www.ge.ch/demander-subside-assurance-maladie-2026/revenu-brut-sup-200-000-fortune-brute-sup-250-000 — abgerufen 28.09.2026 ⟨im Text oben als [7] zitiert⟩

---

## JU — Jura

**Beurteilung:** ~~abbildbar~~ gebaut, zeigt bewusst keine Zahl (K31, PR #483; nachgeprüft 28.09.2026)
**Modell (kurz):** Stufentabelle in 1'000er-Schritten des revenu déterminant (korrigiertes steuerbares Einkommen 2024); Erwachsene 225 → 15 CHF/Monat bis RDU 26'999; Kinder 100 und junge Erw. in Ausbildung 196 CHF pauschal bis 52'999; Vermögensgrenze 150'000; Familienzuschlag bis RDU 17'999
**Zuständig / Weg:** Caisse de compensation du canton du Jura (ECAS); von Amtes wegen nach definitiver Veranlagung 2024 (Entscheid oder Fragebogen); sonst Antrag bis 31.12.2026 (Eingang ECAS); Antrag nötig u. a. für Quellenbesteuerte, Konkubinatspaare mit gemeinsamem Kind, Personen < 25 in Ausbildung (über die Eltern); amtlich Veranlagte ausgeschlossen
**Gültigkeit:** 2026 definitiv (Arrêté vom 28.10.2025, gültig 1.1.–31.12.2026)

### Rechenmodell
> «Le montant maximal du revenu déterminant donnant droit aux réductions de primes, ainsi que les réductions mensuelles et annuelles accordées en fonction des différents paliers du revenu déterminant, sont fixés dans le tableau joint en annexe au présent arrêté.» — Art. 3 Arrêté 832.115.1 [1]

> «La réduction maximale s'élève mensuellement aux montants suivants : a) pour les adultes fr. 225.- b) pour les adultes de moins de 25 ans révolus fr. 160.- c) pour les adultes de moins de 25 ans révolus en formation fr. 196.- d) pour les enfants entre 16 et 18 ans révolus qui ne sont pas en formation fr. 45.- e) pour les enfants de moins de 18 ans révolus fr. 100.-» — Art. 2 al. 2 [1]

> «Les assurés dont la fortune déterminante est supérieure à 150 000 francs n'ont pas droit à la réduction des primes» — Art. 7a al. 1 Ordonnance 832.115 [2]

> «La réduction annuelle accordée à un assuré ne peut dépasser le montant de sa prime annuelle.» — Art. 20 [2]

Referenz: Art. 2 al. 1 [1] bindet die Höchstreduktion an einen Prozentsatz (Erwachsene 39 %, < 25 J. 40 %, < 25 J. in Ausbildung 50 %, 16–18 nicht in Ausbildung 36 %, Kinder < 18 80 %) der günstigsten Hausarztmodell-Prämie mit Unfall im Kanton.

### Zahlen 2026
Annexe 1 [1], CHF pro Monat (Jahr = × 12, in der Tabelle ebenfalls ausgewiesen):

| RDU (CHF) | Erwachsene | Erw. < 25 | Erw. < 25 in Ausbildung | 16–18 nicht in Ausbildung | Kinder < 18 | Quelle |
|---|---|---|---|---|---|---|
| unter 0 | 225 | 160 | 196 | 45 | 100 | [1] |
| 0–999 | 225 | 160 | 196 | 45 | 100 | [1] |
| 1'000–1'999 | 215 | 155 | 196 | 45 | 100 | [1] |
| 2'000–2'999 | 205 | 150 | 196 | 45 | 100 | [1] |
| 3'000–3'999 | 195 | 145 | 196 | 45 | 100 | [1] |
| 4'000–4'999 | 185 | 140 | 196 | 40 | 100 | [1] |
| 5'000–5'999 | 175 | 135 | 196 | 40 | 100 | [1] |
| 6'000–6'999 | 165 | 130 | 196 | 40 | 100 | [1] |
| 7'000–7'999 | 155 | 125 | 196 | 35 | 100 | [1] |
| 8'000–8'999 | 145 | 120 | 196 | 35 | 100 | [1] |
| 9'000–9'999 | 125 | 110 | 196 | 35 | 100 | [1] |
| 10'000–10'999 | 110 | 100 | 196 | 30 | 100 | [1] |
| 11'000–11'999 | 100 | 90 | 196 | 30 | 100 | [1] |
| 12'000–12'999 | 95 | 85 | 196 | 30 | 100 | [1] |
| 13'000–13'999 | 90 | 80 | 196 | 25 | 100 | [1] |
| 14'000–14'999 | 85 | 75 | 196 | 25 | 100 | [1] |
| 15'000–15'999 | 75 | 70 | 196 | 25 | 100 | [1] |
| 16'000–16'999 | 70 | 65 | 196 | 20 | 100 | [1] |
| 17'000–17'999 | 65 | 60 | 196 | 20 | 100 | [1] |
| 18'000–18'999 | 60 | 55 | 196 | 20 | 100 | [1] |
| 19'000–19'999 | 55 | 50 | 196 | 15 | 100 | [1] |
| 20'000–20'999 | 45 | 45 | 196 | 15 | 100 | [1] |
| 21'000–21'999 | 40 | 40 | 196 | 15 | 100 | [1] |
| 22'000–22'999 | 35 | 35 | 196 | 10 | 100 | [1] |
| 23'000–23'999 | 30 | 30 | 196 | 10 | 100 | [1] |
| 24'000–24'999 | 25 | 25 | 196 | 10 | 100 | [1] |
| 25'000–25'999 | 20 | 20 | 196 | 10 | 100 | [1] |
| 26'000–26'999 | 15 | 15 | 196 | 10 | 100 | [1] |
| 27'000–52'999 | 0 | 0 | 196 | 0 | 100 | [1] |

Annexe 2 — Familienzuschlag (je Erwachsene/r, Eltern mit Kind und Haupterwerb, RDU < 18'000) [1]:

| RDU | CHF/Monat |
|---|---|
| unter 0 bis 3'999 | 300 |
| 4'000–4'999 | 285 |
| 5'000–5'999 | 265 |
| 6'000–6'999 | 235 |
| 7'000–7'999 | 205 |
| 8'000–8'999 | 175 |
| 9'000–9'999 | 145 |
| 10'000–10'999 | 115 |
| 11'000–11'999 | 105 |
| 12'000–12'999 | 95 |
| 13'000–13'999 | 85 |
| 14'000–14'999 | 70 |
| 15'000–15'999 | 55 |
| 16'000–16'999 | 25 |
| 17'000–17'999 | 15 |
| über 17'999 | 0 |

| Weitere Grösse | Wert | Quelle |
|---|---|---|
| Einkommensgrenze Erwachsene | RDU 26'999 | [1] Annexe; [3] |
| Einkommensgrenze Kinder / junge Erw. in Ausbildung | RDU 52'999 | [1] Annexe; [3] |
| Vermögensgrenze | fortune déterminante > 150'000 → kein Anspruch; massgebend = «titres et autres placements de capitaux selon avis de taxation (chiffre 740)» | [2] Art. 7a; [1] Art. 1 al. 2 |
| Referenzprämie PC/Sozialhilfe (Erwachsene) | 568.30 CHF/Monat (günstigste Hausarztprämie, Franchise 300, mit Unfall) | [3]; [5] |

### Massgebendes Einkommen
> «le revenu imposable taxé définitivement pour l'année fiscale 2024 sert de base de calcul.» / «Par revenu imposable au sens du présent article, on entend le revenu déterminant pour le taux, soit le revenu suisse et étranger (revenu mondial).» — Art. 1 al. 1 und 3 [1]

> Korrekturen (Art. 1 al. 4 [1]): Liegenschaftsertrag minus, Liegenschafts-Aufwandüberschuss / Schuldzinsen / Geschäftsverluste / Verlustvorträge / Liquidationsverluste / 2.-Säule-Einkäufe / Säule-3a-Beiträge werden wieder aufgerechnet; zusätzliche Abzüge (al. 5): «par contribuable marié, veuf, divorcé ou séparé, sans enfant à charge fr. 5 000.-», «par couple marié, personne veuve, divorcée, séparée ou célibataire, au bénéfice d'une déduction fiscale pour "enfants à charge" (chiffre 620) fr. 10 000.-», je Kind «pour les deux premiers enfants fr. 4 000.-», «à partir du troisième enfant fr. 6 000.-»; zudem «Le revenu imposable est majoré de 5 % de la fortune imposable (chiffre 890)» (al. 6) — [1]

### Abweichung zur App
App-Wert (maxIncome/subsidySingle) wurde mit dem Auftrag nicht mitgegeben. Belegte Vergleichswerte: Erwachsene max. RDU 26'999, Höchstbetrag 225 CHF/Monat (= 2'700 CHF/Jahr); Abbau in 1'000er-Stufen annähernd, aber nicht exakt linear (z. B. Sprung 145 → 125 bei 9'000). Kinderbetrag 100 CHF/Monat ist einkommensunabhängig bis 52'999.

### Offen / nicht gefunden
- Das Arrêté-PDF enthält im Textlayer auf der Tabellenseite zusätzlich eine verdeckte Überschrift «pour l'année 2025»; die sichtbare Seite (gerendert und geprüft) lautet «pour l'année 2026». Werte deshalb am Seitenbild kontrolliert.
- Ob das Arrêté in der RSJU-Online-Sammlung (832.115.1) bereits in dieser Fassung publiziert ist, nicht separat geprüft; Quelle ist das von der ECAS verlinkte unterzeichnete PDF.
- Genaue Regel für Konkubinatspaare und Quellenbesteuerte (Unterseiten ECAS) nicht einzeln geöffnet.

### Quellen
1. Arrêté concernant la réduction des primes dans l'assurance-maladie pour l'année 2026 (RSJU 832.115.1) avec les 2 tableaux annexés, Gouvernement de la République et Canton du Jura, vom 28.10.2025, in Kraft 1.1.2026 bis 31.12.2026. https://www.ecasjura.ch/Htdocs/Files/v/5f96a91e0eb5f044bed32b1e94ba290c44619d65fb5d3f26f4180819cda93fe4.pdf/Arrete-2026-avec-annexes.pdf?download=1 — abgerufen 16.09.2026
2. Ordonnance concernant la réduction des primes dans l'assurance-maladie (RSJU 832.115), vom 25.10.2011, Fassung «valable dès 01.01.2026». https://www.ecasjura.ch/Htdocs/Files/v/bee518871de457c7d9af3cdfad0dfa39037365333dfc328573cdf2e7eb86da34.pdf/ORPAMal-valable-des-01.01.2026.pdf?download=1 — abgerufen 16.09.2026
3. Communiqué «Subsides des primes de l'assurance-maladie dans le canton du Jura pour 2026», République et Canton du Jura, 30.10.2025. https://www.jura.ch/fr/Autorites/Administration/CHA/SIC/Centre-medias/Communiques-2025/Subsides-des-primes-de-l-assurance-maladie-dans-le-canton-du-Jura-pour-2026.html — abgerufen 16.09.2026
4. Réduction des primes d'assurance-maladie (RPI) - Informations générales 2026, ECAS Jura. https://www.ecasjura.ch/fr/Assurances/Assurance-maladie/Reduction-des-primes-d-assurance-maladie-RPI-Informations-generales-2026/Reduction-des-primes-d-assurance-maladie-RPI-Informations-generales-2026.html — abgerufen 16.09.2026
5. Modèle médecin de famille, maladie et accident, pour les adultes (Primes 2026), ECAS Jura. https://www.ecasjura.ch/Htdocs/Files/v/6ea884aaab5803991c5901a89b1e2072c8caa7d882fb86c9ceb069f7a68a898d.pdf/MED-adultes-avec-risque-accidents.pdf?download=1 — abgerufen 16.09.2026

### Nachprüfung 28.09.2026 (K31, Einbau in die App) — Ergebnis: bewusst keine Zahl

**An der Quelle nachgeprüft 28.09.2026:**

| Quelle | Fassung | Weg | Gegenprobe |
|---|---|---|---|
| Arrêté RSJU 832.115.1 «pour l'année 2026» + Annexe 1/2 | du 28 octobre 2025, gültig 01.01.–31.12.2026 (Art. 5) | ECAS-PDF → 200, 584'363 Bytes, 5 S.; **S. 1–3 Scan ohne Textlayer, am Seitenbild gelesen**; S. 4 (Tabelle) am Seitenbild geprüft: sichtbar «pour l'année 2026», Textlayer zusätzlich verdeckt «2025», alle Zahlen gleich | erfundener Datei-Hash → HTTP 410; derselbe Hash mit anderem Dateinamen → dieselbe Datei (der Name ist Dekor, die Messung hängt am Hash) |
| Ordonnance RSJU 832.115 | «valable dès 01.01.2026» | ECAS-PDF → 200, 12 S., Textlayer | wie oben |
| ECAS «RPI – Informations générales 2026» | Seite, 28.09.2026 | → 200 | — |

**Wortlaute, die über das Ergebnis entscheiden** (Originalsprache):

> «le revenu imposable taxé définitivement pour l'année fiscale 2024 sert de base de calcul.» — Arrêté Art. 1 al. 1
>
> «Le revenu imposable selon avis de taxation (chiffre 690) subit les corrections suivantes : … j) augmentation des cotisations au 3e pilier (chiffres 520 et 520c).» — Arrêté Art. 1 al. 4
>
> «Les déductions suivantes corrigent le revenu imposable : a) par contribuable marié, veuf, divorcé ou séparé, sans enfant à charge fr. 5 000.- b) par couple marié, personne veuve, divorcée, séparée ou célibataire, au bénéfice d'une déduction fiscale pour "enfants à charge" (chiffre 620) fr. 10 000.- c) par enfant à charge … pour les deux premiers enfants fr. 4 000.- – à partir du troisième enfant fr. 6 000.-» — Arrêté Art. 1 al. 5
>
> «Le revenu déterminant ne correspond pas au revenu imposable ; il correspond au revenu déterminant unifié selon le droit en matière de réduction des primes d'assurance-maladie.» — ECAS, Informations générales 2026 (zum Familienzuschlag)
>
> «Le droit aux subsides est étudié d'office si vous avez reçu votre décision fiscale pour l'année 2024. … Si vous n'êtes pas taxés pour 2024 avant décembre 2026 ou si vous n'obtenez pas de courrier de notre part après avoir été taxé pour 2024 dans les 30 jours suivant la taxation, nous vous prions de bien vouloir déposer une requête, qui devra nous parvenir avant le 31 décembre 2026.» — ECAS

**Entscheid:** Massgebend ist das **steuerbare** Einkommen (nach allen Steuerabzügen), nicht ein Rein- oder
Nettoeinkommen. Die App kennt nur das Nettoeinkommen; jeder Steuerabzug, den sie nicht kennt, hebt das
Einkommen. Bei Stufen von 1'000 Franken (Erwachsene 10–20 CHF/Monat je Stufe) und dem Ende für Erwachsene
bei 26'999 ergäbe das zu tiefe Beträge und «kein Anspruch», wo einer besteht. Darum zeigt die App für JU
**in jeder Lage** eine Orientierung mit dem neuen Grund `steuerbaresEinkommen` (PR #483). Modul,
Tabelle, Abzüge und Familienzuschlag sind gebaut und getestet (`src/config/ipvJura.js`), damit die Rechnung
steht, sobald Stebler Studios entscheidet, ob die App das steuerbare Einkommen der Veranlagung erfragt
(Produktentscheid; das bestehende Feld `taxableIncome` meint laut Steuerrechner den Wert der **Bundessteuer**,
nicht den kantonalen, und kein bestimmtes Jahr).

**Korrekturen zum Stand 16.09.:**
- ~~«Stufentabelle in 1'000er-Schritten des revenu déterminant (korrigiertes steuerbares Einkommen 2024) … abbildbar»~~ ⟨korrigiert 28.09.2026⟩ Tabelle bestätigt; **abbildbar nur mit dem steuerbaren Einkommen**, das die App nicht hat.
- Die Kinderspalte (100) gilt für «Enfants de moins de 18 ans révolus»; 16- und 17-Jährige **ohne Ausbildung** fallen in die Spalte «Mineurs de 16 à 18 ans» (45 → 10). Das stand oben nicht.
- Art. 1 al. 5 lit. a (5'000) gilt nur für «marié, veuf, divorcé ou séparé» ohne Kind — **nicht** für Ledige.
- Weg: Prüfung von Amtes wegen nach der Veranlagung 2024, sonst Gesuch bis 31.12.2026 — `noteKey` von «Antrag beim Service de l'action sociale» auf `ipv.noteAutoTaxData` korrigiert.
- 2027: am 28.09.2026 nicht publiziert (das Arrêté gilt nur für 2026).

#### Nachtrag nach der Fachprüfung #483 (28.09.2026, Verdikt «mergen»)

- **Riegel:** Nach dem Jahres-Riegel zeigt die App direkt den Jura-Grund — auch für Paare, ohne Geburtsdatum,
  mit Kind über 18 oder viel Vermögen. Vorher stand dort ein Eingabefeld «Geburtsdatum», nach dem trotzdem
  keine Zahl kam, und die Jura-Auskunft fehlte. Die Riegel stehen als `juRiegel` für den Tag, an dem die Zahl kommt.
- **Vermögen:** ECAS, «RPI 2026 – Premier critère d'éligibilité : seuil de fortune» (gelesen 28.09.2026):
  «La fortune entrant en considération peut correspondre aux titres, comptes bancaires, actions en bourse,
  actions et parts sociales non cotées …, soit les éléments figurant au chiffre 740 de la taxation fiscale
  jurassienne.» → `juRiegel` vergleicht nur Wertschriften + Bankguthaben, nicht Bargeld/Fahrzeuge; eigener
  Grund `vermoegenJU` (Text folgt, wenn der Riegel angeschlossen wird). Genau 150'000: Ordonnance «supérieure à»
  vs. ECAS «inférieure à» — benannt, der Code folgt der Ordonnance; Frage an die ECAS: `FRAGEN-AN-DIE-AEMTER.md` § 13 (auch «avant» vs. «au plus tard» beim 31.12.). Text `offenGrund.vermoegenJU` in 5 Sprachen angelegt.
- **Text** (5 Sprachen): Entscheid **oder Fragebogen** (gilt erst ausgefüllt und unterschrieben als Antrag,
  Ordonnance Art. 15 al. 2) · Gesuch muss **vor dem 31. Dezember eingetroffen** sein (ECAS «devra nous parvenir
  avant le 31 décembre»; Art. 22 al. 8 «au plus tard jusqu'au 31 décembre») · Berechnung auf der
  Vorjahres-Veranlagung bei tieferem Einkommen, bei Stellenverlust auch unterjährig (Art. 22 al. 1/2; ECAS
  «2025 sur demande en cas de baisse du revenu déterminant») · amtlich Veranlagte ausgeschlossen (Art. 13 lit. b).
- **Begründung korrigiert:** AG rechnet ebenfalls mit einer Steuergrösse nach Abzügen. Der Grund für «keine
  Zahl» ist die gemessene Lücke netto → steuerbar (rund 7'000–10'000, also 7–10 der 27 Erwachsenen-Stufen;
  bei Alleinerziehenden über 20), nicht «linear gegen Stufen».
- **Deckel** (Ordonnance Art. 20, höchstens die Jahresprämie) im Modulkopf für später benannt.


---

## Nachtrag 29.11.2026 — Werte 2027 für BE, BS, SH, GL, FR, GE, NE, JU

Alle Quellen am 29.11.2026 von diesem Rechner abgerufen (curl; PDF mit `pdftotext -layout`, JU-Scan am Seitenbild).
Die Blöcke unten sind die Belegkommentare, die mit den Werten 2027 in den Kantonsdateien eingetragen wurden
(Zweig `feat/werte-2027`), wörtlich übernommen — dort stehen sie direkt beim Wert. Gegengeprüft vom
swiss-precision-pruefer am 29.11.2026 (BE, BS, SH, GE ohne Befund; GL Fristtext ab 2027 korrigiert;
JU Vermögensgrenze 150 000 aus der geltenden Ordonnance Art. 7a, auf die Art. 1 al. 2 des Arrêté 2027 verweist).

### BE — `src/config/ipvBern.js`

```
// Prämienverbilligung (IPV) Kanton Bern — amtliche Stufentabelle, Jahre 2026 und 2027 (K31).
// Belege 2027 (abgerufen 29.11.2026, gelesen mit pdftotext -layout bzw. als JSON):
//   KKVV, BSG 842.111.1, «Zukünftige Version in Kraft ab: 01.01.2027 (Beschlussdatum:
//     28.10.2026)», https://www.belex.sites.be.ch/app/de/texts_of_law/842.111.1 (Text über
//     https://www.belex.sites.be.ch/api/de/texts_of_law/842.111.1/versions/3506/show_as_json).
//     Gegenüber der Fassung 01.12.2025 geändert: Art. 10a Abs. 1 lit. d «zwischen 25'001 und
//     36'000 Franken» (vorher 35'000), Art. 10a Abs. 3 «zwischen 36'001 und 50'000 Franken
//     * 33.50 30 28» (vorher 35'001–45'000), Art. 10d Abs. 1 «Kinder erhalten 80 Prozent der
//     Prämie verbilligt, wenn das massgebende jährliche Familieneinkommen 50'000 Franken nicht
//     übersteigt» (vorher 45'000). UNVERÄNDERT (Textvergleich beider Fassungen): Art. 9 Abs. 1
//     «17'000 Franken», Art. 9 Abs. 2 «fünf Prozent» und die Abzüge 13'000 / 9'750 / 2'200 /
//     15'000 …, die Monatsbeträge 221/147/107/67 · 196/132/96/60 · 183/123/89/56, Art. 7,
//     Art. 13 Abs. 2 lit. i (14'000) und lit. l (750'000).
//   ASV, «Berechnungsschema — Gültig ab 1. Januar 2027» (PDF, geändert 25.11.2026),
//     https://www.asv.dij.be.ch/content/dam/asv_dij/dokumente/de/pr%C3%A4mienverbilligung--informationen/Berechnungsschema%202027_de.pdf
//     Stufen «bis 9'000 / bis 17'000 / bis 25'000 / bis 36'000 / bis 50'000 Franken»,
//     Anspruchsgrenzen «nicht höher als Fr. 36'000» bzw. bei Familien «Fr. 50'000»,
//     Kinder bis 18 «124.65» (R1) · «110.90» (R2) · «104.00» (R3) — der Betrag aus Art. 10d.
//     Sozialabzüge und Vermögensfreibetrag wie 2026. Die R2-Liste führt neu «Clairval»;
//     Reutigen fehlt weiter (REGION_STRITTIG bleibt).
//   ASV, «Informationen zur Prämienverbilligung — Gültig ab 1. Januar 2027» (PDF, erstellt
//     18.11.2026), https://www.asv.dij.be.ch/content/dam/asv_dij/dokumente/de/pr%C3%A4mienverbilligung--informationen/Informationsblatt%202027_de.pdf
//     — «Bruttovermögen von mehr als Fr. 750'000» und «korrigiertes Reineinkommen … weniger als
//     Fr. 14'000» weiterhin Antragsfälle; Konkubinat mit gemeinsamem Kind wie Ehepaar.
// Werte 2027 (Belege 2027 oben). Geändert haben nur die oberen Stufengrenzen, die
// Anspruchsgrenzen und der Kinderbetrag; alles Übrige bestätigen KKVV 2027 und Schema 2027.
  // Schema 2027: «bis 9'000 / bis 17'000 / bis 25'000 / bis 36'000 / bis 50'000 Franken».
  // Schema 2027 «nicht höher als Fr. 36'000» / Familien «nicht höher als Fr. 50'000»;
  // KKVV 2027 Art. 10a Abs. 1 lit. d und Abs. 3, Art. 10d Abs. 1.
  // Schema 2027, «Kinder bis 18 Jahre»: 124.65 / 110.90 / 104.00.
// Werte je Anspruchsjahr, gewählt nach dem Kalenderjahr (Muster wie IPV_SZ_JAHRE). Fehlt ein
// Jahr, rechnet die App nicht — für 2028 erst eintragen, wenn KKVV und Schema publiziert sind.
// `werte`: Datensatz des Anspruchsjahres (Vorgabe 2026).
  // Anspruchsjahr = laufendes Kalenderjahr (beWerte). 2027 ist seit 29.11.2026 eingetragen
  // (KKVV 2027, Schema 2027). Für ein Jahr ohne Eintrag lieber keine Zahl als eine aus
  // veralteten Stufen — die KKVV wird jährlich angepasst.
  // Zweite Sicherung, falls je ein Datensatz eines vergangenen Jahres hereingereicht wird.
```

### BS — `src/config/ipvBaselStadt.js`

```
// Prämienverbilligung (IPV) Kanton Basel-Stadt — amtliche Stufentabelle, Jahre 2026 und 2027 (K31).
//       ⟨überholt 29.11.2026, siehe [6]: Version 7120 trägt den Anhang 2 für 2027.⟩
//   [6] KVO (SG 834.410), Version 7120 «Zukünftige Version in Kraft ab: 01.01.2027
//       (Beschlussdatum: 03.11.2026)», «Stand 1. Januar 2027», gelesen 29.11.2026:
//       https://www.gesetzessammlung.bs.ch/api/de/versions/7120/pdf_file (Anhänge:
//       https://www.gesetzessammlung.bs.ch/api/de/versions/7120/annexes; Gegenprobe
//       versions/9999999/pdf_file → HTTP 404). Anhang 2 (Anhang zu § 22 Abs. 2) «Fassung vom
//       3. November 2026 (KB 07.11.2026)», Änderungstabelle «03.11.2026 01.01.2027 Anhang 2 Inhalt
//       geändert». T 1 (Leistungsgrenzen) unverändert gegenüber 2026, T 3/T 4 neu. § 21 und § 22
//       Abs. 1/2 im Wortlaut wie [1] (Fr. 4'000 je weitere Person ab neun Personen).
//   [7] ASB, «Einkommensgruppen, -grenzen und IPV-Beiträge ab 1. Januar 2027 (Gemäss Beschluss des
//       Regierungsrates vom 3. November 2026)», PDF erstellt 17.11.2026, geändert 24.11.2026, gelesen
//       29.11.2026: https://media.bs.ch/original_file/76833565c8a5354a120f59538e2a9ec4226b731a/pv-beitragstabelle-berechnungsbeispiel-2027.pdf
//       — Tabelle deckt sich Zahl für Zahl mit [6] (auch Gruppe 09, T 4 Erwachsene: 249 in beiden),
//       Berechnungsbeispiel 2027 (62'000, 4 PH → Gruppe 5; 2 × 339 / 256 / 130, mit AVM 2 × 369 /
//       262 / 136) — der Prüfstein der Tests 2027. Dazu ASB, «Merkblatt Prämienverbilligung (Ausgabe
//       01.2027)», https://media.bs.ch/original_file/7fcd72fdd2d66327ced88ad069da42d22003beb3/pv-merkblatt-2027.pdf.
//   SoHaG [2] und SoHaV [3] (Vermögensanteil, Freibeträge, hypothetisches Einkommen) gelten 2027
//   unverändert: am 29.11.2026 über die API (texts_of_law/890.700 und 890.710) je aktuelle Version
//   6622 bzw. 5476 ohne Enddatum und ohne künftige Version.
// Werte 2027, wörtlich aus [6] Anhang 2 (Fassung vom 3. November 2026), gegengeprüft an [7].
// T 1 (`grenzen`) ist in [6] Zahl für Zahl dieselbe wie 2026 (auch hier «85.000» in Gruppe 16, 4 PH;
// [7] druckt 85'000) — darum übernommen. Vermögen und hypothetisches Einkommen stehen in der SoHaV
// [3], die 2027 unverändert gilt (siehe Kopf).
  // T 3, Gruppe 01–22. Fussnote b (Kinder ab Gruppe 05): «mind. 80 % der Richtprämie», Fussnote c
  // (junge Erwachsene ab Gruppe 07): «mind. 50 % der Richtprämie».
  // T 4 — besondere Versicherungsform. Gruppe 22 wie 2026 mit eigenem Muster (Erwachsene 27, junge
  // Erwachsene und Kinder wie T 3: 237 / 130).
// Werte je Anspruchsjahr, gewählt nach dem Kalenderjahr (Muster wie IPV_SZ_JAHRE). Fehlt ein Jahr,
// rechnet die App nicht — der Jahres-Riegel. Für 2028: erst eintragen, wenn der Regierungsrat den
// Anhang 2 beschlossen hat.
// `werte`: Datensatz des Anspruchsjahres (Vorgabe 2026).
// `werte`: Datensatz des Anspruchsjahres (Vorgabe 2026, wie das Beispiel [4]; 2027: IPV_BS_2027, Beispiel [7]).
  // Die Beiträge legt der Regierungsrat jährlich fest (KVO Anhang 2). Anspruchsjahr = laufendes
  // Kalenderjahr (bsWerte); 2027 ist seit 29.11.2026 eingetragen ([6], [7]). Für ein Jahr ohne
  // Eintrag keine Zahl.
  // Zweite Sicherung, falls je ein Datensatz eines vergangenen Jahres hereingereicht wird.
```

### SH — `src/config/ipvSchaffhausen.js`

```
// Prämienverbilligung (IPV) Kanton Schaffhausen — amtliches Selbstbehalt-Modell, Jahre 2026 und 2027 (K31).
//   [6] Verordnung über den Vollzug des Krankenversicherungsgesetzes (SHR 832.111), Version 2153
//       «Zukünftige Version in Kraft ab: 01.01.2027 (Beschlussdatum: 24.11.2026)», «Stand 1. Januar
//       2027», gelesen 29.11.2026: https://rechtsbuch.sh.ch/api/de/versions/2153/pdf_file (Eintrag
//       https://rechtsbuch.sh.ch/api/de/texts_of_law/832.111). Anhang 1 «Durchführung der
//       Prämienverbilligung im Jahre 2027», Änderungstabelle «24.11.2026 01.01.2027 … 2026-31»:
//       § A1-1 Richtprämien 2027 · § A1-1 Abs. 3 Steuerfaktoren «im Januar 2027» · § A1-2
//       Versand-Grenzwerte 2027 · § A1-3 Fristen 2027.
//   Für 2027 unverändert, je am 29.11.2026 nachgesehen: das Dekret [1] (SHR 832.110, aktuelle
//   Version 1927 in Kraft seit 01.01.2025, ohne Enddatum, keine künftige Version) mit Selbstbehalt,
//   Deckel, Mindestbetrag, Grundabzug und Vermögenszuschlag; das Steuergesetz [3]: Art. 37 Abs. 1
//   lit. d und Art. 48 Abs. 1 stehen in Version 2078 (2026) und der künftigen Version 2079 (in Kraft
//   ab 01.01.2027, Beschluss 15.12.2025) wortgleich, und Art. 240 Abs. 2 lässt lit. d «für die
//   Steuerperioden 2022 bis 2029» gelten — für die Steuerwerte 2025 (zweites Vorjahr von 2027) also
//   dieselben Ansätze. Das Merkblatt der SVA [4] ist am 29.11.2026 noch das für 2026 (nicht verwendet).
// Werte 2027, wörtlich aus [6] Anhang 1; alles Übrige unverändert aus [1] und [3] (siehe Kopf).
  // § A1-1 Abs. 1/2 [6]. e = «Personen der Jahrgänge 2001 und älter», j = «Personen der Jahrgänge
  // 2002 – 2008», k = «Kinder (Jahrgänge 2009 und jünger)».
  // § A1-3 Abs. 1 [6]: «ordentliche Frist zur Einreichung der Anträge: 30. April 2027», «letzte
  // Nachfrist bei wichtigen Gründen gemäss § 15 Abs. 2: 15. Juni 2027».
// Werte je Anspruchsjahr, gewählt nach dem Kalenderjahr (Muster wie IPV_SZ_JAHRE). Fehlt ein Jahr,
// rechnet die App nicht — der Jahres-Riegel. Für 2028: erst eintragen, wenn der Anhang 1 für 2028
// beschlossen ist.
// `werte`: Datensatz des Anspruchsjahres (Vorgabe 2026).
// `werte`: Datensatz des Anspruchsjahres (Vorgabe 2026).
  // Der Anhang wird jährlich neu beschlossen (für 2026 am 18.11.2025, für 2027 am 24.11.2026 [6]).
  // Anspruchsjahr = laufendes Kalenderjahr (shWerte); für ein Jahr ohne Eintrag lieber keine Zahl
  // als eine aus veralteten Sätzen.
  // Zweite Sicherung, falls je ein Datensatz eines vergangenen Jahres hereingereicht wird.
  // § A1-1 [2]: «Personen der Jahrgänge 2000 und älter» sind 2026 Erwachsene ([6]: 2027 «2001 und älter») — erwachsen ist,
```

### GL — `src/config/ipvGlarus.js`

```
// Prämienverbilligung (IPV) Kanton Glarus — Richtprämie minus Selbstbehalt in Stufen, Jahre 2026 und 2027 (K31).
// Belege für 2027 (an der Quelle gelesen 29.11.2026, curl von diesem Rechner; Dokumente über den Online-Schalter
// gl.ch, Ordner «Steuerverwaltung / IPV Prämienverbilligung / 2027»,
// https://www.gl.ch/verwaltung/finanzen-und-gesundheit/online-schalter.html/511/opendcategory/4655):
//   [8] Fachstelle IPV, «Richtprämien für die Berechnung der Prämienverbilligung 2027», «8750 Glarus,
//       18. Oktober 2026» (PDF erstellt 03.11.2026),
//       https://www.gl.ch/public/upload/assets/67760/03%20Richtpr%C3%A4mien%202027.pdf:
//       «a. für Erwachsene (über 25 Jahre): 5’579 Fr. b. für junge Erwachsene (18–25 Jahre): 4’029 Fr.
//       c. für Kinder: 1’560 Fr.»
//   [9] Fachstelle IPV, «Erläuterungen und Berechnungsbeispiele zur IPV 2027 — Gültig für das Jahr 2027» (PDF
//       erstellt 03.11.2026), https://www.gl.ch/public/upload/assets/67755/04%20Erl%C3%A4uterungen%20und%20Berechnungsbeispiele%202027.pdf:
//       «für das Jahr 2027 folgende Selbstbehalte» — dieselben sechs Stufen 9 %–14 % wie [2] Art. 1; Richtprämien
//       wie [8]; anrechenbares Einkommen mit «10% des steuerbaren Vermögen», «Abzüge für Kinder bis 18 Jahre
//       5000 pro Kind», bezahlte Alimente, «definitiven Steuerveranlagung 2025»; Grenzbetrag «CHF 85'000.00»,
//       Kinder «mindestens 80 Prozent der Richtprämie». Zwei amtliche Beispiele, Prüfstein der Tests 2027:
//       Alleinstehend 35'000, 9 % → 5'579 − 3'150 = 2'429; Eltern mit 2 Kindern 65'000, 12 % → 14'278 − 7'800 = 6'478.
//   [10] Fachstelle IPV, «Merkblatt für das Jahr 2027» (PDF erstellt 03.11.2026),
//       https://www.gl.ch/public/upload/assets/67759/02%20Merkblatt%20IPV%202027.pdf: Antrag «bis spätestens am
//       31. Januar 2027»; «Die IPV muss dieses Jahr neu beantragt werden. Ab 2028 erhalten berechtigte Personen
//       die IPV automatisch.»; «am 1. Januar 2027 im Kanton Glarus gemeldet»; Steuerveranlagung 2025.
//   [11] Steuergesetz GL, GS VI C/1/1, Version 2516 «Version in Kraft von: 01.01.2025 bis: 31.12.2025
//       (Beschlussdatum: 01.10.2024)» (https://gesetze.gl.ch/api/de/versions/2516/pdf_file_with_annexes), Art. 45
//       Abs. 1: «77 300 Franken für alleinstehende Steuerpflichtige» · «154 600 Franken für … Steuerpflichtige, die
//       allein mit Kindern … zusammenleben» · «25 800 Franken für jedes minderjährige … Kind» — Steuerperiode 2025
//       = Bemessungsjahr 2027.
//   Gesetzessammlung (API gesetze.gl.ch, 29.11.2026): EG KVG [1] Version 2683 «Stand 1. Januar 2027» ändert nur
//   Art. 1 Abs. 1 und hebt Art. 27 auf (Landsgemeinde 03.05.2026, SBE 2026 45) — die IPV-Artikel 10–17 sind
//   wortgleich mit Version 2376. PVV [2] (Version 2130) und VV PV [3] (Version 2133) haben keine künftige
//   Version: Art. 1–4 PVV und Art. 6, 9 Abs. 3, 10 VV PV gelten 2027 unverändert.
//
// Ab 2027 auch IPV_GL_2027 (unten); welches Jahr gilt, entscheidet glWerte() nach dem Kalenderjahr.
// Werte 2027, wörtlich aus [8]–[11]. Selbstbehalte, Vermögensanteil, Kinderabzug, Kindergarantie und
// Grenzbetrag nennt [9] ausdrücklich für 2027; der Mindestbetrag je Person ([3] Art. 9 Abs. 3) und die Frist
// ([3] Art. 6 Abs. 1, [10]) gelten unverändert (VV PV ohne künftige Version).
  // [8] Ziff. 1 lit. a–c; [9] «Richtprämien 2027».
  // [11] Art. 45 Abs. 1 Ziff. 1–3 (Stand 01.01.2025 — Steuerperiode 2025, vgl. [9] «Steuerveranlagung 2025»).
// Werte je Anspruchsjahr, gewählt nach dem Kalenderjahr (Muster wie IPV_SZ_JAHRE). Fehlt ein Jahr, rechnet die
// App nicht — der Jahres-Riegel. 2028: [10] kündigt den Automatismus an (Landsgemeinde 03.05.2026, EG KVG
// Version 2686) — dann neu prüfen, nicht einfach fortschreiben.
// 2027 dasselbe Bild: [9] 65'000, zwei Kinder → 6'478 passt nur zu (a); nach (b) wären es 7'558.
// `werte`: Datensatz des Anspruchsjahres (Vorgabe 2026, wie die Beispiele [5]).
  // Anspruchsjahr = laufendes Kalenderjahr (glWerte). 2027 seit 29.11.2026 eingetragen ([8]–[11]); für ein
  // Jahr ohne Eintrag keine Zahl.
  // Zweite Sicherung, falls je ein Datensatz eines vergangenen Jahres hereingereicht wird.
```

### FR — `src/config/ipvFreiburg.js`

```
// Prämienverbilligung (IPV) Kanton Freiburg — amtliches Stufenmodell, Jahre 2026 und 2027 (K31).
//   [6] ECAS, «Mémento concernant la réduction des primes d'assurance-maladie 2027» (6 S., PDF erstellt
//       20.11.2026, Fusszeile weiter «06.2023/ECAS»), verlinkt als «Mémento 2027» auf
//       https://www.ecasfr.ch/fr/Assurances/Reduction-des-primes-d-assurance-maladie/Reduction-des-primes-d-assurance-maladie.html,
//       Datei https://assets.caisseavsfr.ch/Htdocs/Files/v/4f6bfbf50f1010b816ac65b074846a93413131691801f20d6a7859c42570fc87.pdf/memento_rpi_f_2027.pdf
//       (gelesen 29.11.2026, curl von diesem Rechner). Ziff. 8.1: «La prime moyenne 2027 est fixée comme il suit
//       … région 1 (district de la Sarine) : CHF 596.-- par mois pour un adulte, CHF 436.-- … jeune adulte âgé
//       de 19 à 25 ans et CHF 142.-- … enfant» · «région 2 (districts de la Broye, de la Glâne, de la Gruyère,
//       du Lac, de la Singine et de la Veveyse) : CHF 547.-- … CHF 403.-- … CHF 130.--». Alles Übrige ist
//       zeichengleich mit [3] (Textvergleich 29.11.2026): Grenzen-Tabelle Ziff. 1 (37'000 / 57'400 … / 65'000 …),
//       x − 2 Jahre, 5 % der fortune imposable, Ausschluss 150'000 / 250'000, Frist «au plus tard le 31 août»,
//       Kinder mindestens 80 %, Beispiel Ziff. 8 (33.33 % → 35.71 %), Stufentabelle Ziff. 12.1 (60 Stufen).
//       ⚠️ Ziff. 8 beginnt 2027 mit «Pour 2025, la réduction est calculée …» (2026: «Pour 2026») — ein
//       Übertragungsfehler im Satz über die Methode; die Prämien selbst stehen eindeutig unter «La prime moyenne
//       2027». Die ORP [1] hat am 29.11.2026 keine künftige Version (BDLF-API: aktuell «en vigueur depuis le
//       01.01.2024», keine future_versions), die LALAMal [2] ebenso nicht — Art. 2–7a und Annexe 1 gelten 2027.
//       Gegenprobe gegen die EDI-Durchschnittsprämien 2027 (wie [5] für 2026): nicht gemacht.
// Ab 2027 auch IPV_FR_2027 (unten); welches Jahr gilt, entscheidet frWerte() nach dem Kalenderjahr.
// Werte 2027 aus [6]. Geändert haben nur die Durchschnittsprämien; Grenzen, Ausschluss, Vermögensanteil,
// Kindersatz, Stufen und Frist nennt [6] für 2027 wortgleich (siehe Kopf).
  // [6] Ziff. 8.1 «La prime moyenne 2027»: Region 1 596 / 436 / 142, Region 2 547 / 403 / 130 im Monat
  // (2026: 569 / 415 / 136 und 524 / 386 / 124).
// Werte je Anspruchsjahr, gewählt nach dem Kalenderjahr (Muster wie IPV_SZ_JAHRE). Fehlt ein Jahr, rechnet die
// App nicht — der Jahres-Riegel. Für 2028 also wieder: erst eintragen, wenn die ECAS das Mémento publiziert hat.
// Liefert Jahresbeträge in CHF, ungerundet. `werte`: Datensatz des Anspruchsjahres (Vorgabe 2026).
  // Die Durchschnittsprämien ändern jährlich ([3] Ziff. 8.1). Anspruchsjahr = laufendes Kalenderjahr
  // (frWerte); 2027 seit 29.11.2026 eingetragen ([6]). Für ein Jahr ohne Eintrag keine Zahl.
  // Zweite Sicherung, falls je ein Datensatz eines vergangenen Jahres hereingereicht wird.
```

### GE — `src/config/ipvGenf.js`

```
// Prämienverbilligung (IPV) Kanton Genf — «subsides d'assurance-maladie», Jahre 2026 und 2027 (K31).
// Belege ANSPRUCHSJAHR 2027 (an der Quelle gelesen 29.11.2026, Downloads mit curl, PDFs mit pdftotext -layout):
//   [11] «Barèmes et catégories 2027 pour les subsides d'assurance-maladie», Département de la cohésion sociale,
//        Service de l'assurance maladie, Date de publication 26 octobre 2026,
//        https://www.ge.ch/document/baremes-categories-2027-subsides-assurance-maladie — PDF
//        https://www.ge.ch/document/45327/telecharger («BAREME_2027_INTERNET - Indexé.xlsx», erstellt 28.10.2026,
//        eine Seite, Textlayer). «Catégorie des subsides 2027»: Adulte 363 / 306 / 250 / 204 / 170 / 125 / 91 / 57 ·
//        Jeune Adulte 242 (Gruppen 1–8) / 111 (Gruppe 9) · Enfant 137 (Gruppen 1–8) / 69 (Gruppe 9). Die Grenzen
//        («Barème 2027 pour personnes seules avec ou sans charges légales», «… pour un couple …») sind Zelle für Zelle
//        dieselben wie 2026 [1] (maschinell verglichen); Gruppe 9 bis 151'000 / 157'000 / 163'000 / 169'000.
//   [12] «Communiqué hebdomadaire du Conseil d'Etat du 18 novembre 2026», «Indexation des subsides d'assurance-
//        maladie pour 2027», https://www.ge.ch/document/45433/telecharger: «pour les adultes: 13,2% · pour les jeunes
//        adultes: 10,4% · pour les enfants mineurs: 14,9%», Basis «prime moyenne 2024», «arrondis au franc supérieur»,
//        Tabelle 320 → 363 … 50 → 57, Gruppe 9 100 → 111 (jeunes adultes) und 60 → 69 (enfants mineurs). Der
//        Kinderbetrag der Gruppen 1–8 (137) steht nur im Barème [11] (Art. 22 Abs. 2 lit. a [2], keine Indexierung).
//   [13] ge.ch, «Demander un subside d'assurance-maladie 2027» (https://www.ge.ch/demander-subside-assurance-maladie-2027,
//        Dernière mise à jour 26 octobre 2026) mit den Unterseiten «Jeunes adultes (naissance entre 2002 et 2008)»
//        (27.10.2026), «Revenus 2025 (RDU 2027) particulièrement bas» (26.10.2026: «Personne seule 15'000 francs ·
//        … avec 1 enfant 18'000 … 4 enfants 27'000 · Couple seul sans enfant 20'000 …», «avant le 30 novembre 2027»)
//        und «Revenu brut sup. à 200'000 ou fortune brute sup. à 250'000» (26.10.2026: «Revenu déterminant 2027 =
//        (revenu brut 2025 * 0.95) + (fortune brute 2025 /15)», «avant le 30 novembre 2027»). Grundlage 2027 ist
//        also der RDU aus dem Jahr 2025 (Abstand 2, wie 2026).
//   Unverändertes Dauerrecht (nicht jährlich festgesetzt): LaLAMal [2], RaLAMal [3], LRDU [4] (1/15 des Vermögens),
//   LIPP Art. 29 Abs. 2 [7] (Berufskosten-Pauschale).
//
// Werte 2027 aus [11]–[13]. Geändert haben nur die Beträge und die Jahrgänge der jungen Erwachsenen;
// Grenzen, Gruppe 9, Untergrenzen, Vermögensgrenze und Frist nennen [11]/[13] für 2027 unverändert.
  // [11] «Catégorie des subsides 2027», Zeile «Adulte», Gruppen 1–8 (= [12], Gesetzesbetrag × 1,132, aufgerundet).
  // [12]: «pour les adultes: 13,2% · pour les jeunes adultes: 10,4% · pour les enfants mineurs: 14,9%».
  // [11] Zeile «Enfant»: 137 in den Gruppen 1–8, 69 in Gruppe 9 (= [12]: 60 × 1,149 = 68.94 → 69).
  // [11] Zeile «Jeune Adulte»: 242 / 111; [13]: «personnes adultes nées entre 2002 et 2008». NICHT gebaut.
// Werte je Anspruchsjahr, gewählt nach dem Kalenderjahr (Muster wie IPV_SZ_JAHRE). Fehlt ein Jahr, rechnet die
// App nicht — der Jahres-Riegel. Für 2028 also wieder: erst eintragen, wenn Barème und Arrêté publiziert sind.
// `werte`: Datensatz des Anspruchsjahres (Vorgabe 2026).
  // Das Barème gilt je Anspruchsjahr (Indexierung per Arrêté, Art. 9B [3]). Anspruchsjahr = laufendes
  // Kalenderjahr (geWerte); 2027 ist seit 29.11.2026 eingetragen ([11]–[13]). Für ein Jahr ohne Eintrag lieber
  // keine Zahl als eine aus den alten Beträgen.
  // Zweite Sicherung, falls je ein Datensatz eines vergangenen Jahres hereingereicht wird.
```

### NE — `src/config/ipvNeuchatel.js`

```
// Prämienverbilligung (IPV) Kanton Neuenburg — Klassen S1–S15, Jahre 2026 und 2027 (K31).
// Belege ANSPRUCHSJAHR 2027 (an der Quelle gelesen 29.11.2026, Downloads mit curl, PDFs mit pdftotext -layout):
//   [8] Arrêté fixant les normes de classification et le montant des subsides en matière d'assurance-maladie
//       obligatoire des soins pour l'année 2027, Conseil d'État, «Neuchâtel, le 11 novembre 2026», in Kraft
//       1.1.2027 (Art. 26), hebt das Arrêté 2026 [1] auf (Art. 25). PDF https://www.ne.ch/sites/default/files/2026-11/ACE_Subsides_2027.pdf
//       (erstellt 11.11.2026, 13 S., Textlayer). Art. 1 (Steuerveranlagung 2026) · Art. 3 («égal ou inférieur»)
//       · Art. 5 (Kind 0–18) · Art. 7 (erwachsen ab Kalenderjahr der 26) · Art. 11 al. 1 («Subsides mensuels LAMal
//       2027», Spalte «Adultes (dès 26 ans)» S1–S15: 639 / 607 / 542 / 478 / 413 / 349 / 291 / 233 / 182 / 125 /
//       105 / 92 / 79 / 67 / 54; Spalte «Enfants (jusqu'à 18 ans)»: 166 in allen Klassen) · Art. 11 al. 2
//       (Kürzung bei Wahlfranchise) · Art. 12 al. 1 lit. b (30 %, 4'000 / 2'000, höchstens 10'000) · Art. 16
//       (15'000 + 3'000 je Kind) · Annexe «Pour un adulte seul avec et sans enfants» (Grenzen 0–10 Kinder,
//       Zelle für Zelle dieselben wie 2026).
//   [9] OCAB, «Règles et normes pour la fixation des subsides d'assurance-maladie 2027», Date de publication
//       12 novembre 2026, Version 02, https://www.ne.ch/sites/default/files/2026-11/OCAB_R%C3%A8gles_et_normes_subsides_2027.pdf
//       — dieselben Grenzen und Beträge wie [8]; Ziff. 2: «Les montants maximums des subsides pour l'année 2027
//       incluent ceux définis dans l'Arrêté du Conseil d'État du 11 novembre 2026»; Rechenbeispiel Wahlfranchise
//       mit «un subside mensuel de CHF 478.-» (= S4 Erwachsene).
//   [10] ne.ch, «Subsides assurance-maladie (LAMal) 2027 : Classifications et montants selon le revenu
//       déterminant» (gelesen 29.11.2026) — dieselben Beträge wie [8].
//   [11] Rapport du Conseil d'État au Grand Conseil 26.016 vom 6. Juli 2026, Projet de décret «relatif à
//       l'augmentation du financement des subsides … pour l'année 2027», Art. 2: «Lors de la fixation des subsides
//       … pour l'année 2027, le Conseil d'État veille à maintenir l'intensité de l'aide» — 2027 gibt es also KEINEN
//       eigenen ausserordentlichen Subside wie [2]; die Erhöhung steckt in den Beträgen des Arrêté [8] selbst
//       (so auch [9] Ziff. 2). Darum 2027: `erwachseneZuschlag` überall 0. Der Décret 2026 [2] gilt nur «pour les
//       mois de janvier à décembre 2026» (Art. 3 al. 1 [2]).
//
// Werte 2027 aus [8]–[11]. Geändert haben die Beträge, das Basisjahr und der Zuschlag (2027 im Arrêté selbst);
// Grenzen, Vermögensanteil und -abzüge, Mindesteinkommen und ordentliche Franchise nennt [8] unverändert.
  // [8] Art. 1: «sur la base des données disponibles résultant de leur taxation fiscale 2026».
  // [8] Art. 11 al. 1, Spalte «Adultes (dès 26 ans)», S1 … S15, CHF im Monat.
  // Kein ausserordentlicher Subside 2027 neben dem Arrêté ([9] Ziff. 2, [11]).
  // [8] Art. 11 al. 1, Spalte «Enfants (jusqu'à 18 ans)»: 166 in allen Klassen S1–S15 («104%» von 160).
  // Annexe [8] «Pour un adulte seul avec et sans enfants», 0–10 Kinder — dieselben Zahlen wie 2026.
  // [8] Art. 12 al. 1 lit. b: «trente pour cent … après déduction de 4'000 francs pour une personne seule …
  // et 2'000 francs par enfant mineur à charge, mais, par UER, au maximum 10'000 francs».
  // [8] Art. 16 al. 1/3: «inférieur à 15'000 francs pour une personne seule», «augmentée de 3'000 francs par
  // enfant mineur à charge».
  // [8] Art. 11 al. 1: «pour la franchise annuelle au sens de l'article 103, alinéa 1 de l'ordonnance sur
  // l'assurance-maladie» — die ordentliche Franchise (300).
// Werte je Anspruchsjahr, gewählt nach dem Kalenderjahr (Muster wie IPV_SZ_JAHRE). Fehlt ein Jahr, rechnet die
// App nicht — der Jahres-Riegel. Für 2028 also wieder: erst eintragen, wenn das Arrêté 2028 publiziert ist.
// `werte`: Datensatz des Anspruchsjahres (Vorgabe 2026).
  // [2] gilt nur für 2026. Anspruchsjahr = laufendes Kalenderjahr (neWerte); 2027 ist seit 29.11.2026
  // eingetragen ([8]–[11]). Für ein Jahr ohne Eintrag lieber keine Zahl.
  // Zweite Sicherung, falls je ein Datensatz eines vergangenen Jahres hereingereicht wird.
```

### JU — `src/config/ipvJura.js`

```
// Prämienverbilligung (IPV) Kanton Jura — Stufentabelle, Jahre 2026 und 2027 (K31).
// Belege ANSPRUCHSJAHR 2027 (an der Quelle gelesen 29.11.2026, Downloads mit curl):
//   [4] Arrêté concernant la réduction des primes dans l'assurance-maladie pour l'année 2027 (832.115.1),
//       du 20 octobre 2026, Gouvernement de la République et Canton du Jura, «entre en vigueur le 1er janvier
//       2027 et déploie ses effets jusqu'au 31 décembre 2027» (Art. 5), mit Annexe (Tabelle) und Supplément
//       famille. PDF der ECAS https://www.ecasjura.ch/Htdocs/Files/v/541cd94ec24dffb7fc02171685bae264d91cd58fd7914cfc04fa4371e612e6cb.pdf/Arrete-2027-avec-annexes.pdf
//       (5 S., Scan; Textlayer nur OCR und in der Tabelle unbrauchbar — die Tabelle Annexe 1 und der Supplément
//       famille sind AM SEITENBILD gelesen, Seiten 4 und 5). Art. 1 al. 1: «le revenu imposable taxé
//       définitivement pour l'année fiscale 2025» · al. 5: Abzüge 5'000 / 10'000 / 4'000 / 6'000 · al. 6: «majoré
//       de 5 % de la fortune imposable (chiffre 890)» · al. 7 (neu gegenüber der Funktion `juMassgebend`): «majoré de
//       la déduction fiscale pour couple marié (chiffre 680)» — betrifft nur Ehepaare, die die App nicht rechnet ·
//       Art. 2 al. 2: Höchstbeträge 225 / 160 / 204 / 45 / 108 · Annexe 1: Erwachsene, junge Erwachsene und
//       Minderjährige ohne Ausbildung Stufe für Stufe wie 2026, junge Erwachsene in Ausbildung 204 und Kinder 108
//       bis «52'999», Erwachsene ab «27'000» 0.00 · Supplément famille: 330 bis 2'999, dann 315 … 15 bis 17'999.
//   [5] ECAS / Gouvernement, «Communiqué de presse — Subsides des primes de l'assurance-maladie dans le canton du
//       Jura pour 2027», Delémont, 23 octobre 2026, https://www.ecasjura.ch/Htdocs/Files/v/100990bdc13a5d5503edd05e1c52b4587c3fe1cd6766fce668997e695f6c146a.pdf/Communique-de-presse-RPI-2027.pdf
//       — «26 999 francs pour les adultes et 52 999 francs pour le subside des enfants», «Le supplément maximal
//       accordé par parent passera de 300 à 330 francs», «108 francs par mois pour les enfants (100 francs en
//       2026)», «204 francs … (196 francs en 2026)», Grundlage «RDU selon décision de taxation 2025», Gesuch
//       «jusqu'au 31 décembre 2027».
//   Vermögensgrenze 2027: Art. 1 al. 2 [4] verweist für die «fortune déterminante» weiter auf Art. 7a der
//   Ordonnance [2]; den Betrag (150'000) setzt die Ordonnance, nicht das Arrêté. Die ECAS verlinkt am 29.11.2026
//   keine neuere Fassung als «valable dès 01.01.2026» — ÜBERNOMMEN aus dem Dauerrecht, nicht aus einer Quelle 2027.
//
// Werte 2027 aus [4]/[5]. Geändert haben das Basisjahr, Kinder (108), junge Erwachsene in Ausbildung (204) und
// der Familienzuschlag; die übrigen Spalten der Annexe 1 sind Stufe für Stufe dieselben wie 2026 (am Seitenbild
// verglichen), ebenso die Abzüge (Art. 1 al. 5 [4]) und die 5 % des Vermögens (al. 6).
  // Art. 1 al. 1 [4]: «le revenu imposable taxé définitivement pour l'année fiscale 2025».
  // Annexe 1 [4], Spalte «Adultes», «inférieur à 0» und Stufen 0 … 26 (Stufe 0 = «de 0 à 999»).
  // Annexe 1 [4], «Adultes de moins de 25 ans révolus».
  // Art. 2 al. 2 lit. c [4] und Annexe 1: «… en formation» 204 bis 52'999.
  // Annexe 1 [4], «Mineurs de 16 à 18 ans qui ne suivent pas de formation».
  // Art. 2 al. 2 lit. e [4] und Annexe 1: «Enfants de moins de 18 ans révolus» 108 bis 52'999.
  // Annexe 1 [4]: Erwachsene bis «de 26'000 à 26'999», Kinder bis «de 52'000 à 52'999»; [5] «26 999» / «52 999».
  // Supplément famille [4], Stufen 0 … 17 («de 0 à 999» … «de 17'000 à 17'999»; «inférieur à 0» wie Stufe 0).
  // Art. 1 al. 5 [4].
  // Art. 1 al. 6 [4]: «majoré de 5 % de la fortune imposable (chiffre 890)».
  // Ordonnance Art. 7a [2] (Dauerrecht, siehe Kopf) — kein Betrag in [4]/[5].
// Werte je Anspruchsjahr, gewählt nach dem Kalenderjahr (Muster wie IPV_SZ_JAHRE). Fehlt ein Jahr, zeigt die App
// den Jahres-Grund. Für 2028 also wieder: erst eintragen, wenn das Arrêté 2028 publiziert ist.
  // Art. 5 [1]: gilt «jusqu'au 31 décembre 2026»; Art. 5 [4]: 2027 «jusqu'au 31 décembre 2027». Anspruchsjahr
  // = laufendes Kalenderjahr (juWerte); 2027 seit 29.11.2026 eingetragen. Ohne Eintrag der Jahres-Grund.
```

---

## Nachtrag 28.12.2026 — Werte 2027 für NW, SG, AI, AR, TG

Alle Quellen am 28.12.2026 von diesem Rechner abgerufen (`curl`, PDF mit `pdftotext -layout`). Die Erlasse 2027 wurden
im Volltext gegen die Fassung 2026 verglichen, damit auch geänderte Regeln auffallen, nicht nur Zahlen. Code: Tabellen
`IPV_<KT>_JAHRE` nach dem Muster SH. Am 31.12.2026 gilt der Datensatz 2026, am 01.01.2027 der Datensatz 2027, ab 2028
wieder der Jahres-Riegel (je ein Test).

### NW — `src/config/ipvNidwalden.js`

Quelle: NG 742.111, Version 1551, «Zukünftige Version in Kraft ab: 01.01.2027 (Beschlussdatum: 07.12.2026)», 2026-042 —
<https://gesetze.nw.ch/api/de/versions/1551/pdf_file>.

> § 1 Abs. 1 «Der Selbstbehalt für das Jahr 2027 beträgt 10 Prozent.» Abs. 2 «… Anteil des anrechenbaren Reinvermögens
> beträgt 20 Prozent.» · § 2 Abs. 2 «Die Richtprämien für die übrigen Personen betragen für Erwachsene Fr. 5'544.–, für
> junge Erwachsene Fr. 3'912.– und für Kinder Fr. 1'260.–.» · § 3 «… ist die Steuerperiode 2025 massgebend» · § 5
> «Beträge unter Fr. 100.– sind von der Auszahlung ausgeschlossen.»

Nicht verwechseln: § 2 Abs. 1 (6'216 / 4'452 / 1'452) gilt für EL-Beziehende. kKVG (NG 742.1, Version 1409) ohne künftige
Version. StG Art. 19, 20, 26, 27 und 35 Abs. 1 Ziff. 3/5 in der Fassung 2025 (Version 1337) wie 2026.
**Offen:** kein Merkblatt 2027 der Ausgleichskasse («…-2027.pdf» → 404). Die Jahrgänge 2027 sind die Regel von 2026 ein
Jahr weiter — nachsehen, sobald das Merkblatt da ist (2026 erschien es im Februar).

### SG — `src/config/ipvStGallen.js`

🛑 **Die Regel hat sich geändert, nicht nur die Zahlen.** Der Regierungsbeschluss 2027 enthält keine Referenzprämien mehr.
Sie folgen seit dem XXXVIII. Nachtrag (nGS 2026-033, vom 1.9.2026) aus der Verordnung.

- Regierungsbeschluss sGS 331.538 vom 8.12.2026, nGS 2026-080, Fassung 3990 —
  <https://www.gesetzessammlung.sg.ch/api/de/versions/3990/pdf_file_with_annexes>

> Art. 2 Abs. 1 «Für Alleinstehende ohne Kinder mit einem massgebenden Einkommen bis Fr. 18'700.– beträgt die
> Belastungsgrenze: 15,04 Prozent. Diese erhöht sich für das gesamte massgebende Einkommen um je 0,0002 Prozentpunkte für
> jeden Franken, um den es Fr. 18'700.– übersteigt.» · Abs. 3 (Alleinstehende mit Kindern) «13,84 Prozent», Sockel und
> Zuwachs wie 2026 · Art. 3 Abs. 1 Bst. a–f: 42'700 / 67'200 / 67'200 / 72'200 / 77'200 / 82'200.

- Verordnung sGS 331.111, Fassung 3939 (ab 1.1.2027) — <https://www.gesetzessammlung.sg.ch/api/de/versions/3939/pdf_file>

> Art. 18a Abs. 3 «Die Referenzprämie für eine Altersgruppe in einer Prämienregion entspricht der günstigsten Prämie der
> ordentlichen obligatorischen Krankenpflegeversicherung mit Unfalleinschluss für diese Altersgruppe und Prämienregion.
> Massgebend ist die günstigste ordentliche Prämie am 1. Januar des Bezugsjahres.»

- SVA St.Gallen, Merkblatt IPV 2027, Form. 4100 01.27 (PDF vom 15.12.2026), Ziff. 4.1 —
  <https://www.svasg.ch/online-schalter/pdf/form_4100.pdf>

| Referenzprämie 2027 | Region 1 | Region 2 | Region 3 |
|---|---|---|---|
| Erwachsene ab 2001 | 6'726.00 | 6'118.80 | 5'856.00 |
| Junge Erwachsene 2002–2008 | 4'538.40 | 4'428.00 | 4'218.00 |
| Kinder bis 2009 | 1'479.60 | 1'346.40 | 1'288.80 |

**Zweite Quelle:** alle neun Zahlen sind auf den Rappen das Zwölffache der günstigsten BAG-Standardprämie 2027 (Franchise
300 bzw. 0, mit Unfall) in `src/data/praemienDetail.js`; der Test hält das fest.
⚠️ **Fehler im Merkblatt-Beispiel (Ziff. 6):** «15,04 Prozent von CHF 10 000.00» steht dort als 1'540.00, Summe 5'186.00.
Richtig sind 1'504 und 5'222. Die App folgt dem Beschluss.
Vormerken für 2028: Art. 12 Abs. 2 Ziff. 2 (Säule 3a) ändert ab 1.1.2028 (Fassung 3940).

### AI — `src/config/ipvAppenzellInnerrhoden.js`

Quelle: StKB IPV GS 832.501, Version 2479, «Zukünftige Version in Kraft ab: 01.01.2027 (Beschlussdatum: 15.12.2026)», cGS
2026-38 — <https://ai.clex.ch/api/de/versions/2479/pdf_file_with_annexes>; Merkblatt IPV 2027 (AI 511.2-34.6-1495932, PDF
23.12.2026), verlinkt auf <https://www.ai.ch/themen/gesundheit-alter-und-soziales/individuelle-praemienverbilligung>.

> Anhang A1-1 Ziff. 1 «a) für Kinder (Jahrgang 2009 und jünger) Fr. 1'108.--; b) für junge Erwachsene (Jahrgang 2002 bis
> 2008) Fr. 3'668.--; c) für Erwachsene (Jahrgang 2001 und älter) Fr. 4'887.--.» · Ziff. 2 «a) 7% bei einem massgebenden
> Gesamteinkommen unter Fr. 45'000.--; b) 12% … von Fr. 85'000.-- und darüber; c) dazwischen steigt der Selbstbehalt
> schrittweise um 0.125% pro Fr. 1'000.-- von 7% auf 12%.»

Prüfstein Merkblatt Ziff. 3.4: 20'000 allein → 3'487 ✓ · Eltern mit zwei Kindern, 60'000 → 6'665 + 540 = 7'205 ✓ · junge
erwachsene Person allein → 2'268 ✓ · mit jungem Erwachsenen im Haushalt, 75'000 → Merkblatt 8'346, unsere Rechnung 8'347
(ein Franken Rundung in einem Fall, den die App nicht rechnet).
Ebenfalls geändert, hier ohne Wirkung: Art. 5 Abs. 3 lit. f (80 % der BGSA-Einkommen), Art. 5a Abs. 5, Art. 6a.

### AR — `src/config/ipvAppenzellAusserrhoden.js`

Quelle: SOVAR, Merkblatt 2027 — <https://www.sovar.ch/uploads/SOVAR/Formulare/AK/IPV/Merkblatt-ueber-IPV-2027.pdf>; Antrag
2027 — <https://www.sovar.ch/uploads/SOVAR/Formulare/AK/IPV/2.0_IPV_Antrag_2027.pdf>. Mitteilung der Kantonskanzlei vom
11.12.2026 nur in der Wiedergabe von appenzell24.ch gelesen (61 %, Kinderabzug 2'000), auf ar.ch nicht gefunden.

> «Richtprämie für Erwachsene CHF 6'302.40» · «Richtprämie für junge Erwachsene CHF 4'548.00» · «Prämie für minderjährige
> Kinder (80%) CHF 1'166.40» · «Der Selbstbehalt entspricht 61% der Differenz zwischen dem massgebenden Einkommen und dem
> allgemeinen Lebensbedarf.» · Lebensbedarf 21'000 / 31'500, «Pro Kind CHF 2'000.00» · Obergrenzen Alleinerziehende 46'200 /
> 47'000 / 50'400 / 56'700 / 63'000 · steuerbares Vermögen «Alleinstehende und Alleinerziehende CHF 120'000.00» · Frist
> «läuft bis zum 31. März 2027»

🛑 **Die Obergrenze für Alleinstehende ohne Kinder fehlt im Merkblatt 2027** (2026: 35'000). Der Betrag hängt nicht daran:
EG zum KVG Art. 12 Abs. 1 lit. a Ziff. 1 setzt 35'000, Abs. 2 erlaubt dem Regierungsrat höchstens 10 % Abweichung, also
mindestens 31'500. Der Nullpunkt der Formel liegt mit 21'000 + 6'302.40 / 0,61 = 31'331.80 darunter. Die App rechnet und
nennt keine Grenze.
⚠️ **Einreichungsort geändert:** Der Antrag 2027 sagt «bis spätestens am 31. März 2027 bei uns einreichen» (SOVAR). Die
Verordnung (bGS 833.141 Art. 10 Abs. 1) nennt weiter die AHV-Gemeindezweigstelle. Die App folgt dem Formular; Texte in fünf
Sprachen angepasst.

### TG — `src/config/ipvThurgau.js` (weiter bewusst ohne Betrag)

Quelle: TG KVV RB 832.10, Version 3075 (ab 01.01.2027, Beschluss 24.11.2026, 48/2026) —
<https://www.rechtsbuch.tg.ch/api/de/versions/3075/pdf_file>. Version 3099 (ab 01.04.2027) ändert §§ 14/15 nicht. Dazu
«Information zur Prämienverbilligung 2027», Amt für Gesundheit —
<https://gesundheit.tg.ch/public/upload/assets/194636/Merkblatt%20IPV%202027.pdf>.

> § 14 Abs. 1 «1. Fr. 3'516 bis zum Steuerbetrag von Fr. 400 einfache satzbestimmende Steuer zu 100 % und ohne steuerbares
> Vermögen · 2. Fr. 2'640 bis … Fr. 600 · 3. Fr. 1'764 bis … Fr. 800 · 5. Fr. 1'296 für Kinder bis zum Steuerbetrag von
> Fr. 1'600 …»

### Weitere Kantone, am 28.12.2026 nachgesehen — nichts eingetragen

| Kt. | Befund |
|---|---|
| ZG | **Publiziert.** RRB vom 10.11.2026 (<https://cdn.zg.ch/dam/jcr:805b725f-3b9c-41b9-b353-51d39bc6f91f/RRB_IPV_2027.pdf>) und Broschüre 2027 der Ausgleichskasse (PDF 23.12.2026): Richtprämien 5'202.00 / 3'591.60 / 1'286.40, 8,0 %, Kinderabzug 8'500, Mindestbetrag 50. 🛑 Die Reduktion ist neu: ab 70'000 je Fr. 100 um 1/3 % (2026: 0,5 %), Obergrenze 99'900 (2026: 89'900). |
| TI | Unverändert zum 29.11.: Referenzprämien 2027 bekannt, aber LCAMal Art. 32a steht in der Raccolta weiter mit der Konstante 3.8; die Fassung 2027 fehlt. |
| UR | Keine Parameter gefunden. Nur die Summe (22,3 Mio., Meldung Keystone-SDA vom 21.12.2026); RB 20.2213 ohne künftige Version; SVS Uri führt Antrag und Rechenblatt 2026. |
| SO | Keine Parameter. AKSO führt nur 2026; Antragsformular 2027 laut AKSO «ab dem 3. Januar 2027». 2026 kam die Verfügung am 27.01. |
| VS | Keine Einkommenstabelle und keine Referenzprämien 2027; die Seite der Dienststelle führt «RIP 2026». |
| GR | Keine Richtprämien 2027; die Wegleitung der SVA ist weiter jene für 2026 (PDF 05.01.2026). |
