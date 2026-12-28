# Pflege als Übergang (Teil C des We+-Plans) · 21.12.2026

Plan: `docs/entscheide/weplus-luecken-2026-12.md` (Zweig `claude/weplus-luecken`), Punkt C.

## Stand

| Teil | Stand | Ort |
|---|---|---|
| 4 Nebenbefund geteilte Betreuungsgutschrift | gebaut, Entwurfs-PR #968 | Zweig `claude/betreuungsgutschrift-geteilt` |
| 3 OR 329i im Pflege-Ablauf | gebaut, geprüft, Entwurfs-PR #972 | Zweig `claude/pflege-uebergang` |
| 1 «Wer übernimmt, wenn ich ausfalle?» | gebaut (A), geprüft, Entwurfs-PR #972 | Zweig `claude/pflege-uebergang` |
| 2 Erinnerung Betreuungsgutschrift | gebaut (a), geprüft, Entwurfs-PR #972 | Zweig `claude/pflege-uebergang` |

## Quellen, auf Fedlex im Browser gelesen 21.12.2026

- **AHVG Art. 29septies** (Stand 1.1.2026): Abs. 1 «Sie müssen diesen Anspruch jährlich schriftlich anmelden.»
  Abs. 5: Wird der Anspruch «nicht innert fünf Jahren nach Ablauf des Kalenderjahres angemeldet, in welchem eine
  Person betreut wurde, so wird die Gutschrift für das betreffende Jahr nicht mehr im individuellen Konto vermerkt.»
  Abs. 6: hälftige Teilung bei Verheirateten.
- **AHVV Art. 52i** (Stand 1.1.2026): mehrere Berechtigte → «zu gleichen Teilen auf alle anspruchsberechtigten
  Personen aufgeteilt». **Art. 52l**: Anmeldung bei der kantonalen Ausgleichskasse am Wohnsitz der betreuten Person,
  von betreuender und betreuter Person (oder gesetzlicher Vertretung) unterzeichnet; mehrere reichen gemeinsam ein.
- **OR Art. 329i** (Stand 1.10.2026): höchstens 14 Wochen, Rahmenfrist 18 Monate ab dem ersten Taggeld, je Elternteil
  höchstens sieben Wochen (abweichende Aufteilung möglich), am Stück oder tageweise, Arbeitgeber unverzüglich
  informieren. **Art. 336c Abs. 1 Bst. cquater**: Arbeitgeber darf nach der Probezeit nicht kündigen, solange der
  Anspruch besteht, längstens sechs Monate ab Beginn der Rahmenfrist.

## Folgerung für Teil 2 (Erinnerung)

Es gibt **keinen festen Stichtag** im Jahr. Belegt sind nur: jährlich anmelden, und nach fünf Jahren verfällt die
Gutschrift für das betreffende Jahr. Eine Erinnerung im Januar fürs Vorjahr ist ein **Vorschlag**, keine Frist, und
muss so heissen.

## Prüferbefunde (Teil 3 und 4), alle eingearbeitet

- swiss-precision: Ehepartner betreut mit → eigener Anteil 1 ÷ Anzahl (nicht ¼); nur Anspruchsberechtigte zählen;
  OR 336c bindet nur die Arbeitgeberseite.
- copy: Feldname, «hat Anspruch auf bis zu 14 Wochen», fr/it Arbeitgeberseite neutral.
- Offen: rm-Gegenlese (wie immer markiert); IK-Auszug mit echten Bruchteilen nicht belegt.

## Entscheide

- [x] **Ort des Blatts:** Stebler Studios 21.12.2026 (Auswahl-Dialog, nach Rückfrage «welches ist am besten und warum?»):
  **A**, fünfte Zeile unter «Ihre Notfall-Unterlagen» im Kapitel Gesundheit, eigene Seite mit Formular und Druck;
  Weg aus dem Pflege-Ablauf Schritt 6. «Ja, A und a bauen».
- [x] **Erinnerung:** Stebler Studios 21.12.2026: **a**, jährlich im Januar, als Vorschlag beschriftet, nicht als Frist.

## Stand 22.12.2026, früh

- #968 und #972 als Entwurf offen, CI grün. Merge und Deploy: Stebler Studios.
- Offen für später: «Was zusammenkommt» (pflegeUebersicht.js) teilt bei mitbetreuendem Ehepartner wie der
  Vorsorge-Rechner vor #968; KSBGS-Nummer 318.104.01 und Rz 2003 am PDF prüfen; rm gegenlesen; Hellmodus der
  neuen Seite im Browser ansehen.
