# Kantonsvergleich je Kapitel · Matrix

*Angelegt 29.11.2026, Branch `feat/finanzen-bauplan`. Entwurf zur Entscheidung durch Stebler Studios.*
*In den Kapiteln wird hier nichts gebaut. Ziel: jedes Kapitel hat mindestens drei Kantonsvergleiche,
jeder ist geprüft belegt, hat ein Zuhause, und kein Thema steht in zwei Kapiteln.*

Leseregel: **✅ geprüft** = Ebene steht im Kantonsatlas (`src/data/kantonskarten.js`, erzeugt von
`scripts/app-verstehen.mjs`) mit amtlicher Quelle und Wert für alle 26 Kantone.
**🟡 Rohdaten da** = Werte liegen in `kantonsatlas/daten/*.json`, aber nicht als App-Ebene; vor dem Bau
fachlich prüfen lassen. **⚪ Kandidat** = nur eine Quelle genannt, *nicht* geprüft, ob sie Werte je
Kanton liefert. Keine Zahl in dieser Datei ist neu; alle stammen aus den genannten Dateien.

---

## 1 · Bestand: Ebenen im Kantonsatlas (App)

Gemessen 29.11.2026 aus `KARTEN` (11 Ebenen). Alle 11 haben einen Text für alle 26 Kantone.

| Schlüssel | Titel | Einheit | Quelle | CH-Wert | Lücken / Vorbehalt | Atlas-Frucht |
|---|---|---|---|---|---|---|
| `praemie` | Prämie Erwachsene | Fr. im Monat | BAG, Kantonale Prämien 2026/2027 (29.09.2026) | 487.60 | – | Heidelbeere |
| `lastNachIpv` | Prämienlast nach Verbilligung | % Median-Reineinkommen, Rechenwert | ESTV Bundessteuerstatistik 2022 + BAG OKP-Statistik 2025 | 11,1 % (vor IPV: 13,5 %) | Rechenwert, keine Last einer Person | Heidelbeere |
| `steuer` | Steuern bei 80'000 Fr. Lohn | % Bruttolohn | ESTV Steuerbelastung 2026 (Kantonshauptort) | **keiner** | nur Hauptort, ledig, ohne Kinder | Zwetschge (Ausnahme) |
| `miete` | Miete 3 Zimmer | Fr. im Monat | BFS Strukturerhebung 2024, T 09.03.03.01 | 1'446 (Leerwohnungsziffer 0,93 %) | – | Birne |
| `alq` | Arbeitslosenquote | % Erwerbspersonen | SECO, Lage auf dem Arbeitsmarkt Sept. 2026 | 3,0 % | Monatswert | Haselnuss |
| `sozialhilfe` | Sozialhilfequote | % Bevölkerung | BFS Sozialhilfestatistik 2025 | 2,9 % | neue Methode ab 2025 | Zwetschge |
| `el` | Ergänzungsleistungen zur AHV | % Menschen mit Altersrente | BSV EL-Statistik 2025 | 12,3 % | – | Traube |
| `kinderzulage` | Kinderzulage | Fr./Monat je Kind | BSV Familienzulagen 2026 | keiner | nur erster Ansatz | Zwetschge (Ausnahme) |
| `kita` | Abzug für Kinderbetreuung | Fr./Jahr je Kind | ESTV/SSK Kantonsblätter 2026 + Steuermäppchen 2025 | keiner | NE nur 2025, kein fester Höchstbetrag | Zwetschge (Ausnahme) |
| `alimente` | Alimentenbevorschussung | Fr./Monat je Kind, höchstens | je Kanton das Gesetz (Quelle pro Wert) | keiner | **FR und VD nicht gesichert** (VD Stand 2024) | Zwetschge |
| `mindestlohn` | Kantonaler Mindestlohn | Fr./Std., ja/nein-Karte | 5 Kantonsquellen (BS, GE, JU, NE, TI) | keiner | zwei Gruppen, 21 Kantone «kein» | Haselnuss |

Zusätzlich im Atlas, aber an eine Ebene gehängt: **Leerwohnungsziffer** (`miete.vergleich`, BFS 2026) und
**Prämienlast vor Verbilligung** (`lastNachIpv.vergleich`).

**Rohdaten im Atlas, noch keine App-Ebene** (`maloja plana/kantonsatlas/daten/`):

| Datei | Was drin ist | Stand |
|---|---|---|
| `steuern.json` | je Kanton Steuern bei **50'000 / 80'000 / 120'000** Fr. (`p50`, `p80`, `p120`), Franken nach Bund/Kanton/Gemeinde, **günstigste und teuerste Gemeinde** im Kanton | alle 26 vollständig; gleiche ESTV-Quelle wie `steuer` |
| `feiertage.json` | Anzahl und Liste der Feiertage je Kanton, mit Rechtsgrundlage und Link | 26 Kantone; **AI unsicher**, FR/SO/AG/NE regional uneinheitlich |
| `lohn_miete.json` | Medianlohn der **Grossregion** und Mietanteil | nicht je Kanton, nur je Grossregion |

## 2 · Wer zeigt heute was

| Kapitel | Komponente | Ebenen heute | Bildart heute |
|---|---|---|---|
| Wohnen (main) | `MarktSet`, `bereiche/wohnen/zuhause.jsx` | Mietbeiträge (aus dem Werkzeug, nicht Atlas) · `miete` · Leerwohnungsziffer | Kachelkarte · Karte in Stufen · Häuser-Rang |
| Behörden (main) | `KantonsVergleich`, `bereiche/behoerden/zuhause.jsx` | `steuer` · `sozialhilfe` · `el` | dreimal Kachelkarte (Münze, Schirm, Puzzle) |
| Finanzen (Branch) | `FinanzenVergleich`, `bereiche/finanzen/verstehen.jsx` | `steuer` | Rangfolge aus Münzstapeln, Gold |
| Werkzeuge | `VerstehenImWerkzeug` | `alimente` (Trennung), `kinderzulage` + `kita` (Kind bekommen), Links aus Prämien, Steuern, Miete, ALV, Sozialhilfe, EL, Stundenlohn | kleine Karte |

**Doppelt heute:** `steuer` bei Behörden *und* Finanzen.
**Farbe heute im Widerspruch:** `el` hat im Atlas Traube (= Vorsorge), steht aber bei Behörden.

## 3 · Bereichsfarben (aus `src/data/lebensbereiche.js`)

| Kapitel | Schlüssel | Frucht | Ton hell |
|---|---|---|---|
| Wohnen | `wohnen` | Birne | #7E9A4E |
| Finanzen | `finanzen` | Aprikose (≈ Gold) | #C4A870 |
| Versicherungen | `versicherungen` | Heidelbeere | #6E90B0 |
| Gesundheit | `notfall` (Bereich `gesundheit`) | Hagebutte (Orange) | #C67A4A |
| Ausbildung & Arbeit | `ausbildung` (Bereiche `bildung` + `arbeit`) | Baumnuss / Haselnuss | #8A6D4B / #A8895E |
| Behörden | `behoerden` | Zwetschge | #5A6472 |
| Familie | `familie` — **kein eigenes Kapitel** (`chapterKey: null`) | Kirsche | #B96470 |
| Vorsorge | `vorsorge` — **kein eigenes Kapitel** | Traube | #7E6E93 |
| Basis | `basis` (Bereich `person`) | Apfel | #5A7868 |

Hinweis: Familie und Vorsorge sind Lebensbereiche, aber keine Kapitel in `CHAPTER_KEYS`. Ihre Vergleiche
brauchen ein Zuhause: entweder ein Werkzeug (wie heute Kind bekommen, Trennung) oder ein Kapitel, das sie
aufnimmt. **Entscheid nötig.**

## 4 · Matrix · Vorschlag

Regeln aus den Entscheiden vom 29.11.: je Kachel eine eigene Bildart · Häuschen nur bei Wohnen · jede
Ebene in der Farbe ihres Bereichs · kein Thema doppelt.

Bildarten-Vorrat (gebaut oder skizziert): **Kachelkarte** mit Form (Münze, Schirm, Puzzle, Koffer) ·
**Karte in Stufen** · **Rangfolge** (Münzstapel, Häuser) · **Thermometer** (Franchise-Bauart) ·
**Zwei-Gruppen-Karte** (ja/nein, wie Mindestlohn) · neu denkbar: **Spanne von–bis** (Strich mit zwei Enden).

| Kapitel | Vergleich | Status | Bildart (Vorschlag) | Farbe |
|---|---|---|---|---|
| **Wohnen** | Mietbeiträge | gebaut (Werkzeug) | Kachelkarte | Birne |
| | Miete 3 Zimmer | ✅ | Karte in Stufen | Birne |
| | Leerwohnungsziffer | ✅ | Häuser-Rang | Birne |
| **Finanzen** | Steuern bei 80'000 | ✅ gebaut | Rangfolge Münzstapel | Aprikose/Gold |
| | Steuern im eigenen Kanton: günstigste bis teuerste Gemeinde | 🟡 `steuern.json` | Spanne von–bis | Aprikose/Gold |
| | Steuern bei anderem Lohn (50'000 / 120'000) | 🟡 `steuern.json` | Karte in Stufen (oder in den Regler «anderer Lohn» einbauen statt eigene Kachel) | Aprikose/Gold |
| | *Reserve:* Vermögenssteuer · Erbschafts-/Schenkungssteuer · weitere Haushalte | ⚪ | – | – |
| **Gesundheit** | Prämie Erwachsene | ✅ | Kachelkarte Koffer (Commit `47254e02`) | Hagebutte |
| | Prämienlast vor/nach Verbilligung | ✅ | Prämien-Thermometer (geplant) | Hagebutte |
| | Bezugsquote Prämienverbilligung | ⚪ Quelle schon im Atlas benutzt (BAG OKP T 4.02), Wert je Kanton nicht als Ebene | Rangfolge (nicht Häuser) | Hagebutte |
| **Versicherungen** | *keine Ebene mehr* (Prämie und Last gehen zu Gesundheit) | – | – | Heidelbeere |
| | Kantonale Gebäudeversicherung: Monopol ja/nein | ⚪ Quelle: Vereinigung Kantonaler Gebäudeversicherungen (VKG) | Zwei-Gruppen-Karte | Heidelbeere |
| | Prämie Gebäudeversicherung je 1'000 Fr. Versicherungswert | ⚪ VKG-Statistik; nur für Monopol-Kantone denkbar | Rangfolge | Heidelbeere |
| | Kinder- oder Junge-Erwachsene-Prämie | ✅ im Atlas als Altersklasse von `praemie` — aber Thema Prämie gehört zu Gesundheit → **nicht hier**, sonst doppelt | – | – |
| **Ausbildung & Arbeit** | Arbeitslosenquote | ✅ | Karte in Stufen | Haselnuss |
| | Kantonaler Mindestlohn | ✅ | Zwei-Gruppen-Karte | Haselnuss |
| | Feiertage je Kanton | 🟡 `feiertage.json` (AI unsicher, 4 Kantone regional verschieden) | Rangfolge/Zählbild | Haselnuss |
| | *Reserve Bildung:* Maturitätsquote (BFS) · Stipendien je Kanton (BFS Stipendienstatistik) | ⚪ | – | Baumnuss |
| **Behörden** | Sozialhilfequote | ✅ | Kachelkarte Schirm | Zwetschge |
| | Steuer — **wechselt nach Finanzen**, damit nichts doppelt ist | ✅ | – | – |
| | EL zur AHV — Atlas-Farbe ist Vorsorge | ✅ | Kachelkarte Puzzle (heute) | Traube oder Zwetschge? |
| | Einbürgerung: geforderte Wohnsitzdauer im Kanton | ⚪ kantonale Bürgerrechtsgesetze; Rahmen im BüG (SR 141.0) — Werte je Kanton nicht geprüft | Spanne/Rangfolge | Zwetschge |
| **Familie** (Zuhause offen) | Kinderzulage | ✅ | Karte in Stufen | Kirsche (heute Zwetschge-Ausnahme) |
| | Abzug für Kinderbetreuung | ✅ | Rangfolge | Kirsche (heute Zwetschge-Ausnahme) |
| | Alimentenbevorschussung | ✅ mit Vorbehalt FR/VD | Zwei-Gruppen-artig (17 Kantone gleich hoch) | Kirsche |
| **Vorsorge** (Zuhause offen) | EL zur AHV | ✅ | Kachelkarte Puzzle | Traube |
| | Steuer auf Kapitalbezug aus Säule 2/3a | ⚪ ESTV, Steuerbelastung Kapitalleistungen — nicht geprüft | Rangfolge | Traube |
| | (dritte fehlt) | – | – | – |
| **Basis** | Vorschlag: **kein Kantonsvergleich** (Einstieg, Person) | – | – | Apfel |

**Farbfrage:** Steuern, Kinderzulage und Kita-Abzug tragen im Atlas Zwetschge als *Ausnahme* (Aprikose ≈
Gold als Warnfarbe, Kirsche ≈ Rosé nur für «!», siehe `farb-und-daten-system.md`). Die Regel «jede Ebene in
der Farbe ihres Bereichs» widerspricht dieser Ausnahme. Finanzen hat sie mit der Goldskala (Münzen) schon
aufgelöst; für Familie (Kirsche) ist sie offen.

## 5 · Lücken

| Kapitel | geprüft heute | fehlt bis drei | bester Weg |
|---|---|---|---|
| Wohnen | 3 | 0 | fertig |
| Finanzen | 1 | 2 | zwei Ebenen aus `steuern.json` (gleiche ESTV-Quelle, Prüfung nötig) |
| Gesundheit | 2 | 1 | IPV-Bezugsquote (BAG) prüfen |
| Versicherungen | 0 | 3 | Gebäudeversicherung (VKG) prüfen; sonst **Versicherungen ohne Kantonsvergleich** und mit Gesundheit zusammen denken |
| Ausbildung & Arbeit | 2 | 1 | Feiertage (Rohdaten da) — mit der Sitzung «ausbildung-arbeit» abstimmen |
| Behörden | 1–2 | 1–2 | hängt an Steuer und EL; Einbürgerungsfrist prüfen |
| Familie | 3 | 0 | Zuhause klären |
| Vorsorge | 0–1 | 2–3 | Kapitalbezugssteuer (ESTV) prüfen; Zuhause klären |

**Quellen-Kandidaten, Prüfauftrag** (je: liefert sie Werte für alle 26 Kantone, mit Stand, amtlich?):
1. ESTV Steuerrechner, Steuerbelastung: weitere Haushalte (verheiratet, mit Kindern, Rentner/-in), Vermögenssteuer.
2. ESTV, Steuerbelastung Kapitalleistungen aus Vorsorge.
3. ESTV Steuermäppchen bzw. Kantonsblätter: Erbschafts- und Schenkungssteuer (Sätze je Verwandtschaftsgrad — eher Tabelle als Karte).
4. BAG Statistik der OKP, T 4.02: Bezugsquote Prämienverbilligung je Kanton.
5. VKG: Gebäudeversicherung Monopol und Prämiensatz je Kanton.
6. BFS: Maturitätsquote je Kanton; BFS Stipendienstatistik je Kanton.
7. Kantonale Bürgerrechtsgesetze: Wohnsitzdauer im Kanton.

Fachaussagen dazu gehen vor dem Bau an den `swiss-precision-pruefer`.

## 5b · Prüfung der Kandidaten (swiss-precision-pruefer, 29.11.2026 abends)

Steuerwerte nachgerechnet am ESTV-Endpunkt (`POST https://swisstaxcalculator.estv.admin.ch/delegate/ost-integration/v1/maps/income-tax-values/DE`,
2026, ledig, ohne Konfession, 2110 Gemeinden).

| Kandidat | 26 Kantone | Befund | Empfehlung |
|---|---|---|---|
| Steuern bei 50'000 / 120'000 (`p50`, `p120`) | ja | stimmen in allen 26 Kantonen (OW 12,25 nur Rundung) | **aufnehmen** |
| Spanne günstigste bis teuerste Gemeinde | ja | **TI falsch in `steuern.json`**: ESTV 9,9 und 12,4 statt 9,8 und 12,2. Bei TI fehlt ausserdem die Personalsteuer (20 Fr.) in der Aufteilung. **Gleichstände** in ZH, SZ, GL, GR, AG, TI, GE und JU: mehrere Gemeinden teilen sich Tiefst- oder Höchstwert. Dort keinen einzelnen Namen nennen | mit Vorbehalt, **erst nach TI-Korrektur** |
| Feiertage | ja, AI unklar | SECO-Anhang Feiertage (Stand 2024). Gezählt sind Feiertage, die nach ArG dem Sonntag gleichgestellt sind, **keine bezahlten freien Tage**. 21 Kantone haben 9, eine Rangfolge sagt wenig. AR und NE haben 2026 nur 7 | nur mit Vorbehalt, besser als Liste |
| IPV-Bezugsquote (BAG T 4.02) | ja (`last.json`, `ipvQuote`) | zählt auch Auszahlungen für Vorjahre; Leserichtung (gut/schlecht) offen | mit Vorbehalt |
| Gebäudeversicherung (VKG) | **nein** | VKG nennt 19 kantonale Gebäudeversicherungen; welche 7 Kantone fehlen, steht nicht im abrufbaren Text; «Monopol» ≠ Versicherungspflicht | ja/nein-Karte nur nach Erhebung; Prämiensatz: **nicht** |
| Einbürgerung | unklar | BüG Art. 18: «Mindestaufenthaltsdauer von zwei bis fünf Jahren», Kanton und Gemeinde getrennt. Werte je Kanton nicht erhoben | nur nach Erhebung |
| Weitere Haushalte, Vermögenssteuer, Kapitalleistungen, Erbschaft, Maturität, Stipendien | – | Quelle nicht erreicht oder Endpunkt liefert Fehler | **nicht belegt** |

Vorbehalte aus Abschnitt 1 bestätigt (Alimente VD 980 Fr., Fassung 1.7.2024; Feiertage AI `sicher: false`).

## 6 · Entscheide (Stebler Studios)

⟨29.11.2026 abends, Auswahl-Dialog, erste Runde⟩
- **Steuer bei 80'000:** «nur finanzen oder und dan bei behörden finden wir noch was drittes oder?» → Steuer
  **nur bei Finanzen**. Behörden gibt die Münzkarte ab und bekommt einen neuen dritten Vergleich (Suche offen).
- **Familie und Vorsorge:** «beides?» → in den Werkzeugen bleiben **und** ein eigenes Dreier-Set bekommen.
  Wo das Set in der App steht, ist offen (keine eigenen Kapitel in `CHAPTER_KEYS`).
- **Versicherungen:** «Gebäudeversicherung prüfen (Empfohlen)» → VKG-Quelle prüfen, bevor entschieden wird.
- **EL:** «Bleibt bei Behörden, Zwetschge» → EL bleibt bei Behörden, in Zwetschge. Für Vorsorge zählt EL damit
  **nicht** (sonst doppelt); Vorsorge braucht drei eigene Vergleiche.

Stand Behörden damit: Sozialhilfe ✅ · EL ✅ · dritter offen.

⟨29.11.2026 abends, Auswahl-Dialog, zweite Runde, nach der Prüfung in 5b⟩
- **Finanzen:** «Beide (Empfohlen)» → Steuern bei 80'000 (Münzstapel-Rang) · **Spanne günstigste bis teuerste
  Gemeinde** (Strich von–bis) · **Steuern bei 50'000 / 120'000** (Karte in Stufen). Alles Aprikose/Gold.
  **Vorbedingung:** TI in `kantonsatlas/daten/steuern.json` korrigieren (9,9 / 12,4, Personalsteuer in der
  Aufteilung); bei Gleichständen keinen einzelnen Gemeindenamen. → Finanzen hat damit **drei**.
- **Gesundheit:** «Ja, mit Vorbehalt» → Prämie (Kachelkarte Koffer) · Prämienlast (Prämien-Thermometer) ·
  **Bezugsquote Prämienverbilligung** (Rangfolge, Hagebutte), mit Satz: zählt auch Auszahlungen für Vorjahre,
  keine Wertung gut/schlecht. → Gesundheit hat **drei**.
- **Versicherungen:** «Ja/Nein-Karte erheben» → je Kanton belegen, ob es eine kantonale Gebäudeversicherung
  gibt (Zwei-Gruppen-Karte, Heidelbeere). Gibt **einen**; zwei weitere offen.
- **Ausbildung & Arbeit:** «beides» → mit der Sitzung «ausbildung-arbeit» abstimmen **und** Feiertage als
  Liste des eigenen Kantons vormerken (keine Rangfolge, Hinweis: dem Sonntag gleichgestellt, nicht bezahlt;
  AI unsicher). → Arbeitslosenquote · Mindestlohn · Feiertage = **drei**, vorbehaltlich Abstimmung.

**Noch offen:** Behörden (dritter) · Versicherungen (zwei weitere) · Vorsorge (alle drei, EL zählt nicht) ·
Ort des Sets für Familie und Vorsorge.

⟨29.11.2026 abends, Auswahl-Dialog, dritte Runde⟩
- **Ort:** «Familie→Basis, Vorsorge→Vers. (Empfohlen)» → Das Familien-Set (Kinderzulage, Kita-Abzug, Alimente)
  wohnt im **Kapitel Basis** (Fach «Familie»), in Kirsche. Die Vorsorge-Vergleiche wohnen im **Kapitel
  Versicherungen** (Fächer «Berufliche Vorsorge», «Sozialversicherung»), in Traube. Die Werkzeuge behalten ihre Karten.
  → Basis hat damit **drei**. Versicherungen zählt Gebäudeversicherung + Vorsorge zusammen.
- **Behörden, dritter:** «zeige alle optionen bitte» → volle Kandidatenliste unten (7a).
- **Vorsorge:** «was sonst noch gibt, Steuer auf Kapitalbezug, Pflegeheim: Kosten pro Tag, Kantonale Zuschüsse
  zur EL» → alle drei erheben **und** weitere Kandidaten zeigen (7b).

⟨29.11.2026 abends, Antwort der Sitzung «Ausbildung & Arbeit nach Bauplan»⟩ Feiertage passen als dritter Vergleich.
Der Bau folgt dort erst nach dem Ja von Stebler Studios, als **eigenes Bauteil (Liste)**, keine Kachelkarte, denn die Daten liegen nur in
`kantonsatlas/daten/feiertage.json`. Gebaut ist in #940: Mindestlohn als **Münzen**, Arbeitslosenquote als **Häuser**,
über den geöffneten `KantonsVergleich` von Behörden.
⚠️ **Widerspruch zu den Entscheiden vom 29.11.:** Häuschen gehören nur zu Wohnen, und Münzen in Gold stehen für die
Steuer bei Finanzen. Für Arbeit braucht es zwei andere Formen in Haselnuss.
→ Stebler Studios 29.11.2026 abends: **«Ja, neue Formen»**. Mindestlohn und Arbeitslosenquote bekommen andere
Formen als Münzen und Häuser, in Haselnuss. Welche, skizziert die Sitzung «ausbildung-arbeit» (Auftrag weitergegeben).
Skizze dort: Mindestlohn M1 Uhr (Empfehlung) oder M2 Meterstab-Glied; Arbeitslosenquote A1 Haselnuss (Empfehlung) oder
A2 Helm (Artefakt https://claude.ai/artifact/246ehFF6z3UREJyqiS9WHA). Wahl und Bau-Ja holt jene Sitzung ein.
→ Gemeldet von der Sitzung «ausbildung-arbeit», 29.11.2026 abends: Stebler Studios hat dort entschieden: **Mindestlohn =
Waage** (bestehendes Zeichen aus `seitenZeichen.js`), **Arbeitslosenquote = Helm**, beide in Haselnuss. Gebaut in #940
(`ce27d9a1`), die Kachelkarte kennt die Formen `waage` und `helm`. Das Bau-Ja für die Feiertage-Liste ist noch offen.
Formen-Stand damit: Behörden Schirm, Puzzle · Gesundheit Koffer · Arbeit Waage, Helm · Finanzen Münzstapel · Wohnen Häuser.

⟨29.11.2026 abends, Auswahl-Dialog, letzte Runde⟩
- **Versicherungen, dritter:** «pflegeheim etc könnte doch zur vorsorge....» → **Pflegeheim: Vollkosten pro Tag** wird der
  dritte Vergleich, als Teil der Vorsorge (Traube). Vorbehalt: selbst gerechnet aus BFS SOMED 2025, mit dem
  Anteil der Krankenkasse, nicht der Betrag auf der Rechnung. Vor dem Bau rechnet der `swiss-precision-pruefer` nach.
- **Kapitalbezug:** «Beide Beträge (Empfohlen)» → Umschalter **100'000 / 500'000 Fr.**, damit man sieht, dass die
  Rangfolge kippt. Titel nennt den Fall (ledig, ohne Kinder, Auszahlung mit 65, Kantonshauptort, Steuerjahr 2026).

## 8 · Ergebnis: drei Vergleiche je Kapitel

| Kapitel | 1 | 2 | 3 | Farbe | Vor dem Bau zu tun |
|---|---|---|---|---|---|
| **Wohnen** | Mietbeiträge · Kachelkarte | Miete 3 Zimmer · Karte in Stufen | Leerwohnungsziffer · Häuser-Rang | Birne | – (gebaut) |
| **Finanzen** | Steuern bei 80'000 · Münzstapel-Rang | Spanne günstigste–teuerste Gemeinde · Strich von–bis | Steuern bei 50'000 / 120'000 · Karte in Stufen | Aprikose/Gold | TI in `steuern.json` korrigieren; Gleichstände ohne Einzelnamen |
| **Gesundheit** | Prämie Erwachsene · Kachelkarte Koffer | Prämienlast vor/nach Verbilligung · Prämien-Thermometer | Bezugsquote Prämienverbilligung · Rangfolge | Hagebutte | Satz zum Vorbehalt (Vorjahre, keine Wertung) |
| **Ausbildung & Arbeit** | Arbeitslosenquote · Kachelkarte Helm | Mindestlohn · Kachelkarte Waage | Feiertage · Liste des eigenen Kantons | Haselnuss | Bau-Ja Feiertage (Sitzung «ausbildung-arbeit»); AI unsicher |
| **Behörden** | Sozialhilfequote · Kachelkarte Schirm | EL zur AHV · Kachelkarte Puzzle | SKOS-Verankerung · Bildart offen | Zwetschge | Widerspruch bei der SKOS klären (6 Kantone), Anfrage durch Stebler Studios |
| **Versicherungen** (mit Vorsorge) | Gebäudeversicherung ja/nein · Zwei-Gruppen-Karte (Heidelbeere) | Steuer auf Kapitalbezug 100'000 / 500'000 · Rangfolge mit Umschalter (Traube) | Pflegeheim Vollkosten pro Tag · Bildart offen (Traube) | Heidelbeere + Traube | V8 nur durch Ausschluss belegt; V2 nachrechnen lassen |
| **Basis** (Familie) | Kinderzulage · Karte in Stufen | Abzug für Kinderbetreuung · Rangfolge | Alimentenbevorschussung · Bildart offen | Kirsche | Alimente FR/VD nicht gesichert; Farbe Kirsche statt Zwetschge-Ausnahme |

**Doppelt:** keines. Die Steuer steht nur bei Finanzen, die EL nur bei Behörden, Prämie und Prämienlast nur bei Gesundheit.
**Formen:** Wohnen Häuser · Finanzen Münzstapel · Gesundheit Koffer · Arbeit Helm, Waage · Behörden Schirm, Puzzle. Offen
sind die Formen für SKOS, Pflegeheim, Alimente und die Gebäudeversicherung. Keine darf eine schon vergebene wiederholen.

## 10 · Zwei Reihen für Kapitel mit zwei Lebensbereichen

⟨29.11.2026 abends, Stebler Studios⟩ «was passiert wenn jemand keine kinder hat der braucht auch drei basis angaben und die
kinder können dann zweite reihe machen darunter dass selbe bei der kat gesundheit und versicherung statt drei sind dann 6
… dito mit ausbildung und arbeit». Auf die Rückfrage: **«Ja, genau so»**. Zur Anzeige: **«wenn sie passt dann auf, wenn
nicht dann zugeklappt»**.

**Regel:** Ein Kapitel mit zwei Lebensbereichen hat **zwei Reihen mit je drei Vergleichen**. Die erste Reihe gilt für alle.
Die zweite steht darunter: **offen, wenn sie zur Person passt, sonst zugeklappt** (nie versteckt).

| Kapitel | Reihe 1 (alle) | Reihe 2 (offen, wenn passend) | fehlt |
|---|---|---|---|
| Basis | **Person**: neu, 3 fehlen | **Familie**: Kinderzulage · Kita-Abzug · Alimente | 3 |
| Versicherungen | **Versicherungen**: Gebäudeversicherung + 2 fehlen | **Vorsorge**: Kapitalbezug · Pflegeheim + 1 fehlt | 3 |
| Ausbildung & Arbeit | **Arbeit**: Arbeitslosenquote · Mindestlohn · Feiertage | **Ausbildung**: neu, 3 fehlen | 3 |
| Gesundheit (`notfall`) | **Gesundheit**: Prämie · Prämienlast · IPV-Bezugsquote | **Notfall**: neu, 3 fehlen | 3 |

Welche Reihe oben steht und wann «passend» gilt (Kinder erfasst, Alter, in Ausbildung …), legt der Bau fest. Hier ist nur
der Vorschlag notiert. Die Reihenfolge Ausbildung/Arbeit ist offen.

### 10b · Prüfung der Kandidaten für die neuen Reihen (2 × swiss-precision-pruefer, 29.11.2026 abends)

Werte gesichert in `docs/design/kantonsvergleich-daten/` (eine JSON je Kandidat, mit Quelle, URL, Definition).

| Reihe | Nr | Kandidat | alle 26 | Stand | Spanne (CH) | Falle | Empfehlung |
|---|---|---|---|---|---|---|---|
| Person | P1 | Amtssprache(n) | nein, keine Übersicht | – | – | Sprache des Kantons ≠ Sprache der Gemeinde (BE, FR, VS, GR) | erst nach Erhebung aus 26 Verfassungen |
| Person | P2 | Anmeldefrist nach Umzug | nein | – | – | je Kanton oder Gemeinde verschieden | nur nach 26 Gesetzen |
| Person | P3 | Lebenserwartung bei Geburt | ja, BFS | 2018/2023 | 80,5–83,7 J. (CH M 81,6 / F 85,5) | nur getrennt nach Männern und Frauen; BE mit Moutier | **ja** |
| Person | P4 | Ausländeranteil | ja, BFS STATPOP (selbst gerechnet) | 31.12.2025 | 13,0–41,9 % (27,7 %) | schwache Aussage, heikel | eher nein |
| Notfall | N1 | Ärzt:innen Grundversorgung pro 1000 | ja, BFS MAS (selbst gerechnet) | 2024 | 0,60–1,73 (1,08) | nur Praxen, nach Kanton der Praxis | **ja** |
| Notfall | N2 | Akutbetten pro 1000 | **nein, 21/26** (UR, OW, NW, SH, AI gesperrt) | 2025 | – | Zentrumsspitäler | **nein** |
| Notfall | N3 | Nutzung der Notfallstationen pro 1000 | ja, Obsan | 2025 | 109–383 (237) | Nutzung, keine Qualität; mehr ist nicht besser | **ja**, mit Erklärsatz |
| Notfall | N4 | Rettungsdienst | nein | – | – | – | nein |
| Notfall | N5 | Apotheken pro 100'000 | ja, BFS T 14.04.05.02 | 2023 | 2,6–58,1 (20,5) | Selbstdispensation in der Deutschschweiz | **ja**, mit Erklärsatz |
| Ausbildung | A1 | Gymnasiale Maturitätsquote | ja, BFS | Mittel 2023–2025 | 12,8–34,4 % (23,5 %) | keine Qualitätsaussage (Lehre vs. Gymnasium) | **ja** |
| Ausbildung | A2 | Stipendien: Anteil Bezüger:innen | ja, BFS | 2025 | 2,7–14,3 % (7,1 %) | viele Bezüger:innen ≠ hohe Beträge | **ja** (evtl. mit Median-Betrag) |
| Ausbildung | A3 | Gymnasium 3 oder 4 Jahre | nicht belegt (EDK/IDES gesperrt) | – | – | – | nein |
| Ausbildung | A4 | Abschlussquote Sek II | ja, BFS (**Vorergebnisse**) | Mittel 2023–2025 | 86,0–95,1 % (90,8 %) | enge Spanne | möglich |
| Ausbildung | A5 | Berufsmaturitätsquote | ja, BFS | 2024 | 8,8–22,0 % (15,2 %) | läuft gegen A1; nur zusammen mit A1 | möglich |
| Versicherungen | S1 | Hausrat gegen Feuer obligatorisch | nein, nur VD und NW belegt | 2026 | – | Rest nicht belegt | erst nach 26 Gesetzen |
| Versicherungen | S2 | Elementar-/Erdbebendeckung | keine Unterscheidung | – | – | Elementar überall; Erdbeben-Pool freiwillig | **nein** |
| Versicherungen | S3 | Motorfahrzeugsteuer | nicht belegt amtlich | – | – | nur TCS (privat) | nein |
| Vorsorge | V7 | Anteil ab 65 | ja, BFS (selbst gerechnet) | 31.12.2025 | 16,7–24,3 % (19,8 %) | hilft Einzelnen wenig | möglich |
| Vorsorge | V10 | Pflegeheimplätze je 1000 ab 80 | ja, BFS SOMED + STATPOP (selbst gerechnet) | 1.1.2025 | 139,2–289,7 (186,7) | nach Kanton des Heims (AR hoch) | **ja**, mit Hinweis |

**Stand:** Notfall und Ausbildung haben je drei belegte Kandidaten. Bei Vorsorge reicht V10 für drei. Person hat nur einen
fertig belegten Kandidaten (P3), dazu zwei Erhebungsaufträge (P1, P2). Versicherungen hat ausser der Gebäudeversicherung
**keinen** belegbaren zweiten oder dritten.

### 10c · Entscheide zu den zweiten Reihen (29.11.2026 abends, Auswahl-Dialog nach `kantonsvergleich-zwei-reihen.html`)

- **Notfall:** «Ja, alle drei» → Hausärzt:innen pro 1000 (N1) · Nutzung der Notfallstationen pro 1000 (N3, mit Satz
  «mehr ist nicht besser») · Apotheken pro 100'000 (N5, mit Satz zur Medikamentenabgabe in Arztpraxen). Farbe Vogelbeere.
  → Gesundheit hat **zwei volle Reihen**.
- **Ausbildung:** «Matur, Stipendien, Berufsmatur» → Gymnasiale Maturitätsquote (A1) · Stipendien, Anteil Bezüger:innen
  (A2) · Berufsmaturitätsquote (A5). A1 und A5 nur **zusammen** zeigen, sie laufen gegeneinander. Farbe Baumnuss.
  → Ausbildung & Arbeit hat **zwei volle Reihen**.
- **Person:** «Erheben lassen» → Lebenserwartung (P3) ist gesetzt. Amtssprache(n) (P1) und Anmeldefrist nach dem Umzug
  (P2) werden aus den 26 Kantonsquellen erhoben. Läuft (swiss-precision-pruefer).
- **Versicherungen:** «Hausrat erheben lassen» → prüfen, in welchen Kantonen Hausrat gegen Feuer Pflicht ist (S1). Läuft.
  Vorsorge nimmt Pflegeheimplätze je 1000 ab 80 (V10) als dritten → Vorsorge-Reihe **voll**.

**Noch offen:** Person (2 in Erhebung) · Versicherungen (S1 in Erhebung; danach fehlt immer noch einer).

⟨29.11.2026 spätabends, nach den Erhebungen⟩ Daten gesichert in `kantonsvergleich-daten/` (`p1-amtssprache.json`,
`p2-anmeldefrist.json`, `s1-hausrat.json`).
- **Person:** «Beide nehmen» → Lebenserwartung (P3) · **Anmeldefrist nach dem Umzug** (P2: 25/26 belegt, 23× 14 Tage,
  TI und VD 8 Tage, VD mit Bedingung; AI widersprüchlich 8/14 → offen bis zur Klärung; Karte mit markierten Ausnahmen,
  keine Rangliste) · **Amtssprache(n)** (P1: nur 15 Verfassungen nennen sie; eigene Gruppe «Verfassung schweigt»,
  nie mit Annahme füllen; Notiz Gemeindesprache BE, FR, VS, GR). → Person-Reihe **voll**.
- **Hausrat-Pflicht (S1):** Pflicht in 4 Kantonen (VD, NW Monopol; FR, JU frei wählbar). In 22 Kantonen ist «keine Pflicht
  gefunden», davon 8 nur mit mittlerer Sicherheit (UR, SZ, OW, AI, TI, VS, NE, GE). Legende darum «keine Pflicht gefunden».
- **Versicherungen, dritter:** Stebler Studios: «was gäbe es da noch für gute zahlen oder themen oder statistiken die uns
  helfen könnten… behörden müssen noch in die matrix» → weitere Kandidaten suchen; die Übersichtsseite um alle Kapitel ergänzen.
  Übersicht ergänzt (`kantonsvergleich-zwei-reihen.html`, jetzt alle sieben Kapitel). Für den dritten Vergleich gewählt zum Prüfen:
  «was noch?, IV-Rentenquote, Beitrag Familienausgleichskasse, Verkehrsunfälle pro 1000, Hunde-Haftpflicht Pflicht» →
  I1 IV-Rentenquote · I2 FAK-Beitragssatz · I3 Verkehrsunfälle · I4 Hundehaftpflicht, dazu als «was noch»:
  I5 kantonale Mutterschaftsleistungen · I6 kantonale Arbeitslosenhilfe nach Aussteuerung · I7 Feuerwehr-Ersatzabgabe. Prüfung läuft.

## 9 · Vorarbeiten vor dem Bau (Stand 29.11.2026, abends)

- ✅ **TI in `steuern.json` korrigiert.** Günstigste Gemeinde 9,9 %, teuerste 12,4 %, nach ESTV-Abruf vom 29.11.2026.
  Kantonsatlas-Commit `3bf6fc2`, Seite neu erzeugt. Die App liest diese Felder nicht (geprüft per grep).
  Gegenprobe über alle 26 Kantone: Sonst stimmen alle Tiefst- und Höchstwerte mit der ESTV überein. **Gleichstände
  gibt es in 10 Kantonen**, nicht in 8: ZH, SZ, GL, GR, AG, TI, VS, NE, GE, JU. Dort beim Bau keinen einzelnen Namen nennen.
  Die TI-Personalsteuer (20 Fr.) bleibt als offene Frage im Atlas-README vermerkt.
- ⚠️ **B4 «Anzahl Gemeinden»: Zahlen nicht übernehmen.** Die Prüfung nannte BFS-Werte je Kanton, z. B. ZH 151 und AG 231.
  Die ESTV zählt für 2026 aber ZH 160 und AG 196, bei gleichem Total von 2110. Die Zuordnung je Kanton ist damit
  fraglich. B4 ist nicht gewählt. Die Skizze `behoerden-dritter-vergleich.html` zeigt diese Zahlen nur zur Wahl.
- 📝 **SKOS-Anfrage als Entwurf:** `docs/design/skos-anfrage-entwurf.md`. Nicht gesendet, senden kann nur Stebler Studios.
- ✅ **Pflegeheim: amtlicher Wert gefunden, keine eigene Rechnung nötig.** BFS, Karte «Kosten der Pflegeheime», Indikator
  **«Gesamtkosten pro Beherbergungstag»**, Jahr 2025, Datenstand 23.11.2026 (https://statistik.admin.ch/de/asset/37003567).
  Werte für alle 26 Kantone und die Schweiz (360 Fr.), von UR 288 bis GE 449. Gesichert in
  `docs/design/kantonsvergleich-daten/pflegeheim-2025.json`. Nachgerechnet aus px-x-1404010100_305 ÷ _301: Bei 22 Kantonen
  stimmt es auf 5 Rappen, LU, SG, VD und GE weichen um höchstens 1.15 Fr. ab. Der erste Ansatz mit _303 war falsch und
  lag 5 bis 18 Fr. zu hoch. **Beim Bau:**
  - Wortlaut «Gesamtkosten pro Beherbergungstag».
  - Ein Satz sagt, dass Krankenkasse, Kanton/Gemeinde und Bewohnende sich die Kosten teilen und die eigene Rechnung deutlich tiefer ist.
  - Immer mit Stand-Jahr. Der Wert ist ein Durchschnitt über alle Pflegestufen und zählt nach dem Kanton des Heims.
  - Den Eigenanteil je Kanton gibt das BFS nicht heraus: nicht belegt.

  Pflegeheim ist damit nicht mehr «mit Vorbehalt», sondern **belegt**. Der Vorbehalt in der letzten Runde oben
  («selbst gerechnet») ist damit überholt.

## 7 · Volle Kandidatenlisten (alle ⚪, nichts geprüft)

⟨29.11.2026 abends, Stebler Studios auf den Vorschlag «B1, B3, V5 dazu»: «alle oder» → **alle Kandidaten B1–B7 und
V1–V7 prüfen lassen**, danach wählen.⟩

### 7a · Behörden (Zwetschge)

| Nr | Kandidat | Mögliche Quelle | Bildart | Einschätzung |
|---|---|---|---|---|
| B1 | Einbürgerung: geforderte Wohnsitzdauer im Kanton | BüG Art. 18 (Rahmen 2–5 Jahre) + 26 kantonale Bürgerrechtsgesetze | Spanne / Rang | stark, viel Erhebung |
| B2 | Einbürgerung: kantonale Gebühr | kantonale Gebührentarife | Rangfolge | oft Kanton + Gemeinde getrennt; schwer vergleichbar |
| B3 | Stimm- und Wahlrecht für Ausländer:innen (Kanton / Gemeinde / keins) | Kantonsverfassungen | Karte in drei Gruppen | klar, gut belegbar |
| B4 | Anzahl Gemeinden | BFS, Amtliches Gemeindeverzeichnis | Rangfolge / Zählbild | sicher, Aussage schwach |
| B5 | Frist für die Steuererklärung (und ob Verlängerung kostet) | kantonale Steuerverwaltungen | Kalender / Rang | alltagsnah; Thema Steuer → Grenze zu Finanzen klären |
| B6 | Sozialhilfe: ob die SKOS-Richtlinien im Kanton verbindlich sind | SKOS, Übersicht der Kantone; kantonale Sozialhilfegesetze | Zwei-Gruppen-Karte | passt zur Sozialhilfequote |
| B7 | Stimmrechtsalter | Kantonsverfassungen | Zwei-Gruppen-Karte | nur Glarus abweichend (zu prüfen) → sagt wenig |

**Prüfung 7a** (swiss-precision-pruefer, 29.11.2026 abends):

| Nr | Übersicht für alle 26 | Befund | Empfehlung |
|---|---|---|---|
| B1 | nein, 26 Bürgerrechtsgesetze | BüG Art. 18 Abs. 1: «Mindestaufenthaltsdauer von zwei bis fünf Jahren»; laut SEM in Gemeinde **und** Kanton, also zwei Fristen | mit Vorbehalt, viel Erhebung |
| B2 | nein, amtlich verneint | SEM: «zu welchen das SEM keine Angaben machen kann»; BüG Art. 35 «höchstens kostendeckend» | **nicht** |
| B3 | nein | belegt: Kanton NE; Gemeinde FR, VD, GE; Gemeinde auf Wunsch GR, BS, AR (KV 1995); JU offen (Gesetz); 17 Kantone nicht belegt; **AR neue Verfassung ab 01.01.2027** | mit Vorbehalt, Stichtag nötig |
| B4 | **ja**, BFS-Gemeindeverzeichnis (API) | 2110 Gemeinden am 29.11.2026; Fusionen zum 1.1. → nur mit Stichtag | **aufnehmen** (Aussage schwach) |
| B5 | nein | DBG Art. 124 nennt kein Datum; Frist und Verlängerung meist Verwaltungspraxis; Grenze zu Finanzen | **nicht** |
| B6 | ja, SKOS-Monitoring 2024 (aktualisiert Jan. 2026) | Tabelle 1 und Anhang widersprechen sich (UR, TI, VS, NE, BS, BL); SKOS: «Grad der Übereinstimmung» zählt mehr als die Verankerung | mit Vorbehalt, erst nach Klärung bei der SKOS |
| B7 | nein | nur GL 16 belegt (KV GL Art. 56); dass alle übrigen 18 haben, nicht belegt | **nicht** |

⟨29.11.2026 abends, Stebler Studios nach der Skizze `behoerden-dritter-vergleich.html`: **«B6 SKOS»**⟩ → Der dritte
Behörden-Vergleich ist die **Verankerung der SKOS-Richtlinien** (Gesetz / Verordnung / nur Handbuch), in Zwetschge,
neben der Sozialhilfequote. **Vorbedingung vor dem Bau:** den Widerspruch zwischen Tabelle 1 (Monitoring 2024) und
dem Anhang vom Januar 2026 bei UR, TI, VS, NE, BS und BL klären, bei der SKOS. Nachfragen ist ein Schritt nach aussen,
den nur Stebler Studios auslöst. Wortwahl: «wie fest verankert», nicht «verbindlich ja/nein» (SKOS: der «Grad der
Übereinstimmung» zählt mehr). Bildart noch offen; Schirm (Sozialhilfe) und Puzzle (EL) sind vergeben.
→ Behörden hat damit **drei**: Sozialhilfequote · EL · SKOS-Verankerung.

### 7b · Vorsorge (Traube, im Kapitel Versicherungen)

| Nr | Kandidat | Mögliche Quelle | Bildart | Einschätzung |
|---|---|---|---|---|
| V1 | Steuer auf Kapitalbezug (2. Säule / 3a) | ESTV, Steuerbelastung Kapitalleistungen | Rangfolge | **gewählt zum Erheben**; erster Abruf scheiterte |
| V2 | Pflegeheim: Kosten pro Tag | BFS, Statistik der sozialmedizinischen Institutionen (SOMED) | Rangfolge | **gewählt zum Erheben** |
| V3 | Kantonale Zuschüsse zur EL (Beihilfen, Zusatzleistungen) | kantonale Gesetze | Zwei-Gruppen-Karte | **gewählt zum Erheben**; viel Arbeit |
| V4 | Anteil Heimbewohnende mit EL | BSV, EL-Statistik (Quelle schon im Atlas) | Rangfolge | Thema EL steht bei Behörden → Doppelung prüfen |
| V5 | Höchster Eigenanteil an den Pflegekosten im Heim | KVG Art. 25a Abs. 5 (Rahmen) + kantonale Regeln | Rangfolge | alltagsnah für Angehörige |
| V6 | Lebenserwartung mit 65 | BFS, Lebenserwartung nach Kanton | Karte in Stufen | ob BFS das je Kanton führt: prüfen |
| V7 | Anteil Menschen über 65 | BFS STATPOP | Karte in Stufen | sicher, Aussage für Einzelne schwach |
| V8 | Gebäudeversicherung ja/nein | VKG + kantonale Gesetze | Zwei-Gruppen-Karte | **schon entschieden** (Versicherungen) |

**Prüfung 7b** (swiss-precision-pruefer, 29.11.2026 abends). Rohdaten lagen nur im Scratchpad. Neu abrufbar über die
genannten Endpunkte.

| Nr | alle 26 | Befund | Empfehlung |
|---|---|---|---|
| V1 Kapitalbezug | **ja** | ESTV-Endpunkt `POST https://swisstaxcalculator.estv.admin.ch/delegate/ost-integration/v1/maps/capital-tax-values/DE`, Körper `{"massExportModelId":1,"taxGroup":99,"years":[2026],"capitals":[100000,500000],"confession1":4,"confession2":4,"belastungsVergleich":2,"output":1}`. Fester Fall: «Lediger Mann (ohne Kinder), Auszahlung mit 65», ohne Konfession, Kantonshauptort. **Die Rangfolge kippt mit dem Betrag** (bei 100'000 Fr. ist SZ am günstigsten, bei 500'000 Fr. liegt SZ im Mittelfeld). Die Bundessteuer ist überall gleich. Bei 100'000 Fr.: am günstigsten SZ 1'926, ZG 2'734, SH 3'079; am teuersten AR 7'937, TG 6'561, JU 6'174. Bei 500'000 Fr.: am günstigsten AI 25'701, SH 26'242, NW 27'546; am teuersten AR 49'543, JU 48'183, BS 47'251 | **aufnehmen**, Betrag und Fall im Titel |
| V2 Pflegeheim/Tag | ja, aber selbst gerechnet | BFS SOMED 2025 (px-x-1404010100_305 Buchhaltung ÷ _303 Pflegetage). Ergibt **Vollkosten** inkl. KVG-Anteil, nicht den Betrag auf der Rechnung, etwa 294 (UR) bis 458 (GE) Fr. Zähler und Nenner sind nicht deckungsgleich. Einen amtlichen Wert «Kosten pro Tag» gibt es nicht | mit Vorbehalt |
| V3 EL-Zuschüsse | nein | ELG Art. 2 Abs. 2 erlaubt sie nur; es gibt keine Übersicht | **nicht** |
| V4 Heim mit EL | – | wäre doppelt zur EL bei Behörden | **nicht** |
| V5 Eigenanteil Pflege | nein | belegt ist nur die Obergrenze des Bundes: KVG Art. 25a Abs. 5, 20 % von 115.20 Fr. (KLV Art. 7a) = 23.04 Fr./Tag. Die BFS-«Pflegetaxen» messen etwas anderes | **nicht** |
| V6 Lebenserwartung 65 | nein | je Kanton nur ab Geburt, oder in einer alten Tabelle von 2013–2016 | **nicht** |
| V7 Anteil 65+ | ja | BFS STATPOP 2025 (px-x-0102010000_101) | mit Vorbehalt, Aussage schwach |
| V8 Gebäudeversicherung | ja | VKG: «Die 19 Kantonalen Gebäudeversicherungen». Liste mit 18 Namen + GVB Bern. **Ohne kantonale Gebäudeversicherung: AI, GE, OW, SZ, TI, UR, VS**. Belegt nur durch Ausschluss, eine direkte Bestätigung je Kanton fehlt. Ob es dort eine Pflicht bei privaten Versicherern gibt, ist nicht belegt | **aufnehmen**, ja/nein, ohne Prämien |

### 10d · Versicherungen, dritter Vergleich (29./30.11.2026)

Prüfung I1–I7 (Daten in `kantonsvergleich-daten/i*.json`):
- **I1 IV-Rentenquote:** belegt für alle 26 Kantone, BSV Dez. 2025, von 2,51 % (ZG) bis 5,75 % (BS), CH 4,17 %. Braucht einen Erklärsatz und keine Rangliste.
- **I2 FAK-Beitragssatz:** belegt, aber für Privatpersonen wenig nützlich.
- **I3 Unfälle mit Personenschaden pro 1000:** belegt, BFS/ASTRA 2025, von 1,31 (AI) bis 3,38 (UR), CH 1,98. Gezählt nach Unfallort.
- **I4 Hundehaftpflicht:** 17 Kantone mit Pflicht belegt, 9 offen.
- **I5, I6:** nur Titel gefunden, nicht belegt. **I7:** nicht erhoben.

Stebler Studios auf die Wahl I1 / I3 / I4: «hmm und vielleicht was anderes wie viele menschen sind nicht versichert oder was
auch immer oder wie viel sind doppelt versichert und zahlen zu viel usw» → neue Prüfung J1–J7: nicht versichert,
Zahlungsausstände KVG Art. 64a, schwarze Liste, höchste Franchise, alternative Modelle, Doppelversicherung, Kassenwechsel.
Läuft. Offene Frage dabei: Gehört das Versicherungsverhalten bei der Krankenkasse zu Versicherungen (Fach «Grundversicherung»)
oder zu Gesundheit?

Prüfung J1–J7 (BAG, Statistik der OKP 2025, Stand 24.11.2026; Daten in `kantonsvergleich-daten/j*.json`):
- Für alle 26 Kantone belegt sind nur **J2a** und **J5**:
  - **J2a:** Zahlungen der Kantone für Prämienausstände nach KVG Art. 64a, in Fr. je versicherte Person. Von 3.16 (AI) bis 138.90 (NE), CH 40.80.
  - **J5:** Anteil in alternativen Modellen, von 73,7 % (ZG) bis 89,5 % (JU), CH 81,6 %.
- Nicht belegt bzw. nicht für alle Kantone:
  - J1 «nicht versichert»
  - J2b Personen mit Ausständen (nur 22/26)
  - J3 schwarze Liste, J4 Franchise 2500 und J7 Kassenwechsel (alle drei nur für die ganze Schweiz)
  - J6 «doppelt versichert, zahlt zu viel» (gar nicht belegt)

⟨30.11.2026, Auswahl-Dialog⟩ **«A: unbezahlte Prämien»** → der dritte Vergleich bei Versicherungen ist **J2a**, was der Kanton
je versicherte Person für unbezahlte Krankenkassenprämien zahlt. Er steht im Fach «Grundversicherung», in Heidelbeere.
Ein Satz muss erklären, dass es um Verlustscheine geht, rund zwei Jahre nach der Betreibung, und dass rund zwei Drittel ihre
Ausstände vorher bezahlen. Doppelt ist das nicht: Prämie, Prämienlast und Prämienverbilligung stehen bei Gesundheit.
→ Die Reihe Versicherungen ist **voll**: Gebäudeversicherung · Hausrat-Pflicht · unbezahlte Prämien.

## 11 · Ergebnis mit zwei Reihen (Stand 30.11.2026)

| Kapitel | Reihe 1 (für alle) | Reihe 2 (offen, wenn passend, sonst zugeklappt) |
|---|---|---|
| Wohnen | Mietbeiträge · Miete 3 Zimmer · Leerwohnungsziffer | – |
| Finanzen | Steuern 80'000 · Gemeinde-Spanne · Steuern 50'000/120'000 | – |
| Behörden | Sozialhilfequote · EL · SKOS-Verankerung | – |
| Basis | **Person:** Lebenserwartung · Anmeldefrist nach Umzug · Amtssprache(n) | **Familie:** Kinderzulage · Kita-Abzug · Alimente |
| Versicherungen | **Versicherungen:** Gebäudeversicherung · Hausrat-Pflicht · unbezahlte Prämien | **Vorsorge:** Kapitalbezug 100'000/500'000 · Pflegeheim Gesamtkosten/Tag · Pflegeheimplätze je 1000 ab 80 |
| Ausbildung & Arbeit | **Arbeit:** Arbeitslosenquote (Helm) · Mindestlohn (Waage) · Feiertage (Liste) | **Ausbildung:** Maturitätsquote · Stipendien · Berufsmaturitätsquote |
| Gesundheit | **Gesundheit:** Prämie (Koffer) · Prämienlast (Thermometer) · IPV-Bezugsquote | **Notfall:** Hausärzt:innen · Nutzung Notfallstationen · Apotheken |

**33 Vergleiche** (3 Kapitel × 3, 4 Kapitel × 6), **keiner doppelt.** ⟨korrigiert 30.11.2026: hier stand zuerst «36», verzählt⟩

Vor dem Bau noch offen:
- SKOS-Anfrage (Entwurf liegt bereit)
- AI-Anmeldefrist klären
- Hausrat: die 8 Kantone mit mittlerer Sicherheit bei der Stelle bestätigen
- Feiertage: Bau-Ja
- Formen für alle Karten ohne Bildart

## 12 · Formen je Karte (Vorschlag 30.11.2026)

Skizze: `docs/design/kantonsvergleich-formen.html`.
- **Neu übernommen aus der Sitzung «ausbildung-arbeit»** (Commit `fe9322d0` in `feat/ausbildung-bauplan`, 30.11.2026, 01:21):
  Der Mindestlohn ist jetzt eine **Münzen-Kachelkarte in Gelb**, nicht mehr die Waage. Stebler Studios: «nein wir nehmen die münzen
  oder?», «sieht vorerst besser aus wie das jetzt», «ok aber in gelb ..». Münzen gibt es damit bei Finanzen (Stapel) und bei
  Arbeit (Kachel). Die Waage ist wieder frei.
- **Vorgeschlagene Regeln:** In einer Reihe drei verschiedene Bildarten, höchstens eine Kachelkarte. Eine Kachel-Form gehört nur
  einem Kapitel.
- **Konflikte mit Gebautem:**
  - Behörden hat heute zwei Kachelkarten (Schirm, Puzzle). Vorschlag: EL wird eine Rangfolge, SKOS eine Gruppen-Ansicht.
  - Arbeit hat zwei Kachelkarten (Helm, Münzen). So entschieden, Rückfrage offen.
- **Entscheide:** offen.

## 13 · Pause, Stand 30.11.2026, ~02:00 · hier morgen weitermachen

Stebler Studios: «ich glaube wir müssen hier heute pause machen und morgen weiter, ich sehe vor lauter bäumen den wald nicht mehr».

**Fertig:** Die Matrix steht, mit 33 Vergleichen, keiner doppelt. Überblick: Abschnitt 11, Seite `kantonsvergleich-zwei-reihen.html`.

**Offen, in dieser Reihenfolge, je ein Schritt:**
1. **Formen entscheiden.** Am besten nur mit `kantonsvergleich-formen-detail.html` (echte Kachelkarten, Kanton wählbar).
   Drei Fragen, nicht mehr:
   - (a) Gilt die Regel «höchstens eine Kachelkarte pro Reihe»? Dann bekommt Behörden für die EL eine Rangfolge und für SKOS Gruppen.
   - (b) Bleiben bei Arbeit Helm und Münzen?
   - (c) Passen die sechs neuen Formen: Sanduhr, Schild, Pflegebett, Schulhut, Herz mit Puls, Pfeil?
2. **Nur Stebler Studios kann:**
   - SKOS-Anfrage senden (`skos-anfrage-entwurf.md`)
   - bei Appenzell Innerrhoden nach der Anmeldefrist fragen
   - Bau-Ja für die Feiertage-Liste geben (Sitzung «ausbildung-arbeit», dort zuletzt mit Fehler stehen geblieben)
3. **Push** des Branches `feat/finanzen-bauplan` zu PR 914: nur auf Zuruf.
4. **Danach** Kapitel für Kapitel bauen, je eigene Sitzung.

Die übrigen Seiten (`kantonsvergleich-matrix.html`, `kantonsvergleich-formen.html`, `behoerden-dritter-vergleich.html`) sind Zwischenstände.
Für morgen nicht nötig.

## 14 · Abgleich nach der Pause (27.12.2026)

- **Gepusht:** Die Matrix liegt mit dem Branch auf GitHub, im Entwurf PR 914. Er steht in der Kette 2: #960 → #931 → #932 → #940 → #914 → #925.
- **Tessin (9,9 / 12,4):** im Kantonsatlas-Ordner korrigiert, im App-Repo nur in den offenen PRs der Kette 1 (geprüft in #958).
  Auf `main` und in diesem Branch stehen noch 9,8 / 12,2. Die Gemeinde-Spanne bei Finanzen erst bauen, wenn die Korrektur da ist.
- **Neue Atlas-Karten in offenen PRs**, seit der Matrix dazugekommen. Keine steht bisher in einem Kapitel-Set, also keine Doppelung:
  - #958: Zahlungsbefehle je 1000 (im PR «für Finanzen», Farbe Zwetschge)
  - #956: Geburts- und Adoptionszulage (Familie)
  - #954: IV-Rentenquote, Kosten je versicherte Person, Taxpunkt, Mammografie (Gesundheit)
- **Noch wie vor der Pause:** Behörden zeigt im Code weiterhin Steuer, Sozialhilfe und EL. Arbeit zeigt Mindestlohn (Münzen) und
  Arbeitslosenquote (Helm).
- **Offen:** die drei Formen-Fragen aus Abschnitt 13. Sie werden einzeln gestellt, zuerst Behörden.

⟨27.12.2026, Stebler Studios auf «Behörden: EL als Rangfolge und SKOS als Gruppen, statt drei Karten?»⟩ **«Ja, so»**
→ Behörden zeigt künftig: **Sozialhilfequote** als Kachelkarte Schirm · **EL zur AHV** als Rangfolge (die Puzzle-Karte entfällt) ·
**SKOS-Verankerung** als Gruppen (Gesetz, Verordnung, Handbuch). Die Steuer-Münzkarte geht weg, sie steht nur noch bei Finanzen.
Noch nicht gebaut. SKOS erst, wenn der Widerspruch bei den sechs Kantonen geklärt ist.
Entschieden ist damit nur Behörden, noch keine allgemeine Regel für alle Kapitel.

⟨27.12.2026, Stebler Studios auf «Bleiben bei Arbeit Helm und gelbe Münzen?»⟩ **«besprechen wir am mittwoch»** → vertagt auf Mittwoch, 30.12.2026.
Dann weiter mit: (1) Arbeit: Helm und gelbe Münzen behalten (Empfehlung) oder Arbeitslosenquote als Landkarte; (2) die sechs neuen
Formen: Sanduhr, Schild, Pflegebett, Schulhut, Herz mit Puls, Pfeil. Seite: `kantonsvergleich-formen-detail.html`, Teile 2 und 3.
