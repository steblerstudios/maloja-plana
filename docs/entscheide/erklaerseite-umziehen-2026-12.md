# Erklärseite «Umziehen» — Konzept

Stand 06.12.2026 · Arbeitstitel · **Konzept, nicht gebaut.** Gebaut wird erst nach dem ausdrücklichen Ja von
Stebler Studios. Herleitung: Landkarte `docs/karten/app-ueberblick.html`, Teil «Wo etwas fehlt»
(`docs/entscheide/app-ueberblick-2026-11.md`): Bereich Wohnen, 15 Verweise im Code, Rang 8 von 10.

Die Seite spiegelt zwei App-Seiten:

| App-Seite (`view`) | In der App heisst sie | Datei | Verweise im Code |
|---|---|---|---|
| `umzug` | Umzug (Ablauf, 4 Schritte: Adresse · Gemeinde · Nachführen · Kündigen) | `src/UmzugAblauf.jsx` | 12 |
| `zusammenziehen` | Zusammenziehen ohne Trauschein (5 Schritte) | `src/Zusammenziehen.jsx` | 3 |

Woher die 12 Verweise auf `umzug` kommen (gezählt 06.12.2026): Knöpfe in `BewilligungFristen.jsx`,
`Einbuergerung.jsx`, `Zusammenziehen.jsx`, `Trennung.jsx`, `WohnungGekuendigt.jsx`, `Wegzug.jsx` (2×),
`BetreibungsAuszug.jsx`, `bereiche/wohnen/zuhause.jsx`, dazu «Verwandte Abläufe» in `config/ablaufVerwandte.js`.
Der Umzug ist also eine **Drehscheibe**: viele Lebenslagen enden mit «und dann ziehe ich um».

---

## (a) Wer liest die Seite, und welche eine Frage beantwortet sie?

**Wer liest:**

- Menschen, die eine neue Wohnung haben oder suchen und wissen wollen, was alles dazugehört — oft zum ersten
  Mal (junge Erwachsene, erste eigene Wohnung) oder zum ersten Mal über die Kantonsgrenze.
- Paare, die zusammenziehen, ohne zu heiraten, und sich fragen, was das rechtlich heisst.
- Menschen aus dem Ausland mit Bewilligung L oder B, die innerhalb der Schweiz umziehen wollen
  (dort ist ein Kantonswechsel nicht frei — ein Punkt, an dem man sich wirklich schaden kann).
- Menschen, die über die App-Seiten Trennung, Wohnung gekündigt oder Einbürgerung hierher kommen.

**Die eine Frage:**

> **«Ich ziehe um — was muss ich wann erledigen, und was ändert sich danach für mich?»**

Die Seite erklärt das *Warum* hinter den Schritten (warum die Gemeinde es wissen muss, warum der Kanton am
31. Dezember zählt, warum die Prämie mitzieht). Die App führt durch die Schritte selbst. Dieselbe Arbeitsteilung
wie bei `/krankenkasse/` (verstehen) und dem Prämienrechner (tun).

**Was die Seite nicht beantwortet** (Abgrenzung, siehe f): wann die Vermieterschaft kündigen darf, ob eine
Mieterhöhung zulässig ist, wer Mietbeiträge bekommt — das ist die Seite «Mieten». Ins Ausland wegziehen und
aus dem Ausland zuziehen — das ist die Seite «Aufenthalt, Bewilligung, Einbürgerung».

---

## (b) Gliederung

Form wie die bestehenden Erklärseiten: Vorspann, nummerierte Teile als Fragen (mit `schichten`: Bild · ein Satz ·
aufklappbarer Text · Wege), Häufige Fragen, Quellen, Weiterlesen. Acht Teile, wie `/krankenkasse/`.

**Titel (Vorschlag):** «Umziehen in der Schweiz: was dazugehört»
**Brotkrume:** «Umziehen erklärt» · **Kicker:** «Umziehen erklärt» · **Inhaltstitel:** «Acht Fragen»

**Vorspann (Entwurf, ohne Zahlen):**
Ein Umzug ist mehr als Kisten tragen. Die Gemeinde muss wissen, wo Sie wohnen, weil daran vieles hängt: wer Ihre
Steuern bekommt, welche Prämie Sie zahlen, wo Sie abstimmen. Diese Seite erklärt, was wann zu tun ist und warum —
und was sich ändert, wenn Sie in einen anderen Kanton ziehen oder mit jemandem zusammenziehen.

### 1. Warum muss ich mich bei der Gemeinde melden?

- Kern: Jede Gemeinde führt ein Einwohnerregister. Der Bund verpflichtet die **Kantone**, dafür zu sorgen,
  dass man sich innert **14 Tagen nach dem Umzug** meldet [[q:rhg]] Art. 11 lit. a. Die Pflicht selbst und das
  Verfahren stehen also im **kantonalen** Recht. Formulierung wie ch.ch: «in der Regel innert 14 Tagen» bei der
  neuen Gemeinde anmelden, bei der alten abmelden; wer in derselben Gemeinde umzieht, meldet der
  Einwohnerkontrolle die neue Adresse [[q:chch]].
  > ⚠️ Die App sagt heute «14 Tage nach dem Umzug (RHG Art. 11)» und klingt, als stünde die Pflicht direkt im
  > Bundesgesetz. Inhaltlich richtig, die Zuschreibung ungenau. Nachbessern in der App: eigene kleine Aufgabe,
  > nicht Teil dieser Seite (siehe g, Frage 8).
- Was man mitbringt: Ausweis, Mietvertrag; wer neu zuzieht, je nach Gemeinde weitere Papiere (Heimatschein
  bei Schweizerinnen und Schweizern nur noch, wo die Gemeinde ihn verlangt — **nicht belegt, nicht schreiben,
  bevor geprüft**).
- Warum: Das Register speist Steuern, Stimmregister, Schulen, Serafe — ohne Meldung stimmt vieles nicht.
  (Nur schreiben, was im RHG Art. 2/Art. 14 belegt ist.)
- Wer zu spät kommt: «Melden Sie sich trotzdem sofort an — die Gemeinde sagt, was gilt» (wie die App). Bussen
  sind kantonal; **keine Beträge nennen**.
- Knopf: «Umzug Schritt für Schritt» → `/app/#umzug`.

### 2. Geht das auch online? (eUmzugCH)

- Kern: Viele Gemeinden nehmen den Wohnortwechsel online über eUmzugCH an [[q:eumzug]], [[q:chch]] — für
  handlungsfähige Erwachsene, nicht für Wochenaufenthalt (laut ch.ch). Nicht überall; ob die eigene Gemeinde
  mitmacht, zeigt eumzug.swiss nach Eingabe der Adresse. **Keine Zahl und keine Liste der Kantone nennen**
  (nicht belegt: die Seite ist eine reine JavaScript-Anwendung, eine datierte Liste fand sich nicht).
  Herausgeber (eOperations Schweiz) nur aus Sekundärquellen → auf der Seite nicht nennen, bis amtlich belegt.
- Wichtig ehrlich sagen: Online ersetzt die Meldung, nicht die Frist.

### 3. Wer muss die neue Adresse noch wissen?

- Kern: Die Gemeinde meldet nicht alles weiter. Selbst melden: Post (Umzug melden, auf Wunsch mit
  Nachsendung) [[q:post]], Krankenkasse, Arbeitgeber, Bank, Versicherungen (Hausrat, Haftpflicht, Auto), Abos.
  Ausgleichskasse und Steueramt: je nach Kanton automatisch oder selbst — **nicht belegt, nicht pauschal sagen**.
  Preise der Post nicht nennen (ändern sich; die Seite sagt «ab CHF 35.00», Stand 06.12.2026).
- Führerausweis: neue Adresse innert **14 Tagen** der Behörde am neuen Wohnsitz melden [[q:vzv]] Art. 26 Abs. 2.
- Fahrzeug: Wechselt der Standortkanton, braucht es einen neuen Fahrzeugausweis; Änderungen sind innert
  **14 Tagen** zu melden [[q:vzv]] Art. 74 Abs. 1 lit. b, Abs. 5. Massgebend ist der **Standort** des Fahrzeugs
  (Art. 77), nicht direkt der Wohnsitz — so genau schreiben.
- Militär: Militärdienstpflichtige (auch Stellungspflichtige) melden die neue Adresse innert **14 Tagen** dem
  Kreiskommando des Wohnsitzkantons [[q:mg]] Art. 27 Abs. 1 lit. b, [[q:mdv]] Art. 41 Abs. 1. **Zivildienst: nicht belegt → nicht schreiben.**
- Hund: Adressänderung innert **zehn Tagen** der zuständigen Stelle des neuen Wohnsitzes melden, sie trägt sie in
  die Datenbank ein [[q:tsv]] Art. 17d Abs. 3, 17e. Den Namen «AMICUS» nur mit eigener amtlicher Quelle.
- Knopf: «Adressänderungs-Brief erstellen» → `/app/#briefe`; Merkliste im Ablauf → `/app/#umzug`.

### 4. Wie komme ich aus der alten Wohnung heraus?

*Nur die Seite der Mieterin, des Mieters, der selbst kündigt. Wenn die Vermieterschaft kündigt: Seite «Mieten».*

- Kündigungsfrist für Wohnungen: **drei Monate** auf einen ortsüblichen Termin [[q:or]] Art. 266c; schriftlich
  (Art. 266l Abs. 1; das amtliche Formular braucht nur die Vermieterschaft, Abs. 2). Ein Vertrag kann eine
  längere Frist oder andere Termine vorsehen (Art. 266a Abs. 1) — «steht im Mietvertrag».
- Familienwohnung: Bei Ehe braucht die Kündigung die ausdrückliche Zustimmung der Ehepartnerin oder des
  Ehepartners [[q:or]] Art. 266m; gilt sinngemäss für eingetragene Partnerschaften. Ohne Zustimmung ist die
  Kündigung nichtig (Art. 266o).
- Früher raus: mit einer zahlungsfähigen, zumutbaren Ersatzmieterin oder einem Ersatzmieter, die oder der den
  Vertrag zu den gleichen Bedingungen übernimmt [[q:or]] Art. 264.
- Knopf: «Zur Mietkündigung» (Briefvorlage) → `/app/#briefe` bzw. Schritt 4 im Ablauf.

### 5. Was passiert bei der Wohnungsabgabe und mit der Kaution?

- Abgabe: Die Vermieterschaft prüft die Wohnung und muss Mängel, für die Sie haften, sofort melden
  [[q:or]] Art. 267, 267a; meldet sie erkennbare Mängel nicht sofort, verliert sie ihre Ansprüche (Art. 267a
  Abs. 2). Was durch vertragsgemässen Gebrauch abgenutzt ist, schulden Sie nicht (Art. 267
  Abs. 1 — Wortlaut beim Bau übernehmen).
- Kaution: höchstens **drei Monatszinse**, bei einer Bank auf einem **Sparkonto oder Depot auf Ihren Namen**
  [[q:or]] Art. 257e (nicht «Sperrkonto» schreiben — das Wort steht nicht im Gesetz). Wann sie freigegeben wird
  (Art. 257e Abs. 3) — Wortlaut übernehmen, keine eigene Frist erfinden.
- Neue Wohnung: Den Anfangsmietzins kann man unter bestimmten Voraussetzungen innert **30 Tagen** nach der
  Übernahme bei der Schlichtungsbehörde anfechten [[q:or]] Art. 270 Abs. 1 lit. a, b — **nur dieser Satz und
  Verweis auf die Seite «Mieten»**, dort gehört es hin.

### 6. Was ändert sich, wenn ich den Kanton wechsle?

- Steuern: Wer innerhalb der Schweiz umzieht, ist für das **ganze Jahr** dort steuerpflichtig, wo er oder sie
  am Ende der Steuerperiode wohnt [[q:sthg]] Art. 4b Abs. 1, [[q:dbg]] Art. 105 Abs. 1. Ausnahme:
  Kapitalleistungen aus Vorsorge werden dort besteuert, wo man bei der Fälligkeit wohnt (StHG Art. 4b Abs. 1
  Satz 2, DBG Art. 105 Abs. 4). Die Steuerperiode ist das Kalenderjahr (DBG Art. 40 Abs. 1). Eine Liegenschaft im
  alten Kanton bleibt dort steuerpflichtig (StHG Art. 4b Abs. 2).
- **Quellensteuer gilt anders:** Dort zählt der Wohnkanton im Zeitpunkt jeder einzelnen Lohnzahlung (DBG Art. 105
  Abs. 1 behält Art. 107 vor; DBG Art. 107 Abs. 1 lit. a, StHG Art. 38 Abs. 1 lit. a). Wichtig für die
  Leserinnen und Leser von Teil 7. Auf der Seite: «Zahlen Sie Quellensteuer, gilt etwas anderes — fragen Sie das
  Steueramt.»
- Prämie: «Massgebend ist der Wohnort der versicherten Person» [[q:kvg]] Art. 61 Abs. 2; die Prämienregionen legt
  das EDI fest (Abs. 2bis) [[q:regionen]]. **Ab wann die neue Prämie gilt und ob man den Umzug melden muss, ist
  nicht belegt** (KVV durchsucht, keine Norm gefunden) → auf der Seite nur: «Melden Sie der Krankenkasse die neue
  Adresse; sie sagt Ihnen die neue Prämie.»
- Kassenwechsel: Muss man die Kasse verlassen, weil sie am neuen Wohnort nicht tätig ist, endet die Versicherung
  mit dem Umzug [[q:kvg]] Art. 7 Abs. 3. Sonst gelten die üblichen Wechseltermine (KVG Art. 7 Abs. 1 und 2).
  (Nicht so schreiben: «Ein Umzug ist kein Wechselgrund» — steht nicht im Gesetz. Nicht belegt: ob eine neue
  Prämie wegen Regionswechsel das Wechselrecht nach Art. 7 Abs. 2 auslöst; Sonderregeln bei Hausarzt- und
  HMO-Modellen.)
- Fahrzeug (siehe 3), Schule, Hund: kantonal.
- **Hier keine Kantonszahlen.** Ein Satz und ein Weg: «Wie gross die Unterschiede sind, zeigt die Seite Kantone im
  Vergleich» → `/kantone-im-vergleich/` und die Karten im Atlas (siehe e). Die Seite wiederholt keine Zahlen,
  die dort schon stehen und gegengelesen sind.
- Knöpfe: «Krankenkassen-Prämie prüfen» → `/app/#praemien`; «Steuern ansehen» → `/app/#tax`.

### 7. Ich habe eine Bewilligung L oder B — darf ich einfach umziehen?

- Gemeinde oder Kanton wechseln: spätestens nach **14 Tagen** am neuen Ort anmelden und in derselben Frist am
  alten Ort abmelden [[q:vzae]] Art. 15 Abs. 1. (Für den Umzug innerhalb derselben Gemeinde fand sich keine
  Bundesnorm → kantonal, nicht schreiben.)
- In einen anderen Kanton: Mit **L oder B** muss man die Bewilligung des neuen Kantons **im Voraus** beantragen
  [[q:aig]] Art. 37 Abs. 1. Mit **B** besteht ein Anspruch darauf, wenn man nicht arbeitslos ist und kein
  Widerrufsgrund nach Art. 62 Abs. 1 vorliegt (Abs. 2); mit **C**, wenn kein Widerrufsgrund nach Art. 63 vorliegt
  (Abs. 3). Für einen vorübergehenden Aufenthalt braucht es keine Bewilligung (Abs. 4).
  > ⚠️ Die App (`umzug.step2Text_extra`) nennt nur die Bewilligungspflicht für L und B; der Anspruch für B fehlt.
  > Nicht falsch, aber unvollständig — Hinweis für eine eigene App-Aufgabe (g, Frage 8).
- Ruhig formulieren, keine Angst-UX: «Fragen Sie vor dem Umzug beim Migrationsamt des neuen Kantons.»
- Knopf: «Aufenthalt und Fristen» → `/app/#bewilligung`.

### 8. Wir ziehen zusammen, ohne zu heiraten — was gilt?

Fasst die App-Seite `zusammenziehen` zusammen, ohne neue Aussagen:

- Gemeinsam mieten: Unterschreiben beide, haften beide für den ganzen Mietzins [[q:or]] Art. 143, 144, 544 Abs. 3;
  der Schutz der Familienwohnung gilt nicht (Art. 266m). Dass nur gemeinsam gekündigt werden kann, folgt aus der
  Rechtsprechung, nicht aus diesen Artikeln → ohne Artikel schreiben oder eine Quelle zur Rechtsprechung suchen. (544 Abs. 3: solidarisch
  «unter Vorbehalt anderer Vereinbarung». Dass gemeinsames Mieten meist eine einfache Gesellschaft ist, steht
  nicht im Gesetzestext, sondern ist Lehre und Rechtsprechung → so vorsichtig wie die App: «meist».)
- Was wem gehört: kein Güterrecht wie in der Ehe; ein Konkubinatsvertrag kann es festhalten [[q:or]] Art. 19.
- Erben und Vorsorge: kein gesetzliches Erbrecht [[q:zgb]] Art. 457 ff.; Testament oder Erbvertrag nötig
  (Art. 481, 505). Die Pensionskasse **kann** in ihrem Reglement eine Leistung vorsehen, etwa nach fünf Jahren
  ununterbrochenem Zusammenleben [[q:bvg]] Art. 20a Abs. 1 lit. a — nur wenn das Reglement es tut; nicht, wer
  schon eine Witwen- oder Witwerrente bezieht (Abs. 2). Keine
  Witwen- oder Witwerrente der AHV [[q:ahvg]] Art. 23, 24 (wie die App, dort geprüft).
- Im Ernstfall: Vertretungsrecht bei medizinischen Entscheiden erst nachrangig, und nur bei gemeinsamem Haushalt
  **und** regelmässigem persönlichem Beistand [[q:zgb]] Art. 378 Abs. 1 Ziff. 4; für Geld und Post braucht es
  einen Vorsorgeauftrag.
- Steuern: Jede Person füllt ihre eigene Erklärung aus [[q:dbg]] Art. 124; zusammengerechnet wird nur bei
  Ehe und eingetragener Partnerschaft (Art. 9 Abs. 1, 1bis). Gilt bis zur Individualbesteuerung: am 8. März 2026
  angenommen, soll laut ESTV spätestens am 1. Januar 2032 in Kraft treten (Beleg im Repo:
  `docs/sources/individualbesteuerung-status.md`). Art. 9 in der Fassung vom 2.9.2026 ist unverändert.
- Knöpfe: «Zusammenziehen ohne Trauschein» → `/app/#zusammenziehen`; «Vorsorgeauftrag und
  Patientenverfügung» → `/app/#vorsorgeauftrag`.

### Häufige Fragen (Entwurf, jede Antwort aus einem Teil oben, keine neue Aussage)

1. *Muss ich mich auch melden, wenn ich in derselben Gemeinde umziehe?* → Teil 1 (Adresswechsel melden).
2. *Ich habe die 14 Tage verpasst — was jetzt?* → sofort melden, die Gemeinde sagt, was gilt.
3. *Ich ziehe im Dezember um — wo zahle ich Steuern?* → Teil 6 (Kanton am Ende des Jahres).
4. *Ändert sich meine Krankenkassen-Prämie?* → Teil 6, plus Prämienrechner des Bundes.
5. *Muss ich bei einem Umzug die Krankenkasse wechseln?* → wenn die Kasse am neuen Ort nicht tätig ist, endet die
   Versicherung (KVG Art. 7 Abs. 3); sonst die üblichen Wechseltermine. Teil 6.
6. *Kann ich früher aus dem Mietvertrag?* → Teil 4 (Ersatzmieter).
7. *Bekomme ich die Kaution zurück?* → Teil 5.
8. *Wir wohnen zusammen — erbt mein Partner etwas?* → Teil 8.

### Quellen · Weiterlesen

- Quellen als nummerierte Belege wie `/krankenkasse/` (`[[q:schluessel]]`, Block «Amtliche Quellen» und
  «Weitere Quellen»), Liste unter (c).
- Weiterlesen: `/kantone-im-vergleich/`, `/kantonsatlas/` (Karten aus e), `/steuern/`, `/krankenkasse/`,
  `/praemienverbilligung/`, Seite «Mieten» (sobald gebaut), ch.ch zum Umzug.

---

## (c) Quellen

Gelesen 06.12.2026 im Wortlaut: Gesetzestexte über den Fedlex-Filestore (je die neueste deutsche Fassung, die
an diesem Tag gilt, ermittelt über den Fedlex-SPARQL-Endpunkt), Amtsseiten direkt. Form wie
`scripts/seiten/krankenkasse.mjs` (`key`, `herausgeber`, `titel`, `url`, `belegt`, `amtlich`).

| Schlüssel | Herausgeber · Titel (Fassung) | Belegt | Link |
|---|---|---|---|
| `rhg` | Bund, SR 431.02 · Registerharmonisierungsgesetz (1.1.2022) | Art. 11 lit. a, b: Auftrag an die Kantone, Meldung innert 14 Tagen nach dem Umzug | https://www.fedlex.admin.ch/eli/cc/2006/619/de#art_11 |
| `chch` | Bund und Kantone · ch.ch «Ab- und Anmelden bei der Wohngemeinde»; «Umzug»; Checkliste | «in der Regel innert 14 Tagen»; Umzug in derselben Gemeinde; eUmzugCH | https://www.ch.ch/de/wohnen/umzug/ab-und-anmelden-bei-der-wohngemeinde/ · https://www.ch.ch/de/wohnen/umzug/ |
| `eumzug` | eUmzugCH · Wohnortwechsel online melden | dass es das Angebot gibt; Teilnahme der Gemeinde | https://www.eumzug.swiss |
| `post` | Die Schweizerische Post · Umzug melden, Nachsendung (6, 12, 18 Monate) | Angebot, kein Preis auf der Seite | https://www.post.ch/de/empfangen/umzug |
| `aig` | Bund, SR 142.20 · Ausländer- und Integrationsgesetz (1.11.2026) | Art. 37 Abs. 1–4 (Kantonswechsel); Art. 12, 15 (Meldepflicht) | https://www.fedlex.admin.ch/eli/cc/2007/758/de#art_37 |
| `vzae` | Bund, SR 142.201 · VZAE | Art. 15 Abs. 1: 14 Tage an- und abmelden bei Wechsel von Gemeinde oder Kanton | https://www.fedlex.admin.ch/eli/cc/2007/759/de#art_15 |
| `sthg` | Bund, SR 642.14 · StHG (1.1.2025) | Art. 4b Abs. 1, 2: Kanton am Ende der Steuerperiode; Kapitalleistungen am Wohnort bei Fälligkeit; Liegenschaft; Art. 38 Abs. 1 lit. a (Quellensteuer) | https://www.fedlex.admin.ch/eli/cc/1991/1256_1256_1256/de#art_4_b |
| `dbg` | Bund, SR 642.11 · DBG (2.9.2026) | Art. 40 Abs. 1 (Steuerperiode); Art. 105 Abs. 1, 4, Art. 107 Abs. 1 lit. a (Quellensteuer); Art. 9 Abs. 1, 1bis; Art. 124 (eigene Erklärung) | https://www.fedlex.admin.ch/eli/cc/1991/1184_1184_1184/de#art_105 |
| `kvg` | Bund, SR 832.10 · KVG (1.7.2026) | Art. 61 Abs. 2, 2bis (Wohnort, Regionen); Art. 7 Abs. 1–3 (Ende bei Wegzug aus dem Tätigkeitsgebiet) | https://www.fedlex.admin.ch/eli/cc/1995/1328_1328_1328/de#art_61 |
| `regionen` | Bundesamt für Gesundheit · Prämienregionen (schon in `/krankenkasse/`) | Prämienregion je Gemeinde | https://www.bag.admin.ch/de/krankenversicherung-praemienregionen |
| `priminfo` | BAG · Prämienrechner (schon in `/krankenkasse/`) | eigene Prämie am neuen Ort | https://www.priminfo.admin.ch/de/praemien |
| `vzv` | Bund, SR 741.51 · Verkehrszulassungsverordnung (1.1.2026) | Art. 26 Abs. 2 (Führerausweis, 14 Tage); Art. 74 Abs. 1 lit. b, Abs. 5; Art. 77 (Standort) | https://www.fedlex.admin.ch/eli/cc/1976/2423_2423_2423/de#art_74 |
| `mg` | Bund, SR 510.10 · Militärgesetz | Art. 27 Abs. 1 lit. b | https://www.fedlex.admin.ch/eli/cc/1995/4093_4093_4093/de#art_27 |
| `mdv` | Bund, SR 512.21 · Verordnung über die Militärdienstpflicht | Art. 41 Abs. 1: 14 Tage, Kreiskommando | https://www.fedlex.admin.ch/eli/cc/2017/810/de#art_41 |
| `tsv` | Bund, SR 916.401 · Tierseuchenverordnung (1.11.2026) | Art. 17d Abs. 3 (Hund, 10 Tage), 17e | https://www.fedlex.admin.ch/eli/cc/1995/3716_3716_3716/de#art_17_d |
| `or` | Bund, SR 220 · Obligationenrecht (1.10.2026) | Art. 19, 143, 144, 257e, 264, 266a, 266c, 266l, 266m, 266o, 267, 267a, 270, 530, 544 | https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de#art_266_c |
| `zgb` | Bund, SR 210 · ZGB | Art. 378 Abs. 1 Ziff. 4, 457 ff., 481, 505 (wie App `zusammenziehen`) | https://www.fedlex.admin.ch/eli/cc/24/233_245_233/de#art_457 |
| `bvg` | Bund, SR 831.40 · BVG | Art. 20a Abs. 1 lit. a, Abs. 2 | https://www.fedlex.admin.ch/eli/cc/1983/797_797_797/de#art_20_a |
| `ahvg` | Bund, SR 831.10 · AHVG | Art. 23, 24 (wie App, dort geprüft) | https://www.fedlex.admin.ch/eli/cc/63/837_843_843/de#art_23 |

**Nicht belegt — auf der Seite nicht behaupten:** ab wann nach dem Umzug die neue Prämie gilt; dass man den
Umzug der Krankenkasse melden *muss* (empfehlen ja, Pflicht nein); Liste und Zahl der eUmzugCH-Gemeinden;
Herausgeber von eUmzugCH; Meldepflicht im Zivildienst; ob Ausgleichskasse und Steueramt automatisch informiert
werden; Bussen für verspätete Anmeldung; ob ein Regionswechsel das Wechselrecht nach KVG Art. 7 Abs. 2 auslöst;
Ausgang der Volksinitiative vom 29.11.2026 zur Besteuerung (im Repo nicht belegt).

**Linkprüfung:** siehe Abschnitt «Prüfungen» am Ende.

---

## (d) Knöpfe in die App und was in `ErklaerseiteLink.jsx` dazukäme

**Knöpfe auf der Erklärseite** (Website → App, wie E1):

| Teil | Knopf | führt nach |
|---|---|---|
| 1, 2, 3 | Umzug Schritt für Schritt | `/app/#umzug` |
| 3 | Adressänderungs-Brief erstellen | `/app/#briefe` |
| 4 | Zur Mietkündigung | `/app/#briefe` (Mietkündigung) |
| 6 | Krankenkassen-Prämie prüfen · Steuern ansehen | `/app/#praemien` · `/app/#tax` |
| 7 | Aufenthalt und Fristen | `/app/#bewilligung` |
| 8 | Zusammenziehen ohne Trauschein | `/app/#zusammenziehen` |

Ob die Knopf-Adressen genau so heissen, beim Bau gegen `src/utils/hashRouter.js` prüfen (der Wächter
`appZurErklaerseite.test.js` tut das für die Gegenrichtung).

**In `src/components/ErklaerseiteLink.jsx` käme dazu** (nur beschrieben, diese Sitzung ändert die Datei nicht):

```js
// ERKLAERSEITE — Link «Mehr dazu auf der Erklärseite» unter dem Werkzeug/Ablauf
umzug: '/umziehen/',
zusammenziehen: '/umziehen/#zusammenziehen',   // Anker auf Teil 8; Form wie KANTONSKARTE

// ZUM_VERSTEHEN.wohnen — heute leer ({ seiten: [], karten: [] })
wohnen: {
  seiten: [['/umziehen/', 'Umziehen'] /*, ['/mieten/', 'Mieten'] sobald gebaut */],
  karten: [[ATLAS + 'miete', 'Miete …'], [ATLAS + 'leer', 'Leerwohnungsziffer']],
},
```

Zwei Punkte zu `wohnen`:

- Der Kommentar in Zeile 63 sagt, Miete und Leerwohnungen stünden seit 20.11.2026 schon als Bilder im Kapitel
  (`bereiche/wohnen/zuhause.jsx`). Deshalb ist `karten` bewusst leer. Ob die beiden Karten **zusätzlich** als
  Link unten stehen sollen, ist eine Frage an Stebler Studios (g, Frage 4). `seiten` darf auf jeden Fall gefüllt
  werden — dort fehlt heute jede Erklärseite.
- Die Namen müssen die Titel über den Karten sein (Wächter vergleicht sie). Beim Bau aus
  `public/kantonsatlas/index.html` übernehmen.

Was **nicht** in `ErklaerseiteLink.jsx` gehört, aber dazukäme: Eintrag in `BetaGate.jsx` (Liste
`ERKLAERSEITEN`), `sitemap.xml`, Seite in `scripts/build-seiten.mjs` — jeweils von der Bau-Sitzung, nicht hier.

**Adresse der neuen Seite:** Vorschlag `/umziehen/` (Verb wie `/steuern/`? nein — wie `/arbeitslosigkeit/`
ein Thema). Alternative `/umzug/`. Bestehende Adressen werden nicht verschoben.

---

## (e) Karten im Kantonsatlas, die beim Umziehen helfen

Ziel: mindestens drei je Bereich. Für Wohnen gibt es **heute schon fünf passende Karten** im Atlas
(Anker in `public/kantonsatlas/index.html`, gezählt 06.12.2026):

| Karte (Anker) | Warum beim Umziehen | heute im Bereich Wohnen verlinkt? |
|---|---|---|
| `#karte-miete` | was eine Wohnung im neuen Kanton kostet | als Bild im Kapitel; `KANTONSKARTE.mietzins` |
| `#karte-leer` | wie schwer eine Wohnung zu finden ist | als Bild im Kapitel; **kein Link aus der App** (Lücke laut Landkarte) |
| `#karte-steuer` | Steuerlast am neuen Ort | nein (nur Finanzen) |
| `#karte-praemie` | Prämie im neuen Kanton | nein (nur Versicherungen) |
| `#karte-lastnachipv` | Prämienlast nach Verbilligung | nein (nur Versicherungen) |

Vorschlag: Teil 6 der Erklärseite zeigt **Steuer, Prämie, Miete** als Dreier-Set (wie die Bilder im Kapitel
Wohnen), mit dem Satz «Ihr Kanton und der neue Kanton im Vergleich». Damit wäre das Ziel «drei je Bereich» für
Wohnen erfüllt, **ohne neue Karte**.

Mögliche **neue** Karten (nur Ideen, jede braucht eine amtliche Datenquelle mit Kantonswerten):

| Idee | Datenquelle | Bewertung |
|---|---|---|
| Gemeinden mit eUmzugCH je Kanton | eUmzugCH-Teilnehmerliste | nur wenn die Liste amtlich und datiert ist; ändert sich laufend → eher nicht |
| Busse für verspätete Anmeldung | kantonale Gesetze | 26 Fundstellen, keine Sammelquelle → **nicht machen** |
| Leerwohnungsziffer nach Gemeinde | BFS Leerwohnungszählung | Daten gäbe es (BFS), wäre feiner als die Kantonskarte; Aufwand gross |

Empfehlung: keine neue Karte für diese Seite; die fünf bestehenden genügen.

---

## (f) Überschneidungen mit bestehenden Seiten

| Seite | Überschneidung | Regel |
|---|---|---|
| `/kantone-im-vergleich/` | Ihr Vorspann beginnt wörtlich mit «Wer in der Schweiz umzieht, wechselt oft mehr als die Wohnung». Prämie, Steuern, Miete je Kanton stehen dort mit Zahlen. | **Umziehen erklärt die Regeln** (welcher Kanton zählt, ab wann), **Kantone im Vergleich zeigt die Zahlen**. Teil 6 nennt keine Kantonswerte und verlinkt. Umgekehrt könnte dort ein Satz «Was beim Umziehen sonst dazugehört» auf die neue Seite führen (Frage an Stebler Studios). |
| `/kantonsatlas/` | Karten Miete, Leer, Steuer, Prämie | nur verlinken (e) |
| `/steuern/` | Steuerpflicht am Wohnsitz | Teil 6 sagt nur die Stichtag-Regel; Grundsätzliches dort |
| `/krankenkasse/` | Prämienregionen (Teil 5 dort, Quelle `regionen`) | Teil 6 verlinkt; dieselbe BAG-Quelle wiederverwenden |
| `/praemienverbilligung/` | Anspruch hängt am Wohnkanton | ein Satz, verlinken |

**Abgrenzung zur parallelen Seite «Mieten: Kündigung, Erhöhung, Mietbeiträge»** (spiegelt `mietzins`,
`wohnunggekuendigt`, `mietesteigt`; die Sitzung dazu ist am 06.12.2026 als «failed» gelistet, ein Konzept liegt
nicht vor, darum hier nur aus der Landkarte abgeleitet):

| Thema | gehört zu |
|---|---|
| Ich kündige selbst, Ersatzmieter, Abgabe, Kaution | **Umziehen** (Teile 4, 5) |
| Vermieterschaft kündigt, Kündigungsschutz, Erstreckung | **Mieten** |
| Miete steigt, Referenzzinssatz, Anfechtung einer Erhöhung | **Mieten** |
| Anfangsmietzins anfechten | **Mieten**; Umziehen nur ein Satz mit Verweis |
| Mietbeiträge / Wohnkosten in der Sozialhilfe | **Mieten** |
| An- und Abmelden, Adresse, Kantonswechsel, Bewilligung | **Umziehen** |
| Gemeinsam mieten ohne Trauschein | **Umziehen** (Teil 8); Mieten verweist |

**Gehört beides auf eine Seite?** Empfehlung: **nein, zwei Seiten.** Gründe:

1. Verschiedene Fragen zu verschiedenen Zeitpunkten: «Ich ziehe um» (ein Ereignis, viele Stellen) gegenüber
   «Mit meiner Miete stimmt etwas nicht» (ein laufender Vertrag, ein Gegenüber).
2. Länge: zusammen wären es rund 14–16 Teile, doppelt so viel wie die längsten bestehenden Seiten.
3. Die App trennt es genauso: `umzug` ist ein Ablauf, `mietzins` ein Werkzeug, `wohnunggekuendigt` und
   `mietesteigt` eigene Abläufe.
4. Beide Seiten zusammen füllen `ZUM_VERSTEHEN.wohnen` mit zwei Einträgen, wie bei Finanzen.

Die Alternative — eine Seite «Wohnen» mit zwei Hälften — ist vertretbar, wenn Stebler Studios lieber weniger
Seiten will (g, Frage 1).

**Zweite Abgrenzung: «Zusammenziehen» und die Seite «Familie und Geld»** (Heirat, Trennung, Kind, Adoption).
Inhaltlich steht `zusammenziehen` der Familie näher als dem Umzug (Erben, Vorsorge, Kinder). Es liegt hier, weil
die Landkarte es dem Bereich Wohnen zuordnet und die App es in Wohnen führt. Frage an Stebler Studios (g, Frage 2).

---

## (g) Offene Fragen an Stebler Studios

1. ~~**Eine Seite oder zwei?**~~ **Entschieden 07.12.2026: zwei Seiten.** Stebler Studios im Auswahl-Dialog der
   Sitzung «Mieten», Antwort «Zwei Seiten» (gemeldet von jener Sitzung; Konzept dort:
   `docs/entscheide/erklaerseite-mieten-2026-12.md` auf Zweig `claude/erklaer-mieten-3deaf9`). Die Abgrenzung aus
   (f) übernimmt «Mieten» unverändert; dort bleibt zu Selbst-Kündigen, Ersatzmieter, Abgabe und Kaution ein Satz
   mit Link auf `/umziehen/`. `/mieten/` wird gebaut und trägt `['/mieten/', 'Mieten']` in
   `ZUM_VERSTEHEN.wohnen.seiten` ein; der Eintrag für `/umziehen/` kommt dort dazu, nichts wird überschrieben.
2. **Wohin gehört «Zusammenziehen ohne Trauschein»?** Als Teil 8 hier (Empfehlung, weil die App es unter
   Wohnen führt) oder auf die Seite «Familie und Geld»?
3. **Adresse:** `/umziehen/` oder `/umzug/`?
4. **Karten unten im Kapitel Wohnen:** Sollen Miete und Leerwohnungsziffer zusätzlich als Link unter
   «Auf der Karte» stehen, obwohl sie oben schon als Bilder da sind? (Damit wäre die Lücke «Leerwohnungsziffer
   ohne Link aus der App» geschlossen.)
5. **Ein Satz auf `/kantone-im-vergleich/`**, der auf die neue Seite führt — ja oder nein? (Ändert eine
   bestehende, gegengelesene Seite.)
6. **Ausländerinnen und Ausländer (Teil 7):** hier lassen oder ganz der Seite «Aufenthalt, Bewilligung,
   Einbürgerung» überlassen und nur verlinken?
7. **Sprachen:** wie alle neuen Erklärseiten zuerst nur deutsch?
8. **Zwei kleine Ungenauigkeiten in der App** (beim Quellenprüfen aufgefallen, nicht falsch, aber ungenau):
   «14 Tage (RHG Art. 11)» klingt nach Bundespflicht, ist aber ein Auftrag an die Kantone; beim Kantonswechsel mit
   B fehlt der Anspruch nach AIG Art. 37 Abs. 2. Als eigene kleine Aufgabe nachbessern — ja oder später?

### Entscheide Stebler Studios, 07./08.12.2026 (zwei Auswahl-Dialoge in dieser Sitzung)

**Das ist kein Bau-Ja.** Entschieden sind nur die Fragen; gebaut wird erst auf ein ausdrückliches «bauen».
Frage 1 entschied Stebler Studios am 07.12. in der Sitzung «Mieten» (siehe oben).

| # | Frage | Entscheid |
|---|---|---|
| 1 | Eine Seite oder zwei | **Zwei Seiten** (`/mieten/` und `/umziehen/`), Abgrenzung wie (f) |
| 2 | Zusammenziehen ohne Trauschein | **Hier, als Teil 8** (wie die App). «Familie und Geld» verlinkt nur hierher |
| 3 | Adresse | **`/umziehen/`**, Titel «Umziehen in der Schweiz: was dazugehört» |
| 4 | Karten unten im Kapitel Wohnen | **Ja, Karten zusätzlich:** `ZUM_VERSTEHEN.wohnen.karten` bekommt Miete und Leerwohnungsziffer als Links auf den Atlas, obwohl sie oben schon als Bilder stehen. Namen = Kartentitel im Atlas (Wächter). Mit der Sitzung «Mieten» abstimmen: sie füllt `wohnen.seiten` und baut `KARTEN_NAME.leer` — nur ergänzen, nichts überschreiben |
| 5 | Satz auf `/kantone-im-vergleich/` | **Ja, ein Satz mit Link** auf `/umziehen/` («Was beim Umziehen sonst dazugehört»). Ändert eine geprüfte Seite → Satz beim Bau vom `copy-pruefer` gegenlesen |
| 6 | Teil 7 (Bewilligung L, B, C) | **Hier behalten, kurz:** drei Sätze (AIG Art. 37 Abs. 1–3, VZAE Art. 15) plus Link auf «Aufenthalt, Bewilligung, Einbürgerung», sobald es die Seite gibt |
| 7 | Sprachen | **Zuerst nur Deutsch**, wie alle neuen Erklärseiten |
| 8 | Zwei Ungenauigkeiten in der App | **Beim Bau mitnehmen:** `umzug.fristHinweis`/`footerFrist` (RHG Art. 11 als Auftrag an die Kantone) und `umzug.step2Text_extra` (Anspruch mit B nach AIG Art. 37 Abs. 2), in allen 5 Sprachen, mit `swiss-precision-pruefer` |

Folgen für den Bau, zusätzlich zu Abschnitt d: `ZUM_VERSTEHEN.wohnen` = `seiten: [['/mieten/', 'Mieten'],
['/umziehen/', 'Umziehen']]`, `karten: [Miete, Leerwohnungsziffer]`; der Kommentar in `ErklaerseiteLink.jsx:63`
(«Bilder im Kapitel») wird angepasst; `ERKLAERSEITE.umzug` und `.zusammenziehen` wie in (d); ein Satz in
`scripts/seiten/kantone-im-vergleich.mjs`; die zwei App-Texte in `src/i18n/*.js`. Wo (d) und (g) von dieser
Tabelle abweichen, gilt die Tabelle.

---

## Prüfungen · 06.12.2026

**Quellenrecherche** (Subagent, Wortlaut aus dem Fedlex-Filestore, Amtsseiten direkt): 11 von 12 Aussagenblöcken
bestätigt oder richtiggestellt. Eingearbeitet: RHG Art. 11 ist ein Auftrag an die Kantone; mit B besteht auch ein
Anspruch auf Kantonswechsel (AIG Art. 37 Abs. 2); Steuern nach StHG **Art. 4b** (nicht Art. 68); Kaution auf
Sparkonto oder Depot (nicht «Sperrkonto»); Hund TSV Art. 17d Abs. 3 (zehn Tage, nicht 17b); BVG Art. 20a nur nach
Reglement; ZGB Art. 378 Ziff. 4 verlangt zusätzlich regelmässigen Beistand.

**`link-checker`:** alle 20 Links erreichbar, kein toter Link, keine falsche Weiterleitung. Alle 14 Fedlex-Adressen
zeigen auf das richtige Gesetz (Erlassdatum über die Fedlex-Metadaten geprüft). `eumzug.swiss` weist `HEAD` ab
(400), liefert mit `GET` 200. Nicht per `curl` prüfbar: die Artikel-Anker (`#art_…`, Fedlex lädt per JavaScript) —
die Ankerform `#art_266_c` / `#art_20_a` verwendet die App bereits. Beim Bau einmal im Browser anklicken.

**`swiss-precision-pruefer`:** «Keine Zahl und keine Frist ist falsch», nichts blockierend. Nachgebessert:
1. KVG Art. 61: Prämienregionen in **Abs. 2bis**, nicht Abs. 3.
2. Steuer-Stichtag: Ausnahme **Quellensteuer** ergänzt (DBG Art. 107, StHG Art. 38), dazu DBG Art. 40 und StHG
   Art. 4b Abs. 2 (Liegenschaft).
3. «Ein Umzug ist kein Wechselgrund» ersetzt durch «sonst die üblichen Wechseltermine (KVG Art. 7 Abs. 1, 2)».
4. Eigene Steuererklärung: DBG Art. 124 statt nur Art. 9; Art. 9 Abs. 1bis ergänzt; Individualbesteuerung mit
   Repo-Beleg (`docs/sources/individualbesteuerung-status.md`: angenommen 8.3.2026, Inkraftsetzung spätestens
   1.1.2032).
5. «Kündigen nur gemeinsam» als Rechtsprechung gekennzeichnet, nicht als Gesetzesartikel.

Hinweise ebenfalls übernommen: OR 266a Abs. 1, 264 («zu den gleichen Bedingungen»), 267a Abs. 2, MG 27 (auch
Stellungspflichtige), BVG 20a Abs. 2. Bestätigt: RHG 11, AIG 37, VZAE 15, VZV 26/74/77, TSV 17d/17e,
OR 257e/266c/266l/266m/266o/267/270/544, ZGB 378; kein Widerspruch zu den App-Texten `umzug` und `zusammenziehen`.

**Noch nicht gelaufen** (gehört zum Bau, nicht zum Konzept): `rechts-pruefer`, `copy-pruefer`, voller Prüfdurchgang
der fertigen Seite. Die Amtsseiten (ch.ch, Post) hat der Fachprüfer nicht selbst gelesen, nur die Recherche.

**Nicht gelesen:** die Notizen der anderen Sitzungen im gemeinsamen Notizordner (liegt ausserhalb der erlaubten
Ordner, Zugriff gesperrt).

⟨korrigiert 07.12.2026, der alte Satz bleibt als Beleg⟩ Hier stand: «Die Sitzung ‹Mieten› ist am 06.12.2026 als
abgebrochen gelistet, ein Konzept von ihr liegt auf keinem Zweig.» **Das stimmte nicht:** das Mieten-Konzept liegt
auf `claude/erklaer-mieten-3deaf9` (ich hatte nur die Zweige mit `erklaer-` gezählt, die beim Messen schon da
waren). Abgeglichen 07.12.2026: Mieten verweist bei Selbst-Kündigen (dort Teil 6/FAQ 5) und bei «später Umziehen»
auf diese Seite; Anfangsmietzins (OR Art. 270) liegt dort. Keine Widersprüche zu (f).

---

## Gebaut · 08.12.2026

Auf «Bauen» von Stebler Studios (08.12.2026). Hintergrundseite `/umziehen/`, nur Deutsch, wie `/todesfall/`.

- `scripts/seiten/umziehen.mjs` (neun Teile, 20 Quellen, keine Beträge), eingehängt in `scripts/seiten/hintergrund.mjs`;
  Knopf ins Werkzeug `umziehen: 'umzug'` in `scripts/build-seiten.mjs`; Beta-Tor `src/BetaGate.jsx`; Sitemap gebaut.
- App: `ERKLAERSEITE.umzug` und `.zusammenziehen` (`/umziehen/#zusammenziehen`), Link im Ablauf Umzug (Schritt 1) und
  in Zusammenziehen (Schritt 1); `ZUM_VERSTEHEN.wohnen` mit der Seite und den Karten Miete und Leerwohnungsziffer.
  Die Sitzung «Mieten» hat dieselben zwei Karten-Einträge auf ihrem Zweig; beim Zusammenführen gleicher Inhalt.
- Ein Satz mit Link am Ende des Vorspanns von `/kantone-im-vergleich/`.
- App-Texte `umzug.fristHinweis`, `footerFrist`, `step2Text_extra` in fünf Sprachen nachgebessert (Frage 8).
- Wächter: neu `umziehenSeite.test.js`; angepasst `appZurErklaerseite`, `politsystemSeite`, `wohnenMarktSet`
  (früher «keine Atlas-Links für Wohnen»), `umzugSchritte`.

**Prüfung am fertigen Text, 08.12.2026** — nichts blockierend, alle Befunde eingearbeitet:
- `swiss-precision-pruefer`: Fristen und Paragraphen stimmen. Präzisiert: OR 264 («nur dann», Abs. 2), 257e
  (Bedingung Geld; Herausgabe nach Abs. 3 im Wortlaut), StHG 4b Abs. 2 (Person, nicht Haus; nur Grundstück),
  Fälligkeit statt Auszahlung, ATSG als Quelle, 267a Abs. 3, KVG 7 Termine genannt, «in der Regel» beim Steuerkanton.
- `rechts-pruefer`: OR 143 (Solidarität nur durch Erklärung → «oft steht im Vertrag»), Widerspruch Steueramt
  aufgelöst, AIG Art. 2 (EU/EFTA), «entscheidet das Migrationsamt», KVG 7 Abs. 5 (alte Kasse endet erst mit
  Bestätigung der neuen), ZGB 378 (Urteilsunfähigkeit) und 360/374 (Vorsorgeauftrag, kein Vertretungsrecht ohne Ehe),
  Pflichtteile, Kinder «Anerkennung oder Urteil». Wortlaut von KVG 7, OR 143, 257e, 267, AIG 2 und 37, ZGB 261, 360,
  374, 378 selbst im Fedlex-Volltext nachgelesen.
- `copy-pruefer`: Fachwörter erklärt (Wochenaufenthalt, Quellensteuer, nichtig), «so bald wie möglich» statt
  «sofort», eigene Überschrift «Die neue Wohnung», «Witwen- oder Witwerrente», App-Texte kürzer; fr «toute personne»
  statt «chacun», «exige»/«esige» statt «demande»/«chiede».

Offen für später: rm-Fassung der App-Texte von einer Person mit Romanisch gegenlesen lassen; Zivildienst nicht
belegt (weggelassen); Revision der Hinterlassenenrenten (Teil 8, AHV) beim nächsten Prüfdatum ansehen.
Nicht gepusht, nicht deployt.

Nachtrag 08.12.2026: Den Bau von `/mieten/` hat Stebler Studios am 08.12. mit «Noch nicht» angehalten (gemeldet
von der Sitzung «Mieten», ihr Stand ist nicht committet). Die Karten Miete und Leerwohnungsziffer in
`ZUM_VERSTEHEN.wohnen` und die angepassten Wächter `appZurErklaerseite` und `wohnenMarktSet` kommen deshalb mit
diesem Zweig; «Mieten» passt sich beim Weiterbauen daran an.
