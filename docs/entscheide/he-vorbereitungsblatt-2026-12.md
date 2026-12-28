# Vorbereitungsblatt Hilflosenentschädigung · Grundlage · 21.12.2026

Punkt **B** aus `docs/entscheide/weplus-luecken-2026-12.md` (Zweig `claude/weplus-luecken`). Ansatz nach Stebler Studios’
Entscheid vom 21.12.2026: Maloja füllt kein amtliches Formular aus, sondern erzeugt lokal ein eigenes Blatt
(Beilage). Die Person überträgt es ins amtliche Formular und unterschreibt dort selbst. Nichts verlässt das Gerät.

**Art:** Grundlage und Variantenwahl. Gebaut wird erst auf Stebler Studios’ «bauen».

---

## 1. Amtliche Grundlage, selbst gelesen am 21.12.2026

### Formulare (Liste ahv-iv.ch/de/Formulare/Formulare → «Leistungen der AHV» bzw. «Leistungen der IV»)

| Wer | Formular | Version | Link |
|---|---|---|---|
| AHV (ganze Altersrente oder EL) | 009.002 «Anmeldung: Hilflosenentschädigung AHV» | 01/24 | `https://www.ahv-iv.ch/p/009.002.d` (`.f`, `.i`) |
| IV, Erwachsene | 001.004 «Anmeldung für Erwachsene: Hilflosenentschädigung IV» | 01/24 | `https://www.ahv-iv.ch/p/001.004.d` |
| IV, Minderjährige | 001.005 «Anmeldung: Hilflosenentschädigung Minderjährige» | 07/26 | `https://www.ahv-iv.ch/p/001.005.d` |

Alle drei sind **Online-Formulare** (Orbeon auf finfo.zas.admin.ch), kein festes PDF. Der Link `/p/…` führt auf
die Einstiegsseite «Hinweise zur Verwendung der E-Formulare». Online senden, speichern oder als PDF drucken.
Gelesen im eingebauten Browser, leeres Formular, nichts eingegeben, nichts gesendet.

**Reihenfolge der Abschnitte zur Hilflosigkeit** (nur die Gliederung, kein Formulartext übernommen):

- 009.002 (AHV), Abschnitt 4: 4.1 sechs alltägliche Lebensverrichtungen (Ankleiden/Auskleiden · Aufstehen/Absitzen/
  Abliegen · Essen · Körperpflege · Notdurft · Fortbewegung/Kontakte), je ja/nein, dazu Art der Hilfe, seit wann
  (Monat/Jahr), wie oft pro Tag oder Woche · 4.2 medizinisch-pflegerische Hilfe · 4.3 wer hilft (letzte 2 Jahre)
  · 4.4 persönliche Überwachung (1–2 Stunden allein möglich?) · 4.5 Bettlägerigkeit · 4.6 Hilfsmittel · 4.7 wer
  das Formular ausgefüllt hat.
- 001.004 (IV Erwachsene), Abschnitt 4: dieselben sechs Verrichtungen, Pflege, Überwachung, Bettlägerigkeit,
  Hilfsmittel; **Abschnitt 5 lebenspraktische Begleitung** (nur zu Hause): selbständig wohnen · Erledigungen und
  Kontakte ausserhalb · Isolation vermeiden · spezialisierter Dienst (bei psychischer Erkrankung) · wer hilft,
  wie viele Stunden pro Woche, seit wann.
- 001.005 (IV Minderjährige), Abschnitt 5: dieselben sechs Verrichtungen · wer hilft · medizinisch-pflegerische
  Hilfe · Überwachung · Hilfsmittel. Dazu Abschnitt 2 Personalien der Eltern, 3.2 Schule.
- In allen drei: Abschnitt 3 (bzw. 4) gesundheitliche Beeinträchtigung: seit wann · Unfall/Schadenereignis/Krankheit
  · **Ärztinnen, Ärzte, Spitäler, Heime** (Name und Adresse, Fachrichtung, wofür, von–bis). Abschnitt 1 Personalien
  mit AHV-Nummer und Zivilstand. 009.002 Abschnitt 2: Ausgleichskasse der Altersrente, Krankenkasse, EL ja/nein,
  bereits HE ja/nein.

Die sechs Verrichtungen sind die Bemessungsgrundlage aus IVV Art. 37 (für die AHV sinngemäss, AHVV Art. 66bis Abs. 1).

### Wo angemeldet wird

- **IV:** «die IV-Stelle, in deren Tätigkeitsgebiet die Versicherten ihren Wohnsitz haben» (IVV Art. 40 Abs. 1
  lit. a, SR 831.201, Fedlex gelesen 21.12.2026). Die Formulare 001.004 und 001.005 fragen unter «Empfängerauswahl»
  nach der IV-Stelle des Wohnkantons.
- **AHV:** AHVV Art. 67 Abs. 1 (SR 831.101, Stand 1.1.2026): Rente **oder Hilflosenentschädigung** wird geltend
  gemacht «durch Einreichen eines ausgefüllten Anmeldeformulars bei der gemäss den Artikeln 122 ff. zuständigen
  Ausgleichskasse». Die Bemessung macht die IV-Stelle (AHVG Art. 43bis Abs. 5). **Aber:** Das Online-Formular
  009.002 (01/24) verlangt unter «Empfängerauswahl»: «Bitte wählen Sie die IV-Stelle Ihres Wohnkantons» und fragt in
  2.1 nach der Ausgleichskasse, welche die Altersrente ausrichtet.
  → **Offen für den rechts-pruefer.** Vorschlag fürs Blatt: «Das Formular 009.002 geht an die IV-Stelle Ihres
  Wohnkantons, so verlangt es das Formular. Die Ausgleichskasse, die Ihre Altersrente zahlt, wird darin genannt.»
  Keine Aussage, die über das hinausgeht, was Formular und Verordnung beide tragen.
- **Wer anmelden darf:** die Person selbst, ihre gesetzliche Vertretung sowie Behörden oder Dritte, die sie
  regelmässig unterstützen oder dauernd betreuen (IVV Art. 66 Abs. 1; für die AHV über AHVV Art. 67 Abs. 1ter).

### Nachzahlung

- **IV:** Merkblatt 4.13 (Stand 1.1.2025) Ziff. 5: Wer sich mehr als ein Jahr nach Entstehen des Anspruchs anmeldet,
  erhält «höchstens für die zwölf der Anmeldung zum Leistungsbezug vorangegangenen Monate». Gesetz: IVG Art. 48
  Abs. 1, Ausnahme Abs. 2 (schon im Code, `hilflos.wartezeitIv`).
- **AHV:** AHVG Art. 46 Abs. 2 (Fedlex, Stand 1.1.2026): dieselbe Zwölf-Monats-Regel für die HE, in Abweichung von
  ATSG Art. 24 Abs. 1; länger nur, wenn der Sachverhalt nicht bekannt sein konnte und die Anmeldung innert zwölf
  Monaten nach Kenntnis erfolgt. **Merkblatt 3.01 nennt diese Regel nicht** (Ziff. 28 gelesen). Bisher stand im
  Code die Zwölf-Monats-Regel nur für die IV.

### Beträge

Unverändert aus `src/data/hilflosenentschaedigung.js` (2026 zitiert aus Merkblatt 4.13 Ziff. 6 und 3.01 Ziff. 28,
heute nachgelesen und gleich; 2027 gerechnet). Auf dem Blatt nur als **Schätzung** mit Quelle und Jahr, nur wenn
ein Grad gewählt ist; sonst die Spanne oder nichts. Den Grad legt die IV-Stelle fest.

## 2. Was aus Maloja aufs Blatt kommt

| Blatt | Quelle in Maloja |
|---|---|
| Name, Geburtsdatum, AHV-Nummer, Zivilstand | `data.basis` (`firstName`, `lastName`, `dateOfBirth`, `ahv`, `maritalStatus`) |
| Adresse | `data.wohnen` (`address`, `postalCode`, `city`) |
| Wer zahlt, Wohnform, Grad (falls gewählt) | Rechner `HilflosenRechner` (Zustand der Ansicht, nicht gespeichert) |
| Hausärztin/Hausarzt | `utils/hausarzt.js` (`hausarztName`, `hausarztTelefon`) aus `data.notfall` |
| Weitere Ärztinnen/Ärzte | `data.notfall.doctorsList` (Name, Fachrichtung, Telefon) |
| Hilfe im Alltag | **leere Linien**, in eigenen Worten, Reihenfolge wie im Formular |

Fehlt etwas, bleibt eine leere Linie. Nichts erfunden, nichts vorbelegt. Keine Bankangaben (die Formulare fragen
sie in «Zahlungsverbindung», das bleibt dem Formular).

## 3. Abgrenzung

- Kein Ausfüllen, kein Nachbau des Formulars, kein Formulartext abgeschrieben (nur die Reihenfolge der Themen).
- Kein Text und keine Gestaltung von We+.
- Beispiel-Modus: Das Blatt liest nur, es schreibt nie (auch nicht im echten Speicher).
- Downloads: Die Merkblätter 4.13 und 3.01 wurden zum Lesen in den Scratchpad geladen (nicht ins Repo).

## 4. Entscheide

- [x] **Gestaltung «Hilfe im Alltag»:** Stebler Studios 21.12.2026, Auswahl-Dialog mit drei Varianten (im echten Maloja,
  Beispiel Maria, 375 px gezeigt) → **C · Karten** (Empfehlung): je Verrichtung eine nummerierte Karte mit ja/nein,
  «Welche Hilfe» (2 Linien), «Seit» und «Wie oft». Verworfen: A Liste (ja/nein bricht bei langen Titeln um),
  B Tabelle (läuft am Handy über den Rand, wenig Schreibplatz).
- **Selbst entschieden (technisch, begründet):** Für wen das Blatt ist («Für mich» / «Für eine Person, die ich
  begleite»): im Pflege-Ablauf vorgewählt «andere», in «Krankheit & IV» «für mich». Bei «andere» bleiben Name,
  Adresse und Ärztinnen leer, damit nicht die eigenen Angaben auf dem Blatt einer anderen Person stehen. Beim Kind
  stehen die eigenen Angaben unter «Eltern». Grad und Schätzung nur auf dem Begleitblatt «nur für Sie», nicht auf
  der Beilage, die an die IV-Stelle geht.

## 5. Nachgelesen nach der Rechtsprüfung (21.12.2026)

- **ATSG Art. 29 Abs. 3** (SR 830.1, Fedlex Stand 1.1.2024, selbst gelesen): Wird eine Anmeldung «bei einer
  unzuständigen Stelle eingereicht», ist für Fristen und Rechtswirkungen trotzdem der Zeitpunkt der Einreichung
  massgebend. **Art. 30:** Alle Durchführungsstellen nehmen versehentlich eingereichte Anmeldungen entgegen und
  leiten sie weiter. → Der offene Punkt AHV (Formular: IV-Stelle, AHVV Art. 67: Ausgleichskasse) verliert sein
  Risiko: das Blatt folgt dem Formular und sagt, dass auch die andere Stelle annimmt und weiterleitet.
- **Ausnahme Nachzahlung:** IVG Art. 48 Abs. 2 und AHVG Art. 46 Abs. 2 zweiter Satz (länger, wer den Sachverhalt
  nicht kennen konnte und sich innert zwölf Monaten nach Kenntnis meldet) → im Fristsatz «in der Regel» plus
  Ausnahme.

## 6. Prüfer (21.12.2026) — kein Blocker

| Prüfer | eingearbeitet | bewusst offen gelassen |
|---|---|---|
| rechts | «ersetzt das Formular nicht», letzte Seite nicht beilegen; AHV-Zuständigkeit mit ATSG Art. 29 Abs. 3/30; Fristsatz mit Ausnahme; AHVV Art. 67 Abs. 1ter genannt; Untertitel dunkel; zweiter Elternteil (001.005 fragt beide) | keine Fusszeile je Druckseite (Browser-Druck kann sie nicht zuverlässig) |
| copy | Fristsatz positiv («Auch eine späte Anmeldung ist möglich»); Überwachung eindeutig (gleiche Richtung wie im Formular, damit das Übertragen stimmt); Isolation ruhiger; fr «annoncé·e»; rm «persunas impotentas»; en-Formulierungen | «Bettlägerig» bleibt (Formularbegriff) |
| swiss-precision | Begleitblatt zeigt wie der Rechner «gerechnet» (2027) bzw. «nicht nachgeführt»; Gründe ohne Betrag; «Behörden» bei der Legitimation (IVV Art. 66 Abs. 1); Stichtag = Druckdatum | amtliche fr/it-Bezeichnung der lebenspraktischen Begleitung für die Gegenlese im Januar |
| qualität | Datum nach Ortszeit; Tests für Kind/Eltern, echtes fr, 2026/2027 | Komponententest für den Knopf (Logik ist in `heBlatt` getestet) |

Was swiss-precision nicht selbst lesen konnte (kein Netz), wurde in dieser Sitzung am Original gelesen:
Empfängerauswahl 009.002 und 001.004 («Bitte wählen Sie die IV-Stelle Ihres Wohnkantons»), ATSG Art. 29/30,
AHVG Art. 43bis Abs. 5 und Art. 46 Abs. 2, AHVV Art. 67 Abs. 1 und 1ter, IVV Art. 40 und 66. 001.005 fragt keinen
Intensivpflege-Aufwand im Abschnitt Hilflosigkeit ab (Abschnitt 5 gelesen).
