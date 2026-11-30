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

Nicht geprüft: Besuchszahlen (Maloja zählt bewusst nicht) und ob jede Seite im Browser fehlerfrei öffnet.
