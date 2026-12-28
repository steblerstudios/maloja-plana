# Lücken zu We+ schliessen · Plan zur Entscheidung · 21.12.2026

**Auftrag:** Maloja dort ergänzen, wo We+ (weplus.care) vorne liegt, nach Malojas Haltung (ruhig, local-first,
keine Druck- oder Defizitsprache, jede Zahl mit Quelle). Kein Code und kein Text von We+, nur Ideen.
Grundlage: `stebler-studios/founder-lauf/maloja-plana/competitor-matrix.md` § 3, § 5, § 6 und
`stebler-studios/analysen/2026-11-11-leistungen-konzept.md`.

**Art:** Vorschlag. Nichts gebaut. Gebaut wird erst nach dem Ja von Stebler Studios, je Punkt.
Code gelesen am Stand `origin/main` 598b0563f.

---

## 1. Was es schon gibt (Bestand im Code)

| Thema | vorhanden | fehlt |
|---|---|---|
| EL | `Ergaenzungsleistungen.jsx`: Ablauf in 5 Schritten, 2 Fristen mit Kalender; `checkELEligibility` gibt seit 03.11. nur `elPruefen` (keine Rechnung) | EL-Stelle und Formular je Kanton (heute nur «EL-Stelle des Wohnkantons», `direktLinks.js:33`), kein Antragsblatt |
| Hilflosenentschädigung | `HilflosenRechner.jsx` + `data/hilflosenentschaedigung.js`: IV/AHV/Kind, Beträge 2026/27, Quellen | nichts gespeichert, kein Druck, kein Antragsblatt |
| Pflege | `PflegeAblauf` (6 Schritte), `PflegeUebersicht` (Betreuungsgutschrift mit Status), `PflegeEntloehnung`, Lebenszustand `pflegendeAngehoerige` | «Wer übernimmt, wenn ich ausfalle?», jährliche Anmeldung Betreuungsgutschrift als Erinnerung, OR 329i, Druck |
| Notfall | 3 Lagen, Notfall-Dossier (Druck + vCard-QR), Notfallpass, Vorlesekarte | Vertretungsplan, «wen ich betreue», mehrere Kontakte |
| Ausgabe | `openPrintWindow` (Druck-HTML), `dossierGenerator.js`, `briefGenerator.js` mit Vorbelegung, `.ics` | keine PDF-Bibliothek (Absicht: keine neuen Abhängigkeiten) |
| Fachstellen | A5-Flyer mit QR, Beispiel-Modus `demoSpeicher.js` | eigener Einstieg, Name der Stelle (nur Idee `MP-INF-006`) |

Nebenbefund: Im Vorsorge-Rechner zählt die Betreuungsgutschrift bei geteilter Betreuung zu hoch
(`docs/superpowers/plans/2026-11-19-pflege-uebersicht.md` Z. 88).

## 2. Formularlage (Websuche 21.12.2026, vor dem Bau am Original nachlesen)

- **Hilflosenentschädigung: ein Formular für die ganze Schweiz.** AHV-Formular 009.002 «Anmeldung:
  Hilflosenentschädigung AHV» (Stand 07/22, gefunden als Kopie auf [bern.ch](https://bern.ch/themen/gesundheit-alter-und-soziales/sozialversicherungen/hilflosenentschaedigung-und-hilfsmittel/formulare/anmeldung-fur-eine-hilflosenentschadigung-der.pdf));
  für die IV eigenes Formular, Liste auf [ahv-iv.ch/Formulare](https://www.ahv-iv.ch/de/Formulare).
  Wer sich später als ein Jahr nach Entstehen des Anspruchs meldet, erhält höchstens die zwölf Monate vor der
  Anmeldung nachbezahlt ([Merkblatt 4.13](https://ahv-iv.ch/p/4.13.d)).
- **EL: kantonal, teils kommunal.** Zuständig ist meist die kantonale Ausgleichskasse; Ausnahmen u. a. BS, GE, ZH
  ([Merkblatt 5.02](https://ahv-iv.ch/p/5.02.d), [Kantonale Stellen](https://www.ahv-iv.ch/de/Kontakte/Kantonale-Stellen-für-Ergänzungsleistungen)).
  Beispiel BS: eigenes Antragsformular plus Zusatzblatt Grundeigentum ([bs.ch](https://www.bs.ch/themen/finanzielle-hilfe/leistungen/ergaenzungsleistungen/ergaenzungsleistungen-beantragen)).
  Der Anspruch entsteht frühestens mit dem Einreichen des offiziellen Formulars (Merkblatt 5.02).
- **Betreuungsgutschriften:** jährlich anmelden, und zwar während der Betreuung, nicht erst bei der Pensionierung
  ([Merkblatt 1.03](https://ahv-iv.ch/p/1.03.d), [BSV-FAQ](https://faq.bsv.admin.ch/de/betreuung-von-angehoerigen/wen-muss-ich-mich-wenden-um-die-betreuungsgutschrift-zu-erhalten)).

**Was daraus folgt:** Amtliche PDFs nachzubauen oder auszufüllen ist nicht tragbar. Es wären über 26 Fassungen,
die sich ohne Ankündigung ändern; ein falsch übertragenes Feld läge bei Maloja; und es bräuchte eine
PDF-Bibliothek. Tragbar ist ein **eigenes Vorbereitungsblatt** (Beilage): Maloja ordnet, was schon da ist, die
Person überträgt es ins amtliche Formular, legt das Blatt bei und unterschreibt selbst. Nichts verlässt das Gerät.

## 3. Plan, nach Wirkung geordnet

| # | Was | Umfang | Warum zuerst |
|---|---|---|---|
| **A** | **EL-Stelle und Formular je Kanton** (26 Einträge mit Prüfdatum und amtlicher Quelle, Muster `CANTONAL_LINKS_GEPRUEFT`) plus **Vorbereitungsblatt EL** als Druck: Person, Adresse, AHV-Nr., Zivilstand, Renten, Einkommen, Vermögen, Miete aus `data`; Lücken als leere Linien; Belegliste; «Anspruch frühestens ab Einreichen». Kein Betrag (Regel vom 03.11. bleibt). | mittel, 1 Entwurfs-PR | grösster Vorsprung von We+; Frist-Hinweis schützt vor verlorenen Monaten |
| **B** | **Vorbereitungsblatt Hilflosenentschädigung** aus dem Rechner: Angaben zur Person, wer zahlt, Wohnform, offene Felder für Hilfe im Alltag (eigene Worte), Ärztin/Arzt aus dem Notfall-Kapitel, Link aufs nationale Formular, Hinweis «höchstens 12 Monate rückwirkend» | klein, 1 Entwurfs-PR | ein Formular für alle Kantone, sauber abgrenzbar |
| **C** | **Pflege als Übergang:** Blatt «Wer übernimmt, wenn ich ausfalle?» (wen ich betreue, was täglich nötig ist, wer einspringt, wo die Unterlagen liegen) im Notfall-Bereich; jährliche Erinnerung Betreuungsgutschrift (`.ics`); OR 329i (Betreuungsurlaub krankes Kind) im Pflege-Ablauf; Nebenbefund geteilte Gutschrift beheben | mittel, 1–2 Entwurfs-PRs | We+ hat einen Notfallplan, Maloja nur Notfall für sich selbst |
| **D** | **Weitergabe-Fassung für Fachstellen:** erst **Konzept** (Einstieg ohne Konto, Name der Stelle, Beispiel statt echter Speicher, Fristen als Kalenderdatei, AGPL-Frage), kein Bau in dieser Sitzung | Konzept-Datei | braucht eigene Entscheide (Name, Lizenz, Prüfung 2 aus `validate-idea.md`) |

Für jedes sichtbare Blatt zeige ich vor dem Bau 2–3 Varianten mit Empfehlung, im echten Maloja (Beispiel Maria,
375 px, hell/dunkel). Alles nachgeladen, Startbündel bleibt unter 65 kB. Vor jedem PR laufen
`swiss-precision-pruefer`, `rechts-pruefer`, `copy-pruefer`; neue Texte in 5 Sprachen, rm als ungeprüft markiert.

**Bewusst nicht übernommen:** Tagesaufgaben mit Druck, alarmierende Zahlen, KI-Berater, Konto.

## 4. Entscheide

- [x] **Ansatz:** Stebler Studios, 21.12.2026 (Auswahl-Dialog, Antwort «a und b oder aber immer oder nicht?»), gelesen als:
  für EL **und** HE immer das Vorbereitungsblatt. Amtliches PDF ausfüllen nicht gebaut (nur HE möglich,
  bricht bei Formularwechsel); bei Bedarf später neu fragen.
- [x] **Umfang:** Stebler Studios, 21.12.2026: «und alle in verschieden sitzungen bitte», A, B, C, D. Je Punkt eine eigene
  Sitzung mit eigenem Zweig; D nur Konzept.
