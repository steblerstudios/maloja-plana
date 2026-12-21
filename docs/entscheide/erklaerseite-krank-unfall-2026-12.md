# Erklärseite «Krank oder verunfallt: wer zahlt was» — Konzept

**Stand:** 30.11.2026, Entwurf zur Entscheidung durch Stebler Studios. Noch nichts gebaut.
**Herkunft:** Landkarte `docs/karten/app-ueberblick.html`, Teil «Wo etwas fehlt»
(`docs/entscheide/app-ueberblick-2026-11.md`): Gesundheit ist der einzige Bereich mit 15 App-Seiten,
aber ohne Erklärseite und ohne Atlas-Karte. Dieser Kandidat hat die meisten Verweise im Code (35).
**Spiegelt die App-Seiten:** `unfallkrankheit` (Ablauf «Unfall oder Krankheit — was tun?»,
`src/UnfallKrankheit.jsx`), `iv` («Krankheit & IV», `src/IvVerfahren.jsx`), `kvg` («KVG-Leistungen &
Franchise», `src/KVGLeistungen.jsx`).

---

## (a) Wer liest die Seite, und welche eine Frage beantwortet sie?

**Wer:** Jemand, der gerade krank ist, einen Unfall hatte oder jemanden pflegt, dem das passiert ist.
Oft mit wenig Energie, manchmal mit Schmerzen, meist mit einer Rechnung oder einem Brief in der Hand.
Dazu Angehörige und Menschen, die sich vorher orientieren wollen (Stellenwechsel, Pensum unter acht
Stunden, Selbständigkeit).

**Die eine Frage:** *«Wer zahlt jetzt, und was muss ich tun, damit es auch so bleibt?»*

Die Seite beantwortet sie in einem Satz, den man sich merken kann:
**Bei einem Unfall zahlt in der Regel die Unfallversicherung, bei Krankheit die Krankenkasse. Fällt
der Lohn weg, kommen Lohnfortzahlung oder Taggeld; dauert es lange, die IV.**

Was die Seite **nicht** ist: keine medizinische Beratung, kein Notfall-Wegweiser (das macht die App
im Ablauf `unfallkrankheit`, Schritt 1, mit den Notrufnummern), keine Erklärung von Franchise und
Selbstbehalt (das macht `/krankenkasse/`, Teil 3).

**Vorschlag Adresse:** `/krank-oder-verunfallt/` (neu, verschiebt nichts Bestehendes).
**Vorschlag Titel:** «Krank oder verunfallt: wer zahlt was». **Brotkrume:** «Krank oder verunfallt».
**Form:** wie `/arbeitslosigkeit/` in `scripts/seiten-inhalt.mjs` — Erklärseite **ohne Beträge**,
Sie-Form, `bundesrecht: true`, `schichten: true` (Bild, ein Satz, Text aufklappbar), nur Deutsch,
bis eine Übersetzung gegengelesen ist.

---

## (b) Gliederung

Vorspann (Entwurf):
> Ob etwas ein Unfall oder eine Krankheit ist, klingt nach einer Formsache. In der Schweiz entscheidet
> es, welche Versicherung zahlt, ob Sie etwas selbst tragen und wie es mit dem Lohn weitergeht. Die
> Unfallversicherung ist im Unfallversicherungsgesetz (UVG) geregelt, die Krankenkasse im
> Krankenversicherungsgesetz (KVG), die Invalidenversicherung im IVG. Gemeinsame Begriffe stehen im
> Allgemeinen Teil des Sozialversicherungsrechts (ATSG).

### 1. Unfall oder Krankheit: der Unterschied zählt
- **Bild:** zwei Karten nebeneinander, «Unfall» und «Krankheit», je mit den Merkmalen aus dem Gesetz.
- **Ein Satz:** Ein Unfall ist eine plötzliche, nicht beabsichtigte Einwirkung eines ungewöhnlichen
  äusseren Faktors; was sonst behandelt werden muss, gilt in der Regel als Krankheit.
- **Inhalt:**
  - Unfall = plötzliche, nicht beabsichtigte schädigende Einwirkung eines **ungewöhnlichen** äusseren
    Faktors auf den menschlichen Körper, die die Gesundheit beeinträchtigt oder den Tod zur Folge hat
    (ATSG Art. 4). Ob etwas «ungewöhnlich» war, ist oft genau der Streitpunkt.
  - Krankheit = jede Beeinträchtigung der körperlichen, geistigen oder psychischen Gesundheit, die
    nicht Folge eines Unfalls ist und eine medizinische Untersuchung oder Behandlung erfordert oder
    eine Arbeitsunfähigkeit zur Folge hat (ATSG Art. 3 Abs. 1).
  - Grauzone, die viele überrascht: Die Unfallversicherung zahlt auch bei bestimmten
    Körperschädigungen (u. a. Knochenbrüche, Verrenkungen, Meniskus-, Muskel- und Sehnenrisse,
    Muskelzerrungen, Bandläsionen, Trommelfellverletzungen), sofern sie nicht vorwiegend auf Abnützung
    oder Erkrankung zurückzuführen sind (UVG Art. 6 Abs. 2).
  - Die Krankenkasse zahlt bei Krankheit (KVG Art. 1a Abs. 2 Bst. a), bei Mutterschaft (Bst. c) und
    bei Unfall, soweit dafür keine Unfallversicherung aufkommt (Bst. b).
- **Wege:** Teil 2, Teil 3.

### 2. Bei einem Unfall: wer versichert ist und was zu tun ist
- **Bild:** kurze Treppe «Pensum» — ab acht Stunden pro Woche bei derselben Arbeitgeberin oder
  demselben Arbeitgeber: Beruf **und** Freizeit über die Stelle; darunter: Beruf und Arbeitsweg über
  die Stelle, Freizeit über die Krankenkasse; ohne Anstellung: alles über die Krankenkasse, ausser
  mit Arbeitslosenentschädigung (dann Suva).
- **Ein Satz:** Wer angestellt ist, ist über die Stelle gegen Unfall versichert; wer nicht oder wenig
  angestellt ist, über die Krankenkasse.
- **Inhalt:**
  - Angestellte sind obligatorisch versichert (UVG Art. 1a Abs. 1 Bst. a). Ab acht Stunden pro Woche
    bei derselben Arbeitgeberin oder demselben Arbeitgeber auch gegen Nichtberufsunfälle (UVV Art. 13
    Abs. 1). Darunter sind sie gegen Nichtberufsunfälle nicht versichert (UVG Art. 8 Abs. 2), der
    Arbeitsweg zählt dann als Berufsunfall (UVG Art. 7 Abs. 2; UVV Art. 13 Abs. 2).
  - Wer Arbeitslosenentschädigung bezieht oder die Voraussetzungen dafür erfüllt, ist gegen Unfall
    versichert (UVG Art. 1a Abs. 1 Bst. b), und zwar bei der Suva (UVG Art. 66 Abs. 3bis). Die Deckung
    endet mit dem 31. Tag nach dem letzten Anspruch oder Bezug (UVG Art. 3 Abs. 2). *(Steht schon auf
    `/arbeitslosigkeit/`, hier nur ein Satz und ein Verweis.)*
  - Selbständige und Nichterwerbstätige: Unfall über die Krankenkasse (KVG Art. 1a Abs. 2 Bst. b),
    dann mit Franchise und Selbstbehalt. Selbständige können sich freiwillig nach UVG versichern
    (UVG Art. 4 Abs. 1).
  - Wer Militär-, Zivilschutz- oder Zivildienst leistet, ist über die Militärversicherung versichert
    (MVG Art. 1a Abs. 1 Bst. a und n); die UVG-Versicherung ruht dann (UVG Art. 3 Abs. 4). *(Nur ein
    Satz; prüfen, ob die Seite das braucht → offene Frage 7.)*
  - Was zu tun ist: einen Unfall, der ärztlich behandelt werden muss oder arbeitsunfähig macht,
    unverzüglich der Arbeitgeberin oder dem Arbeitgeber oder dem Versicherer melden; die
    Arbeitgeberseite meldet ihn dem Versicherer (UVG Art. 45 Abs. 1 und 2; für Arbeitslose Abs. 2bis,
    für Selbständige Abs. 3).
  - Bei einem anerkannten Unfall über das UVG gibt es keine Franchise und keinen Selbstbehalt: Das UVG
    gibt Anspruch auf die zweckmässige Behandlung der Unfallfolgen (UVG Art. 10 Abs. 1) und kennt
    keine Kostenbeteiligung wie KVG Art. 64 (Volltext: 0 Treffer für «Kostenbeteiligung», «Franchise»,
    «Selbstbehalt»). *(Die App sagt bisher nur «keine Franchise», `unfallKrankheit.step2Note`; den
    Selbstbehalt ergänzt das Konzept. Kürzungen bei Wagnissen und Grobfahrlässigkeit, UVG Art. 37 und
    39, sind keine Kostenbeteiligung; vor einer Erwähnung am Volltext prüfen.)*
- **Wege:** `/krankenkasse/#nachbar` (Unfalldeckung ruhen lassen), `/arbeitslosigkeit/`.

### 3. Bei Krankheit: was die Krankenkasse zahlt — und was nicht
- **Bild:** drei Spalten «zahlt die Grundversicherung» · «nur teilweise oder unter Bedingungen» ·
  «zahlt sie nicht» mit je zwei, drei Beispielen aus dem Leistungskatalog der App
  (`src/data/kvgLeistungen.js`, `KVG_KATALOG`).
- **Ein Satz:** Die Grundversicherung zahlt, was wirksam, zweckmässig und wirtschaftlich ist; die
  Leistungen sind bei allen Kassen gleich.
- **Inhalt:**
  - Die Grundversicherung übernimmt die Kosten für Leistungen, die der Diagnose oder Behandlung einer
    Krankheit und ihrer Folgen dienen (KVG Art. 25), sofern sie wirksam, zweckmässig und
    wirtschaftlich sind (KVG Art. 32 Abs. 1). Welche genau, steht in der Krankenpflege-
    Leistungsverordnung (KLV). Die Kassen dürfen in der Grundversicherung keine anderen Leistungen
    übernehmen (KVG Art. 34 Abs. 1), darum sind die Leistungen bei allen gleich.
  - Zahnbehandlungen zahlt sie nur in eng begrenzten Fällen, etwa wenn sie durch eine schwere
    Erkrankung des Kausystems oder eine schwere Allgemeinerkrankung bedingt sind, oder nach einem
    Unfall, soweit keine Unfallversicherung zahlt (KVG Art. 31 Abs. 1 und 2).
  - Was darüber hinausgeht (Einzelzimmer, viele Zahnbehandlungen, manche Therapien), deckt höchstens
    eine freiwillige Zusatzversicherung. Diese untersteht dem Versicherungsvertragsgesetz (VVG); die
    Versicherer dürfen Gesundheitsfragen stellen, und die Antworten können über den Abschluss
    entscheiden (VVG Art. 4 Abs. 1 und 2). → offene Frage 6.
  - **Abgrenzung statt Doppelung:** Franchise und Selbstbehalt erklärt `/krankenkasse/` Teil 3. Hier
    steht nur ein Satz («Sie tragen einen Teil selbst, wie viel, steht auf der Seite Krankenkasse») mit
    Sprung `/krankenkasse/#franchise`.
- **Wege:** `/krankenkasse/#franchise`, `/praemienverbilligung/`.

### 4. Wenn Sie nicht arbeiten können: der Lohn
- **Bild:** Zeitachse «erste Tage → Lohnfortzahlung oder Taggeld → nach langer Zeit IV».
- **Ein Satz:** Eine Zeit lang zahlt die Arbeitgeberin oder der Arbeitgeber den Lohn weiter, danach
  ein Taggeld, wenn es eines gibt.
- **Inhalt:**
  - **Bei Krankheit:** Ist das Arbeitsverhältnis mehr als drei Monate gelaufen oder für mehr als drei
    Monate eingegangen, zahlt die Arbeitgeberin oder der Arbeitgeber den Lohn für eine beschränkte
    Zeit weiter: im ersten Dienstjahr drei Wochen, danach angemessen länger (OR Art. 324a Abs. 1–2).
    Wie lange «angemessen» ist, sagt nicht das Gesetz, sondern Gerichtspraxis, Arbeitsvertrag,
    Normalarbeitsvertrag (NAV) oder GAV. Durch schriftliche Abrede, NAV oder GAV kann eine andere
    Lösung gelten, etwa eine Krankentaggeldversicherung, wenn sie mindestens gleichwertig ist
    (OR Art. 324a Abs. 4). Das Gesetz schreibt keine Krankentaggeldversicherung vor; sie ist freiwillig
    (KVG Art. 1a Abs. 1, 67 Abs. 1). Ob Sie eine haben, steht im Arbeitsvertrag oder GAV.
  - **Bei einem Unfall:** Die Unfallversicherung zahlt ein Taggeld ab dem dritten Tag nach dem
    Unfalltag (UVG Art. 16 Abs. 2). Für die Wartetage zahlt die Arbeitgeberseite mindestens vier
    Fünftel des Lohns, und deckt die Versicherung weniger als vier Fünftel, die Differenz, beides für
    die beschränkte Zeit nach OR Art. 324a (OR Art. 324b Abs. 1–3).
    *(Höhe des Taggelds bewusst ohne Prozent → offene Frage 2.)*
  - Ein Arztzeugnis ab wann? Regeln Arbeitsvertrag, Personalreglement oder GAV (Wortlaut App,
    `unfallKrankheit.step3Text`; keine Gesetzesstelle, weil es keine allgemeine gibt).
  - Arbeitsunfähigkeit = volle oder teilweise Unfähigkeit, im bisherigen Beruf oder Aufgabenbereich
    zumutbare Arbeit zu leisten; bei langer Dauer zählt auch, was in einem anderen Beruf zumutbar wäre
    (ATSG Art. 6). Der zweite Teil leitet zu Teil 5 über.
- **Wege:** Teil 5, `/arbeitslosigkeit/` (Kündigung während Krankheit ist ein eigenes Thema → nicht
  hier, siehe offene Frage 8).

### 5. Wenn es länger dauert: die IV, und was daneben läuft
- **Bild:** wie in der App: «Eingliederung vor Rente» als Pfeil — Früherfassung → Eingliederung →
  erst dann Rente.
- **Ein Satz:** Melden Sie sich früh bei der IV; sie versucht zuerst, Sie im Arbeitsleben zu halten,
  und prüft eine Rente erst danach.
- **Inhalt:**
  - **Früherfassung:** Wer arbeitsunfähig ist oder von einer länger dauernden Arbeitsunfähigkeit
    bedroht ist, kann sich bei der IV melden oder gemeldet werden (IVG Art. 3abis Abs. 2 Bst. b),
    u. a. von Familienangehörigen im gleichen Haushalt, Arbeitgeberseite, Ärztin oder Arzt,
    Krankentaggeld- oder Unfallversicherung, Krankenkasse (IVG Art. 3b Abs. 2). Wer Sie meldet, muss
    Sie vorher informieren (IVG Art. 3b Abs. 3). Merkblatt 4.12. **Keine Frist nennen:** die frühere
    30-Tage-Schwelle (IVV Art. 1ter) gilt seit 1.1.2022 nicht mehr.
  - **Warum früh:** Erfolgt die Anmeldung nicht unverzüglich, können Leistungen gekürzt oder
    verweigert werden (IVG Art. 3c Abs. 6).
  - **Eingliederung vor Rente:** Zuerst kommen Massnahmen, um die Erwerbsfähigkeit wieder
    herzustellen, zu erhalten oder zu verbessern (IVG Art. 8 Abs. 1 Bst. a).
  - **Rente:** nur, wenn die Eingliederung nicht reicht, nach einem Jahr, in dem Sie ohne wesentlichen
    Unterbruch durchschnittlich mindestens 40 % arbeitsunfähig waren, und wenn danach ein
    Invaliditätsgrad von mindestens 40 % besteht (IVG Art. 28 Abs. 1 Bst. a–c), frühestens sechs
    Monate nach der Anmeldung (IVG Art. 29 Abs. 1). Seit 2022 gilt ein feiner abgestuftes System: unter
    50 % eine Tabelle, von 50 bis 69 % ein Anteil gleich dem Invaliditätsgrad, ab 70 % eine ganze Rente
    (IVG Art. 28b; Merkblatt 4.04). Nicht «stufenlos bis 100 %» schreiben.
  - **Vorbescheid und Entscheid:** Einwände innert 30 Tagen (IVG Art. 57a Abs. 3); gegen die
    Verfügung keine Einsprache, sondern innert 30 Tagen direkt Beschwerde ans kantonale
    Versicherungsgericht (IVG Art. 69 Abs. 1 Bst. a; ATSG Art. 60). *(Inhalt wie in der App,
    `iv.stepRechtText`; ATSG Art. 60 vor dem Bau am Volltext nachlesen, der Prüfer hat ihn nicht
    gelesen.)*
  - **Was daneben läuft:** Bei einem Unfall kann eine Invalidenrente der Unfallversicherung
    dazukommen, ab einer Invalidität von 10 % (UVG Art. 18 Abs. 1). Die Pensionskasse zahlt
    Invalidenleistungen, wenn Sie im Sinne der IV zu mindestens 40 % invalid sind und bei Beginn der
    Arbeitsunfähigkeit dort versichert waren (BVG Art. 23 Bst. a). Reicht das Einkommen nicht:
    Ergänzungsleistungen zur IV, Prämienverbilligung, Sozialhilfe — Ansprüche, kein Entgegenkommen
    (Wortlaut App, `iv.step3Text`). Hilflosenentschädigung: Merkblatt 4.13.
- **Wege:** `/ergaenzungsleistungen/`, `/praemienverbilligung/`, `/sozialhilfe/`, `/was-steht-mir-zu/`.

### Häufige Fragen (Entwurf, je mit Gesetzesstelle)
1. **«Ich habe mir beim Joggen das Knie verdreht, ohne zu stürzen. Unfall oder Krankheit?»** —
   Möglicherweise trotzdem Unfallversicherung: Meniskus-, Band- und Sehnenrisse stehen auf der Liste
   in UVG Art. 6 Abs. 2, ausser sie gehen vorwiegend auf Abnützung oder Erkrankung zurück. Melden Sie
   es wie einen Unfall; entscheiden wird die Versicherung.
2. **«Krankenkasse und Unfallversicherung schieben sich die Rechnung zu. Wer zahlt in der Zwischenzeit?»**
   — Sie können verlangen, dass die Krankenkasse vorläufig leistet, für Behandlungen und Taggelder,
   wenn umstritten ist, ob Kranken-, Unfall-, Militär- oder Invalidenversicherung zahlt (ATSG Art. 70
   Abs. 1 und 2 Bst. a). Melden Sie sich dafür bei allen Versicherungen an, die in Frage kommen
   (Abs. 3).
3. **«Ich arbeite weniger als acht Stunden pro Woche. Bin ich in der Freizeit versichert?»** —
   Nicht über die Stelle, sondern über die Krankenkasse. Ruhen lassen kann die Unfalldeckung dort nur,
   wer nachweist, voll nach UVG versichert zu sein (UVV Art. 13 Abs. 1 und 2; KVG Art. 8 Abs. 1).
   Sprung `/krankenkasse/#nachbar`.
4. **«Bekomme ich Lohn, wenn ich in den ersten drei Monaten krank werde?»** — Die Pflicht nach OR
   Art. 324a gilt, wenn das Arbeitsverhältnis mehr als drei Monate gedauert hat oder für mehr als drei
   Monate eingegangen ist. Ob ein unbefristeter Vertrag als «für mehr als drei Monate eingegangen»
   gilt, sagt das Gesetz nicht → offen lassen, an Beratungsstelle oder Vertrag verweisen. (Nicht nach
   der Probezeit fragen: die ist eine andere Regel, OR Art. 335b.)
5. **«Was passiert mit der Unfallversicherung, wenn ich meine Stelle verliere?»** — Sie endet nicht
   am letzten Arbeitstag, sondern am 31. Tag nach dem Ende des Anspruchs auf mindestens den halben
   Lohn (UVG Art. 3 Abs. 2); mit einer Abredeversicherung lässt sie sich bis zu sechs Monate
   verlängern (Abs. 3). Während Sie Arbeitslosenentschädigung beziehen, sind Sie bei der Suva
   versichert (UVG Art. 1a Abs. 1 Bst. b, 66 Abs. 3bis). Sonst der Krankenkasse melden, dass sie
   Unfälle wieder decken muss; wer das nicht tut, zahlt den Prämienanteil samt Verzugszins nach
   (KVG Art. 10 Abs. 1 und 2). Sprung `/arbeitslosigkeit/`.
6. **«Wer hilft mir beim IV-Verfahren?»** — Beratungsstellen wie Pro Infirmis begleiten kostenlos
   (Wortlaut App, `iv.step4Text`); die IV-Stelle des Wohnkantons gibt Auskunft (Verzeichnis:
   ahv-iv.ch).

### Quellen (Block am Seitenende)
Wie `/arbeitslosigkeit/`: Gesetzesstellen im Text in Klammern, dazu ein kurzer Block mit den Stellen
und Merkblättern aus (c). Neue Einträge im Quellenregister von `scripts/seiten-inhalt.mjs`
(Muster `arbeitSwiss`): `ahvIvMerkblaetter`, `suva`, `bagUnfallversicherung`, `chChKrankheitUnfall`.

### Weiterlesen
`hintergrund: ['krankenkasse', 'kantonsatlas']` · Seiten: `/krankenkasse/`, `/arbeitslosigkeit/`,
`/ergaenzungsleistungen/`, `/praemienverbilligung/`, `/was-steht-mir-zu/`.

---

## (c) Quellen

Am 30.11.2026 vom `link-checker` geprüft, Ergebnis unten in «Prüfungen». Ein «HTTP 200» allein
belegt bei Fedlex nichts (die Seite rendert im Browser); die Fedlex-Links sind darum per
SPARQL-Endpunkt gegen die SR-Nummer geprüft. Artikelanker im Muster der App (`…/de#art_28`).

**Gesetze (Fedlex, amtlich)**

| Kürzel | Erlass | Link | Stellen für diese Seite |
|---|---|---|---|
| ATSG | SR 830.1, Allgemeiner Teil des Sozialversicherungsrechts | https://www.fedlex.admin.ch/eli/cc/2002/510/de | Art. 3 Abs. 1 (Krankheit), 4 (Unfall), 6 (Arbeitsunfähigkeit), 8 (Invalidität), 60 (Beschwerdefrist, noch nachlesen), 70 Abs. 1–3 (Vorleistung) |
| UVG | SR 832.20, Unfallversicherungsgesetz | https://www.fedlex.admin.ch/eli/cc/1982/1676_1676_1676/de | Art. 1a Abs. 1 Bst. a und b, 3 Abs. 2–4, 4 Abs. 1, 6 Abs. 2, 7 Abs. 2, 8 Abs. 2, 10 Abs. 1, 16 Abs. 2, 18 Abs. 1, 45 Abs. 1–3, 66 Abs. 3bis |
| UVV | SR 832.202, Verordnung über die Unfallversicherung | https://www.fedlex.admin.ch/eli/cc/1983/38_38_38/de | Art. 13 Abs. 1 und 2 |
| KVG | SR 832.10, Krankenversicherungsgesetz | https://www.fedlex.admin.ch/eli/cc/1995/1328_1328_1328/de | Art. 1a Abs. 1 und 2, 8 Abs. 1, 10 Abs. 1 und 2, 25 Abs. 1, 31 Abs. 1 und 2, 32 Abs. 1, 34 Abs. 1, 67 Abs. 1 |
| IVG | SR 831.20, Invalidenversicherungsgesetz | https://www.fedlex.admin.ch/eli/cc/1959/827_857_845/de | Art. 3abis Abs. 2, 3b Abs. 2 und 3, 3c Abs. 6, 8 Abs. 1, 28 Abs. 1, 28b, 29 Abs. 1, 57a Abs. 3, 69 Abs. 1 Bst. a |
| IVV | SR 831.201, Verordnung über die Invalidenversicherung | https://www.fedlex.admin.ch/eli/cc/1961/29_29_29/de | Art. 1ter — **nicht zitieren**: nennt seit 1.1.2022 keine 30-Tage-Schwelle mehr |
| OR | SR 220, Obligationenrecht | https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de | Art. 324a Abs. 1, 2, 4; 324b Abs. 1–3 |
| BVG | SR 831.40, Berufliche Vorsorge | https://www.fedlex.admin.ch/eli/cc/1983/797_797_797/de | Art. 23 Bst. a |
| MVG | SR 833.1, Militärversicherung | https://www.fedlex.admin.ch/eli/cc/1993/3043_3043_3043/de | Art. 1a Abs. 1 Bst. a und n (nur falls Satz bleibt) |
| VVG | SR 221.229.1, Versicherungsvertragsgesetz | https://www.fedlex.admin.ch/eli/cc/24/719_735_717/de (per SPARQL bestätigt 06.12.2026) | Art. 4 Abs. 1 und 2 (nur falls Satz zur Zusatzversicherung bleibt) |

**Merkblätter und Behördenseiten**

| Herausgeber | Titel | Link | belegt | amtlich |
|---|---|---|---|---|
| Informationsstelle AHV/IV | Merkblatt 4.01 «Leistungen der Invalidenversicherung (IV)», Stand 1.1.2024 | https://www.ahv-iv.ch/p/4.01.d | Überblick IV-Leistungen | ja (Gemeinschaftsorgan der Ausgleichskassen und IV-Stellen; Beteiligung BSV nicht belegt) |
| Informationsstelle AHV/IV | Merkblatt 4.04 «Invalidenrenten der IV», Stand 1.1.2025 | https://www.ahv-iv.ch/p/4.04.d | Rentenvoraussetzungen (1 Jahr, 40 %), frühestens 6 Monate nach Anmeldung, stufenloses System | ja |
| Informationsstelle AHV/IV | Merkblatt 4.12 «Eingliederungsorientierte Beratung, Früherfassung und Frühintervention», Stand 1.1.2024 | https://www.ahv-iv.ch/p/4.12.d | wer melden darf (u. a. Arbeitgebende, Ärzte, Krankentaggeld- und Unfallversicherer) | ja |
| Informationsstelle AHV/IV | Merkblatt 4.13 «Hilflosenentschädigungen der IV», Stand 1.1.2025 | https://www.ahv-iv.ch/p/4.13.d | Hilflosenentschädigung | ja |
| Informationsstelle AHV/IV | Merkblatt 6.05 «Obligatorische Unfallversicherung UVG», Stand 1.1.2025 | https://www.ahv-iv.ch/p/6.05.d | Acht-Stunden-Grenze, wer versichert ist | ja |
| Informationsstelle AHV/IV | Merkblätter «Leistungen der IV» (Übersicht) | https://www.ahv-iv.ch/de/Merkbl%C3%A4tter/Leistungen-der-IV | Einstieg | ja |
| Bundesamt für Gesundheit | Unfallversicherung | https://www.bag.admin.ch/de/unfallversicherung | Aufsicht, Grundzüge UVG | ja |
| Bundesamt für Sozialversicherungen | Invalidenversicherung | https://www.bsv.admin.ch/de/invalidenversicherung | Grundzüge IV | ja |
| Bundesamt für Sozialversicherungen | Statistik IV | https://www.bsv.admin.ch/de/statistik-iv | Kantonsquote (Atlas, siehe e) | ja |
| ~~Bund, Kantone und Gemeinden (ch.ch)~~ | ~~Krankheit und Unfall / Lohnfortzahlung~~ | **ungeprüft, nicht verwenden** | ch.ch liefert für jeden Pfad «200», auch für erfundene; ohne Browser nicht belegbar. Vor dem Bau im Browser suchen und echten Pfad eintragen, sonst weglassen. | — |
| Suva | Versicherung | https://www.suva.ch/de-ch/versicherung | Unfallversicherer der Arbeitslosen und vieler Branchen | öffentlich-rechtliche Anstalt, keine Behörde → «Weitere Quellen» |

**Gesucht, nicht gefunden (30.11.2026):** BFS-Seite «Arztpraxen und ambulante Zentren» (404 nach
Umleitung auf statistik.admin.ch), Obsan-Indikator Ärztedichte (404), BAG-Seite «Statistik der
obligatorischen Unfallversicherung» (404). Für die Seite selbst nicht nötig, nur für Atlas-Vorschläge.

---

## (d) Knöpfe in die App und was in `ErklaerseiteLink.jsx` dazukäme

*Nur beschrieben, nicht geändert — `build-seiten.mjs`, `sitemap.xml`, `BetaGate.jsx` und
`ErklaerseiteLink.jsx` ändern auch die anderen Erklärseiten-Sitzungen.*

**Von der Seite in die App**
- `scripts/build-seiten.mjs`, `WERKZEUG_IN_DER_APP`: `'krank-oder-verunfallt': 'unfallkrankheit'`
  → der Knopf «Beispiel ansehen» öffnet den Ablauf «Unfall oder Krankheit».
  Wächter: `src/__tests__/erklaerseiteZumWerkzeug.test.js`.
- Heute gibt es nur **einen** App-Knopf pro Seite. Sinnvoll wären hier drei (Teil 2 → `unfallkrankheit`,
  Teil 3 → `kvg`, Teil 5 → `iv`). Das bräuchte eine neue Möglichkeit im Bau (z. B. `wege` mit
  App-Ziel) → offene Frage 4, nicht in dieser Sitzung.

**Von der App auf die Seite** (`src/components/ErklaerseiteLink.jsx`)
- `ERKLAERSEITE`: `unfallkrankheit`, `iv`, `kvg` → `'/krank-oder-verunfallt/'`
  (zeigt «Zum Verstehen»-Link unter dem Werkzeug; Ablauf-Ansichten rendern `ErklaerseiteLink` heute
  vermutlich nicht alle → beim Bau prüfen, wo die Komponente eingebunden ist).
- `ZUM_VERSTEHEN`: neuer Eintrag
  `gesundheit: { seiten: [['/krank-oder-verunfallt/', 'Krank oder verunfallt']], karten: [ … aus (e) … ] }`,
  dazu den Kommentar Zeile 55–56 («Behörden und Gesundheit haben weder Erklärseite noch Karte»)
  nachführen.
- `KANTONSKARTE` / `VERSTEHEN`: erst wenn Karten aus (e) gebaut sind, z. B. `iv: '/kantonsatlas/#karte-ivquote'`.
- Optional `MEHR_DAZU`: `kvgLeistungen: ['/krank-oder-verunfallt/#krankheit', 'Krank oder verunfallt']`
  am Schritt «Wer zahlt?».

**Was sonst noch dazukäme (Bau, nicht jetzt):** Eintrag in `scripts/seiten-inhalt.mjs`;
`public/sitemap.xml`; Liste `ERKLAERSEITEN` in `BetaGate.jsx`; Wächter
`src/__tests__/appZurErklaerseite.test.js`; Kapitel-Zeichen für die Seite
(`scripts/seiten/kapitel-zeichen.mjs`, falls jede Erklärseite eines trägt).

---

## (e) Karten im Kantonsatlas für den Bereich Gesundheit

Ziel: mindestens drei. Vorschlag in Reihenfolge der Datenlage:

| # | Karte | Datenquelle | amtlich? | Bemerkung |
|---|---|---|---|---|
| 1 | **IV-Rentenquote:** Anteil der IV-Rentenbeziehenden an der versicherten Bevölkerung | BSV, Statistik IV, Tabelle «Anteil der IV-Rentenbezüger/innen in der Schweiz an der versicherten Bevölkerung nach Kanton, Dezember 2025» — https://www.bsv.admin.ch/de/statistik-iv | ja | Gegenstück zur bestehenden Karte «Ergänzungsleistungen zur AHV». Heikel im Ton: eine hohe Quote ist kein Urteil über einen Kanton → Begleitsatz nötig (Sozio-Prüfer). |
| 2 | **Kosten der Grundversicherung je versicherte Person** | BAG, EFIND 2024 (schon Quelle `efind` von `/krankenkasse/`) — https://www.bag.admin.ch/dam/de/sd-web/Rf0wOvVWkGNj/EFIND2024_d_Kosten_pro_Versicherte_nach_Kanton_Alter_Geschlecht_Spitalaufenthalt_PCGs.pdf | ja | Daten liegen schon im Bau (Figur `kantone` auf `/krankenkasse/`). Überschneidung mit der Karte «Prämie Erwachsene»: gehört eher zu Gesundheit, weil sie die Behandlungskosten zeigt, nicht die Prämie. |
| 3 | **Taxpunktwert TARDOC 2026** (Preis eines Tarifpunkts beim Arzt) | App-eigene Daten `TAXPUNKTWERT` in `src/data/kvgLeistungen.js`, je Kanton belegt mit Amtsblatt oder Tarifpartnern (`TAXPUNKTWERT_QUELLEN`) | teilweise | 8 Kantone ohne Beleg 2026 (`TAXPUNKTWERT_UNBELEGT_2026`: AG, BL, AI, GL, SH, JU, NE, VS) → Karte mit Lücken oder Stand 2025 «provisorisch». Werte gelten je Versicherergruppe verschieden. |
| 4 | Mammografie-Screening-Programm ja/nein | Swiss Cancer Screening, https://www.swisscancerscreening.ch/de/angebote-in-ihrem-kanton (App: `MAMMO_KANTONE_OHNE_PROGRAMM`) | nein (Dachverband der kantonalen Programme) | nur mit Kennzeichnung «keine Behörde»; eher als Liste denn als Karte. |
| 5 | Ärztedichte / Hausärzte je Einwohner | — | — | **keine Quelle gefunden** (BFS- und Obsan-Seiten 404 am 30.11.2026). Nochmals suchen, bevor es gestrichen wird. |
| 6 | Unfälle je Kanton | — | — | **keine Quelle gefunden** (keine Kantonsreihe der UVG-Statistik gefunden). |

Empfehlung: 1, 2, 3 bauen (dann hat Gesundheit drei Karten), 4 nur als Liste, 5 und 6 offen lassen.

---

## (f) Überschneidungen mit bestehenden Seiten

| Seite | Was dort schon steht | Wie diese Seite damit umgeht |
|---|---|---|
| `/krankenkasse/` Teil 3 | Franchise, Selbstbehalt, Dach, Spitalbeitrag, Kinder | **nicht doppeln**: ein Satz + Sprung `#franchise` |
| `/krankenkasse/` Teil 6 «Die Unfalldeckung» | Unfalldeckung ruhen lassen ab acht Stunden, Meldung bei Stellenende (KVG Art. 8, 10) | hier nur die Gegenseite (wer zahlt beim Unfall), Sprung `#nachbar` |
| `/arbeitslosigkeit/` (Teil «Aussteuerung», FAQ «Unfall») | Unfallversicherung über die ALV, Nachdeckung | ein Satz + Verweis |
| `/ergaenzungsleistungen/` | EL zur IV | nur Verweis aus Teil 5 |
| `/ahv-pensionierung/` | Hilflosenentschädigung der AHV | keine Überschneidung im Kern; HE der IV nur Verweis aufs Merkblatt 4.13 |
| `/praemienverbilligung/`, `/sozialhilfe/`, `/was-steht-mir-zu/` | Auffangnetze | nur Verweise |
| Kandidat «Vorsorgeauftrag und Patientenverfügung» (eigene Sitzung) | — | IV-Ablauf Schritt 6 erwähnt beides; hier nichts dazu, später Verweis |

---

## Entscheide Stebler Studios (06.12.2026, Auswahl-Dialog)

- **Adresse und Titel:** `/krank-oder-verunfallt/`, «Krank oder verunfallt: wer zahlt was». ✅
- **IV:** als Teil 5 dieser Seite. ✅
- **Atlas-Karten:** alle vier — IV-Rentenquote, Kosten je versicherte Person, Taxpunktwert beim Arzt,
  Mammografie-Programm (letzteres mit Kennzeichnung «keine Behörde»). ✅
- **Zahlen:** zuerst «mit Prozenten»; auf Rückfrage (weil `/arbeitslosigkeit/` am 16.11.2026 bewusst
  ohne Sätze gebaut wurde, Commit f93a1a64f) entschieden: **«Prozente, auch bei Arbeitslosigkeit».** ✅
  Umsetzung hier: feste Sätze aus dem Gesetz nennen (z. B. Unfall-Taggeld 80 % des versicherten
  Verdienstes, UVG Art. 17 Abs. 1, für Arbeitslose Abs. 2), keine Frankenbeträge wie den
  Höchstverdienst; mit `pruefenBis` wie bei `/krankenkasse/`, damit der Test rot wird, wenn niemand
  nachliest. Der Untertitel darf dann nicht «ohne Zahlen» sagen. **Die Arbeitslosigkeits-Seite
  bekommt ihre Sätze als eigene Aufgabe** mit eigener Fachprüfung (nicht in dieser Sitzung).
- **App-Knöpfe:** drei Knöpfe (Teil 2 → `unfallkrankheit`, Teil 3 → `kvg`, Teil 5 → `iv`), **als eigene
  Aufgabe für alle Erklärseiten** (`build-seiten.mjs`). Bis dahin ein Knopf «Beispiel ansehen» →
  `unfallkrankheit`. ✅
- **Zusatzsätze:** alle drei aufnehmen — Zusatzversicherung (VVG Art. 4), Militärversicherung
  (MVG Art. 1a Abs. 1 Bst. a und n; UVG Art. 3 Abs. 4), Kündigung während Krankheit (OR Art. 336c,
  **vor dem Bau am Volltext prüfen**, nicht Teil der Fachprüfung vom 30.11.). ✅ Kündigung kommt in
  Teil 4 «Der Lohn» als kurzer Absatz mit Verweis.
- **«Was sonst noch dabei sein sollte»:** aufnehmen ✅ — alle **vor dem Bau am Volltext prüfen**,
  sie waren nicht Teil der Fachprüfung vom 30.11.:
  - **Berufskrankheit** (UVG Art. 9): krank durch die Arbeit → Unfallversicherung. Teil 1 oder 2.
  - **Kinder, Schüler, Studierende:** Unfall über die Krankenkasse mit Kostenbeteiligung
    (KVG Art. 1a Abs. 2 Bst. b). Teil 2.
  - **Rückfall und Spätfolgen** (UVV Art. 11): Unterlagen aufbewahren. Teil 2 oder FAQ.
  - **Wagnis und Grobfahrlässigkeit** (UVG Art. 37, 39): Kürzung des Taggelds, ruhig formuliert. Teil 4
    oder FAQ.
  - **Krank oder verunfallt im Ausland** (KVG Art. 34 Abs. 2, KVV Art. 36): was die Grundversicherung
    im Notfall zahlt, wann eine Reiseversicherung hilft. FAQ.
  - **Jemand anderes ist schuld** (ATSG Art. 72, Rückgriff): die eigene Versicherung zahlt zuerst und
    holt das Geld bei der verursachenden Seite. FAQ.
  - **Das eigene Kind ist krank** (OR Art. 329h): Abwesenheit mit Lohn für kurze Zeit je Fall. Teil 4.
  - **Wer die Rechnung zuerst zahlt** (KVG Art. 42, Tiers garant / Tiers payant): Teil 3.

### Umfang: hier ist Schluss (Empfehlung Claude, 06.12.2026)
Mit den zwölf Ergänzungen hat die Seite fünf Teile und rund zwölf Fragen. Mehr macht sie für jemanden
mit Schmerzen oder wenig Energie zu lang. Darum keine weiteren Themen hier; was noch fehlt, gehört auf
andere Seiten:
- **Angehörige pflegen** (Betreuungsurlaub, Betreuungsgutschriften) → App-Seite `pflege`, eigene
  Erklärseite später.
- **Schwangerschaft und Mutterschaft** → Kandidat «Familie» (eigene Sitzung).
- **Vorsorgeauftrag, Patientenverfügung** → Kandidat «Vorsorgeauftrag» (eigene Sitzung).
- **Kündigung während Krankheit ausführlich** → hier nur ein Absatz, ausführlich auf einer Arbeits-Seite.

**Aufteilung beim Bau:** Kern in den fünf Teilen; die Ergänzungen, die nur manche betreffen (Ausland,
Dritte schuld, Wagnis, Rückfall, Militär), in die Häufigen Fragen, damit der Kern kurz bleibt.

### Wo die vier Karten sonst noch passen (Antwort auf «was würde wo noch Sinn machen?»)

| Karte | auf der Erklärseite | in der App (`VERSTEHEN` / `KANTONSKARTE`) | andere Erklärseiten |
|---|---|---|---|
| IV-Rentenquote | Teil 5 | Ablauf `iv` | `/ergaenzungsleistungen/` (neben der EL-Karte) |
| Kosten je versicherte Person | Teil 3 | `kvg`, Tab Leistungskatalog | `/krankenkasse/` Teil 6 verweist heute auf die Prämienkarte; diese Karte zeigt die Kosten dahinter |
| Taxpunktwert beim Arzt | Teil 3 | `kvg`, Tab Arztrechnung (dort rechnet die App schon mit dem Wert) | `/krankenkasse/` Teil 4 «Woher kommen die Preise?» |
| Mammografie-Programm | — (zu speziell für die Leitfrage) | `kvg`, Katalogeintrag Mammografie (zeigt heute schon «je nach Kanton») | keine |

Im Atlas selbst ein neuer Teil «Gesundheit» neben «3. Krankenkasse».

## (g) Offene Fragen an Stebler Studios

1. **Adresse und Titel:** `/krank-oder-verunfallt/` und «Krank oder verunfallt: wer zahlt was» —
   passt das, oder lieber kürzer (`/unfall-krankheit/`)? Die Adresse lässt sich nach dem Bau nicht
   mehr verschieben.
2. **Zahlen ja oder nein?** Die Erklärseiten nennen bewusst keine Beträge. Hier gäbe es Regeln mit
   Prozent (Unfall-Taggeld 80 % des versicherten Verdienstes, UVG Art. 17 Abs. 1, für Arbeitslose
   anders, Abs. 2; Höchstverdienst UVV Art. 22 Abs. 1). Vorschlag: **nicht nennen**, wie bei
   `/arbeitslosigkeit/`; Fristen und Schwellen aus dem Gesetz (dritter Tag, acht Stunden, 40 %, ein
   Jahr, 30 Tage beim Vorbescheid) schon.
3. **IV als Teil oder eigene Seite?** Vorschlag: hier ein Teil, eine eigene IV-Seite später, falls
   der Teil zu lang wird.
4. **Mehrere App-Knöpfe pro Seite:** Sollen Teil 2, 3 und 5 je direkt in den passenden App-Teil
   führen? Das wäre neu und betrifft alle Erklärseiten (`build-seiten.mjs`), also eine eigene Aufgabe.
5. **Atlas-Karten:** Einverstanden mit IV-Rentenquote, Kosten je versicherte Person, Taxpunktwert?
   Die IV-Quote kann als Urteil über einen Kanton missverstanden werden.
6. **Zusatzversicherung erwähnen?** Ein Satz, dass sie freiwillig ist und Gesundheitsfragen stellen
   darf, hilft vielen, braucht aber eine VVG-Quelle.
7. **Militärversicherung:** ein Satz für Dienstleistende, oder weglassen?
8. **Kündigung während Krankheit** (Sperrfristen, OR Art. 336c) gehört eher zu einer Arbeits-Seite —
   hier weglassen?

---

## Prüfungen

### Link-Prüfung (`link-checker`, 30.11.2026)
22 Links geprüft (Status, Umleitungsziel, Inhalt; PDFs mit `pdftotext`, Fedlex per SPARQL gegen die
SR-Nummer). **Eingearbeitet:**
- UVV-Link zeigte auf die **VUV** (Unfallverhütung, SR 832.30) → ersetzt durch `eli/cc/1983/38_38_38`
  (UVV, SR 832.202). Daran hängt die Acht-Stunden-Regel.
- ch.ch: beide Links **nicht belegbar** (jeder Pfad liefert 200) → gestrichen, vor dem Bau im Browser
  suchen.
- Übersicht ahv-iv.ch: Zielpfad nach Umleitung eingetragen; Merkblatt 4.12 mit Stand 1.1.2024.
- «amtlich» bei der Informationsstelle AHV/IV: Beteiligung BSV nicht belegt, so vermerkt.

Bestätigt: alle übrigen Fedlex-Erlasse, Merkblätter 4.01/4.04/4.12/4.13/6.05, BAG Unfallversicherung,
BSV IV und Statistik IV (Kantonstabelle Dezember 2025 vorhanden), Suva (nennt Versicherung der
Arbeitslosen), BAG EFIND 2024 (nach Wohnkanton gegliedert), Swiss Cancer Screening (richtig als
«keine Behörde»). Nicht geprüft vom Link-Checker: Artikelanker und Wortlaut → Fachprüfung.

### Fachprüfung (`swiss-precision-pruefer`, 30.11.2026)
Jede Stelle aus (b) und (g) Frage 2 **am Volltext** nachgelesen (Fedlex-SPARQL, Dateispeicher).
Fassungen: ATSG 1.1.2024, UVG 1.1.2026, UVV 1.1.2026, KVG 1.7.2026, IVG 1.1.2026, IVV 1.6.2025,
OR 1.10.2026, BVG 1.1.2025, MVG 1.1.2024, VVG 1.1.2024. Für UVV, IVG, IVV, BVG und OR ist die
nächste Fassung verglichen, ohne Abweichung bei den zitierten Artikeln; KVG (2028) und ATSG (2029)
nicht verglichen.

**Drei Blocker, alle eingearbeitet:**
1. Vorleistung: ATSG Art. 70 **Abs. 2 Bst. a**, und nur **auf Verlangen** (Abs. 1), nur für
   Behandlungen und Taggelder; Anmeldung bei allen Versicherungen (Abs. 3). → FAQ 2 neu.
2. Früherfassung: die **30-Tage-Schwelle gilt seit 1.1.2022 nicht mehr** (IVV Art. 1ter, AS 2021 706).
   → nicht nennen.
3. UVV-Link zeigte auf die VUV → korrigiert (deckt sich mit dem Link-Checker).

**Eingearbeitete Präzisierungen:** «ungewöhnlicher» äusserer Faktor; UVG Art. 6 Abs. 2 nah am
Wortlaut statt «auch ohne äusseren Faktor»; KVG Art. 1a Abs. 2 Bst. a–c; Arbeitsweg in **UVG Art. 7
Abs. 2** (nicht 8 Abs. 2); Suva über **UVG Art. 66 Abs. 3bis**; Selbständige über **KVG Art. 1a
Abs. 2 Bst. b** (nicht 8 Abs. 1); Meldung UVG Art. 45 Abs. 1 und 2 (auch an den Versicherer);
Beleg für «keine Franchise, kein Selbstbehalt» (UVG Art. 10 Abs. 1, 0 Treffer im Volltext);
KVG Art. 34 Abs. 1 für «gleiche Leistungen»; VVG Art. 4 statt «dürfen ablehnen»; OR Art. 324a Abs. 4
nur mit **schriftlicher** Abrede, NAV oder GAV; OR Art. 324b nur «für die beschränkte Zeit»;
ATSG Art. 6 vollständig; IVG **Art. 3abis/3b** statt 3a, Informationspflicht Abs. 3; IVG Art. 3c
Abs. 6 (Kürzung bei später Anmeldung); IVG Art. 28 «ohne wesentlichen Unterbruch» und
«Invaliditätsgrad»; Art. 28b nicht «stufenlos bis 100 %»; UVG Art. 18 ab 10 %; BVG Art. 23 Bst. a
mit 40 %; FAQ 4 ohne «Probezeit»; FAQ 5 mit Nachdeckung und Abredeversicherung (UVG Art. 3 Abs. 2
und 3) und Nachzahlung (KVG Art. 10 Abs. 2); MVG Art. 1a Abs. 1 Bst. a und n, UVG Art. 3 Abs. 4.

**Noch offen vor dem Bau:** ATSG Art. 60 (Beschwerdefrist) und UVG Art. 37/39 (Kürzungen) am Volltext
nachlesen; zwei frühere «Wortlaut der App»-Vermerke waren ungenau und sind korrigiert.

**Gesamturteil des Prüfers:** Fundstellen meist richtig und gut gewählt; nach den Korrekturen ohne
bekannte Fehler. Der fertige Seitentext braucht trotzdem eine zweite Fachprüfung, weil er neu
formuliert wird.

### Zweite Fachprüfung: die Ergänzungen (`swiss-precision-pruefer`, 06.12.2026)
Alle 14 neuen Stellen am Volltext gelesen (Fedlex-SPARQL und Dateispeicher, frisch geholt). Fassungen
am 6.12.2026: UVG 1.1.2026, UVV 1.1.2026, KVG 1.7.2026, KVV 22.10.2026, ATSG 1.1.2024, OR 1.10.2026,
MVG 1.1.2024, IVG 1.1.2026, VVG 1.1.2024. Spätere Fassungen verglichen für UVV und IVG (1.1.2027) und
OR (1.7.2027): bei den zitierten Stellen gleich. Für UVG, KVG, KVV, ATSG, MVG, VVG führt Fedlex noch
keine spätere Fassung (heisst: keine veröffentlicht, nicht: keine kommt).

**Eingearbeitet in die gebaute Seite:**
- Berufskrankheit (UVG Art. 9 Abs. 1–3): «oft», strenger Nachweis (vorwiegend / stark überwiegend).
- Ohne Anstellung (KVG Art. 1a Abs. 2 Bst. b): das Gesetz nennt keine Schüler und Studierenden, die
  Gruppe folgt aus UVG Art. 1a → als Beispiele formuliert. Kinder: Kostenanteil kleiner (KVG Art. 64
  Abs. 4), **nicht** «keine Franchise» (Eltern können eine wählen, KVV Art. 93; ab 19 gilt Erwachsenenfranchise).
- UVV Art. 11: «Unterlagen aufbewahren» als «Unser Rat» gekennzeichnet (steht nicht im Gesetz).
- Grobfahrlässigkeit (UVG Art. 37 Abs. 2): nur Taggelder, nur erste zwei Jahre, nur Freizeit.
  Wagnis (UVG Art. 39, UVV Art. 50): alle Geldleistungen halbiert, in schweren Fällen verweigert,
  Rettungen ausgenommen. Behandlung nie gekürzt.
- Ausland (KVV Art. 36 Abs. 2, 4, 5): Notfall nur bei vorübergehendem Aufenthalt; höchstens das
  Doppelte; Europa mit Leistungsaushilfe; Reise zur Behandlung ist kein Notfall.
- Rückgriff (ATSG Art. 72 Abs. 1): «zahlt trotzdem» statt «zahlt zuerst».
- Kind krank: allein **OR Art. 329h**, bezahlter Urlaub bis drei Tage pro Fall, höchstens zehn im Jahr
  (nicht OR 324a). Art. 329i (schwer krankes Kind) ändert sich ab 1.7.2027 (AS 2026 433) → hier nicht
  erwähnt, gehört zur Seite `pflege`.
- Rechnung (KVG Art. 42 Abs. 1–3): Tiers garant als Regel, Kopie unaufgefordert beim Tiers payant.
  Neu seit 1.7.2026: elektronische Rechnung, auf Verlangen gratis auf Papier (Abs. 3ter), nicht erwähnt.
- Kündigungsschutz (OR Art. 336c Abs. 1 Bst. b, 2): 30 / 90 / 180 Tage, nur ohne eigenes Verschulden,
  Kündigung nichtig bzw. Frist steht still.
- IV-Rente (IVG Art. 28 Abs. 1 Bst. c, 28b Abs. 2–4): Stufen vollständig genannt.
- Unfall-Taggeld (UVG Art. 15 Abs. 2–3, 16 Abs. 2, 17 Abs. 1–2): «bei voller Arbeitsunfähigkeit», letzter
  Lohn bis Obergrenze, Arbeitslose wie ALV.
- Beschwerdeweg: bei der IV keine Einsprache (IVG Art. 69), darum ATSG Art. 60 Abs. 1 richtig. Bei
  Unfall- und Krankenversicherung käme zuerst die Einsprache (ATSG Art. 52) — auf der Seite nicht
  behandelt; Kandidat für eine spätere Ergänzung.

**Übersetzungen** (fr/it/en/rm, Entwurf, noindex) ohne Prozentzahlen; Brüche und Vielfache («vier
Fünftel», «das Doppelte») bleiben, wie auf der AHV-Seite schon üblich. Unsichere romanische Begriffe
für die Gegenlesung: Verletzungsnamen in Teil 1, «preavis», «opposiziun», «satisfacziun»,
«negligientscha greva».

### Schlussprüfung des fertigen Texts (`swiss-precision-pruefer`, 06.12.2026)
Ganzer deutscher Text Satz für Satz gegen die Volltexte. **Kein Blocker**, alle Prozentzahlen und
Fristen stimmen (IVG Art. 28b Abs. 4 Zeile für Zeile verglichen). Zwölf Präzisierungen eingearbeitet,
die wichtigsten:
- **Meldung ist nicht Anmeldung** (IV): Die Meldung zur Früherfassung (IVG Art. 3abis, 3b) startet keine
  Frist; die sechs Monate bis zur Rente laufen erst ab der Anmeldung (ATSG Art. 29 Abs. 1; IVG Art. 29
  Abs. 1). Jetzt fett im Text, Bild «Früh anmelden». Kürzung bei später Anmeldung nur nach Aufforderung
  (IVG Art. 3c Abs. 6, 7b Abs. 2 Bst. a).
- Grobfahrlässigkeit: Kürzung ist **zwingend** («werden gekürzt»), bei Angehörigen höchstens die Hälfte.
- Vorleistung der Kasse: Taggeld nur mit KVG-Taggeldversicherung.
- OR Art. 324b richtig aufgeteilt (Wartezeit Abs. 3, Differenz Abs. 1 und 2).
- Kündigungsschutz nur bei Arbeitsunfähigkeit, nicht bei Krankheit allein.
- Vorspann: «Diese Bundesgesetze gelten …» statt «Alle diese Regeln …» (Lohnfortzahlungsdauer und
  kantonale Hilfen sind nicht überall gleich).
- Zähne mit vollem Tatbestand (KVG Art. 31), Gerichtsgebühr (IVG Art. 69 Abs. 1bis), Rückfälle mit
  Einschränkung, Stand-Zeile um KVV, MVG, VVG ergänzt, Pro Infirmis vorsichtig formuliert.
- Dazu die meisten «kann verbessert werden»: Unfalltag, Referenzalter, Liste des Bundesrats, allgemeine
  Abteilung, Arbeitslose melden der ALV, EU/EFTA, Spital immer direkt.
**Bewusst nicht eingearbeitet:** OR Art. 329i (schwer krankes Kind, ändert 1.7.2027) → Seite `pflege`;
Einsprache bei Unfall- und Krankenversicherung (ATSG Art. 52) → spätere Ergänzung; ein Satz, dass die
Gerichte die Lohnfortzahlung je nach Kanton verschieden rechnen → ohne geprüfte Quelle weggelassen.

## Atlas-Teil «Gesundheit» gebaut (07.12.2026)

Vier Karten in `/kantonsatlas/`, Teil «9. Gesundheit» (Befunde neu Teil 10), Farbe Hagebutte (Farbe des
Lebensbereichs Gesundheit, `src/data/lebensbereiche.js`; vier Stufen mit derselben Leuchtdichte wie die
Heidelbeere, Wächter `atlasStufenAbstand.test.js`).

| Karte | Daten | Herkunft |
|---|---|---|
| IV-Rentenquote | `iv_quote.json` (neu im Kantonsatlas-Repo, Commit `4ac51e9`, per `kantonsatlas-abgleich.mjs` übernommen) | BSV, Kantonsgrafik Dez. 2025 (Datawrapper-Datensatz), IV-Statistik 2025 (Schweiz 4,17 %, Definition) |
| Kosten der Grundversicherung je Person | `okp_kosten.json` (ebenso) | BAG EFIND 2024, Tabelle 1.1 (brutto; netto liegt daneben) |
| Taxpunktwert beim Arzt | App-Daten `TAXPUNKTWERT` (`src/data/kvgLeistungen.js`) | je Kanton die Belege aus `TAXPUNKTWERT_QUELLEN`; die 8 Kantone ohne Beleg 2026 schraffiert, ohne Stufe, in der Tabelle getrennt unten |
| Mammografie-Programm | App-Daten `MAMMO_KANTONE_OHNE_PROGRAMM` | Swiss Cancer Screening (Dachverband, keine Behörde), nachgeprüft 29.11.2026 |

Verdrahtet: Brillen (Person: Mammografie; Kanton: IV, Kosten, Taxpunkt; Stiftung: IV), Werkzeug-Link
Taxpunkt → `kvg`, App `KANTONSKARTE.kvg` → Taxpunkt-Karte, `ZUM_VERSTEHEN.notfall` mit allen vier Karten.
**Nicht gebaut:** die aufklappbare Karte direkt im Werkzeug (`VERSTEHEN`, `src/data/kantonskarten.js` über
`scripts/app-verstehen.mjs`).

**Geprüft:** Fachprüfung (`swiss-precision-pruefer`): alle Werte 1:1 mit den Rohquellen (26 Kantone + CH),
KVG-Satz am Volltext richtig; eingearbeitet: Definition «ständige Wohnbevölkerung bis zum AHV-Alter» ohne
«alle», Kostenlegende mit Spitalbeitrag und KVG Art. 49a, Arztrechnung nur für ärztliche Leistungen,
Hinweis «meist vorläufig festgesetzt», BL und JU «nicht gesichert», richtige Herausgeber LU, UR, OW, NW, SZ,
SO-Gruppe, Vorbehalt ohne Gegenbehauptung, erster Satz nicht mehr «überall dieselben Ansprüche», KVG als
Quelle. Sozio-Prüfung (`sozio-pruefer`): kein Blocker; eingearbeitet: Kostenkarte zeigt Kosten, nicht
«was die Kasse bezahlte»; Altersvorbehalt auch bei den Kosten; Renten ins Ausland und Versicherte im
Ausland fehlen (genannt); IV-Rente als Versicherungsleistung, Brillen-Fragen «Sozialleistungen und Renten»;
Taxpunkt-Tabelle ohne stille Rangliste. **Offen:** untere Altersgrenze der «versicherten Bevölkerung» beim
BSV klären; Altersgruppe der Mammografie-Programme und Einladung per Brief an der Quelle belegen; prüfen,
ob EFIND 2025 erschienen ist.

## Copy- und Barrierefreiheitsprüfung (07.12.2026)

**Copy (`copy-pruefer`), kein Blocker, eingearbeitet:** «Arbeitslosenentschädigung» statt «Arbeitslosengeld»;
«8 Stunden pro Woche» ausgeschrieben, Unfallversicherung der Arbeitgeberseite statt «über die Stelle»; kein
generisches «für den»; lange Sätze geteilt (Berufskrankheit, Unfallmeldung, Lohnfortzahlung, IV-Rente);
Rentenstufen als Zeilen; «Eine Meldung ersetzt Ihre eigene Anmeldung nicht» vorangestellt, Kürzung ohne
Drohton; Ausland-Satz freundlicher; Vorspann mit leichterem Gesetzesteil; Atlas: «Taxpunktwert in der
Arztpraxis» statt «beim Arzt», klarer Satz zu Genehmigung und Festsetzung, Mammografie-Satz nicht mehr
zirkulär, Legenden kürzer, «Sozialhilfe» statt «Fürsorge». **Bewusst nicht:** Prozent-Stufen in den
Übersetzungen (Entscheid: Übersetzungen ohne Sätze); «vier Fünftel» bleibt Wortlaut von OR Art. 324b.

**Barrierefreiheit (`a11y-pruefer`), ein Blocker, behoben:** Das Schraffur-Muster lag in der ersten Karte
und fiel bei gewählter Brille weg; jetzt im SVG der Taxpunkt-Karte (im Browser mit `#fuer-kanton`
geprüft). Dazu: Taxpunkt-Tabelle mit `thead`/zwei `tbody`; Listen ohne Reihenfolge als `ul`; der App-Link
«So funktioniert das, ausführlich erklärt» mit 44 px Tippziel (gilt für alle Werkzeuge mit diesem Link).

**Rechtsprüfung (`rechts-pruefer`):** am 07.12.2026 von Stebler Studios angehalten, nicht durchgeführt.

## Rechtsprüfung (`rechts-pruefer`, 07.12.2026, nach Zuruf Stebler Studios «Erst Rechtsprüfung, dann pushen»)
Kein Blocker. Disclaimer, Stand-Zeile, Quellen-Einordnung (amtlich/nicht amtlich, Herausgeber,
Drittorganisationen neutral) und noindex der Übersetzungen in Ordnung. **Eingearbeitet (alle Sprachen):**
- IV: nicht «die Frist läuft erst ab der Anmeldung» — das Wartejahr läuft ab Beginn der Arbeitsunfähigkeit
  (IVG Art. 28 Abs. 1 Bst. b), ab der Anmeldung nur die sechs Monate (IVG Art. 29 Abs. 1). Text und Bild korrigiert.
- Einzelzimmer: «über die obligatorische Unfallversicherung nicht gedeckt; eine Zusatzversicherung kann es decken».
- Rückfälle: «sofern der Zusammenhang mit dem Unfall feststeht» statt Zusage.
- FAQ Dritte: kein absolutes «Nein», Kostenbeteiligung und Sachschaden ergänzt.
**Geprüft und belassen:** OR Art. 329h nennt «höchstens zehn Tage pro Jahr» für alle Familienmitglieder, auch
Kinder (Fedlex, OR Fassung 1.10.2026, Volltext gelesen) — der Text gibt den Wortlaut richtig wieder.
**Offen, nicht auf diesem Zweig:** «Inhaltlich geprüft: November 2026» ist das sprachweite Datum (`GEPRUEFT`)
und passt für diese Seite nicht (Bau-Änderung für alle Seiten nötig); «Verfügung der zuständigen Stelle» in
`vorbehaltSaetze` gehört zu PR #950.

## Nachtrag · 21.12.2026 · die drei offenen Quellenfragen

1. **Untere Altersgrenze der «versicherten Bevölkerung» (IV-Rentenquote).** IV-Statistik 2025, Hinweise:
   «ständige Wohnbevölkerung per Jahresende, gegliedert nach Alter (bis AHV-Alter)», Werte des Vorjahres
   (https://www.bsv.admin.ch/dam/de/sd-web/99WlVbmoEw8O/iv_stat_2025_DE.pdf). Eine Untergrenze nennt die
   Statistik nicht. «18 Jahre bis AHV-Alter» steht nur im BSV-Hintergrunddokument zum Rentenanstieg
   (12.02.2026), nicht für die Kantonstabelle. **Text belassen**: «wohnen in der Schweiz und haben das AHV-Alter
   noch nicht erreicht» ist der Wortlaut der Statistik. «Ab 18» wird nicht behauptet, solange es für diese
   Tabelle nicht wörtlich belegt ist.
2. **Mammografie.** Swiss Cancer Screening, Seite «Teilnahme»: «Alle Frauen zwischen 50 und 69/74 Jahren»,
   Einladung alle 2 Jahre; das Programm donna nennt 50 bis 75 und «schriftlich». **«Per Brief» ist nur für
   donna belegt** → Legende geändert: «lädt Frauen ab 50 Jahren alle zwei Jahre ein; bis zu welchem Alter,
   legt jedes Programm selbst fest», neue Quelle `swissCancerScreeningTeilnahme`.
   Gleicher Satz «per Brief» steht auf `main` in der App (`src/i18n/*.js`, `mammoGeoNote`): nicht auf diesem
   Zweig geändert, eigener kleiner Schritt (fünf Sprachen).
3. **EFIND 2025 ist erschienen** (BAG, 24.09.2026, Datenjahr 2025;
   https://www.bag.admin.ch/de/individualdaten-krankenversicherung-statistik, Tabelle 3.1 brutto/netto). Die
   Kostenkarte zeigt weiter EFIND 2024. **Offen:** `okp_kosten.json` im Kantonsatlas-Repo auf 2025 nachziehen
   (Daten herunterladen, Abgleich, Fachprüfung) — braucht Stebler Studios' Ja zum Herunterladen.
