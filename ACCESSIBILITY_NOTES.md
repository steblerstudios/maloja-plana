# Accessibility Notes

## Stand 30.11.2026 — nachgemessen am Code

Alle Namens-Vermutungen der alten Liste unten sind **erledigt** (a11y-pruefer, 30.11.2026, jede Stelle
mit Fundstelle; Stichprobe `theme.light`/`theme.dark`, `common.delete`, `common.clear` in `src/i18n/de.js`
selbst nachgesehen). Kurz:

- Theme-Umschalter `src/ThemeToggle.jsx` · Sprachwahl `LanguageSwitcher` in `src/main.jsx` · Kapitel-Karten
  `src/BergDetail.jsx`, `src/components/BergLandschaft.jsx` · Werkzeug-Karten `src/components/WerkzeugGruppen.jsx`
  · Handy-Menü und Schliessen `src/MobileNav.jsx` · untere Leiste `BottomAnchor` in `src/main.jsx` · Kalender
  `src/CalendarReminders.jsx` · Tresor- und Dokument-Aktionen `src/DocumentTresor.jsx` · Benachrichtigungs-Schalter
  `src/components/Schalter.jsx` (`role="switch"`) · Tour `src/Tour.jsx` · Beta-Hinweis schliessen `src/Dashboard.jsx`.
- Fortschritt: Kreise als `role="img"` mit Zahl im Namen (`BergLandschaft.jsx`), Balken mit der Zahl im Knopfnamen
  (`BergDetail.jsx`), echtes `role="progressbar"` im Fragen-Ablauf (`components/FragenAblauf.jsx`), Grafiken sonst
  `aria-hidden` mit der Zahl als Text daneben (`Gauge.jsx`, `Monatsring.jsx`).

**Neu am 30.11.2026** (Zweig `feature/muster-schwester-apps`, Etappe 3):

- Beim Wechsel nach vorn landet der Fokus auf dem **Seitentitel**, nicht mehr auf dem ganzen Hauptbereich
  (`src/utils/fokusUeberschrift.js`; wartet auf nachgeladene Seiten, Rückfall `<main>`; kein zusätzliches `aria-live`).
  Beim «Zurück» bleibt die gemerkte Stelle.
- Tippfläche als Token `tippflaeche` = 44 px (`src/config/tokens.js`, `--mp-tippflaeche`), im zentralen Knopf-Stil.
- Hover nur mit echtem Zeiger: CSS in `@media (hover: hover)`, JavaScript über `nurMitZeiger` (`src/utils/zeiger.js`).

**Weiter offen, nur von Hand prüfbar** (nicht am Code belegbar): Screenreader-Durchgang mit VoiceOver über
Kreise, Balken, Karten-Knöpfe und Schliessen-Knöpfe; Handy-Ziele 375 px und iPhone-SE-Höhe; Kontrast im
Dunkelmodus am Gerät.

---

## Alte Vermutungsliste (ohne Datum, bleibt als Beleg stehen)

Potential aria-label candidates:
- Dashboard tool cards
- Alpha banner close button
- Theme toggle
- Language switcher
- Document actions
- Calendar reminder actions
# Accessibility Audit

## Likely missing aria-labels
- Theme toggle
- Dashboard chapter cards
- Dashboard tool cards
- Mobile nav buttons
- Calendar action buttons
- Tresor actions
- Notification toggles

## Needs manual screenreader QA
- Completion circles
- Progress bars
- Card buttons
- Modal close buttons

## Mobile QA targets
- 375px
- iPhone SE height
- Dark mode contrast
