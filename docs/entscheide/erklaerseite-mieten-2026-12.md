# Erklärseite «Mieten: Kündigung, Erhöhung, Mietbeiträge» · Konzept (06.12.2026)

**Anlass:** Landkarte `docs/karten/app-ueberblick.html`, Teil «Wo etwas fehlt» (Herleitung
`docs/entscheide/app-ueberblick-2026-11.md`): Wohnen hat 5 App-Seiten, 0 Erklärseiten, 1 verlinkte Atlas-Karte.
Kandidat Nr. 5 nach Verweisen im Code (22). Spiegelt die App-Seiten `mietzins` (Mietbeiträge),
`wohnunggekuendigt` (Ablauf «Wohnung gekündigt») und `mietesteigt` (Ablauf «Die Miete steigt»).

**Stand: nur Konzept. Nichts gebaut.** Gebaut wird erst nach dem ausdrücklichen Ja von Stebler Studios, danach mit
vollem Prüfdurchgang (Fach, Recht, Wording, a11y). Dateien, die alle Erklärseiten-Sitzungen anfassen würden
(`scripts/build-seiten.mjs`, `public/sitemap.xml`, `src/BetaGate.jsx`, `src/components/ErklaerseiteLink.jsx`,
dazu das Quellenregister in `scripts/seiten-inhalt.mjs`), sind hier nur beschrieben.

**Grundlage der Fachsätze:** Fast alles, was die Seite sagt, steht schon wörtlich und fachgeprüft in der App:
`wohnungGekuendigt.*` (Fachprüfungen 24.09. und 23.11.2026), `mieteSteigt.*` (Fassung 3 vom 23.11.2026, zweite
Fachprüfung 0 blockierend), `schlichtungMiete.*` (23.11.2026) und `mietzinsView.*` mit `src/data/mietzinsbeitraege.js`
(Werte 2026, swiss-precision 25.09. und 11.11.2026). Die Seite ordnet diese Sätze neu; **neue Fachaussagen sind
unten mit ⟨neu⟩ markiert** und brauchen beim Bau den Wortlaut aus Fedlex.

---

## (a) Wer liest, und welche eine Frage

**Wer:** Menschen zur Miete, die gerade einen Brief der Vermieterschaft in der Hand haben (Kündigung oder
Erhöhung) oder merken, dass die Miete zu schwer wird. Oft unter Druck, oft zum ersten Mal. Dazu Angehörige und
Beratende, die einer solchen Person helfen. Kein Fachpublikum; Ton wie die App: ruhig, «zuerst die Frist».

**Die eine Frage:** *«Ich habe einen Brief von der Vermieterschaft (oder die Miete ist zu hoch) — was gilt jetzt,
und was muss ich bis wann tun?»*

Die Antwort in einem Satz, der oben auf der Seite steht: **Für Kündigung und Erhöhung zählen in der Regel 30 Tage
ab Empfang; wer zweifelt, geht zur Schlichtungsbehörde, ohne Gerichtskosten, und wo die Miete zu schwer wird, gibt
es in einzelnen Kantonen und Gemeinden Mietbeiträge.** *(Fassung nach Prüfung: «in der Regel», «ohne
Gerichtskosten» statt «kostenlos», Gemeinden.)*

**Art der Seite:** Erklärseite wie `/arbeitslosigkeit/` (Eintrag in `scripts/seiten-inhalt.mjs`, `schichten: true`,
`bundesrecht: true` — aber mit **eigenem `vorbehalt`**, siehe unten, weil der Bundes-Vorbehalt von «Verfügung»
spricht und das Mietrecht Privatrecht ist), **ohne Zahlen**: kein Referenzzinssatz-Wert, keine Beitragsbeträge. Begründung: der
Referenzzinssatz wird vierteljährlich neu bekannt gegeben (VMWG Art. 12a), die Beiträge ändern jährlich, und die
Erklärseiten nennen bewusst keine Beträge (Kopf von `scripts/seiten/krankenkasse.mjs`). Ausnahme: Die Fristen
(30 Tage usw.) stehen im Gesetz und dürfen genannt werden, wie auf `/arbeitslosigkeit/`.

**Adresse (Vorschlag):** `/mieten/` — neu, verschiebt nichts Bestehendes. Offene Frage g1.

## (b) Gliederung

Titel: **«Mieten: Kündigung, Mieterhöhung und Mietbeiträge»** · Brotkrume «Mieten» ·
Beschreibung: «Was bei einer Kündigung oder Mieterhöhung gilt, warum die 30-Tage-Frist zählt und wo es Hilfe an
die Miete gibt. Eine Einordnung ohne Zahlen.»

**Vorspann** (Entwurf): Das Mietrecht steht im Obligationenrecht (in Kraft: OR Art. 253–273c, Achter Titel «Die
Miete»; Art. 274–274g sind seit 2011 aufgehoben). Es ist Bundesrecht und gilt in der ganzen Schweiz; Formulare
und einzelne Abläufe bestimmt der Kanton (OR Art. 266l Abs. 2, 266c, 270 Abs. 2). Es schützt Mietende vor missbräuchlichen Mietzinsen und
Kündigungen; wer das prüfen lassen will, wendet sich an die Schlichtungsbehörde. Die Formulare stellt der Kanton.
Mietbeiträge dagegen sind kantonal oder kommunal und gibt es nur an einzelnen Orten.

Jeder Teil nach dem Muster `/arbeitslosigkeit/`: `bild` (Zeitleiste, Chips oder Irrtum/Richtig), ein Satz `kurz`
(wörtlich aus dem Teil), dann die Absätze, `wege` zu verwandten Seiten.

**1 · Die eine Frist: in der Regel 30 Tage ab Empfang**
- Kurzer Hinweis gleich zu Beginn (Rechtsprüfung): Die Fristen im Mietrecht sind streng; eine verpasste Frist lässt
  sich in der Regel nicht nachholen. Im Zweifel vor Ablauf die Schlichtungsbehörde fragen.
- Bild: Zeitleiste «Brief im Briefkasten → innert 30 Tagen zur Schlichtungsbehörde → Verhandlung».
- Kündigung anfechten und Erstreckung verlangen: innert 30 Tagen nach Empfang (OR Art. 273 Abs. 1, Abs. 2 Bst. a).
  Befristeter Vertrag: Erstreckung spätestens 60 Tage vor Ablauf (OR Art. 273 Abs. 2 Bst. b, geprüft); eine zweite
  Erstreckung spätestens 60 Tage vor Ablauf der ersten (Abs. 3).
- Erhöhung anfechten: innert 30 Tagen (OR Art. 270b Abs. 1); dieselbe Frist bei neuen Nebenkosten oder gekürzten
  Leistungen (Abs. 2).
- Empfang, als Rat formuliert, nicht als Regel: Bei der Kündigung gilt sie als empfangen, sobald man sie abholen
  kann — in der Regel am Tag nach der Abholungseinladung, ohne Aufschub für Ferien (BGE 143 III 15 E. 4.1, 4.2).
  Vorsichtig zählt man ab dem Tag, an dem Brief oder Einladung im Briefkasten lag. Bei der Erhöhung kann die Frist
  bei einem Einschreiben einige Tage später enden (BGE 137 III 208 E. 3.1.3; 140 III 244 E. 5.1; beide betreffen
  die Mitteilung nach OR Art. 269d, kein Urteil spricht ausdrücklich von der 30-Tage-Frist — darum «kann»).
- «Sie müssen noch nicht wissen, ob Sie im Recht sind — die Frist zu wahren genügt für den Anfang.» (App-Satz)
- Knopf in die App: «Frist ausrechnen und in den Kalender» → `wohnunggekuendigt` bzw. `mietesteigt` (siehe d).

**2 · Die Form ist streng — die Frist gilt trotzdem** *(Titel nach Rechtsprüfung; vorher «Ohne Formular gilt es
nicht», das konnte vom Handeln abhalten)*
- Bild: Chips «schriftlich» · «Formular des Kantons (Ausnahme Staffelmiete)» · «bei der Familienwohnung: an beide
  separat» · «bei der Erhöhung: mit Begründung».
- Kündigung durch die Vermieterschaft: schriftlich, mit vom Kanton genehmigtem Formular (OR Art. 266l);
  Familienwohnung separat an beide (OR Art. 266n); sonst nichtig (OR Art. 266o).
- Erhöhung: auf dem Formular; nichtig ohne Formular, ohne Begründung oder mit Kündigungsdrohung
  (OR Art. 269d Abs. 2); was auf dem Formular steht (VMWG Art. 19); spätestens zehn Tage vor Beginn der
  Kündigungsfrist (OR Art. 269d Abs. 1), zu spät heisst: erst auf den nächsten Termin (BGE 107 II 189 E. 3; Urteil zum alten Recht, Art. 18 BMM — beim
  Bau prüfen, ob es als Beleg reicht oder ob ein neueres Urteil gefunden wird). Staffelmiete: schriftliche Form
  genügt (OR Art. 269d Abs. 5).
- Schutzsatz aus der App, für Kündigung **und** Erhöhung: «Ob das zutrifft, klärt die Schlichtungsbehörde — die
  30 Tage gelten trotzdem.»
- Allgemein statt Befehlsform: «Wer eine Erhöhung für falsch hält, kann sie innert 30 Tagen anfechten. Einfach
  weniger zu zahlen, kann zu einem Rückstand und zur Kündigung führen (OR Art. 257d).»

**3 · Wann eine Kündigung anfechtbar ist — und mehr Zeit zum Auszug**
- Bild: Irrtum/Richtig — «Eine Kündigung muss begründet sein, sonst gilt sie nicht» → «Begründen muss die
  Vermieterschaft auf Verlangen; anfechtbar ist sie, wenn sie gegen Treu und Glauben verstösst.»
- Treu und Glauben, Begründung auf Verlangen (OR Art. 271); die Beispiele aus OR Art. 271a samt Sperrfrist drei
  Jahre und Ausnahmen (Abs. 3) — Wortlaut wie App-Text `wohnungGekuendigt.step3Text`.
- Erstreckung, wenn die Kündigung eine Härte bedeutet (OR Art. 272, 272b); ausgeschlossen u. a. bei
  Zahlungsrückstand, schwerer Pflichtverletzung, Konkurs (OR Art. 272a).

**4 · Wann eine Mieterhöhung missbräuchlich ist — und wann man eine Senkung verlangen kann**
- Bild: Zeitleiste «Referenzzinssatz steigt → Erhöhung möglich · Referenzzinssatz sinkt → Senkung verlangen».
- Missbräuchlich: übersetzter Ertrag oder offensichtlich übersetzter Kaufpreis (OR Art. 269); in der Regel nicht
  missbräuchlich, **etwa**: orts-/quartierüblich, Mehrkosten, Mehrleistungen, Teuerung (OR Art. 269a).
- Zwei Obergrenzen ohne Zahl des Satzes: Referenzzinssatz-Schritte (VMWG Art. 13 Abs. 1 Bst. c), Teuerung
  höchstens 40 Prozent des Landesindexes (VMWG Art. 16). Den aktuellen Satz gibt der Bund vierteljährlich bekannt
  (VMWG Art. 12a) → Link BWO.
- Senkung verlangen: schriftlich an die Vermieterschaft, 30 Tage Antwortfrist, danach 30 Tage für die
  Schlichtungsbehörde (OR Art. 270a).
- Staffel- und Indexmiete je ein Satz (OR Art. 269b, 269c, 270c, 270d; VMWG Art. 17).
- Mietzins beim Einzug: nur in zwei Fällen anfechtbar, 30 Tage nach Übernahme (OR Art. 270 Abs. 1).
- Ausnahmen im Gesetzeswortlaut (wie App `mieteSteigt.step3Ausnahmen`): «luxuriöse Wohnungen und Einfamilienhäuser
  mit sechs oder mehr Wohnräumen (ohne Anrechnung der Küche)» (OR Art. 253b Abs. 2) und Wohnungen, die von der
  öffentlichen Hand gefördert sind **und** deren Mietzinse eine Behörde kontrolliert (Abs. 3, VMWG Art. 2 Abs. 2).
  Ausgenommen sind nur die Regeln zur Höhe der Miete (OR Art. 269–270e); **Kündigungsschutz und Erstreckung gelten
  weiter** (VMWG Art. 2 Abs. 1).
- Nebenkosten in zwei Sätzen (OR Art. 257a, 257b; VMWG Art. 4) — oder weglassen? Offene Frage g4.

**5 · Die Schlichtungsbehörde: ohne Gerichtskosten, beratend, mit Fristen danach**
- Bild: Zeitleiste «Gesuch → Verhandlung → Einigung, Entscheidvorschlag oder Klagebewilligung → 30 Tage fürs Gericht».
- Zuständig am Ort der Wohnung (ZPO Art. 33); sie steht auf dem Formular (VMWG Art. 9 Abs. 1 Bst. e, Art. 19); paritätisch und
  Rechtsberatungsstelle (ZPO Art. 200 Abs. 1, Art. 201 Abs. 2); keine Gerichtskosten (ZPO Art. 113 Abs. 2 Bst. c),
  eigene Anwaltskosten selbst (Art. 113 Abs. 1).
- Form: unterschrieben auf Papier, qualifizierte E-Signatur oder mündlich; gewöhnliche E-Mail genügt nicht
  (ZPO Art. 202 Abs. 1, Art. 130).
- Wer nicht erscheint, dessen Gesuch gilt als zurückgezogen (ZPO Art. 206 Abs. 1).
- Danach, **zuerst der Entscheidvorschlag** (Fachprüfung, blockierend in der ersten Fassung): Die Behörde kann einen
  Entscheidvorschlag machen; er gilt, wenn ihn niemand innert 20 Tagen ablehnt. Wer ablehnt, erhält die
  Klagebewilligung und muss innert 30 Tagen ans Gericht, sonst gilt der Vorschlag als anerkannt (ZPO Art. 210
  Abs. 1 Bst. b, Art. 211 Abs. 1–3) — **das gilt auch bei einer Erhöhung**.
- Ohne Einigung und ohne Entscheidvorschlag: bei einer Erhöhung erhält die Vermieterschaft die Klagebewilligung,
  sonst die Partei, die das Gesuch gestellt hat (ZPO Art. 209 Abs. 1 Bst. a, b); 30 Tage fürs Gericht
  (Art. 209 Abs. 4). Wortlaut wie App `wohnungGekuendigt.step4Danach`, `mieteSteigt.step4Verfahren`,
  `schlichtungMiete.vorschlag`. Vor Gericht können Kosten entstehen (ZPO Art. 95, 106, 114).
- Während des Verfahrens gilt der bisherige Vertrag (OR Art. 270e).
- Link: BWO «Schlichtungsverfahren Miete und Pacht» mit der Adressliste (Q6).

**6 · Wenn die Miete zu schwer wird: Mietbeiträge**
- Bild: Kachelkarte der Kantone (Bauteil `KACHELKARTE_LAGE` aus `src/data/mietzinsbeitraege.js`) mit zwei
  Zuständen: «Programm des Kantons, in Maloja erfasst» und «bei der Gemeinde oder beim Kanton nachfragen».
  Legende (Rechtsprüfung): «Gemeinden können zusätzliche Programme haben. Die Karte zeigt, was Maloja erfasst hat,
  nicht ob Sie etwas bekommen.» Stand aus `MIETZINS_DATA_VERSION`, nicht abgetippt.
  **Nie** ein Zustand «gibt es nicht»: das ist nirgends belegt (Kommentar in `mietzinsbeitraege.js`).
- ⟨neu⟩ «Mietbeiträge regeln Kantone und Gemeinden selbst; anders als bei der Prämienverbilligung schreibt das
  Bundesrecht sie nicht allen Kantonen vor.» (KVG Art. 65 beim Bau am Wortlaut prüfen.) Dazu App-Satz
  `mietzins.check`: «Mietbeiträge gibt es nur in einzelnen Kantonen und Gemeinden …».
- In Maloja erfasst sind vier kantonale Programme, Stand 2026: Basel-Stadt, Basel-Landschaft (nur Haushalte mit
  Kindern), Genf (nur bestimmte vom Kanton anerkannte Wohnungen), Zug (nur Wohnungen nach dem kantonalen
  Wohnraumförderungsgesetz, rund 1900 Wohnungen). Belege: die vier kantonalen Seiten (c); BL vor dem Bau im Browser
  prüfen (Seite für Messwerkzeuge gesperrt), dort auch, ob der Antrag bei der Gemeinde läuft.
- Einen Anspruch entscheidet immer der Kanton oder die Gemeinde; Maloja schätzt nur ein (App-Regel «nie Anspruch»).
- Weitere Hilfe: Sozialdienst der Gemeinde (→ `/sozialhilfe/`); wer AHV oder IV bezieht: bei den EL zählt für
  Personen zu Hause die Miete samt Nebenkosten bis zu einem Höchstbetrag (ELG Art. 10 Abs. 1 Bst. b, steht so auf
  `/ergaenzungsleistungen/`).
- Knopf in die App: «Mietbeiträge für Ihren Kanton prüfen» → `mietzins`.

**Häufige Fragen** (Antworten aus App-Sätzen; ⟨neu⟩ wo nicht):
1. *Darf ich weniger zahlen, wenn ich die Erhöhung für falsch halte?* — Ohne Anfechtung gilt die Erhöhung ab dem
   Termin; wer weniger zahlt, gerät in Rückstand (OR Art. 257d). Wer innert 30 Tagen anficht, zahlt während des
   Verfahrens die bisherige Miete weiter (OR Art. 270e); die Differenz zur Seite zu legen ist vorsichtig.
2. *Muss ich nach einer Kündigung sofort ausziehen?* — In der Regel nicht: Das Mietverhältnis endet auf den
   Termin, auf den gekündigt wurde; eine zu kurz bemessene Kündigung gilt auf den nächsten Termin (OR Art. 266a
   Abs. 2); mit Erstreckung kann es länger werden (OR Art. 272, 273 Abs. 2). Nach einer Kündigung wegen
   Zahlungsrückstand ist die Frist kurz und eine Erstreckung ausgeschlossen (OR Art. 257d Abs. 2, 272a Abs. 1).
3. *Was kostet die Schlichtung?* — Keine Gerichtskosten; eigene Anwältin oder eigener Anwalt selbst bezahlt
   (ZPO Art. 113).
4. *Wir stehen zu zweit im Vertrag. Was gilt?* — Bei einer Erhöhung gemeinsam anfechten, alle unterschreiben
   (BGE 136 III 431). Bei einer Kündigung darf eine Person allein anfechten, wenn sie die Mitmietenden mit ins
   Verfahren nimmt (BGE 140 III 598). Familienwohnung: auch die Ehepartnerin oder der Ehepartner ausserhalb des
   Vertrags kann anfechten (OR Art. 273a, beim Bau am Wortlaut prüfen).
5. *Wie kündige ich selbst?* — Schriftlich, drei Monate auf einen ortsüblichen Termin, sofern der Vertrag keine
   längere Frist oder keinen anderen Termin vorsieht; ohne Ortsgebrauch auf das Ende einer dreimonatigen Mietdauer;
   Familienwohnung nur mit Zustimmung (OR Art. 266a Abs. 1, 266c, 266l, 266m). Überschneidung mit «Umziehen», siehe f.
6. *Gilt das auch für mein Einfamilienhaus?* — Die Ausnahme (OR Art. 253b, VMWG Art. 2) betrifft nur die Höhe der
   Miete; Kündigungsschutz und Erstreckung gelten auch hier. Im Zweifel die 30 Tage wahren und bei der
   Schlichtungsbehörde nachfragen.
7. *Wer hilft mir?* — Schlichtungsbehörde (berät, ZPO Art. 201 Abs. 2). Wenn der Mieterverband genannt wird, dann
   mit der Einordnung der App: Interessenverband der Mieterinnen und Mieter, Beratung teils nur für Mitglieder
   (offene Frage g5).

**Quellen** (Liste c, unten auf der Seite wie bei den anderen Erklärseiten).

**Weiterlesen** (`hintergrund` / `wege`): `/kantonsatlas/#karte-miete`, `/kantonsatlas/#karte-leer`,
`/sozialhilfe/`, `/ergaenzungsleistungen/`, `/was-steht-mir-zu/`; später «Umziehen», wenn diese Seite kommt.

**Vorbehalt** (eigener `vorbehalt` wie bei `krankenkasse.mjs`, statt des automatischen Bundes-Vorbehalts; nur
einer, nicht zwei — Rechtsprüfung, blockierend in der ersten Fassung). Entwurf: «Diese Seite ist eine
Orientierungshilfe auf Basis öffentlicher Informationen, keine Rechtsberatung; Maloja prüft keinen Einzelfall. Die
Fristen im Mietrecht sind streng, eine verpasste Frist lässt sich in der Regel nicht nachholen. Im Zweifel fragen
Sie vor Ablauf der Frist die Schlichtungsbehörde; sie berät ohne Kosten (ZPO Art. 201 Abs. 2). Massgebend sind
das Gesetz, die Schlichtungsbehörde und das Gericht, bei den Mietbeiträgen Kanton oder Gemeinde.» Dazu die Regel
für die ganze Seite: «Sie müssen» nur, wo das Gesetz eine Pflicht festlegt, nie als Rat zum Vorgehen.

## (c) Quellen

Alle amtlich, ausser wo vermerkt. Die Fedlex-Anker sind dieselben, die die App seit November 2026 verlinkt
(`wohnungGekuendigt.quelle`, `mieteSteigt.quelle`, «geprüft im November 2026»). Ergebnis der Link-Prüfung in der
letzten Spalte (Abschnitt «Prüfung» unten).

| # | Quelle | Adresse | belegt | Link-Prüfung |
|---|---|---|---|---|
| Q1 | OR (SR 220), Achter Titel: Miete, Art. 253–273c | https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de#art_253 | Geltungsbereich, alle OR-Artikel oben; Anker je Artikel `#art_266_l` usw. | ELI stimmt; Anker nicht messbar (Fedlex-Hülle) → vor Live einmal von Hand anklicken |
| Q2 | VMWG (SR 221.213.11) | https://www.fedlex.admin.ch/eli/cc/1990/835_835_835/de | Art. 2, 4, 9, 12a, 13, 16, 17, 19 | ELI stimmt; Anker von Hand prüfen |
| Q3 | ZPO (SR 272) | https://www.fedlex.admin.ch/eli/cc/2010/262/de | Art. 95, 106, 113, 114, 130, 200–202, 206, 209–211 | ELI stimmt; Anker von Hand prüfen |
| Q4 | BWO: Hypothekarischer Referenzzinssatz | https://www.bwo.admin.ch/de/referenzzinssatz | aktueller Satz; die vierteljährliche Bekanntgabe belegt VMWG Art. 12a, nicht diese Seite | OK 200 «Hypothekarischer Referenzzinssatz» |
| Q5 | BWO: Mietrecht | https://www.bwo.admin.ch/de/mietrecht | Überblick des Bundes (keine Detailregeln) | OK 200 «Mietrecht» |
| Q6 | BWO: Schlichtungsverfahren Miete und Pacht | https://www.bwo.admin.ch/de/schlichtungsverfahren | Zusammensetzung; verlinkt das PDF «Adressen der Schlichtungsbehörden in Mietsachen» (Stand 4.12.2026) | OK 200 (alte Adresse leitet hierher um). Auf die Seite verlinken, nicht aufs PDF: dessen Name trägt das Datum |
| Q7 | BWO: Kantonale Hilfen | https://www.bwo.admin.ch/de/kantonale-hilfen | Übersicht der kantonalen Wohnraumförderung mit Rechtsgrundlagen; **keine** vollständige Liste der Mietbeiträge — nur als «mehr dazu», nicht als Beleg für Teil 6 | OK 200 «Kantonale Hilfen»; schon im Register als `bwoKantone` |
| Q8 | Basel-Stadt: Mietbeiträge | https://www.bs.ch/themen/finanzielle-hilfe/leistungen/mietbeitraege | Programm BS (Einkommensgrenze, zwei Jahre Wohnsitz) | OK 200 |
| Q9 | Basel-Landschaft: Mietzinsbeiträge | https://www.baselland.ch/politik-und-behorden/direktionen/finanz-und-kirchendirektion/sozialamt/mietzinsbeitraege | Programm BL, nur Familien (in der App am Gesetz MBG § 6/§ 10 geprüft, 25.09.2026) | **nicht messbar** (403, Cloudflare auf der ganzen Domain) → vor Bau im Browser von Hand prüfen |
| Q10 | Genf: Allocation de logement | https://www.ge.ch/allocation-logement/allocation-logement-conditions-obligations | Programm GE («taux d’effort») | OK 200 |
| Q11 | Zug: Förderinstrumente für Privatpersonen | https://zg.ch/de/soziales/wohnungswesen/foerderinstrumente/fuer-privatpersonen | ZG: Mietzinszuschüsse **nur** für rund 1900 WFG-Wohnungen, kein allgemeiner Mietbeitrag | OK 200, belegt nur in dieser Einschränkung |
| Q12 | BGE 143 III 15 | https://relevancy.bger.ch/php/clir/http/index.php?highlight_docid=atf%3A%2F%2F143-III-15%3Ade&lang=de&type=show_document | Empfang der Kündigung, absolute Empfangstheorie (4A_293/2016) | OK 200 (leitet auf http um) |
| Q13 | BGE 107 II 189 | (gleiches Muster) | zu späte Erhöhung gilt auf den nächsten Termin | OK 200; **Urteil von 1981 zu Art. 18 BMM (altes Recht)** → nur für den Empfangsgrundsatz zitieren, siehe Prüfung |
| Q14a | BGE 137 III 208 E. 3.1.3 und BGE 140 III 244 E. 5.1 | relevancy.bger.ch (gleiches Muster) | Empfang der Erhöhungsmitteilung beim Einschreiben | von der Fachprüfung gelesen, Link beim Bau messen |
| Q14b | BGE 140 III 598 | (gleiches Muster) | Kündigung anfechten bei uneinigen Mitmietenden | von der Fachprüfung gelesen, Link beim Bau messen |
| Q14 | BGE 136 III 431 | (gleiches Muster) | mehrere Mietende fechten gemeinsam an (4A_104/2010, Ehegatten, OR 270b) | OK 200 |
| Q15 | ELG Art. 10 | über `/ergaenzungsleistungen/` (dort belegt) | Miete in den EL bis Höchstbetrag | — (bestehende Seite) |

Nicht als Quelle: Mieterverband und HEV (Interessenverbände, nicht amtlich); ch.ch ist amtlich, war aber am
07.11.2026 für die Werkzeuge nicht abrufbar (`versicherungen-erklaersaetze-2026-11.md`) — beim Bau erneut versuchen.

## (d) Knöpfe in die App und was in `ErklaerseiteLink.jsx` dazukäme

**Von der Seite in die App:**
| Wo auf der Seite | Knopf | Ziel |
|---|---|---|
| Kopf, «Beispiel ansehen» | wie alle Erklärseiten | `mietzins` (einziges Werkzeug mit Rechnung; `KARTE_WERKZEUG.miete` zeigt schon dorthin) |
| Teil 1 und 3 | «Frist ausrechnen: Wohnung gekündigt» | `/app/#/wohnunggekuendigt` (`appAnsicht`) |
| Teil 1 und 4 | «Frist ausrechnen: Die Miete steigt» | `/app/#/mietesteigt` |
| Teil 6 | «Mietbeiträge prüfen» | `/app/#/mietzins` |

Ob Erklärseiten heute Knöpfe *innerhalb* eines Teils kennen, ist offen: `seiten-inhalt.mjs` hat `wege` (Links zu
anderen Seiten) und den Kopfknopf. Wenn nicht: nur der Kopfknopf plus die Ziele als Textlinks im Absatz. Offene Frage g3.

**Nachzutragen beim Bau (nur beschrieben, nicht angefasst):**
- `scripts/build-seiten.mjs` → `WERKZEUG_IN_DER_APP`: `mieten: 'mietzins'`.
- `scripts/seiten-inhalt.mjs` → neuer Eintrag `pfad: 'mieten'`; im Register `QUELLEN` neue Schlüssel
  (z. B. `fedlexOrMiete`, `fedlexVmwg`, `fedlexZpo`, `bwoReferenzzins`, `bwoMietrecht`, `bwoSchlichtung`);
  `bwoKantone` besteht schon.
- `src/components/ErklaerseiteLink.jsx`:
  - `ERKLAERSEITE`: `mietzins: '/mieten/'` (Werkzeug → Erklärseite; `KANTONSKARTE.mietzins` bleibt).
  - `ZUM_VERSTEHEN.wohnen.seiten`: `[['/mieten/', 'Mieten']]`. `karten` ist seit 20.11.2026 bewusst leer, weil
    Miete und Leerwohnungen als Bilder im Kapitel stehen — dabei bleiben (Frage g2).
  - `MEHR_DAZU`: `mieten: ['/mieten/', 'Mieten: Kündigung, Mieterhöhung und Mietbeiträge']`, und `MehrDazu`
    in `WohnungGekuendigt.jsx` und `MieteSteigt.jsx` am Ende von Schritt 1 (dort ist die Frist; die Seite erklärt
    das Warum). Neue App-Strings: keine (Beschriftung = Name der Seite, deutsch).
  - Leerwohnungsziffer endlich mit Weg aus der App: `VerstehenImWerkzeug` mit `karte: 'leer'` in
    `WohnungGekuendigt.jsx` Schritt 5 («Nächste Wohnung») — Karte und Kartenname `KARTEN_NAME.leer =
    'Leerwohnungsziffer'`. Schliesst die Lücke `ErklaerseiteLink.jsx:63` aus der Landkarte. Frage g2.
- `src/BetaGate.jsx` → `ERKLAERSEITEN`: `['/mieten/', 'Mieten', 'seite:mietzins']` (Icon-Schlüssel beim Bau prüfen).
- `public/sitemap.xml`: neue Adresse.
- Wächter: `appZurErklaerseite.test.js`, `erklaerseiteZumWerkzeug.test.js`, `oeffentlicheSeiten.test.js`,
  `kernTextOhneJs.test.js` laufen mit; nur Deutsch, kein hreflang-Ring.

## (e) Atlas-Karten für Wohnen (Ziel: mindestens drei)

| Karte | Stand heute | Weg aus der App |
|---|---|---|
| Miete (`#karte-miete`, BFS Strukturerhebung 2024) | auf `/kantonsatlas/` | ja, `KANTONSKARTE.mietzins` |
| Leerwohnungsziffer (`#karte-leer`, BFS Leerwohnungszählung 1.6.2026) | auf `/kantonsatlas/` | **nein** → Vorschlag in d |
| **dritte Karte: Vorschlag** | — | — |

**Vorschlag A (empfohlen): Wohneigentumsquote je Kanton**, BFS Strukturerhebung (Anteil der Haushalte, die in
der eigenen Wohnung oder im eigenen Haus wohnen). Amtlich, je Kanton, jährlich, gleiche Kartenform wie Miete
(Zahl je Kanton). Sie zeigt, wie viele in einem Kanton überhaupt zur Miete wohnen — das Gegenstück zur Mietkarte.
Kartentext eng halten (Fachprüfung): «Anteil der Wohnungen, die von den Eigentümerinnen und Eigentümern selbst
bewohnt werden» — **nicht** «100 minus Quote = Mietende», denn das BFS führt Genossenschafter und andere
Bewohnertypen getrennt. Definition beim Bau wörtlich vom BFS übernehmen; Lizenz der konkreten Tabelle ablesen
(OPEN-BY oder OPEN-BY-ASK) und als «Darstellung Maloja Plana nach BFS» kennzeichnen (Rechtsprüfung).
Datenquelle: BFS, «Wohneigentumsquote, nach Kanton 2019–2024» (ts-x-09.03.02.01.03b), veröffentlicht 05.03.2026,
https://statistik.admin.ch/de/asset/36398603 (Link-Prüfung 06.12.2026: die ältere Fassung 2019–2023,
asset 33947654, verweist selbst auf diese neuere). Die Kantonswerte sind noch nicht gelesen, die Lizenz noch nicht. Vorbehalt auf der Karte: Stichprobe, Schätzwerte mit Vertrauensbereich
(wie bei der Mietkarte, die ebenfalls aus der Strukturerhebung kommt). Kein Werkzeug in der App → kein Weg aus
der Karte (wie Leerwohnungen).

**Vorschlag B (Alternative): Mietbeiträge je Kanton** als Ja/«nachfragen»-Kachelkarte. Thematisch am nächsten,
aber: «nein» ist nicht belegbar (Gemeinden können eigene Programme haben), die Karte zeigt eher den Stand von
Malojas Erfassung als die Wirklichkeit, und der Atlas zeigt sonst Zahlen. Darum lieber als Bild in Teil 6 der
Erklärseite statt als Atlas-Karte.

Nicht gefunden als amtliche kantonale Zahl: Anteil der Mietkosten am Einkommen je Kanton. Vermutlich gibt die
BFS-Haushaltsbudgeterhebung das nur nach Grossregion — **nicht geprüft**, darum keine solche Karte.

## (f) Überschneidungen mit bestehenden Seiten

| Seite | Überschneidung | Umgang |
|---|---|---|
| `/sozialhilfe/` | Miete als Teil der Unterstützung; Sozialdienst | nur verlinken, nichts wiederholen |
| `/ergaenzungsleistungen/` | Mietzins-Höchstbeträge der EL (ELG Art. 10) | ein Satz + Link |
| `/kantonsatlas/`, `/kantone-im-vergleich/` | Mietpreise und Leerwohnungen je Kanton | verlinken; die Erklärseite nennt keine Zahlen |
| `/was-steht-mir-zu/` | nennt `bwoKantone` (kantonale Hilfen) | `wege` dorthin |
| Kandidat «Umziehen» (eigene Sitzung) | selbst kündigen, Kündigungsfristen, Umzug | FAQ 5 hier kurz, ausführlich dort; mit jener Sitzung abstimmen |
| Kandidat «Schulden, Mahnung und Betreibung» | Mietrückstand (OR Art. 257d), Wohnung als Folge | ein Satz + Link, wenn jene Seite steht |

## (g) Offene Fragen an Stebler Studios

1. **Adresse und Titel:** `/mieten/` und «Mieten: Kündigung, Mieterhöhung und Mietbeiträge» — passt das? (Die
   Adresse lässt sich später nicht mehr verschieben.)
2. **Leerwohnungsziffer aus der App:** am Schritt «Nächste Wohnung» im Ablauf «Wohnung gekündigt» aufklappbar
   zeigen? Und bleibt «Zum Verstehen» im Kapitel Wohnen ohne Karten (weil sie als Bilder schon dort sind)?
3. **Knöpfe in die App mitten in der Seite** (zu «Wohnung gekündigt», «Die Miete steigt», «Mietbeiträge») — oder
   nur der eine Knopf oben wie bei den anderen Erklärseiten?
4. **Nebenkosten** (Abrechnung prüfen) auf die Seite nehmen oder weglassen, damit sie kurz bleibt?
5. **Mieterverband** erwähnen (wie die App, ohne Link) oder nur die Schlichtungsbehörde?
6. **Dritte Atlas-Karte:** Wohneigentumsquote (A) bauen? Oder Mietbeiträge-Kachelkarte (B) im Atlas statt nur auf
   der Seite?
7. **Mängel an der Wohnung** (Reparatur verlangen, Mietzins hinterlegen, OR Art. 259a ff.) kommen in der App nicht
   vor. Weglassen (Seite spiegelt nur die App) oder als eigenes späteres Thema vormerken?

### Entscheide Stebler Studios, 06.12.2026 (Auswahl-Dialoge in dieser Sitzung)

**Das ist kein Bau-Ja.** Entschieden sind nur die Fragen; gebaut wird erst auf ein ausdrückliches «bauen».

| # | Frage | Entscheid |
|---|---|---|
| 1 | Adresse und Titel | **Ja:** `/mieten/`, «Mieten: Kündigung, Mieterhöhung und Mietbeiträge» |
| 2 | Leerwohnungsziffer aus der App | **Ja:** aufklappbar im Ablauf «Wohnung gekündigt», Schritt «Nächste Wohnung» (`VerstehenImWerkzeug` mit `karte: 'leer'`) |
| 3 | Knöpfe in die App mitten in der Seite | **Ja, auch im Text:** Frist ausrechnen → `wohnunggekuendigt` / `mietesteigt`, Mietbeiträge → `mietzins` (dazu der Kopfknopf). Falls `seiten-inhalt.mjs` das heute nicht kann, beim Bau ergänzen — Bauweise dann vorher vorlegen |
| 4 | Nebenkosten | **Ja, kurz:** zwei Sätze in Teil 4 aus `mieteSteigt.step6Text` / `step6Zahlen` (OR Art. 257a, 257b; VMWG Art. 4) |
| 5 | Mieterverband | **Ja, mit Einordnung:** «Interessenverband der Mieterinnen und Mieter, Beratung teils nur für Mitglieder», wie die App. Mit oder ohne Link wie die App (`DirektLinks.jsx`) |
| 6 | Atlas-Karten | **Beide:** Wohneigentumsquote (A) **und** Mietbeiträge-Kachelkarte (B) in den Kantonsatlas. Für B ein eigener Vorbehalt statt des Atlas-Satzes «dunkel heisst höhere Zahl»: zeigt, was Maloja erfasst hat; Gemeinden können zusätzliche Programme haben; «nachfragen» heisst nicht «gibt es nicht» (Rechtsprüfung, Befund 15). Damit hat Wohnen **vier** Karten: Miete, Leerwohnungen, Wohneigentum, Mietbeiträge |
| 6b | Welche Karte in die App | **Mietbeiträge-Karte** im Mietbeiträge-Rechner zum Aufklappen (`VERSTEHEN.mietzins` bekommt eine zweite Karte neben `miete`); **Wohneigentum nur auf der Website** (Atlas und Mieten-Seite), weil kein Werkzeug dazu passt |
| 7 | Mängel an der Wohnung | **Späteres Thema vormerken**, nicht auf diese Seite. Neuer Kandidat für die Landkarte «Wo etwas fehlt» (App hat dazu nichts) |

Folgen für den Bau, zusätzlich zu Abschnitt d: `KARTEN_NAME` bekommt `leer: 'Leerwohnungsziffer'` und einen Namen
für die Mietbeiträge-Karte (zwei Karten an einem Ort brauchen unterscheidbare Titel, a11y-Prüfung 16.11.2026);
`scripts/seiten/kantonsatlas.mjs` zwei neue Karten mit Legende und Quelle; Mietbeiträge-Karte zieht ihren Stand aus
`MIETZINS_DATA_VERSION`. Die Abschnitte b bis e oben bleiben als Herleitung stehen; wo sie von dieser Tabelle
abweichen (e: «B lieber nicht im Atlas»), gilt die Tabelle.

---

## Prüfung

Drei Prüfer am 06.12.2026, je read-only. Die Befunde sind **oben schon eingearbeitet**; hier steht, was sie
fanden und was offen bleibt.

**swiss-precision-pruefer** (Wortlaut aus den amtlichen Fedlex-Dateien: OR Fassung 01.10.2026, ZPO 01.07.2026,
VMWG 01.10.2025, ELG 01.01.2026; OR-Fassung ab 01.07.2027 ohne Änderung in Art. 253–279; BGE 143 III 15,
137 III 208, 140 III 244, 107 II 189, 136 III 431, 140 III 598):
- **1 blockierend, behoben:** Teil 5 Klagebewilligung. Die erste Fassung sagte «bei der Erhöhung an die
  Vermieterschaft» ohne Bedingung — beim abgelehnten Entscheidvorschlag geht sie an die ablehnende Partei, auch an
  Mietende (ZPO Art. 209 Abs. 1, Art. 211 Abs. 2–3). Hätte glauben lassen, man müsse nie ans Gericht.
- **Sollte, behoben:** «keine Bundesleistung» war fälschlich als App-Satz ausgewiesen und in der Sache schief;
  Vorspann «gilt überall gleich» zu absolut; FAQ 2 (Zahlungsrückstand), FAQ 4 (Kündigung: BGE 140 III 598),
  FAQ 5 (Vertragsvorbehalt), Ausnahmen OR 253b (Wortlaut, Kündigungsschutz bleibt), «kostenlos» → «ohne Gerichtskosten».
- **Hinweise, behoben:** Erwägungen statt Regesten zitieren (137 III 208 E. 3.1.3, 140 III 244 E. 5.1);
  BGE 143 III 15 als Rat statt Regel; Zuständigkeit ZPO Art. 33; Staffelmiete ohne Formular; «etwa» bei OR 269a.
- **Bestätigt:** OR 273 Abs. 2 Bst. b (60 Tage); vier Mietbeitrags-Kantone wie `mietzinsbeitraege.js`; ELG Art. 10
  Abs. 1 Bst. b; alle übrigen Sätze in Teil 1–5.
- **Nicht geprüft:** KVG Art. 65 (Vergleich Prämienverbilligung), OR Art. 273a, Bundes-Verbilligungen nach dem
  früheren WEG, BFS-Haushaltsbudgeterhebung, Definition der Wohneigentumsquote.
- **Folgeaufgabe:** «Stand 2026» bei den Mietbeiträgen wird am 01.01.2027 zum Vorjahr → Stand aus
  `MIETZINS_DATA_VERSION` ziehen, Abgleich 2027 vormerken. Nebenbefund: Kopfkommentar `mietzinsbeitraege.js:11`
  sagt noch «Stand 2025» (nicht angefasst).

**rechts-pruefer** (Vergleich mit `scripts/seiten-sprachen.mjs` RAHMEN, `build-seiten.mjs`, App-Texten):
- **2 blockierend, behoben:** (1) Teil 2 «Ohne Formular gilt es nicht» konnte vom Handeln abhalten — Titel geändert,
  Schutzsatz «die 30 Tage gelten trotzdem» für Kündigung und Erhöhung. (2) Doppelter und unpassender Vorbehalt
  (`bundesrecht: true` setzt den Bundes-Vorbehalt mit «Verfügung») — eigener Vorbehalt mit Fristen-Hinweis.
- **Sollte, behoben:** FAQ 1 (OR 270e drehte die Aussage fast um), FAQ 6 (Kündigungsschutz bleibt; kein
  Handlungsbefehl), Befehlsform «Fechten Sie an» auf der öffentlichen Seite allgemein formuliert, 20-Tage-Frist
  beim Entscheidvorschlag ergänzt, Lizenz der BFS-Tabelle beim Bau ablesen.
- **Hinweise, behoben:** Kernsatz «in der Regel» und «Gemeinden»; Legende der Kachelkarte; Mieterverband nur mit
  Einordnung; ch.ch ist amtlich (nur nicht abrufbar).
- **Urteil:** rechtlich tragfähig; nie «Anspruch», nie «gibt es nicht», Quellen sauber abgegrenzt.

**link-checker** (curl mit Gegenprobe auf erfundene Pfade): Ergebnis je Link in Tabelle c. Ersetzt: Schlichtungs-
behörden (neue Adresse `/de/schlichtungsverfahren`), Wohneigentumsquote (neuere Tabelle 2019–2024). Offen: Fedlex-
Anker (Fedlex liefert für jeden Pfad dieselbe Hülle) und Basel-Landschaft (Seite für Messwerkzeuge gesperrt) —
**beide vor dem Bau im Browser von Hand prüfen**.

**Beim Bau noch fällig:** neuer Prüfdurchgang am gebauten Text (Fach, Recht, copy, a11y), Wortlaut der ⟨neu⟩-Sätze
aus Fedlex, Lizenz und Werte der BFS-Tabelle, Abstimmung mit der Sitzung «Umziehen» (FAQ 5).
