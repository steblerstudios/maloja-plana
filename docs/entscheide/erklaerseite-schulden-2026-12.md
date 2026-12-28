# Erklärseite «Schulden, Mahnung und Betreibung» — Konzept

**Stand:** 30.11.2026 · **Status:** Vorschlag, nicht gebaut. Gebaut wird erst nach ausdrücklichem Ja von Stebler Studios.
**Herkunft:** Landkarte `docs/karten/app-ueberblick.html`, Abschnitt «Wo etwas fehlt» in
`docs/entscheide/app-ueberblick-2026-11.md` (Zeile «24 · Finanzen · Schulden, Mahnung und Betreibung»).
**Bereich:** Finanzen & Geld. **Arbeitstitel der Adresse:** `/schulden/` (neu, verschiebt nichts Bestehendes).

Diese Seite spiegelt vier App-Seiten:

| App-Seite (`view`) | In der App heisst sie | Datei |
|---|---|---|
| `schulden` | Schulden ordnen (Werkzeug) | `src/SchuldenManager.jsx` |
| `mahnung` | Mahnung erhalten | `src/MahnungErhalten.jsx` über `src/RechnungOffen.jsx` |
| `betreibung` | Zahlungsbefehl erhalten | `src/BetreibungErhalten.jsx` über `src/RechnungOffen.jsx` |
| `selbstmahnen` | Ihnen schuldet jemand Geld | `src/SelbstMahnen.jsx` |

Nah verwandt, aber nicht Teil der Zählung: `betreibungsauszug` («Betreibungsauszug bestellen»).

---

## (a) Wer liest die Seite, und welche eine Frage beantwortet sie?

**Wer:** Menschen, die einen Brief bekommen haben, der ihnen Angst macht: eine Mahnung, ein Inkassoschreiben,
einen Zahlungsbefehl. Oft am Abend, am Handy, gestresst. Daneben eine kleinere Gruppe: wer selbst Geld zugut hat
und nicht weiss, wie man richtig mahnt. Und Angehörige oder Begleitpersonen, die jemandem helfen wollen.

**Die eine Frage:** «Ich habe eine Mahnung oder einen Zahlungsbefehl bekommen — wie schlimm ist das, und was ist
jetzt der nächste Schritt?»

**Die Antwort der Seite in einem Satz:** Eine Mahnung ist eine Erinnerung, ein Zahlungsbefehl ist eine Behauptung
und noch kein Urteil; wer die Stufen kennt und die eine wichtige Frist (10 Tage beim Zahlungsbefehl) einhält,
behält fast alle Wege offen — und eine Schuldenberatung hilft kostenlos.

**Ton:** ruhig, ohne Angst zu machen. Keine Schreckwörter («Pfändung droht!»), keine Ausrufezeichen. Jede Stufe
wird so erklärt, dass klar ist, was sie bedeutet *und was sie nicht bedeutet* (kein Strafregister, kein Urteil).
Wie `/arbeitslosigkeit/`: eine Einordnung ohne Beträge, ausser den wenigen festen Zahlen aus dem Gesetz
(5 % Verzugszins, 10 Tage, 20 Tage, 5 Jahre, 20 Jahre).

**Art der Seite:** eine Erklärseite in `scripts/seiten-inhalt.mjs` (wie `/arbeitslosigkeit/`, `bundesrecht: true`,
`schichten: true`), keine Hintergrundseite mit Daten. Das SchKG und das OR gelten in der ganzen Schweiz gleich;
kantonal verschieden sind nur die Ämter und die Richtlinien zum Existenzminimum.

---

## (b) Gliederung

Form wie die bestehenden Erklärseiten: Vorspann · nummerierte Teile mit Bild (`bild`), einem Kurzsatz
(`kurzAbsatz`), Absätzen mit Gesetzesstelle in Klammern und Wegen (`wege`) · Häufige Fragen · Quellen ·
Weiterlesen (`hintergrund`).

**Titel:** «Schulden, Mahnung, Betreibung: was die Stufen bedeuten»
**Brotkrume:** «Schulden und Betreibung»
**Beschreibung (Meta):** «Was eine Mahnung bedeutet, was ein Zahlungsbefehl ist, welche Frist zählt und wo es
kostenlose Hilfe gibt. Eine ruhige Einordnung zum Schweizer Betreibungsrecht.»

**Vorspann (Entwurf):**
> In der Schweiz kommt eine offene Rechnung nicht von heute auf morgen vor Gericht. Es gibt Stufen: meist zuerst
> die Rechnung und eine Mahnung, erst danach vielleicht eine Betreibung beim Betreibungsamt. Auf jeder Stufe gibt
> es Wege, und die meisten bleiben offen, wenn man reagiert. Geregelt ist das im Obligationenrecht (OR) und im
> Bundesgesetz über Schuldbetreibung und Konkurs (SchKG); beide gelten in der ganzen Schweiz.

**Bild über allem** (`<ol class="zeit">`, wie bei `/arbeitslosigkeit/`): Rechnung → Mahnung → Zahlungsbefehl →
(Rechtsvorschlag oder Fortsetzung) → Pfändung → Verlustschein. Bei jeder Stufe ein Satz «was das heisst».

### 1. Die Mahnung: eine Erinnerung, noch keine Betreibung
- Mahnung setzt in Verzug, bei festem Zahltag schon dessen Ablauf (OR Art. 102).
- Eine Betreibung beginnt erst mit dem Zahlungsbefehl des Betreibungsamts (SchKG Art. 38 Abs. 2). Das Gesetz
  verlangt vorher keine Mahnung (Art. 67 nennt nur die Angaben im Begehren); die Krankenkasse muss aber zuerst
  mahnen (KVG Art. 64a Abs. 1–2). Der Satz steht ruhig da, damit niemand auf «es kam ja keine Mahnung» baut.
- Die Frist auf der Mahnung setzt die Gläubigerseite, nicht das Gesetz. Sich innert Frist melden hält die Wege offen.
- Prüfen: Betrag, Rechnungsnummer, Leistung; schon bezahlt → Beleg schicken; falsch → schriftlich bestreiten.
- Bild: Irrtum/Richtig — «Nach der Mahnung kommt sofort das Betreibungsamt.» / «Das Betreibungsamt wird nur tätig,
  wenn die Gläubigerseite eine Betreibung verlangt.» *(SchKG Art. 67 — neu gegenüber der App, prüfen)*
- Wege: App `mahnung`.

### 2. Was dazukommen darf — und was nicht
- Verzugszins 5 % im Jahr, ausser der Vertrag sieht mehr vor (OR Art. 104 Abs. 1–2); kein Zins auf Zins (OR Art. 105 Abs. 3).
- Gebühren, beschreibend statt als Anweisung (Rechtsprüfung): «Das OR sieht keine Mahngebühr vor. Nach K-Tipp und
  SRF Kassensturz sind Gebühren in der Regel nur geschuldet, wenn sie vorher vereinbart wurden. Einen weiteren
  Schaden müsste die Gläubigerseite belegen (OR Art. 106). Im Streitfall entscheidet ein Gericht.» Die konkrete
  Zahlungsanweisung («Gebühren bestritten» vermerken) bleibt in der App; die Seite führt mit einem Knopf dorthin.
- Inkassobüro: Nachweis der Vollmacht oder Abtretung verlangen; Vertretungskosten vor dem Betreibungsamt dürfen
  nicht überbunden werden (SchKG Art. 27 Abs. 2). Alles Weitere nur zugeschrieben: «Nach Einschätzung der Berner
  Schuldenberatung …».
- Stimmt die Forderung, trägt die schuldende Person die Betreibungskosten (SchKG Art. 68 Abs. 1).
- Verjährung privater Forderungen: meist 10, für Miete, Handwerk, Arzt 5 Jahre (OR Art. 127, 128 Ziff. 1 und 3);
  muss selbst geltend gemacht werden (OR Art. 142). Neu zu laufen beginnt sie mit einer Zins- oder Abschlagszahlung,
  einer Anerkennung und auch mit einer Betreibung (OR Art. 135 Ziff. 1 und 2, 137 Abs. 1); bei schriftlicher
  Anerkennung immer 10 Jahre (Art. 137 Abs. 2). Steuern und Krankenkassen-Ausstände verjähren nach eigenen Regeln.
  *Fachprüfung: «Anzahlung» ist ungenau — auch in der App (`mahnung.step2Verjaehrung`) in «Abschlagszahlung» ändern.*
- Wege: App `mahnung` (Verzugszins überschlagen).

### 3. Wo feste Regeln gelten: Miete, Krankenkasse, Steuern, Bussen
- Miete: Zahlungsfrist mit Kündigungsandrohung, bei Wohnungen mindestens 30 Tage (OR Art. 257d) — zuerst behandeln.
- Krankenkasse: Mahnung, Zahlungsaufforderung mit 30 Tagen Nachfrist, dann muss sie betreiben (KVG Art. 64a Abs. 1–2);
  kein Kassenwechsel mit Ausständen (Art. 64a Abs. 6); in einigen Kantonen Liste säumiger Prämienzahlender (Abs. 7).
- Steuern: Raten oder Fristerstreckung bei erheblicher Härte (DBG Art. 166); Erlassgesuch vor dem Zahlungsbefehl
  stellen (DBG Art. 167 Abs. 4); Kantons- und Gemeindesteuern nach kantonalem Recht.
- Bussen: Raten, Fristverlängerung, gemeinnützige Arbeit, solange die Busse nicht umgewandelt ist (StGB Art. 35, 79a, 106).
- Wege: `/krankenkasse/#aenderungen`, `/steuern/`, App `wohnunggekuendigt`.
- Bild: Liste «Diese vier zuerst»: Kündigung der Wohnung, Leistungsaufschub der Kasse, Erlass nur vor dem
  Zahlungsbefehl, Ersatzfreiheitsstrafe bei Bussen (StGB Art. 106) — sachlich benannt, ohne Schreckwort.

### 4. Der Zahlungsbefehl: zehn Tage für den Rechtsvorschlag
- Zahlungsbefehl ist eine Behauptung, kein Urteil, kein Strafregistereintrag.
- 10 Tage ab Zustellung für den Rechtsvorschlag, mündlich oder schriftlich (SchKG Art. 74 Abs. 1), ohne
  Begründung (Art. 75 Abs. 1); bei Teilbestreitung den Betrag nennen (Art. 74 Abs. 2). Betreibungsferien (sieben Tage vor und nach Ostern und
  Weihnachten, 15.–31. Juli, SchKG Art. 56 Ziff. 2) halten die Frist nicht an; fällt ihr Ende hinein, verlängert sie
  sich bis zum dritten Tag danach, Samstage, Sonntage und Feiertage nicht mitgezählt (Art. 63). Gilt nicht für die
  Wechselbetreibung (Art. 56 Ziff. 2; dort 5 Tage, Art. 179). Ruhiger Rat wie in der App: früher ist nie falsch.
- Danach muss die Gläubigerseite handeln: Rechtsöffnung (SchKG Art. 80, 82), bei Behörden und Krankenkasse oft
  über eine Verfügung (Art. 79, 80); nach provisorischer Rechtsöffnung 20 Tage für die Aberkennungsklage (Art. 83 Abs. 2).
- Ohne Rechtsvorschlag: Fortsetzung frühestens 20 Tage nach Zustellung (Art. 88 Abs. 1), dann meist Pfändung.
- Nur beschreiben, nicht raten (Rechtsprüfung, Blocker behoben): «Der Rechtsvorschlag braucht keine Begründung
  (Art. 75). Danach muss die Gläubigerseite ein Gericht oder eine Verfügung bemühen. Stimmt die Forderung am Ende,
  tragen Sie zusätzlich Betreibungs- und allenfalls Prozesskosten (Art. 68, ZPO Art. 106). Sind Sie unsicher,
  fragen Sie innert der 10 Tage eine Schuldenberatung.»
- **Sichtbarer Kurzsatz** (nicht im Aufklappteil, sonst kippt «nur eine Behauptung» in Verharmlosung): «Ein
  Zahlungsbefehl ist noch kein Urteil. Ohne Rechtsvorschlag innert 10 Tagen kann die Gläubigerseite aber nach
  20 Tagen die Fortsetzung verlangen, meist die Pfändung (SchKG Art. 74, 88).»
- Bild: Zeitleiste «Zustellung · Tag 10 · Tag 20».
- Wege: App `betreibung` (Frist in den Kalender).

### 5. Im Register: wer die Betreibung sieht und wie lange
- Einsicht nur mit glaubhaftem Interesse, etwa für einen Mietvertrag (SchKG Art. 8a Abs. 1–2).
- Sichtbar für Dritte bis fünf Jahre nach Abschluss des Verfahrens (Art. 8a Abs. 4).
- Text aus der App übernehmen (`betreibungsAuszug.step4Text`, vollständiger als dieser Entwurf): nicht gezeigt,
  wenn die Betreibung nichtig ist oder aufgehoben wurde, wenn Sie eine Rückforderungsklage gewonnen haben oder wenn
  die Gläubigerseite sie zurückgezogen hat (Art. 8a Abs. 3 Bst. a–c). Nach Rechtsvorschlag Gesuch frühestens drei
  Monate nach Zustellung; das Amt setzt der Gläubigerseite 20 Tage für den Nachweis, dass sie ein Verfahren
  eingeleitet hat; kommt er später, wird die Betreibung wieder sichtbar (Bst. d; Fassung seit 1.1.2026, AS 2025 522).
- Wer zahlt, kann die Gläubigerseite um Rückzug der Betreibung bitten; ob sie zurückzieht, entscheidet sie.
- Wege: App `betreibungsauszug`.

### 6. Pfändung und Existenzminimum: was Ihnen bleibt
- Erspartes kann gepfändet werden (wie in der App, SchKG Art. 92 e contrario) — darum kein «was immer bleibt».
- Bei der Lohnpfändung bleibt, was das Betreibungsamt nach seinem Ermessen als unbedingt notwendig festlegt, das
  betreibungsrechtliche Existenzminimum (SchKG Art. 93 Abs. 1); es ist nicht dieselbe Zahl wie der Grundbedarf der
  Sozialhilfe. Lohn wird höchstens ein Jahr gepfändet (Art. 93 Abs. 2). Auf Antrag zahlt das Amt die laufenden
  Krankenkassenprämien direkt (Art. 93 Abs. 4). *(«kantonale Richtlinien» steht nicht im Gesetz; die App sagt es
  so — Wortlaut dort beim nächsten Durchgang prüfen.)*
- Unpfändbar u. a. unentbehrliche persönliche Gegenstände, Sozialhilfe, AHV/IV-Renten, Ergänzungsleistungen (Art. 92).
- Bild: zwei Spalten «Kann gepfändet werden» / «Bleibt».
- Wege: `/sozialhilfe/`, `/ergaenzungsleistungen/`, App `budget`.

### 7. Der Verlustschein — und wie es weitergeht
- Reicht das Gepfändete nicht, gibt es einen Verlustschein (Art. 149). War gar nichts pfändbar, ist die
  Pfändungsurkunde selbst der Verlustschein; reichte es nur nicht, gilt sie als provisorischer (Art. 115 Abs. 1–2).
- Forderung aus Verlustschein verjährt 20 Jahre nach Ausstellung, ohne Zins (Art. 149 Abs. 4, 149a Abs. 1).
  Wer beim Amt zahlt, lässt den Eintrag löschen (Art. 149a Abs. 2–3) — ein guter Weg-Satz.
- Wege aus der Verschuldung: Schuldenberatung; die einvernehmliche private Schuldenbereinigung ist ein
  **gerichtliches** Verfahren beim Nachlassgericht, für wer nicht der Konkursbetreibung unterliegt (SchKG Art. 333 f.)
  — nicht zu verwechseln mit der Sanierung durch Beratungsstellen; Insolvenzerklärung beim Gericht, das den Konkurs
  nur eröffnet, wenn keine Aussicht auf eine Schuldenbereinigung besteht (Art. 191), mit Kostenvorschuss (Art. 169,
  194 Abs. 1).
- **Die Falle gehört dazu (Rechtsprüfung, Blocker):** Ein Privatkonkurs löscht die Schulden nicht. Aus den
  Konkursverlustscheinen kann wieder betrieben werden, sobald neues Vermögen da ist (Art. 265 Abs. 2, 265a —
  am Volltext gelesen). Sichtbarer Kurzsatz: «Lassen Sie sich vorher von einer anerkannten Schuldenberatung beraten.»
- **Teil 7 erst bauen, wenn die SchKG-Fassung ab 1.1.2029 gelesen ist** (siehe Prüfung der Links); dazu ein
  `pruefenBis` vor dem 1.1.2029.
- Wenn das Einkommen auf Dauer nicht reicht, rät die Berner Schuldenberatung, zuerst laufende Rechnungen (Miete,
  Krankenkasse) zu zahlen und keine Ratenvereinbarungen oder Schuldanerkennungen zu unterschreiben
  (schuldeninfo.ch, «Weiterleben mit Schulden») — immer zugeschrieben, nie als Rat der Seite.
- Wege: App `schulden`, Schuldenberatung.

### 8. Wenn Ihnen jemand Geld schuldet
- Kurz und ausgewogen: freundlich erinnern, mit Frist mahnen, Versand belegen; ab Verzug 5 % Zins (OR Art. 102, 104).
- Eine Betreibung verlangt die Gläubigerseite mit dem Betreibungsbegehren beim Amt am Wohnsitz der schuldenden
  Person, schriftlich oder mündlich (SchKG Art. 46, 67); die Kosten schiesst die Gläubigerseite vor, tragen muss sie
  am Ende die schuldende Person (Art. 68 Abs. 1).
- Hinweis: Eine Betreibung ist für die andere Person belastend; zuerst reden lohnt sich oft.
- Wege: App `selbstmahnen` (Briefvorlage Erinnerung/Mahnung).

**Häufige Fragen (Entwurf, 6):**
1. *Steht eine Betreibung im Strafregister?* — Nein. Sie steht im Betreibungsregister; Dritte sehen sie nur mit
   Interesse, bis fünf Jahre nach Abschluss (SchKG Art. 8a).
2. *Muss ich Mahngebühren zahlen?* — In der Regel nicht, ausser vorher ausdrücklich und beziffert vereinbart (s. Teil 2).
3. *Ich habe die 10 Tage verpasst. Ist alles verloren?* — Nicht unbedingt, aber jetzt zählt Zeit: Die
   Gläubigerseite kann die Fortsetzung verlangen. Eine Wiederherstellung der Frist gibt es nur bei einem
   unverschuldeten Hindernis, mit begründetem Gesuch an die Aufsichtsbehörde oder das Gericht, innert derselben
   Frist ab Wegfall des Hindernisses (SchKG Art. 33 Abs. 4). Es bleiben andere Wege: Aufhebung, wenn Sie Zahlung
   oder Stundung mit Urkunden belegen (Art. 85), die Feststellungsklage (Art. 85a), die Rückforderung einer
   bezahlten Nichtschuld innert eines Jahres (Art. 86). Fragen Sie sofort bei einer Schuldenberatung.
4. *Darf mir der Lohn ganz gepfändet werden?* — Nein, das Existenzminimum bleibt (Art. 93).
5. *Kann jemand mich betreiben, auch wenn ich nichts schulde?* — Fassung nach Rechtsprüfung: «Ja, eine Betreibung
   verlangen kann jede Person. Sie muss dem Betreibungsamt die Forderungsurkunde oder den Grund der Forderung
   angeben (Art. 67 Abs. 1 Ziff. 4). Ob die Forderung besteht, entscheidet erst ein Gericht, wenn Sie
   Rechtsvorschlag erheben (Art. 79–84). Darum ist der Rechtsvorschlag innert 10 Tagen wichtig (Art. 74).
   Bei einer nichtigen Betreibung hilft die Beschwerde an die Aufsichtsbehörde innert 10 Tagen (Art. 17). Danach können Sie unter Umständen verlangen, dass die Betreibung Dritten nicht mehr gezeigt
   wird, ausser die Gläubigerseite leitet rechtzeitig ein Verfahren ein (Art. 8a Abs. 3 Bst. d).» *Offen: Der
   Satz zum Amt folgt aus dem Aufbau des Gesetzes, nicht aus einem Artikel; eine amtliche Fundstelle (z. B.
   Betreibungsschalter des BJ) ist noch zu suchen.*
6. *Was kostet eine Schuldenberatung?* — «Die anerkannten Fachstellen von Schuldenberatung Schweiz beraten in der
   Regel kostenlos.» **Erst nach Beleg auf schulden.ch** (heute nicht belegt). Dazu, ebenfalls zu belegen: «Vorsicht
   bei Angeboten, die vorab Geld verlangen.» Bis dahin gilt auch der Antwortsatz in (a) nur als Entwurf.

**Quellen:** siehe (c). **Weiterlesen (`hintergrund`):** `kantonsatlas`, `was-steht-mir-zu`.
**Vorbehalt — Konflikt (Rechtsprüfung, Blocker):** Der Rahmentext `vorbehaltBund` (`scripts/seiten-sprachen.mjs`)
sagt, die Seite nenne «bewusst keine Beträge, Sätze oder Einkommensgrenzen»; der Kopf von `seiten-inhalt.mjs`
verbietet Prozentsätze. Die 5 % Verzugszins wären damit ein Widerspruch. Zwei Wege, siehe (g) Frage 7:
(A) 5 % weglassen und auf den Zinsrechner der App verweisen, oder (B) eigener Vorbehalt: «… nennt Fristen und
Sätze nur, wo das Bundesrecht sie für alle gleich festlegt.» Dazu ergänzt: «Bei Fristen zählt das Datum der
Zustellung auf dem Zahlungsbefehl; im Zweifel innert der Frist beraten lassen.»
**Quellenhinweis (eigener, statt `quellenLeiseOhneSkos`):** «Nicht alle davon sind Behörden: K-Tipp und SRF sind
Medien, Schuldenberatung Schweiz und die Berner Schuldenberatung sind Fachstellen. Ihre Einschätzungen sind keine
amtliche Auskunft.» Der Satz «keine Verbindung, keine Billigung» kommt automatisch aus `build-seiten.mjs`.

---

## (c) Quellen

Grundsatz wie in der App: Gesetzesstellen als Fedlex-Anker, amtliche Stellen vor Beratungsstellen, Medien nur
als Beleg für die Gebühren-Frage. Linkprüfung: siehe Abschnitt «Prüfung der Links» weiter unten.

| Schlüssel (Vorschlag) | Herausgeber · Titel | Belegt | Link |
|---|---|---|---|
| `schkg` | Bund, SR 281.1 · SchKG | Art. 8a, 17, 27, 33, 38, 46, 56, 63, 67, 68, 74, 75, 79–86, 88, 92, 93, 115, 149, 149a, 169, 179, 191, 194, 265, 265a, 333 f. (Stand 1.1.2026) | `https://www.fedlex.admin.ch/eli/cc/11/529_488_529/de` |
| `or` | Bund, SR 220 · Obligationenrecht | Art. 85, 86, 102, 104, 105, 106, 127, 128, 135, 137, 142, 257d | `https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de` |
| `kvg` | Bund, SR 832.10 · KVG | Art. 64a | `https://www.fedlex.admin.ch/eli/cc/1995/1328_1328_1328/de` |
| `dbg` | Bund, SR 642.11 · DBG | Art. 166, 167 | `https://www.fedlex.admin.ch/eli/cc/1991/1184_1184_1184/de` |
| `stgb` | Bund, SR 311.0 · StGB | Art. 35, 79a, 106 | `https://www.fedlex.admin.ch/eli/cc/54/757_781_799/de` |
| `zpo` | Bund, SR 272 · ZPO | Art. 106 | (Adresse noch erheben) |
| `betreibungsschalter` | Bundesamt für Justiz · Betreibungsschalter | zuständiges Amt finden, Formulare | `https://www.betreibungsschalter.ch/de/startseite/` |
| `schuldenCh` | Schuldenberatung Schweiz (Dachverband) | anerkannte Beratungsstellen | `https://schulden.ch` |
| `schuldeninfo` | Berner Schuldenberatung · Schulden-ABC, «Weiterleben mit Schulden» | Inkasso, Vorrang laufender Rechnungen | `https://www.schuldeninfo.ch/Schulden-ABC.html`, PDF |
| `caritas` | Caritas Schweiz (Hilfswerk) · Schuldenberatung | weitere Beratungsstellen | `https://www.caritas.ch/de/schuldenberatung/` — nur falls gewünscht, als Hilfswerk gekennzeichnet |
| `ktipp` | K-Tipp Rechtsschutz · Mahngebühren | Gebühren nur bei Vereinbarung | s. Prüfung |
| `srf` | SRF Kassensturz · Inkassogebühren | dito | s. Prüfung |

Die Gesetzesstellen, die die App schon führt, sind dort im September 2026 geprüft (`mahnung.quelle`,
`betreibung.quelle`, `betreibungsAuszug.quelle`, `selbstMahnen.quelle` in `src/i18n/de.js`). **Neu gegenüber der
App** und darum besonders zu prüfen: SchKG Art. 33 Abs. 4, 56, 63, 67, 115, 191, 333 ff.; ZPO Art. 106 als Link.

---

## (d) Knöpfe in die App und was in `ErklaerseiteLink.jsx` dazukäme

Hier nur beschrieben — die Datei teilen sich alle Erklärseiten-Sitzungen; geändert wird sie erst beim Bau, in einem
Zug mit `build-seiten.mjs`, `sitemap.xml` und `BetaGate.jsx`.

**Von der Seite in die App** (Knopf «In Maloja öffnen» je Teil, wie die bestehenden Seiten):

| Teil | Knopf führt nach |
|---|---|
| 1, 2 | `/app/#mahnung` |
| 3 | `/app/#mahnung` (Schritt 4) · `/app/#wohnunggekuendigt` |
| 4 | `/app/#betreibung` |
| 5 | `/app/#betreibungsauszug` |
| 6, 7 | `/app/#schulden` · `/app/#budget` |
| 8 | `/app/#selbstmahnen` |

(Genaue Ankerform beim Bau an `scripts/seiten-ziele.mjs` / `hashRouter.js` ausrichten.)

**Von der App zur Seite — Ergänzungen in `src/components/ErklaerseiteLink.jsx`:**

```js
// ERKLAERSEITE: Link «Wie das System dahinter funktioniert» im Werkzeug
schulden: '/schulden/',
mahnung: '/schulden/',
betreibung: '/schulden/',
selbstmahnen: '/schulden/',
// betreibungsauszug: '/schulden/#register'  ← offen, siehe (g)

// ZUM_VERSTEHEN.finanzen.seiten: dritter Eintrag
['/schulden/', 'Schulden und Betreibung'],

// MEHR_DAZU (Link an einem einzelnen Schritt eines Ablaufs), falls gewünscht:
schuldenRegister: ['/schulden/#register', 'Im Betreibungsregister'],
```

Prüfen beim Bau: ob `ErklaerseiteLink` in `RechnungOffen.jsx` und `SelbstMahnen.jsx` überhaupt gerendert wird
(heute nur in Werkzeugen mit Eintrag); der Wächter `appZurErklaerseite.test.js` muss die neue Adresse kennen.
Keine neue Übersetzung nötig: der Linktext `erklaerseite.link` besteht in allen fünf Sprachen.

Falls eine Atlas-Karte aus (e) gebaut wird: `KANTONSKARTE.betreibung` und `VERSTEHEN.betreibung = { karte: … }`.

---

## (e) Karten im Kantonsatlas für den Bereich Finanzen

Heute: «Steuern bei 80'000 Fr. Lohn» und «Sozialhilfequote». Ziel: mindestens drei.

| Vorschlag | Was die Karte zeigt | Amtliche Datenquelle | Bewertung |
|---|---|---|---|
| **Zahlungsbefehle je 1000 Einwohner** | wie oft betrieben wird, je Kanton | BFS, Statistik Betreibungen und Konkurse — **Adresse in dieser Sitzung nicht gefunden** (BFS-Portal umgezogen), beim Atlas-Bau erheben | stärkster Kandidat, wenn Kantonswerte vorliegen. Vorsicht beim Lesen: viele Betreibungen kommen von Krankenkassen und Steuerämtern; mehr Betreibungen heisst nicht «ärmere Menschen». Text vom `sozio-pruefer` gegenlesen lassen |
| **Verlustscheine je 1000 Einwohner** | wie oft Betreibungen ohne volle Deckung enden | dito | nur wenn in derselben Statistik je Kanton |
| **Liste säumiger Prämienzahlender: ja/nein** | Kantone mit «schwarzer Liste» nach KVG Art. 64a Abs. 7 | s. Prüfung | keine Zahl, eine Ja/Nein-Karte; nur mit amtlicher Liste und Stand |
| Prämienausstände je Kanton | Ausstände nach KVG Art. 64a | BAG, Statistik der OKP (s. Prüfung) | nur wenn eine Tabelle mit Kantonswerten belegt ist |
| Verschuldung der Haushalte | Zahlungsrückstände | BFS SILC | gibt es nur für die ganze Schweiz → **keine Kantonskarte** |

---

## (f) Überschneidungen mit bestehenden Seiten

- **`/krankenkasse/`, Teil 8:** sagt schon, dass Ausstände den Kassenwechsel sperren. Auf der neuen Seite nur kurz
  und mit Weg dorthin; keine zweite, abweichende Fassung.
- **`/sozialhilfe/`:** «Existenzminimum» heisst dort etwas anderes (SKOS-Grundbedarf). Teil 6 grenzt das ausdrücklich
  ab und verlinkt.
- **`/steuern/`:** Erlass und Raten bei der Steuer gehören thematisch zu beiden; auf `/steuern/` steht dazu heute
  nichts. Vorschlag: nur hier, mit Weg von `/steuern/` hierher (später, eigene Entscheidung).
- **`/was-steht-mir-zu/`:** keine Überschneidung im Inhalt; Weiterlesen.
- **App:** Die Seite erklärt das System, die App führt Schritt für Schritt. Alle Fachsätze der Seite stammen aus den
  fachgeprüften App-Texten oder sind oben als neu markiert — keine zweite Wahrheit.
- **Andere Kandidaten der Landkarte:** «Mieten: Kündigung, Erhöhung» (Zahlungsverzug OR Art. 257d) — dort ausführlich,
  hier nur ein Satz.

---

## (g) Offene Fragen an Stebler Studios

1. **Adresse:** `/schulden/` oder `/betreibung/`? (Vorschlag `/schulden/`: so suchen Menschen; `betreibung` steht
   aber im App-Register als Suchwort.)
2. **Teil 8 «Wenn Ihnen jemand Geld schuldet»** auf dieselbe Seite oder weglassen? Er wechselt die Perspektive.
   Vorschlag: drin lassen, kurz, als letzter Teil.
3. **Privatkonkurs und Schuldensanierung** (Teil 7) nennen oder nur auf die Beratung verweisen? Vorschlag: nennen,
   ohne zu empfehlen, mit dem Satz «lassen Sie sich vorher beraten».
4. **Atlas-Karte «Zahlungsbefehle je Kanton»** bauen lassen (eigene Sitzung, Daten BFS)? Sie macht den dritten
   Finanzen-Eintrag, braucht aber einen sorgfältigen Begleitsatz.
5. **`betreibungsauszug`** ebenfalls auf die neue Seite verlinken (Anker `#register`)?
6. **Übersetzungen:** wie bei allen Erklärseiten zuerst nur Deutsch?
7. **5 % Verzugszins auf der Seite nennen?** (A) weglassen und auf die App verweisen — passt zur Regel «keine
   Sätze»; (B) nennen und dafür einen eigenen Vorbehalt schreiben (Übersetzungen müssten später nachziehen).
   Vorschlag: (A), die Seite bleibt damit im Muster der übrigen Erklärseiten.

---

## Prüfung der Links (30.11.2026)

Gemessen mit `curl -L` (Status nach Umleitungen, Seitentitel), teils durch den `link-checker`, teils in dieser
Sitzung nachgemessen, weil dem `link-checker` ein Aufruf verweigert wurde.

| Quelle | Status | Urteil |
|---|---|---|
| Fedlex SchKG, OR, KVG, DBG, StGB, ZPO (`/eli/cc/2010/262/de`) | 200, Titel «Fedlex» | erreichbar; Fedlex rendert im Browser, darum zusätzlich über den SPARQL-Endpunkt geprüft (unten) |
| `https://www.betreibungsschalter.ch/de/startseite/` | 200 | **gut**: Seite des Bundesamts für Justiz (Logo und Links auf bj.admin.ch), mit «Zuständiges Amt finden». Ersetzt den toten BJ-Link |
| `https://www.bj.admin.ch/bj/de/home/wirtschaft/schkg.html` | **404** | tot (BJ-Website neu). Nicht verwenden |
| `https://schulden.ch/` | 200, «Schuldenberatung Schweiz» | gut. Eine Unterseite mit der Liste der Beratungsstellen ist **nicht gefunden**; erfundene Unterseiten leiten still auf die Startseite um, ein toter Unterlink fiele also nicht auf |
| `https://www.schuldeninfo.ch/Schulden-ABC.html` | 200 | gut; gleiche stille Umleitung bei falschen Adressen |
| schuldeninfo.ch, PDF «Weiterleben mit Schulden» | 200 | erreichbar; Inhalt wie in der App (September 2026) zitiert, heute nicht neu gelesen |
| `https://www.caritas.ch/de/schuldenberatung/` | 200 | erreichbar (Titel leer ausgelesen) |
| K-Tipp Rechtsschutz, Mahngebühren | 200, Titel passt | gut |
| SRF Kassensturz, Inkassogebühren | 200, Titel passt | gut |
| BAG, Statistik der obligatorischen Krankenversicherung | 200 | Seite gut; ob es Kantonswerte zu Ausständen gibt, **nicht geprüft** |
| `betreibungsschalter-plus.ch` | 200 | nicht amtlich erkennbar, **nicht verwenden** |
| `kbks.ch` (Richtlinien Existenzminimum) | keine Antwort | **nicht belegt**; Teil 6 verweist darum aufs Betreibungsamt, nicht auf die Richtlinien |
| BFS, Statistik Betreibungen und Konkurse | alte bfs.admin.ch-Adressen 404 (Portal umgezogen nach statistik.admin.ch) | **keine Quelle gefunden** in dieser Sitzung |
| EasyGov | 200 | Firmenportal, keine Ämtersuche — nicht verwenden |

**Fedlex im Volltext (SPARQL + Filestore, SchKG Fassung 1.1.2026):** gelesen und wie im Konzept verwendet:
Art. 33 Abs. 4 (Wiederherstellung der Frist bei unverschuldetem Hindernis), Art. 56 (Betreibungsferien: sieben
Tage vor und nach Ostern und Weihnachten, 15.–31. Juli), Art. 63 (Ferien hemmen den Fristenlauf nicht; fällt das
Ende hinein, verlängert sich die Frist bis zum dritten Tag danach), Art. 67 (Betreibungsbegehren schriftlich oder
mündlich), Art. 68 Abs. 1 (Schuldner trägt, Gläubiger schiesst vor), Art. 115 (Pfändungsurkunde als Verlustschein),
Art. 149a (20 Jahre, Tilgung jederzeit beim Amt, Löschung), Art. 191 (Insolvenzerklärung; Konkurs nur ohne Aussicht
auf Schuldenbereinigung), Art. 333 (einvernehmliche private Schuldenbereinigung, nur wer nicht der
Konkursbetreibung unterliegt).

**Auffällig:** Fedlex führt bereits eine **SchKG-Fassung gültig ab 1.1.2029**, noch ohne Text. Der Fachprüfer hat
über SPARQL zwei Änderungen gefunden, die das Parlament am 19.06.2026 beschlossen hat (Bundesblatt):
«Sanierungsverfahren für natürliche Personen» (`eli/fga/2026/1768`) — betrifft Teil 7 — und «Schweizweite
Betreibungsauskunft, elektronische Zustellungen und Online-Versteigerung» (`eli/fga/2026/1767`) — betrifft Teil 5
und die App-Seite `betreibungsauszug`. Welche Änderung wann in Kraft tritt, ist **nicht belegt**. Vor dem Bau
erheben und `pruefenBis` danach setzen.

Nicht wörtlich im Gesetz belegt und darum offen: «das Betreibungsamt prüft nicht, ob die Forderung besteht»
(FAQ 5). Art. 67 nennt nur, was im Begehren stehen muss. Entweder eine amtliche Stelle (z. B. Betreibungsschalter)
findet sich dafür, oder der Satz wird vorsichtiger: «Wer betreibt, muss beim Betreibungsamt keinen Beweis
vorlegen» — ebenfalls zu belegen.

## Prüfung durch swiss-precision-pruefer und rechts-pruefer (30.11.2026)

**swiss-precision-pruefer** (gegen den Wortlaut auf Fedlex: SchKG 1.1.2026, OR 1.10.2026, KVG 1.7.2026,
DBG 2.9.2026, StGB 1.11.2026, und gegen die App-Texte): *keine falsche Zahl, keine erfundene Stelle.* Bestätigt:
5 %, 10 Tage, 20 Tage, 5 Jahre, 20 Jahre; OR 85, 86, 102, 104, 105; SchKG 8a Abs. 1, 2, 4, 27 Abs. 2, 33 Abs. 4, 38,
46, 56, 63, 67, 68, 74, 79, 80, 82, 83 Abs. 2, 88, 92, 93, 115, 149, 149a, 191, 333; KVG 64a; DBG 166, 167; ZPO 106.
Korrigiert und oben eingearbeitet: «ohne Begründung» steht in Art. 75, nicht 74; Art. 63 zweiter Satz und
Wechselbetreibung; Art. 8a Abs. 3 vollständig (Bst. b, 20-Tage-Nachweis); FAQ 3 (Aufsichtsbehörde, gleiche Frist,
Wege nach Art. 85, 85a, 86); FAQ 5 belegbar über Art. 67 Abs. 1 Ziff. 4; Verjährung (Betreibung unterbricht,
öffentlich-rechtliche Forderungen ausgenommen, «Abschlagszahlung»); Art. 93 «Ermessen» statt «kantonale
Richtlinien», ein Jahr, Prämien direkt; Art. 115 Abs. 1–2; Art. 191 mit Kostenvorschuss; Art. 333 als gerichtliches
Verfahren; keine Mahnpflicht vor der Betreibung ausser bei der Krankenkasse; die zwei SchKG-Revisionen vom
19.06.2026. Noch offen: FAQ 6 (kostenlos) ohne Beleg.
Kann-Ergänzungen für den Bau: KVG 64a Abs. 2 (höchstens zweimal im Jahr betreiben), StGB 79a Abs. 1 Bst. c,
Ordnungsbussen-Satz aus der App, OR 257d gilt auch für Geschäftsräume, Art. 149a gegenüber Erben.

**rechts-pruefer** (gegen Konzept, App-Texte und Rahmentexte in `seiten-sprachen.mjs` / `build-seiten.mjs`):
*im Kern sauber und ruhig.* Drei Blocker, alle im Konzept behoben bzw. als Entscheid an Stebler Studios gestellt:
(1) «Rechtsvorschlag nur, wenn bestritten» war ein Rat → jetzt beschreibend mit Beratungshinweis; (2) Teil 7 ohne
Art. 265 → Falle «Privatkonkurs löscht die Schulden nicht» aufgenommen, Bau erst nach Klärung der Fassung 2029;
(3) 5 % widerspricht dem Vorbehalt «keine Sätze» → Frage 7. Weiter eingearbeitet: Gebühren beschreibend und
zugeschrieben, Rat der Berner Schuldenberatung nur zugeschrieben, «Stimmt die Forderung, trägt …», eigener
Quellenhinweis für Medien und Fachstellen, Caritas in der Quellentabelle gekennzeichnet, Rückzug entscheidet die
Gläubigerseite, Erspartes pfändbar, kein Schreckwort «Freiheit», 20-Tage-Kurzsatz sichtbar statt im Aufklappteil.
Noch offen: Beleg «kostenlos» und Warnung vor gewerblichen Schuldensanierern (beides erst mit Quelle).

**Beifang für die App** (nicht in dieser Sitzung geändert, nur notiert): `mahnung.step2Verjaehrung` «Anzahlung» →
«Abschlagszahlung»; `betreibung.step3Text` «nach kantonalen Richtlinien» und «kostenlos und vertraulich» ohne
Beleg im Gesetz bzw. ohne Quelle.

---

## Gebaut am 06./07.12.2026 — Entscheid und Abweichungen vom Konzept

**Entscheid Stebler Studios, 06.12.2026:** «Ja, mit Vorschlägen». Damit gelten die Vorschläge aus (g):
Adresse `/schulden/`; Teil «Wenn Ihnen jemand Geld schuldet» drin; Privatkonkurs genannt, ohne Empfehlung,
mit Beratungshinweis; nur Deutsch freigegeben; **kein Prozentsatz** auf der Seite (Variante A, der Verzugszins
steht in der App). Frage 4 (Atlas-Karte «Zahlungsbefehle je Kanton») und Frage 5 (Link aus `betreibungsauszug`)
hatten keinen eindeutigen Vorschlag und sind **nicht** gebaut.

**Was gebaut ist:**
- `scripts/seiten-inhalt.mjs`: Seite `schulden` (`bundesrecht: true`, `schichten: true`, 8 Teile, 6 Fragen) und
  vier Quellen (`betreibungsschalter`, `schuldenFachstellen`, `ktippMahngebuehren`, `srfInkasso`).
- `scripts/seiten/{fr,it,en,rm}.mjs`: Übersetzungen. Sie sind Pflicht, weil der Sprachwächter dieselben Seiten
  in allen fünf Sprachen verlangt, bleiben aber `noindex` und ausserhalb der Sitemap, bis jemand sie gegenliest.
  Öffentlich ist nur Deutsch, wie entschieden.
- `scripts/build-seiten.mjs`: Knopf «Beispiel ansehen» führt nach `#/mahnung`; Erklärseiten dürfen einen eigenen
  `quellenHinweis` tragen (hier: Medien und Fachverband gekennzeichnet).
- App: `ErklaerseiteLink` in Mahnung (Schritt 1), Zahlungsbefehl (Schritt 2, bewusst nicht neben der Frist),
  Selbst mahnen und Schulden-Werkzeug; `ERKLAERSEITE` und `ZUM_VERSTEHEN.finanzen` ergänzt; Beta-Tor-Liste,
  Vorstellungsseite, Sitemap (erzeugt), Wächtertests.

**Abweichungen vom Konzept:**
- **Ein Knopf statt Knöpfe je Teil.** Das Bauskript kennt pro Erklärseite nur einen Knopf in die App.
- **Teile ohne Nummern**, wie auf den übrigen Erklärseiten.
- **Kein Datum im Seitentext** zu den SchKG-Revisionen vom 19.06.2026: der Wächter «keine Beträge» schlägt bei
  vierstelligen Zahlen an. Die Seite sagt «beschlossen, noch nicht in Kraft»; das Datum steht im Kommentar.
- **«Kostenlos» nicht behauptet.** Auf schulden.ch (Startseite, /fachstellen/, /ueber-uns/) fand sich am 06.12.2026
  kein Beleg. FAQ 6 sagt darum «was eine Beratung kostet, sagt die Stelle» und nennt den neuen SchKG Art. 25
  (Kantone sorgen künftig für kostenlose Beratung, BBl eli/fga/2026/1768, Referendumsfrist 8.10.2026, noch nicht
  in Kraft). Die Warnung vor gewerblichen Schuldensanierern fehlt weiter, weil kein Beleg gefunden ist.
- **Titel** «Schulden und Betreibung: was die Stufen bedeuten» (der längere sprengte die Titelgrenze).

**Rückfrage aus der Übersetzung, geklärt:** Der französische Agent vermutete SchKG Art. 27 *Abs. 3*. Wortlaut
Fassung 1.1.2026: Art. 27 hat seit 2018 nur zwei Absätze; die Regel steht in Abs. 2. Original richtig.

**Offene Begriffsfragen der Übersetzungen** (für eine spätere Gegenlesung, nicht freigegeben): it «sollecito»
(App) gegenüber «diffida»/«interpellazione» (CO 102); it «minimo esistenziale» gegenüber App «minimo d’esistenza»;
rm nutzt LP/CO statt der deutschen Kürzel in `rm.js`; rm hat viele Fachbegriffe mit deutschem Begriff in Klammern.

## Zweite Prüfrunde an der gebauten Seite (07.12.2026)

**rechts-pruefer:** *kein Blocker.* Blocker vom 30.11. umgesetzt, zwei nur teilweise — jetzt nachgezogen:
Privatkonkurs-Falle (Art. 265 Abs. 2) steht im sichtbaren Kurzsatz und im Bild; «nur wenn vereinbart» bei der
Mahngebühr steht im sichtbaren Kurzsatz und im Bild. Weiter umgesetzt: Beratungssatz im sichtbaren Kurzsatz des
Zahlungsbefehls; «Betreibungskosten und zusätzlich allenfalls Prozesskosten»; Art. 8a Abs. 3 Bst. d mit dem
Wieder-sichtbar-Fall; FAQ 5 mit Art. 22; FAQ 6 eingegrenzt; «setzt in Verzug» in Teil 1; Gesetzestexte SchKG und
OR als Quellen (`fedlexSchkg`, `fedlexOr`); App-Link aus «Selbst mahnen» springt zum Teil `#selbst-mahnen`.
Beifang für die App (nicht geändert): `betreibung.step2Text` hat noch die Ratform «… erheben Sie Rechtsvorschlag».

**swiss-precision-pruefer:** *kein Blocker, keine erfundene Zahl, Frist oder Stelle.* Umgesetzt: «kein Verzugszins
auf Verzugszinsen» (OR 105 Abs. 3 statt allgemeinem Zinseszins-Verbot); FAQ 3 Art. 85 (Aufhebung oder Einstellung
beim Gericht, Schuld samt Zinsen und Kosten); FAQ 5 Art. 17 Abs. 2 und Art. 22 Abs. 1; FAQ 6 eingegrenzt auf
Sanierungs- und Schuldenbereinigungsverfahren (Wortlaut BBl 2026/1768 Art. 25); Ablauf-Kommentar ergänzt um
«zahlungsbefehl» und FAQ 5 (1767 ändert Art. 72, 74; 1768 ändert Art. 81, 191). Kann-Punkte ebenfalls umgesetzt:
Art. 191 Abs. 2 und Kostenvorschuss, Wechselschulden, Rechtsvorschlag beim Überbringer, «Nach zwanzig Tagen»,
Art. 149a Abs. 3 (Löschung von selbst), FAQ 1 (Behörden nach fünf Jahren), FAQ 4 (je Pfändung ein Jahr).
**Nicht umgesetzt:** das sichtbare Prüfdatum «November 2026» ist eine Konstante für alle Erklärseiten (`GEPRUEFT`);
sie nur wegen dieser Seite auf Dezember zu setzen, würde für die übrigen Seiten eine Prüfung behaupten.

**Erklärseiten haben kein `pruefenBis`.** Der Merker für die SchKG-Revisionen steht als Kommentar über dem Eintrag
in `seiten-inhalt.mjs` und hier. Sobald der Bundesrat das Inkrafttreten bestimmt: Teile «zahlungsbefehl»,
«register», «verlustschein» und FAQ 5 und 6 neu lesen.

## Abschluss am 07.12.2026: Fragen 4 und 5, copy- und a11y-Prüfung

**Entscheide Stebler Studios, 07.12.2026 (Auswahl-Dialog):**
- Frage 4, Atlas-Karte «Zahlungsbefehle je Kanton»: «mach eine sitzung auf bitte». Eigene Sitzung
  `atlas-betreibungen` gestartet; sie sucht zuerst die amtliche BFS-Quelle und baut nur mit Quelle und Ja.
- Frage 5, Link aus «Betreibungsauszug bestellen»: «Ja, verlinken». Gebaut: `ERKLAERSEITE.betreibungsauszug =
  '/schulden/#register'`, Link in `src/BetreibungsAuszug.jsx` Schritt 4, Wächter ergänzt.

**copy-pruefer:** *kein Blocker.* Umgesetzt: Anrede-Mehrdeutigkeiten («Deren Einschätzungen», «Die Betreibung
steht …», «Die betreibende Person muss …»), Vorspann in Sie-Form und «zur Betreibung» statt «vor Gericht»,
«übrigens» gestrichen, Inkasso-Satz wie in der App, Dopplung «nur wenn vereinbart» gekürzt, «Gesuch um Erlass»,
Kurzsatz zum Zahlungsbefehl entwirrt, Betreibungsferien in zwei Sätzen, Rechtsvorschlag beim Überbringer und
«gleich zu Beginn der Frist» statt «Früher ist nie falsch», «Gericht anrufen … Verfügung erlassen», Register-Satz
geteilt, Art. 93 Abs. 4 eindeutig, Verlustschein-Dopplung beim Beratungssatz entfernt (der Satz zu Art. 265 bleibt
im sichtbaren Kurzsatz, wie die Rechtsprüfung verlangt), FAQ 3 neu gefragt («Was ist noch möglich?») ohne
Dringlichkeitston, FAQ 5 beginnt mit «Ja», Beschreibung «Eine Einordnung ohne Beträge», Quellen «(Medienbeitrag)»,
SRF-Linktext am Seitentitel. **Nicht übernommen:** «Teilzahlung» statt «Abschlagszahlung» (OR 135 sagt
«Abschlagszahlungen», Fachprüfung); «Personen, für die Sie sorgen» statt «Familie» (SchKG 93 sagt «Familie»).
Die BJ-Zuschreibung des Betreibungsschalters ist belegt (Kopfzeile «Bundesverwaltung · EJPD · Bundesamt für
Justiz», Rechtsprüfung 07.12.2026).

**a11y-pruefer:** *kein Blocker.* IDs eindeutig, Kontraste hell 6,7:1 und dunkel 6,4:1, Überschriften ohne Sprung,
App-Links kündigen den neuen Tab an. Umgesetzt: sr-only «: » zwischen Stichwort und Erklärung in den drei
Zeitleisten dieser Seite; `aria-label` der letzten Zeitleiste nicht mehr wortgleich mit der Überschrift.
**Offen für alle Erklärseiten** (nicht hier gelöst, weil das Muster in `build-seiten.mjs` sitzt und alle Seiten
trifft): acht gleichlautende Aufklapper «Ausführlich lesen» (WCAG 2.4.6, Vorschlag sr-only Abschnittstitel in der
`summary`); Fokusring der `summary` im dunklen Modus nicht gemessen.

**Übersetzungen:** Die Wording-Änderungen dieser Runde sind in fr/it/en/rm nicht nachgezogen; die Aussagen sind
gleich geblieben. Sie werden bei der Gegenlesung angeglichen (noindex, nicht freigegeben).
