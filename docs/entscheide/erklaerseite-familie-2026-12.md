# Erklärseite «Familie und Geld» · Konzept · 30.11.2026

**Stand:** Konzept, nicht gebaut. Gebaut wird erst nach ausdrücklichem Ja von Stebler Studios.
**Entscheide:** 06.12.2026 Zuschnitt eng, «Kinder und Geld» (Frage 1). 07.12.2026 Fragen 2–6 im Auswahl-Dialog
entschieden, siehe (g). Alle Fragen sind entschieden. **Gebaut wird erst, wenn Stebler Studios ausdrücklich
«bauen» sagt.**
**Herkunft:** Kandidat Nr. 4 aus «Wo etwas fehlt» (`docs/entscheide/app-ueberblick-2026-11.md`, Zeile 148):
Bereich Basis, 24 Verweise im Code, spiegelt die App-Seiten `eo`, `kind`, `heirat`, `trennung`, `adoption`.
**Gesetzesstand der Prüfung:** Fedlex-Fassungen, per SPARQL am 30.11.2026 als neueste geltende ermittelt und
im Wortlaut gelesen: EOG 1.6.2026 · FamZG 1.1.2026 · ZGB 1.7.2026 · OR 1.10.2026 · KVG 1.7.2026 · AHVG 1.1.2026 ·
DBG 2.9.2026.

---

## (a) Wer liest die Seite, und welche eine Frage beantwortet sie?

**Wer:** Eltern und werdende Eltern, auch Paare, die ein Kind adoptieren, und Eltern, die sich trennen. Oft
müde, unter Zeitdruck, ohne Fachwissen. Sie suchen nicht «Familienrecht», sie suchen: *Was steht uns zu, und
was müssen wir selbst anstossen?*

**Ist ein Thema für fünf Lebenslagen zu breit? Ja.** Die fünf App-Seiten teilen sich in zwei Gruppen:

| Gruppe | App-Seiten | gemeinsamer Kern |
|---|---|---|
| **Geld rund ums Kind** | `kind`, `adoption`, `eo`, Teil «Kinder & Unterhalt» von `trennung` | Erwerbsersatz, Familienzulagen, Unterhalt und Bevorschussung, Kind versichern |
| **Paar und Zivilstand** | `heirat`, Rest von `trennung` | Trauung, Name, gemeinsame Steuer, Eheschutz, Scheidung, AHV-Splitting, Vorsorgeausgleich |

Die zweite Gruppe ist vor allem Zivil- und Steuerrecht und hätte mit der ersten wenig gemeinsam ausser dem Wort
«Familie». Alles in eine Seite gepackt, gäbe sie entweder zehn Teile oder sehr dünne.

**Vorschlag (engerer Zuschnitt):** Die Seite heisst **«Kinder und Geld: was Familien zusteht»** und beantwortet
eine Frage:

> **Welches Geld gibt es, wenn ein Kind kommt oder die Eltern sich trennen, und wer muss es beantragen?**

Das deckt `kind`, `adoption`, `eo` ganz ab und von `trennung` den Teil Kinder und Unterhalt. Es trifft auch
genau die drei vorhandenen Atlas-Karten (Kinderzulage, Kita-Abzug, Alimentenbevorschussung). `heirat` und der
Paar-Teil von `trennung` bekommen einen Hinweis «Weiterlesen» auf `/steuern/` und `/ahv-pensionierung/`; eine
eigene Seite «Heiraten und Trennen» wäre ein späterer, eigener Kandidat (offene Frage 1).

Arbeitspfad: **`/familie/`** (kurz, nicht festgelegt auf «Kinder», falls die Seite später wächst). Neue Adresse,
es wird nichts verschoben.

---

## (b) Gliederung

Form wie `/arbeitslosigkeit/` (Eintrag in `scripts/seiten-inhalt.mjs`, `schichten: true`): Vorspann, nummerierte
Teile mit kleinem Bild (`zeit`, `chips` oder `irrtum`), Häufige Fragen, Quellen, Weiterlesen. **Ohne Beträge im
Fliesstext**, wie die Vorbilder; Zahlen nur dort, wo das Gesetz eine feste Zahl nennt und sie sich nicht jährlich
ändert (Wochen, Tage, Prozent). Die Mindestansätze der Familienzulagen (215 / 268 Fr.) nennen wir nicht im Text,
weil der Bundesrat sie an die Teuerung anpasst, sobald der Preisindex um mindestens 5 Punkte gestiegen ist
(FamZG Art. 5 Abs. 3); die Atlas-Karte zeigt die geltenden
Kantonswerte.

**Titel:** Kinder und Geld: was Familien zusteht
**Beschreibung (Meta):** Welche Zulagen und Entschädigungen es rund um ein Kind gibt, wer sie beantragt und was
gilt, wenn Unterhalt nicht bezahlt wird. Eine Einordnung ohne Beträge.
**Vorspann (Entwurf):** Ein Kind bringt Ansprüche mit sich, die nicht von selbst kommen. Manches regelt der Bund
für alle gleich, etwa den Erwerbsersatz bei der Geburt; anderes legen die Kantone fest, etwa die Höhe der
Familienzulagen und ob sie Alimente vorschiessen. Diese Seite ordnet, was es gibt und wer es anstossen muss.

### 1 · Nach der Geburt: Urlaub und Erwerbsersatz
Bild `zeit`: *Geburt* → 14 Wochen für die Mutter · *innert sechs Monaten* → 2 Wochen für den anderen Elternteil ·
*Taggeld* → 80 Prozent des bisherigen Einkommens, bis zu einem Höchstbetrag.
- Mutterschaftsentschädigung: Anspruch, wer in den neun Monaten vor der Geburt obligatorisch AHV-versichert war,
  davon mindestens fünf Monate erwerbstätig, und bei der Geburt angestellt, selbständig oder im Betrieb des
  Ehepartners gegen Barlohn tätig ist (EOG Art. 16b). Sie beginnt am Tag der Geburt und läuft 98 Tage (EOG Art.
  16c). Arbeitslose Mütter: EOV Art. 29 (aus der App übernommen, dort fachgeprüft).
- Entschädigung des anderen Elternteils: zwei Wochen, höchstens 14 Taggelder, innert sechs Monaten ab Geburt
  (EOG Art. 16i, 16j, 16k). Die Ehefrau der Mutter ist nur dann rechtlicher anderer Elternteil, wenn das Kind
  durch Samenspende nach dem Fortpflanzungsmedizingesetz gezeugt wurde (ZGB Art. 255a Abs. 1); sonst braucht es
  eine Stiefkindadoption, und dafür gibt es keine Entschädigung (EOG Art. 16t Abs. 5). Arbeitsrechtlich hat sie
  den Urlaub nur, wenn sie bei der Geburt schon Elternteil ist; die Sechsmonatsfrist zum Anerkennen gilt nur für
  den Vater (OR Art. 329g Abs. 1 Bst. a und b).
- Taggeld 80 Prozent des durchschnittlichen Erwerbseinkommens vor der Geburt (EOG Art. 16e), mit Höchstbetrag
  (EOG Art. 16f). Den Betrag nennen wir nicht; der EO-Rechner der App rechnet mit dem geltenden.
- Urlaub im Arbeitsrecht: mindestens 14 Wochen Mutterschaftsurlaub (OR Art. 329f), zwei Wochen für den anderen
  Elternteil (OR Art. 329g). Kündigungsschutz **nach Ablauf der Probezeit** während der Schwangerschaft und 16
  Wochen nach der Geburt, bei verlängertem Mutterschaftsurlaub bis zu dessen Ende (OR Art. 336c Abs. 1 Bst. c und
  c^bis). In der Probezeit gilt dieser Schutz nicht; das muss im Text stehen.
Wege: App `eo` (Knopf «Beispiel ansehen»).

### 2 · Familienzulagen: pro Kind, über den Arbeitgeber
Bild `chips`: Kinderzulage · Ausbildungszulage · in manchen Kantonen Geburts- oder Adoptionszulage.
- Kinderzulage ab dem Geburtsmonat bis Ende des Monats, in dem das Kind 16 wird (bei Erwerbsunfähigkeit bis 20);
  danach Ausbildungszulage, solange es in Ausbildung ist, längstens bis Ende des Monats, in dem es 25 wird
  (FamZG Art. 3 Abs. 1 Bst. a und b). Die Kantone legen die Höhe fest, mindestens die Bundesansätze
  (FamZG Art. 3 Abs. 2, Art. 5).
- Anspruch haben Angestellte und Selbständige (FamZG Art. 13 Abs. 1 und 2^bis); bei Angestellten zahlt in der
  Regel der Arbeitgeber aus (FamZG Art. 15 Abs. 2). **Einschränkung:** nur wer ein Mindesteinkommen erreicht
  (FamZG Art. 13 Abs. 3); wer weniger verdient, etwa mit kleinem Teilzeitpensum, gilt als nichterwerbstätig
  (FamZG Art. 19 Abs. 1^bis). Nichterwerbstätige haben Anspruch, wenn das steuerbare Einkommen eine Grenze nicht
  übersteigt und keine Ergänzungsleistungen bezogen werden (FamZG Art. 19 Abs. 1 und 2).
- Pro Kind nur eine Zulage derselben Art (FamZG Art. 6); haben beide Eltern Anspruch, legt das Gesetz eine
  Reihenfolge fest (FamZG Art. 7). Verpasste Zulagen: bis fünf Jahre zurück (ATSG Art. 24, aus der App
  übernommen).
Wege: Atlas-Karte Kinderzulage.

### 3 · Kind versichern und Kosten der Betreuung
Bild `zeit`: *innert drei Monaten* → Kind bei einer Krankenkasse anmelden, Deckung ab Geburt.
- Innert drei Monaten nach der Geburt versichern, dann gilt die Deckung ab Geburt; bei verspäteter Anmeldung erst
  ab Beitritt; bei nicht entschuldbarer Verspätung kommt ein Prämienzuschlag dazu, den bei Kindern die Eltern
  schulden (KVG Art. 3 Abs. 1, Art. 5 Abs. 1, 2 und 2^bis).
- Prämienverbilligung für Kinder bei unteren und mittleren Einkommen (Verweis auf `/praemienverbilligung/`, dort
  schon mit KVG Art. 65 Abs. 1bis belegt; hier nicht wiederholen).
- Steuern: Kinderabzug (DBG Art. 35 Abs. 1 Bst. a) und Abzug für Kosten der Drittbetreuung (DBG Art. 33 Abs. 3);
  die Kantone haben eigene Abzüge. Nur nennen, Details auf `/steuern/`.
Wege: `/krankenkasse/`, `/praemienverbilligung/`, `/steuern/`, Atlas-Karte Kita-Abzug.

### 4 · Ein Kind adoptieren
Bild `chips`: mindestens 28 Jahre · Ehepaar: drei Jahre gemeinsamer Haushalt · Bewilligung vor der Aufnahme · ein
Pflegejahr. (Gemeinsam adoptieren dürfen nur Ehegatten, ZGB Art. 264a Abs. 1; unverheiratete Paare nur das Kind
des Partners oder der Partnerin, ZGB Art. 264c.)
- Kurz, nur das Geld: Adoptionsurlaub zwei Wochen (OR Art. 329j) und Adoptionsentschädigung, höchstens 14
  Taggelder (EOG Art. 16v Abs. 2), Kind unter vier Jahren, Bedingungen wie bei der Geburt, Rahmenfrist ein Jahr ab
  Aufnahme, 80 Prozent (EOG Art. 16t Abs. 1, 16u, 16w). Bei Stiefkindadoption kein Anspruch (EOG Art. 16t Abs. 5).
- Die Voraussetzungen selbst nur in einem Absatz (ZGB Art. 264, 264a, 264b; AdoV Art. 4), mit Verweis auf den
  App-Ablauf, der sie ausführlich und fachgeprüft hat.
Wege: App `adoption`.

### 5 · Unterhalt, wenn die Eltern getrennt leben
Bild `irrtum`: *Irrtum:* Eine mündliche Abmachung genügt, damit der Kanton einspringt. *Richtig:* In der Regel
braucht es einen genehmigten Vertrag oder ein Urteil. **Achtung, nicht im Wortlaut belegt:** Das ZGB überlässt
die Einzelheiten dem Bundesrat (Inkassohilfe, ZGB Art. 290 Abs. 2) und dem Kanton (Bevorschussung, Art. 293
Abs. 2). Vor dem Bau an der Inkassohilfeverordnung (InkHV) prüfen oder vorsichtiger formulieren. Der App-Text
`trennung.step3Text` sagt dasselbe und ist an derselben Stelle zu prüfen.
- Beide Eltern sorgen nach ihren Kräften für den Unterhalt des Kindes, auch in Form von Betreuung
  (ZGB Art. 276); der Beitrag richtet sich nach den Bedürfnissen des Kindes und der Leistungsfähigkeit der Eltern
  (ZGB Art. 285). Er steht dem Kind zu (ZGB Art. 289).
- Verbindlich wird er durch einen Vertrag, den die Kindesschutzbehörde genehmigt, oder durch das Gericht
  (ZGB Art. 287; im Eheschutz ZGB Art. 176).
- Wird nicht bezahlt: die kantonale Fachstelle hilft unentgeltlich beim Einfordern (ZGB Art. 290, Inkassohilfe);
  Vorschüsse regelt der Kanton (ZGB Art. 293 Abs. 2, Alimentenbevorschussung).
- Steuer: Alimente für minderjährige Kinder unter der elterlichen Sorge des anderen Elternteils versteuert, wer
  sie erhält, und zieht ab, wer zahlt (DBG Art. 23 Bst. f, Art. 33 Abs. 1 Bst. c). Für volljährige Kinder gilt
  das nicht. Ein Satz, Details `/steuern/`.
Wege: App `trennung`, Atlas-Karte Alimentenbevorschussung, `/sozialhilfe/`.

### Häufige Fragen (Entwurf, je mit Beleg)
1. *Wir sind nicht verheiratet. Bekommt der Vater trotzdem die zwei Wochen?* Ja, wenn er das Kind bei der Geburt
   oder innert sechs Monaten anerkennt und die übrigen Bedingungen erfüllt (EOG Art. 16i Abs. 1 Bst. a; ZGB Art. 260).
   Die sechs Monate für den Bezug laufen aber ab der Geburt, nicht ab der Anerkennung (EOG Art. 16j Abs. 1 und 2):
   wer spät anerkennt, hat weniger Zeit.
2. *Wer bekommt die Kinderzulage, wenn beide Eltern arbeiten?* Nur eine Person; die Reihenfolge steht im Gesetz
   (FamZG Art. 6, 7 Abs. 1). Arbeiten die Eltern in verschiedenen Kantonen und ist der gesetzliche Mindestansatz im
   Kanton der zweitberechtigten Person höher, erhält diese die Differenz (FamZG Art. 7 Abs. 2); für
   Nichterwerbstätige gibt es das nicht (Art. 19 Abs. 1).
3. *Endet die Mutterschaftsentschädigung, wenn ich früher wieder arbeite?* Ja, sie endet vorzeitig, wenn die
   Mutter die Erwerbstätigkeit wieder aufnimmt (EOG Art. 16d Abs. 3).
4. *Was gilt, wenn das Neugeborene lange im Spital bleibt?* Die Entschädigung kann sich um höchstens 56 Tage
   verlängern, wenn das Kind unmittelbar nach der Geburt mindestens zwei Wochen ununterbrochen im Spital ist und
   die Mutter nachweist, dass sie schon bei der Geburt wieder arbeiten wollte (EOG Art. 16c Abs. 3 Bst. a und b).
5. *Bekommen wir Familienzulagen, wenn niemand arbeitet?* Unter Umständen ja: bei tiefem steuerbarem Einkommen und
   ohne Ergänzungsleistungen (FamZG Art. 19 Abs. 2). Als nichterwerbstätig gilt auch, wer zwar arbeitet, aber
   das Mindesteinkommen nicht erreicht (Art. 19 Abs. 1^bis).

### Quellen (Liste unten auf der Seite)
Merkblätter 6.02, 6.04, 6.08, 6.11 und BSV-Übersichtsseiten (siehe (c)), wie `/arbeitslosigkeit/` je ein
Schlüssel in `seiten-inhalt.mjs`. Gesetzesartikel stehen im Text in Klammern.

### Weiterlesen
`/steuern/`, `/praemienverbilligung/`, `/krankenkasse/`, `/sozialhilfe/`, `/arbeitslosigkeit/` (Befreiung von der
Beitragszeit nach Trennung), `/ahv-pensionierung/` (Erziehungsgutschriften), `/kantonsatlas/`.

---

## (c) Quellen

Alle Gesetzesstellen am 30.11.2026 im Wortlaut der geltenden Fedlex-Fassung gelesen (Filestore-HTML, Anker
`art_<nr>`). Links in der Form, die die App schon verwendet.

| Aussage | Stelle | Link |
|---|---|---|
| Mutterschaft: Anspruch | EOG Art. 16b | https://www.fedlex.admin.ch/eli/cc/1952/1021_1046_1050/de#art_16_b |
| Mutterschaft: Beginn, 98 Tage, Spital +56 Tage | EOG Art. 16c | …/1952/1021_1046_1050/de#art_16_c |
| Mutterschaft: Ende, auch bei Wiederaufnahme der Arbeit | EOG Art. 16d | …#art_16_d |
| Taggeld 80 % | EOG Art. 16e | …#art_16_e |
| Höchstbetrag | EOG Art. 16f | …#art_16_f |
| anderer Elternteil: Anspruch | EOG Art. 16i | …#art_16_i |
| anderer Elternteil: sechs Monate | EOG Art. 16j | …#art_16_j |
| anderer Elternteil: höchstens 14 Taggelder | EOG Art. 16k | …#art_16_k |
| Adoption: Anspruch, unter vier Jahren | EOG Art. 16t | …#art_16_t |
| Adoption: Rahmenfrist ein Jahr | EOG Art. 16u | …#art_16_u |
| Adoption: 80 %, Höchstbetrag | EOG Art. 16w | …#art_16_w |
| arbeitslose Mütter | EOV Art. 29 | https://www.fedlex.admin.ch/eli/cc/2005/187/de#art_29 *(Link-Prüfer: zuerst stand 2005/115, das gibt es nicht)* |
| Mutterschaftsurlaub 14 Wochen | OR Art. 329f | https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de#art_329_f |
| Urlaub anderer Elternteil | OR Art. 329g | …/27/317_321_377/de#art_329_g |
| Kündigungsschutz 16 Wochen | OR Art. 336c Abs. 1 Bst. c | …#art_336_c |
| Arten, Dauer der Zulagen; Kantone dürfen mehr | FamZG Art. 3 | https://www.fedlex.admin.ch/eli/cc/2008/51/de#art_3 |
| Mindestansätze, Anpassung | FamZG Art. 5 | …/2008/51/de#art_5 |
| kein Doppelbezug | FamZG Art. 6 | …#art_6 |
| Reihenfolge, Differenzzahlung | FamZG Art. 7 | …#art_7 |
| Arbeitnehmende, Selbständige | FamZG Art. 13 | …#art_13 |
| Nichterwerbstätige, Einkommensgrenze, keine EL | FamZG Art. 19 | …#art_19 |
| Nachforderung fünf Jahre | ATSG Art. 24 | https://www.fedlex.admin.ch/eli/cc/2002/510/de#art_24 |
| Kind versichern, drei Monate | KVG Art. 3, 5 | https://www.fedlex.admin.ch/eli/cc/1995/1328_1328_1328/de#art_3 |
| Kindesverhältnis | ZGB Art. 252 | https://www.fedlex.admin.ch/eli/cc/24/233_245_233/de#art_252 |
| Anerkennung | ZGB Art. 260 | …#art_260 |
| Adoption: Voraussetzungen | ZGB Art. 264, 264a, 264b | …#art_264 |
| Bewilligung vor Aufnahme | AdoV Art. 4 | https://www.fedlex.admin.ch/eli/cc/2011/505/de#art_4 |
| Eheschutz: Unterhalt festlegen | ZGB Art. 176 | …#art_176 |
| Unterhaltspflicht der Eltern | ZGB Art. 276 | …#art_276 |
| Bemessung | ZGB Art. 285 | …#art_285 |
| Vertrag braucht Genehmigung | ZGB Art. 287 | …#art_287 |
| Anspruch des Kindes | ZGB Art. 289 | …#art_289 |
| Inkassohilfe | ZGB Art. 290 | …#art_290 |
| Bevorschussung kantonal | ZGB Art. 293 Abs. 2 | …#art_293 |
| Alimente versteuern / abziehen | DBG Art. 23 Bst. f, Art. 33 Abs. 1 Bst. c | https://www.fedlex.admin.ch/eli/cc/1991/1184_1184_1184/de#art_23 |
| Drittbetreuungsabzug | DBG Art. 33 Abs. 3 | …#art_33 |
| Kinderabzug | DBG Art. 35 Abs. 1 Bst. a | …#art_35 |

**Amtliche Übersichten (Quellen-Liste unten auf der Seite), am 30.11.2026 per curl geprüft:**

| Schlüssel (Vorschlag) | Adresse | Befund 30.11.2026 |
|---|---|---|
| `merkblatt602` | https://www.ahv-iv.ch/p/6.02.d | 200, PDF «6.02 Mutterschaftsentschädigung (MSE)», Stand 1.1.2025 |
| `merkblatt604` | https://www.ahv-iv.ch/p/6.04.d | 200, PDF «6.04 Entschädigung des andern Elternteils (EAE)», Stand 1.1.2024 |
| `merkblatt611` | https://www.ahv-iv.ch/p/6.11.d | 200, PDF «6.11 Adoptionsentschädigung (AdopE)», Stand 1.1.2025 |
| `merkblatt608` | https://www.ahv-iv.ch/p/6.08.d | 200, PDF «6.08 Familienzulagen», Stand 1.1.2025 |
| `bsvFamilienzulagen` | https://www.bsv.admin.ch/de/familienzulagen | 200, Titel «Familienzulagen - Übersicht» |
| `bsvEo` | https://www.bsv.admin.ch/de/eo | 200, Titel «Erwerbsersatzordnung (EO) - Übersicht» |

Verworfen: `https://www.bsv.admin.ch/de/mutterschaftsentschaedigung` (404),
`https://www.bj.admin.ch/bj/de/home/gesellschaft/inkassohilfe.html` (404). ch.ch-Seiten lassen sich per curl
nicht prüfen (Seite wird erst im Browser gebaut, auch eine erfundene Adresse liefert 200); darum keine ch.ch-Quelle.
Merkblätter 6.02 und 6.08 stehen auf Stand 1.1.2025, 6.04 auf 1.1.2024: vor dem Bau prüfen, ob eine neuere
Fassung erschienen ist (die Kurzadresse `/p/…` zeigt immer die aktuelle).

*Link-Checker-Ergebnis:* siehe Abschnitt «Prüfungen» unten.

---

## (d) Knöpfe zwischen Seite und App, und was in `ErklaerseiteLink.jsx` dazukäme

**Nur beschrieben, nicht geändert** (die Dateien gehören allen Erklärseiten-Sitzungen).

Von der Seite in die App (`scripts/build-seiten.mjs`, `WERKZEUG_IN_DER_APP`):
```js
familie: 'eo',   // «Beispiel ansehen» → EO-Rechner (der einzige Rechner der fünf; die übrigen sind Abläufe)
```
Im Text der Teile 1, 4 und 5 je ein Weg in den Ablauf (`kind`, `adoption`, `trennung`), wie bei
`/arbeitslosigkeit/` über `wege`.

Von der App zur Seite (`src/components/ErklaerseiteLink.jsx`):
```js
// ERKLAERSEITE: Textlink «Zum Verstehen» unter dem Werkzeug
eo: '/familie/',
kind: '/familie/',
adoption: '/familie/',
trennung: '/familie/#unterhalt',   // Anker auf Teil 5; heirat bekommt keinen Eintrag (nicht im Zuschnitt)

// ZUM_VERSTEHEN.basis: heute nur Karten, neu auch die Seite
basis: { seiten: [['/familie/', 'Kinder und Geld']], karten: [/* unverändert: kinderzulage, kita */ [ATLAS + 'alimente', 'Alimentenbevorschussung']] },
```
Zu prüfen beim Bau: ob `ErklaerseiteLink` auf Ablauf-Seiten (`kind`, `adoption`, `trennung`) überhaupt gerendert
wird oder nur auf Werkzeugen; die Abläufe zeigen heute Karten über `VerstehenImWerkzeug karte=…`, nicht über
`view`. Gegebenenfalls braucht es dort statt `ERKLAERSEITE` den Weg über `MehrDazu` (`MEHR_DAZU.familie`).

Ausserdem beim Bau (ebenfalls fremde Dateien, nur beschreiben): `BetaGate.jsx` `ERKLAERSEITEN` (Liste der
deutschen Seiten), `public/sitemap.xml`, Wächter `appZurErklaerseite.test.js` und `erklaerseiteZumWerkzeug.test.js`.

---

## (e) Atlas-Karten im Bereich

Ziel mindestens drei. Vorhanden und passend, alle drei:

| Karte | Anker | passt zu Teil | heute in der App |
|---|---|---|---|
| Kinderzulage | `/kantonsatlas/#karte-kinderzulage` | 2 | `kind` Schritt 3, `ZUM_VERSTEHEN.basis` |
| Abzug für Kinderbetreuung | `/kantonsatlas/#karte-kita` | 3 | `kind` Schritt 4, `ZUM_VERSTEHEN.basis` |
| Alimentenbevorschussung | `/kantonsatlas/#karte-alimente` | 5 | `trennung` Schritt 3, **fehlt** in `ZUM_VERSTEHEN.basis` |

Lücke: Die Alimente-Karte erscheint im Ablauf, aber nicht unter «Auf der Karte» am Kapitelende (siehe (d)).
Mögliche vierte Karte, nicht vorhanden: «Geburts- und Adoptionszulagen je Kanton» (FamZG Art. 3 Abs. 2 erlaubt
sie; die BSV-Tabelle «Arten und Ansätze der Familienzulagen 2026», die der Atlas schon nutzt, führt sie auf).
Nur Vorschlag, eigene Entscheidung (offene Frage 4).

---

## (f) Überschneidungen mit bestehenden Seiten

Gemessen per Volltextsuche in `public/*/index.html` am 30.11.2026:

| Thema | steht schon auf | Umgang |
|---|---|---|
| Kinder- und Betreuungsabzüge | `/steuern/` (nur erwähnt) | hier ein Satz mit Artikel, Weiterlesen `/steuern/` |
| Prämienverbilligung Kinder 80 % | `/praemienverbilligung/` | nicht wiederholen, nur verweisen |
| Mutterschaft ohne Spitaltagesbeitrag | `/krankenkasse/` | nicht wiederholen |
| Erziehungsgutschriften | `/ahv-pensionierung/` | nicht wiederholen, Weiterlesen |
| Befreiung von der Beitragszeit nach Trennung | `/arbeitslosigkeit/` (AVIG Art. 14) | nicht wiederholen, Weiterlesen |
| Kinderzulage, EO, Alimente | nirgends | **neu, Kern dieser Seite** |

Keine Seite erklärt bisher Familienzulagen, Erwerbsersatz oder Unterhalt. Die Seite füllt also eine echte Lücke
und doppelt wenig.

Abgrenzung zu den Geschwister-Sitzungen: «Vorsorge: die drei Säulen» könnte Vorsorgeausgleich bei Scheidung
aufgreifen; das bleibt hier draussen.

---

## (g) Offene Fragen an Stebler Studios

1. ~~**Zuschnitt:** eng «Kinder und Geld» (Vorschlag) oder breit «Familie und Geld» mit Heirat und Scheidung?~~
   **Entschieden 06.12.2026, Stebler Studios: eng** («ok ja dann eng»), also «Kinder und Geld» ohne Heirat; von
   der Trennung nur der Teil Kinder und Unterhalt. «Heiraten und Trennen» (Name, gemeinsame Steuer, Eheschutz,
   Splitting, Vorsorgeausgleich) ist ein möglicher späterer Kandidat; ob er auf die Liste kommt, ist nicht
   entschieden.
Entschieden am 07.12.2026 von Stebler Studios im Auswahl-Dialog (ihre Antworten in Anführungszeichen):

2. **Adresse: `/familie/`** («/familie/ (Empfohlen)»). Wird nie mehr verschoben.
3. **Adoption: eigener Teil 4** («Eigener Teil (Empfohlen)»), wie in (b) beschrieben.
4. **Vierte Karte «Geburts- und Adoptionszulagen je Kanton»: ja, mit bauen** («Ja, mit bauen»). Folgen für den
   Bau: neue Karte in `scripts/seiten/kantonsatlas.mjs` (Datei des Atlas, nicht der übrigen Erklärseiten), Daten aus
   der BSV-Tabelle «Arten und Ansätze der Familienzulagen 2026», die der Atlas für die Kinderzulage schon nutzt;
   Kantone ohne solche Zulage als «keine» zeigen, nicht als Lücke. Eigene Fach- und Datenprüfung. Danach
   `KARTEN_NAME` und `ZUM_VERSTEHEN.basis` um die Karte ergänzen (nur beschreiben, siehe (d)); in Teil 2 der Seite
   als Weg. Die Seite wird dadurch später fertig.
5. **Zahlen: auch die Mindestzulagen, mit Termin** (eigene Antwort: «auch mindestzulagen und termin mit
   eintragen»). Umsetzung:
   - Feste Werte aus dem Gesetz stehen im Text: 14 Wochen, 2 Wochen, 98 Tage, 80 Prozent, 3 Monate, 6 Monate
     (gleiche Linie wie bei «Krank oder verunfallt», Entscheid 06.12.2026).
   - Dazu in Teil 2 die Bundes-Mindestansätze mit Datum: **Kinderzulage mindestens 215 Franken, Ausbildungszulage
     mindestens 268 Franken im Monat, gültig seit 1. Januar 2025** (FamZG Art. 5 Abs. 1 und 2; Verordnung vom
     28. August 2024, AS 2024 493). Mit dem Satz, dass die Kantone mehr zahlen dürfen und die Karte die
     Kantonswerte zeigt.
   - **Termin zum Nachführen:** Der Bundesrat passt die Ansätze zusammen mit den AHV-Renten an, wenn die Teuerung
     seit der letzten Festsetzung mindestens 5 Punkte beträgt (FamZG Art. 5 Abs. 3). Prüfen bei jeder
     AHV-Rentenanpassung, nächste auf den 1. Januar 2027: vor dem Jahreswechsel in Fedlex nachsehen, ob Art. 5 neue
     Beträge hat. Die Werte sollen beim Bau aus einer Stelle kommen (wie `MAX_TAGGELD` in `src/data/eoRechner.js`),
     nicht doppelt im Text stehen.
   - Den Höchstbetrag des EO-Taggelds (220 Franken, EOG Art. 16f) nennen wir trotzdem nicht im Text; ihn zeigt der
     Rechner. *Offen, beim Bau kurz nachfragen:* falls «termin mit eintragen» auch diesen Betrag meinte.
6. **Sprachen: zuerst nur Deutsch** («Zuerst nur Deutsch (Empfohlen)»), wie die übrigen Erklärseiten.

---

## Prüfungen · 30.11.2026

**swiss-precision-pruefer** (Wortlaut der Fedlex-Fassungen oben, Absätze an den `<sup>`-Marken abgezählt):
kein Blocker. Vier Stellen waren zu korrigieren, alle oben eingearbeitet:
- OR Art. 336c: Kündigungsschutz gilt erst **nach der Probezeit** (fehlte).
- DBG Art. 23 Bst. f / 33 Abs. 1 Bst. c: nur Alimente für **minderjährige** Kinder unter elterlicher Sorge
  (war zu breit).
- FamZG Art. 3: Ausbildungszulage **längstens bis 25** (fehlte).
- FamZG Art. 13 Abs. 3 / Art. 19 Abs. 1^bis: **Mindesteinkommen**, sonst gilt man als nichterwerbstätig
  (fehlte); Auszahlung über den Arbeitgeber steht in Art. 15 Abs. 2, nicht in Art. 13.

Präzisiert, ebenfalls eingearbeitet: Ehefrau der Mutter nur bei Samenspende nach FMedG (ZGB Art. 255a);
gemeinsame Adoption nur für Ehepaare (ZGB Art. 264a, 264c); EOG Art. 16t **Abs. 5** (Stiefkind), Art. 16v Abs. 2
und OR Art. 329j ergänzt; FAQ 1 (sechs Monate ab Geburt), FAQ 2 (Differenzzahlung genau), FAQ 4 (Bedingungen);
KVG Art. 5 (Zuschlag nur bei nicht entschuldbarer Verspätung, Abs. 2^bis Eltern).

Alles Übrige korrekt bestätigt (EOG 16b–16f, 16i–16k, 16u, 16w; FamZG 5, 6, 7, 19 Abs. 2; KVG 3; DBG 33 Abs. 3,
35; ZGB 176, 252, 260, 264–264b, 276, 285, 287, 289, 290, 293).

**Nicht im Wortlaut geprüft** (Text lag dem Prüfer nicht vor): EOV Art. 29, ATSG Art. 24, AdoV Art. 4 — decken
sich mit den fachgeprüften App-Texten; der Link-Prüfer hat Titel und Artikelüberschrift bestätigt. Ebenso offen:
die Aussage «formlose Abmachung reicht für Inkassohilfe/Bevorschussung nicht» (Teil 5), gilt auch für die App.

**link-checker:** alle 6 Amtsquellen 200 und zum Thema passend. Ein Fehler gefunden und behoben: EOV hat die ELI
`2005/187`, nicht `2005/115`. ATSG `2002/510#art_24` («Erlöschen des Anspruchs», fünf Jahre) und AdoV
`2011/505#art_4` («Bewilligungspflicht») bestätigt. Die übrigen Fedlex-Anker (EOG, FamZG, ZGB, OR, KVG, DBG)
habe ich beim Lesen der Artikel selbst im Filestore-HTML gefunden.

**Nebenbefund für die App (nicht geändert):** `adoption.step5Text` zitiert für die Stiefkindadoption «EOG Art. 16t»
ohne Absatz; genau wäre Abs. 5.

Vor dem Bau nötig: voller Prüfdurchgang am fertigen Text (swiss-precision, rechts-, copy-, a11y-Prüfer), InkHV
lesen, Merkblätter auf neuere Fassung prüfen.

---

## Gebaut · 07.12.2026

Auf Stebler Studios' «Ja, bauen» (07.12.2026). Zwei weitere Entscheide aus dem Bau (Auswahl-Dialog 07.12.2026):
**«Mit Betrag und Prüftermin»** für die Mindestzulagen (eng begrenzte Ausnahme von der Zahlen-Regel) und
**«Ja, wie bisher»** für die Sprachen (Deutsch öffentlich, fr/it/en/rm gesperrt bis zur Gegenlesung; die Technik
verlangt jede Seite in allen fünf Sprachen).

- **Seite** `/familie/`, Eintrag am Ende von `SEITEN` in `scripts/seiten-inhalt.mjs`, fünf Teile, fünf Fragen,
  vier Merkblätter als Quellen (6.02, 6.04, 6.11, 6.08; per curl 07.12.2026). Übersetzungen in
  `scripts/seiten/{fr,it,en,rm}.mjs`, ohne Beträge, noindex.
- **Beträge:** neues Feld `betraege { stand, pruefenBis, texte }`. Nur die zwei Textstellen «mindestens 215 Franken»
  und «mindestens 268 Franken» und die Zeile «Stand der Beträge: …» sind von der Zahlen-Regel ausgenommen.
  **Prüftermin 15.12.2027**: danach wird `oeffentlicheSeiten.test.js` rot (echte Uhr). Die Frage, ob der Bund
  die Ansätze auf 1.1.2027 anpasst, ist am 07.12.2026 schon geprüft: Fedlex führt keine FamZG-Fassung nach dem
  1.1.2026, die Beträge gelten weiter. Darum ein Jahr statt 15.12.2026.
- **Hinweis oben/unten:** Deutsch mit eigenem Text («Beträge nur, wo das Bundesrecht einen Mindestbetrag
  festlegt, mit Stand»), Übersetzungen mit dem Bundesrechts-Hinweis (sie nennen Bundesfristen, keine Beträge).
- **Atlas-Karte** «Geburts- und Adoptionszulage» (`#karte-geburt`, `scripts/seiten/kantonsatlas.mjs`), Form wie
  der Mindestlohn: mit/ohne, Beträge in der Tabelle. Daten: BSV «Arten und Ansätze der Familienzulagen 2026»,
  Tabelle 1 und Fussnoten. Brille «Person». Der Atlas zählt jetzt dreizehn Karten.
- **App:** Rückweg zur Seite im EO-Rechner und in den Abläufen Kind, Adoption, Trennung (`ERKLAERSEITE`,
  Trennung mit `#unterhalt`); Kapitel Persönliche Basis zeigt unter «Zum Verstehen» die Seite und neu die Karten
  Geburts-/Adoptionszulage und Alimente. Beta-Tor-Liste und Fussliste der Vorstellungsseite ergänzt.
- **Nicht gebaut:** die neue Karte klappt nicht direkt in der App auf (`VerstehenImWerkzeug`/`KARTEN_NAME`):
  dafür bräuchte `src/data/kantonskarten.js` die Daten; im Kapitel steht nur der Link.

**Fachprüfung am fertigen Text (swiss-precision-pruefer, 07.12.2026):** kein Blocker. Eingearbeitet: Genf zahlt
den zweiten Ansatz ab dem dritten Kind, nicht bei Mehrlingen (war falsch auf der Karte); Legende ohne «für
Arbeitnehmende», dafür FamZG Art. 3 Abs. 3 (keine Adoptionszulage beim Stiefkind); Drittbetreuungsabzug nur für
Kinder unter 14, bei Erwerb/Ausbildung, gleicher Haushalt; Alimente-Steuer nach elterlicher Sorge statt Wohnort;
«meist abhängig von Einkommen und Vermögen» gestrichen (nicht belegt), Verweis auf den Atlas; Vater «innert sechs
Monaten»; gemeinsame Adoption nur ein Anspruch. EOV Art. 29, ATSG Art. 24 und AdoV Art. 4 jetzt am Wortlaut
bestätigt. Vereinfacht gelassen: Ausbildungszulage kann schon ab 15 beginnen.

**Offen für die Gegenlesung der Übersetzungen (rm):** eigene Prägungen ohne Vorbild in `src/i18n/rm.js`
(congedi da maternitad/d’adopziun, donaziun da sperma, lescha davart la medischina da reproducziun, autoritad
centrala per l’adopziun, canorta, famiglia da di, supplement da premia).
