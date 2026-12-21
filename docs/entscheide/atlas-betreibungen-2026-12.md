# Kantonsatlas: Karte «Zahlungsbefehle je Kanton» — Quelle und Konzept

**Stand:** 09.12.2026 · **Status:** gebaut, Entwurfs-PR (siehe Abschnitt 6) · **Ja:** Stebler Studios, 08.12.2026
**Anlass:** Konzept Erklärseite Schulden (`docs/entscheide/erklaerseite-schulden-2026-12.md`, Entwurfs-PR #952,
Abschnitt (e)) schlägt eine dritte Karte im Bereich Finanzen vor. Am 06.12.2026 war keine amtliche Quelle
auffindbar, weil die alten bfs.admin.ch-Adressen auf statistik.admin.ch umleiten und dort 404 liefern.

---

## 1. Befund: Es gibt eine amtliche Quelle mit Kantonswerten

**Ja.** Das BFS veröffentlicht die Betreibungs- und Konkursstatistik 2025 als Excel-Tabellen auf dem neuen
Portal statistik.admin.ch. Die Tabelle **T 06.02.03.16 «Betreibungsverfahren nach Kanton, 2025»** hat für alle
26 Kantone und die Schweiz unter anderem: Zahlungsbefehle, Pfändungsvollzüge, fruchtlose Pfändungen und
ausgestellte Pfändungsverlustscheine.

| Frage | Antwort, mit Beleg |
|---|---|
| Kantonswerte? | Ja, alle 26 Kantone plus Schweiz. Summe der Kantone = Schweiz (3 031 541 Zahlungsbefehle), nachgerechnet 08.12.2026 |
| Jahr? | **2025**, veröffentlicht **21.05.2026** («Aktualisierung: 21.05.2026» in der Datei) |
| Absolut oder je Einwohner? | **Absolutzahlen.** Je 1000 Einwohner müssen wir selbst rechnen (Abschnitt 3) |
| Lizenz? | **OPEN-BY: «Freie Nutzung – Quellenangabe ist Pflicht»** (Angabe auf der Tabellenseite, BFS-Nummer je-d-06.02.03.16). Gleiche Bedingung wie die BFS-Kartengrundlage, die der Atlas schon nutzt |
| Bern und Jura? | Fussnoten: Bern «mit Gemeinde Moutier», Jura «ohne Gemeinde Moutier» (Moutier wechselte erst am 01.01.2026). STATPOP 2025 führt Moutier ebenfalls unter Bern — beide Quellen passen zusammen |
| Vergleich mit früheren Jahren? | **Nein.** Das BFS schreibt in der Medienmitteilung, der Fragebogen sei wegen der Weisung Nr. 10 der Oberaufsicht SchKG (in Kraft 01.01.2025) «komplett überarbeitet» worden; das wirke sich «signifikant auf die Daten aus» und erschwere «bestimmte Vergleiche». Die Karte zeigt darum nur 2025 |

### Geprüfte Adressen (alle per `curl` gemessen, 07./08.12.2026)

| Adresse | Status | Was dort ist |
|---|---|---|
| `https://www.bfs.admin.ch/bfs/de/home/statistiken/industrie-dienstleistungen/unternehmen-beschaeftigte/konkurse-betreibungen.html` | 404 (nach Umleitung auf statistik.admin.ch/de/redirect/…) | alte Adresse, tot |
| `https://statistik.admin.ch/de/statistiken/industrie-dienstleistungen/unternehmen-beschaeftigte/konkurse-betreibungen` | 404 | geratene neue Adresse, gibt es nicht |
| **`https://statistik.admin.ch/de/themen/industrie-dienstleistungen/betreibungen-konkurse`** | 200 | Titel «Betreibungen und Konkurse \| Portal Statistik Schweiz» — die neue Themenseite |
| `https://www.bfs.admin.ch/news/de/2026-0589` → `https://statistik.admin.ch/de/news/2026-0589` | 200 | Titel «Betreibungs- und Konkursstatistik 2025 \| Portal Statistik Schweiz» |
| `https://www.bfs.admin.ch/asset/de/36579145` → `https://statistik.admin.ch/de/asset/36579145` | 200 | Medienmitteilung «Starker Anstieg der Konkurse im Jahr 2025», 21.05.2026, OPEN-BY |
| **`https://statistik.admin.ch/de/asset/36588897`** | 200 | Titel «Betreibungsverfahren nach Kanton - 2025 \| Tabelle» · je-d-06.02.03.16 · OPEN-BY · veröffentlicht 21.05.2026 |
| **`https://dam-api.bfs.admin.ch/hub/api/dam/assets/36588897/master`** | 200, xlsx | die Datei selbst, Kopf «Betreibungsverfahren nach Kanton, 2025 … T 06.02.03.16» |
| `https://statistik.admin.ch/de/asset/36588879` · `…/assets/36588879/master` | 200, xlsx | «Zahlungsbefehle nach Kanton - 2010-2025» (T 06.02.03.14), Gegenprobe: Werte 2025 gleich wie T 06.02.03.16 (geprüft für alle Kantone in Zeilen 28–34 und Bern, Freiburg, Waadt, Wallis, Genf) |
| `…/assets/36588848`, `…/36588870`, `…/36588888` | 200, xlsx | Konkursverfahren (Zeitreihe), Betreibungsverfahren Schweiz, Konkursverfahren nach Kanton — für diese Karte nicht nötig |
| `…/assets/36531276`, `36531282`, `36531342`, `36531343`, `36756314`, `36756315`, `36756319`, `36756345` | 404 als Datei | Verweise auf der Themenseite, die keine Datei liefern (vermutlich Artikel oder Diagramme) |
| STAT-TAB `https://www.pxweb.bfs.admin.ch/api/v1/de/` (Verzeichnis, 578 Tabellen) | 200 | **keine** Tabelle zu Betreibungen oder Konkursen; alle 23 Tabellen in Thema 06 sind Arbeitsstätten, Unternehmen, Umsatz, Bilanz |
| STAT-TAB `px-x-0602010000_101` | 200 | **falscher Treffer:** «Arbeitsstätten und Beschäftigte …», hat mit Betreibungen nichts zu tun |
| **STAT-TAB `px-x-0102010000_101`** (STATPOP) | 200 | «Ständige und nichtständige Wohnbevölkerung …», Jahr 2025 vorhanden, «aktualisiert: 20.08.2026» |

**Lehre für später:** Die BFS-Assetnummern bleiben gültig, nur der Weg ist neu. `bfs.admin.ch/asset/de/<nr>`
leitet richtig auf `statistik.admin.ch/de/asset/<nr>` um; die alten Themenpfade (`/bfs/de/home/statistiken/…`)
tun es nicht.

---

## 2. Die Zahlen, so wie sie in der Quelle stehen

Für die Karte gebraucht werden zwei Zeilen aus T 06.02.03.16 und die Bevölkerung aus STATPOP:

- «Anzahl der Zahlungsbefehle», 2025, je Kanton (BFS, T 06.02.03.16, Zeile 5)
- «Ständige Wohnbevölkerung», Jahr 2025, je Kanton, alle Staatsangehörigkeiten, Geschlechter und Alter
  (BFS, STATPOP, STAT-TAB px-x-0102010000_101). Summe der Kantone = 9 127 125 = Schweiz

**Offen und vor dem Bau zu prüfen:** STATPOP «Jahr 2025» ist nach BFS-Definition der Bestand am 31.12.2025.
Die Statistik der Zahlungsbefehle zählt über das ganze Jahr. Der Unterschied zur mittleren Bevölkerung ist klein,
aber die Legende muss sagen, welche Zahl wir nehmen. Die Sozialhilfequote des BFS rechnet ebenfalls mit STATPOP;
welcher Stichtag dort gilt, ist im Repo nicht belegt und wird vor dem Bau nachgelesen.

### Eigene Rechnung: Zahlungsbefehle je 1000 Einwohner, 2025

Eigene Division, gerundet auf ganze Zahlen. **Keine amtliche Kennzahl** — das BFS selbst veröffentlicht keine
Rate je Einwohner. Diese Liste ist Arbeitsmaterial, nicht die Karte.

| Kanton | je 1000 | Kanton | je 1000 | Kanton | je 1000 |
|---|---|---|---|---|---|
| AI | 121 | ZH | 269 | GL | 314 |
| OW | 161 | BL | 278 | **Schweiz** | **332** |
| UR | 162 | BE | 288 | FR | 362 |
| NW | 180 | AG | 290 | JU | 414 |
| SZ | 221 | SG | 291 | VS | 440 |
| GR | 225 | SH | 292 | TI | 446 |
| TG | 233 | AR | 304 | SO | 450 |
| LU | 248 | BS | 309 | VD | 477 |
| ZG | 266 | | | GE | 489 |
| | | | | NE | 505 |

Spannweite 121 (Appenzell Innerrhoden) bis 505 (Neuenburg), Schweiz 332.

---

## 3. Konzept der Karte (nur wenn Ja)

### Kennzahl

**Zahlungsbefehle je 1000 Einwohnerinnen und Einwohner, 2025.** Nur diese eine Zahl auf der Karte.
Pfändungen und Verlustscheine kommen höchstens in die Werte-Tabelle, nicht auf eine eigene Karte — eine Zahl ist
einfacher zu lesen, und sie ist die, die Menschen kennen («ich habe einen Zahlungsbefehl bekommen»).

### Was die Zahl ist und was nicht — so steht es in der Legende

Entwurf Legende, **Fassung 2 nach dem `sozio-pruefer`** (ruhig, ohne Fachwörter):

> Zahlungsbefehle, die die Betreibungsämter 2025 ausgestellt haben, geteilt durch die ständige Wohnbevölkerung am
> 31.12.2025 und gerechnet auf 1000 Einwohnerinnen und Einwohner. Die Zahl sagt nicht, wie viele Menschen betrieben
> wurden: 332 je 1000 heisst nicht, dass jede dritte Person einen Zahlungsbefehl bekam. Eine Person kann mehrere
> bekommen. Auch Firmen sind enthalten, werden aber nicht zur Bevölkerung gezählt.
> Das Amt prüft nicht, ob eine Forderung stimmt. Wer einen Zahlungsbefehl bekommt, kann bezahlen oder innert zehn
> Tagen widersprechen. Die Karte sagt nichts darüber, ob Menschen in einem Kanton ihre Rechnungen zuverlässiger
> bezahlen oder mehr Geldsorgen haben. Seit 2025 erhebt das BFS die Zahlen anders; mit früheren Jahren lassen sie
> sich darum nur eingeschränkt vergleichen. [[q:bfsBetreibung]] [[q:bfsStatpop]]

*(Fassung 1 sagte «nicht vergleichen» und «weil die Ämter nach neuen Regeln zählen». Beides ging über die Quelle
hinaus: das BFS schreibt «erschwert bestimmte Vergleiche», und geändert hat der Fragebogen, nicht die Ämter.)*

Vor dem Bau am Gesetzestext zu prüfen (`swiss-precision-pruefer`): «Das Amt prüft nicht, ob die Forderung stimmt»
(SchKG Art. 69) und «zehn Tage» (SchKG Art. 74). Fallen sie durch, kommen die Sätze raus.

Warum Zahlungsbefehle und nicht Verlustscheine: Zahlungsbefehle sind der erste Schritt und sagen noch nichts
darüber, ob jemand zahlen kann. Verlustscheine wären näher an «nicht bezahlt», wirken aber stärker beschämend und
laden noch mehr zum Schluss «ärmer» ein. Sie kommen als zweite Spalte in die Werte-Tabelle, mit «auch dies Fälle,
nicht Personen». **Keine** Quote «x % der Zahlungsbefehle führen zur Pfändung» — Zahlungsbefehle und Pfändungen
desselben Jahres betreffen nicht dieselben Fälle.

Belegt durch:
- «nicht Menschen» und «auch Firmen»: Die Tabelle zählt Betreibungsfälle und Zahlungsbefehle; 359 705 der
  3 147 160 Betreibungsfälle 2025 richteten sich gegen juristische Personen (T 06.02.03.16, Zeile 7). Eine
  Aufteilung der *Zahlungsbefehle* nach Person oder Firma gibt die Tabelle nicht.
- «noch kein Urteil»: SchKG Art. 69 und 74 (Rechtsvorschlag), wie in der Erklärseite /schulden/.
- «nicht vergleichbar»: BFS-Medienmitteilung 21.05.2026 (Weisung Nr. 10, siehe oben).

### Was die Karte bewusst **nicht** sagt

- **Nicht «ärmer» oder «mehr Schulden».** Die Zahl zeigt, wie oft Gläubiger den Weg über das Betreibungsamt gehen.
  Woran die Unterschiede zwischen den Kantonen liegen, ist **nicht untersucht**. Mögliche Gründe sind die Praxis von
  Gläubigern und Ämtern ebenso wie unterschiedliche Lebenslagen — die Karte entscheidet das nicht.
  *(Fassung 1 behauptete hier, es hänge davon ab, «wie schnell» Gläubiger betreiben, und stützte das auf KVG
  Art. 64a. Das war selbst eine unbelegte Ursache; und Art. 64a ist Bundesrecht, erklärt also keine Unterschiede
  zwischen Kantonen.)*
- **Keine Deutung über Sprachregionen.** Die höchsten Werte haben Freiburg, Jura, Wallis, Tessin, Solothurn, Waadt,
  Genf und Neuenburg. Das lädt zu «die Westschweiz zahlt schlechter» ein — ein Schluss, den keine Quelle trägt.
  Die Legende schliesst ihn ausdrücklich aus (Satz «… nichts darüber, ob Menschen … zuverlässiger bezahlen»).
- **Kein Anteil der Gläubiger.** Die Aussage «viele Betreibungen kommen von Krankenkassen und Steuerämtern» ist
  **in der BFS-Statistik nicht belegt** — die Tabelle teilt nicht nach Gläubiger auf. Sie kommt darum nicht als
  Zahl auf die Karte. Ohne Studienquelle steht dort nur der Mechanismus (wer betreiben muss), kein Anteil.
- **Keine Ursache und kein Vergleich mit anderen Karten.** Ob Kantone mit vielen Zahlungsbefehlen auch eine höhere
  Sozialhilfequote haben, ist nicht nachgerechnet. Auch wenn es so wäre, folgte daraus nicht, dass das eine das
  andere bewirkt. Die Karte zieht keinen solchen Schluss und kommt vorerst nicht in die «Befunde».
- **Keine Rangliste**, wie bei allen Atlas-Karten.

### Wie sie ins Muster passt

Vorbild ist die Karte «Sozialhilfe» (`scripts/seiten/kantonsatlas.mjs`):

1. **Daten:** neue Datei `scripts/daten/kantonsatlas/betreibungen.json` mit Zahlungsbefehlen absolut, Bevölkerung
   und Rate je Kanton plus CH, Jahr 2025, Quelle und Abrufdatum. Eingelesen in `scripts/seiten-vergleich.mjs`
   (`A.betreibungen = lies('betreibungen')`).
2. **Ebene:** Eintrag in `EBENEN` (`titel: 'Zahlungsbefehle'`, `einheit: 'je 1000 Einwohner'`, `quelle: 'bfsBetreibung'`),
   Stand `'2025'`.
3. **Quellen:** `bfsBetreibung` (Tabelle je-d-06.02.03.16, URL `https://statistik.admin.ch/de/asset/36588897`,
   «2025, publiziert 21.05.2026», OPEN-BY) und `bfsStatpop` (STAT-TAB px-x-0102010000_101). Wo die Quellen des
   Atlas herkommen (Liste `QUELLEN_AUS_VERGLEICH` aus «Kantone im Vergleich»), entscheidet der Bau.
4. **Karte:** `FIG:betreibungen` mit `LEGENDE.betreibungen`, Frucht `zwetschge` (Behörden, wie Sozialhilfe — das
   Betreibungsamt ist eine Behörde), dazu eine Werte-Tabelle wie bei den anderen Karten.
5. **Platz auf der Seite:** kurzer eigener Abschnitt «Schulden und Betreibung» nach «Unterstützung», mit Link auf
   die Erklärseite /schulden/, **sobald PR #952 gemergt ist** (sonst Link weglassen).
6. **Brillen:** «Kanton oder Gemeinde» und «Stiftung oder Verein».
7. **Wächter:** `src/__tests__/kantonsatlasSeite.test.js` — Karte in `KARTEN` aufnehmen, «zwölf Karten» wird
   «dreizehn»; neuer Test, dass die Summe der Kantone dem Schweizer Wert entspricht und die Legende «nicht
   Menschen» und «früheren Jahren» enthält.
8. **App-Seite:** `KANTONSKARTE`/`VERSTEHEN`/`ZUM_VERSTEHEN.finanzen.karten` in `src/components/ErklaerseiteLink.jsx`
   nur eintragen, wenn PR #952 gemergt ist; sonst im PR beschreiben.

### Prüfung vor dem PR

`npx vitest run` und Build grün; `swiss-precision-pruefer` (Zahlen, Quellen, KVG-Stelle) und `sozio-pruefer`
(Einordnung, Zusammenhang statt Ursache) lesen gegen. Entwurfs-PR, kein Merge, kein Deploy.

---

## 4. Gegenlesen des Konzepts

**`sozio-pruefer`, 08.12.2026** (las Konzept und `kantonsatlas.mjs`, nicht die xlsx; Gesetzesstellen aus dem
Gedächtnis, nicht nachgelesen). Eingearbeitet:

| Schwere | Befund | Was jetzt gilt |
|---|---|---|
| muss | 332 je 1000 liest sich als «jede dritte Person» | Legende sagt ausdrücklich, dass es kein Anteil der Menschen ist |
| muss | «nicht vergleichbar» sagt mehr als das BFS | «nur eingeschränkt vergleichen», Fragebogen statt Ämter |
| muss | Abschnitt «sagt nicht» behauptete selbst eine Ursache | ersetzt durch «nicht untersucht» |
| muss | Karte zeigt die Sprachgrenze, lädt zu Deutung über Romands ein | Legende schliesst den Schluss aus |
| sollte | Wahl Zahlungsbefehle offen begründen | begründet; Verlustscheine als Tabellenspalte |
| sollte | «Forderung, kein Urteil» braucht den nächsten Schritt | «bezahlen oder innert zehn Tagen widersprechen», Frist noch zu prüfen |
| sollte | Firmen im Zähler, nicht im Nenner | steht in der Legende |
| sollte | Nenner nennen (ständige Bevölkerung, 31.12.) | steht in der Legende |
| kann | Abschnitt neben «Unterstützung» legt Vergleich mit Sozialhilfe nahe | Abschnittstext sagt: «Ob es einen Zusammenhang mit der Sozialhilfe gibt, ist nicht untersucht.» |
| kann | Grenzgänger und Personen ohne Wohnsitz: wo zählt das BFS sie? | **offen**, vor dem Bau in der Methodik des BFS nachlesen; sonst in der Legende als Einschränkung |
| kann | Kantonswert verdeckt Stadt/Land | Satz «Werte je Kanton, nicht je Gemeinde» in den Abschnittstext (die Legende ist schon lang) |

Für den `swiss-precision-pruefer` beim Bau: SchKG Art. 69 und 74 am Wortlaut, Raten gegen die xlsx nachrechnen,
Zuordnung von Schuldnern im Ausland.

## 5. Entscheid

**Ja, bauen** — Stebler Studios, 08.12.2026, Auswahl-Dialog «Karte bauen» → «Ja, bauen». Umfang wie Abschnitt 3,
Legende Fassung 2. Entwurfs-PR, kein Merge, kein Deploy.

## 6. Bau und Prüfung (08./09.12.2026)

**Gebaut:** `scripts/daten/kantonsatlas/betreibungen.json` (aus der xlsx und STATPOP erzeugt, nicht abgetippt;
Herkunft in `_HERKUNFT.md`), Ebenen `betreibungen` und `verlustscheine` (`nurAtlas`) und Tabelle `TAB:vbetreibung`
in `scripts/seiten-vergleich.mjs`, Karte, Legende, Abschnitt «9. Betreibungen», Quellen `bfsBetreibung`,
`bfsStatpop`, `schkg` in `scripts/seiten/kantonsatlas.mjs`. Befunde jetzt «10.». Wächter in
`src/__tests__/kantonsatlasSeite.test.js` (Summe = Schweiz, 3 031 541, Legende rahmt ehrlich) und
`vorstellungAtlas.test.js` (dreizehn Karten).

**`sozio-pruefer` am gebauten Text** — eingearbeitet:
- *muss:* Karte aus der Brille «Stiftung oder Verein» genommen. Deren Satz «Ein hoher Anteil zeigt, wo mehr Menschen
  Unterstützung beziehen» machte Zahlungsbefehle zu einem Mass für Not.
- *sollte:* Brille «Kanton oder Gemeinde» nennt die Karte jetzt eigens («Fälle, nicht Menschen»); Abschnittstext sagt
  direkt nach den Zahlen «Zahlungsbefehle, nicht Personen: Wer mehrere bekommt, zählt mehrfach»; Einstieg
  «Wer Geld fordert, kann … die Betreibung verlangen» statt «Wer eine Rechnung nicht bezahlt …».
- *kann:* Tabellen-Überschrift erklärt Verlustscheine und dass sie nicht dieselben Fälle sind; Satz zu Schuldnern
  ohne Wohnsitz in der Schweiz («nicht geklärt») im Vorbehalt; Vorstellungsseite zählt «Betreibungen» mit auf.
- *nicht übernommen:* Tabelle nach Kantonsname statt nach Wert sortieren. Alle Atlas-Tabellen sortieren nach Wert,
  ohne Platzziffer; eine Ausnahme nur hier würde die Seite uneinheitlich machen. Offen für Stebler Studios.
- *nicht übernommen:* «Das Amt prüft nicht, ob die Forderung stimmt» (SchKG Art. 69) — Art. 69 ist nicht
  nachgelesen; der Satz bleibt draussen, bis er belegt ist.

**`swiss-precision-pruefer`** — alle 27 Einträge maschinell gegen xlsx und STATPOP verglichen: keine Abweichung;
Rundung und Stufen stimmen. SchKG Art. 74 Abs. 1 und 75 Abs. 1 am amtlichen Text (Fedlex, Fassung 01.01.2026)
gelesen. Eingearbeitet: «innert 10 Tagen **nach der Zustellung**» und «in der Regel» (Ausnahmen Art. 75 Abs. 2–3,
Art. 179, Betreibungsferien Art. 63); amtlicher Titel der STATPOP-Tabelle; Kopf dieser Datei.

**App-Seite:** PR #952 (/schulden/) ist am 08.12.2026 noch offen. Darum **nicht** eingetragen:
`KANTONSKARTE`/`VERSTEHEN`/`ZUM_VERSTEHEN.finanzen.karten` in `src/components/ErklaerseiteLink.jsx` und der Link auf
/schulden/ im Atlas-Abschnitt. Nach dem Merge von #952: `ZUM_VERSTEHEN.finanzen.karten` um `betreibungen` ergänzen
(Anker `/kantonsatlas/#karte-betreibungen`) und im Abschnitt «9. Betreibungen» auf `/schulden/` verweisen.

## Nachtrag · 21.12.2026 · auf #952 gestapelt, Links nachgetragen

Der Zweig steht jetzt auf `claude/erklaerseite-schulden` (#952), PR-Basis entsprechend. Damit sind die zwei
offenen Verweise drin:
- `ZUM_VERSTEHEN.finanzen.karten` um `[ATLAS + 'betreibungen', 'Zahlungsbefehle']` ergänzt (Name = Titel über
  der Karte, vom Wächter `appZurErklaerseite.test.js` geprüft; Kartenzahl dort 8 → 9).
- Abschnitt «9. Betreibungen» endet mit dem Verweis auf `/schulden/`.

Merge-Reihenfolge: zuerst #952, dann #958 (GitHub setzt die Basis danach selbst auf `main`).
Weiter offen: wo das BFS Schuldner ohne Wohnsitz in der Schweiz zählt (steht im Vorbehalt).
