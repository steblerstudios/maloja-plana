# Weitergabe-Fassung für Fachstellen · Konzept zur Entscheidung · 21.12.2026

**Art:** Konzept. Kein Code, nichts gebaut, nichts veröffentlicht. Gebaut wird erst nach dem Ja von Stebler Studios, je Entscheid (§ 9).
**Anlass:** Punkt D aus `docs/entscheide/weplus-luecken-2026-12.md`; Wettbewerbsmatrix `competitor-matrix.md` § 3 Lücke 2 und § 5
(`stebler-studios/founder-lauf/maloja-plana/`). Stebler Studios am 21.12.2026: in dieser Runde nur ein Konzept.
**Gelesen am Stand** `origin/main` `598b0563f`: `src/FlyerView.jsx`, `src/demo/demoSpeicher.js`, `src/config/demoData.js`,
`src/utils/icsExport.js`, `src/BetaGateTor.jsx`, `docs/product/privacy-security-position.md`, `docs/legal/trademark-notice.md`,
`NOTICE`, `CONTRIBUTING.md`, `index.html` (CSP), `validate-idea.md` (Prüfung 2).
**Zur Wahrheit:** Alles Rechtliche unten ist **offene Frage**, keine Auskunft. Die Wirkung der Weitergabe auf Reichweite und Erlös ist
**nicht belegt**: es gab bisher kein Gespräch mit einer Fachstelle (`validate-idea.md` Zeile 17, 31: «[Liste angefragter Fachstellen]» leer).

---

## 1. Wer, und in welchem Moment

| Wer | Moment | Was die Stelle will | Was sie nicht kann oder darf |
|---|---|---|---|
| Sozialdienst, Beratung einer Gemeinde | Gespräch ist zu Ende, die Person geht mit einer Frage («Habe ich Anspruch auf Prämienverbilligung?») | Etwas Greifbares mitgeben, ohne Daten zu erheben | Keine Software einführen, die eine Datenschutzabklärung braucht |
| Pro Senectute, Spitex-Beratung | Angehörige:r fragt nach EL, Hilflosenentschädigung, Pflege | Fristen und Unterlagenliste mitgeben | Kein Konto, keine Einwilligungen einholen |
| Integrationsfachstelle, Asyl-Organisation | Neu in der Schweiz, mehrsprachig, oft nur Handy | Das System erklären in der Sprache der Person | Keine Gerätschaft verteilen, keine Anmeldung |
| Bibliothek, Kirchgemeinde, Schule (Randfall) | Aushang oder Auflage | Flyer, nichts weiter | – |

Gemeinsamer Nenner: **ein Moment, wenig Zeit, kein Vertrauensvorschuss in Software.** Die Stelle gibt weiter, was sie selbst
verantworten kann, ohne es zu betreiben. Der heutige A5-Flyer (`FlyerView.jsx`, QR auf `malojaplana.ch/?lang=…`) deckt genau das
schon ab, aber er nennt die Stelle nicht und führt nicht zu einem Einstieg, der zum Gespräch passt.

**Nicht belegte Annahme:** dass Stellen so etwas weitergeben würden. Prüfung 2 aus `validate-idea.md` (10 Stellen, 2 Wochen, CHF 0) ist
dafür der vorgesehene Weg und sollte vor jedem Bau laufen (Empfehlung E1, § 9).

## 2. Was es schon gibt (Bestand)

| Baustein | Stand | Für die Fachstelle nutzbar als |
|---|---|---|
| Flyer A5 mit QR, 5 Sprachen (`FlyerView.jsx`, `flyerGenerator.js`, `qrSicher.js`) | live | Träger für Variante C |
| Beispiel-Modus «Ohne Code ausprobieren» mit Maria Muster (`demoSpeicher.js`, `demoData.js`) | live; schreibt laut Test `demoSpeicher.test.js` (hier nicht ausgeführt) nichts in Browser-Speicher und IndexedDB; bei CacheStorage ist nur das Löschen gesperrt, das Schreiben nicht (`demoSpeicher.js:78–80`) | «Beispiel ohne Konto» |
| `.ics`-Export mit RRULE und Erinnerung 1 Tag vorher (`icsExport.js`, reiner Generator, im Browser) | live | «Fristen als Kalenderdatei» |
| Hash-Router (`#/seite`, `utils/hashRouter.js`) | live | Einstiegsadresse, die nie an den Server geht |
| Sprachen de, fr, it, en, rm (rm ungeprüft markiert) | live | Mehrsprachigkeit |
| **Öffentliche statische Erklärseiten vor der Code-Wand** (`scripts/build-seiten.mjs`, `scripts/seiten-inhalt.mjs`, Ausgabe unter `public/<pfad>/`, z. B. `praemienverbilligung/`, `ergaenzungsleistungen/`, `rechtliches/`, in 5 Sprachen): Entscheid Stebler Studios, `SESSION_START.md` um Z. 1488: «öffentliche Erklärseiten **vor** dem Gate, die App dahinter». Kein Code, kein JavaScript-Zustand nötig | live | **Hier setzt die Fassung an** (§ 4, Variante A/B) |
| Beta-Code-Wand (`BetaGateTor.jsx`): wer keinen gespeicherten Zugang hat, sieht erst die Wand; **Beispiel ist ohne Code erreichbar, eigene Nutzung in der App nicht**. Laut Stebler Studios (21.12.) ist die Wand der **spätere Anmelde-Ort** (vgl. ADR-011: Stufen 0 bis 2); die Erklärseiten für Ratsuchende bleiben auch dann frei | live (Beta) | Kein Hindernis für Erklärungen; nur für «eigene Daten anlegen» (§ 7, Punkt 1) |
| CSP `default-src 'self'; img-src 'self' data: blob:; connect-src 'self'` (`index.html`) | live | Grenze: Logos der Stellen müssen **mitgeliefert** werden, nie von aussen geladen |
| Marke: nicht eingetragen; Name, Logo, Erscheinungsbild von der AGPL ausgenommen (`trademark-notice.md`, README) | – | Grundlage für «Name der Stelle» vs. «Name Maloja» |

Fehlt: ein Einstieg, der die Stelle nennt; ein Verzeichnis der Stellen; ein Blatt mit Fristen-Datei **vor** der eigenen Eingabe;
jede Aussage dazu, wer das alles pflegt.

## 3. Was ohne Konto und ohne Datenabfluss geht

Maloja hat kein Backend. `connect-src 'self'` verhindert Verbindungen zu Dritten; es gibt weder Analytics noch Konten
(`privacy-security-position.md`). Daraus folgt, was die Fassung **darf**:

1. **Beispiel-Modus.** Die Person sieht Maria Muster, ohne etwas einzugeben. Ihre Angaben landen nicht im echten Speicher (Schirm über Browser-Speicher und IndexedDB; CacheStorage nur beim Löschen). Was die Person herunterlädt (`.ics`, Druck-Ersatzdatei), liegt danach auf dem Gerät. Kern des Satzes «Sie können es ansehen, ohne etwas abzugeben».
2. **Fristen als `.ics`.** Die Datei entsteht auf dem Gerät aus den Angaben der Person. Die Stelle bekommt sie nie zu sehen.
   Eine **vorgefertigte** Datei der Stelle (z. B. «Typische Fristen nach einer Anmeldung bei der EL») brauchte feste Daten, die von der
   Person abhängen; deshalb nur **auf dem Gerät erzeugt**, nicht ausgeliefert. Zu klären: ob Fristen ohne persönliche Angaben
   (nur «Datum der Anmeldung eintragen → Fristen daraus») als Hilfsrechner reichen (Variante B).
3. **Name der Stelle, Logo, Kontaktzeile, Öffnungszeiten:** als statische Daten im Build. Kein Aufruf, keine Zählung.
4. **QR mit Adresse nach dem `#`.** Ein Fragment (`#/stelle/<kennung>`) wird vom Browser nicht an den Server gesendet; so steht die
   Kennung der Stelle nicht im Zugriffsprotokoll des Hosters. **Die IP-Adresse steht trotzdem darin** (Datenschutzerklärung, Abschnitt Hoster; Infomaniak als Auftragsbearbeiterin): Wer im Netz der Stelle öffnet, ist im Protokoll als dieses Netz erkennbar. Das Fragment verbirgt die Kennung, nicht die Herkunft des Netzes. Die Adresse samt `#` steht ausserdem im **Browser-Verlauf** und wird bei eingeschaltetem Abgleich (Chrome, Safari) mit dem Konto der Person synchronisiert (vermutet, nicht am Code belegt). Darum: Kennung sofort nach dem Lesen aus der Adresse entfernen (der Router ersetzt unbekannte Adressen ohnehin, `main.jsx:688`, `hashRouter.js:144`). Auch ein Zusatz wie `?beispiel` stünde im Protokoll (`BetaGate.jsx:85`, `weiterleitung.js:14`); die Weitergabe-Adresse hat keinen Query. Die heutige Flyer-Adresse trägt `?lang=` im Query und
   ist deshalb im Protokoll sichtbar. Für die Fassung wäre die Sprache ebenfalls ins Fragment zu legen. Belegt (Sicherheitsprüfer): die Sprache wird heute nur aus dem Query gelesen (`i18n/index.js:79`), das ist ein **Code-Umbau**, keine Konfiguration. Ob Infomaniak Zugriffe protokolliert und wie lange: steht nicht im Code, im Hosting-Panel nachsehen (P1).

Was die Fassung **nicht** darf: Zählen, welche Stelle wie oft geöffnet wird (auch nicht «anonym», `privacy-security-position.md`: keine Analytics);
Namen der Ratsuchenden an die Stelle zurückmelden; Konto für die Stelle; Fernzugriff auf Inhalte der Person.

## 4. Varianten

Aufwand in Entwicklertagen (Schätzung, kein Messwert), Risiko als erste Einschätzung.

| | Variante | Was die Person sieht | Aufwand | Risiko |
|---|---|---|---|---|
| **A** | **Link mit Stellennamen** (App: `malojaplana.ch/#/stelle/beispielstelle`; **oder** statische Seite `malojaplana.ch/…/<kennung>/` ohne Code, § 4a) | Kopfzeile «Mitgegeben von Beispielstelle», sonst das normale Maloja | klein (3–5): Stellenverzeichnis als Datei, Kopfzeile, Test, 5 Sprachen | Vortäuschung (jede/r kann eine Adresse bauen, siehe § 7 Punkt 2) → nur Kennungen aus dem Verzeichnis, unbekannte Kennung zeigt nichts |
| **B** | **Eigener Einstieg** (Seite «Für Ratsuchende von …») | Erklärung, was Maloja kann und nicht kann; Knöpfe «Beispiel ansehen», «Fristen als Kalenderdatei», «Eigene Daten anlegen»; Logo der Stelle | mittel (8–12): neue Seite nachgeladen (Startbündel 65 kB!), Texte je Stelle, Beispiel-Einsprung, Fristen-Hilfsrechner | Pflegeaufwand je Stelle; Gefahr, dass Maloja wie ein Produkt der Stelle aussieht → Zeile «Maloja Plana, quelloffen, von Stebler Studios» bleibt immer sichtbar |
| **C** | **Gedrucktes Blatt mit QR** (A5 oder A4, je Stelle) | Name der Stelle, 3 Sätze, QR, URL, Raum für Stempel der Stelle | klein (3–4), baut auf `buildFlyerHtml`; gedruckt wird auf dem Gerät | schwächster Träger bei der Vorwahl der Sprache; QR verweist auf A oder B, nicht auf sich |
| **D** | **Eigene Instanz der Stelle** (Fork, eigenes Hosting, eigenes Aussehen) | Alles unter der Adresse der Stelle | Betrieb liegt bei der Stelle; für Maloja nur Lizenz und Regeln | **AGPL und Marke** (§ 5); Aktualitätsrisiko: die Instanz zeigt veraltete Werte; mögliches Haftungs- und Rufrisiko für Zahlen, die wir nicht mehr liefern (offen, K48 B3) |
| **E** | **«Weitergeben»-Knopf in der App** (Stebler Studios gibt Flyer/Blatt selbst weiter; die App selbst führt keine Stellen) | wie heute | schon gebaut (Flyer) | trägt das Ziel «Stelle als Kanal» nicht |

**Zusammenhang:** C ist der Träger, A die Mindestlösung, B das, was die Matrix meint («eigener Einstieg»). D ist **kein** Teil dieser Runde.

## 4a. Neu nach der Rückmeldung von Stebler Studios (21.12.): auf die Erklärseiten aufsetzen

Weil die öffentlichen Erklärseiten schon **vor** der Wand liegen, ist die einfachste Fassung eine **statische Stellen-Seite** im gleichen Bauweg (`scripts/build-seiten.mjs`): Name der Stelle, Logo aus dem Build, 3 Sätze, Links zu den Erklärseiten und zum Beispiel. Kein Code, keine Wand, kein Speicher, nichts Laufzeit-Gefährliches (kein Parameter, der Text einsetzt; das Spoofing-Risiko aus § 7 Punkt 2 sinkt auf «wer darf in den Build»).

Abwägung gegenüber dem Fragment-Link (§ 3 Punkt 4):

| | Fragment in der App (`#/stelle/…`) | Statische Seite (`/…/kennung/`) |
|---|---|---|
| Kennung im Hoster-Protokoll | nein (nur IP) | **ja** (Pfad steht im Protokoll) |
| Wand | ja, Beispiel umgeht sie | **nein** |
| Suchmaschinen sehen die Seite | nein (hinter der Wand) | ja, wenn nicht gesperrt (`robots.txt`: für Stellen-Seiten `noindex` zu entscheiden) |
| Pflege je Stelle | Verzeichnisdatei | Eintrag im Seitenbau |

Offen, für den Bau zu entscheiden (nicht jetzt): ob die Kennung im Protokoll stehen darf (ruhig, weil Rückschluss nur auf «jemand über Stelle X», nicht auf eine Person) und ob die Stellen-Seiten für Suchmaschinen unsichtbar sein sollen. Der Rechtsprüfer hat angemerkt, dass schon der Abruf der Erklärseiten beim Hoster Personendaten (IP) bearbeitet; dafür gibt es die Seite «Rechtliches» (`scripts/seiten-inhalt.mjs` Z. 1096).

## 5. Offene Fragen für `rechts-pruefer` (nicht entschieden)

Diese Fragen entscheidet weder dieses Konzept noch die Entwicklung. Sie sind die Eingabe für die Prüfung vor jedem Bau.

1. **Anpassung durch Dritte (AGPL-3.0, § 13).** Wenn eine Stelle (oder deren IT-Dienstleister) die App anpasst, selbst hostet und Ratsuchenden zugänglich
   macht: Welche Pflichten hat sie (Quelltext anbieten an alle, die über das Netz damit arbeiten)? Gilt ein reines **Austauschen von Stammdaten**
   (Logo, Name, Texte) bereits als «Änderung»? Wie ist das bei Konfigurationsdateien, die zur Laufzeit geladen werden?
2. **Zweitlizenz.** `NOTICE` sagt: «Commercial licensing is available for white-label and enterprise use». Voraussetzung wäre, dass **alle** Urheberrechte bei Stebler Studios liegen.
   Befund aus der Historie: 4 Namensformen im Verlauf (`Stebler Studios`, `steblerstudios`, Vor- und Nachname, einmal `S`), keine Fremdnamen; `CONTRIBUTING.md` verlangt «Beitrag unter AGPL-3.0»,
   aber **keine** Abtretung oder Zweitlizenz-Erlaubnis. Reicht das, falls später doch Fremdbeiträge kommen? Rund 4 300 Commits tragen zudem `Co-Authored-By: Claude`: Wieweit sind KI-erzeugte Teile urheberrechtlich geschützt (URG Art. 2, geistige Schöpfung; zu prüfen), und was folgt für Zweitlizenz und Durchsetzung der AGPL? Ausserdem sagt `docs/legal/nutzungsbedingungen.md` (Z. 76), für kommerzielle Nutzung sei eine separate Lizenz «erforderlich»; die AGPL erlaubt sie ohne Zusatzlizenz, zusätzliche Einschränkungen sind nach AGPL § 7 und § 10 nicht zulässig. Widerspricht der Text der AGPL? Die App-Texte («auf Anfrage») sind richtig formuliert. Und sind alle gelieferten Fremdbestandteile
   (`NOTICE`, `third-party-licenses.md`) unter AGPL-3.0 **und** Zweitlizenz weiterzugeben?
3. **Name «Maloja Plana» bei Stellen.** Die Marke ist **nicht** eingetragen (`compliance-overview.md` § 11), es gibt eine fremde aktive Marke «maloja» in Klassen 18, 25, 35.
   Welche Rechte hat Stebler Studios am Namen **ohne** Eintragung, und was darf eine Stelle damit, wenn sie «Maloja Plana» als Teil ihres Angebots nennt oder die Fassung weiterführt?
   Hilft eine schriftliche Nutzungserlaubnis je Stelle, solange es keine Marke gibt? (Die Recherche vom 23.09. war eine reine Wortlaut-Suche, keine Ähnlichkeitsrecherche; `trademark-notice.md` schwächt das ab, `compliance-overview.md` § 11 und K48 E1 noch nicht.)
4. **Haftung und Haftungsausschluss.** Sobald eine Stelle Maloja an Ratsuchende weitergibt, entsteht der Eindruck einer Empfehlung. Wer haftet, wenn eine Zahl nicht stimmt
   (Maloja zeigt Orientierungswerte; `privacy-security-position.md`)? Braucht die Fassung einen zusätzlichen Hinweis («Orientierung, keine Beratung der Stelle»)?
   In A, B und C liegt der Hinweis bei uns und wäre Pflicht («Orientierungshilfe, keine Beratung, weder durch Maloja noch durch die Stelle», auf Einstieg und Blatt). In D lässt er sich einer Fork nicht vorschreiben: `LICENSE.txt` ist der unveränderte AGPL-Text, nur über eine Zusatzbestimmung (AGPL § 7 lit. b) oder den Vertrag der Zweitlizenz. Offen. Mit Entgelt (O2/O3) entfällt zudem OR Art. 99 Abs. 2 (`compliance-overview.md` § 5; K48 A1).
5. **nDSG.** Maloja erhebt nichts. Gilt das auch, wenn die Stelle den QR **mit** Namen der Stelle ausgibt (Fragment nach dem `#` geht nicht an den Server)? Entsteht für die Stelle
   eine Pflicht, weil sie ein Werkzeug «einsetzt», das sie nicht betreibt? Maloja erhebt **in der App** nichts; der Hoster speichert beim Abruf technische Daten (IP-Adresse, siehe Datenschutzerklärung). Findet die Beratung auf einem Gerät der Stelle statt: Amts- und Berufsgeheimnis (StGB Art. 320/321, zu prüfen) und kantonale Datenschutzgesetze (in Basel-Stadt IDG; `compliance-overview.md` § 11a). Beschaffungsrecht (BöB/IVöB) erst bei Entgelt, dann auch Barrierefreiheit als Vertragsbedingung.
6. **Erlös und UWG / Gemeinnützigkeit.** Wenn eine Stelle zahlt: Ist das mit dem Ethik-Manifest vereinbar («verdient kein Geld mit Nutzerdaten, Werbung oder Upselling», White-Label für Institutionen ist dort ausdrücklich genannt; `docs/legal/ethics-manifest.md`)? Verlangt das UWG (Art. 2, Art. 3 Abs. 1 lit. b, zu prüfen) eine Offenlegung des Entgelts gegenüber Ratsuchenden? Die App kennt schon einen Hinweistext für Affiliate-Links. Folgen für Stiftungsgelder oder Gemeinden als Zahler (Vergabe)?
7. **Verwechslungsgefahr.** Erscheint die Stelle als Anbieterin («Maloja der Stelle X»), obwohl sie nur weitergibt? Wie wird das im Impressum gelöst (Anbieterin bleibt Stebler Studios)?
8. **Name und Logo der Stelle.** Nur mit schriftlicher Zustimmung der Stelle (Namensrecht ZGB Art. 29, UWG Art. 3 Abs. 1 lit. d, Rechte am Logo; zu prüfen). Wie sieht diese Zustimmung aus, wie wird sie widerrufen? Im Konzept steht deshalb «Beispielstelle», kein echter Name.
9. **`.ics` mit sensibler Beschreibung.** Ein Termin wie «EL-Antrag einreichen» landet beim Import in einem Cloud-Kalender (iCloud, Google), den die Person selbst gewählt hat.
   Das ist ihre Entscheidung, aber die Fassung der Stelle soll sie darauf **hinweisen**. Reicht ein Hinweis, oder soll die Beschreibung neutral formuliert sein («Frist»)?

*Ergänzt `docs/legal/k48-fragen-juristin.md` (B3 White-Label-Haftung, E2 White-Label-Passus vor der Eintragung, F7 AGPL § 13 bei White-Label); die Juristin erhält beides zusammen, sonst laufen zwei Kataloge auseinander.*

## 6. Erlösweg (nur Option, nichts entschieden)

Die Matrix und `validate-idea.md` nennen White Label als möglichen Erlös; **Belege fehlen** (`pricing-strategy.md` ist die Fortsetzung). Optionen, ungeprüft:

| Option | Gedanke | Hinweis |
|---|---|---|
| O1 Gratis, Sichtbarkeit zuerst | Stellen geben weiter, nichts wird verlangt; Wirkung über Vertrauen | trägt keine Kosten, aber auch keinen Betrieb |
| O2 Pauschale je Stelle und Jahr für Pflege von Name, Logo, Blatt, Aktualität | Stelle zahlt für **Dienstleistung**, nicht für Funktionen oder Daten | Rechnung in `validate-idea.md` Zeile 35 (200 Stellen à 5000) ist **nur Rechenbeispiel**, nicht belegt |
| O3 Zweitlizenz für Betrieb ohne Offenlegung (siehe § 5, Frage 2) | Für Stellen, die eine eigene Instanz wollen | rechtlich offen, schwerster Pfad |
| O4 Stiftungsgeld für die Weitergabe-Fassung als Projekt | Förderer zahlt, Stellen bleiben gratis | passt zur Haltung, braucht Gesuch |

Weg: **nicht vor** Prüfung 2 (E1) und den Antworten aus § 5.

## 7. Risiken (erste Sicht, `sicherheits-pruefer` hat sie ergänzt, § 10)

1. **Beta-Code-Wand (für eigene Daten, nicht für Erklärungen).** Erklärseiten und Beispiel brauchen keinen Code (§ 2). Die Wand prüft im Browser gegen einen gespeicherten Hash (`BetaGate.jsx:23,75`); sie ist **kein Datenschutz**, Codes zu verteilen schwächt nichts. Wer über die Stelle kommt und eigene Daten anlegen will, steht an der Code-Wand. Für diese Zielgruppe gilt: die Stelle gibt eine **Erklärseite** und das **Beispiel** weiter, nicht die App mit Konto. Wer eigene Daten anlegen will, kommt an die Wand, die später der Anmelde-Ort wird (E4, entschieden).
2. **Vortäuschung.** Ein freier Parameter für den Stellennamen erlaubt jedem, einen Link zu bauen, der «Mitgegeben von Pro Senectute» zeigt. Gegenmittel (Bauvorgaben): Kennung nur nach `^[a-z0-9-]{2,40}$` und mit `Object.hasOwn` oder `Map` (sonst treffen `__proto__`/`constructor`); Namen im Druck nur über `esc()` (`flyerGenerator.js:15`); Logo nur als `<img>` aus dem Build, nie SVG ins HTML; Links zur Stelle nur `https` mit `rel="noopener noreferrer"`, keine Weiterleitung über Parameter; auf dem Blatt die Adresse ausgeschrieben neben dem QR («beginnt mit malojaplana.ch»), gegen überklebte QR. Kennungen nur aus einem
   Verzeichnis im Quelltext (jede Stelle ist reviewte Eintragung), nie freier Text aus der Adresse; Logo nur als mitgeliefertes Bild. (Ob «mitgegeben von» als Empfehlung der Stelle verstanden wird, ist offen, § 5 Frage 4.)
3. **Gemeinsame Geräte.** In der Beratung wird ein Gerät der Stelle genutzt; Maloja speichert im Browser. Die nächste Person sieht die Daten. **Wichtig (belegt, `BetaGate.jsx:153,161`):** Ist auf dem Gerät ein Zugang gespeichert, öffnet auch ein Beispiel-Link die echte App mit den Daten der Person davor. Regel für die Fassung: auf Geräten der Stelle **nie einen Zugang speichern**, nur Beispiel;
   eigene Daten nur auf dem eigenen Gerät; «Alle Daten löschen» (`DatenLoeschen.jsx`) deutlich zeigen. Auch das Beispiel öffnen genügt als Demonstration.
4. **Service Worker.** `/assets/` kommt zuerst aus dem Cache, anderes zuerst aus dem Netz (`sw.js:183–214`): Ein geänderter Eintrag erscheint offline erst nach dem nächsten Update.
4a. **Aktualität.** Stellen drucken Blätter, die Jahre liegen. Werte (Beträge, Fristen) stehen nie auf dem Blatt, nur Adresse und Name der Stelle.
5. **Pflege je Stelle.** Jeder neue Eintrag ist eine Prüfung (Name, Logo, Rechte am Logo, Kontaktangaben). Ab wie vielen Stellen wird das Arbeit? Obergrenze für die Pilotrunde: 3 Stellen.
6. **Rückschluss auf Herkunft.** Auch ohne Zählen verrät jede **Query** (`?stelle=`) die Stelle im Protokoll des Hosters. Darum Fragment (`#`), nicht Query. Prüfpunkt P1: ob Hosting-Protokolle (Infomaniak) und `?lang=` bei der Weitergabe-Adresse
   weiter genutzt werden.
7. **Referrer.** Maloja setzt `strict-origin-when-cross-origin` (Meta und `.htaccess`). Beim Klick auf Behörden-Links geht höchstens `malojaplana.ch` mit, nicht das Fragment. Prüfpunkt P2: bei der Fassung nicht ändern.
8. **Gesundheits- und Sozialdaten.** Auf dem Gerät der Person liegend ist das ihre Sache; das gilt es in der Fassung **kurz und ehrlich** zu sagen («liegt auf Ihrem Gerät, nicht verschlüsselt, jede Person mit Zugang zum Gerät kann es lesen»,
   `privacy-security-position.md`), damit die Stelle nichts verspricht, was Maloja nicht hält.
9. **Calm-UX.** Kein Druck, keine Zähler, kein «Mitgegeben-von»-Banner, das nicht schliessbar ist.

## 8. Wie es aussehen könnte (nur Skizze, nicht gebaut)

- **Kopfzeile (A):** «Mitgegeben von *Name der Stelle*. Maloja Plana ist quelloffen und gehört keiner Stelle.» schliessbar. Die Stelle wird **nur für diese Sitzung** gemerkt (sessionStorage), nie dauerhaft: Wer über eine Schuldenberatung oder Asyl-Organisation kam, soll das nicht auf dem Gerät hinterlassen.
- **`.ics`:** Der Name der Stelle kommt nie hinein (heute stehen `X-WR-CALNAME:Maloja Plana` und `@malojaplana.ch` in jeder Datei, `icsExport.js:45,50,57`).
- **Einstieg (B):** drei Knöpfe: «Beispiel ansehen (Ihre Angaben werden nicht gespeichert; was Sie herunterladen, liegt danach auf dem Gerät)» · «Fristen als Kalenderdatei» · «Eigene Daten anlegen (nur auf diesem Gerät)». Darunter ehrlich: was Maloja **nicht** tut.
- **Blatt (C):** Name der Stelle, 3 Sätze, QR, URL, freie Fläche für Stempel; Sprache wählbar vor dem Druck.
- Vor dem Bau 2–3 Varianten im echten Maloja (Beispiel Maria, 375 px, hell/dunkel), wie im Plan beschrieben.

## 9. Entscheide für Stebler Studios

**Stand 21.12.2026, Stebler Studios im Auswahl-Dialog:**

| # | Entscheid | Antwort Stebler Studios | Folge |
|---|---|---|---|
| **E1** | Prüfung 2 vor dem Bau? | «b», also nicht zuerst fragen, sondern bauen; «im Januar, wenn wir aus der Beta rauswollen, gehen wir auf a nochmals» | Bau in **eigener späterer Sitzung** (diese Runde bleibt Konzept, Plan Punkt D). **Prüfung 2 (10 Stellen anfragen) im Januar 2027 beim Beta-Ende.** Ohne Gespräch bleibt die Nachfrage bis dahin Annahme. |
| **E2** | Welche Variante? | 21.12.: «hä?». **28.12.2026, nach einer Skizze: entschieden, Blatt und Link** | ✅ **A + C zusammen.** Die Stelle gibt ein gedrucktes Blatt mit QR-Code mit (C) oder schickt einen Link (A). **Beides führt auf dieselbe statische Seite** mit «Mitgegeben von …» (§ 4a). B später. Gebaut wird erst nach den Antworten aus § 5 (E6) und auf Zuruf. |
| **E4** | Beta-Code-Wand? | Wand = späterer Anmelde-Ort; Erklärseiten für Ratsuchende gehen so oder so ohne Code; beides hängt zusammen («hatten wir doch gesagt») | Bestätigt durch den Bestand (`SESSION_START.md` um Z. 1488, ADR-011). **Kein Entscheid mehr offen:** Fassung setzt auf die öffentlichen Erklärseiten und das Beispiel; eigene Daten bleiben hinter der Wand. |
| **E9** | Marke vor dem ersten Gespräch eintragen? | «ja a, aber prüfe den IGE noch» | Ja. IGE geprüft (unten). Eintragung selbst ist **nicht ausgelöst**, nur entschieden; erst nach der juristischen Klärung (§ 5 Frage 3) und dem Auftrag von Stebler Studios. |

**IGE-Gebühren, gelesen am 21.12.2026** auf [ige.ch, Kosten und Gebühren](https://www.ige.ch/de/etwas-schuetzen/marken/anmeldung-in-der-schweiz/kosten-und-gebuehren), Seitenstand «1. Juli 2024» (kein neueres Datum; Stand 2026 **nicht belegt**):
- Hinterlegungsgebühr **CHF 450** (zehn Jahre), e-Rabatt CHF 100 (Bedingungen nicht gelesen), Klassenzuschlag **ab der vierten Klasse** CHF 100 je Klasse. Klassen 9 und 42 liegen damit in der Grundgebühr. Expressprüfung CHF 400, Widerspruch CHF 800, Löschung CHF 800.
- **Verlängerung** nach zehn Jahren CHF **550**.
- **Korrektur:** «ca. CHF 550 für drei Klassen» in `docs/legal/trademark-notice.md` ist **die Verlängerungsgebühr**, nicht die Anmeldung. Das Konzept hat die Zahl vorher übernommen; sie ist hier ersetzt. Die Datei `trademark-notice.md` ist **nicht** geändert (ausserhalb dieser Aufgabe), sollte aber nachgeführt werden.
- Vor der Anmeldung die Gebührenverordnung prüfen (von der Seite verlinkt, nicht abgerufen).

**Weiter offen (Empfehlung aus dem Konzept, noch nicht entschieden):**

| # | Entscheid | Empfehlung |
|---|---|---|
| E3 | Einstiegsadresse | Fragment (`#`), falls App-Weg; bei statischer Seite siehe § 4a |
| E5 | Pilot-Umfang | höchstens 3 Stellen (Sozialdienst, Alterszentrum, Integrationsstelle) |
| E6 | Rechtsfragen § 5 | vor dem Bau an die Juristin, zusammen mit `k48-fragen-juristin.md` |
| E7 | Erlösweg | keinen festlegen; O1 als Standard, O2 und O4 nach Prüfung 2 prüfen |
| E8 | Name | «Maloja Plana» bleibt, Stelle nur als «mitgegeben von» |

## 10. Befunde der Prüfer (eingearbeitet)

Beide Prüfer liefen am 21.12.2026 auf dem Entwurf; Befunde sind oben an der jeweiligen Stelle eingearbeitet. Kein Blocker, weil nichts gebaut ist.

**rechts-pruefer** (Gesetzesstellen **nicht** gegen Fedlex nachgelesen, alle als «zu prüfen» markiert): 14 Befunde, drei davon hoch: (1) «Maloja erhebt nichts» war zu weit, der Hoster speichert IP-Adressen (§ 3, § 5 Frage 5); (2) Haftung für Variante D war als Tatsache formuliert (§ 4); (3) «keine Empfehlung der Stelle» war eine Behauptung (§ 7). Neu: Frage 9 Name und Logo der Stelle, KI-Co-Autorenschaft bei der Zweitlizenz, Widerspruch `nutzungsbedingungen.md` Z. 76 zur AGPL, Disclaimer in Forks nicht erzwingbar, OR Art. 99 Abs. 2 entfällt bei Entgelt, Verweis auf `k48-fragen-juristin.md`. Nebenbefund ausserhalb des Konzepts: `compliance-overview.md` § 11 und K48 E1 sagen «frei in Klassen 9 und 42» stärker, als die Wortlaut-Suche belegt.

**sicherheits-pruefer:** Kern stimmt (CSP, Referrer, kein Open Redirect, QR lokal, `esc()` im Flyer). Eingearbeitet: Browser-Verlauf verrät die Kennung; Beispiel schirmt CacheStorage nur beim Löschen ab; **gespeicherter Zugang auf Geräten der Stelle zeigt im Beispiel-Link echte Daten** (wichtigster Fund); Stelle nur für die Sitzung merken; Kennung validieren; Namen und Logo nicht in die `.ics`; Service-Worker-Verzögerung; Sprache heute nur im Query. **Noch offen, nur durch Nachsehen zu klären:** Protokollaufbewahrung bei Infomaniak (P1); Server-Header Referrer per `curl -sI https://malojaplana.ch/app/ | grep -i referrer`, weil `.htaccess` im Repo nur eine Abschrift ist (P2); Druckfenster übernimmt die CSP der App und QR-Scanner-Apps Dritter protokollieren Adressen: vermutet, nicht belegt.

## 11. Quellen

Alles im Repo oder im Arbeitsordner geprüft am 21.12.2026: Pfade siehe Kopf. Aussenangaben aus der Matrix sind **Selbstangaben der Anbieter, nicht unabhängig geprüft** (Matrix, Kopf).
AGPL-3.0 selbst nicht in diesem Dokument ausgelegt; Text: https://www.gnu.org/licenses/agpl-3.0.html (§ 13 zur Netznutzung) — die Fragen in § 5 sind ungeklärt.
