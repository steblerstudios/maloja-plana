# Muster aus den Schwester-Apps · Übertrag auf Maloja (30.11.2026)

*Zweig `feature/muster-schwester-apps`, abgezweigt von `main` = `95da8be9`. Entscheid: Stebler Studios.*

## Ausgangslage

Die vier Schwester-Apps (feng-shui-kompass, tcm-kompass, seelen-kompass, matura-lernapp) haben
Ende November einen Glas-Look im Stil von Apples Liquid Glass bekommen. Maloja kommt bewusst zuletzt.
**Glas auf Kopf und Leiste übernimmt Maloja nicht:** Regel G «Material statt Effekt»
(`docs/brand/brand-guidelines.md` §7b, Wächter `src/__tests__/querschnittGestaltung.test.js`).
Übertragen werden die übrigen UI/UX-Muster, angepasst an Malojas Regeln.

## Entscheide

- **30.11.2026, Auswahl-Dialog «Auftritt» → «Ja, mit Auftritt».** Maloja bekommt einen kurzen
  ersten Auftritt nach dem Vorbild `tcm-kompass/4-app/src/Auftritt.jsx`, mit diesen Grenzen
  (aus dem Auftrag): nur beim ersten Start, überspringbar, bei «weniger Bewegung» (System oder
  App-Schalter) gar nicht, und nicht doppelt zur Bewegung der Vorstellungsseite («Stardust»).
- **30.11.2026, Auswahl-Dialog «Plan» → «Ja, so anfangen».** Sechs Etappen, Laden zuerst:
  1. Laden (Ladegerüst, Fehler beim Nachladen, Startfarben, iOS-Startbildschirm, Auftritt)
  2. Seitenkopf, ehrliche Leerzustände, Fehler nur im betroffenen Teil
  3. Fokus beim Ortswechsel, offene aria-Punkte, Tippflächen-Token 44 px, Hover nur mit Maus
  4. Formulare («Weiss ich nicht» gleichwertig) und ein Blatt von unten aus Papier
  5. Liste aller Ansichten mit Zurück-Weg und Rollhöhe, leise gerichtete Übergänge,
     eine Hauptaktion pro Ansicht, stärkere Ränder bei `prefers-contrast: more`
  6. Wächter-Tests (Schriftskala, Kontraste der Kapitelfarben), Doku

## Befunde vor dem Bau (30.11.2026)

- **iOS-Startbildschirm ist noch das Capacitor-Standardzeichen** (blaues Kreuz auf Weiss), alle
  drei Grössen dieselbe Datei (`ios/App/App/Assets.xcassets/Splash.imageset/`, md5 gleich), kein
  dunkler Satz. Da Maloja ohne Einstellung **dunkel** startet (`public/theme-init.js`: Standard
  `true`), blitzt der Start auf dem iPhone weiss auf.
- **Startfarben uneinheitlich:** `capacitor.config.json` `#F5F2EE`, Manifest und `theme-color`
  `#F2F2F0` (= `LIGHT_PALETTE.bg`). Dunkel (`#22211F`) fehlt in `theme-color` und Hülle.

## Was bewusst nicht übernommen wird

- Milchglas (`backdropFilter`) auf Kopf, Leiste, Pfad-Pille (Regel G).
- Der Nachroll-Notbehelf aus `tcm-kompass/4-app/src/App.jsx`.
- Zusätzliches `aria-live` beim Ortswechsel (der Fokus auf die Überschrift genügt).

## Stand der Etappen

- **Etappe 1 · Laden** — Commit `78b06d42`. Ladegerüst, Nachladen mit echtem neuem Versuch, Startfarben,
  iOS-Startbildschirm, erster Auftritt. Auslegung «nur beim ersten Start»: einmal je App-Start (Sitzung),
  wie im Vorbild tcm-kompass «nur beim Laden der App». Der iOS-Startbildschirm ist nur als XML geprüft:
  auf dem Mac ist kein Xcode installiert (`xcode-select` zeigt auf die Command Line Tools).
- **Etappe 2 · Kopf, Leerzustände, Fehler im Teil.** Befund: Maloja hat den einheitlichen Kopf schon
  (PageTitle F9-A1, AblaufContainer, RechnerForm, FragenAblauf). Gemessen über alle 72 Seiten des
  Verteilers: zwei ohne gemeinsamen Kopf. «Was steht mir zu?» (eigene 23 px) umgestellt; Sicherung bewusst
  nicht, weil `feature/sicherung-rueckweg` dort arbeitet. Neu: Fehlergrenze als Baustein, um Übersicht,
  Instrumente und Werkzeuge; Weg weiter bei leerer Suche; Kalender-Floskel ersetzt.
- **Etappe 2** — Commit `ada2227d`.
- **Etappe 3 · Fokus, aria, Tippflächen, Hover.** Fokus beim Wechsel nach vorn auf den Seitentitel
  (`utils/fokusUeberschrift.js`), Zurück unverändert. aria-Liste in `ACCESSIBILITY_NOTES.md` vom a11y-pruefer
  nachgemessen: nichts mehr offen am Code, nur Handprüfungen (VoiceOver, 375 px, Dunkelmodus am Gerät).
  Token `tippflaeche` = 44 px; die 238 Stellen mit `'44px'` bleiben, neue Bauteile nehmen den Token.
  Hover nur mit Zeiger (CSS-Block, `nurMitZeiger` an 12 Stellen, PLZ-Liste ausgenommen).
  Im ausgeblendeten Browser-Fenster läuft `requestAnimationFrame` nicht; der Fokus wurde darum direkt am
  echten DOM geprüft (Titel `H2` «Was steht mir zu?», `tabindex=-1`, kein Ring).
- **Etappe 3** — Commit `562cfa5d`.
- **Etappe 4 · Formulare und Blatt.** Blatt von unten als Baustein, erster Einsatz: Glossar am Handy (die
  Sprechblase stand fest nach rechts und lief am rechten Rand aus dem Bild; Befund 30.11.2026). Der «+»-Fächer
  bleibt bewusst kein Blatt (Entscheid O17: Auswahl am Knopf, kein Dialog). Zurück-Taste über einen
  Verlaufseintrag mit gleicher Adresse; der einzige popstate-Zuhörer (hashRouter) fragt zuerst das Blatt.
  Bekannte Kante: verschwindet das Blatt mit seiner Seite oder lädt man neu, bleibt ein Eintrag mit gleicher
  Adresse stehen; ein «Zurück» darauf zeigt dieselbe Seite. Bewusst so, sonst würde ein Seitenwechsel
  zurückgespult. «Weiss ich nicht» bei Unfall-Zusatz und Krankentaggeld; der neue Hinweis `ktgUnklar` ist ein
  wörtlicher Ausschnitt des geprüften `ktgNicht` (nur «nichts eingetragen» → «noch offen»), keine neue
  Fachaussage. Das Formularmuster aus matura-lernapp (Fehler am Feld, Pflicht erst beim Absenden) hat Maloja
  schon (Skill maloja-form-architecture, `LabeledField`); nichts doppelt gebaut.
- **Etappe 4** — Commit `be78fa24`.
- **Etappe 5 · Wege, Übergänge, Kontrast.** Liste der Ansichten: keine neue Liste, sondern `config/ansichtenEbenen.js`
  liest die drei bestehenden Quellen (PFADE, RECHNER_KAPITEL, Abläufe über Lebensbereich) und gibt je Ansicht den
  Zurück-Weg und die Richtung eines Wechsels. Die Rollhöhe beim Zurück hatte Maloja schon (`merkeStelle`); kein
  Nachroll-Notbehelf. Übergang über `left` statt `transform` (die Begründung in `utils/einblenden.js` gilt weiter).
  Im Browser geprüft: Übersicht → Wohnen `mp-einblenden-tiefer`, zurück über «Übersicht» `mp-einblenden-hinauf`.
  **Befund für Stebler Studios (nicht umgebaut):** gleichzeitig sichtbare zwei Hauptknöpfe vermutlich im
  Steuerrechner (Wohnkanton-«Ja» unter dem Kantonsfeld neben «Speichern»), im KK-Scanner (Konflikt-Wahl und
  Speichern) und in der Sicherung (Erstellen und Einspielen nebeneinander; Zweig `feature/sicherung-rueckweg`).
  Festgehalten als Sperrklinke, Entscheid offen.
