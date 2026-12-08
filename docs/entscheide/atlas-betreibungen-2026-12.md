# Kantonsatlas: Karte «Zahlungsbefehle je Kanton» — Quelle und Konzept

**Stand:** 08.12.2026 · **Status:** Konzept, wartet auf Ja von Stebler Studios · **Gebaut:** noch nichts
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

Entwurf Legende (ruhig, ohne Fachwörter):

> Zahlungsbefehle, die die Betreibungsämter 2025 ausgestellt haben, gerechnet auf 1000 Einwohnerinnen und
> Einwohner. Gezählt werden Zahlungsbefehle, nicht Menschen: Eine Person kann mehrere bekommen, und auch Firmen
> erhalten Zahlungsbefehle. Ein Zahlungsbefehl ist eine Forderung, noch kein Urteil. Mit früheren Jahren lässt
> sich die Zahl nicht vergleichen, weil die Ämter seit 2025 nach neuen Regeln zählen. [[q:bfsBetreibung]] [[q:bfsStatpop]]

Belegt durch:
- «nicht Menschen» und «auch Firmen»: Die Tabelle zählt Betreibungsfälle und Zahlungsbefehle; 359 705 der
  3 147 160 Betreibungsfälle 2025 richteten sich gegen juristische Personen (T 06.02.03.16, Zeile 7). Eine
  Aufteilung der *Zahlungsbefehle* nach Person oder Firma gibt die Tabelle nicht.
- «noch kein Urteil»: SchKG Art. 69 und 74 (Rechtsvorschlag), wie in der Erklärseite /schulden/.
- «nicht vergleichbar»: BFS-Medienmitteilung 21.05.2026 (Weisung Nr. 10, siehe oben).

### Was die Karte bewusst **nicht** sagt

- **Nicht «ärmer» oder «mehr Schulden».** Die Zahl misst, wie oft Gläubiger den Weg über das Betreibungsamt gehen.
  Das hängt auch davon ab, wie schnell Krankenkassen, Steuerämter und andere Gläubiger in einem Kanton betreiben.
  Die Krankenkasse *muss* nach Mahnung und Nachfrist betreiben (KVG Art. 64a Abs. 1–2, so im Schulden-Konzept
  zitiert; vor dem Bau am Gesetzestext nachlesen).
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

*(folgt unten, nach dem Lauf des `sozio-pruefer`)*

## 5. Entscheid

*(offen — wird nach der Antwort von Stebler Studios eingetragen)*
