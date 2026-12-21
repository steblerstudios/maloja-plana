# Erklärseite /arbeitslosigkeit/: feste Sätze aus dem Gesetz

## Entscheid Stebler Studios, 06.12.2026

Die Erklärseiten nannten bis dahin bewusst keine Zahlen; einzig `/krankenkasse/` nannte welche, mit
Prüfdatum und Test. Beim Konzept der Seite «Krank oder verunfallt» (Auswahl-Dialog 06.12.2026) zuerst
«mit Prozenten», auf Rückfrage, weil `/arbeitslosigkeit/` am 16.11.2026 bewusst ohne Sätze gebaut wurde
(Commit f93a1a64f), entschieden:

> **«Prozente, auch bei Arbeitslosigkeit».**

Umsetzung: feste Sätze und Anzahlen aus dem Gesetz ja, Frankenbeträge nein (Höchstbetrag des versicherten
Verdienstes, Mindestansatz, Einkommensgrenzen der Wartetage bleiben weg). Mit Prüfdatum wie bei
`/krankenkasse/`, damit ein Test rot wird, wenn niemand nachliest. Die Arbeitslosigkeits-Seite als eigene
Aufgabe mit eigener Fachprüfung.

Der ganze Hergang steht im Konzept `docs/entscheide/erklaerseite-krank-unfall-2026-12.md`, Abschnitt
«Entscheide Stebler Studios» (Zweig `claude/erklaer-krank-unfall-743847`, Stand 06.12.2026). Diese Datei
hält nur den Teil fest, der `/arbeitslosigkeit/` betrifft, damit er mit dieser Seite nach `main` kommt.

## Umsetzung (PR #950, Zweig `claude/alv-saetze`)

- Feld `saetze: { stand, pruefenBis }` am Eintrag in `scripts/seiten-inhalt.mjs` (nur deutsches Original).
  Sichtbare Zeile «Stand der Sätze», eigene Rahmentexte `kurzhinweisSaetze` / `vorbehaltSaetze`.
- Wächter `src/__tests__/oeffentlicheSeiten.test.js`: rot nach `pruefenBis` (2027-12-15), mit echter Uhr.
- Belegliste je Zahl im Kommentar über dem Eintrag. Gelesen am Fedlex-Volltext: AVIG Fassung 1.1.2026,
  AVIV Fassung 1.8.2026 (06.12.) und 1.1.2027 (07.12., die betroffenen Artikel wortgleich).
- fr/it/en/rm nennen die Sätze nicht und bleiben `noindex`, bis ein Mensch sie gegenliest.

## Prüfungen

| Datum | Prüfer | Ergebnis |
|---|---|---|
| 06.12.2026 | swiss-precision-pruefer | noch nicht freigabefähig: 4 Korrekturen, 5 Verbesserungen, alle eingearbeitet |
| 07.12.2026 | swiss-precision-pruefer (Nachprüfung) | freigabefähig, 3 Soll-Formulierungen, eingearbeitet |
| 07.12.2026 | rechts-pruefer | freigabefähig, keine Blocker; Soll-Punkte eingearbeitet |

Offen, bewusst nicht hier: Die Übersetzungen fr/en sagen weiter «wir nennen die Sätze bewusst nicht»
(stimmig in sich, aber im Ton gegen das massgebende deutsche Original). Beim nächsten Übersetzungsdurchgang:
«Die deutsche Fassung nennt die gesetzlichen Sätze und Höchstzahlen.»
