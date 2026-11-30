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
