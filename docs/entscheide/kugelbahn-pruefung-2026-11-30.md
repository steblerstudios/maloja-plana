# Kugelbahn zum Ausprobieren · Prüfung 30.11.2026

Stand: Zweig `feat/kugelbahn-bewegt`, Commit `8f528128`, PR #946 (Entwurf).
Vier unabhängige Prüfer, nur Quelltext gelesen, kein Browser, kein Screenreader:
a11y-pruefer (WCAG 2.1 AA), polygrafin (Gestaltung), copy-pruefer (Wording),
swiss-precision-pruefer (Fachlogik). **Kein Blocker.** Zahlen und Regeln stimmen
mit `/politsystem/` überein (Sitze 2023/2027, Standesstimmen, Fristen, Sitzrechnung BPR 40/41/47).

## Paket A · Befunde, die mehrere Prüfer unabhängig fanden

| # | Befund | Wer | Wo der Fix hingehört |
|---|---|---|---|
| A1 | «Das Bild bewegt sich nur, wenn Sie es tun» stimmt nicht: die Kugelbahn startet beim Hinscrollen; auf der Startseite ist es ohnehin ein Standbild | Copy, a11y, Gestaltung | `build-seiten.mjs` (Vorspann), `vorstellung.mjs` (Bildunterschrift) |
| A2 | Gewählter Fall/Aufgabe/Kanton kaum sichtbar (Tönung 1.3:1, Gewicht 500 nicht geladen, kein Rand); Brand Book will Sand-Chip | a11y, Gestaltung | `stilKugelbahn` |
| A3 | Keine Orientierung auf der langen Seite: kein Inhaltsverzeichnis, keine Nummern, Kapiteltitel ≠ Fragentitel von `/politsystem/` | Gestaltung, Copy | `kugelbahnSeiteBauen`, `KAPITEL` |
| A4 | Uhrwerk: feste Vorsitz-Reihenfolge wirkt wie Regel; Bundesversammlung wählt jährlich (BV 176 Abs. 2); Hinweis «Beispiel» fehlt | Fach, Copy | Hinweis in `politsystem-bewegt.mjs` |
| A5 | «Zürich zählt beim Volk gut 40-mal so viel wie Uri» gilt für Einwohner (42,3), nicht Stimmberechtigte; nicht belegt | Fach, Copy | Erklärsatz ersetzen |
| A6 | Link unter Abb. «Der Weg einer Vorlage» führt ohne `#weg` auf die Seitenspitze | Copy, Gestaltung | `politsystem.mjs` LINK_BAHN |

## Paket B · je ein Prüfer, klar und klein

- **Fach 🔴 (nicht sichtbar):** Fenster «Zauberformel» im Skript: «Seit 2003 hat die SVP einen Sitz mehr» — falsch für 2008–2015 (BDP). Fenster ist auf der Seite nicht erreichbar, Text wird aber ausgeliefert. → im Zerleger ersetzen durch die Fassung von `/politsystem/`.
- **a11y:** Begriffsfenster ohne `max-height`/`overflow` (Reflow bei Zoom/Querformat); Fokus nach Fenster-Link bleibt am Auslöser; `aria-valuetext` bei «Stimmung im Land» fehlt/veraltet; `#wahl-stand` wird bei jedem Reglerschritt neu angesagt; Fokusfarbe ohne Rückfall (`var(--kb-fokus, var(--text))`); Anfangszustand «Steuern» nicht `aria-pressed`.
- **Gestaltung:** Kapitel «Uhrwerk» und «Doppeltes Mehr» ohne Skript unsichtbar (`.spur{opacity:0}`); Figuren 860 px breit ohne Karte, Bedienung und Anzeige auf dem Laptop weit auseinander; Fenster mit Schatten statt Haarlinie; 2 px Versatz (`main` padding); h2-Abstand 10 statt 12; toter Anatomy-Ballast im Stil.
- **Startseite:** Leiste markiert «Kantone», während man «Politik» liest (Eintrag `#politik` fehlt in Kopf und Leiste); Hinweis nennt die Seite, verlinkt sie nicht.
- **Wording:** «Einwohner» → «Bevölkerungszahl»; «gedacht/Annahme/Beispiele/erfunden» vereinheitlichen; Abkürzungen BV/BPR/ParlG/USG ausschreiben; Fallnamen «Gesetz ohne/mit Referendum» unklar; «Die andern: A 14, B 6, C 3» unklar.
- **Fach 🟡:** Zahlen im Skript (Bundesrat-Parteien, Sitze 2023, 2110 Gemeinden) ohne Stand und ohne Abgleich mit `politsystem.mjs` — die Prüfdaten der Erklärseite greifen hier nicht (Gemeindezahl veraltet am 1.1.2027).

## Offene Entscheide (Stebler Studios)

1. **Name der Seite.** Heute sieben Namen für dieselbe Seite; nur eine von sechs Figuren ist eine Kugelbahn; «Kugelbahn» als Label ist eine Metapher (LANGUAGE_SYSTEM_NOTE Regel 2). Vorschlag Copy: «Wie die Schweiz entscheidet: zum Ausprobieren», «Kugelbahn» bleibt Name des Bildes.
2. **«Welchen Weg nimmt ein Gesetz?»** auf `/politsystem/` deckt Verfassungsänderung und Volksinitiative nicht ab → «… eine Vorlage?» (ausserhalb der Kugelbahn).
3. **«Gegenvorschlag» vs. «Gegenentwurf»** — zwei Instrumente; bei der Stelle prüfen.

## Nicht geprüft

Echter Screenreader, echter Browser für Wirkung/Abstände, Handy nach dem Umbau in den Maloja-Rahmen.
