# Erklärseite «Stipendien» · Konzept · 06.12.2026

**Stand 27.12.2026:** gebaut (Freigabe «Aufenthalt + Stipendien», 10.12.2026), als Entwurfs-PR offen, nicht gemergt.
Offene Fragen am 07.12.2026 entschieden (Abschnitt «Entscheide» unten).
**Herkunft:** Kandidat 9 von 10 aus der Landkarte, Teil «Wo etwas fehlt»
([`app-ueberblick-2026-11.md`](app-ueberblick-2026-11.md), 30.11.2026): Bereich Arbeit, 13 Verweise im Code,
spiegelt die App-Seiten `stipendien` (Werkzeug, `src/StipendienView.jsx`) und `lehre` (Ablauf, `src/Lehre.jsx`).
**Arbeitstitel:** «Stipendien: Geld für die Ausbildung». Adresse-Vorschlag `/stipendien/` (offene Frage 1).

---

## a · Wer liest, und welche eine Frage

**Wer liest:**
- Jugendliche vor oder in der Lehre, im Gymnasium, an der Fachmittelschule; Studierende an Uni, FH, PH,
  höherer Fachschule.
- Eltern, die nicht wissen, ob ihr Einkommen «zu hoch» ist und ob sich ein Gesuch lohnt.
- Erwachsene, die eine Ausbildung nachholen oder eine zweite machen (Alterslimite, Zweitausbildung).
- Menschen ohne Schweizer Pass, die nicht wissen, ob sie überhaupt dürfen.

**Die eine Frage:** *«Kann ich für meine Ausbildung ein Stipendium bekommen, und wo stelle ich das Gesuch?»*

Die Seite gibt **keinen Betrag** und **keine Einkommensgrenze**: Die Bedingungen bestimmen die Kantone «im
Rahmen der rechtlichen Vorgaben selbstständig» (BFS STIP 2024, Einleitung); gerechnet wird nicht mit einer
Grenze, sondern mit einem Budget (Konkordat Art. 18). Sie erklärt die Mindestregeln, auf die sich 22 Kantone
geeinigt haben, sagt, welcher Kanton zuständig ist, und führt in die App (Kurz-Check, Link zur eigenen
Stipendienstelle).

## b · Gliederung (Form wie `/arbeitslosigkeit/`, Eintrag in `scripts/seiten-inhalt.mjs`)

Felder wie bei den bestehenden Seiten: `pfad`, `bundesrecht` (hier **nein**: kantonal, siehe unten), `titel`,
`beschreibung`, `brotkrume`, `vorspann`, `schichten: true`, `abschnitte` (je `id`, `bild`, `kurzAbsatz`,
`wege`, `titel`, `absaetze`), `faq`, `quellen`, `hintergrund`.

> **Anders als die Vorbilder:** `/arbeitslosigkeit/` und `/ahv-pensionierung/` erklären Bundesrecht, das
> überall gilt. Stipendien sind **kantonal**; was überall gleich ist, kommt aus einem Konkordat, dem
> **22 von 26 Kantonen** beigetreten sind (EDK-Liste, Stand 2.9.2021; EDK-Seite, abgerufen 06.12.2026:
> «22 Kantone … 94.2 % der Wohnbevölkerung»). Nicht beigetreten: **AI, NW, SO, SZ** (aus der Liste
> abgeleitet: 26 minus die 22 aufgeführten). Jeder Satz der Seite muss darum sagen, ob er für alle Kantone
> gilt oder nur für die Konkordatskantone. Vorschlag: einmal im Vorspann erklären, danach «in den
> Konkordatskantonen» nur dort, wo es einen Unterschied macht.

**Titel:** Stipendien: Geld für die Ausbildung
**Beschreibung:** Wer ein Stipendium bekommen kann, welcher Kanton zuständig ist und was Stipendium und
Darlehen unterscheidet. Eine Einordnung ohne Beträge.
**Vorspann (Entwurf):** Reicht das Geld der Familie für eine Ausbildung nicht, helfen die Kantone mit
Ausbildungsbeiträgen: mit Stipendien, die man nicht zurückzahlt, und mit Darlehen, die man zurückzahlt
(Konkordat Art. 12 Abs. 1). Jeder Kanton hat sein eigenes Gesetz. 22 Kantone haben sich in einem Konkordat
auf gemeinsame Mindestregeln geeinigt; die übrigen setzen nach Angaben der EDK viele davon ebenfalls um
(EDK-Kurzinfo 27.10.2022).

### Teil 1 · Wer ein Stipendium bekommen kann · `id: 'wer'`
- Stipendien sind **subsidiär**: Es gibt sie, wenn das Geld der Person, der Eltern und anderer gesetzlich
  Verpflichteter oder Leistungen Dritter nicht reichen (Konkordat Art. 3).
- Berechtigt sind: Schweizerinnen und Schweizer mit Wohnsitz in der Schweiz; Ausländerinnen und Ausländer mit
  Niederlassungsbewilligung, oder seit fünf Jahren aufenthaltsberechtigt mit Aufenthaltsbewilligung;
  anerkannte Flüchtlinge und Staatenlose mit Wohnsitz in der Schweiz; Bürgerinnen und Bürger von EU/EFTA, soweit
  sie nach dem Freizügigkeitsabkommen gleichgestellt sind (Konkordat Art. 5 Abs. 1).
- Nicht berechtigt ist, wer nur für die Ausbildung in der Schweiz ist (Konkordat Art. 5 Abs. 2).
- Bild: Chips «Schweizer Pass · Ausweis C · Ausweis B und seit fünf Jahren aufenthaltsberechtigt · anerkannter
  Flüchtling, staatenlos · EU/EFTA, unter Bedingungen».
- Wege: `was-steht-mir-zu`.

### Teil 2 · Welcher Kanton zuständig ist · `id: 'kanton'`
- Das Gesuch geht an den Kanton des **stipendienrechtlichen Wohnsitzes** (Konkordat Art. 5 Abs. 3). Das ist in
  der Regel der Wohnsitz der Eltern, nicht der Studienort (Konkordat Art. 6 Abs. 1 Bst. a).
- Ausnahmen: Volljährige, die nach einer ersten berufsbefähigenden Ausbildung mindestens zwei Jahre in einem
  Kanton gewohnt und von eigener Arbeit gelebt haben: dieser Kanton (Art. 6 Abs. 1 Bst. d). Vier Jahre
  finanzielle Unabhängigkeit durch eigene Arbeit gelten wie eine abgeschlossene Erstausbildung; als Arbeit zählen
  auch ein eigener Haushalt mit Kindern oder Pflegebedürftigen, Militär- und Zivildienst und Arbeitslosigkeit
  (Art. 7). Schweizerinnen und Schweizer mit Eltern im Ausland: Heimatkanton (Art. 6 Abs. 1 Bst. b); für
  anerkannte Flüchtlinge und Staatenlose mit Eltern im Ausland gilt ihr eigener Wohnsitz (Bst. c). Eltern in
  verschiedenen Kantonen: Art. 6 Abs. 2.
- Bild: Zeitstrahl «Eltern wohnen in … → dieser Kanton» / «zwei Jahre eigener Erwerb nach Erstausbildung → Ihr
  Wohnkanton».
- Wege: in die App (`stipendien`), dort steht die Stipendienseite jedes Kantons (`STIPENDIEN_KANTONE_URL`).

### Teil 3 · Welche Ausbildungen zählen · `id: 'ausbildung'`
- Mindestens die erste anerkannte Ausbildung auf **Sekundarstufe II** (Lehre, Gymnasium, Fachmittelschule) und
  **Tertiärstufe** (Uni, FH, PH, höhere Berufsbildung), dazu Passerellen und Brückenangebote
  (Konkordat Art. 8 Abs. 1, Art. 9, Art. 10 Abs. 1).
- Als Mindestregel gilt: Auf der Tertiärstufe reicht die Berechtigung mindestens bis zum Bachelor oder einem
  darauf aufbauenden Master, bzw. bis zu Berufsprüfung, höherer Fachprüfung oder HF-Diplom; ein Studium nach
  einem Abschluss der höheren Berufsbildung zählt auch (Art. 8 Abs. 2 und 3). Kantone können weitere
  Ausbildungen unterstützen (Art. 9 Abs. 3; EDK-Kurzinfo Fn. 2: «ein Kanton kann aber auch weiter gehen»). **Zu prüfen:** Art. 8 Abs. 2 Bst. b setzt der EDK-Vorstand erst nach einer
  eigenen Vereinbarung zur höheren Berufsbildung in Kraft (Art. 26 Abs. 2) — ob das geschehen ist, ist nicht belegt.
- Zweitausbildung und Weiterbildung: **kann** der Kanton unterstützen, muss nicht (Art. 10 Abs. 2).
- Keine Leistungsstipendien: Vorausgesetzt ist, dass man die Aufnahme- und Promotionsbestimmungen erfüllt
  (Art. 11); laut EDK hängt ein Stipendium damit nicht von einem Notendurchschnitt ab (EDK-Kurzinfo 27.10.2022).
- Freie Wahl von Studienrichtung und Studienort (Art. 14 Abs. 1). Ist die gewählte Ausbildung nicht die
  günstigste, kann der Kanton angemessen kürzen (Art. 14 Abs. 3).

### Teil 4 · Stipendium oder Darlehen, wie viel, wie lange · `id: 'form'`
- **Stipendium:** muss nicht zurückbezahlt werden. **Darlehen:** muss zurückbezahlt werden (Art. 12 Abs. 1;
  gleich im Bundesgesetz, SR 416.0 Art. 2).
- Auf der Tertiärstufe darf ein Teil als Darlehen kommen, das Stipendium soll aber mindestens zwei Drittel
  ausmachen (Art. 15 Abs. 4). Auf der Sekundarstufe II werden Beiträge laut EDK grundsätzlich als Stipendien
  ausbezahlt (EDK-Kurzinfo).
- Berechnet wird ein **Budget**: Ausbildungs- und Lebenskosten, abzüglich dessen, was man selbst und die
  Eltern zumutbar beitragen können; ein Lehrlingslohn kann angerechnet werden (Art. 17, Art. 18 Abs. 1).
- Dauer: die ganze Ausbildung, bei mehrjährigen bis zwei Semester über die Regelstudienzeit; ein einmaliger
  Wechsel kostet den Anspruch nicht (Art. 13). Muss man aus sozialen, familiären oder gesundheitlichen Gründen
  Teilzeit studieren, verlängert sich die Zeit (Art. 16 Abs. 2).
- **Zahlen (offene Frage 2):** Das Konkordat nennt Mindest-Höchstansätze (Sek II mindestens 12 000 Fr.,
  Tertiär mindestens 16 000 Fr. pro Jahr, plus 4 000 Fr. pro Kind; Art. 15 Abs. 1 und 2) und eine Alterslimite,
  die nicht unter 35 Jahren bei Ausbildungsbeginn liegen darf (Art. 12 Abs. 2). Das sind **Mindestregeln für
  das Kantonsrecht, keine Beträge, die jemand bekommt**. Vorschlag: nennen, aber genau so beschriftet.
- Bild: Irrtum/Richtig wie bei `/arbeitslosigkeit/`: «Wer ein Stipendium bekommt, erhält 16 000 Franken.» →
  «Das ist der tiefste Höchstbetrag, den ein Konkordatskanton vorsehen muss. Die meisten erhalten weniger»
  (BFS-Indikator 2025, Q10, Blatt TD1, Schweiz, alle Stufen: Median 5 870 Fr., Mittelwert 7 627 Fr. pro
  Bezügerin und Bezüger; zum Vergleich 2024 nach Stufe: Tertiär 9 142 Fr., Sek II 6 777 Fr., Q9). Beim Bau die
  2025-Werte nach Stufe aus der Publikation 2025 nehmen.

### Teil 5 · In der Lehre: Lohn, Zulage, Stipendium, Prämie · `id: 'lehre'`
Spiegelt Schritt 5 des Ablaufs `lehre` (dort fachgeprüft 25.09.2026).
- Während der Lehre erhalten die Eltern statt der Kinderzulage eine Ausbildungszulage, bis zum Abschluss,
  längstens bis zum Ende des Monats des 25. Geburtstags (FamZG Art. 3 Abs. 1 Bst. b), mindestens 268 Fr. im
  Monat seit 1. Januar 2025 (FamZG Art. 5 Abs. 2; Wert aus `lehre.step5Text`, vor dem Bau gegen die geltende
  Fassung prüfen); Kantone dürfen mehr vorsehen (FamZG Art. 3 Abs. 2). Verdient die Person in Ausbildung im
  Durchschnitt mehr als die maximale volle AHV-Altersrente, entfällt die Zulage (AHVV Art. 49bis Abs. 3; wie
  in `lehre.step5Text`).
- Der Lehrlingslohn kann im Stipendienbudget angerechnet werden (Konkordat Art. 18 Abs. 1 Bst. a).
- Für junge Erwachsene in Ausbildung verbilligt der Kanton die Prämie bei unteren und mittleren Einkommen um
  mindestens die Hälfte (KVG Art. 65 Abs. 1bis).
- Wege: `praemienverbilligung`, `kantonsatlas` (Karte Ausbildungszulage, siehe e).

### Teil 6 · Wenn der Kanton ablehnt · `id: 'ablehnung'`
- Wie und bis wann man sich wehren kann, steht in der Regel am Ende des Entscheids. Frist und Weg sind
  kantonal; die Seite nennt **keine** Frist. **Nicht belegt:** eine Quelle für «steht im Entscheid»; vor dem Bau
  belegen oder nur «Fragen Sie die Stipendienstelle nach der Frist» schreiben.
- Private Stiftungen und Fonds können ergänzen; die kantonalen Stipendienstellen haben deren Adressen (ch.ch).
- Sozialhilfe kommt erst nach den Stipendien (Querverweis `/sozialhilfe/`, dort schon so erwähnt). **Quelle
  fehlt noch:** vor dem Bau mit der Quelle der Seite `/sozialhilfe/` (SKOS-Richtlinien) belegen.
- Wege: `sozialhilfe`.

### Häufige Fragen (Entwurf)
1. **Muss ich ein Stipendium zurückzahlen?** Nein, ein Stipendium nicht, ein Darlehen schon (Konkordat
   Art. 12 Abs. 1). Einige Kantone erwarten aber eine Rückzahlung, wenn man später in guten finanziellen
   Verhältnissen lebt (ch.ch, Q13, Wortlaut am 06.12.2026 gelesen); das regelt das Gesetz des Kantons.
2. **Ich bin über 30. Bin ich zu alt?** In den Konkordatskantonen darf die Alterslimite für Stipendien nicht
   unter 35 Jahren bei Ausbildungsbeginn liegen; für Darlehen sind die Kantone frei (Art. 12 Abs. 2 und 3).
3. **Zählt das Einkommen meiner Eltern auch, wenn ich ausgezogen bin?** In der Regel ja. Der Kanton kann
   teilweise darauf verzichten, wenn Sie 25 sind, eine erste Ausbildung abgeschlossen und vorher zwei Jahre
   von eigener Arbeit gelebt haben (Art. 19).
4. **Darf ich nebenher arbeiten?** Ja. Ein gewisses Einkommen ist ohne Kürzung möglich (EDK-Kurzinfo zu
   Art. 18). Wegen eines Zusatzverdienstes gekürzt werden kann, wenn Stipendium und übrige Einnahmen die
   anerkannten Kosten übersteigen (Art. 18 Abs. 3); eine kleine Eigenleistung darf der Kanton ohnehin
   anrechnen (Art. 18 Abs. 1 Bst. a).
5. **Ich habe die Ausbildung gewechselt.** Ein einmaliger Wechsel kostet den Anspruch nicht; der Kanton kann
   die Zeit der ersten Ausbildung abziehen (Art. 13 Abs. 2).
6. **Gibt es Stipendien für eine Ausbildung im Ausland?** Vorausgesetzt ist, dass Sie die Aufnahmebedingungen
   für eine gleichwertige Ausbildung in der Schweiz grundsätzlich erfüllen würden (Art. 14 Abs. 2).

### Quellen-Block und Weiterlesen
- `quellen`: neue Einträge `edkStipendien`, `stipKonkordat`, `bfsStip` (siehe c), sprachfähig wie `arbeitSwiss`.
- `hintergrund`: `kantonsatlas`, `kantone-im-vergleich`.

## c · Quellen

Alle Links am 06.12.2026 abgerufen. «curl» = HTTP-Code per curl gemessen; «Browser» = im Browser-Fenster
geöffnet, weil der Server Skripte abweist (edk.ch antwortet curl mit 403) oder JavaScript braucht (Fedlex).
Ergebnis des `link-checker`: siehe unten, «Prüfungen».

| # | Quelle | Genaue Stelle | Link | Abruf |
|---|---|---|---|---|
| Q1 | EDK, Interkantonale Vereinbarung zur Harmonisierung von Ausbildungsbeiträgen (Stipendien-Konkordat) vom 18.6.2009, in Kraft 1.3.2013 | Art. 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 26 | https://edudoc.ch/record/106358/files/Konkordat_Stip_d.pdf | curl 200, Text gelesen |
| Q2 | EDK, Kommentar zum Konkordat (18.6.2009) | Auslegung je Artikel | https://edudoc.ch/record/92051/files/stip_komm_d.pdf | curl 200, nicht ganz gelesen |
| Q3 | EDK, Liste der Beitrittskantone | 22 Kantone mit Beschlussdatum, Stand 2.9.2021 | https://edudoc.ch/record/217135/files/liste_rat_stip_dfi.pdf | curl 200, gelesen |
| Q4 | EDK, Kurz-Information «Das Stipendienkonkordat der EDK» | 27.10.2022: Zahlen 2021, Lesart Art. 8, 11, 13–16, 18 | https://edudoc.ch/record/213271/files/kurzinfo_stipendien_d.pdf | curl 200, gelesen |
| Q5 | EDK, Themenseite Stipendien | 22 Kantone, 94.2 % der Wohnbevölkerung; Bund 25 Mio. Fr. pro Jahr | https://www.edk.ch/de/themen/stipendien | Browser, gelesen (curl 403) |
| Q6 | EDK, Kantonale Stipendienstellen | Verzeichnis | https://www.edk.ch/de/themen/stipendien/stipendienstellen | Browser verlinkt, curl 403 |
| Q7 | Bundesgesetz über Beiträge an die Aufwendungen der Kantone für Stipendien und Studiendarlehen im tertiären Bildungsbereich (Ausbildungsbeitragsgesetz), SR 416.0, Stand 1.1.2016 | Art. 1, 2, 3, 4 (Bund zahlt nur, wenn Konkordat Art. 3, 5–14 und 16 eingehalten), 5 (Verteilung nach Wohnbevölkerung), 7 (Statistik) | https://www.fedlex.admin.ch/eli/cc/2016/3/de | Browser, Art. 4 wörtlich gelesen |
| Q8 | Bundesverfassung, SR 101 | Art. 66 Abs. 1 und 2 | https://www.fedlex.admin.ch/eli/cc/1999/404/de#art_66 | Browser, gelesen (Fedlex zeigt «Stand am 3. März 2024») |
| Q9 | BFS, Kantonale Stipendien und Darlehen, Rechnungsjahr 2024 (BFS-Nr. 781-2400, Neuchâtel 2025) | Durchschnittsbeträge, Bezügerquoten, Methodik | https://dam-api.bfs.admin.ch/hub/api/dam/assets/36096948/master | gelesen |
| Q10 | BFS, Bildungsindikator «Stipendien – Daten des Indikators», Tabelle T2 «Stipendien nach Wohnkanton, 2025» | Bezüger/innen von Stipendien in % der Personen in Ausbildung, 26 Kantone + CH; Median-Betrag; Stand 06.11.2026 | https://dam-api.bfs.admin.ch/hub/api/dam/assets/36830465/master | curl 200, xlsx gelesen |
| Q11 | BFS, T 15.06.02.03 «Ausbildungsbeiträge pro Einwohnerin bzw. Einwohner und Bundessubvention, nach Kanton», 2004–2025 | Blatt 2025: Stipendien Fr. pro Einwohner/in, 26 Kantone + CH | https://dam-api.bfs.admin.ch/hub/api/dam/assets/36827255/master | curl 200, xlsx gelesen |
| Q12 | BFS, Erhebung STIP | Beschreibung, Rechnungsjahr 2025 veröffentlicht 06.10.2026 | https://statistik.admin.ch/de/daten-statistiken-verstehen/erhebungen/stip | Browser |
| Q13 | ch.ch, Stipendien und Ausbildungsdarlehen | Zuständigkeit Kanton, Rückzahlung, private Stiftungen | https://www.ch.ch/de/schule-und-bildung/hohere-bildung/stipendien-und-ausbildungsdarlehen/ | curl 200, Wortlaut gelesen (link-checker); kein «Stand»-Datum auf der Seite |
| Q14 | SBFI, Stipendien | Rolle des Bundes, Tertiärstufe | https://www.sbfi.admin.ch/de/stipendien | curl 200 |
| Q15 | FamZG Art. 3, 5 · KVG Art. 65 · aus `lehre.quelle` (fachgeprüft 09/2026) | siehe Teil 5 | Links in `src/i18n/de.js` `lehre.quelle` | übernommen, vor dem Bau neu prüfen |

**Was die App heute nennt** (`src/data/stipendienData.js`, `stip.source`): «EDK, Stipendien-Konkordat, ch.ch,
SBFI», **ohne Artikel**, Stand 2026-06. Die Fachaussagen des Werkzeugs stimmen im Wesentlichen mit dem
Konkordat überein (Art. 5, 6, 7, 8); bei der Gelegenheit könnte `stip.source` die Artikel nennen. Drei
Kleinigkeiten, nur notiert:
- `src/i18n/de.js:44`: «Stipendien — rückzahlbar oder nicht» widerspricht Art. 12 Abs. 1 Bst. a (Stipendien
  sind nicht zurückzuzahlen); gemeint sind Stipendien und Darlehen (Befund des Fachprüfers).
- `stip.who.foreigner5y`: «Niederlassungsbewilligung (C) oder Aufenthaltsbewilligung (B), wenn sie seit 5 Jahren …»
  liest sich, als gälten die fünf Jahre auch für C. Art. 5 Abs. 1 Bst. c knüpft die fünf Jahre nur an B.
- `stip.resultEligible` sagt «Ob Ihr Kanton dem Konkordat beigetreten ist, erfahren Sie bei der Stipendienstelle».
  Das liesse sich jetzt belegt sagen (22 Kantone, nicht AI, NW, SO, SZ).

**Nicht gefunden / nicht belegt:**
- Eine amtliche Übersicht der **Einkommensgrenzen oder Höchstbeträge je Kanton** (aktuell): keine Quelle
  gefunden. Darum keine Karte «Höchstbetrag je Kanton».
- Ob Art. 8 Abs. 2 Bst. b (Ende der Berechtigung in der höheren Berufsbildung) in Kraft gesetzt ist.
- Ob die Höchstansätze von Art. 15 seit 2009 an die Teuerung angepasst wurden (Art. 15 Abs. 3, Art. 20): der
  EDK-Text auf edudoc und die Kurzinfo 2022 nennen weiter 12 000 und 16 000 Fr.; ein Beschluss der Konferenz
  der Vereinbarungskantone ist nicht gefunden. Vor dem Bau bei der EDK-Geschäftsstelle prüfen.

## d · Knöpfe zwischen Seite und App, und was in `ErklaerseiteLink.jsx` dazukäme

Nur beschrieben, **nicht geändert** (die Datei ändern auch die anderen Erklärseiten-Sitzungen).

**Von der Seite in die App** (`wege` und Knopf «In der App prüfen», wie bei den Vorbildern):
- Teil 1 und Teil 2 → App `stipendien` (Kurz-Check, Link zur Stipendienseite des eigenen Kantons).
- Teil 5 → App-Ablauf `lehre` und App `premium` (Prämienverbilligung).
- In `scripts/build-seiten.mjs` die Zuordnung Seite → App-Ziel (wie Zeile 64 `arbeitslosigkeit: 'alv'`):
  `stipendien: 'stipendien'`.

**Von der App auf die Seite** (`src/components/ErklaerseiteLink.jsx`):
```js
ERKLAERSEITE.stipendien = '/stipendien/';                         // Werkzeug StipendienView
KANTONSKARTE.stipendien = '/kantonsatlas/#karte-stipendien';      // nur wenn Karte 1 (e) gebaut wird
VERSTEHEN.stipendien    = { karte: 'stipendien' };                 // dito, Aufklapper «Ihr Kanton auf der Karte»
ZUM_VERSTEHEN.ausbildung = {
  seiten: [['/arbeitslosigkeit/', 'Arbeitslosigkeit'], ['/stipendien/', 'Stipendien']],
  karten: [[ATLAS + 'alq', 'Arbeitslosenquote'], [ATLAS + 'mindestlohn', 'Mindestlohn'],   // Mindestlohn: prüfen, ob schon gewollt
           [ATLAS + 'stipendien', 'Stipendienquote'], [ATLAS + 'ausbildungszulage', 'Ausbildungszulage']],
};
MEHR_DAZU.stipendien = ['/stipendien/', 'Stipendien: Geld für die Ausbildung'];  // im Ablauf lehre, Schritt 5
KARTEN_NAME.ausbildungszulage = 'Ausbildungszulage';               // falls der Ablauf lehre die Karte zeigt
```
Hinweis: Heute steht in `ZUM_VERSTEHEN.ausbildung` nur die Arbeitslosenquote, die Mindestlohn-Karte fehlt dort
(sie hängt nur am Werkzeug `stundenlohn`). Das ist eine eigene Frage, nicht Teil dieser Seite.

**Weitere Stellen, nur beschrieben:** `BetaGate.jsx` (Liste `ERKLAERSEITEN`), `public/sitemap.xml`, Wächter
`appZurErklaerseite.test.js` (prüft, dass jedes Kartenziel auf der Atlas-Seite steht), Kartenname im Atlas.

## e · Atlas-Karten für Ausbildung & Arbeit

Heute: **Arbeitslosenquote** (`alq`), **Mindestlohn** (`mindestlohn`). Ziel: mindestens drei.

| Vorschlag | Quelle | Je Kanton? | Bewertung |
|---|---|---|---|
| **1 · Stipendienquote** «Anteil der Personen in nachobligatorischer Ausbildung mit einem Stipendium, 2025» | BFS-Bildungsindikator, T2 «Stipendien nach Wohnkanton, 2025» (Q10) | ja, 26 + CH | **Empfohlen.** Amtlich, jährlich, alle Kantone. CH 7,1 %. |
| **2 · Ausbildungszulage** «Monatliche Ausbildungszulage 2026» | BSV, Arten und Ansätze der Familienzulagen 2026 — **liegt schon vor** in `scripts/daten/kantonsatlas/familienzulagen.json` (Feld `ausb`) | ja, 26 | **Empfohlen.** Keine neuen Daten nötig, passt zur Lehre. |
| 3 · Stipendien pro Einwohnerin und Einwohner, 2025 | BFS T 15.06.02.03 (Q11) | ja, 26 + CH | Möglich, aber als zweite BFS-Karte eher Wiederholung von 1. |
| 4 · Konkordat beigetreten ja / nein | EDK-Liste (Q3), Stand 2.9.2021 | ja, zwei Farben | Belegt, aber nur 4 Kantone anders; besser als Satz im Text. |
| 5 · Höchstbetrag oder Einkommensgrenze je Kanton | — | — | **Keine Quelle gefunden.** Nicht bauen. |

Mit 1 und 2 hätte der Bereich vier Karten.

**Lesehilfe für Karte 1 (Pflicht, sozio-redlich):** Eine hohe Quote heisst nicht «grosszügiger Kanton». Das BFS
zeigt selbst, dass Kantone verschieden vorgehen: manche geben vielen Personen kleinere Beträge, andere wenigen
grössere (Q9, Teil «Kantonale Praxis zur Vergabe der Stipendien», an Beispielen wie BS, GR, BE). Vermutlich
spielt auch mit, wie viele Familien wenig verdienen; das sagt das BFS nicht, darum auf der Seite nicht als
Tatsache schreiben. Darum neben der Karte der **Median-Betrag** aus derselben Tabelle, und der Satz:
«Die Karte zeigt, wie häufig Stipendien sind, nicht, wie viel jemand bekommt.» Bezugsgrösse beachten:
Personen in Ausbildung nach **Wohnkanton** (Lernende mit Wohnort in der Schweiz, Studierende mit Wohnort vor
Studienbeginn in der Schweiz, Q9 Fussnote).

Daten für Karte 1 würden als `scripts/daten/kantonsatlas/stipendien.json` abgelegt, mit Eintrag in
`_HERKUNFT.md`, wie die übrigen Karten.

## f · Überschneidungen mit bestehenden Seiten

| Seite | Überschneidung | Umgang |
|---|---|---|
| `/sozialhilfe/` | nennt Stipendien als vorrangige Leistung (Sozialhilfe ist subsidiär) | Teil 6 verlinkt dorthin; dort ein Weg zurück (`wege: ['stipendien']`) — Änderung an einer anderen Seite, nur auf Ja |
| `/praemienverbilligung/` | junge Erwachsene in Ausbildung, KVG Art. 65 Abs. 1bis | Teil 5 nur ein Satz und Link, keine eigene Erklärung |
| `/arbeitslosigkeit/` | Arbeitslosigkeit zählt bei Stipendien als Erwerbstätigkeit (Konkordat Art. 7 Abs. 2); Befreiung von der Beitragszeit wegen Ausbildung (AVIG Art. 14) | kein Doppel; höchstens ein Satz in Teil 2 |
| `/steuern/` | Lehrlingslohn wird selbst versteuert (App `lehre.step4Steuern`) | nicht auf diese Seite; gehört zum Ablauf `lehre` |
| `/kantonsatlas/` | Karten 1 und 2 | neue Karten dort, Text-Link von hier |
| App `lehre` | Schritt 5 «Ausbildungszulage, Stipendien, Prämienverbilligung» | Teil 5 spiegelt ihn; Zahlen nur aus denselben Quellen |
| Kandidat «Familie und Geld» (andere Sitzung) | Ausbildungszulage ist eine Familienzulage | Abstimmen, wer sie ausführlich erklärt; hier nur in Teil 5 |

## g · Offene Fragen an Stebler Studios

1. **Adresse und Titel:** `/stipendien/` (kurz, das Wort, das man sucht) oder `/ausbildung-finanzieren/`
   (breiter, umfasst Zulage und Prämie)? Vorschlag: `/stipendien/`.
2. **Zahlen nennen?** Die Vorbilder nennen bewusst keine Beträge. Hier gäbe es stabile Konkordatszahlen
   (12 000 / 16 000 Fr. als *tiefste erlaubte Höchstbeträge*, Alterslimite mindestens 35). Vorschlag: nennen,
   klar als Mindestregel fürs Kantonsrecht beschriftet, plus BFS-Durchschnitt zum Vergleich. Oder ganz weglassen?
3. **Lehre auf derselben Seite?** Vorschlag: ja, als Teil 5. Alternative: Teil 5 weglassen und die Lehre ganz
   dem Ablauf in der App überlassen.
4. **Karten:** 1 (Stipendienquote) und 2 (Ausbildungszulage) bauen? Beide haben eine amtliche Quelle.
5. **Nicht-Konkordatskantone (AI, NW, SO, SZ):** nur ein Satz im Vorspann, oder bei jedem Teil ein Hinweis?
   Vorschlag: ein Satz im Vorspann, und in den FAQ dort, wo es zählt (Alterslimite).
6. **Kleine Korrektur in der App** (`stip.who.foreigner5y`, `stip.resultEligible`, Artikel in `stip.source`):
   mitnehmen, wenn die Seite gebaut wird, oder getrennt?
7. **Sprachen:** wie die anderen Erklärseiten zuerst nur deutsch?

## Entscheide Stebler Studios · 07.12.2026

Vorgelegt im Auswahl-Dialog (zwei Dialoge, je mit Empfehlung), auf Bitte der Sitzung «Erklärseiten-Matrix».
Antworten wörtlich wie ausgewählt:

| # | Frage | Entscheid | Folge fürs Bauen |
|---|---|---|---|
| 1 | Adresse | **`/stipendien/`** (Empfehlung) | Pfad `stipendien`; Titel «Stipendien: Geld für die Ausbildung» bleibt Arbeitstitel |
| 2 | Zahlen | **«Regeln und Franken»** (nicht die Empfehlung) | Feste Regeln (Alterslimite mind. 35, Stipendium mind. zwei Drittel, zwei Semester) **und** die Konkordatsbeträge 12 000 / 16 000 Fr. sowie 4 000 Fr. pro Kind, jeweils ausdrücklich als *tiefster erlaubter Höchstbetrag fürs Kantonsrecht* beschriftet, mit BFS-Durchschnitt/Median daneben. Bewusst anders als «Krank oder verunfallt» (06.12.: Prozente ja, Franken nein). Vor dem Bau klären, ob die Konferenz der Vereinbarungskantone die Beträge an die Teuerung angepasst hat (Art. 15 Abs. 3) |
| 3 | Lehre auf der Seite | **Ja, als Teil 5** (Empfehlung) | Teil 5 wie oben, mit Wegfall-Bedingung der Ausbildungszulage |
| 4 | Atlas-Karten | **Beide** (Empfehlung) | Karte «Stipendienquote» (BFS T2, 2025) mit Lesehilfe und Median; Karte «Ausbildungszulage» (BSV 2026, `familienzulagen.json` Feld `ausb`). Bereich Ausbildung & Arbeit dann mit vier Karten |
| 5 | Kantone ohne Konkordat (AI, NW, SO, SZ) | **Vorspann + wo es zählt** (Empfehlung) | Ein Satz im Vorspann (laut Fachprüfer zwingend), sonst nur bei Unterschieden, etwa Alterslimite |
| 6 | App-Ungenauigkeiten (`de.js:44`, `stip.who.foreigner5y`, `stip.resultEligible`, Artikel in `stip.source`) | **Mit dem Bau der Seite** (Empfehlung) | Teil des Bau-Auftrags, in allen fünf Sprachen |
| 7 | Sprachen | **Gleich alle fünf** (nicht die Empfehlung) | de, fr, it, en, rm beim Erscheinen. Anders als die übrigen Erklärseiten (bisher nur deutsch, `ErklaerseiteLink.jsx` Kopfkommentar). Braucht Übersetzung und Gegenlesen je Sprache (`copy-pruefer`, Ton-Parität), Quellen-Einträge mit `sprachen`/`texte` wie `arbeitSwiss`, und klären, wie die App-Links auf die Sprachfassung zeigen (heute immer deutsch) |

**Gebaut wird erst, wenn Stebler Studios ausdrücklich «bauen» sagt.** Nichts gepusht.

## Prüfung der gebauten Seite · 27.12.2026

Konkordat, FamZG Art. 3 und 5, FamZV Art. 1, AHVV Art. 49bis und KVG Art. 65 am Wortlaut gelesen; EDK-Themenseite im
Browser: weiter 22 Kantone, 94,2 % der Wohnbevölkerung. Vier Prüfer. Korrigiert: fünf Jahre nur bei Ausweis B, Zulage
mit Monatswert und Art. 5, Prämien der Kinder mindestens vier Fünftel, Auslandschweizer, Frist am Ende des Entscheids,
Sozialhilfe nicht aufschieben. Offen bei der EDK: ob Art. 8 Abs. 2 Bst. b (höhere Berufsbildung) in Kraft ist und ob
die Höchstansätze (Art. 15 Abs. 3) je angepasst wurden.

## Prüfungen

### Links · `link-checker`, 06.12.2026
40 Adressen geprüft (14 Quellen + 26 Kantonsseiten aus `STIPENDIEN_KANTONE_URL`). **Kein toter Link.**
37 liefern per curl 200. Für Skripte gesperrt, im Browser erreichbar: edk.ch (Q5, Q6; im Browser-Fenster am
06.12.2026 geöffnet und gelesen) und baselland.ch (BL, Cloudflare-Prüfseite; im Browser noch kurz öffnen).
Fedlex (Q7, Q8) liefert 200, der Inhalt braucht JavaScript; Art. 4 SR 416.0 und Art. 66 BV wurden im
Browser-Fenster wörtlich gelesen. edudoc-Adressen (Q1–Q4) leiten auf `edudoc.ch/nanna/…` weiter; die kurze
Adresse bleibt stehen. ch.ch (Q13) wörtlich: Stipendien müsse man «grundsätzlich nicht zurückzahlen. Einige
Kantone erwarten aber von Ihnen eine Rückzahlung, wenn Sie später in guten finanziellen Verhältnissen leben»;
FAQ 1 ist darauf angepasst. Q15 (Links in `lehre.quelle`) nicht geprüft.

### Fachaussagen · `swiss-precision-pruefer`, 06.12.2026
Geprüft am Wortlaut von Konkordat (EDK-Fassung und Abschrift BS, wortgleich), EDK-Kurzinfo, Beitrittsliste,
SR 416.0, BFS 2024 und den BFS-Tabellen 2025.
- **Bestätigt:** alle Artikelangaben in Teil 1–4 und FAQ; 22 Kantone und die Ableitung AI, NW, SO, SZ; die
  Zahlen 12 000 / 16 000 / 4 000 Fr., Alterslimite 35, zwei Drittel, zwei Semester; SR 416.0 Art. 2 und 4;
  CH-Quote 7,1 % (T2: 7.0904); die zwei App-Hinweise; die Lesehilfe zu Karte 1 im Kern.
- **Ein Fehler, behoben:** «die Regeln, die überall gleich sind» → «die Mindestregeln, auf die sich 22 Kantone
  geeinigt haben». Der Prüfer hält den Konkordats-Satz im Vorspann für **zwingend**, nicht für Kosmetik.
- **Ungenau, behoben:** Beleg für «keine Einkommensgrenze» (jetzt BFS-Einleitung und Art. 18 statt Art. 15
  Abs. 5); Heimatkanton nur für Schweizer (Art. 6 Abs. 1 Bst. b/c); Abzug bei freier Wahl (Art. 14 Abs. 3);
  Art. 8 Abs. 2 als Mindestregel; FAQ 4 «erst» abgeschwächt; Durchschnittsbeträge auf 2025 (Median 5 870 Fr.)
  ergänzt; Ausbildungszulage mit Wegfall-Bedingung und «seit 1. Januar 2025»; Chip Ausweis B; Lesehilfe
  «Familien mit wenig Einkommen» als Vermutung gekennzeichnet; Nebenbefund `de.js:44` notiert.
- **Offen, nicht belegt:** «94.2 %» nur von der EDK-Seite (Kurzinfo: «über 94 %»); dass es Ende 2026 noch 22
  Kantone sind, nur von der EDK-Seite; FamZG Art. 3/5 (268 Fr.) und KVG Art. 65 Abs. 1bis nicht am Fedlex-
  Wortlaut geprüft (Prüfer: plausibel; ob 268 Fr. auch 2027 gelten, beim Nachtrag Werte 2027 prüfen);
  Quellen für Teil 6 (Rechtsmittel im Entscheid, Subsidiarität der Sozialhilfe).
- **Gesamturteil des Prüfers:** nach diesen Korrekturen baureif, sobald FamZG und KVG gegen Fedlex geprüft sind.
  Vor dem Bau läuft der volle Prüfdurchgang (`swiss-precision`, `rechts-`, `copy-`, `sozio-pruefer`) über den
  fertigen Seitentext.
