# Konzept · Erklärseite «Todesfall» · Dezember 2026

**Stand:** 06.12.2026, nur Konzept. **Gebaut wird erst nach dem ausdrücklichen Ja von Stebler Studios.**
**Herkunft:** Kandidat 10 aus «Wo etwas fehlt» (`docs/entscheide/app-ueberblick-2026-11.md`, 30.11.2026):
Bereich Basis, Lebensbereich Familie, 6 Verweise im Code. Spiegelt die App-Seite `todesfall`
(«Todesfall im Umfeld», `src/Todesfall.jsx`, Texte `todesfall.*` in `src/i18n/de.js`).
**Prüfung:** am 06.12.2026 durch swiss-precision-pruefer, rechts-pruefer und link-checker, gegen den Fedlex-Volltext.
Befunde sind unten eingearbeitet, das Protokoll steht am Ende. Jede Fachaussage trägt ihren Artikel. Was nicht
belegt ist, steht als «nicht belegt» da und kommt so nicht auf die Seite.

---

## (a) Wer liest die Seite, und welche eine Frage beantwortet sie?

**Wer:** Menschen, bei denen gerade jemand Nahes gestorben ist: Partnerin oder Partner, Kinder, Geschwister,
Freundinnen und Freunde, die sich kümmern. Sie sind oft müde und traurig und haben das Gefühl, alles sofort erledigen
zu müssen. Dazu kommt eine kleinere Gruppe, die vorausdenkt: «Was käme auf meine Familie zu?»

**Die eine Frage:** *«Jemand ist gestorben. Was muss jetzt wirklich sein, was hat Zeit, und worauf haben die
Hinterbliebenen Anspruch?»*

Die Seite nimmt Druck weg. Eilig sind nur zwei Dinge: den Tod dem Zivilstandsamt melden (im Spital oder Heim macht
das die Einrichtung) und ein gefundenes Testament abgeben. Wichtig sind zwei Fristen, beide wegen möglicher Schulden
im Nachlass: **ein Monat**, um ein öffentliches Inventar zu verlangen, und **drei Monate**, um die Erbschaft
auszuschlagen. Alles andere hat Zeit.

**Eigenständig oder Teil einer anderen Seite?** Empfehlung: **eigenständig.**

- **Gegen einen Teil von *Familie und Geld*:** Dort geht es um Ereignisse mitten im Leben, die Geld kosten oder
  bringen (Heirat, Kind, Trennung, EO). Der Todesfall hat ein eigenes Rechtsgebiet (Erbrecht, ZGB Art. 457 ff.) und
  einen ganz anderen Ton. In einer Familienseite wäre er Abschnitt 6 von 8. Wer in Trauer sucht, müsste ihn dort
  erst finden.
- **Gegen einen Teil von *Vorsorgeauftrag und Patientenverfügung*:** Jene Seite richtet sich an die Person selbst,
  zu Lebzeiten (vorsorgen). Diese Seite richtet sich an die Hinterbliebenen, danach (regeln). Andere Leserschaft,
  anderer Moment.
- Die App hat eine eigene Ansicht `todesfall`. Bilden Seite und Ansicht einander 1:1 ab, bleibt die Landkarte einfach.
- Einwand: nur 6 Verweise, also ein kleineres Thema. Darum eine **kurze** Seite: sechs Teile, keine Zahlen in
  Franken, im ersten Wurf keine Figuren.

**Arbeitstitel:** «Wenn jemand stirbt: was jetzt zu regeln ist»
**Adresse (Vorschlag):** `/todesfall/`. Sie ist kurz und passt zum Namen in der App und zu den Suchbegriffen in
`src/config/ansichtenRegister.js:67`. Alternative: `/wenn-jemand-stirbt/`. Die Adresse ist neu, keine bestehende
wird verschoben.
**Art:** Erklärseite in `scripts/seiten-inhalt.mjs`, wie `/ergaenzungsleistungen/`: `bundesrecht: true`,
`schichten: true`, **keine Beträge**. Weil die Reform der Hinterlassenenrenten im Parlament hängig ist, bekommt die
Seite eine Prüffrist (siehe Teil 5). Nur Deutsch, bis eine Übersetzung gegengelesen ist.

## (b) Gliederung

Gleicher Aufbau wie `/ergaenzungsleistungen/` und `/arbeitslosigkeit/`: Vorspann, nummerierte Teile mit `bild`,
`kurz`, Absätzen und `wege`, danach Häufige Fragen, Quellen, Weiterlesen.

**Vorspann (Entwurf):** Wenn ein nahestehender Mensch stirbt, scheint vieles auf einmal zu kommen. Das meiste hat
Zeit. Diese Seite zeigt, was in den ersten Tagen geschehen muss, wer erbt, welche Fristen wichtig sind und welche
Renten Hinterbliebene erhalten können. Sie ist eine Orientierungshilfe und keine Rechtsberatung. Bei Erbschaften
helfen die zuständige Behörde (je nach Kanton Erbschaftsamt, Gericht, Notariat oder Gemeinde), Notariate und
Beratungsstellen.

### 1. Die ersten Tage: was wirklich eilt
*Bild:* eine Zeitleiste: heute · diese Woche · in einem Monat · in drei Monaten · später.
- Der Tod muss innert zwei Tagen dem Zivilstandsamt gemeldet werden. Im Spital oder Heim macht das die Einrichtung.
  Sonst sind die Angehörigen oder Anwesenden dazu verpflichtet. Sie können jemanden schriftlich damit beauftragen,
  etwa das Bestattungsinstitut (ZStV Art. 34a, 35 Abs. 1). Zuständig ist der Ort, an dem der Tod eingetreten ist
  (ZStV Art. 20a Abs. 1).
- Wer ein Testament findet, muss es sofort der zuständigen Behörde abgeben, auch wenn es ungültig scheint
  (ZGB Art. 556 Abs. 1).
- Freie Tage bei der Arbeit: Das Gesetz spricht von den «üblichen freien Stunden und Tagen» (OR Art. 329 Abs. 3).
  Wie viele es sind, steht oft im Arbeitsvertrag oder im Gesamtarbeitsvertrag. **Eine Zahl nennt die Seite nicht**,
  weil das Bundesrecht keine festlegt.
- Alles andere hat Zeit: Renten, Versicherungen, Bank, Wohnung.
- *Wege:* Bestattung organisieren → App `bestattung`. Mitteilungsbrief → App `briefe` (vorgewählt `deathNotice`).

### 2. Wer erbt, wenn kein Testament da ist
*Bild:* drei Ringe für die drei Stämme (Nachkommen · Eltern und ihre Nachkommen · Grosseltern und ihre Nachkommen),
daneben Ehepartnerin, Ehepartner oder eingetragene Partnerin, eingetragener Partner.
- Zuerst erben die Nachkommen (ZGB Art. 457). Fehlen sie, erben die Eltern und ihre Nachkommen (Art. 458), danach
  die Grosseltern und ihre Nachkommen (Art. 459). Mit dem Stamm der Grosseltern hört das Erbrecht der Verwandten auf
  (Art. 460). Gibt es keine Erben, erbt der Kanton oder die Gemeinde (Art. 466).
- Eine Ehefrau, ein Ehemann, eine eingetragene Partnerin oder ein eingetragener Partner erbt neben den Nachkommen die
  Hälfte, neben dem Stamm der Eltern drei Viertel, sonst alles (ZGB Art. 462).
- **Partnerinnen und Partner ohne Trauschein erben von Gesetzes wegen nichts**, nur mit Testament oder Erbvertrag
  (folgt aus ZGB Art. 457–466; deckt sich mit der App, `src/i18n/de.js:949`).
- Bei Ehepaaren wird zuerst das Güterrecht geregelt und erst danach geerbt. Ohne Ehevertrag steht jedem Ehegatten die
  Hälfte dessen zu, was der andere während der Ehe erspart hat, des sogenannten Vorschlags (ZGB Art. 215). **Ein Satz,
  kein Rechenbeispiel.** Er gilt nur für Ehepaare. Bei eingetragenen Partnerschaften gilt ohne Vertrag
  Gütertrennung; die Stelle (PartG Art. 18) ist **noch nicht im Volltext nachgelesen**.
- Ein Testament kann die Verteilung ändern, aber nicht unter die Pflichtteile. Pflichtteile haben nur die
  Nachkommen und der Ehegatte oder die eingetragene Partnerin, der eingetragene Partner. Der Pflichtteil beträgt die
  Hälfte des gesetzlichen Erbteils. Die Eltern haben seit dem 1.1.2023 keinen mehr (ZGB Art. 470, 471).
- *Weg:* Ein Testament selbst schreiben → geplante Erklärseite «Vorsorgeauftrag und Patientenverfügung», bis dahin
  ch.ch.

### 3. Annehmen oder ausschlagen: die wichtigen Fristen
*Bild:* Liste nach dem Muster Irrtum/Richtig: «Wer erbt, muss nichts tun.» → «Stimmt. Dann erbt man aber auch die
Schulden.»
- Mit dem Tod geht die Erbschaft von selbst auf die Erben über, mit dem Vermögen **und den Schulden**. Die Schulden
  werden zu persönlichen Schulden der Erben (ZGB Art. 560). Jede Erbin und jeder Erbe haftet für den ganzen Betrag,
  auch mit dem eigenen Vermögen (Art. 603 Abs. 1).
- **Ausschlagen** ist innert drei Monaten möglich (ZGB Art. 566 Abs. 1, 567). Für gesetzliche Erben beginnt die Frist,
  wenn sie vom Tod erfahren, ausser sie erhalten nachweisbar erst später Kenntnis davon, dass sie erben. Für Erben aus
  einem Testament beginnt sie mit der amtlichen Mitteilung (Art. 567 Abs. 2). Wurde ein Sicherungsinventar
  aufgenommen, beginnt die Frist erst, wenn den Erben dessen Abschluss mitgeteilt wird (Art. 568). Die Erklärung geht
  mündlich oder schriftlich an die zuständige Behörde und muss ohne Bedingung und Vorbehalt sein (Art. 570).
- War die Zahlungsunfähigkeit beim Tod amtlich festgestellt oder offenkundig, **wird vermutet**, dass ausgeschlagen
  ist (ZGB Art. 566 Abs. 2). Sicherer ist eine ausdrückliche Erklärung.
- **Vorsicht vor Ablauf der Frist:** Wer sich in die Erbschaft einmischt, mehr tut als sie zu verwalten, oder Sachen
  daraus für sich nimmt oder verheimlicht, kann nicht mehr ausschlagen (ZGB Art. 571 Abs. 2). Beispiel: Geld vom
  Konto für sich verwenden.
- **Unklar, ob Schulden da sind?** Innert eines Monats kann man das öffentliche Inventar verlangen
  (ZGB Art. 580 Abs. 2). Es gilt dann für alle Erben (Abs. 3). Nach dem Abschluss bleibt ein Monat, um zu entscheiden:
  ausschlagen, unter öffentlichem Inventar annehmen oder die amtliche Liquidation verlangen (Art. 587 Abs. 1). Wer
  nichts erklärt, hat unter Inventar angenommen (Art. 588 Abs. 2). Auch dann haftet man für die verzeichneten Schulden
  mit dem eigenen Vermögen (Art. 589 Abs. 3). Das Inventar schafft Übersicht, es begrenzt die Haftung nicht. **Ab wann
  der Monat für das Inventar läuft, steht nicht in Art. 580. Die Seite nennt keinen Fristbeginn.**
- Aus wichtigen Gründen kann die Behörde die Fristen verlängern (ZGB Art. 576).
- **Disclaimer wiederholen:** «Bei möglichen Schulden im Nachlass fragen Sie vor Ablauf der Frist die zuständige
  Behörde.»
- *Wege:* Frist in den Kalender → App `todesfall` (Schritt 5). Schulden ordnen → App `schulden`.

### 4. Testament, Erbbescheinigung und Erbengemeinschaft
*Bild:* Zeitleiste: Testament abgeben → Eröffnung → Erbbescheinigung → Teilung.
- Die Behörde eröffnet das Testament innert eines Monats nach der Einlieferung (ZGB Art. 557 Abs. 1). Welche Behörde
  das ist, bestimmt der Kanton; die Stelle im Schlusstitel ist **noch nicht im Volltext nachgelesen**.
- Mit der Erbbescheinigung weisen sich die Erben aus. Das Gesetz regelt sie für Erben aus einem Testament
  (ZGB Art. 559). Wie gesetzliche Erben eine erhalten, regelt der Kanton. **Bank und Grundbuch werden nicht genannt**,
  das steht nicht in Art. 559.
- Bis zur Teilung gehört der Nachlass allen Erben zusammen, und sie entscheiden gemeinsam (ZGB Art. 602). Jede Erbin
  und jeder Erbe kann jederzeit die Teilung verlangen, ausser ein Vertrag oder das Gesetz sieht etwas anderes vor
  (Art. 604 Abs. 1).
- Der Satz «Banken geben das Konto erst mit Erbbescheinigung frei» ist **keine Rechtsregel, sondern Bankpraxis.
  Er bleibt weg.**

### 5. Renten für Hinterbliebene
*Bild:* drei Säulen mit je einem Satz: AHV · Pensionskasse · Säule 3a. Darunter EL als Auffangnetz.
- **AHV:** Eine Witwen- oder Witwerrente gibt es, wenn bei der Verwitwung Kinder da sind. Eine Witwe erhält sie auch
  ohne Kinder, wenn sie dann mindestens 45 Jahre alt und mindestens fünf Jahre verheiratet war (AHVG Art. 23, 24
  Abs. 1). Eine eingetragene Partnerin oder ein eingetragener Partner wird **wie ein Witwer** behandelt
  (ATSG Art. 13a Abs. 2). Kinder erhalten eine Waisenrente bis 18, in Ausbildung bis 25. Sind beide Eltern
  gestorben, gibt es zwei Waisenrenten (AHVG Art. 25). Jede ordentliche Rente setzt mindestens ein volles
  Beitragsjahr voraus (AHVG Art. 29 Abs. 1). Angemeldet wird bei der Ausgleichskasse (Merkblatt 3.03).
  ⚠️ **Reform hängig:** Geschäft 24.078 «Anpassung der Hinterlassenenrenten», Botschaft vom 23.10.2024. Der Nationalrat
  hat am 24.09.2025 zugestimmt. Ende 2026 liegt das Geschäft in der Kommission des Ständerats (Stand laut
  Parlaments-Schnittstelle, zuletzt geändert am 11.11.2026). Das AHVG vom 1.1.2027 ändert Art. 23–25 nicht. Seit dem
  Urteil des Europäischen Gerichtshofs für Menschenrechte vom 11.10.2022 gilt für Witwer eine Übergangsregelung. Sie
  steht nicht im Gesetz, belegt ist nur die Medienmitteilung des Bundesrats vom 23.10.2024. **Auf der Seite steht
  nur die heutige Regel und ein Satz «Eine Reform ist im Parlament hängig», ohne Prognose.** Prüffrist: nach jeder
  Session des Ständerats, spätestens 2027-06-30.
- **Pensionskasse (BVG):** Leistungen gibt es nur, wenn die verstorbene Person beim Tod versichert war oder eine Rente
  bezog (BVG Art. 18). Der überlebende Ehegatte erhält eine Rente, wenn er für den Unterhalt mindestens eines Kindes
  aufkommen muss, oder wenn er älter als 45 Jahre ist und die Ehe mindestens fünf Jahre gedauert hat. Sonst erhält er
  eine einmalige Abfindung von drei Jahresrenten (Art. 19). Für eingetragene Partnerschaften gilt das sinngemäss
  (Art. 19a). Kinder erhalten eine Waisenrente (Art. 20). Lebenspartnerinnen und Lebenspartner erhalten nur etwas,
  wenn das Reglement der Kasse es vorsieht, und nur, wenn das Paar in den letzten fünf Jahren ununterbrochen
  zusammengelebt hat oder die Person für gemeinsame Kinder aufkommen muss (Art. 20a). Die Ansprüche beginnen
  frühestens, wenn der volle Lohn nicht mehr weiterbezahlt wird (Art. 22 Abs. 1). **Konkret:** bei der Pensionskasse
  nachfragen.
- **Tod durch Unfall:** War die verstorbene Person obligatorisch unfallversichert und starb sie an den Folgen eines
  Unfalls, haben Ehegatte und Kinder Anspruch auf Hinterlassenenrenten der Unfallversicherung. Sie werden mit den
  Renten der AHV und IV abgestimmt (UVG Art. 28–31). Für Witwer gelten engere Voraussetzungen (Art. 29 Abs. 3).
- **Säule 3a:** Das Guthaben geht in einer festen Reihenfolge an die Begünstigten (BVV 3 Art. 2). Dazu können unter
  den Bedingungen von oben auch Lebenspartnerinnen und Lebenspartner gehören (Abs. 1 Bst. b Ziff. 2). Innerhalb
  dieser Reihenfolge kann die versicherte Person einiges selbst festlegen (Abs. 2 und 3).
- **Wenn das Geld nicht reicht:** Wer eine Witwen-, Witwer- oder Waisenrente bezieht, kann Ergänzungsleistungen
  erhalten (ELG Art. 4 Abs. 1). Mehr dazu auf der Erklärseite `/ergaenzungsleistungen/`.
- *Wege:* App `vorsorge`, App `situationen` (Halbwaise), App `ergaenzungsleistungen`.

### 6. Was endet, was weiterläuft
*Bild:* Chips: Lohn · Miete · Steuern · Krankenkasse.
- **Lohn:** Das Arbeitsverhältnis endet mit dem Tod der Arbeitnehmerin oder des Arbeitnehmers. Die Arbeitgeberin
  zahlt den Lohn noch einen Monat weiter, nach fünf Dienstjahren zwei Monate, gerechnet ab dem Todestag. Voraussetzung:
  Es gibt einen Ehegatten, eine eingetragene Partnerin, einen eingetragenen Partner oder minderjährige Kinder. Gibt
  es niemanden davon, gilt das für Personen, denen gegenüber die verstorbene Person eine Unterstützungspflicht erfüllt
  hat (OR Art. 338). Ob der Betrag den Hinterbliebenen direkt oder dem Nachlass zusteht, sagt das Gesetz nicht.
  **Nicht behaupten.**
- **Miete:** Die Erben können den Mietvertrag mit der gesetzlichen Frist auf den nächsten gesetzlichen Termin
  kündigen (OR Art. 266i). Für Wohnungen beträgt diese Frist drei Monate (OR Art. 266c). Was gilt, wenn Ehegatten die
  Wohnung gemeinsam gemietet haben, beantwortet der Satz nicht. Diesen Fall lässt die Seite weg oder lässt ihn vor dem
  Bau prüfen.
- **Steuern:** Die Steuerpflicht endet mit dem Tod. Die Erben treten in die Pflichten ein und haften solidarisch für
  die Steuern der verstorbenen Person, bis zur Höhe ihrer Erbteile einschliesslich der Vorempfänge (DBG Art. 8 Abs. 2,
  Art. 12 Abs. 1). Das gilt für die direkte Bundessteuer. Für die Kantonssteuer ist die Stelle (StHG) **nicht
  nachgelesen**. Ob eine **Erbschaftssteuer** anfällt, regelt jeder Kanton selbst. **Welche Kantone was besteuern:
  nicht belegt, darum nicht genannt** (siehe (e)).
- **Krankenkasse:** Die obligatorische Krankenversicherung endet, wenn die Versicherungspflicht entfällt, also mit
  dem Tod (KVG Art. 5 Abs. 3). Den Todesfall der Krankenkasse melden. Wie die Prämien abgerechnet werden, ist **nicht
  belegt**.
- *Weg:* Erklärseite `/steuern/`.

### Häufige Fragen (Entwurf)
1. **Muss ich die Schulden der verstorbenen Person bezahlen?** Ja, wenn Sie die Erbschaft annehmen (ZGB Art. 560,
   603). Sie können sie ausschlagen (Art. 566), unter öffentlichem Inventar annehmen (Art. 580, 589) oder die
   amtliche Liquidation verlangen (Art. 593; nicht möglich, solange eine Miterbin oder ein Miterbe annimmt). Wer
   ausschlägt, haftet in Ausnahmefällen trotzdem, nämlich für Zuwendungen aus den letzten fünf Jahren vor dem Tod,
   die ausgeglichen werden müssten (Art. 579).
2. **Erbt meine Partnerin, mein Partner ohne Trauschein?** Nein, nur mit Testament oder Erbvertrag (ZGB Art. 457–466).
   Eine Witwen- oder Witwerrente der AHV gibt es ohne Ehe oder eingetragene Partnerschaft nicht. Die Pensionskasse und
   die Säule 3a können etwas vorsehen, nur unter den Bedingungen in Teil 5 (BVG Art. 20a, BVV 3 Art. 2).
3. **Darf ich mit dem Geld der verstorbenen Person die Bestattung bezahlen?** Das Gesetz sagt das nicht ausdrücklich.
   Es erlaubt, den Nachlass zu verwalten (ZGB Art. 571 Abs. 2), und zählt die Kosten des Begräbnisses zu dem, was den
   Nachlass belastet (Art. 474 Abs. 2). Ob eine Zahlung im Einzelfall noch Verwaltung ist, kann von ihrer Höhe
   abhängen. Könnte die Erbschaft überschuldet sein, fragen Sie vor dem Zahlen die zuständige Behörde.
4. **Wie viel Zeit habe ich?** Ein öffentliches Inventar muss innert eines Monats verlangt werden (ZGB Art. 580), das
   Ausschlagen ist innert drei Monaten möglich (Art. 567). Vieles andere hat Zeit; fragen Sie im Zweifel bei der Stelle
   nach.
5. **Wer zahlt die Bestattung?** Meist wird sie aus dem Nachlass bezahlt; das Gesetz rechnet die Kosten des
   Begräbnisses dem Nachlass zu (ZGB Art. 474 Abs. 2). Was die Gemeinde übernimmt, ist je nach Kanton und Gemeinde
   verschieden: fragen Sie dort nach. **Keine Kantone nennen.**
6. **Ich habe die verstorbene Person gepflegt. Habe ich Ansprüche?** Ohne Testament in der Regel keine. Für volljährige
   Kinder und Grosskinder, die im gemeinsamen Haushalt mitgearbeitet oder Einkünfte beigetragen haben, kennt das Gesetz
   eine Entschädigung (ZGB Art. 334, 334bis). **Diese Antwort vor dem Bau vom rechts-pruefer einordnen lassen; den
   Lohnnachgenuss (OR Art. 338) hier nicht nennen**, er gilt nur für Hinterbliebene von Angestellten.

### Quellen und Weiterlesen
- Quellen: Liste (c). Neue Schlüssel in `QUELLEN` (`scripts/seiten-inhalt.mjs`): `ahvMerkblattHinterlassene` (3.03),
  `chTodesfall`, `parlamentHinterlassenenrenten`; `chErbschaft` ist im Repo schon verwendet.
- Gesetzesstellen ohne eigenen Link, wie bei `krankenkasse.mjs` (`gesetze:`).
- Weiterlesen (`hintergrund` / `wege`): `/ergaenzungsleistungen/`, `/ahv-pensionierung/`, `/steuern/`, die
  geplante Seite «Vorsorgeauftrag und Patientenverfügung», die geplante Seite «Schulden, Mahnung und Betreibung».

## (c) Quellen

Alle Quellen sind amtlich. Die Fedlex-Links zeigen auf den Erlass, der Artikel steht im Text: Fedlex liefert für jede
Adresse dieselbe Browser-Hülle, die Anker `#art_…` löst erst der Browser auf. Geprüft am 06.12.2026 vom link-checker
(curl, Fedlex-SPARQL von der ELI zur SR-Nummer, Gegenprobe mit erfundener Adresse gegen Soft-404). Die Artikeltexte
haben swiss-precision-pruefer und rechts-pruefer im Fedlex-Volltext gelesen (Fassungen in der Spalte «Stand»).

| # | Erlass / Stelle | Artikel für diese Seite | Stand gelesen | Link | Prüfung |
|---|---|---|---|---|---|
| 1 | Zivilgesetzbuch (ZGB), SR 210 | 215, 334, 334bis, 457–460, 462, 466, 470, 471, 474 Abs. 2, 556, 557, 559, 560, 566–568, 570, 571, 576, 579, 580, 587–589, 593, 602–604 | 1.7.2026 und 1.1.2027 | https://www.fedlex.admin.ch/eli/cc/24/233_245_233/de | ✓ SR 210 |
| 2 | Zivilstandsverordnung (ZStV), SR 211.112.2 | 20a, 34a, 35 | 1.1.2025 | https://www.fedlex.admin.ch/eli/cc/2004/362/de | ✓ SR 211.112.2 |
| 3 | AHV-Gesetz (AHVG), SR 831.10 | 23, 24, 25, 29 | 1.1.2026 und 1.1.2027 | https://www.fedlex.admin.ch/eli/cc/63/837_843_843/de | ✓ SR 831.10 |
| 4 | ATSG, SR 830.1 | 13a Abs. 2 | 1.1.2024 | https://www.fedlex.admin.ch/eli/cc/2002/510/de | ⚠️ Link noch nicht geprüft |
| 5 | BVG, SR 831.40 | 18, 19, 19a, 20, 20a, 22 | 1.1.2025 und 1.1.2027 | https://www.fedlex.admin.ch/eli/cc/1983/797_797_797/de | ✓ SR 831.40 |
| 6 | BVV 3, SR 831.461.3 | 2 | 1.1.2025 | https://www.fedlex.admin.ch/eli/cc/1985/1778_1778_1778/de | ✓ SR 831.461.3 |
| 7 | Unfallversicherungsgesetz (UVG), SR 832.20 | 28–31 | 1.1.2026 | https://www.fedlex.admin.ch/eli/cc/1982/1676_1676_1676/de | ✓ SR 832.20 |
| 8 | ELG, SR 831.30 | 4 | 1.1.2026 und 1.1.2027 | https://www.fedlex.admin.ch/eli/cc/2007/804/de | ✓ SR 831.30 |
| 9 | Obligationenrecht (OR), SR 220 | 266c, 266i, 329 Abs. 3, 338 | 1.1.2026 und 1.10.2026 | https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de | ✓ SR 220 |
| 10 | DBG, SR 642.11 | 8 Abs. 2, 12 | 1.1.2026 und 1.1.2027 | https://www.fedlex.admin.ch/eli/cc/1991/1184_1184_1184/de | ✓ SR 642.11 |
| 11 | KVG, SR 832.10 | 5 Abs. 3 | 1.7.2026 | https://www.fedlex.admin.ch/eli/cc/1995/1328_1328_1328/de | im Repo verwendet |
| 12 | AHV/IV, Merkblatt 3.03 «Hinterlassenenrenten der AHV», Stand 1.1.2026 | Anspruch, Anmeldung | – | https://www.ahv-iv.ch/p/3.03.d | ✓ 200, PDF |
| 13 | ch.ch, Todesfall | Überblick Behörden | – | https://www.ch.ch/de/familie-und-partnerschaft/todesfall/ | ✓ 200, kein Soft-404 |
| 14 | ch.ch, Testament und Erbvertrag | Weg «selbst vorsorgen» | – | https://www.ch.ch/de/familie-und-partnerschaft/erbschaft/testament-und-erbvertrag/ | ✓ 200 |
| 15 | BSV, Anpassung der Witwen- und Witwerrenten | Ziel der Reform | – | https://www.bsv.admin.ch/de/anpassung-witwen-witwerrenten | ✓ 200 |
| 16 | Parlament, Geschäft 24.078 «Anpassung der Hinterlassenenrenten» | Stand der Reform | Stand 11.11.2026 | Geschäftsseite auf parlament.ch | ⚠️ genaue URL vor dem Bau eintragen und prüfen |
| 17 | ESTV, Dossier Steuerinformationen | nur für (e) | – | https://www.estv.admin.ch/de/steuerinformationen | ✓ 200; ob die kantonalen Erbschaftssteuern direkt dort stehen: nicht geprüft |

**Korrigiert nach der Linkprüfung:** Merkblatt **3.01** (Altersrenten und Hilflosenentschädigungen) durch **3.03**
(Hinterlassenenrenten) ersetzt. Die BSV-Adresse `/de/hinterlassenenrenten-ahv` war tot (404), ersetzt durch Nr. 15.
Der frühere Satz, Merkblatt 3.01 sei «im Repo schon geprüft», stimmte nur für Altersrenten.

## (d) Knöpfe in die App und was in `ErklaerseiteLink.jsx` dazukäme

**Von der Seite in die App** (nur beschrieben, nicht gebaut):

| Teil | Knopf (Text) | Ziel |
|---|---|---|
| Kopf («Beispiel ansehen») | «Den Ablauf Todesfall in der App öffnen» | `appBeispiel('todesfall')`. Dafür in `scripts/build-seiten.mjs`, `WERKZEUG_IN_DER_APP`: `todesfall: 'todesfall'` |
| 1 | «Bestattung organisieren» | App `bestattung` |
| 1 | «Brief: einen Todesfall mitteilen» | App `briefe`, vorgewählt `deathNotice` (wie `Todesfall.jsx:30`). Prüfen, ob die Vorauswahl über die Adresse geht; sonst nur `briefe` |
| 3 | «Frist in den Kalender» | App `todesfall` |
| 3 | «Schulden ordnen» | App `schulden` |
| 5 | «Renten im Vorsorge-Rechner» · «Situation Halbwaise» · «Ergänzungsleistungen» | App `vorsorge` · `situationen` · `ergaenzungsleistungen` |

**Von der App auf die Seite:** In `src/components/ErklaerseiteLink.jsx` kämen diese Einträge dazu. Die Datei ist in
dieser Sitzung nicht angefasst.

```js
// ERKLAERSEITE (ab Zeile 15): der Link zur Erklärseite am Ablauf Todesfall
todesfall: '/todesfall/',

// ZUM_VERSTEHEN.basis (Zeile 62): die Seite unter «Zum Verstehen» im Kapitel Basis
basis: { seiten: [['/todesfall/', 'Todesfall']], karten: [ /* unverändert */ ] },
```

**Achtung, Parallel-Sitzung «Familie und Geld»:** Sie würde dieselbe Zeile `basis.seiten` ergänzen. Beim Bauen beide
Einträge zusammenführen, nichts überschreiben. Ebenfalls nur beschrieben: `src/BetaGate.jsx` (Liste `ERKLAERSEITEN`),
`public/sitemap.xml` und `scripts/build-seiten.mjs` (`WERKZEUG_IN_DER_APP`). Der Wächter
`appZurErklaerseite.test.js` prüft danach, dass jedes Ziel existiert.

Einträge in `MEHR_DAZU` und `VERSTEHEN` braucht es nicht, weil die Seite keine Karte und keine Figur hat.

**Nebenbefund App (nicht angefasst, nur vermerkt):** `todesfall.step4Text` sagt «Erbschein», das ZGB «Erbbescheinigung»
(Art. 559). Diese Zeile hat ausserdem keine eigene Sie- und Du-Fassung. Beim Bauen auf dasselbe Wort wie im Gesetz
angleichen.

## (e) Atlas-Karten im Bereich Basis

Heute gibt es drei Karten: Kinderzulage, Abzug für Kinderbetreuung, Alimentenbevorschussung (`kantonsatlas.mjs`,
Teil 6 Familie).

**Der einzige Kandidat mit Bezug zum Todesfall: «Erbschaftssteuer für Nachkommen, ja oder nein, je Kanton».** Als
Quelle käme die ESTV in Frage (Dossier Steuerinformationen). Dort gibt es aber nur Text und keinen Datensatz. Die
Karte müsste man von Hand aus einer Tabelle abtippen, und sie veraltet mit jeder kantonalen Revision.

**Empfehlung: im ersten Wurf keine Karte.** Gründe:
1. Es gibt keinen maschinenlesbaren amtlichen Datensatz.
2. Ein Ja oder Nein täuscht: Steuersätze, Freibeträge und die erfassten Verwandtschaftsgrade sind von Kanton zu Kanton
   sehr verschieden.
3. Eine Seite für Trauernde soll nicht mit Steuern beginnen.

Falls gewünscht, kann die Karte später als eigene Arbeit kommen, mit Quelle ESTV und `pruefenBis`.

## (f) Überschneidungen mit bestehenden und geplanten Seiten

| Seite | Überschneidung | Regel |
|---|---|---|
| `/ergaenzungsleistungen/` | EL zur Hinterlassenenrente; Rückerstattung aus dem Nachlass (ELG Art. 16a) | Hier ein Satz und ein Link; die Rückerstattung bleibt dort |
| `/ahv-pensionierung/` | Häufige Frage «Hinterlassenenrente für Lebenspartner» (`seiten-inhalt.mjs:1071`) | Gleiche Aussage, gleiche Artikel; Wortlaut abgleichen |
| `/steuern/` | Steuerpflicht der Erben | Hier nur ein Satz |
| geplant: «Vorsorgeauftrag und Patientenverfügung» | Testament schreiben, Bestattungswünsche, Organspende | **Gehört dorthin.** Hier nur «ein gefundenes Testament abgeben» und ein Link |
| geplant: «Familie und Geld» | Waisenrente, Heirat und Güterrecht | Die Waisenrente steht **hier** (Teil 5), das Güterrecht dort; hier nur ein Satz |
| geplant: «Schulden, Mahnung und Betreibung» | Schulden im Nachlass | Hier die Ausschlagung, dort die Betreibung allgemein |
| App `konkubinat` / `zusammenziehen` (`de.js:949`) | Kein Erbrecht ohne Trauschein, Bedingungen der Pensionskasse für Lebenspartner | Gleiche Aussage |

## (g) Offene Fragen an Stebler Studios

1. **Eine eigene Seite** (Empfehlung) oder ein Abschnitt in «Familie und Geld»?
2. **Adresse:** `/todesfall/` (Empfehlung) oder `/wenn-jemand-stirbt/`?
3. **Titel:** Passt der Ton von «Wenn jemand stirbt: was jetzt zu regeln ist»?
4. **Reform der Hinterlassenenrenten (im Ständerat hängig):** Die Seite jetzt bauen, mit der heutigen Regel und einer
   Prüffrist (Empfehlung)? Oder warten, bis das Parlament entschieden hat?
5. **Atlas-Karte Erbschaftssteuer:** weglassen (Empfehlung) oder später als eigene Arbeit?
6. **Teil 6 «Was endet, was weiterläuft»:** drin lassen (Empfehlung, weil kaum jemand den Lohnnachgenuss kennt), oder
   streichen, damit die Seite kürzer wird?

---

## Prüfergebnis · 06.12.2026

Drei Prüfer haben unabhängig voneinander gelesen, alle read-only und gegen den Fedlex-Volltext. Rechts- und Fachprüfung
lasen beide die ZGB-Fassungen vom 1.7.2026 und 1.1.2027, die sich in den geprüften Artikeln inhaltlich nicht
unterscheiden.

**rechts-pruefer (Erbrecht, Redlichkeit):** Alle Artikelnummern stimmen. Vier Fehler wurden behoben:
- Art. 215: «gemeinsames Vermögen» war falsch; korrekt ist die Hälfte des Vorschlags.
- Art. 566 Abs. 2: Die Ausschlagung wird «vermutet», nicht «gilt als».
- Art. 603: Die Erben haften «solidarisch», nicht nur «gemeinsam».
- Art. 559: Das Gesetz regelt die Erbbescheinigung nur für eingesetzte Erben; Bank und Grundbuch sind gestrichen.

Ergänzt wurden das öffentliche Inventar mit Art. 587–589 (keine Begrenzung der Haftung), die amtliche Liquidation
(Art. 593), Art. 579, Art. 568 und Art. 570 Abs. 2. Die häufigen Fragen 3 und 5 sind redlich formuliert, mit
Art. 474 Abs. 2 als Anhaltspunkt und ohne Zusage. Die Bankpraxis ist gestrichen. Der Disclaimer steht zusätzlich in
Teil 3. «Erbschaftsbehörde der Gemeinde» wurde zu «je nach Kanton …». Ton und Abgrenzung wurden für gut befunden.

**swiss-precision-pruefer (Sozialversicherung, OR, Steuern):** Vier Blocker wurden behoben:
- ZStV Art. 34 regelt die Geburt; den Tod regelt **Art. 34a**. Das Bestattungsinstitut meldet nur mit Vollmacht.
- **Eingetragene Partnerschaft in der AHV:** Sie ist einem Witwer gleichgestellt (ATSG Art. 13a Abs. 2), nicht
  «gilt gleich».
- **OR 338:** Die Rangfolge der Berechtigten und «ab dem Todestag» fehlten.
- **Häufige Frage 6:** OR 338 war falsch zugeordnet; jetzt ZGB 334/334bis, noch zur Einordnung offen.

Weiter korrigiert und ergänzt:
- BVG 19: «älter als 45», «Unterhalt mindestens eines Kindes», drei Jahresrenten; dazu Art. 18 und Art. 22.
- BVG 20a: Bedingungen für Lebenspartner. BVV 3: Lebenspartner, Abs. 2 und 3.
- UVG: Komplementärrente (Art. 31), engere Regeln für Witwer (Art. 29 Abs. 3).
- AHVG: Art. 29 (ein Beitragsjahr), zwei Waisenrenten. DBG: «solidarisch», Vorempfänge, nur Bundessteuer.
- KVG Art. 5 Abs. 3 für das Ende der Krankenversicherung.
- Die Monatsfrist für das Inventar steht jetzt auch im Vorspann und in Frage 4; «für das Meiste Wochen» ist
  gestrichen.
- Stand der Reform: Geschäft 24.078, im Ständerat hängig.

**link-checker:** Die neun Fedlex-Erlasse sind per SPARQL auf die richtige SR-Nummer aufgelöst, auch die BVV 3.
**Zwei Links waren falsch:** Merkblatt 3.01 statt 3.03, und die BSV-Seite gab 404. Beide sind ersetzt und
nachgemessen. ch.ch und ESTV antworten mit 200, ohne Soft-404.

**Noch offen vor dem Bau** (nicht im Volltext nachgelesen, darum oben als «nicht belegt» markiert oder ausgelassen):
- Link ATSG (Nr. 4) und Geschäftsseite 24.078 (Nr. 16) prüfen.
- PartG Art. 18, ZGB Art. 181 und der Artikel im Schlusstitel zur Behörde nachlesen.
- StHG für die Kantonssteuer, OR 266i bei gemeinsam gemieteter Familienwohnung, ZGB 334/334bis für Frage 6.
- Inhalt und Stichtag der Übergangsregelung für Witwer (AHV-Mitteilungen des BSV).
- Prämienabrechnung der Krankenkasse beim Tod.
- Vor dem Deploy der volle Prüfdurchgang am fertigen Seitentext (swiss-precision, rechts, copy, a11y).

---

## Bau · 07.12.2026

**Entscheid Stebler Studios, 06.12.2026:** «ja bitte» auf alle sechs Empfehlungen in (g): eigene Seite, Adresse
`/todesfall/`, Titel wie vorgeschlagen, jetzt bauen mit der heutigen Regel und Prüffrist, keine Kantonskarte,
Teil 6 bleibt.

**Abweichung vom Konzept, mit Grund:** Gebaut als **Hintergrundseite** (`scripts/seiten/todesfall.mjs`, wie
`/krankenkasse/` und `/politsystem/`), nicht als Erklärseite in `scripts/seiten-inhalt.mjs`. Erklärseiten müssen in
allen fünf Sprachen gleich gebaut sein (`erklaerseitenSprachen.test.js`); das hätte vier ungelesene Übersetzungen
eines Erbrechtstextes verlangt. Hintergrundseiten sind nur Deutsch (wie im Konzept (a) vorgesehen), belegen jede
Aussage mit einer nummerierten Quelle und haben `pruefenBis`. Die Häufigen Fragen stehen darum als Teil 7.
Knöpfe in die App stehen als `wege` je Teil (Bestattung, Briefe, Todesfall, Schulden, Vorsorge, Situationen) und im
Kopf-Knopf «Beispiel ansehen» (`WERKZEUG_IN_DER_APP.todesfall`).

**Geänderte Dateien:** `scripts/seiten/todesfall.mjs` (neu), `scripts/seiten/hintergrund.mjs`,
`scripts/build-seiten.mjs` (`WERKZEUG_IN_DER_APP`), `src/components/ErklaerseiteLink.jsx` (`ERKLAERSEITE.todesfall`,
`ZUM_VERSTEHEN.basis.seiten`), `src/Todesfall.jsx` (Link zur Seite in Schritt 1), `src/BetaGate.jsx`
(`ERKLAERSEITEN`), `public/` (neu gebaut, inkl. `sitemap.xml`), Tests `todesfallSeite.test.js` (neu),
`politsystemSeite.test.js`, `appZurErklaerseite.test.js`. **Achtung beim Zusammenführen** mit den anderen
Erklärseiten-Sitzungen: `hintergrund.mjs`, `build-seiten.mjs`, `BetaGate.jsx`, `ErklaerseiteLink.jsx`
(`basis.seiten`!), `sitemap.xml` und die Listen in den Tests werden dort vermutlich auch ergänzt; Einträge
zusammenführen, nicht überschreiben, danach `node scripts/build-seiten.mjs` neu laufen lassen.

**Prüfung am fertigen Text, 07.12.2026:**
- **rechts-pruefer:** Blocker ZGB 579 (Haftung trotz Ausschlagung beim Bau verrutscht: «grössere Zuwendungen»
  falsch; richtig nur bei Zahlungsunfähigkeit, gegenüber Gläubigern, ausgleichungspflichtig, Gutgläubige nur
  soweit bereichert). Dazu: Eintrittsrecht der Geschwister (458/459), Klammer zu 589 in der FAQ, Bestattungs-FAQ
  ohne «Meist» und ohne «erlaubt» (474 Abs. 2 regelt nur die Berechnung), `stand` genauer, 588 vollständig, 590,
  576 Einzahl, 567 Abs. 2 Ausnahme, 559, 181, «Pflichtteile bleiben geschützt». Alles umgesetzt.
- **swiss-precision-pruefer:** Blocker AHVG 29 (auch Erziehungs- und Betreuungsgutschriften), BVG 20a (dritter Weg:
  erhebliche Unterstützung; wirkt auch bei Säule 3a), UVG 29 (Rente, Abfindung oder nichts). Dazu: BVG 18 (Beginn
  der Arbeitsunfähigkeit), BVG 22 allgemein, Reform-Satz (Nationalrat 24.09.2025 zugestimmt, auch laufende Renten
  betroffen), eigene Quelle Parlament 24.078, `stand`, Prüfdatum fürs Merkblatt, «Kinder gleich welchen Alters»,
  Waisen «bis zum Abschluss, längstens 25», ELG Wohnsitz, `pruefenBis` 2027-03-31. Alles umgesetzt.
- **copy-pruefer:** keine Blocker. Umgesetzt: Irrtum-Kasten ohne Widerspruch, «Alles andere hat mehr Zeit; zwei
  Fristen in Teil 3», «Erbschaft» statt «Nachlass», «Erbinnen und Erben», «Ehepartnerin oder Ehepartner» mit
  einem Satz im Vorspann zur eingetragenen Partnerschaft, Fachwörter früh erklärt (öffentliches Inventar,
  ausschlagen, amtliche Liquidation, Ausgleichskasse, Vorschlag), dichte Absätze gegliedert, «Ruhig erklärt»
  gestrichen, die zwei Bestattungsfragen zusammengelegt. Den Titel hat Stebler Studios entschieden; er bleibt.
- **Merkblatt 3.03 selbst gelesen** (pdftotext, Stand 1.1.2026): Anmeldung bei der Ausgleichskasse der letzten
  Beiträge (Ziffer 9), nicht wie zuerst geschrieben «die zuletzt zuständige oder rentenzahlende Kasse»; korrigiert.

**Nachweis:** `node scripts/build-seiten.mjs` ohne Fehler; ganze Testsammlung (651 Dateien): 2 Zeitüberschreitungen
unter Last in nicht berührten Dateien (`erinnerungImBeispiel`, `verstehenAnsichten`), einzeln wiederholt grün;
Seiten-Tests nach den Korrekturen 551 von 551 grün. Seite im Browser (Dev-Server) angesehen, hell; der Link aus dem
Ablauf Todesfall in der App erscheint in Schritt 1 (dunkel geprüft).

**Offen, nicht in dieser Sitzung:** Deploy (nur auf Zuruf); Merkblatt 3.03 im Januar 2027 nachlesen (Test wird am
1.2.2027 rot); Stand der Reform nach der Frühjahrssession 2027 (Test wird am 1.4.2027 rot).

**Nachprüfung der korrigierten Stellen, 07.12.2026:**
- **rechts-pruefer: freigegeben** (Erbrecht und OR). Kleinigkeit übernommen: amtliche Liquidation «soweit das Geld
  reicht», ZGB Art. 595 Abs. 1 in `belegt`.
- **swiss-precision-pruefer: freigegeben** nach einem letzten Satz: In der Unfallversicherung gilt die eingetragene
  Partnerschaft ebenfalls wie ein Witwer (ATSG Art. 13a Abs. 2); die allgemeine Regel im Vorspann hätte hier
  falsch gelesen werden können. Eingefügt.
- Nach dem letzten Bau: Seiten-Tests 555 von 555 grün.

**Barrierefreiheit, 07.12.2026** (a11y-pruefer gegen WCAG 2.1 AA, nachgeholt auf Bitte der Sitzung «Erklärseiten-Matrix»):
**freigegeben, keine Blocker.** Kontraste der Bereichsfarbe Basis gerechnet: alle Textpaare über 4.5:1 (knappstes
4.99:1, Belegziffern auf der `.merke`-Fläche, hell), alle Nicht-Text-Paare über 3:1. Umgesetzt auf dieser Seite:
- Häufige Fragen sichtbar statt im zugeklappten «Ausführlich lesen» (sonst nicht über Überschriften und Suche
  auffindbar, WCAG 2.4.6).
- Wege in die App angekündigt: «(in der App, Beispiel)» statt «(App)».
- `ul.irrtum` mit `aria-label="Häufige Irrtümer"`; Leerzeichen zwischen `.jahr` und `.was` (Lesemodus ohne CSS);
  Weg «Steuern» → «Steuern erklärt».
Nicht auf dieser Seite, weil es den gemeinsamen Rahmen aller Hintergrundseiten betrifft (`scripts/build-seiten.mjs`,
`hintergrundBauen`), als Folgearbeit vermerkt: die sieben Aufklapper heissen alle gleich «Ausführlich lesen, mit
Ausnahmen und Quellen» (in der Liste der Bedienelemente nicht unterscheidbar; Vorschlag: Teiltitel als sr-only-Zusatz);
leeres `div.schicht-bild` bei fehlendem Bild weglassen (wie in `schichtAbschnitt`); ein echtes Trennzeichen zwischen
aufeinanderfolgenden Belegziffern im HTML.
