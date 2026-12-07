# Quellen-Logik für Maloja Plana · Vorschlag

**Stand:** 07.12.2026 · **Zustand:** Vorschlag, noch nicht entschieden, nichts im Code umgesetzt.
**Anlass:** Entscheid G3 im Konzept Vorsorgeauftrag (Zweig `claude/erklaer-vorsorgeauftrag-b5d7ca`,
`docs/entscheide/erklaerseite-vorsorgeauftrag-2026-12.md`, Commit `aa42a4935`). Stebler Studios am 07.12.2026, wörtlich:
«ich denke das wir generell über solche quellen reden sollten und diese beachten aber vlt ein system oder eine logik
für sie aufbauen». Also kein Einzelentscheid für KOKES, sondern eine Regel für alle Quellen.

**Worum es geht, in einem Satz:** Für jede Art Quelle festlegen, wofür sie taugt und wie die Seite sagt, woher etwas
kommt. Damit muss nicht jede neue Quelle einzeln entschieden werden.

---

## 1 · Was heute gilt (Bestand, gezählt am 07.12.2026)

### Die heutigen Regeln

- **Im Code:** ein einziges Merkmal, `amtlich: true/false`, in den `quellen` von `scripts/seiten/krankenkasse.mjs`,
  `kantonsatlas.mjs`, `kantone-im-vergleich.mjs` und `politsystem.mjs`. Wirkung in `scripts/build-seiten.mjs:755`:
  `amtlich: false` bekommt das Etikett «keine Behörde», sonst nichts: alle Quellen stehen in **einer** Liste, nach
  Nummer sortiert (`build-seiten.mjs:738–739`). Einen eigenen Block «Weitere Quellen» gibt es im Bau **nicht**; der
  Kommentar in `krankenkasse.mjs:249`, der ihn verspricht, ist veraltet (Rechtsprüfung 07.12.2026). Dazu je Seite ein
  handgeschriebener `quellenHinweis` (`build-seiten.mjs:909`).
- **`scripts/seiten-inhalt.mjs`** (`QUELLEN`, 11 Einträge) hat **kein** `amtlich`-Feld. Die Datei sagt im Kopf nur
  «Geprüfte amtliche Quellen» (Zeile 51), führt aber auch den SKOS-Rechner.
- **`docs/sources/ipv-kantone-2026.md`**, Abschnitt «Regeln dieser Erhebung»: «Als Beleg zählen nur amtliche Quellen
  … Keine Vergleichsportale, keine Zeitungen, keine KI-Zusammenfassungen.»
- **`docs/sources/sozialhilfe-kantone-2026.md`**, gleicher Abschnitt: nur amtliche Quellen; «SKOS-Seiten nur als
  Hinweis, nie als Beleg für kantonales Recht» und «Die SKOS empfiehlt nur.»
- **Atlas-Faustregel** (Konzept Vorsorgeauftrag, Abschnitt (e)): Karten «nur mit amtlicher Datenquelle».

### Die Zählung

Gezählt mit einem Skript, das die vier Seiten-Dateien und `seiten-inhalt.mjs` lädt und jeden Eintrag in `quellen`
bzw. `QUELLEN` ausgibt. Einträge, die auf mehreren Seiten stehen (z. B. `praemienKantone`), zählen je Seite.
Die Alimente-Quellen im Atlas sind einzeln mitgezählt: 26 erzeugte Einträge (25 Kantone, dazu LexFind für die Waadt).

| Datei | Einträge | heute `amtlich: true` | heute `false` | ohne Feld |
|---|---:|---:|---:|---:|
| `krankenkasse.mjs` | 24 | 20 | 4 | – |
| `kantonsatlas.mjs` | 52 | 49 | 3 | – |
| `kantone-im-vergleich.mjs` | 16 | 16 | 0 | – |
| `politsystem.mjs` | 13 | 11 | 2 | – |
| `seiten-inhalt.mjs` | 11 | – | – | 11 |
| **zusammen** | **116** | **96** | **9** | **11** |

**Eingeordnet nach Art** (Vorschlag aus Abschnitt 2, angewendet auf den Bestand):

| Art | Einträge | Beispiele |
|---|---:|---|
| Bund, Bundesamt, Bundesrecht | 73 | BAG, BFS, ESTV, BSV, SECO, Fedlex, Bundesrat, Preisüberwachung, Obsan, Informationsstelle AHV/IV |
| Kanton (inkl. kantonales Recht) | 32 | 25× Alimente-Erlass, 5× Mindestlohn (GE, NE, BS, JU, TI), Elternurlaub GE, IPV ZH |
| Stelle mit gesetzlichem Auftrag (andere Rechtsform) | 1 | Gemeinsame Einrichtung KVG (Risikoausgleich) |
| Interkantonale Konferenz | 0 | (nur als Mitherausgeberin: Schweizerische Steuerkonferenz bei den ESTV-Kantonsblättern) |
| Fachverband | 1 | SKOS-Rechner (`seiten-inhalt.mjs`) |
| Stiftung | 0 | (Swisstransplant erst im Konzept Vorsorgeauftrag) |
| Branchenverband | 1 | Interpharma |
| Studie, Hochschule, Nachschlagewerk | 5 | ZHAW 2007, INFRAS/WIG 2020, BFH, 2× Historisches Lexikon der Schweiz |
| Medien, Sammlung, Werkzeug | 3 | Keystone-ATS (Genf), LexFind (Alimente VD), swiss-maps (Kartengrundlage) |
| **zusammen** | **116** | |

→ **106 von 116** gehören zur obersten Stufe, **6** zur dritten, **4** zur vierten, **0** zur zweiten.

**Grenzfälle in der Zeile «Bund»** (Fachprüfung 07.12.2026): Das Obsan wird von Bund und Kantonen gemeinsam getragen,
die Informationsstelle AHV/IV gehört zu den Durchführungsstellen (Ausgleichskassen), die Schweizerische Steuerkonferenz
vereinigt Steuerbehörden von Bund und Kantonen. Alle drei nicht an einer Quelle geprüft. Sauberer wäre `auftrag`
(Abschnitt 2); an der Stufe 1 ändert das nichts, darum ist die Zählung oben so belassen.

### Wo heute schon nicht-amtliche Quellen tragen

| Seite | Quelle | Was sie trägt | Wie heute gekennzeichnet |
|---|---|---|---|
| `/krankenkasse/` | INFRAS/WIG (ZHAW) im Auftrag des BAG, 2020 | **eine Zahl:** 16 bis 19 % vermeidbare Kosten, 7 bis 8 Mia. Fr. (2016) | im Satz «Eine Studie im Auftrag des BAG schätzte»; Etikett «keine Behörde»; im `quellenHinweis` genannt |
| `/krankenkasse/` | Interpharma, 2023 | **eine Zahl als Gegenstimme:** Generika knapp doppelt so teuer, neben der Zahl des Preisüberwachers (2,4-mal) | im Satz «mit anderer Methode»; `quellenHinweis`: «Interpharma und santésuisse vertreten Branchen» |
| `/krankenkasse/` | BFH (Hochschule) | **eine Zahl:** Prämien von rund 4 auf rund 7 % des verfügbaren Einkommens | **nur** mit dem Etikett «keine Behörde» in der Liste — **der Satz sagt nicht, dass es eine Hochschule ist** (Befund, s. 5) |
| `/krankenkasse/` | ZHAW 2007 | Gründe für Kostenunterschiede | im Satz «Ältere Studien deuten darauf hin»; «ältere Quelle» |
| `/krankenkasse/` | Gemeinsame Einrichtung KVG | eine Zahl (Risikoausgleich 1,1 Mia. Fr.) | als `amtlich: true` — richtig, weil sie den Ausgleich im gesetzlichen Auftrag durchführt |
| `/sozialhilfe/` | SKOS-Rechner | Werkzeug-Link, keine Zahl auf der Seite | der Text sagt ausdrücklich: «Empfehlungen, nicht Gesetz» |
| `/kantonsatlas/` | Keystone-ATS auf parlament.ch | Ereignis (Genfer Elternurlaub, Parlament), dazu eine Rechtsaussage und eine Zahl (s. Abschnitt 2, Umstellung) | Etikett «keine Behörde» |
| `/kantonsatlas/` | LexFind | Alimente-Erlass Waadt | als Sammlung, `amtlich: false` (Rechtsprüfung 16.11.2026) |
| `/politsystem/` | Historisches Lexikon der Schweiz | Geschichte der Parteien (Zauberformel 1959, SVP 1971); dazu heute allein eine Rechtsaussage (s. Abschnitt 2, Umstellung) | Etikett «keine Behörde» |
| **App** | SKOS-Richtlinien | **Rechnen:** Grundbedarf, Freibeträge (`src/data/sozialhilfeRechner.js`) | Kommentar «nach SKOS-Richtlinien»; kantonale Werte in `docs/sources/skos-vermoegensfreibetrag-2026.md` gegen kantonales Recht geprüft |
| **App** | EDK (Stipendien-Konkordat) | Quellenzeile Stipendien (`src/i18n/de.js:7850`) | als Quelle neben SBFI und ch.ch |
| **App** | Schuldeninfo, Caritas, Pro Senectute, Swisstransplant u. a. | Anlaufstellen, Weiterlesen | ohne Kennzeichnung |

**Was die Zählung zeigt:**

1. Die Regel «nur amtlich» wird heute schon nicht wörtlich gelebt — aber **sinnvoll**: nicht-amtliche Quellen tragen
   Zahlen nur, wenn der Satz sagt, woher sie kommen, und meist neben einer amtlichen Zahl.
2. **«Amtlich» heisst im Code schon heute «mit Auftrag vom Staat», nicht «Bundesbehörde».** Die Gemeinsame
   Einrichtung KVG und das Obsan sind keine Bundesämter und stehen trotzdem richtig als `amtlich: true`.
3. Was fehlt, ist eine **Stufe dazwischen** für Stellen, die von den Kantonen getragen werden (KOKES, SODK, EDK).
   Das ist genau die Lücke, an der G3 hängen blieb.
4. Ein Ja/Nein-Merkmal reicht nicht: «keine Behörde» steht heute gleich bei einer Hochschule, einem Branchenverband
   und einer Nachrichtenagentur. Für Leserinnen und Leser ist das nicht dasselbe.

---

## 2 · Der Vorschlag: vier Stufen, sechs Grundsätze

### Sieben Grundsätze (in einfachen Worten)

1. **Was Gesetz ist, belegt nur das Gesetz.** Eine Rechtsaussage («das gilt», «das müssen Sie») braucht einen Erlass.
   Die Stelle, die ihn anwendet (Merkblatt, Wegleitung, Kreisschreiben), belegt nur, wie sie es handhabt — und der Satz
   sagt das («so handhabt es …»). Eine Empfehlung ist kein Gesetz, egal wie bekannt sie ist.
2. **Jede Quelle darf über sich selbst reden.** Die SKOS belegt, was die SKOS empfiehlt. Swisstransplant belegt, wo man
   ihre Spendekarte bestellt. Interpharma belegt, was Interpharma gerechnet hat. Über die Welt ausserhalb belegen
   sie nur so viel, wie ihre Stufe erlaubt.
3. **Der Auftrag zählt, nicht die Rechtsform.** Wer etwas im gesetzlichen Auftrag tut, gehört für genau diese Aufgabe
   zur obersten Stufe, auch als Stiftung oder Verein (Beispiel: Gemeinsame Einrichtung KVG; der Auftrag Risikoausgleich steht in Art. 17a Abs. 1 KVG, Art. 18 regelt nur
   die Gründung). Aufgaben, die ihr die Versicherer bloss freiwillig übertragen, sind kein gesetzlicher Auftrag. Ein
   Auftrag für eine Studie («im Auftrag des BAG») ist **kein** gesetzlicher Auftrag: die Studie bleibt eine Studie.
4. **Amtlich geht vor.** Gibt es für dieselbe Aussage eine amtliche Quelle, wird sie genommen. Eine andere Quelle
   kommt höchstens daneben, als zweite Sicht.
5. **Je weiter weg vom Amt, desto deutlicher steht es auf der Seite** — im Satz selbst, nicht nur unten in der Liste.
6. **Die Karte ist am strengsten.** Eine Kantonskarte sieht amtlich aus und lädt zum Vergleichen ein. Darum darf
   nicht jede Quelle eine Karte tragen, auch wenn sie Zahlen je Kanton hat.
7. **Jede Zahl trägt ihren Stand**, egal von welcher Stufe: Jahr oder Stichtag, im Satz oder direkt daneben.

### Die vier Stufen

| Stufe | Name | Wer dazugehört |
|---|---|---|
| **1** | **Amtlich** | Bund, Kanton, Gemeinde; Bundesrecht, kantonales Recht; Verträge zwischen Kantonen (Konkordate) für die Kantone, die beigetreten sind; Stellen mit gesetzlichem Auftrag, für diesen Auftrag |
| **2** | **Von den Kantonen gemeinsam** | Interkantonale Konferenzen (KOKES, SODK, EDK …), wenn sie **empfehlen oder zählen**, nicht wenn sie einen Vertrag verwalten. Ebenso eine Fachverbands-Empfehlung, die eine solche Konferenz verabschiedet hat (SKOS-Richtlinien, von der SODK genehmigt) |
| **3** | **Fachlich, aber nicht amtlich** | Fachverbände (SKOS, FMH), Stiftungen (Swisstransplant, Pro Senectute — ausser für einen belegten gesetzlichen Auftrag), Hochschulen und Studien (ZHAW, BFH, INFRAS), Nachschlagewerke (Historisches Lexikon) |
| **4** | **Mit eigenem Interesse oder nur Fundstelle** | Branchenverbände und Interessenvertretungen (Interpharma, santésuisse, Gewerkschaften, Arbeitgeber); Medien; Sammlungen und Werkzeuge (LexFind, swiss-maps) |

### Was jede Art darf

✅ ja · ⚠️ ja, aber nur mit Bedingung · ❌ nein

| Art | Stufe | Rechtsaussage | Zahl | Rechnen (App) | Kantonskarte | Weiterlesen, Anlaufstelle |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Bund, Bundesamt, Bundesrecht | 1 | ✅ | ✅ | ✅ | ✅ | ✅ |
| Kanton, Gemeinde | 1 | ✅ für den eigenen Kanton | ✅ | ✅ | ✅ (Karte aus 26 kantonalen Quellen: jede einzeln amtlich belegt) | ✅ |
| Interkantonaler Vertrag (Konkordat) | 1 | ✅ für die beigetretenen Kantone; ein persönlicher Anspruch wird über das kantonale Recht belegt | ✅ | ✅ | ✅ | ✅ |
| Stelle mit gesetzlichem Auftrag | 1 | ✅ nur zum Auftrag | ✅ nur zum Auftrag | ✅ nur zum Auftrag | ✅ nur zum Auftrag | ✅ |
| Interkantonale Konferenz (Empfehlung, Statistik) | 2 | ❌ nur «die Konferenz empfiehlt» | ⚠️ «laut …», mit Stand | ⚠️ nur als Schätzung, mit Satz «nach Empfehlung von …, Ihr Kanton kann abweichen» | ⚠️ nur mit allen Kartenbedingungen (unten) | ✅ |
| Fachverband | 3 | ❌ nur «der Verband empfiehlt» | ⚠️ nur über die eigene Empfehlung | ⚠️ wie Stufe 2 | ❌ | ✅ |
| Stiftung | 3 | ❌ | ⚠️ nur über die eigene Tätigkeit | ❌ | ❌ | ✅ |
| Studie, Hochschule, Nachschlagewerk | 3 | ❌ | ⚠️ «eine Studie von … schätzt», mit Jahr und Auftraggeber | ❌ | ❌ | ✅ |
| Branchenverband, Interessenvertretung | 4 | ❌ | ⚠️ nur als zweite Sicht neben einer Zahl der Stufe 1 | ❌ | ❌ | ✅ |
| Medien | 4 | ❌ | ❌ (Ausnahme: ein Ereignis, für das es noch keine amtliche Mitteilung gibt — befristet, bis sie da ist) | ❌ | ❌ | ✅ |
| Sammlung, Werkzeug | 4 | ❌ (der Erlass belegt, nicht die Sammlung) | ❌ | ❌ | ❌ (als Kartengrundlage aus amtlichen Daten erlaubt, mit Nennung) | ✅ |

**Noch nicht eingeordnet — von der Rechtsprüfung genannt, vor dem Entscheid zu ergänzen** (Vorschlag in Klammern):
- Gerichtsentscheide (Stufe 1, aber nur «das Gericht hat im Fall … entschieden», mit Nummer und Datum, nicht verallgemeinern).
- Botschaften des Bundesrats im Bundesblatt (amtlich, aber kein geltendes Recht: «laut Botschaft»).
- Vernehmlassungen, Beschlüsse vor Inkrafttreten (Pflicht-Hinweis «Vorschlag» bzw. «beschlossen, noch nicht in Kraft»).
- Abstimmungserläuterungen des Bundesrats.
- Weisungen, Kreisschreiben, Merkblätter (Stufe 1 für die Praxis der Stelle, nicht für das Recht; Grundsatz 1).
- Interkantonale Organe, die selbst Recht setzen (Art. 48 Abs. 4 BV; Stufe 1, nicht 2).
- Direktorenkonferenzen der Regierungen (KdK, GDK, SODK, FDK) neben den Fachkonferenzen (beide Stufe 2).
- Staatsverträge (SR 0.x; Stufe 1). Internationale Organisationen (OECD, WHO; Vorschlag Stufe 3).
- Öffentlich-rechtliche Anstalten und Durchführer mit eigenem Geschäftsinteresse (Suva, Krankenversicherer; Stufe 1 nur zum Auftrag).
- Beratungsstellen mit Leistungsvertrag des Bundes (Pro Senectute; nicht geprüft).
- Parteien und Abstimmungskomitees (Stufe 4, Interessenvertretung).

**Rechtsaussage** heisst: «das gilt», «Sie haben Anspruch», «die Frist ist …». **Zahl** heisst: jeder Betrag,
Anteil, jede Anzahl. **Rechnen** heisst: eine Zahl der Quelle wird in der App auf den eigenen Fall angewendet.
**Weiterlesen** heisst: Link ohne eigene Aussage auf der Seite.

**SKOS genau eingeordnet:** Die SKOS selbst ist ein Fachverband (Stufe 3). Ihre Richtlinien werden von der SODK
genehmigt (`src/data/sozialhilfeRechner.js:2`) und sind damit Stufe 2. Verbindlich werden sie erst, soweit ein Kanton
sie in sein Recht oder seine Praxis übernimmt — eine Rechtsaussage bleibt darum auch auf Stufe 2 ausgeschlossen. Der
App-Rechner ist gedeckt, weil sein Ergebnis als Schätzung gekennzeichnet ist (`sozialhilfeRechner.js:222–228`).

### Je ein Beispiel aus Maloja

| Stufe | Beispiel | Warum es so eingeordnet ist |
|---|---|---|
| 1 | `/kantone-im-vergleich/`: Arbeitslosenquote je Kanton vom SECO | Bundesamt, eigene Statistik |
| 1 | `/kantonsatlas/`: Mindestlohn Basel-Stadt aus dem Merkblatt des Kantons | kantonales Recht, kantonale Stelle |
| 1 | `/krankenkasse/`: Risikoausgleich 1,1 Mia. Fr. von der Gemeinsamen Einrichtung KVG | Stiftung, aber mit gesetzlichem Auftrag genau für diese Zahl |
| 2 | (heute keines; Prüffall KOKES, Abschnitt 4) | |
| 3 | `/sozialhilfe/`: «Die SKOS-Richtlinien sind Empfehlungen, nicht Gesetz», mit Link zum SKOS-Rechner | Fachverband redet über sich selbst; das Recht belegt der Kanton |
| 3 | `/krankenkasse/`: «Eine Studie im Auftrag des BAG schätzte, dass 16 bis 19 % der Kosten vermeidbar wären» | Studienzahl, im Satz als Studie benannt, mit Jahr und Auftraggeber |
| 4 | `/krankenkasse/`: «Ein Vergleich von santésuisse und Interpharma … kommt mit anderer Methode auf knapp das Doppelte» | Branchenzahl, nur neben der Zahl des Preisüberwachers |

### Kartenbedingungen für jede Karte (auch Stufe 1)

Auch eine BFS-Karte kann in die Irre führen. Darum gilt für **jede** Kantonskarte:

- **Zähler und Nenner passen zusammen:** Der Nenner ist amtlich (z. B. BFS, ständige Wohnbevölkerung), mit gleichem
  Stichtag und gleicher Abgrenzung wie der Zähler («Erwachsene» = ab 18).
- **Wer die Quote rechnet, liegt offen.** Rechnet Maloja selbst, steht die Rechnung in `eigeneRechnungen`.
- **Ein Stichtag für alle Kantone**; Bestand (an einem Tag) und Zugang (übers Jahr) werden nicht vermischt.
- **Vergleiche über Jahre nur bei gleicher Zählweise.**
- **Kleine Kantone, kleine Zahlen:** Zufallsschwankungen bedenken; wo nötig im Hinweis sagen.
- **Zählt ein Kanton wesentlich anders**, wird er gekennzeichnet (schraffiert) oder ausgenommen — eine Fussnote allein reicht nicht.
- **Prüfdatum** (`pruefenBis`) je Karte.
- **Weiterverwendung der Daten erlaubt** (Rechtsprüfung).

### Zusätzliche Kartenbedingungen für Stufe 2

Eine Kantonskarte aus einer Quelle der Stufe 2 ist erlaubt, **wenn zusätzlich alle sechs Punkte zutreffen:**

1. **Es gibt keine amtliche Quelle** (Stufe 1) für dieselbe Zahl.
2. **Die Zahlen stammen von kantonalen Behörden** und die Konferenz trägt sie nur zusammen (keine eigene Schätzung).
3. **Die Konferenz nennt selbst, wie gezählt wird und wo es Lücken gibt.** Was sie als Vorbehalt nennt, kommt in den
   Pflicht-Hinweis.
4. **Fehlende Kantone bleiben sichtbar:** grau, «keine Angabe». Ein Schweizer Wert ohne einen Kanton wird so benannt.
5. **Der Pflicht-Hinweis steht wörtlich unter der Karte**, und die Legende trägt ein kurzes Kennzeichen (Vorschlag:
   «Quelle: Konferenz der Kantone, keine Behörde»).
6. **Neutraler Titel, keine Wertung:** «mehr» heisst nicht «schlechter». Wo eine Zahl als Urteil über die Arbeit einer
   Behörde gelesen werden könnte, sagt der Hinweis ausdrücklich, dass sie das nicht ist.

Dazu, wie bei jeder Karte heute: `rechts-pruefer` und `swiss-precision-pruefer` vor dem Bau.
Ob danach noch ein Ja von Stebler Studios je Karte nötig ist, ist offene Frage F2.

Für Stufe 3 und 4 **keine** Karte. Begründung: Eine Karte aus einer Studie oder von einem Verband wirkt wie eine
amtliche Statistik, ohne eine zu sein — und der Kartentitel lässt keinen Platz für «laut einer Studie».

### Pflicht-Hinweise je Art

Kurz und gleich gebaut, damit sie wiedererkennbar sind. Der Name der Quelle wird eingesetzt.

| Art | Etikett in der Liste (ersetzt «keine Behörde») | Pflicht-Satz (in `quellenHinweis`, aus der Art erzeugt) | im Text selbst |
|---|---|---|---|
| Stufe 1 | – | – (heutiger Satz «… keine Verbindung, keine Billigung» bleibt für alle) | – |
| Konkordat | – | «Die beigetretenen Kantone haben sich zu diesen Regeln verpflichtet. Was Ihnen zusteht, regelt Ihr Kanton.» Fundstelle ist der Vertragstext, mit Beitrittsliste und Datum. Beim Einordnen prüfen, ob der Bund den Vertrag allgemeinverbindlich erklärt hat (Art. 48a BV, Wortlaut nicht nachgelesen) | wo nicht alle beigetreten sind: welche fehlen |
| Interkantonale Konferenz | «Konferenz der Kantone» | bei Zahlen: «{Name} ist eine Konferenz der Kantone, keine Behörde. Ihre Zahlen sind keine Bundesstatistik.» · bei Empfehlungen: «{Name} ist eine Konferenz der Kantone, keine Behörde. Ihre Empfehlungen sind von sich aus nicht verbindlich.» | «laut {Name}» |
| Fachverband | «Fachverband» | «{Name} ist ein Fachverband. Seine Empfehlungen sind von sich aus nicht verbindlich; verbindlich werden sie, soweit Bund oder Kanton sie übernehmen.» | «{Name} empfiehlt» |
| Stiftung | «Stiftung» | «{Name} ist eine Stiftung, keine Behörde.» | – |
| Studie, Hochschule | «Studie» | «Die Studie von {Name} ({Jahr}) ist eine Schätzung, keine amtliche Zahl.» + Auftraggeber, wenn es einen gibt | «eine Studie von … schätzt» |
| Nachschlagewerk | «Nachschlagewerk» | – | – |
| Branchenverband | «Branchenverband» | «{Name} vertritt die Interessen von {wem}.» (alle Mitherausgeber nennen, z. B. Interpharma *und* santésuisse). {wem} **nur aus der Selbstbeschreibung** des Verbands, mit Fundstelle im Feld `vertritt` — sonst Gefahr einer unrichtigen Äusserung über Dritte (UWG Art. 3 Abs. 1 Bst. a). Gleicher Satz für Gewerkschaften, Arbeitgeber, Konsumentenorganisationen, Parteien | «laut {Name}» und daneben die amtliche Zahl |
| Medien | «Medienbericht» | – | «gemäss Bericht von …», mit Datum |
| Sammlung, Werkzeug | «Sammlung» bzw. «Werkzeug» | «{Name} ist eine Sammlung, nicht die amtliche Veröffentlichung.» | – |

**Ältere Quelle:** Ist eine Zahl der Stufe 3 oder 4 älter als fünf Jahre (Stand, nicht Erscheinen), steht «ältere
Quelle» dabei. So macht es `/krankenkasse/` heute schon (ZHAW 2007). Folge: auch INFRAS (Daten 2016) bekäme den
Hinweis. Ausnahme: historische Tatsachen (Historisches Lexikon, «Zauberformel 1959») werden durch Alter nicht falsch.

### Wie es im Code markiert würde (nur beschrieben, nicht gebaut)

Statt `amtlich: true/false` ein Feld **`art`** mit festen Werten. Die Stufe folgt aus der Art, nie von Hand.

```js
// Vorschlag, nicht umgesetzt
{ key: 'kokes', art: 'konferenz', herausgeber: 'Konferenz für Kindes- und Erwachsenenschutz (KOKES)', … }
{ key: 'kvgorg', art: 'auftrag', auftrag: 'Risikoausgleich, Art. 16 und 17a Abs. 1 KVG', herausgeber: 'Gemeinsame Einrichtung KVG', … }
{ key: 'infras', art: 'studie', jahr: 2020, auftraggeber: 'BAG', … }
{ key: 'interpharma', art: 'branche', vertritt: 'die forschende Pharmaindustrie', neben: 'preisueberwacher', … }
```

| `art` | Stufe |
|---|:-:|
| `bund`, `kanton`, `gemeinde`, `konkordat`, `auftrag` | 1 |
| `konferenz` | 2 |
| `fachverband`, `stiftung`, `studie`, `nachschlagewerk` | 3 |
| `branche`, `medien`, `sammlung` | 4 |

Prüfungen, die der Bau übernehmen könnte (heute macht das nur das Auge):

- Ein Eintrag ohne gültige `art` bricht den Bau ab.
- Eine Atlas-Karte mit einer Quelle der Stufe 3 oder 4 bricht ab; Stufe 2 nur mit Feld `kartenHinweis` (wörtlicher
  Pflicht-Hinweis). Ausdrücklich ausgenommen: die Kartengrundlage (`swissmaps`, Aufbereitung der BFS-Grenzen), die
  bei jeder Karte steht.
- `studie` ohne `jahr` bricht ab. `branche` ohne `neben` (Schlüssel der amtlichen Zahl daneben) bricht ab.
- Etikett und Pflicht-Satz werden aus `art` erzeugt. Der handgeschriebene Teil von `quellenHinweis` bleibt für das,
  was nur diese Seite betrifft.
- `amtlich` wird für Übergangszeit aus `art` abgeleitet (Stufe 1 = `true`), damit `build-seiten.mjs:755` weiter geht.
  Die Quellenliste könnte neu nach Stufe gegliedert werden (heute eine Liste, nach Nummer sortiert).
- `QUELLEN` in `seiten-inhalt.mjs` bekommt ebenfalls `art` (heute ohne Feld). Kopfkommentar Zeile 51 anpassen.
- Die App (`src/`) hat kein Quellen-Feld; dort gilt die Logik als Regel für Texte und Kommentare, ohne Bau-Prüfung.

**Umstellung des Bestands** wäre klein: 116 Einträge, davon ändern sich Etiketten bei 10 (die 9 heutigen `false`
plus der SKOS-Rechner). **Vier Einträge müssten nachgebessert werden**, sonst bricht der Bau ab oder die Seite
verstösst gegen die Tabelle (Fach- und Rechtsprüfung 07.12.2026, korrigiert gegenüber dem ersten Stand «kein Eintrag
gesperrt»):

1. **Alimente Waadt** (`kantonsatlas.mjs:580`): die Alimente-Karte nimmt den Waadter Wert aus LexFind (Stufe 4).
   → Erlass aus der amtlichen Gesetzessammlung des Kantons verlinken.
2. **BFH** (`krankenkasse.mjs:271`): kein `datum`, also kein Jahr → Jahr ergänzen und im Satz nennen (Abschnitt 5).
3. **Keystone-ATS** (`kantonsatlas.mjs:557`): trägt auf `kantonsatlas.mjs:372` eine Rechtsaussage (Gewährleistung der
   Genfer Verfassungsänderung durch das Bundesparlament) und die Zahl «8 Wochen». Ein Medienbericht darf beides nicht
   → amtliche Fundstelle (Bundesblatt bzw. Curia Vista) suchen; ob sie schon erschienen ist, nicht geprüft.
4. **Historisches Lexikon** (`politsystem.mjs:344`, `[[q:hls]]`): belegt allein den Satz «Es ist eine freiwillige
   Übung, keine Regel der Verfassung» — eine Rechtsaussage. → die Quelle `bv`, die auf der Seite schon steht,
   danebensetzen; das Lexikon belegt dann nur die Geschichte.

Dazu bekäme INFRAS den Hinweis «ältere Quelle» (Daten 2016).

---

## 3 · Was sich an den alten Regeln ändert

- **`docs/sources/ipv-kantone-2026.md` und `sozialhilfe-kantone-2026.md` bleiben, wie sie sind.** Dort geht es um
  kantonales Recht (Anspruch, Rechenmodell) — das ist eine Rechtsaussage, und dafür sagt auch die neue Logik: nur
  Stufe 1. Die beiden Regeln sind also ein Sonderfall der Logik, kein Widerspruch. Vorschlag: je ein Satz mit Verweis
  hierher, sobald die Logik entschieden ist.
- **Die Atlas-Faustregel «nur amtliche Datenquelle»** würde ersetzt durch: «Stufe 1; Stufe 2 nur mit den sechs
  Kartenbedingungen; Stufe 3 und 4 nie.»

---

## 4 · Prüffall KOKES: Karte «Erwachsene mit Schutzmassnahme je 1000»

Grundlage: Konzept Vorsorgeauftrag, Abschnitt (e), Zeile 1, und Quellenliste (c), Eintrag `kokes`.

**Einordnung:** Die Konferenz für **Kindes**- und Erwachsenenschutz (KOKES) nennt sich selbst «eine interkantonale
Fach- und Direktorenkonferenz»; Mitglieder sind die Kantone (Art. 4 Abs. 1 der Statuten; kokes.ch, abgerufen
07.12.2026, Rechtsprüfung). Keine Bundesstelle, kein Vertrag zwischen Kantonen → **Stufe 2, Art `konferenz`**.

> 🛑 **Name im Konzept falsch.** Das Konzept Vorsorgeauftrag (Zweig `claude/erklaer-vorsorgeauftrag-b5d7ca`, Quellenliste
> Eintrag `kokes`, und Prüfnotiz link-checker) schreibt «Konferenz für **Kinder**- und Erwachsenenschutz» und hat das
> sogar vereinheitlicht. Richtig ist «Kindes-». Vor dem Bau dort korrigieren (nicht auf diesem Zweig geändert).

**Die sechs Kartenbedingungen, einzeln:**

| # | Bedingung | Befund aus dem Konzept | erfüllt? |
|---|---|---|:-:|
| 1 | keine amtliche Quelle für dieselbe Zahl | Im Konzept keine Bundesstatistik zu Schutzmassnahmen je Kanton gefunden. **Nicht systematisch gesucht** (BFS nicht ausdrücklich geprüft). | ⚠️ vor dem Bau belegen |
| 2 | Zahlen stammen von kantonalen Behörden | Die KESB sind kantonale Behörden; KOKES trägt ihren Bestand zusammen. Dass KOKES nicht selbst schätzt, sagt das Konzept nicht ausdrücklich. KOKES hat dafür eine eigene Seite «Erhebungsgrundlagen» (Rechtsprüfung). | ⚠️ dort belegen |
| 3 | Konferenz nennt Zählweise und Lücken | Ja: KOKES-Fussnote 1 (Zählweisen weichen ab); Rechtsprüfung fand dazu AG/TI zählen teils anders, GE mit Verfahrensvertretungen, Zeile heisst «Fälle», gezählt werden Personen | ✅ |
| 4 | fehlende Kantone sichtbar | Uri fehlt → grau, «keine Angabe»; Schweizer Wert ohne Uri, im Hinweis genannt | ✅ |
| 5 | Pflicht-Hinweis wörtlich | im Konzept schon ausformuliert (s. unten) | ✅ |
| 6 | neutraler Titel, keine Wertung | Konzept: nur unter «Auf der Karte» am Kapitelende, nicht am Werkzeug. Der Satz «sagen nichts … über die Bevölkerung aus» ist aber eine Behauptung ohne Beleg (Altersaufbau kann mitspielen) → Hinweis angepasst (unten) | ✅ mit neuem Satz |

**Dazu die allgemeinen Kartenbedingungen:** Nenner BFS «Erwachsene» mit gleichem Stichtag wie KOKES (31.12.2025)
belegen; die Quote in `eigeneRechnungen`, falls Maloja sie selbst rechnet; **Genf** (Verfahrensvertretungen blähen
das Total auf) und je nach Ausmass **AG/TI** kennzeichnen oder ausnehmen, nicht nur in der Fussnote nennen; `pruefenBis`
setzen; Weiterverwendung der KOKES-Zahlen klären.

**Was die Logik sagt:** Die KESB-Karte ist **grundsätzlich erlaubt**, sobald die Punkte 1 und 2 und die allgemeinen
Bedingungen belegt sind. Eine
Ausnahme von einer Regel braucht es dann nicht mehr — die Karte folgt der Regel.

**Pflicht-Hinweis**, Vorschlag nach Rechtsprüfung (geändert gegenüber dem Konzept: Bezeichnung KOKES und letzter
Teilsatz zur Bevölkerung):
> «Anzahl Erwachsene mit einer Schutzmassnahme des Erwachsenenschutzes (z. B. Beistandschaft) je 1000 Erwachsene,
> Stand 31.12.2025. Quelle: KOKES, eine Konferenz der Kantone, keine Behörde und keine Bundesstatistik; Bevölkerung:
> BFS. Die Kantone zählen teilweise unterschiedlich. Unterschiede sind keine Bewertung der KESB; sie können an der
> Zählweise, am kantonalen Recht oder am Altersaufbau liegen. Uri: keine Angabe; der Schweizer Wert ist ohne Uri
> berechnet.»

Fassung im Konzept (zum Vergleich): «… Quelle: KOKES, eine interkantonale Fachkonferenz, keine Bundesstatistik; … Die
Kantone zählen teilweise unterschiedlich; Unterschiede sagen nichts über die Arbeit der KESB oder über die Bevölkerung
aus. …»

**Was zusätzlich zu beachten bleibt** (aus dem Konzept, nicht aus der Logik): Das Thema ist heikel. Die Logik sagt nur,
ob die Quelle eine Karte tragen *darf*, nicht, ob die Karte *gut* ist. Der Entscheid «am Kapitelende, nicht am
Werkzeug» bleibt ein Ton-Entscheid.

**Gegenprobe mit den anderen Kartenkandidaten aus (e):**
- Karte 2 (Heimbewohner, BFS SOMED): Stufe 1 → erlaubt, sobald die Tabelle gefunden ist. Logik ändert nichts.
- Karte 3 (Organspende je Kanton): Swisstransplant ist als Stiftung Stufe 3. Falls sie die nationale Zuteilungsstelle
  im Auftrag des Bundes führt (Transplantationsgesetz, SR 810.21; Artikel **nicht** am Volltext geprüft), wäre sie
  für diese Aufgabe Stufe 1. Am Ergebnis ändert das nichts: Zahlen je Wohnkanton gibt es laut Konzept ohnehin nicht.
- Karte 4 und 5: keine Quelle → nichts zu entscheiden.

---

## 5 · Befunde nebenbei

- **BFH-Zahl auf `/krankenkasse/`** (Zeile 225, `[[q:bfh]]`): «Die Prämien stiegen über zwanzig Jahre von rund 4 auf
  rund 7 % des verfügbaren Einkommens». Nach Grundsatz 5 müsste der Satz sagen, dass die Zahl von einer Hochschule
  kommt («laut einer Auswertung der Berner Fachhochschule»). Heute steht das nur in der Liste. Nicht geändert.
- **Gemeinsame Einrichtung KVG** ist eine Stiftung und trotzdem `amtlich: true`. Das ist nach Grundsatz 3 richtig —
  die Logik macht diese heute stille Entscheidung sichtbar (`art: 'auftrag'`).
- **`seiten-inhalt.mjs` sagt «Geprüfte amtliche Quellen» und führt die SKOS.** Kleiner Widerspruch im Kommentar.
- **Konkordate fehlen bisher ganz in der Sprache des Projekts.** Die App nennt die EDK beim Stipendien-Konkordat. Ein
  Konkordat ist verbindliches Recht für die beigetretenen Kantone (Stufe 1); dieselbe EDK mit einer Empfehlung wäre
  Stufe 2. Die Unterscheidung «Vertrag oder Empfehlung» ist neu und sollte beim Einordnen jedes Mal gemacht werden.
- **Stipendien-Konkordat in der App** (`src/i18n/de.js:7850`): nennt «EDK, Stipendien-Konkordat» ohne Beitrittsliste.
  Fundstelle sollte der Vertragstext sein, mit Beitrittsliste und Datum. Nicht geändert.
- **App-Titel «Was steht Ihnen gemäss SKOS zu?»** (`src/i18n/de.js:1734`) klingt nach einem Anspruch, gestützt auf
  einen Verband — widerspricht Grundsatz 1. Der Rechtsprüfung vorlegen. Nicht geändert.
- **SKOS-Grundbedarf 2027** (`src/data/skosGrundbedarf.js`): nur das Jahr 2026 eingetragen; ab 01.01.2027 zeigt die
  App bewusst «nicht belegt». Nachtrag 2027 prüfen (nicht Teil dieses Auftrags).
- **INFRAS** (Daten 2016) hat heute keinen Hinweis «ältere Quelle».

---

## 6 · Offene Fragen an Stebler Studios

- **F1 Vier Stufen so?** Oder lieber weniger (z. B. Stufe 3 und 4 zusammen) oder mehr?
- **F2 Karte aus Stufe 2: Ja je Karte nötig?** Vorschlag: nein — wenn die sechs Bedingungen erfüllt sind und beide
  Prüfer zugestimmt haben, darf gebaut werden. Alternative: jede Stufe-2-Karte kommt einmal zu Stebler Studios.
- **F3 KESB-Karte:** Nach der Logik erlaubt, sobald Bedingung 1 und 2 belegt sind. Soll sie dann gebaut werden?
- **F4 Wort für Stufe 2 auf der Seite:** Vorschlag nach Rechtsprüfung «Konferenz der Kantone, keine Behörde».
  «Gemeinsame Stelle der Kantone» (erster Entwurf) klingt nach Behörde und ist darum verworfen. Alternative: «interkantonale Konferenz»
  (genauer, aber Fachwort)?
- **F5 Im Code umsetzen (`art` statt `amtlich`, Bau-Prüfungen)?** Wenn ja: als eigene Sitzung, nach den laufenden
  Erklärseiten, weil `build-seiten.mjs` und die Seiten-Dateien von vielen Sitzungen angefasst werden.
- **F6 BFH-Satz auf `/krankenkasse/` nachbessern** (Abschnitt 5)?

---

## Prüfung

### swiss-precision-pruefer · 07.12.2026 · erledigt, eingearbeitet

**Gesamturteil (sinngemäss):** Stufen-Logik fachlich tragfähig, Zählung stimmt; der Satz «kein Eintrag gesperrt» war
falsch, SKOS/SODK, Swisstransplant, Rechner und Kartenbedingungen mussten nachgeschärft werden. **Kein Blocker.**

- **Nachgezählt** (Module per `node` geladen): 116 / 96 / 9 / 11, nach Art 73/32/1/1/1/5/3, nach Stufe 106/0/6/4 —
  alles bestätigt. Zitate aus `/krankenkasse/` (INFRAS, Interpharma, BFH, Risikoausgleich) wörtlich bestätigt.
  Zeilenverweise bestätigt. Gemeinsame Einrichtung KVG: richtig eingeordnet (Artikel von der Rechtsprüfung
  präzisiert: Auftrag in Art. 17a Abs. 1, nicht Art. 18).
- **Eingearbeitet:** drei Einträge, die die Regeln heute verletzen (Alimente Waadt/LexFind, BFH ohne Jahr,
  Keystone-ATS mit Rechtsaussage) statt «kein Eintrag gesperrt»; Ausnahme Kartengrundlage im Bau-Check;
  «ältere Quelle» trifft auch INFRAS, Ausnahme für Geschichte; SKOS-Richtlinien durch SODK genehmigt → Stufe 2,
  Rechtsaussage weiter ausgeschlossen; neue Spalte «Rechnen»; Swisstransplant «ausser belegtem gesetzlichem
  Auftrag»; allgemeine Kartenbedingungen für jede Stufe; Grundsatz 7 «jede Zahl trägt ihren Stand»; Konkordat:
  persönlicher Anspruch über kantonales Recht; Auftragsstudie ≠ gesetzlicher Auftrag; Grenzfälle Obsan,
  Informationsstelle AHV/IV, Steuerkonferenz benannt; Etiketten vereinheitlicht; 26 statt 25 Alimente-Einträge;
  Nebenbefunde App-Titel SKOS und SKOS-Grundbedarf 2027.
- **Nicht geprüft (kein Netz):** ob das BFS eine Statistik zum Erwachsenenschutz je Kanton führt (KOKES-Bedingung 1
  bleibt «vor dem Bau belegen»); Swisstransplant-Artikel im Transplantationsgesetz; Pro-Senectute-Leistungsvertrag;
  Einordnung Obsan, Informationsstelle AHV/IV, Steuerkonferenz an einer Quelle.

### rechts-pruefer · 07.12.2026 · erledigt, eingearbeitet

Geprüft auf Stand `ce901d4b`. Massstab: Fedlex (KVG Stand 1.7.2026), Selbstdarstellung KOKES und Obsan (abgerufen
07.12.2026), Code im Worktree. **Gesamturteil (sinngemäss):** rechtlich tragfähig und entscheidbar, sobald die Punkte
unten behoben sind. **Kein Fund stoppt den Vorschlag.**

- **Bestätigt:** Zählung 116 / 96 / 9 / 11 und 26 Alimente-Einträge (per `node` nachgezählt); `build-seiten.mjs:755`
  und `:909`; `seiten-inhalt.mjs:51`; BFH-Satz; Pflicht-Vorbehalt wortgleich mit Konzept; KOKES-Herleitung trägt,
  sobald Bedingung 1 und 2 belegt sind. Obsan: «eine gemeinsame Institution von Bund und Kantonen» (obsan.admin.ch).
- **Eingearbeitet:**
  1. KOKES heisst «Konferenz für **Kindes**- und Erwachsenenschutz» (nicht «Kinder-») — hier korrigiert, im Konzept
     auf dem anderen Zweig **noch falsch**.
  2. KOKES-Selbstbezeichnung «interkantonale Fach- und Direktorenkonferenz», Mitglieder sind die Kantone.
  3. Einen Block «Weitere Quellen» gibt es im Bau nicht (nur das Etikett «keine Behörde»); Bestand korrigiert,
     Kommentar `krankenkasse.mjs:249` als veraltet vermerkt.
  4. Gemeinsame Einrichtung KVG: Auftrag in Art. 16 und 17a Abs. 1 KVG; freiwillig übertragene Aufgaben (Art. 18)
     sind kein gesetzlicher Auftrag.
  5. Vierter Eintrag zum Nachbessern: Historisches Lexikon belegt allein eine Rechtsaussage (`politsystem.mjs:344`).
  6. Pflicht-Satz Konkordat neu (Anspruch über kantonales Recht; Art. 48a BV beim Einordnen prüfen).
  7. Stipendien-Konkordat in der App ohne Beitrittsliste (`src/i18n/de.js:7850`) → in Abschnitt 5.
  8. Etikett Stufe 2 «Konferenz der Kantone, keine Behörde» statt «gemeinsame Stelle»; je ein Satz für Zahlen und
     für Empfehlungen.
  9. Pflicht-Satz Fachverband: «von sich aus nicht verbindlich; verbindlich, soweit Bund oder Kanton sie übernehmen».
  10. Branchenverband: «vertritt die Interessen von …» nur aus der Selbstbeschreibung, mit Fundstelle (UWG Art. 3
      Abs. 1 Bst. a); gleich für alle Interessengruppen.
  11. Grundsatz 1: Merkblatt und Wegleitung belegen die Praxis, nicht das Recht.
  12. KOKES-Vorbehalt: «sagen nichts … über die Bevölkerung aus» ersetzt durch «können an Zählweise, kantonalem
      Recht oder Altersaufbau liegen».
  13. Liste fehlender Arten (Gerichtsentscheide, Botschaften, Vernehmlassungen, Staatsverträge u. a.) als «noch nicht
      eingeordnet» aufgenommen.
- **Nicht geprüft:** BFS-Statistik zum Erwachsenenschutz; Art. 48a BV im Wortlaut; Beitrittsstand Stipendien-Konkordat
  (edk.ch antwortete 403); Träger der Informationsstelle AHV/IV und der Steuerkonferenz.
