# App-Überblick · alle Seiten, Wege und Vorschläge zum Aufräumen (30.11.2026)

Auftrag: Stebler Studios wünschte nach dem Musterübertrag (`muster-schwester-apps-2026-11.md`) ein Bild der
ganzen App statt einer Liste von Änderungen. **Nur zeigen und vorschlagen, nichts umbauen.**

- Seite: `docs/karten/app-ueberblick.html` (erzeugt von `scripts/app-ueberblick.mjs` aus
  `docs/karten/app-ueberblick.vorlage.html`). Privat veröffentlicht: https://claude.ai/artifact/CcyvTjZieRE9qYHEQQxv3r
- Stand: Zweig `feature/muster-schwester-apps`, Commit `ba4dd4c8`.
- Nicht verwechseln: das ist die **Seiten**-Karte. Die Code-Karte (Skill `architektur-karte`) gehört nach
  `stebler-studios/bauplaene/<projekt>/karte.html` und ist ein anderer Gegenstand.

## Gemessen (`node scripts/app-ueberblick.mjs`)

| | Anzahl | Woher |
|---|---|---|
| Kapitel | 7 | `CHAPTER_KEYS`, `config/constants.js:499` |
| Lebensbereiche | 11 | `LEBENSBEREICHE`, `data/lebensbereiche.js:42` |
| Seiten unter Übersicht und Kapiteln | 75 | 74 Namen `view === '…'` in `main.jsx` ohne `chapter`, `dashboard`, `lockpreview` (= 71) + 4 Fächer aus `main.jsx:1779` |
| davon Abläufe / Werkzeuge / weitere | 36 / 21 / 18 | `ABLAEUFE`, `WERKZEUGE` |
| Adressen insgesamt | 97 (+1 nur DEV) | `VALID_VIEWS`, `utils/hashRouter.js:23` |
| alte Adressen, die weiterleiten | 20 | `UMLEITUNGEN`, `utils/hashRouter.js:72` |
| Seiten-Dateien flach in `src/` | 127 | `ls src/*.jsx` |

Zurück-Weg je Seite (`elternVon`): Basis 8 · Wohnen 5 · Finanzen 6 · Versicherungen 6 · Ausbildung 7 ·
Behörden 9 · Gesundheit 8 · Dokumentenablage 2 · Notfall-Einstieg 2 · direkt an der Übersicht 22.

Datenfluss, belegt: Angaben in `localStorage` `or5_data`, Dokumente in IndexedDB (`utils/docBlobs.js`),
Auto-Speichern 5 s / 30 s / beim Verlassen (`utils/autoSave.js`), Migration auf Version 5
(`utils/dataMigration.js`), Sicherung alle 12 h (`main.jsx:800ff`). **Die Verschlüsselung mit Passwort ist
nicht eingeschaltet**: der Sperrbildschirm ist nur DEV-Vorschau und «noch NICHT an secureStore verdrahtet»
(`main.jsx:1717–1718`).

## Vorschläge (nichts davon umgesetzt)

1. **Vier Gesundheits-Fächer zeigen «← Übersicht».** Impfausweis, Karteikarten, Wochenblister,
   Fiebertagebuch öffnet man im Kapitel Gesundheit; keine Regel in `elternVon` kennt sie.
   `bereiche/notfall/zuhause.jsx:137–144` · `main.jsx:1561` · `config/ansichtenEbenen.js:35`
2. **Fünf Werkzeuge mit Lebensbereich, aber ohne Kapitel:** Steuern, Monatsbudget, Prämienverbilligung,
   KK-Scanner, Lebenslauf. Wie die zehn Rechner der Form X unters Kapitel stellen.
   `data/werkzeugRegister.js:36, 40, 58, 63, 87` · `config/brotkrumePfade.js:41–53`
3. **Notfallkarte/Notfallpass: Zurück gilt als «quer».** Eltern `notfalleinstieg` ist eine Weiterleitung, die
   `ELTERN_ORT` nicht kennt; gemessen `richtung('notfallkarte', 'chapter:notfall') === 'quer'`.
   `config/ansichtenEbenen.js:20` · `config/brotkrumePfade.js:13–14` · `utils/hashRouter.js:84`
4. **Die Ordnung steht in sechs Listen** (VALID_VIEWS, UMLEITUNGEN, PFADE, RECHNER_KAPITEL, ABLAEUFE,
   WERKZEUGE) plus 74 Namen im Verteiler. Nächster Schritt: ein Register mit einem Eintrag je Seite, aus dem
   die anderen entstehen. `utils/hashRouter.js:23, 72` · `config/brotkrumePfade.js:8, 41` ·
   `config/ansichtenRegister.js:28` · `data/werkzeugRegister.js:34`
5. **Bauplan Lebensbereich für Basis, Finanzen, Versicherungen, Ausbildung fertig machen.** Erst Wohnen,
   Gesundheit, Behörden haben `src/bereiche/<kapitel>/`; der Rest steckt in `src/ChapterView.jsx` (2 763 Zeilen).
6. **Namen im Code und auf dem Bildschirm** (`notfall` = «Gesundheit», `ausbildung` = «Ausbildung & Arbeit»,
   Bereich `person` → Kapitel `basis`): nicht umbenennen, Namenstabelle in die Doku. Dazu veralteter Kommentar
   «all 18 views» in `utils/hashRouter.js:17` (es sind 97).

## Nachtrag 30.11.2026 · die Website um die App herum

Auf Rückfrage von Stebler Studios («wo sind die Erklärseiten, die allgemeine Webseite, die Kantonsatlasse?»)
ergänzt als Teil 0 der Seite. Gemessen mit demselben Skript:

| | Anzahl | Woher |
|---|---|---|
| deutsche Seiten der Website | 46 | `website/index.html` (Vorstellung) + `public/**/*.html` ohne Sprachordner |
| davon in der Sitemap | 39 | `public/sitemap.xml`; nicht drin: 5 bewegte Krankenkassen-Seiten, 404, Wartung (alle `noindex`) |
| Erklärseiten zu einem Thema | 8 | `BetaGate.jsx:30` `ERKLAERSEITEN` |
| «Die Schweiz verstehen» | 3 | `BetaGate.jsx:46` (Politsystem, Kantone im Vergleich, Kantonsatlas) |
| Prämienverbilligung je Kanton | 26 | `public/praemienverbilligung/<kanton>/` |
| Übersetzungen je Sprache (en, fr, it, rm) | 9 | `public/<sprache>/`, alle `noindex`, nicht gegengelesen (`ErklaerseiteLink.jsx:12–13`) |
| App → Erklärseite / → Atlas-Karte | 7 / 8 | `ErklaerseiteLink.jsx:15, 29` |

Erzeugt werden die Seiten von `scripts/build-seiten.mjs` aus `scripts/seiten/`. Werkstätten ausserhalb des Repos:
`maloja plana/kantonsatlas` (Prototyp; live ist `scripts/seiten/kantonsatlas.mjs`, dessen Kopf das so festhält),
`in Arbeit/schweizer-politsystem` (Quelle der Kugelbahn, `scripts/seiten/politsystem.mjs:29`),
`in Arbeit/krankenkasse-erklaert` (privates Artefakt; Bezug zu `/krankenkasse/` nicht geprüft).

7. **«Was steht mir zu?» nur in eine Richtung.** Erklärseite → App ja, App → Erklärseite nein
   (`ErklaerseiteLink.jsx:15–23` ohne `situationen`; nur im Beta-Tor, `BetaGate.jsx:31`).
8. **Behörden und Gesundheit ohne Erklärseite und Karte.** Bekannt und so im Code vermerkt
   (`ErklaerseiteLink.jsx:55–56, 62–74`); eine Inhaltsfrage, kein Aufräumen.

Nicht geprüft: Besuchszahlen (Maloja zählt bewusst nicht) und ob jede Seite im Browser fehlerfrei öffnet.

## Vorschlag Stebler Studios 30.11.2026 · die Website mit zwei Türen (nicht gebaut)

Wortlaut sinngemäss: Vorstellung oben, darunter «Die Schweiz verstehen» und die App auf einer Ebene; Erklärseiten,
Atlas, Vergleich, Politik und die 26 Kantonsseiten gehören hinter «Die Schweiz verstehen», mit Spiegelung in die App.

Ist (gemessen): alle 12 Seiten der ersten Ebene hängen direkt an der Vorstellung, Brotkrume «Start › Steuern»;
Kantonsseiten «Start › Prämienverbilligung › Kanton Bern». «Die Schweiz verstehen» gibt es nur als Liste im Beta-Tor
(`BetaGate.jsx:46`), nicht als Seite. Die Vorstellung verlinkt sechsmal auf `/app/?beispiel#/situationen`.

Einschätzung Claude: geschickter, **wenn die Adressen bleiben**. Neu wären nur eine Seite `/schweiz-verstehen/`, die
Brotkrume «Start › Die Schweiz verstehen › …» und «Weiterlesen» nach Fach. Der Server kann nicht weiterleiten
(`scripts/build-seiten.mjs:12–13`), verschobene Adressen brächen Sitemap (39), App-Links und Lesezeichen.
Spiegelung: die sieben Fächer = die sieben Kapitel, Zuordnung aus `ZUM_VERSTEHEN` (`ErklaerseiteLink.jsx:62–74`).
«Politik erklärt» steht dort in keinem Kapitel; Vorschlag Behörden. Gesundheit bleibt leer (Vorschlag 8).
Entscheid steht aus.

## Nachtrag 30.11.2026 · Werkzeuge, Instrumente, Beispiel und Probier-Modus

Gemessen mit `node scripts/app-ueberblick.mjs`, Teil 3b der Seite:

- **Werkzeuge:** 27 Einträge in `data/werkzeugRegister.js:34`, davon 5 nur noch Verweise (Umleitungen).
  Fächer: Geld 10 · Arztkoffer 6 · Alter 1 · Aussenfach 7 · oben 1 · Einstellungen 2. Im Menü 5.
  Rechner-Rahmen («Form X», `RECHNER_KAPITEL`) 10.
- **Instrumente:** 18 in 7 Kapiteln (`Dashboard.jsx:41` `INSTRUMENTE_JE_KAPITEL`), gezeichnet von
  `components/InstrumentePanel.jsx` (577 Zeilen). Wohnen, Behörden, Gesundheit rechnen in `src/bereiche/<k>/rechnung.js`,
  die übrigen vier im Baustein selbst.
- **Datenstände:** `datenModus` echt · beispiel · probe (`main.jsx:641`). Beispiel von der Website mit Speicher-Schirm
  (`demo/demoSpeicher.js`, eingeschaltet nur `BetaGate.jsx:144`), aus der Fusszeile ohne. Probe = Kopie oder leer,
  Übernehmen nach Leer-Start mit Rückfrage (`utils/probeUebernehmen.js`). Probier-Knopf auf 10 Seiten (`main.jsx:679`).

9. **Fehler, belegt:** zwei Stellen schreiben im Beispiel (Fusszeile) und in der Probe in den echten Speicher:
   `KVGLeistungen.jsx:156` → `utils/vorsorge.js:17` (`or5_vorsorge_lastvisit`), obwohl Zeile 78 `vorlaeufig` kennt;
   `Lebenssituationen.jsx:76` (`or5_lebenszustaende`), liest dort auch die echte Auswahl (Zeile 55).
   Vorschlag: an `vorlaeufig` hängen, Wächter-Test über alle eigenen Speicher-Einträge.
   **Behoben 30.11.2026** (auf «Ja, beheben» von Stebler Studios): `utils/vorsorge.js` und neu
   `utils/lebenszustaendeSpeicher.js` kennen `vorlaeufig` (echte Werte unsichtbar, nichts geschrieben; die Lebenslagen
   tragen im Anspruch-Check nur im Arbeitsspeicher von Schritt 2 zu 3). Mitgenommen: zwei weitere Lesestellen, die im
   Beispiel die echten Werte zeigten, `bereiche/notfall/zuhause.jsx:47` und `AnspruchCheck.jsx:78`.
   Wächter: `src/__tests__/speicherImBeispiel.test.js` (9 Tests). Ein Wächter über *alle* Stellen mit eigenem
   Speicher-Eintrag ist noch offen.
10. **Probier-Knopf als Liste:** Stundenlohn, Mietbeiträge, Stipendien, KVG-Leistungen haben den Rahmen, aber keinen
    Knopf. Vorschlag: Knopf in `components/RechnerForm.jsx` statt `SANDBOX_VIEWS`.
11. **Ein Schalter für den Datenstand** «Meine Angaben · Beispiel · Probe» statt zwei Bänder und zwei Fusszeilen-Einträge
    (`main.jsx:1280–1293, 1474, 1494`). Gestaltungsentscheid.

## Neufassung der Landkarte 30.11.2026 (auf Wunsch «sauber neu aufräumen»)

Die Seite `docs/karten/app-ueberblick.html` zeigt jetzt nur noch die **Soll-Ordnung**: Vorstellung → zwei Türen
(«Die Schweiz verstehen» · «Die App») → sieben gespiegelte Bereiche, je links Erklärseiten und Atlas-Karten, rechts
Instrumente, Werkzeuge, Abläufe und weitere Seiten; darüber «Quer über alle Bereiche». Verschiebungen des Vorschlags
tragen «neu hier» (App: 4 Gesundheits-Fächer, KK-Scanner, Notfallkarte, Notfallpass → Gesundheit; Steuern, Monatsbudget
→ Finanzen; Prämienverbilligung → Versicherungen; Lebenslauf → Arbeit. Website: Politik erklärt → Behörden).
Beim Laden geprüft: 75 von 75 App-Seiten und 44 deutsche Website-Seiten je genau einmal (ohne 404 und Wartung).
Die Befund-Fassung mit allen Tabellen ist in der Git-Geschichte (Commit e7f7050a) und hier oben beschrieben.

## Wo etwas fehlt · 30.11.2026

Teil «Wo etwas fehlt» der Landkarte. Gemessen je Bereich (App-Seiten · Erklärseiten · Atlas-Karten):
Basis 8·0·2 · Wohnen 5·0·1 · Finanzen 8·2·2 · Versicherungen 7·4·3 · Arbeit 8·1·2 · Behörden 9·1·0 · Gesundheit 15·0·0.
Reihenfolge der Kandidaten nach **Verweisen im Code** (`daten.verweise` in `scripts/app-ueberblick.mjs`: wie oft
andere Seiten dorthin führen; kein Besuchsmass, Maloja zählt keine Besuche):

| Verweise | Bereich | Arbeitstitel | spiegelt |
|---|---|---|---|
| 35 | Gesundheit | Krank oder verunfallt: wer zahlt was | Unfall/Krankheit, IV, KVG-Leistungen (Franchise steht schon in `/krankenkasse/` Teil 3) |
| 26 | Versicherungen | Vorsorge: die drei Säulen | Vorsorge-Rechner (prüfen gegen `/ahv-pensionierung/`) |
| 24 | Finanzen | Schulden, Mahnung und Betreibung | Schulden, Mahnung, Zahlungsbefehl, Selbst mahnen |
| 24 | Basis | Familie und Geld | EO, Kind, Heirat, Trennung, Adoption |
| 22 | Wohnen | Mieten: Kündigung, Erhöhung, Mietbeiträge | Mietbeiträge, Wohnung gekündigt, Miete steigt |
| 21 | Behörden | Aufenthalt, Bewilligung, Einbürgerung | Bewilligung, Zuzug, Einbürgerung, Asyl, Wegzug |
| 19 | Gesundheit | Vorsorgeauftrag und Patientenverfügung | Vorsorgeauftrag, Patientenverfügung, Bestattung, Organspende |
| 15 | Wohnen | Umziehen | Umzug, Zusammenziehen |
| 13 | Arbeit | Stipendien | Stipendien, Lehre |
| 6 | Basis | Todesfall | Todesfall |

Kleinere Lücken: nur deutsch (Vergleich, Atlas, Krankenkasse, Politik + 26 Kantonsseiten); «Politik erklärt» ohne
Knopf in die App; Atlas-Karte «Leerwohnungsziffer» ohne Link aus der App (`ErklaerseiteLink.jsx:63`).
Entscheid über Reihenfolge: Stebler Studios. Jede Seite braucht Quellen und den vollen Prüfdurchgang.
