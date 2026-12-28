# SESSION START — zuerst lesen

> Die **objektive, repo-interne Wahrheit** über den aktuellen Stand. Am Sitzungs-Ende
> aktualisieren (via `/session-close`). Bei Widerspruch zu anderen Docs gilt
> **diese** Datei. Persönliche Session-Historie/Ideen → Claude-Memory, nicht hierher.
>
> Boot: `npm run dev` (Port 5174, via `.claude/launch.json`). Deploy: `bash deploy.sh`
> von `main` (nur Stebler Studios). Verifizieren live: Footer-Version + Bundle-Hash greppen.

> 🧭 **Der aktuelle Stand steht nicht mehr in dieser Datei — er wird gemessen:**
> `bash scripts/stand-jetzt.sh` → eine Zeile mit `main`, dem **live ausgelieferten Commit**
> (aus `/version.json`, die `deploy.sh` seit 23.09.2026 schreibt), dem Abstand dazwischen
> und den offenen PRs. Die Zeile war zwischen 21. und 23.09. **sechsmal** falsch — am eigenen
> Merge, an fremder Arbeit, an einem Deploy sechs Minuten nach dem Schreiben. Eine von Hand
> geschriebene Zeile in einer committeten Datei kann ihren eigenen Merge nie enthalten.
> Bis zum ersten Deploy mit `version.json` meldet das Skript «Commit unbekannt» — ehrlich,
> statt den Release-Tag als Ersatz zu nehmen. Die Zeile darunter und die Nachträge bleiben
> als **Beleg** stehen; sie beschreiben, was zu ihrer Uhrzeit galt.

> 🧾 **Nachtrag 28.12.2026, dritte Runde — `5131871a` ist LIVE** (0.1.49-beta, gebaut 28.12. 17:33:07, Deploy Stebler Studios). Überholt alle Stände darunter.
> - Neu live (6 Commits seit `49ab015e`): «Was steht mir zu?» nennt fehlende Angaben zur Prämienverbilligung statt «kein klarer Geld-Anspruch», mit Link «Angaben ergänzen» zum Prämien-Rechner, der das eingetippte Netto mitnimmt (#1005) · Doku (#1003).
> - Vortor auf `5131871a`: 646 Testdateien / 10'928 Tests grün (1 übersprungen), Lint 0, Build, SEO 0/0, 63,19 / 65 kB, PII sauber, keine neuen Abhängigkeiten, SL 06.10. Vier Prüfer auf dem Diff, 0 Blocker; für unveränderte Dateien gilt die Prüfung von `b91bbd2b` vom selben Tag. **ESTV-Stichprobe: keine Aussage** (HTTP 403, 0 von 156). Datenstand: 2 abgelaufen, 29 bald.
> - Live gegengeprüft 28.12. nach 17:33: `version.json` = `5131871a` (sauber, Gegenprobe 404), **alle 431 Dateien byte-gleich mit dem Build** (ohne Punkt-Dateien), neue Texte in allen fünf Sprach-Bündeln, `/app/` und `sw.js` mit `no-cache`. Nicht geprüft: live im Browser, Handy, hinter der Code-Wand. Der Weg Satz → Link → Rechner wurde vor dem Merge im lokalen Build durchgeklickt.
> - Offen aus dem Vortor (kein Blocker), `satzOhneWeg` in `src/data/anspruchWege.js`: hohes Einkommen ohne Prämie nennt die Prämie als fehlend, obwohl auch mit Prämie kein Anspruch besteht (z. B. ZH 9'000 netto) · gültige Verfügung ohne Prämie: Betrag oben, «kein klarer Geld-Anspruch» darunter (schon vorher) · Schritt 3 des geführten Checks (`AnspruchCheck.jsx`) sagt «Einkommen eintragen», obwohl es erfasst ist · Ort (FR, SH), Franchise (NE) und Alter der Kinder werden nicht als fehlend genannt · rm «pon ins» vermutlich «po ins».
> - Ab 1.1.2027 ohne Betrag bei der Prämienverbilligung, bis die Werte 2027 eingetragen sind (nachgemessen mit Datum 15.01.2027): AG, AI, AR, BL, GR, LU, NW, OW, SG, SO, TG, TI, UR, VD, VS, ZG, ZH. JU rechnet auch 2026 nicht.
> - Nächste Runde unverändert: #999 und #1001 erst ab 1.1.2027 ausliefern. Davor neues Vortor.
>
> 🧾 **Nachtrag 28.12.2026, zweite Runde — `49ab015e` ist LIVE** (0.1.49-beta, gebaut 28.12. 16:13:08, Deploy Stebler Studios, vorher Stage 16:10). Überholt alle Stände darunter.
> - Neu live (33 Commits seit `b91bbd2b`): Jahreswechsel (#990, enthält #974 #975 #978 #988 #989) mit Sozialhilfe-Grundbedarf je Kanton und Datum, Kostenbeteiligung bei Schwangerschaft nach Rechtslage 2027, Mindestlohn Tessin nach amtlicher Formel und kleine Pensen, «Erbbescheinigung», Vorsorge und Lebenslagen im Beispiel getrennt · Zurückholen und Import einer Sicherung umkehrbar (#995 #996) · Startseite in `#F7F2E8` (#997) · Sicherungs-Texte und Stand der Rechtstexte Dezember 2026 (#1002) · Doku (#1000).
> - Vortor auf `54bf37a9`, nach #1002 und #1000 auf `49ab015e` nachgeprüft: 645 Testdateien / 10'908 Tests grün (1 übersprungen), Lint 0, Build, SEO 0/0, 63,18 / 65 kB, PII sauber, CSP unverändert, keine neuen Abhängigkeiten, SL 06.10. Vier Prüfer auf dem Diff, 0 Blocker; für unveränderte Dateien gilt die Prüfung von `b91bbd2b` vom selben Tag. Zurückholen und Import im Browser mit Testdaten durchgespielt (echte Module und Karte auf einer Testseite): Rückweg, verschlüsselte Datei, kaputte Datei, voller Speicher in Ordnung. **ESTV-Stichprobe: keine Aussage** (HTTP 403). Datenstand: 2 abgelaufen, 29 bald.
> - Live gegengeprüft 28.12. nach 16:13: `version.json` = `49ab015e` (sauber, Gegenprobe 404), **alle 431 Dateien byte-gleich mit dem Build**, `/app/` und `sw.js` mit `no-cache`, Assets `immutable`. Browser im Beispiel: 24 Ansichten ohne Fehler, keine fremden Server. Nicht geprüft: hinter der Code-Wand (Zurückholen in der ganzen App), Handy live, Offline-Betrieb (Service Worker liess sich im Prüf-Browser wieder nicht anmelden).
> - Offen (kein Blocker), zusätzlich zur Liste im Nachtrag darunter: Behörden-Checkliste schreibt im Beispiel in echte Daten (`ChapterView.jsx`) · Erfolgsmeldung nach dem Zurückholen wird evtl. nicht vorgelesen (`AutoSicherungen.jsx`, `ZipExport.jsx`) · Dokument-Dateien bleiben nach dem Einspielen in `maloja-plana-documents` liegen (DSFA R6) · Lohnbrief kann «rund CHF 0» nennen · Freiburg im Januar nachprüfen (SKOS-Karte 1051, Erlass 1031) · rm-Gegenlese.
> - Nächste Runde: **#999 (Prämienverbilligung NW/SG/AI/AR/TG) und #1001 (Zug) erst ab 1.1.2027 ausliefern**. Davor neues Vortor.
>
> 🧾 **Nachtrag 28.12.2026 — `b91bbd2b` ist LIVE** (0.1.49-beta, gebaut 28.12. 15:34:05, Deploy Stebler Studios, vorher Stage 15:30). Überholt alle Stände darunter.
> - Neu live (65 Commits seit `ac6e0ff6`): Werte 2027 mit Bundessteuer-Tarif, Asyl, Mindestlohn NE und Prämienverbilligung (#936) · Mindestlohn Tessin 2027 mit Spanne (#960) · automatische Sicherung zurückholen (#934 #943) · Briefe aus den Abläufen vorgewählt, Mietkündigung mit eigener Adresse (#933) · Suche findet Umlaute und Akzente (#945) · Datenstand-Register `npm run datenstand` (#935) · Vortor-Korrekturen (#949) · Werkzeug-Updates (#961 #963) · Doku und Aufräumen (#930 #942 #944 #962 #964).
> - Vortor auf `b91bbd2b` am 28.12. ganz neu gelaufen: 637 Testdateien / 10'807 Tests grün (1 übersprungen), Lint 0, Build, SEO 0/0, 62,96 / 65 kB, PII sauber, `npm audit` 0, CSP unverändert, keine neuen Abhängigkeiten, SL 06.10. Acht Prüfer 0 Blocker. **ESTV-Stichprobe: keine Aussage** (Schnittstelle zweimal HTTP 403). Datenstand: 2 abgelaufen (Armutsgrenze 2024, Postleitzahlen 2025), 28 bald.
> - Live gegengeprüft 28.12. nach 15:34: `version.json` = `b91bbd2b` (sauber, Gegenprobe 404), **alle 364 verglichenen Dateien (JS, HTML, CSS, SVG, XML, TXT) byte-gleich mit dem Build**, TI-Spanne 20.50–21.00 im Bündel. Browser im Beispiel: 27 Ansichten ohne Fehler, keine fremden Server. Nicht geprüft: hinter der Code-Wand (Sicherung zurückholen), Handy live, Offline-Betrieb (Service Worker liess sich im Prüf-Browser nicht anmelden, bei `ac6e0ff6` ebenso).
> - ✅ **Server-`.htaccess` ergänzt (Hand Stebler Studios, 28.12. nach dem Deploy):** Für `/app/…` fehlte die `Cache-Control`-Regel. Der Browser zeigte nach einem Deploy zuerst die alte App, dann griff das Neuladen (`neuLadenNachDeploy.js`), das Beispiel endete dabei am Beta-Tor. Nachgemessen: `/app/`, `/app/sw.js`, `/app/theme-init.js` und `/app/manifest.json` haben `no-cache`, `/app/assets/` und `/app/fonts/` `immutable`; Sicherheits-Header und Umleitungen in Ordnung. Browser mit einer älteren Kopie laden noch einmal neu.
> - Offen (kein Blocker): Taxpunktwerte und Mietzinsbeiträge laufen ab 1.1. mit Stand 2026 weiter, teils ohne Jahr · TI mit 13. Monatslohn nur gegen den tiefsten Satz · Mietkündigung fragt nur Strasse und Nummer, nicht den Ort · en-Satz `ml_feiertagPflichtTI` missverständlich · `docs/status/current-state.md:79` und `docs/product/helvetia-orientation-layer.md:90` nennen die gelöschte `orientationRegistry.js` · rm-Gegenlese.
> - Nächste Runde, Entwürfe: #990 (Jahreswechsel) → #995 · #996 (Zurückholen umkehrbar) · #997 (Startseite Bergweiss). **#999 (Prämienverbilligung NW/SG/AI/AR/TG) erst ab 1.1.2027 ausliefern.** Davor neues Vortor.
>
> 🧾 **Nachtrag 28.11.2026 — `ac6e0ff6` ist LIVE** (0.1.49-beta, gebaut 28.11. 19:43:44, Deploy Stebler Studios). Überholt alle Stände darunter.
> - Neu live (140 Commits seit `81f4a6fe`): Wohnen nach Bauplan + Chalet (#915) · Gesundheit nach Bauplan mit Notfall-Fächern, Impfungen, Blister, Fiebertagebuch (#924, enthält #898 #905–#912) · Behörden nach Bauplan mit Kantonsvergleich (#916) · Gemeinde-Tür (#926) · Startbündel-Luft, Beta-Feedback nachgeladen (#922) · Ablauf «Die Miete steigt» + Schlichtung gemeinsam (#923) · Quellen vor dem Deploy: Impfkosten nach BAG-Liste KLV Art. 12a, Tessin-Steuer nachgemessen (#928).
> - Vortor auf `a2c91f9d`, Nachprüfung auf `ac6e0ff6` (Baum = geprüfter Baum): 633 Testdateien / 10'632 Tests grün, Lint 0, Build, SEO 0/0, 62,9 / 65 kB, PII sauber, CSP unverändert, keine neuen Abhängigkeiten, SL 06.10., ESTV 156/156 gleich (nach TI-Nachmessung). Acht Prüfer 0 Blocker; an der Quelle nachgelesen: VMWG Art. 13 Abs. 1 und BGE 136 III 431 richtig, Impfkosten und TI korrigiert (#928).
> - Live gegengeprüft 28.11. 19:52: `version.json` = `ac6e0ff6` (sauber, Gegenprobe 404), **alle 239 Dateien (JS + beide `index.html`) byte-gleich mit dem Build**, neue Texte im `de-rest-BrpVGNzJ.js`, `behoerden-Bs2MULRI.js` erreichbar, `/kantonsatlas/` zeigt TI 12,0 % und «Tessin nachgemessen 28.11.2026». Browser, Konsole, Handy nicht geprüft.
> - Offen (geparkt): Aufklapper ohne Auf/Zu-Zeichen (jetzt auch Wohnen/Behörden) · Gold-Hexwerte nach `config/tokens.js` · «Die Miete steigt» Schritt 4 dicht · drei Kommentare auf gelöschtes `data/wohnkosten.js` · it «Lei/Suo» gross/klein · BS-Mietzinsbeitrag Faktor > 1 bei Einkommen 0 · rm-Gegenlese (TODO(rm)) · Gemeinde-Spanne TI nicht nachgemessen · Fedlex-Anker/BGE im Browser. Liste: `maloja plana/stand.md`, Nachträge 28.11.
>
> 🧾 **Nachtrag 23.11.2026 — `81f4a6fe` ist LIVE** (0.1.49-beta, gebaut 23.11. 17:25:15, Deploy Stebler Studios). Überholt alle Stände darunter.
> - Neu live (61 Commits seit `e74348eb`): Nichtbezug-Brücken und «Hallo»-Plattformen BS/AG/BL/BE/GL (#893 #900) · Restprämie Zürich (#899) · Herzensempfehlung (#892) · Rechtsregeln-Wächter (#894) · Beta-Tor mit Icons (#897) · Brief-Vorschau im iframe mit leerem sandbox (#901) · Suchtaste-Fixes (#902) · Beispiel Maria aufgefüllt (#903) · Pflege-Übersicht «Was zusammenkommt» mit Betreuungsgutschrift (#904) · Kreditkarte im Kapitel Finanzen (#909) · Vortor-Korrekturen (#917 #918 #919).
> - Vortor auf `81f4a6fe` (Baum = `a681b501`): 608 Testdateien grün (13 nach ENOSPC einzeln nachgefahren), Lint 0, Build, SEO 0/0, 64,71 / 65 kB, PII sauber, ESTV 156/156 (auf `50c59298`), SL 06.10., keine neuen Abhängigkeiten. Acht Prüfer 0 Blocker. Vor dem Deploy korrigiert: Drittel-Warnung bei hohen Nebenkosten (Rückschritt gegenüber live), Pflege-Übersicht «angerechnet, kein Geld», Hinweis gerechnete HE-Beträge, Beleg AHVG Art. 29septies Abs. 1, Vorname aus Code-Kommentaren.
> - Live gegengeprüft 23.11. 17:30: `version.json` = `81f4a6fe` (sauber, Gegenprobe 404), **alle 232 JS-Dateien byte-gleich mit dem geprüften Build**, `index.html` byte-gleich, neue Texte im `de-rest-CR8lKND5.js`. Browser, Konsole, Handy nicht geprüft.
> - Offen (geparkt): RM-Texte Nichtbezug noch deutsch · FR/IT-Randziffern ohne «ch./n. marg.» · «der andere Ehegatte» · Kreditkarten-Aufklapper ohne Auf/Zu-Zeichen · Dunkelmodus Pflege-Box auf `up` · BSV-Link 403 und zhlex-Fassungen im Browser · `kreditkarteOffen` beim Kapitelwechsel · #915 kollidiert in `src/ChapterView.jsx`. Liste: `maloja plana/stand.md`, Nachtrag 23.11.
>
> 🧾 **Nachtrag 18.11.2026 — `e74348eb` ist LIVE** (0.1.49-beta, gebaut 18.11. 14:56:44, Deploy Stebler Studios). Überholt alle Stände darunter.
> - Neu live: Erklärseiten Ergänzungsleistungen, Arbeitslosigkeit, AHV/Pensionierung (#882–#884) · Kantonsatlas Werte 2027, drei Ebenen, Atlas in den Kapiteln (#877 #879 #886) · Quellenzeilen und OR-100-Vorbehalt in allen Sprachen (#881) · Sichtschutz-Nacharbeit (#885) · fachliche Warnpunkte (#887) · 3a je Person bei Verheirateten (#888) · Werte 2027: BVG-Mindestzins 2 %, Selbständige AHV, IPV Schwyz (#889) · Barrierefreiheit-Reste inkl. «/» im Tooltip (#880) · Vortor-Korrekturen (#890).
> - Vortor auf `2ec77963`: 597 Testdateien, Lint 0, SEO 0/0, 64,69 / 65 kB, PII, ESTV 156/156, SL 06.10.; fünf Prüfer 0 Blocker. Sollte-Textstellen vor dem Deploy korrigiert (#890: Hilflosenentschädigung «ganze Altersrente», AHVG Art. 21 Abs. 2, AVIV Art. 45, Quelle Selbständige). BVG 2 % 2027 auf Entscheid Stebler Studios mit Medienmitteilung 4.11.2026; AS-Fundstelle im Dezember.
> - Live gegengeprüft 18.11.: `version.json`, 7 Seiten 200, 404, 143 Assets, Bündel-Hash = Build (`index-tBvCv7Um.js`, `de-rest-DCT_UYgb.js`), Server-CSP/HSTS/nosniff, korrigierte Texte. Browser, Konsole, Handy nicht geprüft.
> - Offen: Alimente 2027 (1 024) · «Betrag verborgen» an Text-Stellen · `palette.soft` dunkel 4,07:1 · Tests #885/#880 auf Verhalten · rm-Gegenlese. Liste: `stebler-studios/_handoffs/2026-11-10-maloja-deploy-tag.md`.
>
> 🧾 **Nachtrag 16.11.2026 — `ffe82b6d` ist LIVE** (0.1.49-beta, gebaut 14.11. 11:06:30, Deploy Stebler Studios, zweiter Anlauf). Überholt alle Stände darunter.
> - Neu live: Startseiten-Stapel (#825 #833 #837 #843) · Beträge verbergen (#826) mit Fix «Dokumente immer mit echten Beträgen» (#875, `mitEchtenBetraegen()` in `utils/geld.js`) · Altlasten rm-Stipendien und Rechtsseite «Skripte vom selben Server» (#874) · OpenStreetMap-Namensnennung nach ODbL (#876) · Doku (#873).
> - Vortor 13.11. auf `6590334e` fand einen Blocker (Sichtschutz verbarg Beträge auch in Briefen und Dossiers) → #875; Nachprüfung auf `ffe82b6d`: 593 Testdateien, Lint 0, SEO 0/0, 64 593 / 65 000 B, PII sauber.
> - Erster Deploy-Anlauf scheiterte vor dem Upload (`node_modules` im Haupt-Checkout leer seit 12.11.) → `npm ci`. 🛑 `node_modules` im Haupt-Checkout nie leeren, `deploy.sh` baut dort.
> - Live gegengeprüft 14.11.: `version.json`, 146 Dateien, Bündel = Build (`index-uHtMS-Pf.js`, `de-rest-DXYDLarD.js`). Erneut 16.11.: `version.json` = `ffe82b6d`, `/` und `/app/` 200 (404-Probe wegen Netz-Zeitüberschreitung nicht erneut). Browser, Konsole, Handy nicht geprüft.
> - Offen (Arbeit läuft ab 16.11. in eigenen Sitzungen, je Entwurfs-PR): Sichtschutz-Nacharbeit · fachliche ⚠️ aus #845/#859/d439855d/7ba06d80 · Barrierefreiheit-Reste · Übersetzungs-Quellenzeilen + OR 100 · Werte 2027. Instrumente-PRs #827–#867 brauchen Rebase nach #826. Liste: `stebler-studios/_handoffs/2026-11-10-maloja-deploy-tag.md`.
>
> 🧾 **Nachtrag 12.11.2026, 01:50 — `7ba06d80` ist LIVE** (0.1.49-beta, gebaut 01:42:21, Deploy Stebler Studios). Überholt alle Stände darunter.
> - Neu live: freiwillige AHV/IV-Mindestbeitrag 1 010 Fr. (2026) / 1 030 Fr. (2027) statt nur AHV-Anteil 870 (#869; VFV Art. 13b, IVG Art. 3 Abs. 1bis, 5 % nach VFV 18a + SR 831.143.41) · Gruppe D Restpunkte: Preisüberwacher-Quelle, Stipendien-Konkordat Art. 5 (#871) · Gruppe E Rahmen: 404 und Wartung im Rahmen der Erklärseiten (#872) · Doku (#870).
> - Vortor auf `7ba06d80`, Merge-Pause vorher: 592 Testdateien, Lint 0 Fehler, SEO 0, 64 985 / 65 000 B, PII sauber, ESTV gleich; fünf Prüfer ohne Blocker.
> - Live gegengeprüft: `version.json`, `/` und `/app/` 200, erfundene Adresse 404, 151 Dateien, `index-vEM3vKNT.js` und `de-rest-DSZbxbro.js` = geprüfter Build, AHV/IV-Satz im `de-rest`. Browser, Konsole, Handy nicht geprüft.
> - Nach dem Deploy gemergt, **nicht live:** Startseiten-Stapel #825 #833 #837 #843 (main `a8ebc817`).
> - Offen: rm-Stipendien noch «5 Jahre Wohnsitz» (`TODO(rm)`, Altbestand) · Rechtsseite «Erklärseiten laden keine Skripte» stimmt nicht für `/krankenkasse/bewegt/` · «Merkblatt 10.02, Stand {jahr}» ab 2027 · 404/Wartung ohne eigenes `:focus-visible`. Liste: `stebler-studios/_handoffs/2026-11-10-maloja-deploy-tag.md`.
>
> 🧾 **Nachtrag 12.11.2026, 00:40 — `d439855d` ist LIVE** (0.1.49-beta, gebaut 00:34:53, Deploy Stebler Studios). Überholt alle Stände darunter.
> - Neu live: Kapitel 5 Ausbildung (#814) · Kapitel 6 Behörden (#828) · Kapitel 7 Gesundheit (#838) · Gruppe C Vertrauen (#846) · Gruppe D Fachseiten (#848) · Gruppe E Website (#847) · 3a-Hinweis unter der BVG-Schwelle im Steuer-Rechner (#868) · Doku (#866).
> - Vortor auf `d439855d` in eigener Kopie, vorher Merge-Pause bei allen Maloja-Sitzungen → kein Merge während des Vortors, Marke beim ersten Anlauf gültig. 591 Testdateien, Lint 0 Fehler, SEO 0, 64 974 / 65 000 B, PII sauber, ESTV 156/156, SL-Preise 06.10.; swiss-precision, rechts, sicherheits, a11y, qualitaets ohne Blocker. Darmkrebs «50 bis 74» an KLV Art. 12e Bst. d belegt.
> - Live gegengeprüft: `version.json`, `/` und `/app/` 200, erfundene Adresse 404, 143 Dateien, `index-BttkkrO9.js` und `de-rest-aMGLB41l.js` = geprüfter Build, neue Texte in `de-rest`. `"sauber": false` kommt von ungetrackten Ordnern anderer Sitzungen im Haupt-Checkout. Browser, Konsole, Handy nicht geprüft.
> - Offen: freiwillige AHV nannte nur den AHV-Anteil (870) → Entwurf #869 (AHV + IV = 1 010 / 1 030) · Selbstbehalt ohne Medikamenten-Ausnahme (KLV 38a) · fr/it/en/rm-Quellenzeilen kürzer als de · rm-Rechtsseite und App-Disclaimer ohne OR-100-Vorbehalt · 3a-Übernahmeknopf unter 44 px · Version/Tag. Liste: `stebler-studios/_handoffs/2026-11-10-maloja-deploy-tag.md`.
>
> 🧾 **Nachtrag 11.11.2026, 22:50 — `e4017538` ist LIVE** (0.1.49-beta, gebaut 22:45:11, Deploy Stebler Studios 22:46). Überholt alle Stände darunter.
> - Neu live: 3a-Grenze als eine Regel (#857: `saeule3aGrenzePerson`, `istSelbstaendig`, Jahr am Tarif), Nichtberufsunfall mit Nebenerwerb «offen», Weiterbildungsabzug mit Quelle (DBG Art. 33 Abs. 1 Bst. j), SchKG-Zitate im Zahlungsbefehl · a11y (#860): «/» abschaltbar, Rückgängig ohne Zeitgrenze, «Zurückgeholt» + Fokus · Unfall bei Arbeitslosigkeit (#862: UVG Art. 1a, 66 Abs. 3bis, 3 Abs. 2) · Gruppe A Einstieg (#845) · Gruppe B Unterlagen (#859).
> - Vortor auf `86e30cd1`, Nachzug für #859 auf `e4017538` (Marke = main = Checkout). 🛑 Zweimal kam ein Merge einer parallelen Sitzung *während* des Vortors (#845, #859) — `deploy.sh` brach richtig ab. Vor dem nächsten Vortor alle Maloja-Sitzungen um Merge-Pause bitten.
> - Live gegengeprüft: `version.json`, `/` und `/app/` 200, erfundene Adresse 404, 147 Dateien, neue Texte in `de-rest`. Browser, Konsole, Handy nicht geprüft.
> - Offen: ⚠️ aus #845 (Mutterschaftsbeihilfe bei älteren Kindern + Baby unterwegs, Bewilligungs-Hinweis bei leerem Profil) und #859 («ausstaende» = gemahnte Beträge, «letzter Werktag im November» als Praxis kennzeichnen, `nachFrist` ohne Du-Fassung, Steuerfrist `yearly`, PartG Art. 14 Abs. 2) · Angestellte ohne BVG im Steuer-Rechner · `aria-keyshortcuts` nennt «/» auch abgeschaltet · rm: neue Texte deutsch · Startbündel 64 975 / 65 000 B · Version/Tag.
>
> 🧾 **Nachtrag 11.11.2026, 13:10 — `c865f518` ist LIVE** (0.1.49-beta, gebaut 12:58:43, Deploy Stebler Studios 13:00). Überholt alle Stände darunter.
> - Neu live: Kapitel 3 Finanzen (#802), Kapitel 4 Versicherungen/Vorsorge (#806 #811 #812), Rückgängig beim Löschen (#818), Suche per «/» (#820), Wisch-Schliessen (#822), Beta-Codefeld (#824), rm-Fix (#829).
> - Vortor 10.11. abends auf genau diesem Commit, Marke = main = Checkout, Lockfile seit `73caaf6e` unverändert.
> - Live gegengeprüft: `version.json`, `/` und `/app/` 200, erfundene Adresse 404, 136 Dateien erreichbar, neue Texte in `de-kern` und `de-rest`. 🛑 `scripts/check-deploy.sh` listet nachgeladene Sprachteile wie `de-rest` nicht — eigens abrufen. Browser, Konsole, Handy nicht geprüft.
> - Offen: ⚠️-Liste (3a-Grenze `VorsorgeRechner.jsx`/`TaxCalculator.jsx`, Nichtberufsunfall bei mehreren Stellen, Weiterbildung 13 000 ohne Quelle, SchKG-Zitate `betreibung.step2Text`, «/» abschaltbar + Rückgängig-Zeit, 3a-Jahr vor 1.1.2027) · Startbündel 65,00/65 kB voll · Version/Tag.
>
> 🧾 **Nachtrag 10.11.2026, 17:10 — `73caaf6e` ist LIVE: Website auf `/`, App unter `/app/`** (0.1.49-beta, gebaut 17:01:49, Deploy Stebler Studios). Überholt alle Stände darunter.
> - Dazwischen live: `a1e0b59d` (14:48/14:53: UVG-Satz #817, Sozialhilfe 2025 #819, `.htaccess`-Abschrift #816). `deploy.sh` prüft die Freigabe-Marke seit #821 selbst.
> - Stapel #776 #779 #790 #804 #809 als #823 zusammengeführt (Entscheid «heute ganz live» hob den 26.10.-Entscheid auf). Umzug belegt: lokal im Browser (alter SW weg, Angaben/IndexedDB/Teilen-Cache/Beta-Zugang bleiben), auf Stage mit iPhone, und live auf dem echten iPhone (Angaben da).
> - Server-`.htaccess` von Hand: POST `^(app/)?teilen-empfang/?$` → 303 `/app/` (belegt). **Stage hat keine `.htaccess`** — dort immer `https://` öffnen, sonst lehnt die Code-Wand jeden Code ab (kein Web-Crypto ohne sichere Verbindung).
> - Offen: a11y Plakettenkontrast + «KI-gemalt» · Video · Zugangscode in der FAQ · Postanschrift Impressum · Sozialberatung · Version/Tag.
>
> 🧾 **Nachtrag 10.11.2026, 13:25 — `346172d9` ist LIVE (0.1.49-beta, Version nicht erhöht), gebaut 13:22, Deploy Stebler Studios.** Überholt alle Stände darunter.
> - Vorher Predeploy-Nachzug auf `ad40cd22` (21 Merges seit Marke `dff64ec7`): ein Blocker — «Alle Daten löschen» liess den
>   Teilen-Cache `maloja-geteilt` (#782) stehen → behoben mit #813 (dazu DSE 5 Sprachen, Zug Wohnsitz/Arbeitsplatz + Vermögen je Kind).
>   Marke auf `346172d9`. Stichprobe Sitze 2027 (26/26), ALQ Sept. 2026 (27/27), BAG-Prämien 2027 belegt.
> - **Live-Gegenprobe 13:25:** `version.json` = `346172d9` · `index-DyYDPF9W.js` live = lokal (SHA-256 gleich) · `dist` gleich dem
>   geprüften Build aus sauberer Kopie (ausser `.htaccess`, die `deploy.sh` absichtlich entfernt) · CSP/Header aktiv · neue Seiten
>   (/kantonsatlas/, /politsystem/, /praemienverbilligung/<kanton>/, /fr/ /it/ /en/ /rm/) 200, Gegenprobe 404 · de-Bündel 4/4 neue Texte.
> - ⚠️ `sauber: false` nur wegen einer nicht getrackten Datei unter `_handoffs/` im Haupt-Checkout (gehört nicht zum Build).
> - **Nicht geprüft:** Konsole und Ansicht im Browser.
> - Offen nach dem Deploy: UVG-Satz (`de.js` `additional`, UVV Art. 13) · Sozialhilfe 2025 (BFS 27.10.2026) · `.htaccess` POST
>   `/teilen-empfang` · ⚠️-Liste in `stebler-studios/_handoffs/2026-11-09-predeploy-ampel.md` · Version/Tag klären (blieb 0.1.49).
>
> 🧾 **Nachtrag 09.11.2026, 11:50 — Predeploy auf `main` gelaufen, NICHT live.** Live weiter `4f37d580`.
>
> - **Auf main seit live (395 Commits, gemessen mit `scripts/stand-jetzt.sh` 11:10):** Fassung 9 vollständig
>   (Titel/Knöpfe, Farbrollen, du klein, Hausbegriffe, Zitierform, eine Suche, Kalenderblatt), Ecken und Luft nach
>   Regeln (#734, #761, #763, #766), Icon-System Leitform + Abzeichen (#751–#760, #762), Seiten-Architektur mit
>   Kapitel Gesundheit (#735, #738, #739), Werte 2027 (ZH/AG/VD weiter verriegelt), dazu #687, #686, #655, #690.
> - **Predeploy:** mechanisch grün (8625 Tests, Build, SEO 0, 64.36/65 kB, PII, ESTV 156/156, SL-Preise), 9 Prüfer
>   ohne Blocker. Ampel und offene «sollte»: `stebler-studios/_handoffs/2026-11-09-predeploy-ampel.md`.
> - ⚠️ **Startbündel 64.36 / 65 kB**, Polster 0.64 kB. Neues nachladen, Limit nie anheben.
> - **Offen, Entscheid Stebler Studios:** Versicherungssätze fr/it/en ohne Gegenlese · UVG-Satz `additional`
>   (schon live, eigenes PR) · Stichprobe Sitze 2027, Kantonsatlas-Werte, BAG-Prämien 2027.
> - **Nach dem Deploy:** `scripts/stand-jetzt.sh`, Bundle-Hash gegen Build, neue Seiten /kantonsatlas/,
>   /kantone-im-vergleich/, /politsystem/ (heute 404, weil nicht live), FEATURES-Zeile auf `deployed`.

> 🧾 **Nachtrag 05.11.2026, 12:00 — `4f37d580` ist LIVE (0.1.49-beta, Version nicht erhöht), gebaut 11:48, Deploy Stebler Studios, vorher Stage 11:47.** Überholt alle Stände darunter.
>
> - **Drin:** #670 bis #682 (EL, 2. Säule, Dossier, Renten), #684 IPV brutto→netto, #676 EL-Hinweis Nichtbezug, #680, #660 Stipendien, #679 Hintergrundseite /krankenkasse/ (Figuren nur als Link), Doku #678 #685.
> - **Belegt 11:55:** `version.json` Produktion und Stage = `4f37d580` = Predeploy-Marke; Bundle `index-C9PVXT2C.js` = lokaler Build, de-Chunk byte-gleich; /krankenkasse/ und die 5 bewegten Seiten byte-gleich mit dem Build, alle Skripte 200, ohne iframe, Server-CSP `script-src 'self'`; Lizenzen anatomy/hairline 200; erfundener Name 404. Konsole nicht im Browser geprüft, hinter der Code-Wand nicht geklickt. Ultrareview nicht gelaufen.
> - **Danach gemergt, NICHT live (Stand 05.11. nachmittags):** #687 (amtliche Quellen /krankenkasse/, a11y, Sprache, Quellentitel Bundesrat), #686 (Hinweis «aus brutto geschätzt» in IPV und Sozialhilfe), #655 (Sprache in Kern und Rest geteilt), #690 (IPV-Hinweis nur einmal, #686 und #687 waren doppelt). Nächster Deploy braucht Predeploy.
> - ⚠️ **Startbündel 64.95 / 65 kB auf main** (vorher 64.84): kaum Spielraum. Neues im Startbündel nachladen, Limit nie anheben.
> - **Offen:** F8-P4 Probedruck zu #689 (Druck ohne Browser-Kopfzeile), F8-O8 mit Beta-Code öffnen, #683 (zweite Prüferlesung), #652, rm-Gegenlese, EFAS «meist» belegen.
>
> 🧾 **Nachtrag 03.11.2026, 10:35 — Fassung 8 ist LIVE: 0.1.49-beta, `a312b9a0`, gebaut 10:30, Deploy Stebler Studios.** Überholt alle Stände darunter.
>
> - **Belegt 10:31:** `version.json` = `a312b9a0` = `main`, Bundle `index-DNBc9yCt.js` = lokaler Build, de-Chunk byte-gleich, Lizenzen, keine Konsolenfehler. Hinter der Code-Wand nicht geklickt. Stage und Ultrareview vor dem Deploy nicht belegt.
> - **Offen:** F8-P4 PDF drucken, F8-O8 mit Beta-Code öffnen, Sollte aus `_handoffs/2026-11-02-predeploy-ampel.md` (unterste Blöcke), rm-Gegenlese, #660, #655, #652 Entwürfe.
>
> 🧾 **Nachtrag 02.11.2026, 17:40 — Fassung 7 ist LIVE: `ca276eac`, gebaut 17:31, Deploy Stebler Studios.** Überholt alle «NICHT live» darunter.
>
> - **Belegt 17:37:** `version.json` = `ca276eac` = `main`, Bundle `index-CeFyAi_b.js` = lokaler Build, de-Chunk byte-gleich, Lizenzen 8/8, keine Konsolenfehler. Hinter der Code-Wand nicht geklickt. Ob Stage und Ultrareview vor dem Deploy liefen, ist hier nicht belegt.
> - **Danach:** Rechts-Sollte zum Dossier und zu `assetLimitNote` auf `fix/dossier-vermoegen-2026-11-02`, Entwurf, gemergt wird nur auf Wort.
> - **Nächster Schritt:** Fassung 8, noch ohne Dokument und ohne Thema. Rundgang am Live-Stand, dabei #655, #652 und die Sollte aus `_handoffs/2026-11-02-predeploy-ampel.md` einsammeln.
>
> 🧾 **Nachtrag 02.11.2026, 00:20 — Fassung 7 ist auf `main`, NICHT live. Der Entscheid «erst nach Fassung 8» ist damit überholt.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 00:17): main = `f430a357` · live = `4299bfb9` (0.1.48-beta) · 350 Commits dazwischen. CI auf `main` grün.
> - **Entscheid:** Stebler Studios, 02.11.2026: «Jetzt nach main», nach einem widersprüchlichen «Ja, F8 zuerst» in einer anderen Sitzung direkt nachgefragt und bestätigt. #637 als Merge-Commit, #626 bis #636 stehen dadurch auf gemergt.
> - **Geprüft auf `de1b7227` in sauberer Kopie:** 7'655 Tests (`--testTimeout=20000`), Lint, Build, PII, 64.21 von 65 kB. **Nicht gelaufen:** Ultrareview und `/maloja-predeploy`.
> - **Gemergt ist nicht live.** Deploy nur durch Stebler Studios, von `main`, nach `/maloja-predeploy`. Die Freigabe-Marke erst auf diesem Stand setzen. Prämien 2027: Die App nennt den 30.11. als Kündigungstermin.
> - **Offen im Bild:** alles aus dem Nachtrag 23:30, dazu Stage neu aufsetzen. Offene Entwürfe: #638, #641.
> - **Der Sammelzweig ist abgeschlossen.** Neue Arbeit zweigt von `main` ab. Fassung 8 hat noch kein Dokument.

> 🧾 **Nachtrag 01.11.2026, 23:30, Sitzungsende «Fassung 7, Punkt für Punkt» — Dashboard und Ausweise gebaut, Zweige zusammengeführt. Nichts nach `main` gemergt, NICHT live.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 23:27): main = `88770f11` (nur #639 SEO dazu) · live = `4299bfb9` (0.1.48-beta) · 157 Commits dazwischen. Stand der Prüfung und des Pushs: in der Übergabe im Chat, hier nie als Hash ohne Messung übernehmen.
> - **Gebaut, Einzelheiten `VERGLEICH.md`, «Besprechen, Punkt für Punkt»:** Ausweise F, N, S mit Steuer-Sperre, IPV-Hinweis nach AsylV 2 Art. 5b, Sozialhilfe-Hinweis (Zahl bleibt) · F7-D3, D4, D6, D7 · F7-D1, D9, D10: ein Block aus Fortschritt und Kapiteln (`BergDetail`), Gruppen zurück, Instrumente in den Kapitel-Zeilen · F7-K3-2 und F7-D5 je als Kombi: Ergebnis oben, Grafik oder Einkommensfeld aufklappbar, Link darunter · F7-K3-1 über `KKLastSpiegel` erledigt, Regel Zuhause, Spiegel, Wegweiser.
> - **In den Sammelzweig gemergt:** `origin/main` (#639), `feat/f7-lohn-rest`, `feat/digitale-ordnung`, `seo/startseite-links-erklaerseiten`, `docs/gamification-entscheid` (fünf Konflikte: Sammelzweig gilt, `Kuchen.jsx` bleibt gelöscht). Danach `fix/f7-gegenlese` (Rechts- und Copy-Gegenlese) und `feat/f7-lohn-rest` bis Status «Lernend».
> - **Entscheid offen:** Stebler Studios sagte «pushen mergen und commiten was wir können». Das widerspricht dem Entscheid «kein Merge vor Fassung 8 und Vergleich» nicht ausdrücklich, hebt ihn aber auch nicht klar auf. Gemergt wurde nur in den Sammelzweig. Merge von #637 nach `main` braucht ein klares Ja.
> - **Wartet, nicht bauen:** Fortschrittsbild (F7-L4, S5, K2-1, Varianten gezeigt) und die Zahlen «7/7» und Prozent in der Landschaft: «da warten wir noch». Landschaft 65 %, Block 72 % bei Maria, Ursache nicht geprüft.
> - **Fachlich offen:** Praxisbeleg Status S zur Quellensteuer nicht gefunden · Status S im Wallis abgeleitet · vorläufig aufgenommene Flüchtlinge ausserhalb Zürichs · kantonale Ansätze nicht gelesen · Ausschluss bei rechtskräftiger Wegweisung nicht abgebildet · Wiedervorlage Status S März 2027.
> - **Nicht im Bild gesehen:** Sperrtexte, IPV-Hinweise, Schritte Dokumente und Budget im Wegweiser (nur echtes Profil, Stage mit Zugangscode) · Kompass ohne Einkommen · heller Modus · Handy bei K3-2, D5 · Übersetzungen. rm provisorisch, fr, it, en nicht gegengelesen.
> - **Fallen:** Mehrere Sitzungen committen in `_werkbank/f7-sammel`, vor jeder Aussage HEAD messen. Volle Tests bei Last: `--testTimeout=20000`, `glyphenImText` läuft sonst in Zeitüberschreitung. Beispiel Maria ist für Eingaben gesperrt. Push nur nach grünen Tests.

> 🧾 **Nachtrag 01.11.2026, 21:05, Sitzungsende «Feinschliff Schild und Selbständige» — in `integration/f7-sammel` gemergt, nichts auf `main`, NICHT live.**
>
> **Gemessen:** main = `98539e99` · live = `4299bfb9` · Sammelzweig `a8d9a6d6` (lokal 3 Docs-Commits einer anderen Sitzung voraus; `60c8833b` ist auf origin, weil jene Sitzung bis `e6ee7665` gepusht hat). Startbündel an `a8d9a6d6`: 64.62 von 65 kB.
> - **Gebaut:** Schild: offene Stelle schraffiert (Sand und Gold haben 1.07:1), Schrift hell lesbar, Handy-Umbruch in der Liste. Liste «Nicht einzeln in dieser Summe» nach Fachprüfung. FR/IT/RM «total» statt «somme». Selbständige: AHV und BVG zählen als Posten unter «Steuern & Vorsorge», Notiz «vom Nettolohn abgezogen» nur noch bei Anstellung mit Netto-Lohn, auch bei den Steuern. Einzelheiten: `VERGLEICH.md`, F7-K3-4.
> - **Geprüft:** 7'611 Tests am Merge `60c8833b`; eslint nur an den geänderten Hauptdateien. Browser: Beispiel Maria hell auf Desktop und 375 px, offene Stelle hell und dunkel auf einer Probeseite. **Nicht gesehen:** Budget-Seite für Selbständige, FR/IT auf dem Handy, unter 375 px.
> - **Bekanntes Risiko:** Die Rechnung nimmt an, dass Selbständige das Einkommen vor den Beiträgen erfassen. Bestehende Profile mit Einkommen nach Beiträgen zählen sie doppelt, bis das Einkommen angepasst ist; nur die Hinweise sagen das. Eine eigene Abfrage wurde nicht gebaut, Entscheid Stebler Studios offen.
> - **Offen:** Rumantsch-Gegenlese durch eine Person, die Rumantsch kann · FR/IT/EN der nach der Gegenlese geschriebenen Texte · Armutsgrenzen-Befund ohne AHV (BFS-Methodik nicht belegt) · Rentner und leerer Anstellungstyp zählen nicht, keine Option für Nichterwerbstätige · GmbH mit eigenem Lohn, Freiberufliche mit Abzug durch den Auftraggeber: nicht belegt · KTG-Hinweis «zahlt 80% Ihres Lohns» ungeändert.
> - **Liegen geblieben:** Arbeitsbäume `_werkbank/f7-feinschliff` und `_werkbank/f7-selbstaendig` (beide gemergt, nicht aufgeräumt), Eintrag `f7-feinschliff` in `.claude/launch.json` im Projektstamm.

> 🧾 **Nachtrag 01.11.2026, Sitzungsende «Fassung 7 abschliessen» — Runde 2 gebaut. Nichts gemergt, NICHT live.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 19:00): main = `98539e99` · live = `4299bfb9` (0.1.48-beta, 23.10., `sauber: false`) · 156 Commits dazwischen · offene PRs #626–#637, alle Entwurf.
> - **Zweige:** `integration/f7-sammel` (PR #637) trägt Runde 2 bis `eb59b6f7`, dazu `ee9f0d8b` (Sprungziele, aus einer anderen Sitzung). `feat/f7-runde3` zweigt bei `eb59b6f7` ab, vier Commits, Worktree `_werkbank/f7-runde3`, **noch nicht gepusht, nicht im Sammelzweig**, wartet auf Abnahme im Bild (Monatsring F7-K2-2, Unfall-Beispiel E-4; E-5 übersetzt). Die Zweige sind auseinander gelaufen: 1 zu 4 Commits.
> - **Gebaut (Einzelheiten `VERGLEICH.md`, «Besprechen, Runde 2»):** E-1, E-2, E-3 · F7-K4-1 und F7-L9 Lohn-Faden · F7-K5-1 Säule mit ganzer Steuer, Behörden nennt dieselbe Zahl · Steuer-Sperre in der gemeinsamen Rechnung (`quellensteuerMoeglich`).
> - **`ee9f0d8b`, gemessen im Browser bei Maria:** alle neun Sprungziele aus `UMLEITUNGEN` mit Tastatur, Merkliste anlegen/abhaken/Pfeiltasten. Behoben: Weiche «Zusatz» ohne Fokus, zwei Ziele hinter der Kopfzeile, Rahmen um ganze Flächen, Platzhalter. PLZ-Tabelle gekürzt, 64.48 von 65 kB an dieser Spitze; spätere Commits nicht nachgemessen. Nicht geprüft: Screenreader, Merkliste auf 375 px und ausserhalb des Beispiels.
> - **Geprüft bis `eb59b6f7`:** 7'561 Tests; Lint, Build, PII und 64.98 von 65 kB im Lauf davor. Browser: Säule und Lohn-Faden 375 px am gebauten Stand, nur Deutsch. **Nicht im Bild gesehen:** Behörden-Zeile, Sperrtexte, fr, it, rm der neuen Texte.
> - **Stage:** zeigt noch den Stand von Fassung 7 vor Runde 2. Handgriffe von Stebler Studios auf Stage stehen aus: Patientenverfügung (nur mit Zugangscode, im Beispiel gesperrt), Druckfenster Lebenslauf.
> - **Nicht gelöst:** Ausweise F, N, S fehlen als Option. Schweizer mit Wohnsitz im Ausland (DBG Art. 91) nicht erkennbar. B oder L mit eingetragenem Wert aus Veranlagung bleibt gesperrt (Folge von «überall»). Neue Steuertexte fr, it, en, rm nicht fachlich gegengelesen. Hausrat VD nur Fassung Stand 01.01.2011 gelesen.
> - **Fallen dieser Sitzung:** Arbeitsbäume haben keine `.deploy.local`: Das Skript fragt dann mit Platzhalter-Host nach dem Passwort, abbrechen. Eine Kopie liegt in `_werkbank/f7-sammel`, beim Aufräumen entfernen. Neuer Import aus `utils/helpers.js` in eine nachgeladene Datei kann das Startbündel wachsen lassen (`formatDate`: +0.05 kB über das Limit). `npx vitest run` wurde bei zwei parallelen Sitzungen abgewürgt (Exit 137, Ursache nicht belegt); mit `--pool=forks --maxWorkers=2` lief es durch. Eine Vorschau nach neuem Build im Browser zeigt alte Chunks: Service Worker und Cache leeren.
> - **Nächste Schritte:** (1) Monatsring und Unfall-Beispiel abnehmen. (2) Sammelzweig und `feat/f7-runde3` zusammenführen. (3) Offene Punkte Runde 3 gegen `VERGLEICH.md` prüfen. (4) Platz im Startbündel schaffen, dann Fassung 8. (5) Vergleichen, Ultrareview, Merge #637 als Merge-Commit, `/maloja-predeploy` auf main, Deploy (Stebler Studios). Prämien 2027 sind bis dahin nicht live, die App nennt selbst den 30.11. als Kündigungstermin.

> 🧭 **Nachtrag 01.11.2026, später — Entscheid geändert (Stebler Studios): kein Merge und kein Deploy zwischen Fassung 7 und 8. Der Nachtrag 17:45 ist damit in diesem Punkt überholt.**
>
> - **Reihenfolge jetzt:** Fassung 7 auf dem Sammelzweig abschliessen · Fassung 8 · dann vergleichen: was haben wir, was fehlt, was geht besser · erst danach Merge und Deploy.
> - **Stage:** `57785fa7` liegt als Stand Fassung 7 auf stage.malojaplana.ch. Service Worker aktiv, 23 Adressen ohne Fehler. Stage hat keine Content-Security-Policy; das ist nur live prüfbar.
> - **Bewusste Folge:** Live bleibt bis dahin 0.1.48-beta vom 23.10., also ohne die Prämien 2027 aus `main`.

> 🧾 **Nachtrag 01.11.2026, 17:45 — Deploy vor Fassung 8 entschieden (Stebler Studios: «Ja, vorher deployen»). Nichts gemergt, NICHT live.**
>
> - **Sozialhilfe-Pegel:** deckt das Einkommen den Bedarf, nennt er das Vermögen nicht mehr als Grund (`pegel.js`, Wächter in `anspruchInstrumente.test.js`).
> - **Hausrat VD:** Erlass gelesen, LAIEN Art. 6a Abs. 1 und Art. 27 Abs. 1, Fassung Stand 01.01.2011 (LexFind). Aktuelle Fassung nicht gelesen. FR, JU, 22 Kantone unverändert «je nach Kanton».
> - **Apotheken-Tarif (LOA):** kein Blocker. Die App sagt «Publikumspreis laut Spezialitätenliste», nicht «Sie zahlen»; ob die Apotheke eigene Leistungen verrechnet, steht bewusst nicht im Text.
> - **Geprüft:** 7'555 Tests, Lint, Build, PII, 64.98 von 65 kB. **Freigabe-Marke fehlt**, erst auf dem main-Stand setzen.
> - **Reihenfolge:** Stage-Prüfung · Ultrareview · Merge #637 als Merge-Commit · `/maloja-predeploy` auf main · `bash deploy.sh` · Live-Gegenprobe. Merge und Deploy: Stebler Studios.

> 🛡️ **Nachtrag 01.11.2026, abends — Vor-live-Punkte auf dem Sammelzweig. Nichts gemergt, NICHT live.**
>
> - **Geheimnis-Suche über die Git-Historie:** 3'550 Commits, alle Zweige. Muster für Schlüssel und Tokens: 0 Treffer (Gegenprobe greift). Allgemeine Muster: 3 Treffer,
>   nur Test-, Vorlagen- und Doku-Dateien. Dateinamen: keine Schlüsseldateien. Kein Fund. Eigene Regex-Suche, gitleaks ist nicht installiert.
> - **a11y:** Monatsbalken (Legende mit Beträgen lesbar, Trennlinien), Reiter-Fokus (Ring nicht mehr abgeschnitten), Auswahl in `RechnerForm` mit 2-px-Rand statt nur Farbe
>   (ein Zeichen verbietet `glyphenImText.test.js`), Merkliste (h3, Ziel 44 px), Blatt-Titel als Überschrift (`ebene`), «Als Nächstes» als h3 an drei Stellen, Anker «Mit Ihren Angaben»
>   fokussierbar. Linien im Schild: gerechnet kein Verstoss. Offen, klein: Sprungziele `UnterlagenWege`, `BudgetSync`, `FinanzAuswertung`, `details` ohne Fokus.
> - **Copy über den ganzen Diff:** Blocker behoben (Kachel `schildCount` sagte «gedeckt», jetzt «eingetragen», 5 Sprachen), dazu rm-Begriffe, it-Sätze, du klein, «Vermietende», `unterlagen.drucken.beschreibung`.
> - **Hausrat (Entscheid Stebler Studios, abends):** ausser NW und VD zeigt jeder Kanton «je nach Kanton Pflicht», nie mehr «freiwillig». VD bleibt «Pflicht», Erlass nicht gelesen.
> - **Design-Review (Polygrafin):** 0 Blocker. Behoben: Legende bricht nicht im Betrag, Balken mit Abstand statt Rand, Steuern in `palette.sandDeep` statt Hex, «Unterlagen drucken» wählt mit 2-px-Rand, Schild-Namen 15 px.
>   «Rohwerte und Verlauf» der Ablauf-Schale sind feste Masse und der Kopf-Verlauf, kein Datenabfluss (dort liegt nur die Schrittnummer). Nach dem Deploy: Token-Stufe für 22/30 px, Rechner-Titel in `fontFamilyDisplay` (rund 30 Byte), Pixelwerte im Schild.
> - **Schild in fünf Sprachen gemessen** (Kurznamen gegen ihr Feld, 15 px): it «Economia domestica» und rm «Cassa da malsauns» ragten hinaus, jetzt «Casa» und «Sanadad». Gemessen durch Einsetzen der Texte ins Schild, nicht mit umgestellter Sprache (Sprache nur it im Bild).
> - **/code-review (high, Fokus heutige Änderungen und riskante Logik):** neun Befunde behoben. «50 µg» im Dosisfeld wird gelesen (Spanne zeigt weiter alle Stärken, gewollt), Steuern in `palette.mid` (dunkel war sandDeep fast gleich gold),
>   h4 am Kapitel-Ende und Merkliste-Titel in der richtigen Schrift, it/fr `netzSchild.vers.hausrat` (die Copy-Korrektur davor traf `schutzschild.hausrat`), `springeZuAnker` macht jedes Ziel fokussierbar, `zahl` und `auswahlRahmen` je einmal, Wächter für Kurznamen und «gedeckt».
> - **Entscheid offen:** «erfasst» neben «eingetragen» in `vu.*` · «Schutzschild» neben «Schild» · `cv.title` nur de/rm angepasst.
> - **Geprüft:** 7'551 Tests, Lint, Build, SEO 0/0, PII, 64.95 von 65 kB, Browser Beispiel Maria 375 px. Merkliste im Beispiel leer, dort nicht im Bild. Kein Screenreader.

> 🛡️ **Nachtrag 01.11.2026, 17:00 — Fassung 7 zusammengeführt: Sammelzweig `integration/f7-sammel`, PR #637 (Entwurf). Nichts gemergt, NICHT live.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 01.11.): main = `98539e99` · live = `4299bfb9` (0.1.48-beta) · 156 Commits dazwischen.
> - **Inhalt:** #626–#636 zusammengeführt, dazu F7-K4-2, K6-1, K5-2, R2, R5, L3, L8, L1, L2 (siehe `VERGLEICH.md`, «Gebaut auf dem Sammelzweig»).
>   Die Konfliktlösungen stehen nur dort: Merge von #637, nicht PR für PR.
> - **Predeploy gelaufen:** Prüfer, `/code-review`, `/simplify`. Blocker behoben: Netz-Schild zeigt Einträge statt Deckung, SL-Preise ohne fremde
>   Kombinationen, 40-%-Ausnahme nach KLV Art. 38a Abs. 7. Vorname in getrackten Dateien ersetzt (PII-Scan). `main` hat noch 51 Treffer, die Git-Historie den Namen.
> - **Geprüft:** 7'551 Tests, Lint, Build, SEO 0/0, ESTV 156/156, PII. **Grösse 64.96 von 65 kB.** Die Sprachtexte liegen nicht im Hauptbündel,
>   Texte streichen spart dort nichts.
> - **Offen vor live:** Ultrareview, acht a11y-Punkte, Design-Reviews, Copy über den ganzen Diff, Geheimnis-Suche über die Historie, Service Worker auf dem
>   echten Server, Hausrat FR/JU/VD-Erlass und 22 Kantone, Apotheken-Tarif, Datenschutzerklärung zum Compendium-Link (Juristin).
> - **Reihenfolge:** Ultrareview · Merge #637 · Freigabe-Marke auf dem main-Stand (Produktion geht nur von `main`) · Deploy. Merge und Deploy: Stebler Studios.

> 🛡️ **Nachtrag 31.10.2026, 12:30 — Fassung 7: Netz-Schild und Medikamentenpreis als Entwurfs-PRs #635 und #636. Nichts gemergt, NICHT live.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 31.10. 12:26): main = `98539e99` · live = `4299bfb9` (0.1.48-beta, 23.10.) ·
> **156 Commits** zwischen live und main · offene PRs #626–#636, alle Entwurf. **Der Deploy vom 29.10. ist nicht erfolgt.**
> - **#635** `feat/f7-medikament-preis` (`3261283f`, F7-K6-2): Publikumspreis aus der BAG-Spezialitätenliste, Stand 06.10.2026,
>   83 von 96 Medikamenten, nachgeladen. Skript `scripts/build-sl-preise.mjs`, `--pruefen` im Predeploy. Maria: Euthyrox 50 µg.
>   Spiricort-Wirkstoff korrigiert. Fachprüfung eingearbeitet. Rohdatei `_werkbank/_sl-roh/`, nächster Stand spätestens Februar 2027.
> - **#636** `feat/f7-netz-schild` (`bc2ed1b9`, F7-K3-6): ein Schild aus fünf Teilen statt Spinnennetz und zwei kleinen Schilden,
>   Beträge je Versicherung, neue Felder `uvgZusatz`, `kkZusatzPremium`, `uvgZusatzPremium`, `lifeInsurancePremium`, in der
>   Monatsrechnung und im Budget. Maria: Versicherungen CHF 659, frei CHF 2’185 (vorher 570 / 2’274).
> - **Geprüft:** #636 7’252 Tests, Lint, 64.54 von 65 kB; #635 7’245 Tests, Lint, 64.47 kB; Browser bei Maria. Je einzeln auf main,
>   **noch nicht zusammen mit #626–#634**. CI-Ergebnis nicht abgewartet.
> - **Vor Live offen:** Hausrat-Pflicht NW/FR/JU/VD steht mit `verify: true` (`src/data/hausratPflicht.js`), die vier Erlasse sind
>   nicht nachgelesen. Fachprüfung für die Betragstexte und den Hinweis am Unfall-Zusatz fehlt. Artikel aus der Fachprüfung (ohne
>   Webzugriff) in fedlex nachlesen. en/rm-Gegenlese.
> - **Merge:** #635 und #636 nach #626–#633. Erwartete Konflikte: i18n, `budgetSync`/Budget wie #632, `demoData.js`, Tests mit
>   Marias alten Summen. Grösse neu messen (#626–#631 allein 64.67 kB). Offene Besprechen-Punkte: 20, siehe VERGLEICH.md.

> 🧭 **Nachtrag 27.10.2026, 12:08 — Fassung 7: Rundgang durch alle Seiten, 39 «Ja» als acht Entwurfs-PRs gebaut. Nichts gemergt, NICHT live.**
> (Sitzung «Maloja Plana Aufräumen», Fortsetzung in einer neuen Sitzung, weil das Kontextfeld der alten voll war.)
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 12:08): main = `98539e99` (27.10. 02:32) · live = `4299bfb9` (0.1.48-beta,
> 23.10.) · **156 Commits** zwischen live und main · offene PRs: #626–#633, alle **Entwurf**.
> - **Rundgang** (Dashboard, 7 Kapitel, 33 Abläufe, 24 Rechner, 20 weitere Seiten, Handy 375 px) mit Befunden und
>   Bildern: `docs/design/fassung-7-2026-10-27/BEFUNDE.md`, Vergleichsseite `fassung-7.html` (gebaut mit `bauen.py`).
>   Entscheide von Stebler Studios: `docs/design/mockups-stardust-2026-10-23/VERGLEICH.md`, Abschnitt «Fassung 7».
>   Stand 2: 61 von 71 gewählt — **39 Ja · 1 Nein · 21 Besprechen**; die 10 Dashboard-Punkte (F7-D1–D10) noch offen.
> - **Gebaut, je Entwurfs-PR, je geprüft** (Tests, Lint, Build, `size-limit`, Browser-Stichproben):
>   #626 sichtbare Fehler · #627 Namen/Aufräumen · #628 Kapitel Finanzen · #629 Versicherungs-Übersicht (war gebaut,
>   nur Wächter + Doku) · #630 «Was steht mir zu?» (O) + Gruppe A · #631 Rechner-Form X, alle zehn · #632 Budget-Import,
>   Merkliste als Reiter, «Unterlagen drucken», Rückweg Vorsorge · #633 Ablauf-Schale W.
> - **Merge-Reihenfolge (Vorschlag, nach dem Deploy vom 29.10.):** 626 → 627 → 628 → 629 → 630 → 631, dann 632 und 633
>   **vor ihrem Merge auf das neue main nachziehen** (Konflikte in i18n, `main.jsx`, `hashRouter.js`, Registern). Probe
>   der ersten sechs: 7’370 Tests grün, `size-limit` **64,67 von 65 kB** — vor 632/633 die Grösse neu messen.
> - **Fehlbefunde des Rundgangs (nichts zu bauen):** F7-A12/D8 (Deko-Schrift ist `aria-hidden`), F7-L6 (§11 war gebaut),
>   F7-A7 (Verweise bestanden). **Anders als befundet:** F7-K2-3 (kein Rechenfehler, 6’472 = Brutto auf 40 Std.),
>   F7-S12 (112: nur «kostenlos» belegt, FDV Art. 27 Abs. 2; SIM-Aussage entfernt).
> - **Offen:** die 21 «Besprechen» + 10 Dashboard-Punkte · Fachprüfung Sozialhilfe-Pegel (`data/pegel.js` meldet
>   «Vermögen über Freibetrag» vor «Einkommen deckt Bedarf», siehe #630) · Copy-Prüfer und rm-Gegenlese für alle neuen
>   Texte (`TODO(rm)`) · Deploy 29.10. bleibt bei `98539e99`-Stand bzw. dem, was bis dahin gemergt ist (Stebler Studios).

> ✅ **Nachtrag 27.10.2026, 02:20 — Merge-Nacht: zwölf PRs der Reihenfolge + #624 «Was ansteht» nach Entwurf G
> gemergt, #561 geschlossen. NICHT live.** (Sitzung «Maloja Plana Aufräumen», Fortsetzung, alle Merges auf Zuruf von Stebler Studios.)
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 02:20): main = `d9aa8e06` (27.10. 01:38) · live = `4299bfb9` (0.1.48-beta,
> 23.10.) · **155 Commits** zwischen live und main · offene PRs: **keine**. Startbündel auf main **64,48 von 65 kB**,
> Volltest auf main 7232 grün (01:40).
> - **Reihenfolge** (Plan und Beleg je Schritt: `../MERGE-REIHENFOLGE-2026-10-26.md`, liegt **ausserhalb von git** im
>   Ordner `maloja plana`): #623 → #610 → #618 → #622 → #613 → #614 → #616 → #619 → #620 → #621 → #563 → #612, je Squash
>   nach grüner CI. #614 und #620 vor dem Merge auf `main` nachgezogen (Konflikte aus dem Squash von #613 bzw. #619 in
>   `MobileNav.jsx`, aufgelöst wie in der Probe). #563 und #612 vorher lokal gegen das damalige main geprüft (CI war alt).
>   #561 geschlossen (überholt durch #585/#615), Zweig bleibt.
> - **#624 `d9aa8e06`** Seite «Was ansteht» wie Entwurf G (`docs/design/mockups-stardust-2026-10-23/seiten-v5.html`,
>   Abschnitt G, war **nie gebaut** — `abgleich.html` nennt die Zeitleiste «übernommen», das gilt nur für den Entwurf):
>   Kopf mit Landschaftsband, «Als Nächstes · in N Tagen», Monatsknöpfe, durchgehende Tagesleiste (42 Tage), laufender
>   Ablauf als **Pille unter den Tagen** («Umzug · Schritt 2 von 4»), Legende, aufklappbar «Ganzer Monat» und **«Ganzes
>   Jahr»** (Jahreskreis mit Bogen bis zur Frist), Liste als Zeilen, Löschen im Tagespanel. Entscheide Stebler Studios 27.10.:
>   Du-Form im calendar-Abschnitt **gross** (Wächter `duGrossKalender.test.js`) · Kopf-Titel **30 px Display auch in den
>   Kapiteln** (Wächter `kopfTitelGleich.test.js`) · verpasst oben ruhig **«verpasst» + «Was jetzt? ›»** (führt in den
>   Ablauf der Frist, sonst zum Tag) · Hinweis **«Zum Löschen den Tag oben antippen.»**. a11y-, Copy- und
>   Polygrafin-Prüfung gelaufen, Befunde behoben (Bandschrift 4,5:1 in allen Paletten, Test; sandDeep statt sand als Text).
> - **Ehrlich zu den Daten:** der Ablauf-Stand speichert kein Startdatum → das Band beginnt **heute**. Ende an der Frist,
>   die der Ablauf selbst einträgt (Erinnerung trägt `ablauf: 'umzug'`, gesetzt in `fristSichern`); ältere
>   Gemeinde-Erinnerungen haben das nicht. Im Beispiel Maria **kein Band** (Beispiel ohne Fristen mit Rechtsfolge, 24.10.).
> - **Startbündel-Merker (gemessen):** ein Modul, das zwei nachgeladene Teile teilen, wird zu einer eigenen Datei, deren
>   Name in der Nachladeliste des Startbündels steht (+0,01–0,02 kB). Darum liest der Kalender den Ablauf-Stand ohne
>   `ablaufStand.js` und die Frist-Zuordnung steht in `AblaufSchale` statt in `addReminder` (Startbündel).
> - **Offen:** (1) Deploy 29.10.: zuerst `/maloja-predeploy` auf `d9aa8e06`, aus frischem Worktree (siehe Merker
>   «sauber: false» unten). «Was ansteht» und die Kapitel-Köpfe sehen danach anders aus als heute live. (2) Gegenlesung
>   der neuen calendar-Texte fr/it/en/rm; **rm `umzug.title` ist noch deutsch**, darum «Umzug» im Band. (3) Später:
>   42 Tab-Stopps in der Tagesleiste (Pfeiltasten), Markenformen 6 px → 8, Token-Stufe für 44/30/20 px. (4) Ungemergte
>   Doku-Zweige ohne PR: `docs/changelog-f5`, `docs/auswertungen-uebersicht`; `docs/mockups-stardust` ist überholt (main
>   neuer). (5) Der Arbeitsordner `_werkbank/ablauf-band` von #624 war beim Abschluss schon entfernt (nicht von dieser
>   Sitzung); der Inhalt ist vollständig auf main.

> ✅ **Nachtrag 26.10.2026, 17:50 — #611 und #609 gemergt (Stebler Studios: «ja dann lass und comitten mergen pushen usw
> was wir alles können»). NICHT live.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 17:50): main = `758da6c7` (26.10. 17:37) · live = `4299bfb9` (0.1.48-beta,
> gebaut 23.10. 18:08, `sauber: false`) · **138 Commits** zwischen live und main · offene PRs: #614, #613, #612, #610,
> #563, #561 (alle Entwurf, nicht aus dieser Sitzung).
> - **#611 `5137320c`** Patch-Updates gegen 6 npm-audit-Meldungen: Capacitor 8.4.1 → 8.4.3 (kritisch, GHSA-rvm3-566m-v7fv),
>   vite 7.3.7, vitest 4.1.12, zod 4.6.7, source-map-js 1.2.2. `npm audit` 6 → **0**. Alles dev, React und three unverändert.
>   **Die iOS-App bezieht Capacitor über Swift PM** (`ios/App/CapApp-SPM/Package.swift`, `exact:`): die Zeile steht jetzt
>   auf 8.4.3. In der App wirkt das erst mit einem neuen iOS-Build, der noch aussteht.
> - **#609 `758da6c7`** Beta-Feedback: Der Knopf hiess «Feedback senden» und schickte nichts. Jetzt «Als E-Mail vorbereiten»
>   mit Vorschau, «Text kopieren» und ehrlichem Dank. Auf dem Gerät bleibt nur der Merker `or5_beta_feedback = done`.
>   Mail-Knopf nicht scharf geklickt. rm-Texte provisorisch (`TODO(rm)`).
> - **Geprüft:** beide zusammen vor dem Merge und `main` nach dem Merge, je frisch mit `npm ci`: 7091 Tests grün (zweiter
>   Lauf), Lint 0, Audit 0, Build ok, **64,53 von 65 kB, nur 0,47 kB Reserve**.
> - **Merker:** `ipvVaud.test.js` und `geldEineQuelle.test.js` brauchen auch einzeln rund 5,0–5,1 s und kippen je nach Last
>   über das Test-Zeitlimit. «sauber: false» vom 23.10. kam von der unversionierten `ipv_rechner_28.html`, weil der Stash
>   vor dem Deploy ohne `-u` lief. Am 29.10. aus frischem Worktree von `main` deployen oder `git stash -u`.

> ✅ **Nachtrag 26.10.2026, 15:25 — Merge-Runde auf Zuruf (Stebler Studios: «Ja, merge die Entwurfs-PRs in der festgehaltenen
> Reihenfolge … Nichts erzwingen, kein Deploy»). NICHT live.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 15:22): main = `c5ba39e3` (26.10. 15:22) · live = `4299bfb9` (0.1.48-beta) ·
> **133 Commits** zwischen live und main. Squash je PR, jeweils auf main nachgezogen, CI grün abgewartet, kein Force-Push.
> - **Netto/BVG-Kette (diese Sitzung):** #586 `c313f0a7` · #591 `22fda887` · #588 `48b7d3d2` · #589 `b9fcdae4` · #590
>   `2101942b` · #593 `5ec38a6d` · #599 `96ceb295` · #600 `4550523a` · #602 `c5ba39e3`.
> - **Übrige (Sitzung «SESSION_START Nachtrag Maloja», abgestimmt):** #587 `e966b908` · #592 `94633896` · #594 `46c9ae7a` ·
>   #597 `fd88bc79` (enthält #595 + #596, beide geschlossen «enthalten in #597») · #607 `87df726c` · #598 `009e27dd` ·
>   #608 `5fa9c85f` · #601 `ebd7a2ff` · #603 `13fe1081` (rm-Wächter: wörtlich deutsche rm-Texte brauchen `// TODO(rm)`).
> - Dazu vorher (andere Sitzung): #604, #605, #606 (14:00).
> **Nachziehen:** Nach jedem Squash Konflikte in Dateien, die der Kind-PR nicht ändert (Schutzschild → Fassung main), und in
> eigenen Dateien nur dort, wo main seit dem Elternstand unverändert war (→ Fassung des PR); bei #588 doppelte
> `referenzalterErreicht` aus dem Auto-Merge entfernt. CI (`ci.yml`) läuft nur bei pull_request gegen main → erst Basis
> umstellen, dann pushen. main ist nicht geschützt — `gh pr merge --auto` würde ohne CI mergen, bewusst nicht benutzt.
> **Offen:** **Deploy** (nur Stebler Studios, vorher `/maloja-predeploy`) · #609, #561, #563 (nicht Teil dieser Runde) ·
> Kapitel-Spinnennetz weg nach M2 · Geburt am 1. eines Monats (Ausgleichskasse) · rm gegenlesen.

> 🧾 **Nachtrag 26.10.2026, 04:25 — #601 und #602 dazu. Nichts gemergt, NICHT live.**
>
> **Gemessen** (04:20): main = `0413772a` · live = `4299bfb9` (0.1.48-beta) · 112 Commits dazwischen. Alle Zweige gepusht, sauber.
> - **#601** `feat/absicherung-je-risiko` `06339b11` (auf #598): «Absicherung je Risiko» als Liste in der Versicherungs-Übersicht;
>   Fach- (0 Blocker, 8 «Sollte») und Textbefunde eingearbeitet; zusätzlich gelesen AHVG 21, 24 Abs. 1, 42 · IVG 39 · UVV 13.
> - **#602** `fix/bvg-restzeit` `61cd50c7` (auf #600): BVG-Hochrechnung mit monatsgenauer Restzeit; Projektion = BVG-Block.
> **Merge-Reihenfolge:** #586 → #588 → #589 → #590 → #593 → #599 → #600 → #602 (#591 auf #586) · #594 → #595 + #596 → #597 →
> #598 → #601. Offen wie unten, ohne «BVG-Hochrechnung aufgerundet» (erledigt in #602).

> 🧾 **Nachtrag 26.10.2026, 03:50 — Vier weitere Entwurfs-PRs (#597–#600) + Zweig «Absicherung je Risiko». Nichts gemergt, NICHT live.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 03:47): main = `0413772a` (26.10. 00:48, #569 gemergt) · live = `4299bfb9`
> (0.1.48-beta) · **112 Commits** dazwischen. Alle Arbeitszweige gepusht.
> - **#597** Wechselzeit: ab BAG-Publikation (2027: 29.09.2026) bis 31.12. rechnen Kassenvergleich, Franchise-Stufen und
>   -Vorschlag mit dem Folgejahr; Altersklasse der Prämie nach **Jahrgang** (BAG-Gesamtbericht 2027 S. 24; KVG/KVV/KVAV nennen
>   keine Grenzen); kein Vorschlag «tiefer» nach dem 30.11. (KVV 94 II). Enthält #595 + #596. **CI grün.**
> - **#598** (auf #597): Hinweis, wenn fürs Kalenderjahr keine Prämien hinterlegt sind (2028 ohne Import).
> - **#599** (auf #593): Netto-Richtwert ohne AHV/ALV/PK, solange im Jahr ≤17 (AHVG 3 II a, AVIG 2 I a, BVG 7 I); «Neuer Job»
>   nennt das BVG-Mindestalter. · **#600** (auf #599): BVG-Altersgutschrift nach Jahrgang (BVV 2 Art. 13).
> - **Zweig `feat/absicherung-je-risiko`** `e231e928` (auf #598, **kein PR**): Liste «Absicherung je Risiko» in der Versicherungs-
>   Übersicht (Stebler Studios: Liste statt Spinnennetz). Textprüfung 0 Blocker (noch nicht eingearbeitet), **Fachprüfung ausstehend**.
> **Merge-Reihenfolge:** #586 → #588 → #589 → #590 → #593 → #599 → #600 (#591 auf #586) · #594 → #595 + #596 → #597 → #598.
> **Offen:** Geburt am 1. eines Monats (Merkblätter 3.01/3.04 und RWL Stand 1.1.2026 gelesen: nicht geregelt → Ausgleichskasse
> fragen) · Spinnennetz im Kapitel weg, sobald M2 steht · BVG-Hochrechnung: Jahresschritte ab heute, Gutschriftjahre aufgerundet ·
> AG/BS «keine Säule 2» · ZStB 133.1 · rm. Übergabe: `_handoffs/2026-10-26-elf-entwurfs-prs-praemien-2027-bvg-alter.md` (Nachträge).

> 🧾 **Nachtrag 26.10.2026, 00:40 — Elf Entwurfs-PRs (#586–#596), nichts gemergt, NICHT live.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 00:35): main = `2db4d4ee` (25.10. 21:22, unverändert) · live = `4299bfb9`
> (0.1.48-beta) · **110 Commits** dazwischen. Alle Arbeitszweige gepusht, Werkbank sauber.
> **Neu, je eigener Zweig + Fachprüfung (0 Blocker) + Volltest grün:**
> - **Einzeln mergebar** (CI grün): #587 «Ich nehme keine» in Dossier/QR/Notfallpass/Notfallkarte · #592 Vorsorge-Einleitung
>   «zwei Dokumente» (5 Sprachen) · #594 Franchise-Text am Wortlaut KVV Art. 94 · **#595 + #596 zusammen:** Prämien 2027 —
>   mittlere Prämien je Kantonsregion und Kassenprämien je Versicherer (aus `gesamtbericht_ch-2027.pdf`), Wechsel am 1.1.2027
>   automatisch per Stichtag.
> - **Kette** (CI nur #586; die gestapelten laufen erst nach Nachziehen): #586 keine BVG-Pflicht ab Referenzalter → #591 nicht
>   vor dem Mindestalter · #586 → #588 Netto-Richtwert Rentenalter monatsgenau → #589 an allen Aufrufern → #590 Armutsgrenzen-
>   Hinweis im Rentenalter → #593 ab Folgemonat (AHVV 6quater, AVIG 2 II c). Nach jedem Squash nächsten Zweig nachziehen.
> **Fedlex im Browser lesbar** (curl liefert nur die Hülle): BVG 7/10/33b, AHVV 6quater, AVIG 2, KVG 7, KVV 94/100 am Wortlaut.
> **Offen:** Deploy (Stebler Studios) · Wechselzeit: Vergleich bis 31.12. mit 2026 (Produktentscheid) · Altersklasse Prämie
> nach Kalenderjahr (BAG) statt Alter am Tag · Kassenprämien-Chunk 133 kB gzip (2026 nach Jahreswechsel entfernen) · Spinnennetz ·
> AG/BS «keine Säule 2» · ZStB 133.1 · rm-Texte. Übergabe: `_handoffs/2026-10-26-elf-entwurfs-prs-praemien-2027-bvg-alter.md`.

> 🏁 **Nachtrag 25.10.2026, 21:30 — Fassung 6 fertig auf main: #571–#584 auf Zuruf gemergt. NICHT live.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 21:26): main = `2db4d4ee` (25.10. 21:22) · live = `4299bfb9` (0.1.48-beta,
> 23.10.) · **110 Commits** dazwischen · offen nur PRs anderer Sitzungen: #569, #568, #563, #561 (Entwürfe).
> **Gemergt** (Stebler Studios: «merge wenn möglich», später je «merge, sobald die CI grün ist»; squash, je Zweig main
> nachgezogen + Volltest + Build + CI, CI auf main nach jedem Merge grün):
> - **#574 · #571 · #573 · #572 · #575 · #576 · #580 · #577 · #578 · #579** — Abnahme Fassung 6 Seite für Seite: Kapitel
>   Wohnen, Finanzen, Basis, Versicherungen (Prämien-Fundament, Instrumente, Versicherungs-Übersicht), Ausbildung, Behörden,
>   Notfall «ein Ort». Maria: bleibt CHF 2’274.
> - **#581 Muster für alle Kapitel M1–M8:** Angaben als ruhige Liste mit «x von n», Wichtiges «ergänzen ›», Rest «Nicht erfasst»,
>   leere Abschnitte in einer Zeile · Kopf mit Landschaftsband und Brotkrume «Übersicht › Kapitel», **keine Kapitelkarte, Seite
>   nicht mehr getönt** · «Als Nächstes» ruhig · Passend wie im Entwurf · Bereichsfarbe in Balken/Kuchen/Geldfluss.
> - **#582** Wochenaufenthalt-Hinweise (IPV, Sozialhilfe) erschienen nie (`weekly`/`secondary` vs. `wochenaufenthalt`) — behoben,
>   Wortlaut neu geprüft; Nebenwohnsitz ohne Steuersatz (Entscheid). «trifft nicht zu» Pensionskasse/Familienzulagen/
>   Kinderbetreuung · AHV-Beitrag «/ Jahr».
> - **#583** Schutzschild nennt BVG-Lücke bei «trifft nicht zu» · AHV-Orientierung für Selbständige · it «direttive del paziente».
> - **#584** Englisch wie fedlex: «patient decree» / «advance care directive» (Entscheid Stebler Studios).
> Jede Änderung mit Fachprüfung (swiss-precision, copy, a11y): 0 Blocker offen. 6’941 Tests grün, Startbündel 63.34 / 65 kB.
> **Entscheide und Fahrplan:** Werkbank `mockups-stardust`, `docs/design/mockups-stardust-2026-10-23/VERGLEICH.md` und
> `UEBERGABE-FASSUNG-6.md` (Abschnitte vom 25.10.). Übergabe: `_handoffs/2026-10-25-fassung6-gemergt-muster-und-nachtraege.md`.
> **Offen:** Deploy (Stebler Studios, `/maloja-predeploy`) · Spinnennetz Versicherungen · «Ich nehme keine» im Notfall-Dossier ·
> ZStB 133.1 · BAG-Prämien 2027 · rm ungeprüft · `bvgPflicht` ohne Referenzalter · AG/BS «keine Säule 2» · KVG Art. 7 Wortlaut.

> 🤝 **Nachtrag 26.10.2026, 13:50 — Pflege & Hilflosenentschädigung: drei Entwurfs-PRs (#604, #605, #606), CI grün. NICHT gemergt, NICHT live.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 26.10. 13:50): main = `0413772a` (26.10. 00:48) · live = `4299bfb9`
> (0.1.48-beta, 23.10.) · 112 Commits dazwischen. Alle drei je mit eigenem Arbeitsbaum unter `_werkbank/`, ab `origin/main`.
> - **#604** `feat/hilflosenentschaedigung` — Rechner Hilflosenentschädigung (IV/AHV) als Baustein in «Angehörige pflegen»
>   (Schritt 4) und «Krankheit & IV» (neuer Schritt 4, die HE-Links der Lebenssituationen führten vorher ins Leere).
>   2026 zitiert (Merkblatt 4.13, 3.01, BSV), 2027 gerechnet (IVG 42ter / AHVG 43bis × Renten 2027). Ergebnis-Art Schätzung.
>   `swiss-precision-pruefer`: kein 🔴, Befunde eingearbeitet. Offen: Besitzstand leicht im Heim nicht belegt → kein Betrag.
>   Freigabe-Register Nr. 25. Auto-fix an.
> - **#605** `docs/konkurrenz-pflege` — Konkurrenzanalyse-Nachtrag: We+ (nächste direkte Konkurrenz: lokal, kein Konto,
>   EL/HE, aber Abo, KI, nur iPhone), Sozial-Navigator, Pflegewegweiser (kein Software-Konkurrent), Faula (keine Konkurrenz).
>   Dazu dieser Nachtrag.
> - **#606** `fix/pflege-entloehnung-quelle` — `PflegeEntloehnung.jsx` ohne Anbieter-Satz 37.90: Spanne 30–40 CHF/h aus der
>   Medienmitteilung BS vom 16.12.2025 (kantonal, Orientierung), Vergleich KLV Art. 7a Abs. 1 Bst. c (52.60/h an die
>   Organisation). `swiss-precision-pruefer`: kein 🔴, Befunde eingearbeitet.
> **Belegt:** je vitest voll grün (Ausfälle nur Zeitüberschreitungen unter Last, einzeln grün), Build ok, size ≤ 63,38 / 65 kB,
> Browser 375 px. **Nicht belegt:** Rumantsch-Texte nicht gegengelesen.
> **Nächster Schritt:** Review und Merge durch Stebler Studios; danach Deploy.

> 🎨 **Nachtrag 25.10.2026, 00:25 — Fassung 6, erster Bau: #562, #564, #565, #566 auf Zuruf gemergt. NICHT live.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 25.10. 00:23): main = `c9d96a50` (24.10. 23:15) · live = `4299bfb9`
> (0.1.48-beta, 23.10.) · **93 Commits** dazwischen · offen: #569, #568 (andere Sitzungen), #567 (Kapitel Wohnen, in Arbeit), #563, #561.
> **Gemergt** (Stebler Studios: «merge mal was du kannst»), je Tests + Build lokal grün, CI auf main grün bis #565:
> - **#562** Fixes 1–8: Wertspalte bricht nicht mitten im Wort · Untertitel Steuern · Druck-Knopf · Rucksack · ALV unter 25
>   (AVIG Art. 22 Abs. 2 Bst. a) · Dossier ohne «/Mt.» ohne Betrag · **Notfall-QR fiel auf jedem Android aus** (qrcodejs `aMat`).
> - **#564** eine Monatsrechnung (`utils/monatsrechnung.js`): nur Partner/in trennt Kapitel und Haushalt — Gesamtbericht 🔴 1.
>   Maria: 2’459 in Kapitel und Budget. Entscheid `docs/entscheide/finanzen-fusion.md` §10, Fachprüfung ohne Blocker.
> - **#565** Kapitel-Muster Runde 9: ruhige Zusammenfassung, «Passend» und «Als Nächstes» in allen 7 Kapiteln, «Im Haushalt».
> - **#566** Kapitel Finanzen: Balken (unterteilt) · Kuchen «Ausgaben-Übersicht» · Sankey nur ab zwei Einnahmequellen.
> **Entscheide und Fahrplan:** Werkbank `mockups-stardust`, `docs/design/mockups-stardust-2026-10-23/VERGLEICH.md` (Runde 9,
> «nachentschieden») und `UEBERGABE-FASSUNG-6.md` (Stand, offene Entscheide, nächste Kapitel).
> **Offen:** #567 Wohnen mergen (Sitzung «Maloja Fassung 6: Kapitel Wohnen» holt main nach) · Entscheid Versicherungs-Übersicht
> (Runde 9 AB) gegen `seiten-buendeln.md` Entscheid 3 · Kapitel Versicherungen, Ausbildung, Behörden, Notfall · Deploy (Stebler Studios).

> 🧩 **Nachtrag 24.10.2026, 19:25 — Seiten bündeln: Blatt + Entscheide + erster Schritt (`#/charts` → Kapitel Finanzen) auf Zweig `feat/charts-umleitung` `78566302`, PR #556. NICHT live.**
>
> **Gemessen:** ≈ 91 sichtbare Seiten (86 Ansichten in `main.jsx` + 7 Kapitel; Aug./Sep. 65, ab Okt. 86).
> Entscheidungsblatt `docs/entscheide/seiten-buendeln.md`: neun Gruppen, Ziel ≈ 15 Seiten weniger, sechs Entscheide
> von Stebler Studios am 24.10. gefällt (je die empfohlene Option). Schritt 1 gebaut: `charts` in `UMLEITUNGEN`,
> `ChartsAdvanced.jsx` und `charts.*` (5 Sprachen) weg, Tests auf `geldflussDaten` umgezogen, neu `chartsUmleitung.test.js`.
> Belegt: 6637 Tests grün, Lint 0, Build ok, Browser 375 px (Beispiel Maria): `#/charts` → `#/chapter/2`, Auswertung oben,
> Geldfluss sichtbar — wie `#/finanzuebersicht`. Pre-Commit-Hook lief erst im dritten Anlauf grün (Timeouts unter Last nach
> App-Neustarts, Load bis 26; die betroffenen Dateien einzeln grün).
> **Später am 24.10.:** auf Zuruf gepusht; der Stapel `feat/charts-geldfluss` als #555 gemergt (`ec92c798`), dieser Zweig
> als #556 darauf. Weg fällt der BVG-Hinweis der Charts-Seite (steht weiter auf Budget/Steuer). Nächste Schritte laut
> Blatt: A Ansprüche, F Ausgesteuert. **Nichts davon ist live.**

> 📱 **Nachtrag 23.10.2026, 18:40 — Fusszeile, Kopfzeile, Scroll-Fix (#545) gemergt, NICHT live.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 18:36): main = `55ca1e93` (#545, 18:31) · live = `4299bfb9` (0.1.48-beta, 18:08,
> ⚠️ laut Skript aus ungespeichertem Arbeitsbaum gebaut) · 8 Commits dazwischen · offen: #549 (dieser Doku-Nachzug), #548, #547.
> **Inhalt #545:** Boden-Anker am Handy 5 statt 7 Plätze (Übersicht · Rucksack | ＋ | Anspruch · Menü; Kalender im ＋-Fächer
> und Menü, Suche im Menü). Kopfzeile Handy **und** Desktop: Lupe + Zahnrad (Desktop: Zahnrad ersetzt die Barrierefreiheits-
> Figur, gleiche Schublade). Scroll-Springen behoben: `filter: grayscale` lag auf dem App-Rahmen und machte ihn zum Bezugsrahmen
> für `position: fixed` (gemessen 4716 px statt 812 px) → Filter jetzt auf `<html>`; dazu `translateZ(0)` an der Leiste.
> **Verifiziert:** vitest 363 / 6550 grün, build ok, size 64,55 / 65 kB, CI grün; im Browser 375 px und 1280 px angeschaut.
> **Nicht verifiziert:** echtes iPhone/Android (das Zittern beim Ein-/Ausfahren der Adressleiste ist nur vorbeugend behandelt).
> **Lehre:** Zwei Sitzungen im selben Checkout — eine wechselte den Zweig zwischen Build und Commit, der Commit landete auf dem
> fremden Zweig. Parallel arbeitende Sitzungen gehören in **eigene Arbeitsbäume** (`git worktree add`), nie in denselben Ordner.
> **Nächster Schritt:** nächster Deploy (Stebler Studios) nimmt #545 mit; danach live am Handy prüfen (Schwarzweiss an, scrollen).

> 🏷️ **Nachtrag 23.10.2026, 18:21 — Ein Name je Seite. Branch `fix/ein-name-pro-seite`, PR gegen main offen, NICHT gemergt, NICHT live.**
>
> **Anlass (Stebler Studios):** Dieselbe Seite hatte drei Namen — unten «Anspruch», im Rucksack «Was steht mir zu?», als
> Titel «Lebenssituationen». **Regel ab jetzt: eine Seite, ein Name, ein i18n-Schlüssel** — Leiste, Menü, Seitentitel,
> Suche, «Zurück zu …» und Panorama lesen denselben Schlüssel. Entscheid: auch in der schmalen Leiste der volle Name
> (bricht zweizeilig um), keine Kurzform.
>
> **Commits:** `05721a4b` Namen · `d1503f21` Leiste (Zeichen bleiben auf einer Linie, wenn ein Name umbricht).
> - `situationen` → `dashboard.anspruchTitle` («Was steht mir zu?»). Im Menü stand die Seite **doppelt** (Anker +
>   Werkzeug «Lebenssituationen») — jetzt nur noch als Anker. Link in «Kind bekommen» umformuliert.
> - `calendar` → `nav.wasAnsteht` («Was ansteht»; vorher in Suche/«Zurück zu …» «Kalender»). Suche findet weiter
>   «Kalender» (Aliase in allen fünf Sprachen). Hebt die Fassung-5-Regel «nav.calendar bleibt Kalender» (heute Morgen) auf.
> - `gepaeck` → `nav.rucksack` («Rucksack»; vorher Titel + Panorama «Wanderrucksack»). Menü: «Alle Werkzeuge im Rucksack».
> - Gelöscht in allen fünf Sprachen: `nav.anspruch`, `nav.calendar`, `calendar.title`, `gepaeck.title`, `gepaeck.link`,
>   `lebenszustaende.pageTitle`. Wächter: `src/__tests__/einNameJeSeite.test.js`.
>
> **Verifiziert:** vitest 362 Dateien / 6534 grün · eslint 0 · build ok. Leiste im Browser bei 375 px gemessen: alle Zeichen
> auf derselben Höhe; bei 320 px in allen fünf Sprachen höchstens zwei Zeilen (Messtexte in der Leistenschrift, Sprache
> nicht echt umgestellt). **Nicht** auf echtem iPhone, **nicht** live.
>
> **Offen:** (1) rm-Gegenlese: neuer Linktext «rm ungeprüft»; `nav.rucksack` ist in rm.js französisch («Sac à dos»).
> (2) Nach dem Merge live am Handy prüfen, ob die zweizeilige Leiste ruhig steht. (3) `ipv_rechner_28.html` im Stamm, ungetrackt,
> nicht aus dieser Sitzung. *Nachgetragen 18:50:* origin/main (#545, #548, #549, Tor 0.1.48) hineingemergt; main hatte
> `calendar.title` parallel auf «Was ansteht» angeglichen — Schlüssel bleibt gelöscht, Text identisch mit `nav.wasAnsteht`.

> 🚪 **Nachtrag 23.10.2026, 17:45 — Deploy-Tor 0.1.48-beta (Nachzug 29.10.) auf Zweig `release/0.1.48-beta` `c88ee519`: 0 Blocker. Marke NICHT gesetzt, NICHT deployt.**
>
> **Gemessen:** live = `d4da4629` (0.1.47-beta) · main = `412d11bb` (Fassung 5 #539–#544 gemergt) · Release-Zweig = main-Inhalt
> + Changelog/Version + Tor-Fixes. Vitest 363 Dateien / 6550 Tests grün (einzelne Datei-Tests laufen unter Last ins 5-s-Limit,
> einzeln grün), Lint 0, Build ok, size 64,63 / 65 kB, SEO 0/0, PII 0 (Vorname aus 23 Kommentaren entfernt), CSP self-only,
> keine neuen Dependencies, ESTV-Stichprobe 156/156 (Daten seit live unverändert). Reviews ganze App (Sicherheit, a11y, Design)
> und Diff (Swiss-Precision, Recht, Ordnung, Links, Copy, Code-Review): 0 🔴; ⚠️ behoben in `46267e21`, `30738256`, `c88ee519`.
> **Offen:** GitHub war ab 16:50 nicht erreichbar → Zweig nicht gepusht, kein PR. Fedlex-Link `eli/cc/2026/542` (Beträge 2027)
> und BVG-Mindestzins 2027 an der Quelle noch nicht gegengeprüft (fedlex nicht erreichbar). Marke erst auf dem gemergten main-HEAD.

> 🚪 **Nachtrag 21.10.2026, 19:45 — Deploy-Tor 0.1.47-beta auf `069ee9f4`: 0 Blocker, Marke gesetzt. NICHT deployt.**
>
> **Gemessen:** main = `069ee9f4` (#528, 21.10. 19:26) · live = `650908a2` (0.1.46-beta) · 19 Commits dazwischen. Alle elf
> deploy-blockierenden Audit-Befunde sind auf main: Sammel-PR #519 (B1–B3/B6/B7/B10/B12), #520 B4, #522 B5, #521 B8, #523 B9;
> dazu #508 Mindestlohn-Riegel, #515 Motion, #524 AHV-Folge, #526/#527 Probier-Banner, #528 Tor-Entscheide (Bildungsabzug mit
> Quelle + «Stand 2026», rm-VD-Vorbehalte deutsch bis Gegenlese, B11 vermerkt).
> **Tor auf `069ee9f4`:** vitest 2× 344 Dateien / 6310 grün · build ok · SEO 0/0 · size-limit 63,72/65 kB · PII 0 · i18n 86/86 ·
> eslint 0 · CSP self-only · keine neuen Dependencies · Version `0.1.47-beta` im Bundle · neue Texte in den Sprach-Chunks ·
> ESTV-Stichprobe 156/156 (0 Abweichungen). Reviews: auf `803b66aa` ganze App (Sicherheit, a11y) + Diff (swiss-precision,
> qualitaet, copy, rechts, links, ordnung) + `/code-review`; auf `803b66aa..069ee9f4` fünf Diff-Prüfer — **0 🔴**.
> Tests unter hoher Load (28–61, mehrere Sitzungen) teils rot mit `Test timed out in 5000ms.`, belegt in 5 Läufen: wackelig, kein Fehler.
> **Marke** `.maloja/predeploy-ok` gesetzt (im Haupt-Checkout). Wird nach diesem Doku-Merge auf den neuen HEAD nachgezogen,
> nach Beleg, dass nur `.md` dazukam. Protokoll ausserhalb des Repos (Stebler Studios, `DEPLOY-TOR-maloja-2026-10-21.md`).
> **Nächste Schritte:** (optional `/code-review ultra`) → `bash deploy.sh` (Stebler Studios, Do 29.10. oder früher) → live gegen
> `version.json` + Bundle prüfen → erst dann `FEATURES.md` auf `verified-live`.
> **Offen, nicht blockierend:** Mindestlohn-Tests **vor 1.1.2027** auf feste Uhr (sonst Suite rot am Neujahrstag) · Bildungsabzug
> 13'000 an Fedlex nachlesen · rm-Oberfläche: deutsche VD-Texte ohne «(tudestg)»/`lang="de"` · Fokus nach «Ganzen Stand
> ersetzen» fällt auf body · `vr.gutschriftGeteilt`/Beitragsjahre-Hinweis ohne aria-live · Eingabefeld-Rand 1,34:1 ·
> FR/IT/RM-Gegenlese · iPhone-Handtest B4 · Xcode im November (Simulator).

> 🧱 **Nachtrag 21.10.2026, 17:05 — Audit B4 + B5 gemergt, Tor-Vorlauf auf main gelaufen: 0 Blocker. KEINE Freigabe-Marke.**
> *(Überholt durch den Nachtrag 19:45 darüber; bleibt als Beleg.)*
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 16:54): main = `3b29fd78` (21.10. 16:53) · live = `650908a2` (0.1.46-beta) · 10 Commits dazwischen.
> Gemergt durch Claude auf Stebler Studios’ ausdrückliches Wort (21.10., nur diese zwei): **#520** B4 Auto-Save sofort bei `pagehide`/hidden + Höchstwartezeit 30 s (`6c296a36`) ·
> **#522** B5 Rückfrage nach «Leer starten» vor dem Übernehmen (`3b29fd78`). Beide im Browser gegen das alte Verhalten gegengeprüft.
> **Tor auf `3b29fd78`:** vitest 341 Dateien / 6246 grün · build ok · SEO 0/0 · size-limit 63,62/65 kB · PII 0 · i18n 86/86 · CSP self-only ·
> keine neuen Dependencies · neue Texte in allen 5 Sprach-Chunks · ESTV-Stichprobe 156/156 (0 Abweichungen). Diff-Reviews (live..main)
> qualitaet/swiss-precision/copy/a11y/sicherheit: **0 Blocker**. Ganze-App-Reviews nicht wiederholt (Voll-Audit L vom 20./21.10.).
> **Warum keine Marke `.maloja/predeploy-ok`:** die übrigen deploy-blockierenden Audit-Befunde (Sammel-PR B1–B3/B6/B7/B10/B12, B8 #521, B9 #523)
> sind nicht auf main. Tor nach deren Merge auf dem neuen HEAD wiederholen, dann Marke.
> **«Sollte» aus dem Tor:** TPW BL/JU zeigen «Stand 2025», RRB SO 2026/825 nennt BL 0.91 / JU 0.94 (Entscheid Stebler Studios) ·
> Probier-Banner: Fokus nach «Zurück» zurück auf «Übernehmen», Banner-Knöpfe 44 px, `TODO(rm)` an `sandbox.replace*` und `vorbehaltVD2027` ·
> OVAM/EL in VD-/EN-Texten ausschreiben · FR-Interpunktion vereinheitlichen · iPhone-Handtest B4 (Wegwischen innert 5 s) · FR/IT/RM-Gegenlese.

> 🚀 **Nachtrag 19.10.2026, 15:46 — 0.1.46-beta ist LIVE.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 15:42): main = live = `650908a2` (Merge #506, 15:34, durch Stebler Studios).
> Startdatei `index-DonLTkj4.js` = lokaler `dist`. `version.json` `sauber: false` — Ursache: nur die ungetrackte
> `ipv_rechner_28.html` (nicht ausgeliefert, live 404); der ausgelieferte Code ist `650908a2`. Marke `.maloja/predeploy-ok`
> = `650908a2` (13:36:51Z); Tor auf diesem Baum wiederholt: vitest 6160 grün · build · SEO · 63,04/65 kB · PII Exit 0.
> `check-deploy.sh`: 132 Assets erreichbar. Browser (Beispielmodus): Footer `v0.1.46-beta`, Stundenlohn + ZH-IPV ok,
> keine Konsolenfehler. Status je Feature in FEATURES.md (nur Stundenlohn `verified-live`, Rest `deployed`).
> **Danach offen:** die «sollte»-Liste aus `DEPLOY-TOR-maloja-2026-10-19.md` (u. a. Jahres-Riegel Mindestlöhne vor 1.1.2027).

> 🚪 **Nachtrag 19.10.2026, 15:30 — Deploy-Tor für 0.1.46-beta gelaufen: 0 Blocker. NICHT deployt.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 15:06): main = `9b4fa4c7` · live = `c739364d` (0.1.44-beta, 28.09. 15:07) ·
> 383 Commits dazwischen. Danach gemergt: #504 (`01523591`) · #505 (`d99fec2d`, 15:17). **0.1.45-beta war nie live.**
> **Tor (`/maloja-predeploy`) auf dem Baum von `d99fec2d`:** vitest 339 Dateien / 6158 grün · build ok · SEO 0 Fehler ·
> size-limit 63,05/65 kB · PII 0 · keine neuen Dependencies · de-Chunk enthält die neuen Texte · ESTV-Stichprobe 156/156
> (0 Abweichungen) · Ganze-App-Reviews Sicherheit/a11y/Design: 0 Blocker · Diff-Reviews qualitaet/swiss-precision/ordnung/
> copy/rechts/links: 0 Blocker. Die «sollte»-Liste und die Belege stehen im Tor-Protokoll von Stebler Studios (ausserhalb
> des Repos).
> **Vor dem Deploy noch offen:** #506 (dieser PR — Fristtexte, Stunden-aus-Profil-Hinweis, TI/JU-Quelle, Version
> 0.1.46-beta + CHANGELOG) mergen → Tor kurz auf dem neuen HEAD wiederholen → Freigabe-Marke `.maloja/predeploy-ok`
> → (optional `/code-review ultra`) → `bash deploy.sh` (Stebler Studios) → live gegen `version.json` + Bundle prüfen,
> erst dann `FEATURES.md` auf `verified-live`.
> **Nach dem Deploy (aus dem Tor, kein Blocker):** Mindestlöhne ohne Jahres-Riegel (ab 1.1.2027 «Stand 2026») ·
> BVG-Schwelle 2027 beim BSV prüfen · GE/TI/JU «ohne Feiertagszuschlag» an der Quelle prüfen · NAV Hauswirtschaft ·
> rm-Gegenlese (zuerst die drei Mahnbriefe #490) · Eingabefeld-Rand 1,34:1 (a11y, ganze App) · kleine Löschknöpfe
> `KVGLeistungen.jsx` · Fedlex-Anker-Stichproben im Browser · `@capacitor/ios` ≥ 8.4.3 vor jedem iOS-Build.

> 🩺 **Nachtrag 28.09., 11:55 — Vorsorge + Kreditkarte gemergt; LIVE = `1cb36b1f` (0.1.44-beta, gebaut 11:42) enthält die Patientenverfügung.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 11:52): main = `3e1b60d6` · live = `1cb36b1f` · 10 Commits dazwischen · offen: #351 (Entwurf).
> **Gemergt:** #437 Kreditkarte (`2ac40ba6`) · #440 Patientenverfügung in Fragen (`1cb36b1f`) · #443 Vorsorgeauftrag-Vorlage,
> Bestattungswünsche, Testament-Wegweiser, Bestattungs-Hinweis korrigiert (`5a60d4c4`) · #447 Changelog (`3e1b60d6`).
> #445 (Startbündel) **geschlossen** — derselbe Umbau kam mit #433 als `config/kantonPLZ.js`. Startbündel auf main **61,24 / 65 kB**.
> **Belegt:** 4630 Tests grün (lokal, auf dem #443-Stand = main) · CI grün je PR · live `version.json` = `1cb36b1f`, Gegenprobe 404,
> Chunk `Patientenverfuegung-*.js` ausgeliefert. #443 ist **nicht** live.
> 🛑 **Offen:** ärztliche Gegenlese PV-Fragen 3–9 — Entscheid Stebler Studios 28.09.: im Oktober mit den Mails
> (Studio-Repo `FAHRPLAN-oktober-2026.md`, Woche 4). PV ist damit **vor** der Gegenlese live → Entscheid offen, ob
> `#/patientenverfuegung` bis dahin verborgen wird. rm-Texte von #437/#440/#443 provisorisch.

> 🧹 **Nachtrag 28.09., 14:20 — Aufräum-Runde: fünf PRs gemergt, Werkbank leer, NICHT live.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 14:20): main = `382fdb4a` · live = `1cb36b1f` (0.1.44-beta, 11:42) ·
> **34 Commits** dazwischen · offen: #351 Flyer (Entwurf, **Konflikt** mit `main`).
> **Gemergt** (Freigabe Stebler Studios 28.09. ~14:10, «commite, pushe, merge, was du kannst»): #449 Wochenstunden
> (`a1c64fcd`) · #450 Miet-Balken netto (`4e2ff27a`) · #451 Steuer-Karte eigene Angabe (`c51ee75a`) · #452
> Mietzins-Limite unbelegt (`42bb1ee3`) · #453 Haushalts-Einnahmen + `[object Object]`-Fix (`382fdb4a`).
> **Belegt:** CI grün je PR · 4670 Tests grün lokal auf dem #453-Stand (268 Dateien, 14:14) · PII-Scan grün ·
> Startbündel auf `main` **61,11 / 65 kB** (`npm run size`, 14:19).
> **Werkbank:** 12 Worktrees und lokale Zweige der gemergten PRs entfernt; Remote-Zweige stehen noch.
> Zurückgeblieben: `_werkbank/flyer-a5` (#351) und dieser Doku-Zweig.
> 🛑 **Offen:** Deploy (Hand Stebler Studios) — mit ihm gehen #438–#453 zusammen live · ärztliche Gegenlese PV
> (Oktober) · rm-Gegenlese #452 · #351 Flyer-Konflikt auflösen.

> 🚀 **Nachtrag 28.09., 15:11 — LIVE = `c739364d` = `main`. Deploy durch Stebler Studios um 15:07.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 15:11): main = `c739364d` · live = `c739364d` (0.1.44-beta, gebaut 15:07) ·
> **live = main** · offen: #351 (Entwurf). `version.json`: `sauber: true`, Ziel PRODUKTION. Startdatei `index-Cf1Zpfvx.js`.
> `scripts/check-deploy.sh`: **128 Assets erreichbar**, Gegenprobe erfundener Name → **404**.
> **Neu live mit diesem Deploy:** #438 #439 (Vorsorgeauftrag-Hinweis Zivilstandsamt) · #441 #442 Organspende-Zustimmungsregelung ·
> #443 Vorsorgeauftrag-Vorlage, Bestattungswünsche, Testament-Wegweiser · #447 #448 Doku · #449–#453 Finanzübersicht-Durchsicht
> inkl. `[object Object]`-Fix · #454 Doku. Alles, was seit 11:42 in `main` kam.
> ⚠️ **Tag `v0.1.44-beta` zeigt weiter auf `1cb36b1f`** (Deploy 11:42) — `package.json` blieb bei 0.1.44-beta, darum hat
> `deploy.sh` keinen neuen Tag gesetzt. Der Abschnitt `[Unreleased]` im CHANGELOG ist damit **live unter 0.1.44-beta**.
> Beim nächsten Release (0.1.45-beta) Version heben und `[Unreleased]` schliessen; bis dahin gilt: **Tag ≠ Live.**
> **Nicht geprüft:** Browser-Durchklick der neuen Seiten live. Remote-Zweige: 147 gemergte gelöscht (Liste im Stamm), 8 bleiben.

**Stand:** 2026-09-22, 10:25 (`main` = `28006b5` nach **#249** a11y-Labels · **#250** Stand-Doku · **#251** SEO-Fixes + Audit-Blatt · **#253** öffentliche Erklärseiten · **#252** Kern-Text ohne JS · **#254** EL/SKOS-Fachkorrektur · **#255** + **#257** Stand-Doku · **#256** Erklärseiten in fünf Sprachen, **gemergt 21.09. 15:32 UTC** · **#259** Vorname raus, **gemergt 21.09. 16:26 UTC** · **#258** Zeichenschicht + Fokus-Falle, **gemergt 22.09. 07:54 UTC** · **#260** Stand-Doku, **gemergt 22.09. 07:58 UTC** · **#262** Stand-Korrektur, **gemergt 22.09. 10:15 UTC** · **#261** Lebensbaum auf die Finanz-Übersicht, **gemergt 22.09. 08:20 UTC** · **live weiterhin `index-nd0WhuaA.js` = 0.1.39-beta, also VOR diesen dreizehn PRs** · **2696 Tests grün auf `main` gemessen** (140 Dateien), eslint sauber, Startdatei **59,09 kB von 65** · **keine offenen PRs**, unmittelbar vor dem Schreiben geprüft)

> ⚖️ **Nachtrag 27.09., 21:05 — #438 gemergt (`138717e5`), NICHT live. Live bleibt `4197501d` = 0.1.42-beta.**
>
> **Gemessen** (`bash scripts/stand-jetzt.sh`, 21:05): main = `138717e5` · live = `4197501d` · 1 Commit dazwischen · offen: #437 #436 #433 #351 (Entwurf).
> **#438:** Feld-Hinweis `vorsorgeauftrag` sagte «Muss bei der Gemeinde registriert werden» (de/en/fr/it/rm) — falsch nach ZGB 361 Abs. 3
> (Zivilstandsamt, auf Antrag, freiwillig). Korrigiert nach dem Wortlaut von `vorsorgeauftrag.step3Text`; rm mit `TODO(rm)`. Suche über alle
> Sprachen: keine weitere Stelle im Code; dieselbe Aussage in `docs/product/` mitkorrigiert. `kapitelAbdruck.txt`: genau 5 `hint`-Summen.
> **Belegt:** 4502/4502 Tests (7 von 8 Läufen; 1 Lauf mit 1 Fehlschlag, nicht reproduziert, Datei nicht erfasst) · i18n 57/57 · Gap-Scan gleich
> wie vorher · PII sauber · CI grün · Squash-Merge auf Zuruf Stebler Studios.
> **Offen:** Deploy (Stebler Studios) · rm-Gegenlese · Wackel-Test beobachten (bei nächstem Rot Dateinamen festhalten).

> 🏷️ **Nachtrag 27.09., 18:00 — LIVE = `4685c20` = Release 0.1.41-beta (Deploy Stebler Studios 17:45), Tag `v0.1.41-beta` = Live.**
>
> **Belegt:** `version.json` `4685c200…`/`0.1.41-beta`/`sauber: true` (Gegenprobe 404) · `index-BK47DFm2.js` und `de-BW-nfuQ1.js`
> live bytegleich mit dem Build · Tag von `deploy.sh` gesetzt (17:45) · K85: fünf Einstiegsdateien `no-cache`, Assets `immutable`.
> Rauchtest live (Beispiel ohne Code): Basis 3 / Finanzen 7 Abschnitte, Schuldenmanager, Mahnung, 0 Konsolenfehler.
> **Seit `bbde468`:** #429 Stand-Doku · #430 toter Code (MirrorCards −474, ChapterView −96; Startbündel unverändert, Kapitel-Chunk
> −3,1 kB gzip; von/bis-Tests) · #431 Release (CHANGELOG seit 0.1.40 nachgezogen, RAV-Knopf «Erinnerung «Spätester Tag für die
> RAV-Anmeldung»», K48 C4/C5). Vor dem Deploy: 4499 Tests, 64,58/65 kB, Browser 7 Kapitel ohne Fehler.
> **September-Abnahme:** Tor (3) und (5) belegt (Studio-Repo `FAHRPLAN-bis-2026-09-30.md`); Tor (4) braucht ein Telefon.
> 🔑 **Entscheid 27.09.:** Konten ab Oktober (ADR-002 umgekehrt) — K48 C4 rückt nach vorn. Startbündel nur 0,42 kB frei → vor dem Konten-Bau Platz suchen.

> 🚀 **Nachtrag 27.09., 16:44 — LIVE = `bbde468` (0.1.40-beta, Deploy durch Stebler Studios 16:39).**
>
> **Belegt:** `version.json` `commit` = `bbde4685…`, `sauber: true` (Gegenprobe erfundene Datei → 404) · Startdatei
> `index-y8hG_kEV.js` = frischer `main`-Build · Sprach-Chunk `de-B_2_fm0g.js` live **bytegleich** mit dem Build, neue Texte drin
> («Wo jede Forderung steht», «Erinnerung «Zusatzversicherung kündigen»», «… in den Kalender»).
> **Rauchtest live** (Beispiel ohne Code): Kapitel Finanzen → «Einkommen ändern» zeigt «Steuerbares Einkommen» (#427) · `#/mahnung`
> lädt · Schuldenmanager mit Reitern inkl. Abbau-Plan · keine Konsolenfehler.
> **Umfang (21 Commits über `80262b6`):** #407 #409 #410 #408 #414 #421 (Mahnung/Schulden, Gate 1) · #412 #413 #415 #416 #417 #418
> #423 #424 #425 #426 #411 (Seitenrundgang) · #420 #422 (Schulden-Fehler + Dataviz) · #427 #428 (Gate 2).
> **Deploy-Tor 2 auf `37f21a2`:** Mechanik grün (4494 Tests, Lint, Build, SEO 0/0, 64,56/65 kB, PII, CSP, ESTV 156/156 gleich) ·
> 10 Prüfer (Sicherheit/a11y/Gestalt ganze App, übrige auf `3c4706e..HEAD`). **1 🔴** (selbst belegt): Abschnittsliste #425 filterte
> `taxableIncome` aus dem offenen Abschnitt → **#427**. Drei ⚠️ → **#428** (Zusatz-Knopf «Erinnerung» statt «Frist», Notfallkarte
> als `<button>`, Schulden-Balken mit Rappen). Endstand erneut gemessen: 4497 Tests, 64,56/65 kB. Marke = `bbde468`.
> **Geparkt (kein Blocker):** `createDebtPlan` von/bis ohne eigenen Test · `MirrorCards.jsx` zur Hälfte tot seit #425 (nur noch
> `buildLifeSentence`) · tote Kopf-Zweige in `feldElemente`/`feldElementeSek` (`ohneKopf` immer an) · Regel «Bereichsfarbe = Identität,
> Sand = Handlung» nicht im Farbsystem-Blatt · RAV-Knopf «Frist» vs. «Erinnerung» (AVIG 17, Entscheid) · `schuldenCalc` Kommentar
> «einfach» rechnet Zinseszins (Richtwert) · rm: neue Schulden-Texte ohne `TODO(rm)` · iframe `sandbox` Brief-Vorschau.
> **Offen:** #419 durch diesen Nachtrag überholt (schliessen) · #351 Flyer (Probedruck).

> 📬 **Nachtrag 27.09., 13:26 — Mahnung (Entwurfs-PR #408, `feat/mahnung-2026-09-27`), — Stand vor dem Merge (bleibt als Beleg).**
>
> **Stand, gemessen 27.09.2026 13:26** (`bash scripts/stand-jetzt.sh`): main = `6c24111d` (11:03) · live = `80262b6e` · 3 Commits
> zwischen live und main · offen: #408, #411–#418, #351 (alle Entwurf). Die Zeile altert — vor dem Weiterarbeiten neu messen.
>
> **Auf #408 (Zweig-Spitze `5a7810d`):** Ablauf «Mahnung erhalten» (`#/mahnung`, 6 Schritte inkl. Miete OR 257d, Krankenkasse
> KVG 64a, Bussen StGB 35/79a/106, Steuern DBG 2/163–167, Verzugszins-Rechner) · Briefe Mahnung schreiben / Forderung bestreiten
> (inkl. «nur Gebühren») / Ratenzahlung vorschlagen · Schuldenmanager: Mahnstufe je Forderung, Übersicht und Abbau-Plan neu
> gerechnet (Rate aus dem Budget, Zins je Schuld, «reicht nicht»), Betreibungsregister ohne Wertungen, Verlustschein- und
> Steuer-Kasten · Rückwege aus Betreibung/Schuldenmanager/Lebenszustand. **Belegt:** 239 Dateien / 4400 Tests grün, Build ok,
> 62,95 / 65 kB, PII sauber, CI grün; 3 Rechts- und 3 Fachprüfungen ohne Blocker, alle «sollte» eingebaut; Browser-Proben im
> Demo-Modus. Gesetze am Wortlaut (Fedlex-Filestore via SPARQL, 27.09.).
>
> **Entscheide Stebler Studios 27.09.:** Mahnung «beides» (erhalten + selbst mahnen) · Rate aus dem Budget · Mahngebühren-Hinweis
> «in der Regel nicht geschuldet» (K-Tipp 2022, SRF 2025) · Brief «nur Gebühren» nennt die Zahlung der Forderung · Stufenleiste
> «guter Anfang».
>
> **Nächste Runde:** Schulden & Rechnungen gesamthaft + Dataviz (`docs/IDEEN.md` §5, Horizont «Oktober — bauen»). **Achtung:**
> #417 (Geld-Formatierung überall) berührt vermutlich dieselben Dateien — nach dem Merge der einen die andere nachziehen.
> **rm:** Ablauf, Briefe und Schulden-Texte als deutscher Rückfall mit `TODO(rm)`.

> 🚀 **Nachtrag 27.09., 10:20 — Deploy durch Stebler Studios: live = `main` = `80262b6`.**
>
> **Stand, gemessen 27.09.2026 10:14** (`bash scripts/stand-jetzt.sh`): main = `80262b6` (10:11) · live = `80262b6`
> (0.1.40-beta, gebaut 27.09. 10:13) · live = main · offen: #351 (Entwurf). Die Zeile altert — vor dem Weiterarbeiten neu messen.
>
> **Belegt:** Live-`index-zHEb9d7h.js` == frischer Build von `80262b6`; Gegenprobe `index-GIBTESNICHT.js` → 404 ·
> `scripts/check-deploy.sh`: 140 Assets erreichbar · Rauchtest auf malojaplana.ch (Beispielprofil): vier neue Brief-Karten,
> Betreibung → Zustellung 25.09. → «Brief: Rechtsvorschlag erheben» → Datum übernommen, Frist 05.10.2026, Fokus auf dem
> Hinweis, Amtssprache-Satz; QR-Hinweis «Adressbuch» im Notfall-Dossier; keine Konsolenfehler.
>
> **Damit live:** #402 Sicherungs-Knopf · #403 QR-Hinweis + Doku Entscheid-Runde · #404 vier Briefe · #405 Sprung zum Formular ·
> #406 Gate-Korrekturen. **Deploy-Tor** auf `80262b6`: Mechanik (4300 Tests, SEO 0/0, 62,73/65 kB, PII, ESTV 156/156) +
> 8 Prüfer über ganze App bzw. Diff + 2 Nachprüfer, 0 Blocker; Marke `.maloja/predeploy-ok` = `80262b6`.
>
> **Entscheide dieser Sitzung** (Stebler Studios): Entscheid-Runde Oktober vorgezogen (Bauliste §28) · Briefgenerator «jetzt»,
> alle vier Briefe · Todesfall-Karte ohne Gesetzesstelle · Zustelldatum übernehmen · vor dem Deploy Gate-Punkte 1–5 beheben.
>
> **Offen, nächster PR:** Browser-Zurück bringt alte Vorwahl samt Datum · Rechtsvorschlag-Frist an zwei Stellen · `sandbox`
> fürs Vorschau-iframe · px statt `space`-Tokens im Formular · EN-Texte ohne Sie/Du-Objekte · Doku-Zitat
> `briefGenerator.js:234` in `TASK_befund-brief-lohn.md` · `IconKern.jsx:290` · eslint-Fehler `workflowsGepinnt.test.js:28`.
> **rm:** 645+ Markierungen, Arbeitsliste ausserhalb des Repos. **Tag:** `v0.1.40-beta` steht weiter nicht auf dem Live-Stand — Tag nur auf Wort.

> 🚀 **Nachtrag 25.09., 23:15 — Deploy durch Stebler Studios: live = `main` = `cb37254`.**
>
> **Stand, gemessen 25.09.2026 23:15** (`bash scripts/stand-jetzt.sh`): main = `cb37254` (23:04) · live = `cb37254`
> (0.1.40-beta, gebaut 25.09. 23:09, `version.json` `sauber: true`) · live = main · offen: #351 (Entwurf).
> Die Zeile altert — vor dem Weiterarbeiten neu messen.
>
> **Belegt:** Live-`index-DK_NVU1m.js` == frischer Build von `cb37254` (Build von `bd18793` ergibt einen anderen Hash —
> #399 und #396 sind mit drin) · `scripts/check-deploy.sh`: 132 Assets erreichbar · Rauchtest im Browser auf
> malojaplana.ch, Beispiel-Profil (63 %): Berg ohne eines der neun Bilder, 6 Wegstücke golden, Kreise 7/7 und 63 %,
> keine Konsolenfehler.
>
> **Damit live** (vorher gemergt, nicht live): u. a. #388 13. Monatslohn + Mietzins · #389 Sozialhilfe eine Wahrheit ·
> #392 IDEEN: Briefgenerator → Oktober entscheiden · #398 Berg-Bilder bis zum Oktober-Entscheid aus (`BERG_BILDER = false`) ·
> #399 Kann-Punkte #388 · #396 Actions gepinnt / Service Worker. FEATURES.md: #388/#389 → `verified-live`, Zeile #398 neu.
>
> **Entscheide dieser Sitzung** (Stebler Studios): Gamification bis Oktober **nur** die neun Berg-Bilder aus — Lebensbaum,
> Obstgarten, Gepäck, Instrumente und goldener Weg bleiben · Pastille «abgeschlossen» bleibt wie gebaut (erst ab dem ersten
> Kapitel auf 100 %, keine «0/7»; beide Varianten im Browser verglichen) · `docs/IDEEN.md` bis Oktober nicht anfassen.

> 🧮 **Nachtrag 25.09., 22:45 — Sitzung «IPV 13. Monatslohn»: eine Regel für den 13. Monatslohn, Mietzinsbeiträge gegen die Quellen 2026 (#388), gemergt auf ausdrückliches Wort von Stebler Studios («und dann bitte noch mergen»), Squash.**
>
> **Stand, gemessen 25.09.2026 22:43** (`bash scripts/stand-jetzt.sh`): main = `1b1a307` (22:43) · live = `bb9448c`
> (0.1.40-beta, gebaut 25.09. 19:06) · 11 Commits dazwischen · offen: #396, #351 (Entwürfe).
> **#388 ist NICHT live.** Die Zeile altert — vor dem Weiterarbeiten neu messen.
>
> | Was | Wo |
> |---|---|
> | 13. Monatslohn als **eine** Regel (`dreizehnterStatus`, `hauptlohnMonate`): Steuer, EO/AHV/BVG-Vorbefüllung, IPV (5 Kantonsmodule + Muster-Kantone + Pegel), Schnellcheck | `src/utils/dreizehnter.js` |
> | IPV-Annahmen sichtbar: `ohneDreizehnten` (Frage offen → ×12), `partnerOhneDreizehnten` — Rechner, Finanzübersicht (Kachel + Export), Dossier (PDF + JSON-Kennung) | `cantonalData.js`, `PremiumSubsidy.jsx`, `FinanzUebersicht.jsx`, `dossierGenerator.js` |
> | Schutzschild: BVG-Schwelle mit ×13, `bvgUnklar` bei Netto unter der Schwelle oder offenem 13. | `data/schutzschild.js` |
> | Mietzinsbeiträge: Haushaltseinkommen (Nebenerwerb, Partner bei Ehe; sonst Hinweis mit Zahl) · BL ohne feste Grenze (MBG § 6/§ 10) · GE 1'000/Zimmer (RGL Art. 24 Abs. 2) · BS Grenze = Grundeinkommen + 36'000 (Merkblatt 01.2026 Ziff. 13, +4'000 ab 6. Person nach MBVO Anhang 1), 18–24 mit Frage «Erstausbildung?», 25+ raus · ZG Frage «WFG-Wohnung?», volljährige Kinder als Erwachsene, Hinweis Mietbelastung · Datenstand 2026 | `data/mietzinsbeitraege.js`, `MietzinsOrientierung.jsx` |
> | Wiedervorlage 13. AHV-Rente vor IPV-Anspruchsjahr 2027 | `docs/IDEEN.md` (Winter) |
>
> **Belegt:** `ipvDreizehnter.test.js` (64 Regeln, u. a. «ja» mit m ≡ «nein» mit m × 13/12 in allen fünf Kantonsmodulen) + `schutzschild.test.js`; Mutationsproben je Schritt rot. Auf dem mit `main` zusammengeführten Stand **4198 Tests grün**, Build ok, Startbündel **63,15 / 65 kB**, CI grün. swiss-precision-pruefer: mehrere Quellenprüfungen (BS/BL/GE/ZG mit Wortlaut, SoHaG/SoHaV/MBVO) + Abschlussprüfung ohne Blocker (7 «sollte» eingearbeitet); qualitaets-pruefer ohne Blocker.
>
> **Offen:**
> 1. **Deploy** (Stebler Studios) → danach live prüfen: IPV-Rechner, Mietzins BS/ZG, Schutzschild, Dossier.
> 2. **rm:** 25+ neue Texte `TODO(rm)` — Liste an Stebler Studios übergeben.
> 3. Einkommensbasis Mietzins: BS/ZG messen massgebendes/steuerbares Einkommen, die App den Lohn (Hinweis steht).
> 4. «Kann» aus der Abschlussprüfung: Schnellcheck-Jahreseinkommen ohne Neben-/Partnereinkommen, BVG `>=` vs. «mehr als», BS Referenzalter nicht geprüft, Kinder ohne Alter.
> 5. Wiedervorlage 13. AHV-Rente vor 2027.

> 🧮 **Nachtrag 25.09., 20:55 — Sitzung «Sozialhilfe eine Wahrheit»: Schnellrechnung und SKOS-Rechner teilen einen Kern (#389), gemergt auf ausdrückliches Wort von Stebler Studios («gerne mergen»), Squash.**
>
> **Stand, gemessen 25.09.2026 20:53** (`bash scripts/stand-jetzt.sh`): main = `1dc1f69` (20:53) · live = `bb9448c`
> (0.1.40-beta, gebaut 25.09. 19:06) · 5 Commits dazwischen · offen: #388, #351 (Entwürfe). **#389 ist NICHT live.**
> Die Zeile altert — vor dem Weiterarbeiten neu messen.
>
> | Was | Wo |
> |---|---|
> | Ein Kern für Bedarf ↔ Einkommen: `sozialhilfeBilanz`, `einkommensfreibetrag`, `istErwerbstaetig` (ohne Importe, `cantonalData.js` liegt im Startbündel) | `src/data/sozialhilfeKern.js` |
> | Erwerbsunkosten (**SKOS-RL C.6.3**, nicht C.6.1) im Bedarf — Feld im Rechner; Profil hat keins → Hinweis in der Schnellrechnung | `SozialhilfeRechner.jsx`, `SozialhilfeView.jsx` |
> | Eintritt vorsichtig **ohne** Einkommensfreibetrag (**D.2**, nicht C.6.2); belegt: **ZH** ohne (Handbuch 6.2.05, Stand 1.3.2024), **BS** 200 Fr. Abzug (URL WSU 2026 Ziff. 4.3); sonst Flag `efbEntscheidet` («möglich, Kanton entscheidet») | Kern |
> | Betrag bei Anspruch mit EFB = **⅓ Lohn, max 400** (Regel BS = SKOS-Untergrenze), nie über dem Lohn; ersetzt die unbelegte Formel 400 + 33 %/max 700 | Kern, `sozialhilfeRechner.js` |
> | Behörden-Dossier: EFB-Zeile + Vorbehalte (`notes` je Abschnitt, neu), JSON mit `efb`/`efbEntscheidet` · Pegel mit angerechnetem Einkommen | `dossierGenerator.js`, `BehoerdenDossier.jsx`, `data/pegel.js` |
> | Quellen im Wortlaut gelesen: SKOS-RL Fassung 1.1.2021 + Synopse 2. Etappe (C.6.3/D.2 per 1.1.2026 unverändert) | Kopf von `sozialhilfeKern.js` |
>
> **Belegt:** 18 Regel-Tests `sozialhilfeKern.test.js` (Gleichheit über 26 Kantone, ZH/BS, EFB ≤ Lohn, Dossier, Pegel); Mutationsprobe 7 rot auf altem Code, 13 rot auf dem Stand vor der Prüfer-Runde. Auf dem mit `main` zusammengeführten Stand **4116 Tests grün**, Build ok, Startbündel **62,22 / 65 kB**, CI grün. swiss-precision- und rechts-pruefer: je 3 Blocker gefunden, alle eingearbeitet. Vorschau (Beispiel ZH): 2400 → 461 Fr. mit «geschätzt», 2600 → kein Anspruch ohne Vorbehalt.
>
> **Offen:**
> 1. **Deploy** (Stebler Studios) → danach live prüfen: Sozialhilfe-Seite + Rechner + Dossier.
> 2. **Netto/Brutto:** Schnellrechnung prüft `incomeType` nicht; der Schnellcheck fragt sogar «brutto» ab — wirkt jetzt auch auf den EFB (unter 1200 Fr.).
> 3. **«Möglich» in Listen:** Leistungsliste/Schnellcheck/Instrumente zeigen bei `efbEntscheidet` nichts — Entscheid offen.
> 4. Nicht abgebildet: Lernende (D.2 Erl. b), 13. Monatslohn beim EFB (BS zählt ihn), EFB über 400 nur mit belegten Kantonswerten. RM-Texte `TODO(rm)`.

> 🏔️ **Nachtrag 25.09., 16:15 — Sitzung «Maloja Dashboard Berge Variante»: Dashboard-Berge als gemalte Malojapass-Landschaft (#365), gemergt auf ausdrückliches Wort von Stebler Studios («jetzt darfst du mergen») und LIVE.**
>
> **Stand, gemessen 25.09.2026 16:10** (`bash scripts/stand-jetzt.sh`): main = `63c6f80` (15:33) · live = `3ec7515`
> (0.1.40-beta, gebaut 25.09. 15:00, `sauber: true`) = genau der Merge von #365 · 5 Commits dazwischen (#370 #372 #373
> #369 #371) · offen: #375, #374, #351 (Entwürfe). Die Zeile altert — vor dem Weiterarbeiten neu messen.
>
> **Live belegt (curl 16:12):** das ausgelieferte Bündel `index-Cds39Suk.js` verweist auf `landschaft-DFaLDuw5.webp`,
> die Datei antwortet 200 mit **89 042 Bytes** (= die Datei im Repo); erfundener Name → 404. **Nicht** im Browser auf der
> Live-Seite angesehen (Aufruf in dieser Sitzung verweigert) → FEATURES steht auf `deployed`, nicht `verified-live`.
>
> | Was | Wo |
> |---|---|
> | Landschaft: eigene Malojapass-Fotos → Codex-Illustration → WebP 1482 × 1062, 87 KB (alle Details; die vereinfachte SVG verlor sie) | `src/assets/berge/landschaft.webp`, Herkunft `_QUELLE.md` |
> | Bild bleibt im **Dunkelmodus hell**; Stationen/Etiketten tragen immer die helle Palette (Farbenblind-Modus gilt weiter) | `bildPalette()` |
> | Route nach Vorgabe Stebler Studios: Basis links → Wohnen (Mittelstreifen) → hinter den Tannen → Finanzen (U-Kurve) → Versicherungen (zwischen den Tannen) → obere Strasse zurück, an der Basis verdeckt → Ausbildung → Behörden (im S) → unter der oberen Strasse durch → Notfall (rechte Strasse) | `STATIONEN`, `WEGSTUECKE` |
> | Stationen in Kapitelfarbe, Zeichen auf ≥ 3:1 abgedunkelt; Etikett-Seiten errechnet (keine Überschneidung breit 656–736, schmal 296–496 px) | `BergLandschaft.jsx` |
> | Jede Vorgabe als Test, jeder per Mutationsprobe rot gesehen | `bergLandschaft.test.js` |
>
> **Nachtrag 17:06** (`stand-jetzt.sh`): **#374 «Berg-Hero» gemergt** 17:04 → main = `5b4ae89` (randlos, Titel im
> Himmel, Kreise, farbige Stationen; darin auch das senkrechte Stück Behörden → Busch, `5aa9a88`, Behörden-Etikett «links»
> mit Ausweichen). **Nicht deployt** — live weiter `3ec7515`, 6 Commits dazwischen. ⚠️ **Hauptbündel 64,69 von 65 kB**
> (Probe-Merge der #374-Sitzung): nur noch ~0,3 kB Luft für weitere Dashboard-Änderungen.
>
> **Offen:**
> 1. ~~Folge-PR #374~~ **erledigt 17:04** (siehe oben). Ursprünglich: #374 «Berg-Hero» (andere Sitzung) baut `BergLandschaft.jsx` weiter (randlos, Titel im Himmel). Dort
>    einzubauen: Wunsch von Stebler Studios **«senkrechtes Stück von Behörden das S hinunter bis zum Busch»** (`WEGSTUECKE[5]`) — Daten
>    übergeben, auf `4450726` geprüft 3988/3988. ⚠️ Das Behörden-Etikett «unten» deckt dieses Stück; die Seite muss #374
>    im Layout lösen. (Ein zuerst falsch verstandenes waagrechtes Stück kam als `040fc30` rein und ist per `4450726` zurück.)
> 2. **Live im Browser ansehen** (Stebler Studios): Berge hell/dunkel/Handy auf malojaplana.ch → dann FEATURES auf `verified-live`.
> 3. Etiketten nur für **Deutsch** auf Überschneidung geprüft — fr/it haben längere Kapitelnamen.
> 4. Leerer Rest-Ordner `_werkbank/berge-landschaft` (nur `.vite`-Cache, 8 KB) — Löschen wurde der Sitzung verweigert.

> 🧾 **Nachtrag 25.09., 12:40 — Sitzung «Deployment follow-up» (24.09. 18:50 bis 25.09.): Deploy 0.1.40 belegt, K123/K124/K125 vorgezogen und gebaut. Alle Merges auf ausdrückliches Wort von Stebler Studios («sauber mergen»), je Squash, vorher gegen das aktuelle `main` getestet.**
>
> **Stand, gemessen 25.09.2026 12:35** (`bash scripts/stand-jetzt.sh`): main = `cbb6447` · live = `0a80d71`
> (0.1.40-beta, gebaut 25.09. 11:47, **`sauber: true`**) · 5 Commits dazwischen · offen: #361, #351 (Entwürfe
> anderer Sitzungen). Die Zeile altert — vor dem Weiterarbeiten neu messen.
>
> | PR | Was | Wirkung |
> |---|---|---|
> | #328 | statische Seiten: `apple-touch-icon.png` wie die App | live |
> | #329 | Stand-Nachtrag Deploy 24.09. | Doku |
> | #330 | Rundgang-«×» 44 × 44 (vorher 28; Regel ist ≥ 24, «wo es geht 44» — Verbesserung, kein Fehler) | live |
> | #331 | HRegV Art. 38/117 gelesen, F0 verweist | Doku |
> | #333 · #338 | **K125**: Kinderabzug im Konkubinat, alle 26 Kantone im Rohtext; ZH, LU, AI, NW, SH, SO, TI, VS ohne Kantonszahl (teilen hälftig, Zahl wäre zu tief); FR/GE behalten sie (Einverdiener-Ausnahme amtlich) | live |
> | #334 · #343 | **K123**: AHV-Nummer stand live in drei QR, obwohl die Bauliste das Gegenteil sagte → Option B: Notfall-/Organspende-QR ohne, KK-Karte mit Kästchen (Standard aus) | live seit 25.09. 11:47 |
> | #335 | **K124**: rm-Anrede-Schuld 299 → 25 (`TODO(rm)`, provisorisch) | live |
> | #359 | K123 **Wiedervorlage Oktober** (Entscheid Stebler Studios 25.09.) | Doku |
>
> **Offen:**
> 1. **K123 im Oktober nochmals besprechen** — Erinnerung als geplante Aufgabe am 1.10. 09:00
>    (`maloja-k123-wiedervorlage-oktober`, nur lesen, bereitet eine Gesprächsvorlage vor).
> 2. **Handtests** (Stebler Studios): QR am Telefon scannen — Notfall, Organspende, KK-Karte ohne/mit
>    Häkchen (der Inhalt der gezeichneten Codes ist nicht maschinell geprüft) · Notfall-QR mit Kamera (K121) ·
>    Rundgang am iPhone · Testerin fragen, ob «Mit ‹…› beginnen» ihr «und jetzt?» beantwortet.
> 3. **K124-Rest:** 25 rm-Verbformen offen; `gepaeck.intro` steht in rm auf Französisch · rm-Gegenlese allgemein.
> 4. **K125-Rest:** NE (Wahlrecht, Quelle 2016) und AR (Kann-Vorschrift) zeigen eine Zahl, im Quellenblatt als
>    unsicher — in der App unsichtbar. Bund: FR-Merkblatt wendet die Einverdiener-Ausnahme evtl. auch bei der
>    DBSt an (nicht belegt); die Annahme «gleich hoch oder höher» bleibt richtig.
> 5. **Nebenbefund:** `docs/legal/dsfa-kurzfassung.md` nennt DSG Art. 5 Bst. c **Ziff. 4** für soziale Hilfe —
>    laut Fedlex **Ziff. 6** (Ziff. 4 = biometrische Daten). Nicht behoben.
> 6. Remote-Zweig `fix/k123-ahv-nur-auf-wunsch` (gemergt) steht noch — Löschen nur auf Zuruf.
>
> **Ausserhalb dieses Repos** (stebler-studios, lokal committet, nicht gepusht/deployt): Studio-Impressum
> Handelsregister-Satz mit OR Art. 936 / HRegV Art. 38 belegt (`a1eb288`) · Fragen Juristin 3a geschärft,
> aufgehobener Art. 36 HRegV korrigiert (`21c0b55`). Neu für den Adress-Entscheid: HRegV Art. 117 Abs. 2 —
> das Rechtsdomizil kann eine **c/o-Adresse** sein.

> ✅ **Nachtrag 25.09., 11:50 — DEPLOYT: live = `main` = `0a80d71` (0.1.40-beta), live gegengeprüft.**
>
> **Stand, gemessen 25.09.2026 11:48** (`bash scripts/stand-jetzt.sh`): main = `0a80d71` · live = `0a80d71`
> (gebaut 11:47, `version.json` `sauber: true`) · **live = main** · offen nur #351 (Flyer, Entwurf).
> **Beleg:** Live-Startdatei `index-CWn0DZjG.js` = frischer `main`-Build; Sprachdatei `de-oT6wlmCW.js` 200,
> erfundener Name 404. Deploy durch Stebler Studios nach Predeploy-Gate (Marke `0a80d71`).
>
> **Mit diesem Deploy live** (74 + 5 Commits über dem alten Live-Stand `d47dc32`): #340 #342 #349 #352 (Links,
> Fristen ab Ereignis, 34 Abläufe) · #355 Reste · #357 Einkommensart · #343 **AHV-Nummer im QR nur auf Wunsch**
> · #345 O3 · #347 ALV/Trennung · #350 EO 98 Taggelder · #354 Herzensempfehlungen · #356 .htaccess-Abschrift.
>
> **Rauchtest live (Browser, Demo «Ohne Code»):** #/zuzug Einreise 20.09.2026 → Gemeinde 04.10.2026,
> Führerausweis 19.09.2027 ✓ · #/ergaenzungsleistungen Verfügung 10.09.2026 → 10.03.2027, neuer Satz ✓ ·
> #/dienst, #/wohnunggekuendigt ✓ · EO-Menü ohne «Dienst» ✓ · ALV/EO/Vorsorge/Sozialhilfe ohne Einkommensart:
> leer + Hinweis ✓ · Suche «Heirat» ✓. Notfall-QR ohne AHV nur per Test belegt, nicht live gescannt.
>
> ⚠️ **Live aufgefallen:** das Demo-Profil (`src/config/demoData.js:35`) hat `monthlyIncome` ohne `incomeType` —
> die Demo zeigt darum in vier Rechnern leere Felder mit Hinweis. Offene ⚠️ aus dem Gate:
> `PRUEFUNG-links-ablaeufe-2026-09-24.md` (ausserhalb des Repos), Teil 8.

> ✅ **Nachtrag 25.09., 02:30 — Links, Quellen, Abläufe: vier gestapelte PRs gemergt, jeder auf ausdrückliches Wort von Stebler Studios («merge sauber»). Nicht deployt.**
>
> **Stand, gemessen 25.09.2026 02:29** (`bash scripts/stand-jetzt.sh`): `main` = `0e1edee` · live = `d47dc32`
> (0.1.40-beta) · **36 Commits** zwischen live und main · offene PRs (alle Entwurf, fremde Sitzungen):
> #351 · #350 · #347 · #346 · #345 · #343 · #337.
>
> **Gemergt, der Reihe nach** (Merge-Commits, CI auf `main` nach jedem grün):
> - **#340** `20119ff` — Links geprüft (340 + 15 Adressen), KVG-Art.-7-ELI korrigiert, AHV/Priminfo/Opferhilfe
>   je Sprache, Mieterverband «schlichtet nicht»; `ABLAEUFE`-Register (Dashboard + Suche aus einer Liste —
>   18 von 19 Abläufen waren unfindbar); Quellen-Zeile in jedem Ablauf; RAV-Spätestens-Termin.
> - **#342** `f5986e6` — **Fristen ab dem Ereignis statt ab heute** (10 Knöpfe; `EreignisFrist`,
>   `utils/fristen.js` nach OR 77, «nie später als das Gesetz») + 13 Textkorrekturen am Gesetzeswortlaut.
> - **#349** `131d300` — 5 neue Abläufe (Neu in der Schweiz, Einbürgerung, Quellensteuer, Wohnung gekündigt,
>   Ausgesteuert), Gepäck vollständig (Wächter), 15 belegte Korrekturen — 🔴 **112 «ohne SIM» war falsch**,
>   🔴 **Asyl 5 Arbeitstage fehlten**; KVG 30.11. Werktag davor.
> - **#352** `0e1edee` — 10 weitere Abläufe (**34** insgesamt): Vorsorgeauftrag & Patientenverfügung, EL
>   beantragen, Zusammenziehen, Adoption, Wegzug, Pass/ID, Betreibungsauszug, Lehre, 18 werden, Dienst;
>   🔴 Patientenverfügung «handschriftlich» falsch (ZGB 371), 🔴 Ausweis «5 Jahre» falsch (VAwG 5); EL-Verweise
>   auf den EL-Ablauf (ELG 21 VI); Verbände-Gruppe statt «Ombudsstellen» für Mieterverband/Konsumentenschutz.
>
> **Belegt:** CI `build` grün auf jedem der vier Merge-Commits · lokal 207 Dateien / 3807 Tests · Build ·
> size-limit 61,09 / 65 kB · PII-Scan vor jedem Push · alle neuen Abläufe im Browser (Demo-Modus) geöffnet.
>
> **Nicht erledigt / offen:** Deploy (Stebler Studios) · rm-Fassungen aller `TODO(rm)` · EO-Betreuung
> 98 Taggelder liegt als **#350** (fremde Sitzung) · Wiedervorlagen **VAwG 01.11.2026**, **BVV 3 Art. 2
> 01.06.2027**, **EOG 01.07.2027**. Vollständiger Prüfbericht mit allen Befunden und Belegen:
> `~/Claude/Projects/maloja plana/PRUEFUNG-links-ablaeufe-2026-09-24.md` (ausserhalb des Repos).

> ✅ **Nachtrag 24.09., 19:15 — 0.1.40-beta ist live. Deploy durch Stebler Studios, 18:48.**
>
> **Stand, gemessen 24.09.2026 19:06** (`bash scripts/stand-jetzt.sh`): `main` = `d47dc32` (#327) ·
> live = `d47dc32` (0.1.40-beta) · **live = main** · offene PRs: keine · Tag `v0.1.40-beta` auf
> `d47dc32` (origin). Erster Deploy mit `version.json` — das Skript kennt den Live-Commit jetzt.
>
> **Belegt, nicht behauptet:**
> - Live `index-wvBX25xP.js` ist **byte-gleich** mit dem lokalen Build (`cmp`), und ein
>   **sauberer Nachbau** von `d47dc32` in einem frischen Worktree ergibt denselben Hash.
> - `version.json` meldet `"sauber": false`. Ursache: eine **ungetrackte** `launch.json` im
>   Repo-Stamm (Kopie von `.claude/launch.json`, byte-gleich, 24.09. 14:46). Sie geht nicht in den
>   Build — der saubere Nachbau belegt das. **Falscher Alarm, aber richtig gemeldet:** die Prüfung
>   in `deploy.sh` zählt jede ungetrackte Datei, weil eine ungetrackte Datei in `public/` sehr wohl
>   mitginge.
> - Lizenztexte live: alle 8 unter `/licenses/` → 200, erfundener Name → 404.
> - Rauchtest: Beta-Tor lädt mit neuer Bildmarke, keine Konsolenfehler.
>
> **Damit live** (war seit dem 22.09. alles gemergt, nicht live): K116–K121, UI/UX-Runde (#272,
> #296), Markenpaket (#289), Rundgang endet beim ersten Schritt (#321), Release #324 (u. a. **K122
> erledigt**), Altbestand-Verfügung gedeckelt (#327).
>
> ### Offen nach dem Deploy
> 1. **Handprüfungen, jetzt möglich:** Notfall-QR mit echter Kamera (K121) · Rundgang am iPhone ·
>    Rückmeldung an die Testerin, ob «Mit ‹…› beginnen» ihr «ok und jetzt…?» beantwortet.
> 2. **#328** (Entwurf): statische Seiten auf `apple-touch-icon.png` — wirkt erst mit dem nächsten Deploy.
> 3. Rundgang im Hell-Modus ansehen, fr/it gegenlesen · Claim-Entscheid Marke · K123–K125 (Oktober).

> 🚀 **Nachtrag 24.09., ~15:30 — Release-PR 0.1.40-beta als Entwurf (#324), Befunde des Deploy-Gates behoben. Nicht gemergt, nicht deployt, kein Tag.**
>
> **Stand beim Schreiben:** `main` = `c2acdab` (#321). Zweig `release/0.1.40-beta-gate` mit `main`
> gemergt. **3252 Tests grün** (180 Dateien, zweimal), Lint 0 Fehler, Build ok, SEO 0/0, Startdatei
> **56,44 kB** (main 56,31), PII-Scan grün, ESTV-Stichprobe 156/156 (Exit 0). Die Stand-Zeile
> **vor dem Weiterarbeiten messen** (`bash scripts/stand-jetzt.sh`) — sie altert mit jedem Merge.
>
> **Was #324 bringt (wenn gemergt):** Version `0.1.40-beta`, CHANGELOG gegen `git log` nachgezogen ·
> rm-Notfallpass in Sie/Du, Anrede-Test prüft rm (Altbestand 299 als Schuld-Liste, K124) ·
> Konkubinat mit Kindern: Annahme «ganzer Kinderabzug» sichtbar (KS 30 Ziff. 14.8.1 gelesen; kantonal
> K125 offen) · LU-Vorbehalt am Wortlaut (K122 erledigt) · Budget LU ohne IPV nach der Frist ·
> Impressum «nur Tatsachen» · a11y (radiogroup, aria-controls, 44-px-Tippflächen) · Fehlerschirm-Token ·
> Doku (Datenschutz, Verzeichnis + E-Mail-Tätigkeit, Lizenzen, K48 F0, Bau-Liste K62/K117/K118/K123).
>
> ### 🛑 Offen nach #324
> 1. **Mergen** (Stebler Studios), dann **Deploy**, dann erst der **Tag `v0.1.40-beta`**.
> 2. **Studio-Impressum** (`stebler-studios/website/impressum.html`) auf denselben Satz bringen —
>    liegt ausserhalb dieses Repos, der Kommentar in `seiten-inhalt.mjs` verlangt Gleichlauf.
> 3. **rm-Gegenlese** der neuen Sie-Fassungen (alle mit `TODO(rm)` markiert).
> 4. **K123** AHV-Nummer/Kontaktkarte im QR (Oktober) · **K124** rm-Altbestand · **K125** kantonale
>    Aufteilung des Kinderabzugs · K121 Handprüfungen bleiben.
> 5. Der alte Zweig `release/0.1.40-beta` (22.09., `4614ff4`, nie als PR) liegt noch auf origin —
>    Löschen nur auf Zuruf.

> ✅ **Nachtrag 24.09., 15:20 — Tester-Rückmeldung «ok und jetzt…?»: der Rundgang endet beim ersten Schritt. #321 gemergt auf ausdrückliches Wort von Stebler Studios («sauber mergen»).**
>
> **Stand, gemessen 24.09.2026 15:20** (`bash scripts/stand-jetzt.sh`): `main` = `c2acdab` (15:20) ·
> live = `index-8FolD38L.js`, Commit unbekannt · Abstand nicht messbar · offen: #313 (Entwurf,
> fremde Sitzung). Auf dem Zweig nach Einmischen von `main` (#322): **3228 Tests grün**
> (176 Dateien) · eslint sauber · Startdatei **56,31 kB** von 65 · PII-Scan grün · CI grün.
>
> **Befund:** Der nächste Schritt stand längst auf der Übersicht («Was ist jetzt dran?»), aber
> Einführungs-Ende (drei Text-Tipps, kein Knopf) und Rundgang (Berge · Ansprüche · Datenschutz)
> endeten beide auf «Los geht's», **ohne ihn zu zeigen**. Das Werkzeug war gebaut, der Weg dahin nicht.
>
> | PR | was | Beleg |
> |---|---|---|
> | **#321** | Rundgang: neue letzte Station «Hier fangen Sie an» (Spotlight auf `data-tour="naechster-schritt"`), letzter Knopf «Mit «‹Feld›» beginnen» in voller Breite, öffnet das Kapitel; ohne offenen Schritt bleibt «Fertig» · Einführungs-Ende: ein Satz statt drei Tipps · `naechsterSchritt()` in `utils/vollstaendigkeit.js` als **eine Quelle** für Übersicht und Rundgang · 5 Sprachen | `einfuehrungErsterSchritt.test.js`, 2 Mutationen rot · Browser Desktop + 375 px durchgeklickt: Knopf öffnet «Persönliche Basis», `or5_tour_done=true`; **auf dem Handy geht der Rundgang nach der Einführung auf** (vorher offene Frage) |
>
> **Bewusst so:** «Überspringen» bleibt neutral (schliesst, landet auf der Übersicht, wo der Block
> sichtbar ist) — wer überspringt, wollte keine Führung. Änderbar, falls Tester es anders erleben.
>
> ### 🛑 Offen
> 1. **Nicht live** — hängt am selben Deploy wie alles seit dem 22.09. (Stebler Studios).
> 2. **Ungeprüft:** echtes iPhone + VoiceOver · Rundgang im **Hell**-Modus (nur Dunkel angesehen) ·
>    fr/it-Wortlaut gegenlesen, rm provisorisch.
> 3. **Rückmeldung an die Testerin** nach dem Deploy: ob «Mit «Nachname» beginnen» ihr «ok und jetzt…?» beantwortet.
>
> 🛑 **Stolperstein, dritte Ausprägung:** Die Startdatei für Browser-Server ist
> **`~/Claude/.claude/launch.json`** (Startordner der Sitzung), nicht die im Repo und nicht
> `~/Claude/Projects/.claude/`. Eintrag für den Worktree dort ergänzen, nach der Probe wieder entfernen.

> ✅ **Nachtrag 24.09., 14:40 — Fremd-Audit gegengelegt, K116 gebaut, Vorab-Prüfung vor dem Deploy, K117–K121. Neun PRs gemergt, jeder auf ausdrückliches Wort von Stebler Studios («sauber mergen»).**
>
> **Stand, gemessen 24.09.2026 14:40** (`bash scripts/stand-jetzt.sh`): `main` = `0049b68` (14:39) ·
> live = `index-8FolD38L.js`, Commit unbekannt · Abstand nicht messbar · offen: #313 (Entwurf,
> fremde Sitzung). Auf `0049b68`: **3214 Tests grün** (175 Dateien) · Startdatei **60,23 kB**
> (Deckel 65; die Luft kam aus #308/#317 anderer Sitzungen).
>
> ### Was gemergt ist (alle Squash, jeder PR vorher gegen das bewegte `main` nachgetestet)
> | PR | was | Beleg |
> |---|---|---|
> | **#292** | Bauliste §26: ChatGPT-Audit (MP-001–159) gegen `main` gelegt — das meiste erledigt oder geführt; **neu nur K116**. Regel: Fremd-Audits nur aus `git archive`, nie als Ordner-ZIP | Konflikt mit #285 von Hand gelöst, beide Abschnitte behalten |
> | **#303** | **K116 · zwei offene Tabs überschreiben einander nicht mehr still.** `storage`-Ereignis auf `or5_data`/`or5_docs` → dieser Tab schreibt nicht mehr, ruhige Meldung «… Seite neu laden» | **vorher im Browser erprobt** (Nachname aus Tab B verschwand), nachher dasselbe mit Schutz; `zweiTabs.test.js`, 2 Mutationen rot |
> | **#304** | Bauliste: K116-Nachtrag | nur Doku |
> | **#307** | Vorab-Prüfung: **LU-Anmeldestelle** (kantonale Ausgleichskasse statt AHV-Zweigstelle) · **KK-QR** «nicht verschlüsselt» statt «nur diese App liest ihn» · **Notfall-vCard** trägt «Telefon Notfall: …» wieder in der Notiz | `vorabPruefung2409.test.js`, 3 Mutationen rot |
> | **#309** | Bauliste §27: Vorab-Prüfung festgehalten, K117–K121 | nur Doku |
> | **#312** | **K117** Konkubinat mit Kindern ohne Partnerangabe → keine Kantonszahl (vorher CHF 2'211 aus «ledig») · **K118** ohne Kanton «Beim Kanton prüfen» statt «Nicht berechtigt» | beides im Browser nachgesehen; 3 Mutationen rot |
> | **#314** | **K119** Melde-Entwurf maskiert Zitate und Ziffernfolgen (V8 zitiert Eingaben in JSON-Fehlern) | echte V8-Meldungen im Test, 2 Mutationen rot |
> | **#318** | **K120** SRL 866 § 8a/§ 21 selbst gelesen (Gegenprobe 404) und eingetragen; Datenschutzberater nur auf Art. 10 Abs. 1 DSG; Marke «keine aktive Marke» statt «frei»; **neu K122** | nur Doku + Kommentar |
> | **#319** | **K121** ESTV-Stichprobe: **156/156, 0 Abweichungen, Exit 0**, auch TI | Gegenprobe gescheitert wie erwartet |
>
> ### Vorab-Prüfung vor dem Deploy (auf `1e111d5`, 41 PRs #264–#304)
> swiss-precision-, rechts- und sicherheits-pruefer + Tests/Build/Grösse/PII/`npm audit`:
> **kein Deploy-Blocker.** LU-Formel am amtlichen WAS-Beispiel nachgerechnet (457.20/Monat),
> Säule 3a korrekt, keine neuen Datenabflüsse oder Abhängigkeiten. Der Live-Commit liess sich
> **nicht** zuordnen (zwei Nachbau-Versuche ergaben andere Hashes); #264 ist der erste belegt
> nicht-live Merge.
>
> ### 🛑 Was offen bleibt
> 1. **Deploy** — alles oben und alles seit dem 22.09. ist **nicht live**. Die Vorab-Prüfung ist
>    gemacht; `/maloja-predeploy` und `bash deploy.sh` bleiben bei Stebler Studios.
> 2. **K121, Handprüfungen:** Notfall-QR (#307) mit echter iPhone- und Android-Kamera scannen ·
>    Hoster-Frist «mindestens 7 Tage». Die ESTV-Reihen **mit Kindern** sind nicht nachgemessen.
> 3. **K122, Entscheid:** Luzern-Vorbehalt genauer fassen (Frist gilt für *Erhöhung*, Rückforderung
>    beim *Krankenversicherer*) — dann `rechts-pruefer`, 5 Sprachen.
> 4. **Ungeprüft:** VoiceOver-Ansage der K116-Meldung · fr/it/rm-Wortlaut der neuen Texte · ob aus
>    der Zeit vor K116 Dokument-Dateien ohne Eintrag in IndexedDB liegen.
>
> 🛑 **Zwei Stolpersteine dieser Sitzung, damit die nächste sie nicht wiederholt:**
> - **Der Dev-Server im Browser-Fenster startet aus dem Haupt-Checkout, nicht aus dem Worktree.**
>   Eine erste Browser-Probe lief darum mit altem Code. Prüfen: `fetch('/src/…')` auf die eigene
>   Änderung greppen, bevor man einem Browser-Ergebnis glaubt. Worktree-Server: Eintrag mit
>   `npm --prefix <worktree>` in `~/Claude/.claude/launch.json`.
> - **`git reset --soft origin/main` nach einem `fetch` dreht fremde Merges zurück** (einmal
>   passiert, nur auf dem Zweig, ohne Force-Push repariert). Zusammenfassen nur gegen
>   `git merge-base HEAD origin/main`.

> ✅ **Nachtrag 24.09., 01:13 — Zeichen, Icons, Glossar: sieben PRs gemergt, alle auf ausdrückliches Wort von Stebler Studios.**
> Gemessen mit `bash scripts/stand-jetzt.sh` unmittelbar vor dem Schreiben:
>
> **Stand, gemessen 24.09.2026 01:13:** `main` = `69f2ffa` (01:07, #293 aus einer fremden
> Sitzung) · live = `index-8FolD38L.js`, Commit unbekannt (vor Einführung der `version.json`) ·
> Abstand nicht messbar · offene PRs: #294 · #286 (Entwürfe, fremde Sitzungen).
> Auf `69f2ffa`: **3043 Tests grün** (163 Dateien) · Startdatei **64,94 von 65 kB**.
>
> 🛑 **Die Startdatei hat noch 60 Byte Luft.** Beim Glossar-PR (#298, gemessen auf seinem Zweig)
> waren es 60,23 kB; die Merges der Nacht haben ~4,7 kB dazugelegt. Die nächste Änderung, die
> in die Startdatei wächst, wird vom `size-limit` abgewiesen — **vor dem nächsten Bau-PR messen**,
> nicht erst im Deploy-Gate. Wer wie viel beigetragen hat, ist nicht gemessen.
>
> ### Was gemergt ist
> | PR | was | Beleg |
> |---|---|---|
> | **#288** | drei Icon-Namen zeigten ins Leere (`child`, `calculator`, `shield` → `Icon` gibt still `null`); neuer Test `iconNamen`; Zeichen-Wächter sieht auch `.js` (fand 8× `○` in `budgetSync.js`, ohne aria-hidden auf dem Schirm) | Mutationsproben rot |
> | **#291** | Stipendien-Ergebnis: Form statt `✓ ○ ⓘ` (voll / Ring mit Kern / hohl), `components/StatusForm.jsx` gemeinsam mit KVG | 5 Tests rot mit den alten Zeichen |
> | **#295** | Zeichen-Wächter sieht Template-Strings; Lebenslauf ohne `○`; Vermerk: 5 Icons ohne Einsatz **bleiben** (Marken-Vokabular, Entscheid Stebler Studios) | rot mit `○` zurück |
> | **#297** | toter `premiumCalc`-Block (16 × 5) + zwei rm-Waisen raus; zwei IPV-Unterlagen als ❓ in `docs/TODO.md` §E | Probe-Merge gegen 5 PRs konfliktfrei |
> | **#298** | **Glossar mehrsprachig:** Form = Kopfwort der übersetzten Erklärung. Sätze mit Begriff: fr 32→442 · it 12→429 · en 215→332 · rm 61→338 · de 450→450 | 3 Mutationsproben rot |
> | **#299** | Icon-Namen-Test prüft auch die Tabellen (`WERKZEUG_ICON`, `CATEGORY_ICON_KEYS`, `HERZ_ICON`, `chapterIcons`) | rot mit `steuernX` |
> | **#301** | `docs/i18n_glossar_gegenlesen.md` — 16 Erklärungen × 5 Sprachen + **8 offene Sprachfragen** | nur Doku |
>
> ### 🛑 Was offen bleibt
> 1. **Nicht deployt** — alles oben; live läuft unverändert der Stand vom 22.09.
> 2. **Gegenlesen** (`docs/i18n_glossar_gegenlesen.md`): rm «LAA» steht in 0 rm-Sätzen, die Texte
>    sagen «LAINF» (7); rm «SKOS» vs. «COSAS» (13); it «Contributi d’affitto» (0) vs. «all’affitto» (2).
>    **Seit #298 bestimmt das Kopfwort, was erkannt wird** — ein uneinheitliches Kopfwort heisst,
>    dass der Begriff in dieser Sprache nicht markiert wird.
> 3. **Ein voller Testlauf am 23.09. um ~23:40 hatte vier rote Tests** (`glyphenImText`,
>    `hauptbundleLazy`, `k101QrHinweis`, `secureStore`) bei Mac-Last 16; sechs Läufe danach, bis
>    Last 20, alle grün. **Ursache nicht gefunden**, die Ausgabe des roten Laufs nicht gesichert.
>    Tritt es wieder auf: die volle Ausgabe in eine Datei schreiben, bevor neu gestartet wird.
>
> ✅ **Nachtrag 24.09., 00:54 — die UI/UX-Runde ist gemergt: #272 (Teil 1) und #296 (Teil 2), beide auf ausdrückliches Wort von Stebler Studios.**
> Gemessen mit `bash scripts/stand-jetzt.sh` unmittelbar vor dem Schreiben, nicht am Sitzungsanfang:
>
> **Stand, gemessen 24.09.2026 00:54:** `main` = `ede09c9` (00:53) · live = `index-8FolD38L.js`,
> Commit unbekannt (ausgeliefert vor Einführung der `version.json`) · Abstand nicht messbar ·
> offene PRs: #294 · #293 · #290 · #286 · #284 · #282 (alle Entwürfe, alle aus fremden Sitzungen).
>
> 🛑 **`main` rückte zwischen dem Merge von #296 (`79e26a3`, 00:47) und dieser Zeile dreimal
> weiter** — `d90b047` 00:50, `ede09c9` 00:53. Genau dafür gibt es das Skript; eine von Hand
> geschriebene Zeile wäre in sechs Minuten dreimal falsch geworden.
>
> ### Was die beiden PRs gebracht haben — alles im Browser gemessen, nicht behauptet
>
> | Eingriff | vorher | nachher |
> |---|---|---|
> | Fünf Text-Aktionen am Handy (WCAG 2.2 AA 2.5.8 verlangt 24) | 17–19 px | 33–35 px |
> | «Was ist jetzt dran?» am Falz (390×844, Falz bei 619 px) | 502 px | 384 px |
> | Berg mit Fortschritt | 657 px (unter dem Falz) | 539 px (sichtbar) |
> | Statuszeile Behörden-Dossier, Dunkelmodus | **2,20:1** | 4,81:1 |
> | Fusszeile (`mid` @ opacity 0,7), auf **jeder** Seite | **3,10:1** | 5,54:1 |
> | Baum3D, hintere Beschriftung | **1,64:1** | 5,91:1 |
> | Flächenfarbe als Text, hell, über 10 Ansichten | 9 Durchfaller | **0** |
>
> Dazu strukturell: **`#mp-main` ist kein Scroll-Container mehr** — das Dokument scrollt.
> `--mp-kopf-h` (per ResizeObserver gemessen) und `--mp-sprungabstand` in `tokens.css` sind die
> neuen Einzelquellen für Sticky-Offsets und Sprungziele; vorher standen dafür drei Inline-Werte
> (52/64/72 px), alle auf den alten Kasten gerechnet. Der **Fehlerschirm** hat `minHeight: 100dvh`
> plus `overflowY: auto` und zentriert über `margin: auto`, weil Auto-Ränder nie negativ werden.
>
> **Sechs neue Tests**, jeder mit bestandener Mutationsprobe. Die zwei wichtigsten halten eine
> **Regel mit ihrer Begründung** statt einer Fundstelle: `flaechenfarbeIstKeineTextfarbe` und
> `deckkraftFrisstKontrast`.
>
> ### 🛑 Was offen bleibt — Entscheide, keine Rückstände
> 1. **Getönte Flächen im Dunkelmodus, zehn Stellen bei 4,06–4,43:1.** Dort stehen bereits die
>    *richtigen* Textfarben; die Tönung hellt den dunklen Grund auf. Die Farbtafel verspricht ihre
>    ≥4,5:1 ausdrücklich nur für die **ungetönten** Flächen. Zwei Wege — Tönungen schwächen oder
>    eine eigene Textstufe —, beide greifen in die ruhige Bildsprache.
> 2. **Reihenfolge Hinweis ↔ Orientierung** und **`alphaDismissed` nicht gespeichert**: beides am
>    **Haftungstext**, also `rechts-pruefer` plus Entscheid von Stebler Studios.
> 3. **Der iOS-Gewinn des Scroll-Umbaus ist unbelegt** — Adressleiste und Statusleisten-Tipp
>    brauchen ein **echtes iPhone**. Alles andere ist in beiden Breiten und Themen nachgemessen.
>
> 🛑 **Nicht deployt.** Live läuft unverändert der Stand vom 22.09.
> Alle Einzelheiten in `docs/TODO.md`, Abschnitt **C1**.

> ✅ **Nachtrag 23.09., 23:10 — #277 «Rechtstexte nach Tester-Durchsicht» ist gemergt, auf ausdrückliches Wort von Stebler Studios.**
> Unmittelbar vor dem Schreiben erhoben, nicht am Sitzungsanfang:
>
> | | gemessen 23.09., 23:10 |
> |---|---|
> | `main` | **`5c523b2`** — «Merge pull request #277», 23:01. Seit dem 19:35-Nachtrag gingen zusätzlich **#276** Stand-Doku und **#277** rein |
> | Tests auf `main` | **2852 grün** (148 Dateien), Build sauber, PII-Scan sauber |
> | live ausgeliefert | **weiterhin `index-8FolD38L.js`** — unverändert. Gegenprobe am Inhalt: «mindestens 7 Tage» im Live-`de`-Chunk **0 Treffer**, «Kontakt per E-Mail» auf live `/rechtliches/` **0 Treffer**. **Gemergt ist nicht live** |
> | offene PRs | **vier Entwürfe**: #272 UI/UX-Runde · #278 Melde-Weg · #279 K48 Unterstützungsbeiträge · #280 eingetragene Partnerschaft — alle aus fremden Sitzungen, nicht angefasst |
>
> ### Was #277 gebracht hat — vier Rechtstext-Korrekturen, in 5 Sprachen und auf 5 öffentlichen Seiten
> Aus einer inhaltlichen Durchsicht von aussen (Tester + Grok), jeder Punkt gegen den echten
> Stand gemessen — lokal **und** live.
> - **Hoster-Frist:** Der Text sagte wörtlich «die Aufbewahrungsdauer … ist uns nicht belegt».
>   Jetzt: Infomaniak als **Auftragsbearbeiterin (Art. 9 DSG)**, **mindestens 7 Tage** mit
>   Quelle (Support-FAQ 1926). Art. 9 **und** Art. 10 DSG im Wortlaut nachgeschlagen.
> - **Kontakt per E-Mail** fehlte ganz — `info@` stand fünfmal als Adresse da, ohne dass
>   irgendwo stand, was mit einer Mail dorthin geschieht. Postfach bei Infomaniak **per MX
>   belegt** (`mta-gw.infomaniak.ch`, Gegenprobe mit erfundener Domain leer).
> - **Gesundheits-/Religionsfelder:** «das Risiko für Ihre Persönlichkeitsrechte ist gering»
>   war eine Bewertung — und widersprach zwei Absätze weiter dem eigenen Text, wo dieselbe
>   Seite die **unverschlüsselten Schnappschüsse** einräumt. Jetzt steht dort die Tatsache.
> - **«nicht-kommerziell»** ging mit Dual Licensing nicht auf → kostenlos nutzbar,
>   kommerzielle Lizenz auf Anfrage. (Stand in `docs/legal/*.md`, nicht in der App.)
>
> ### 🏠 Postanschrift — Entscheid, nicht Lücke
> **Es steht bewusst KEINE Strasse im Impressum**, und das ist jetzt ausgewiesen statt still.
> Stebler Studios hat kein Geschäftsdomizil, und die Wohnadresse gehört nicht in ein
> öffentliches Repo; es hängt am **Handelsregister-Entscheid** (ein Eintrag macht das Domizil
> ohnehin öffentlich, OR Art. 931), deshalb wird beides zusammen entschieden.
> Bisher stand auf `/rechtliches/` pauschal «Angaben gemäss Art. 3 Abs. 1 lit. s UWG» — eine
> Behauptung von Vollständigkeit ohne Begründung. Jetzt steht dort, was der Artikel wirklich
> verlangt (Kontaktadresse «einschliesslich derjenigen der elektronischen Post», **nicht
> zwingend eine Postanschrift**), mit Fedlex-Beleg, in allen fünf Sprachen. Ob UWG hier
> überhaupt greift → **neue Frage F0** in `docs/legal/k48-fragen-juristin.md`.
> 🛑 **Gleiche Fassung wie `stebler-studios/website/impressum.html` (22.09.)** — gespiegelt,
> nicht nachgebaut. Wer eine Seite ändert, ändert die andere mit.
> 🛑 Ein sichtbarer Platzhalter mit rotem Wächter war der **falsche** Weg und ist zurückgebaut:
> bei «kommt vorläufig nicht» wäre er ein Dauerzustand geworden. *Ein Gate, das nie grün wird,
> ist kein Gate, sondern Lärm.* Der Wächter (`src/__tests__/impressumAdresse.test.js`) hütet
> jetzt drei echte Zusagen und ist grün — Mutationsprobe gemacht.
>
> 🛑 **Der Fund des Abends, für den nächsten: Fedlex per `curl` ist kein Messgerät.**
> `/de`, `/fr`, `/it`, `/rm` **und** eine frei erfundene Sprache `/xx` geben dieselbe
> 77 151 Byte grosse SPA-Hülle zurück, alle md5-identisch. HTTP 200 misst dort das Werkzeug,
> nicht den Bestand. Ob das UWG auf Rumantsch existiert, ist damit **nicht** festgestellt —
> also nicht behauptet. Gefangen hat das nicht meine Sorgfalt, sondern der bestehende Test
> «Rumantsch hat für keine Quelle eine eigene Adresse — gemessen, nicht vergessen».
>
> ✅ **Nachtrag 23.09., 19:35 — #271 «Berner 3a-Deckel» und #275 «3a-Tracker-Jahresgrenze» sind gemergt, auf ausdrückliches Wort von Stebler Studios.**
> Unmittelbar vor dem Schreiben erhoben, nicht am Sitzungsanfang:
>
> | | gemessen 23.09., 19:35 |
> |---|---|
> | `main` | **`74ab23b`** — «Merge pull request #275», 17:30 UTC. Heute gingen fünf PRs rein: **#270** 3a-Maximum eine Quelle · **#273** Melde-Weg Fehlerschirm · **#274** Fehlerschirm-Farben · **#271** 17:30:06 UTC · **#275** 17:30:43 UTC |
> | Tests auf `main` | **2830 grün** (147 Dateien), Build sauber, PII-Scan sauber |
> | live ausgeliefert | **weiterhin `index-8FolD38L.js`** — also VOR allen fünf. Der Build aus `main` ergibt `index-DccaaCZO.js`. **Gemergt ist nicht live** |
> | offene PRs | **eine: #272** «UI/UX-Runde», Entwurf, nicht aus dieser Sitzung, nicht angefasst |
>
> 🛑 **Was der Auslieferung JETZT im Weg steht — und es ist nicht die App.**
> Der geteilte Haupt-Checkout steht auf `feat/ui-ux-runde-2026-09-23` (= #272, fremde, laufende
> Arbeit). Das Branch-Gate in `deploy.sh` bricht dort ab; dieselbe Falle wie am 23.09. mittags.
> Vorher im Haupt-Checkout auf `main` stellen — **`main` ist jetzt frei**, der Worktree dieser
> Sitzung hält es nicht mehr fest (er steht losgelöst auf `74ab23b`).
>
> ✅ **Nachtrag 23.09., 22:57 — aus der Melde-Weg-Sitzung, gegen den Block darüber gemessen.**
> Der Block stimmt, zwei Zeilen sind nur weitergezogen: `main` = **`2369bbc`** (nach **#276**
> Stand-Doku, 20:57), und es sind **zwei** offene PRs — **#272** «UI/UX-Runde» (fremd, nicht
> angefasst) und **#278** «Der Melde-Weg festgehalten» (Doku, Entwurf, aus dieser Sitzung:
> BUGS.md B-5 auf Stand + Bau-Liste §25 mit den drei Punkten ab Sa 26.09.).
> Tests auf `main` **2830 grün** (147 Dateien), Build sauber — um 22:39 selbst nachgemessen.
> **Live weiterhin `index-8FolD38L.js` vom 22.09.** — unverändert, also vor allen PRs von heute.
>
> 🛑 **Und der Grund, warum der Deploy nicht von Claude kommt, ist nicht nur das Branch-Gate:**
> `deploy.sh:103–104` fragt das SFTP-Passwort. Passwörter eingeben ist Claude verboten, und
> diese Sitzung war nicht interaktiv. Der Deploy ist damit **mechanisch** die Hand von Stebler Studios, nicht
> bloss per Konvention. Befehl: im Haupt-Checkout `git checkout main && git pull && bash deploy.sh`.
>
> ### Was #271 gebracht hat — der Deckel rechnet
> `SAEULE_3A.bisBundesMaximum.nichtAufgerechnet` stand seit dem 20.09. auf `() => 0`, weil der
> Frankenwert nicht belegt war. Wortlaut jetzt **an der Quelle gelesen** (BELEX, BSG 842.111.1,
> Stand 01.12.2025), Art. 6 Abs. 4 lit. i: «Beiträge an die gebundene Selbstvorsorge (Säule 3a)
> bis zum nach Bundesrecht zulässigen Maximalbetrag **für unselbständig Erwerbstätige** werden
> dazugerechnet.» Der Erlass nennt **einen** Betrag, nicht den je Person geltenden Höchstabzug.
> Gemessen: 4'000/Monat + 3a 35'280 ⇒ **CHF 1'284/Jahr statt gar nichts**.
>
> 🛑 **Das Jahr war der zweite Fehler, und er war meiner.** Zuerst stand dort 7'258, das Maximum
> des Anspruchsjahres. Massgebend ist die Veranlagung des **vorletzten** Steuerjahres (Art. 7
> Abs. 1), also 2024 ⇒ **7'056**. `src/data/saeule3a.js` trägt darum jetzt die ESTV-Jahrestabelle
> 2021–2026 statt eines Werts. Abgezogen wird aber erst über **beiden** Jahresmaxima: im Band
> 7'056–7'258 lässt sich nicht unterscheiden, ob jemand zu viel einzahlte oder das Maximum bloss
> gestiegen ist — ohne diese Regel zahlte ausgerechnet der **Maximalzahler CHF 480/Jahr zu viel**,
> auf der Rückforderungsseite.
>
> ### Was #275 gebracht hat — die Jahresgrenze im Tracker
> Der 3a-Einzahlungs-Tracker summierte **datumsblind** über alle Zeilen und verglich das mit dem
> JAHRESmaximum. Wer ihn über Jahre weiterführt, *wofür er gebaut ist*, sah «Maximum erreicht»,
> ohne es in einem Jahr ausgeschöpft zu haben — und dieselbe Summe ging als `pension3a` in den
> Steuerrechner, in `budgetSync.js` (`/ 12`) und in die Prämienverbilligung. Drei Zeilen à 7'000
> ergaben 21'000. Die Jahreszuordnung liegt jetzt in `src/data/saeule3a.js`, damit Anzeige,
> Formular und Rechenkerne sie **gleich** lesen.
>
> ---
>
> ## Vier Sätze, die sonst niemand mehr sagt
>
> 🛑 **1 — BELEX `/app/` ist ein BLINDES Messgerät, `/api/` ist das richtige.**
> Roh abgerufen liefert `https://www.belex.sites.be.ch/app/de/texts_of_law/<nr>` für **jede**
> Nummer dieselbe SPA-Hülle: 842.111.1 und die erfundene 842.111.9 kamen **byte-identisch**
> zurück (2303 Bytes, gleicher SHA-256). Das ist **exakt der Fedlex-Fehlermodus vom 20.09.**
> Im JS-ausführenden Browser unterscheidet es sehr wohl — deshalb hielt ich meine erste
> Gegenprobe für bestanden. **Sie war es nicht.** Was misst: `…/api/texts_of_law/842.111.1` →
> 200, 2'160'333 Bytes; `…/api/texts_of_law/842.111.9` → **404, 0 Bytes**.
> *Lehre über den Fall hinaus: Eine Gegenprobe gilt nur für das Werkzeug, mit dem sie gemacht
> wurde. «Bestanden» ohne Angabe des Werkzeugs ist keine Aussage.*
>
> 🛑 **2 — Ein Riegel kann nach einem Fix die FALSCHEN treffen.**
> Der Mehrjahres-Riegel aus #271 fragte «tragen die Zeilen mehr als ein Kalenderjahr?». Sobald
> der Tracker in #275 die Jahresgrenze selbst zog, war das die falsche Frage: Wer seine
> Einzahlungen sauber über Jahre führt, hat selbstverständlich mehrere Jahre in der Liste und
> trotzdem einen korrekten Jahresbetrag. Der Riegel hätte **genau diesen Menschen** die Zahl
> weggenommen. Er fragt jetzt am Wert selbst. *Lehre: Wer eine Ursache behebt, muss jede
> Schadensbegrenzung nachziehen, die auf der Ursache aufbaute — sonst wird der Schutz zum Schaden.*
>
> 🛑 **3 — Eine Mutation überlebte die ganze Testbatterie, und es war die wichtigste Stelle.**
> `pension3a` in `ChapterView.handleDeposits` — dort, wo der Wert entsteht. Unit-Tests einer
> geteilten Funktion können **nicht** fangen, dass eine Aufrufstelle durch eine eigene Summe
> ersetzt wird. Ein echter Interaktionstest bräuchte jsdom + Testing-Library, also neue
> Abhängigkeiten (`CLAUDE.md`: «Avoid: dependency bloat»). Gebaut ist stattdessen eine
> Quelltext-Prüfung nach dem Muster von `glyphenImText`. **Sie beweist nicht, dass die Oberfläche
> richtig rechnet** — nur, dass sie die geprüfte Funktion benutzt. Das steht auch so im Test.
> *Offener Punkt, falls je eine Testumgebung dazukommt: diesen Pfad echt durchspielen.*
>
> 🛑 **4 — Aargau geht bewusst NICHT mit, und der Grund ist strukturell.**
> `SAEULE_3A.schwelleOhneSaeule2` bleibt bei `() => 0`. BE fehlte eine **Zahl** — die holt man
> an der Quelle, das ist heute geschehen. AG fehlt eine **Angabe über die Person**: ob eine
> 2. Säule besteht. Leere BVG-Felder heissen «nicht erfasst», nicht «keine Säule 2». Das holt
> keine Recherche nach; es braucht ein neues Feld **oder** den Entscheid, in AG eine Orientierung
> statt einer Zahl zu zeigen. **Das ist ein Produktentscheid von Stebler Studios, keine Fachfrage.**
> Wirkung, solange es offen ist: bei Personen ohne Säule 2 fällt der Anspruch **bis zu 34 % zu
> tief** aus (nachgerechnet 20.09.: Nettoerwerb 30'000, 3a 6'000 → 1'017.50 statt 1'542.50).
>
> ---
>
> ### Was beim ASV Bern offen bleibt (`docs/sources/FRAGEN-AN-DIE-AEMTER.md`, Frage 2)
> Die Zahl ist belegt, die **Auslegung** nicht bestätigt. Drei Punkte hängen an einer Antwort:
> **(a)** Steuerjahr oder Bezugsjahr? **(b)** Gilt ein fester Betrag oder der je Person geltende
> Höchstabzug? **(c)** BVV 3 Art. 7 Abs. 1 knüpft an die **Zugehörigkeit zu einer
> Vorsorgeeinrichtung** an, nicht an «unselbständig» — was gilt für **Angestellte ohne
> Pensionskasse** (Lohn unter der BVG-Eintrittsschwelle)?
> Solange das offen ist, trägt die Regel ein neues Feld **`vorbehalt`** (nicht `offen`):
> `offen` = rechnet nicht · `vorbehalt` = rechnet, aber auf vertretbarer statt bestätigter
> Lesart. Wo der Abzug wirkt, **sieht das auch die Person** (`ipv.vorbehaltBE3aDeckel`, 5 Sprachen).
>
> ### Wie geprüft wurde
> Drei Runden `swiss-precision-pruefer`; die ersten beiden fanden je einen **roten** Befund
> (falsches Bezugsjahr, unbegrenzter Abzug), beide selbst nachgemessen und behoben. Eine Rüge des
> Prüfers war ihrerseits falsch (Beleg der 14'000-Schwelle) — Art. 13 Abs. 2 lit. i definiert sie
> ausdrücklich über Art. 6 Abs. 4; der Prüfer hat das in Runde 2 bestätigt. Dazu **19 Mutationen**
> eingebaut und wieder entfernt. In der laufenden App gegengemessen (Profil mit Historie
> 2024/2025/2026): Anzeige «CHF 7'000 von CHF 7'258 für 2026» + «Dazu CHF 14'000 aus früheren
> Jahren», `pension3a` 21'000 → 7'258 beim Bearbeiten, Kontrast 5,58:1 hell / 4,59:1 dunkel.

> ✅ **Nachtrag 23.09., 11:10 — #266 «Compliance-Übersicht + Regulierungsgrenzen» ist gemergt, auf ausdrückliches Wort von Stebler Studios.**
> Unmittelbar vor dem Schreiben erhoben (nicht am Sitzungsanfang):
>
> | | gemessen 23.09., 11:10 |
> |---|---|
> | `main` | **`09b54a9`** — «Merge pull request #266», 09:03 UTC. CI auf `main` nach dem Merge: **grün** |
> | Tests auf `main` | **2762 grün** (144 Dateien) — 2723 + 39 neue aus dieser Sitzung |
> | live ausgeliefert | **weiterhin `index-8FolD38L.js`** — also VOR #264, #265 und #266 |
> | offene PRs | **eine: #267** «Docs: PROMPT.md», Zweig `docs/developer-prompt`, eröffnet **09:04 UTC — eine Minute nach meinem Merge**. Nicht aus dieser Sitzung; nicht angefasst |
> | Zweig `docs/compliance-uebersicht` | **nicht gelöscht**, steht noch auf dem Remote |
>
> 🛑 **Die eine Änderung, bei der der Deploy die Sache selbst ist und nicht nur die Sichtbarkeit:**
> Die MIT-Lizenz verlangt, dass ihr Text **mit den ausgelieferten Kopien** geht. Im Repo liegen
> jetzt acht Texte unter `public/licenses/`, live sind zwei. Gemessen mit Kontrollprobe:
> `/licenses/jsQR-LICENSE.txt` → **200** (seit 17.09. im Build), `/licenses/react-LICENSE.txt`
> → **404**, erfundener Name ebenfalls 404. Der Pfad wird ausgeliefert, die sechs neuen Texte
> fehlen dort. **Bis zum Deploy ist die Lizenzlücke im Repo geschlossen, auf der Seite nicht.**
>
> **Vollständig gemessen, 11:20 — es sind 6 von 8, nicht nur `react`:**
>
> | live 200 | live 404 |
> |---|---|
> | `QRCode.js`, `jsQR` | `three`, `react`, `react-dom`, `scheduler`, `js-tokens`, `loose-envify` |
>
> Gegenprobe mit erfundenem Namen: 404 — die Methode unterscheidet.
>
> 🛑 **Und die Frage davor, die ich zuerst übersprungen hatte: «im Repo» ist nicht «im Build».**
> Hätte eine `.gitignore`- oder vite-Regel `public/licenses/` aus `dist/` gehalten, würde der
> Deploy die Lücke **nicht** schliessen — und dieses Dokument behauptete eine Konformität, die
> nie einträte. Nachgemessen im frischen Build (`dist/licenses/`, gebaut 11:06 aus `main` =
> `09b54a9` von 11:03): **alle acht Dateien da, 1081–12161 Bytes, keine leer.** Der Deploy
> schliesst die Lücke also wirklich. *Gefunden hat diese Vorfrage die Parallel-Sitzung
> «Aufräumen fortgesetzt», nicht ich.*
>
> 🛑 **Nebenbefund zum Arbeiten im geteilten Checkout:** der Deploy-Versuch von Stebler Studios brach am
> Branch-Gate von `deploy.sh` ab — weil der gemeinsame Arbeitsbaum auf **meinem** Zweig
> `docs/stand-nach-266` stand. Ein Arbeitszweig im geteilten Checkout blockiert den Deploy,
> auch wenn er nichts verändert. Lehre: nach dem Push zurück auf `main` stellen, oder gleich
> in einem eigenen Worktree arbeiten (dieser Nachtrag entstand in
> `.claude/worktrees/stand-266`, ohne den Haupt-Checkout anzufassen).
>
> **Was #266 gebracht hat** (9 Commits):
> - `docs/security/compliance-overview.md` von drei auf **sechzehn Regime** erweitert, je mit
>   Beleg und Stolperdraht: Aufsichtsrecht (BankG/FINIG/KAG/GwG/FIDLEG/VAG/KVAG), UWG inkl.
>   Art. 8, OR 99/100, ZPO 32/35, URG, MepV, BGFA/SchKG 27, Barrierefreiheit, PBV/MWST,
>   KI-Recht, Marke, EU-Produkthaftung, Cyber Resilience Act, App-Store/DSA, Beschaffung,
>   kantonales IDG, KKG, Lizenzrecht.
> - **Ergebnis: keine FINMA-Bewilligung und kein Registereintrag nötig** — «FINMA-konform» ist
>   ohnehin keine Eigenschaft, die man haben kann. Nicht juristisch geprüft (**K48**).
> - `docs/legal/k48-fragen-juristin.md` **neu**: 20 Fragen in sechs Gruppen, je mit «was daran
>   hängt», dazu ein Abschnitt «was NICHT geprüft werden muss, weil es gemessen ist».
> - Zwei Wächter im Code: `regulierungsgrenzen.test.js` (21 Prüfungen, 4 Gegenproben) und
>   `hinweisImBild.test.js` (rendert **alle 15 gerechneten Ansichten**; dass er beisst, ist
>   mit einer Mutationsprobe belegt).
> - **Echte Lücken geschlossen:** `three` fehlte im Lizenzverzeichnis, sechs MIT-Texte fehlten
>   in der Auslieferung · `KVGWechsel`/`ZusatzWechsel` waren die einzigen Ablauf-Ansichten ohne
>   Orientierungs-Hinweis im Fuss · der Platzhalter «Wunsch-Kasse» nannte in allen fünf Sprachen
>   **«Helsana»** als einzigen Kassennamen im Wechselpfad.
> - **Fachliche Korrekturen nach der Rechts-Prüfung** (neun Stück, jede als Korrektur sichtbar
>   stehengelassen): **EAA greift voraussichtlich gar nicht** (Art. 4 Abs. 5 nimmt
>   Kleinstunternehmen aus) · **CRA** hängt am Produktbegriff, nicht an der Paywall
>   (Erwägungsgrund 12 nimmt Websites/SaaS aus) · **VAG**-Auslöser ist Art. 40 «anbieten oder
>   abschliessen», nicht der Geldfluss · **DSG Art. 2 Abs. 2 lit. a** nimmt den persönlichen
>   Gebrauch aus, Verzeichnis und DSFA sind Übererfüllung · **UWG lit. s** gilt ganz oder gar
>   nicht, das Impressum ist heute freiwillig.
> - 🛑 **Ein Wächter, der grün war und nichts hielt:** Teil B prüfte die **leere Menge** (kein
>   Eintrag hat ein `affiliate`-Feld) und liess mit seiner Wortliste **9 von 10** echten
>   Anbietern durch (Raiffeisen, VIAC, frankly, neon, Yuh, Swiss Life, AXA, Helvetia, Selma).
>   Jetzt **Erlaubnisliste** statt Verbotsliste ([[feedback_waechter_prueft_die_leere_menge]]).
> - `pii-scan.sh`: `public/licenses/**` ausgenommen — fremde Lizenztexte müssen wortgetreu
>   mitgeliefert werden. Mit Attrappe gegengeprüft, ein echtes Leck ausserhalb wird erkannt.


> 🔴 **Korrektur 22.09., 13:51 — die Stand-Zeile darüber war an drei Stellen überholt.**
> Sie wurde um **10:25** geschrieben; der Deploy lief um **10:31**, sechs Minuten später.
> Unmittelbar vor dem Schreiben dieser Zeilen erhoben:
>
> | | stand oben | gemessen |
> |---|---|---|
> | `main` | `28006b5` | **`d253245`** (nach #263), lokal = `origin/main` |
> | live ausgeliefert | `index-nd0WhuaA.js` | **`index-8FolD38L.js`** — das alte Bundle gibt **404**, ein erfundener Name ebenfalls 404 (die Methode unterscheidet) |
> | offene PRs | «keine» | **#264** (Entwurf) |
> | Tests auf `main` | 2696 | **2696 grün** (140 Dateien) — unverändert, hier nur bestätigt |
>
> 🛑 **Das ist zum fünften Mal in drei Tagen dieselbe Stelle** ([[feedback_standzeile_altert_am_merge]]).
> Diesmal war es nicht ein Merge, sondern ein **Deploy** sechs Minuten nach dem Schreiben.
> Die Lehre erweitert sich: nicht nur `gh pr list` unmittelbar vor den Merge — auch der
> **Live-Hash** gehört unmittelbar vor das Schreiben der Stand-Zeile, nicht an den Anfang.
>
> **#264 «Notfall-QR lesbar machen»** (Entwurf, Zweig `fix/qr-nutzlast-vcard`, 4 Commits,
> **2723 grün** = 2696 + 27 neue): der Notfall-QR trug Klartext, den die normale Kamera nicht
> anzeigt («no usable data found»). An zwei Versuchsreihen am Gerät gemessen: **der Nutzlast-Typ
> ist die Ursache, Dichte und Fläche sind widerlegt.** Drei Codes auf vCard; dabei gefunden,
> dass zwei Codes im **Dark Mode invertiert** gezeichnet wurden. Details im PR.

> ✅ **Nachtrag 22.09., 14:05 — #264 ist gemergt, auf ausdrückliches Wort von Stebler Studios.**
> Der Block darüber nennt #264 als *offenen Entwurf*; das stimmte, bis der Merge lief. Diese
> Zeilen sind **vor** dem Merge von #265 geschrieben und unmittelbar davor gemessen:
>
> | | gemessen 22.09., 14:05 |
> |---|---|
> | `main` | **`dd8b670`** — «Merge pull request #264», 12:04 UTC, Zweig `fix/qr-nutzlast-vcard` gelöscht |
> | Tests | **2723 grün, 142 Dateien** (`vitest run`, 5,8 s) — die Zahl aus dem PR, jetzt auf dem gemergten Baum bestätigt |
> | offene PRs | **nur #265** — dieser hier |
> | live ausgeliefert | **weiterhin `index-8FolD38L.js`** (200; altes `index-nd0WhuaA.js` 404, erfundener Name 404) |
>
> 🛑 **Gemergt ist nicht live.** `main` steht jetzt **vor** dem ausgelieferten Stand: die
> vCard-Codes sind im Repo, aber **nicht auf dem Server**. Tor (4) der Fertig-Definition ist
> damit gebaut und gemergt, **nicht geschlossen** — dafür fehlt `bash deploy.sh` von `main`,
> und das bleibt die Hand von Stebler Studios. Der Notfall-QR auf einem heute gedruckten Blatt trägt weiter
> den alten, unlesbaren Klartext.
>
> Der Merge von **#265 selbst** rückt `main` nochmals um einen Commit weiter — das ist der
> zulässige eine Commit Rückstand, der unten beschrieben wird, kein Versäumnis.

> *Nach dem Merge von **#260** nachgezogen: die Zeile nannte `0e57926`, `main` stand auf
> `849042b`. **Eine Stand-Doku, die an einem Merge endet, zeigt sonst den Vor-Merge-Stand.**
>
> Die Zeile kann ihren **eigenen** Merge-Commit nie enthalten — das ist ein unendlicher
> Regress, kein Versäumnis. **Ein Commit Rückstand ist zulässig, mehr nicht.** Wer die Zeile
> anfasst: `git log -1 origin/main` messen, auch wenn man den Stand zu kennen glaubt. Am
> 21./22.09. wurde sie **viermal** falsch — dreimal durch einen Merge, einmal in genau dem
> Block, der davor warnt, und einmal, weil eine **parallele Sitzung** während des Schreibens
> einen PR öffnete («keine offenen PRs» stimmte 20 Minuten lang).
>
> 🛑 **Nicht nur der eigene Merge altert die Zeile, auch fremde Arbeit.** Bei mehreren
> Sitzungen im selben Repo gehört `gh pr list --state open` unmittelbar vor den Merge —
> nicht an den Anfang der Arbeit.*

> *Nachgezogen nach **#261**: die Zeile stand auf `849042b` und war damit **zwei** Merges
> zurück. Zugleich am 22.09. aufgeräumt — **14 Zweige** auf GitHub und **17** lokal gelöscht
> (alle restlos in `main`, einzeln geprüft), **4 Arbeitsbäume** entfernt, 3 Vorschau-Einträge
> aus `launch.json`. Es bleiben `main`, `feat/k31-ipv-vd` (3 Commits, Waadt) und
> `mess/baum-3d` (11 Commits, das Protokoll der 3D-Runden) — beide tragen Arbeit und
> wurden bewusst nicht angefasst.*

> *Zweimal nachgeführt am 21.09. Erst stand #256 hier als «← dieser PR», war aber um
> 15:32 UTC gemergt. Dann nannte die Zeile `47866b5`, während #259 um 16:26 UTC schon
> auf `main` lag — **in genau dem Block, der vor dieser Falle warnt.** Gefunden hat es
> eine Peer-Sitzung, nicht ich.*
>
> **Eine Stand-Zeile altert nicht langsam, sie wird mit einem Merge auf einen Schlag
> falsch — und wer sie schreibt, ist dagegen nicht immun.** Wer sie anfasst, misst
> vorher `git log -1 origin/main`, auch wenn er glaubt, den Stand zu kennen.

> ### 🔣 Zeichenschicht, Fokus-Falle, Glossar — PR #258, **gemergt 22.09. 07:54 UTC**, nicht deployt
>
> Rohe Zeichen im Produkt von **1'079 auf 173**. Code geklebt 289 → 2, Code allein 97 → 4,
> Sprachdateien 592 → 167. Der Rest ist Typografie für «ergibt» und bleibt bewusst stehen.
>
> **Die Fokus-Falle (O17)** liegt jetzt als ein Baustein in `src/hooks/useFocusTrap.js` und
> trägt `Tour`, `DatenLoeschen` und `MobileNav`. 🛑 **Beide Schubladen hatten vorher gar
> keine**: der Escape-Griff lag auf dem Hintergrund, der Fokus stand aussen, Escape tat
> schlicht nichts. Die Erfassen-Fächer in `main.jsx` bekommen nur Escape und **keine**
> Falle — das ist eine Auswahl am Knopf, kein Dialog.
>
> 🛑 **React setzt `autoFocus` VOR dem ersten Effekt.** Der Auslöser wird deshalb *während
> des Renderns* gemerkt, sonst kehrt der Fokus nie dorthin zurück.
>
> **Drei Doppelungen aufgelöst**, alle nach demselben Muster: eine Zusage, die von Hand
> wiederholt wird, wird an der siebten Stelle vergessen. Kapitel-Piktogramme lagen als
> Glyphen in `i18n` · `SEARCH_VIEWS` stand neben `allTools` (5 von 16 uneinig) · das
> Ziel-Zeichen klebte an sechs Stellen neben einem `ExternerLink`, der den Kontextwechsel
> längst selbst ankündigte. Neu: `src/config/ansichtenRegister.js` als **eine** Zuordnung
> Ansicht → Beschriftung → Piktogramm für Suche, Menü und Querverweise.
>
> 🛑 **Aufklappen ist ein Chevron, kein gedrehter Pfeil.** Ein Pfeil hat einen Schaft und
> liest sich gedreht als «herunterladen» — im Test stand neben der Sprachwahl «DE↓».
>
> **Glossar 12 → 16** (Nettolohn · Taxpunktwert · Bundessteuer · Veranlagung, fünf Sprachen,
> Quelle wo rechtlich: KVG Art. 43 ff., DBG Art. 36). Markierungen auf der Steuerseite 1 → 8.
> Nebenbefund: `GlossarText` warf ohne Sprach-Kontext, auch wenn `t` als Eigenschaft kam —
> lag seit jeher drin, riss beim Anschluss 41 Tests, behoben.
>
> **65-kB-Deckel:** `MobileNav` auf `React.lazy` mit Vorladen im Leerlauf, **−2,88 kB**.
> Der Deckel stand bei 64,96 von 65.
>
> **Belegt:** 2680 Tests grün (139 Dateien) · lint sauber · `check-seo.sh` 0 Fehler ·
> Build grün · Startdatei 63,39 von 65 kB · 18 Ansichten im Browser ohne React-Fehler.
> Jeder neue Wächter mit **Gegenprobe** belegt (eingeschmuggeltes ★ → rot).
>
> 🛑 **Vier Entscheide offen**, keiner davon in #258 gelöst: (1) `stipResultMarker`
> (`StipendienView.jsx:17`) trägt ✓ / ○ / ⓘ — für ○ «kein Anspruch» gibt es kein Piktogramm
> ohne Bedeutungswechsel, ✕ liest sich härter, **Ton-Entscheid**. (2) Toter
> Übersetzungs-Bestand `premiumCalc.check1..6` (6 × 5 Sprachen) und
> `firstChapterDone`/`firstFieldDone` (nur `rm`) — mit zwei Messgeräten als unbenutzt
> belegt, hier sind **nur die Glyphen** entfernt. (3) **Das Glossar ist faktisch
> deutschsprachig:** `GLOSSAR` führt deutsche Wortformen als Schlüssel, `GlossarText` sucht
> sie im *übersetzten* Text — über 40 Sätze gemessen: de 19 · en 6 · rm 2 · fr 0 · it 0.
> (4) Rätoromanisch gegenlesen lassen.
>
> 🛑 **Nicht belegt:** nichts davon ist deployt. Rätoromanisch ist durchweg ungeprüfte
> Übersetzung (`TODO(rm)`). Der `DatenLoeschen`-Dialog ist nicht live prüfbar.

> *Korrigiert am 21.09. ~01:30: hier stand `1d9127d`, «sieben» hiess «sechs», und «keine
> offenen PRs». Beides war beim Schreiben wahr und ist es seit dem Merge von #255 und dem
> Öffnen von #256 nicht mehr. Der alte Wortlaut ist nicht erhaltenswert, die Lehre schon:
> **eine Stand-Zeile, die am Merge vorbeigeschrieben wird, ist ab dem Merge falsch.***

> ### 🌍 Die Erklärseiten in fünf Sprachen — PR #256 (2026-09-21)
>
> 🛑 **Gemergt heisst hier NICHT sichtbar.** Öffentlich ist weiterhin nur Deutsch. Die vier
> Übersetzungen gehen mit, sind unter ihrer Adresse lesbar und bleiben für Suchmaschinen
> unsichtbar, bis ein Mensch sie gelesen und `freigegeben: true` gesetzt hat. Das ist der
> Zweck der Sperre unten — nicht ein Zwischenstand, sondern der gewollte Dauerzustand,
> solange niemand gegengelesen hat.
>
> Die fünf Seiten gab es nur auf Deutsch. **#256** ergänzt echte Sprachpfade:
> `/fr/…` `/it/…` `/en/…` `/rm/…`; Deutsch bleibt ohne Präfix, weil diese Adressen seit
> dem 20.09. in der Sitemap stehen und nicht wandern dürfen.
>
> 🛑 **Der Kern des PR ist nicht die Übersetzung, sondern eine Sperre.** Die vier neuen
> Sprachen sind rund 2900 Wörter über Schweizer Sozial- und Steuerrecht, **die kein Mensch
> gegengelesen hat**. Jede Sprache trägt darum ein Feld `freigegeben` in
> `scripts/seiten-sprachen.mjs`. `false` bedeutet **dreierlei zugleich**: die Seite trägt
> `noindex, follow` · sie steht **nicht** in der Sitemap · sie erscheint in **keinem**
> hreflang-Ring. Dazu ein sichtbarer Hinweis auf der Seite und **kein**
> «Inhaltlich geprüft»-Datum — das wäre die Behauptung einer Prüfung, die es nicht gab.
>
> **Freigeben ist eine Zeile** (`freigegeben: true` + `geprueft`), dann
> `node scripts/build-seiten.mjs`. Einen zweiten Ort gibt es bewusst nicht:
> `scripts/check-seo.sh` liest die Freigabe **aus der erzeugten Seite selbst**
> (`noindex` ja/nein), damit nichts auseinanderlaufen kann.
>
> **Entscheid Stebler Studios, 21.09.: «rumantsch im oktober».** `rm` ist damit nicht
> dasselbe wie `fr`/`it`/`en` — die drei warten auf eine Gegenlesung, die im September noch
> kommen kann, Rumantsch wartet bewusst. Festgehalten als Feld `vertagtAuf` in
> `seiten-sprachen.mjs`. 🛑 **Kein Rückstand, ein Entscheid.**
>
> **Quellen je Sprache, einzeln mit Gegenprobe geprüft:** Priminfo de/fr/it/en (gleicher
> Slug) · AHV-Merkblatt `.d/.f/.i/.e` · SKOS nur de/fr (mehr bietet der Umschalter dort
> nicht) · ESTV/BWO/BSV nur de · **Rumantsch: keine einzige**, der Bund publiziert das nicht
> auf Rumantsch. Fehlt die Sprachadresse, steht die deutsche **mit sichtbarem Vermerk**.
> 🛑 Der erste Versuch hatte die Slugs aus dem deutschen Pfad abgeleitet (`/fr/primes`): alle
> 404. Das misst die eigene Vermutung. **Eine fremde URL holt man aus der fremden Seite.**
>
> **Zweiter Commit in #256: die Startseite trug fünf tote hreflang-Zeilen** auf `?lang=…`.
> Der `canonical` in `index.html` steht **statisch** auf `/` und gilt auch für `?lang=fr` —
> Google folgt der Alternative, findet dort `canonical: /` und verwirft sie. Dieselbe Falle,
> die am 20.09. die Sitemap gekostet hat. Raus, samt alleinstehendem `x-default`.
> Der Wächter in `src/i18n/__tests__/i18n.test.js` wurde **nicht gelöscht, sondern
> umgedreht und an die Ursache gebunden**: solange der canonical statisch ist, darf dort
> kein hreflang stehen — wird er dynamisch, schlägt der Test an.
>
> 🛑 **Offener Entscheid, bewusst nicht mitgemacht:** `src/main.jsx:631` setzt `canonUrl`
> weiterhin auf `?lang=`. Der Code läuft heute nicht (er sitzt hinter dem Gate), bringt den
> Widerspruch aber zurück, sobald das Gate fällt. Gehört mit **K105** auf denselben Tisch.
>
> **Belegt auf dem Zweig:** 2648 Tests grün (137 Dateien) · lint sauber · `check-seo.sh`
> 0 Fehler / 0 Warnungen über alle 25 Seiten · **Bundle 64,96 kB von 65 — unverändert**,
> statische Seiten kosten am Startpfad null Bytes · der gegengelesene **deutsche Text ist
> unberührt**, `<main>` aller fünf Seiten zeichengleich gegen `origin/main` gemessen.
>
> ⚠️ **Der Vorschau-Server täuscht.** `vite preview` hat einen SPA-Rückfall: `/fr/…` gibt
> 200, ein erfundenes `/xy/…` **auch**. Dort ist ein Statuscode wertlos. Der echte Apache
> hat den Rückfall nicht (belegt: `wartung.html` 200 gegen erfundenen Pfad 404).

> ### 🔎 SEO: der Gate-Entscheid ist gefallen — sechs PRs gemergt, **nichts davon live** (2026-09-21, nachts)
>
> **Gemessen, nicht angenommen:** `main` = `1d9127d`. Live antwortet weiterhin
> `index-nd0WhuaA.js` mit **18 Wörtern** im Body, und alle fünf neuen Pfade liefern
> **HTTP 404** — Gegenprobe mit erfundenem Pfad ebenfalls 404, die Messung unterscheidet
> also. **Der Deploy steht aus und ist Stebler Studios' Schritt.**
>
> **Der Befund, der die Sitzung ausgelöst hat:** Das Beta-Gate sperrte **jeden** Crawler
> aus, auch Googlebot — `BetaGate` umschliesst die ganze App, und Google hat weder Code
> noch `localStorage`. Ein JS-loser Crawler sah **18 Wörter, und die waren eine
> Fehlermeldung**. Die sprachabhängige Kopf-SEO in `main.jsx` läuft nie, weil sie in
> `AppInner` sitzt, einem Kind von `BetaGate`; alle fünf `?lang=`-URLs lieferten
> byte-identisches Deutsch. Voller Befund mit Messprotokoll:
> `docs/audits/seo-audit-2026-09-20.md`.
>
> **Entscheid von Stebler Studios:** öffentliche Erklärseiten **vor** dem Gate, die App dahinter.
> Das Gate bleibt — es steht nur nicht mehr vor allem.
>
> 🛑 **Sechs Dinge, die die nächste Sitzung wissen muss:**
> 1. **Die fünf Seiten sind erzeugt, nicht von Hand geschrieben.** Quelle
>    `scripts/seiten-inhalt.mjs`, Generator `scripts/build-seiten.mjs` (`npm run seiten`,
>    `--pruefen`). Das Ergebnis ist **committet** — wer `public/<pfad>/index.html` von
>    Hand ändert, bricht den Test. **Auch `public/sitemap.xml` kommt von dort**; sie kann
>    nicht mehr von der Seitenliste abdriften (die Drift war dreimal passiert).
> 2. **Auf diesen Seiten stehen keine Zahlen** — keine Beträge, Fristen,
>    Einkommensgrenzen, Prozentsätze. Nicht aus Vorsicht: sie sind kantonal verschieden
>    und ändern jährlich, auf einer statischen Seite veralten sie unbemerkt. Ein Test
>    setzt das durch; das sichtbare Prüfdatum hat **eine benannte Ausnahme**, keine
>    weichere Regel.
> 3. **`check-seo.sh` prüft die fünf Seiten mit** und bricht den Deploy ab, wenn eine
>    fehlt oder nicht in der Sitemap steht. Erprobt, indem eine aus `dist/` entfernt wurde.
> 4. **Zwei Prüfer fanden zwei echte Sachfehler**, beide nicht auf den neuen Seiten,
>    sondern in der ausgelieferten App: «Wer EL bezieht, ist von den Prämien befreit»
>    (falsch — ELG Art. 10 Abs. 3 lit. d: Pauschalbetrag in Höhe der Durchschnittsprämie,
>    höchstens die tatsächliche) und «Die SKOS-Richtlinien **bestimmen** die Höhe»
>    (sie empfehlen). Behoben in allen fünf Sprachen, PR #254.
>    **Die Prüfer sind keine Formsache.**
> 5. **Drei Schritte hängen an Stebler Studios' Konto, nicht am Code:** das
>    GitHub-Website-Feld dieses Repos zeigt auf `ordnung-ruhe-neu.vercel.app` statt auf
>    malojaplana.ch (der stärkste Backlink der Marke, und er zeigt woandershin) · diese
>    Vercel-Adresse ist noch live (HTTP 200, älterer Build) · **Search Console ist nicht
>    eingerichtet** — ohne sie ist nicht messbar, ob Google die Seiten aufnimmt.
> 6. 🛑 **Offen, Entscheid:** Art. 3 Abs. 1 lit. s UWG verlangt eine **Kontaktadresse**.
>    Auf `/rechtliches/` stehen Name, Stadt und E-Mail, **keine Strasse** —
>    `docs/legal/impressum.md` hat dieselbe Lücke, neu ist nur, dass sie ab dem Deploy
>    öffentlich und indexierbar dasteht.
>
> **Nach dem Deploy zu prüfen** (sonst gilt es nicht): die fünf Pfade müssen 200 liefern,
> ein erfundener 404, die Startseite ~320 Wörter statt 18, und das Bundle darf nicht mehr
> `index-nd0WhuaA.js` heissen. Danach `bash scripts/indexnow-ping.sh`.

> ### 🌳 Der Lebensbaum ist räumlich — und live gegengeprüft (2026-09-20 abends)
>
> Auf dem Dashboard steht der Baum unter «Was aus Ihren Angaben wächst» jetzt dreidimensional:
> ein Ast je Kapitel, jede Frucht die Schweizer Sorte ihres Lebensbereichs, und jeder Ast reift
> mit dem Ausfüllstand **seines** Kapitels. **Räumlich ist der Standard**; wer auf flach stellt,
> bekommt die Wahl gemerkt (`or5_baumAnsicht`) und lädt three.js gar nicht erst. Ohne
> 3D-fähiges Gerät — und bei jedem Fehler im Szenenaufbau — erscheint der bisherige flache Baum.
>
> **Live belegt, nicht angenommen:** `index-nd0WhuaA.js` verweist auf **`Baum3D-KpQjzqKK.js`**,
> das mit **HTTP 200 / 144 490 Bytes** ausgeliefert wird; **Gegenprobe mit erfundenem
> Dateinamen → 404**. Der Schlüssel `or5_baumAnsicht` steht im Live-Bundle.
>
> 🛑 **Drei Dinge, die die nächste Sitzung wissen muss:**
> 1. **three.js ist die dritte Abhängigkeit überhaupt** (nach react/react-dom) und wird beim
>    Öffnen des Dashboards nachgeladen — rund 141 KB gzip, weil räumlich Standard ist.
> 2. **Die Startdatei hat kaum noch Luft:** 64,96 kB gegen die 65-kB-Grenze. Die nächste
>    Änderung an Code, der beim Start lädt, reisst `npm run size` in der CI. Die Grenze gehört
>    bewusst neu gesetzt, nicht beiläufig, wenn sie rot wird.
> 3. **Anspruchs-Ringe sind bewusst vertagt** (Oktober). Dabei gefunden und **noch offen**:
>    für ZH/BE/AG/SG rechnet ein nachgeladenes Kantonsmodul; solange es lädt, liefert
>    `calculateIPV` `anspruchMoeglich: kkPremium > 0` — der Ring am **flachen** Baum blitzt also
>    heute auf, ohne dass ein Anspruch gedeckt ist. Das widerspricht dem Guardrail in
>    `data/anspruchSignale.js` («Nie ein Ring ohne gedeckten Anspruch»). Eigener PR nötig.
>
> Herleitung, Messwerte und elf Runden Messfehler: `docs/MESSUNG-baum-3d-2026-09-20.md`.

> ### ✅ DER DEPLOY-RIEGEL IST WEG (20.09.2026, 16:33)
>
> Kurzzeitig stand hier eine Warnung: `main` trug 0.1.38-beta **mit** einem Rechenfehler in
> Zürich — der Deckel nach § 4 Abs. 3 EG KVG entfiel mit Kindern ganz
> (`const deckel = !gruppe ? praemie : Infinity;`). Nachgerechnet (Region 1, Einkommen 0,
> Prämie 300/Mt., ein Kind): der erwachsenen Person wurden **5'428** angerechnet, obwohl ihre
> Prämie **3'600** beträgt — rund **1'776 Franken zu viel im Jahr**.
>
> **PR #242 hat das behoben**, gegen `main` nachgerechnet: **4'894** statt 6'670, ohne Kind
> unverändert 3'600. Die fehlerhafte Zeile kam mit `c08fa4f` (19.09.), war **nie live** und
> ist jetzt weg. **0.1.38-beta ist damit deploybar.**
>
> 🛑 **Die Lehre, die bleibt:** Der Fehler überlebte einen Umbau, der sein Nicht-Verändern
> über 78'995 Eingabe-Kombinationen **belegte** — und bekam dabei einen Kommentar, der ihn
> begründete, als wäre er ein Entscheid. *Zeichengleich heisst «nichts verändert», nie
> «geprüft».* Beim nächsten Umbau: den Fachprüfer auf **alle berührten** Kantone ansetzen,
> nicht nur auf den neuen.

> ### ⭐ AKTUALISIERUNG 2026-09-20 (K31: fünf Kantone + gemeinsamer Rahmen, 0.1.38-beta bereit)
>
> **Gemergt (7 PRs):** #234 Doku 0.1.37 · #235 Vite 4.5 → 7.3.6 · #236 ZH · #239 BE + AG
> (Nachtrag, siehe unten) · #240 Rahmen + SG · #241 Release 0.1.38-beta.
> **Nicht deployt.** `deploy.sh` von `main` ist Stebler Studios' Schritt.
>
> **K31 — fünf Kantone rechnen nach ihrem eigenen amtlichen Modell:**
> ZH (Eigenanteil 8,4/10,5 %) · BE (Stufentabelle) · AG (Richtprämie − 17,5 %) · SG
> (Belastungsgrenze, steigt mit dem Einkommen) auf `main`; **VD fertig auf
> `feat/k31-ipv-vd`, bewusst ohne PR**, bis das OVAM die Formeln bestätigt.
> Neu `src/config/kantonsModell.js` — der gemeinsame Rahmen: fünf Regeln, die bei 26 Kantonen
> 130 Kopien geworden wären, liegen an einer Stelle. Neu `scripts/ipv-abdruck.mjs`: zeichnet
> das Rechen-Verhalten über 78'995 Eingabe-Kombinationen auf, als Beleg für
> verhaltensgleiche Umbauten.
>
> **Der Fehler, der die Runde prägte:** Ohne erfasste Krankenkassenprämie fiel der gesetzliche
> Deckel still weg — die App zeigte die Obergrenze statt des Anspruchs (in AG gemessen bis
> 40 % zu viel). Betraf **alle vier** Kantone mit Deckel; VD fiel zuerst durchs Raster, weil
> sein Zweig in keinem PR lag. 🛑 **SG ist der Gegenfall: dort gibt es gar keinen Deckel**
> (weder sGS 331.538 noch 331.111 kennen einen) — darum die benannte Konstante
> `KEIN_PRAEMIENDECKEL`, damit das Auslassen als Entscheid lesbar ist.
>
> **Offene Fragen an vier Ämter:** `docs/sources/FRAGEN-AN-DIE-AEMTER.md`, fünf Punkte
> (SVA ZH · ASV BE · OVAM VD · SVA AG · SVA SG).
>
> 🛑 **Zwei Merge-Fallen, die diesen Tag gekostet haben:**
> 1. **Gestapelte PRs hängen nicht von selbst um.** #237 und #238 landeten in ihren
>    Basis-Zweigen statt auf `main`; nur ZH war da. GitHub hängt erst um, wenn der Basis-Zweig
>    **beim Mergen gelöscht** wird. Repariert mit #239. Seither: **flache PRs auf `main`**,
>    und nach jedem Merge an der Quelle nachmessen (`git cat-file -e origin/main:<datei>`),
>    nicht dem «merged»-Häkchen glauben.
> 2. **Ein verhaltensgleicher Umbau beweist nicht, dass das Verhalten richtig war.** Der
>    Abdruck belegte, dass #240 nichts änderte — der ZH-Deckelfehler war da längst drin und
>    bekam beim Umbau sogar einen erklärenden Kommentar. Siehe #242.

> ### ⭐ AKTUALISIERUNG 2026-09-19 (0.1.37-beta live)
>
> **Deploy 19.09.** aus `335a557` (#230–#233), per `curl` belegt: 164/164 Build-Dateien 200, altes `index-c80eed98.js` 404, erfundener Name 404, `index.html`/`sw.js`/`theme-init.js` zeichengleich mit dem Build, `sw.js` Cache `maloja-plana-fc8ee6ec`, Header HSTS/CSP/Permissions unverändert. Live im Browser (Beispiel): Footer v0.1.37-beta, UR «gilt für HSK», TI «Gesetzessammlung», Konsole leer; Beispiel verlassen → `/`, localStorage leer.
> **Inhalt:** Entscheid-Block 19.09. (K81/K83/K100/K105 → Oktober, K82/K96/K99/K101/K106 gebaut) + K86–K98, K102, K103 + Herzensempfehlung utopi. Deploy-Gate 6 Prüfer je 0 🔴. Details: CHANGELOG `[0.1.37-beta]`, Bau-Liste §24.
> **Offen:** K107–K115 (Bau-Liste §24), Oktober-Kasten im Studio-Fahrplan. Push-Regel bis 30.09.: Claude darf Arbeitszweige + Entwurfs-PRs pushen; Merge/Deploy = Stebler Studios.

> ### ⭐ AKTUALISIERUNG 2026-09-17, 16:37 (0.1.36-beta live)
>
> **Deploy 16:32** aus `6546358` (#224 K91–K93, #226 K80, #227 Release mit Gate-Korrekturen), per `curl` belegt
> (164/164, alt 404, Gegenprobe 404, vier Kerndateien zeichengleich) und im Browser (Beispiel, Notfall-QR mit jsQR gelesen).
> **K80 war grösser als gedacht:** die eingebettete QR-Bibliothek kodierte ab dem ersten Umlaut falsch (B-4). Deploy-Gate
> mit sechs Prüfern, 0 Blocker; übernommen: Weiterfüllen + Fehlend-Zeile, Medizin zuerst (Entscheid), kein Klartext-Tooltip,
> Emoji, ehrlicher QR-Hinweis. Deploy-Wächter in `.claude/settings.json` (lokal, nicht in git) zeigte auf den falschen Ordner → korrigiert.
> **Als Nächstes:** K86–K98, K31. **Entscheide offen:** K81–K83, K96, K99; neu: «Noch nicht»-Antworten im Notfall-QR weglassen?
> Hinweis «für alle lesbar» auch bei KK- und Organspende-QR? Beta-Zugangscode im Klartext in einer Doku-Datei (K105)? **Oktober:** E42, E1, E3, K62 Punkte 1/3/5, Jurist:in, Studio-Livegang.

> ### ⭐ ABSCHLUSS 2026-09-17, 15:10 (Sitzung «Entscheid-Runde bis Oktober, 0.1.35»)
>
> **Entschieden (Auswahl-Dialog):** E40, E41, K45 (alle drei), K58-Ladehinweis, K62 nur 2+4 (1/3/5 Oktober),
> E1/E3 Oktober, Studio-Website `noindex` bis Oktober, Morgenlauf-Restregeln «nächste Woche» (Bau-Liste §21).
> **Live:** 0.1.35-beta (#219–#222). **Header komplett** inkl. O20 (Jahres-Cache `/assets/` + `/fonts/`).
> **Gemergt, nicht live:** #224 K91–K93 (Fussnote ohne «amtlich», SZ mit beiden Werten, Disclaimer im
> Behörden-JSON) → mit dem nächsten Paket deployen (vorher Version anheben + Gate + Marke).
> **Nächste Sitzung beginnt mit:** K80 (🔴 QR im Notfall-Dossier bei langen Angaben) → dann K86–K90, K94.
> **Entscheide offen:** K81 Notfallkontakt Grundordnung · K82 0 in Währungsfeldern · K83 Bundessteuer bei
> verheiratet+direkt · K96 Capacitor. **Hand Stebler Studios:** K85 `no-cache` Einstieg (Server-`.htaccess`).
> **Oktober:** E42, E1, E3, K62 Punkte 1/3/5, K99 Individualbesteuerung, Jurist:in (K48), Gegenlesen fr/it/rm.

> ### ⭐ AKTUALISIERUNG 2026-09-17, 14:45 (0.1.35-beta live)
>
> **Deploy 14:35** aus `cb29a33` (#219–#222: K58-Ladehinweis, E40, E41, K45, K62.2/.4), per `curl` belegt
> (164/164, alt 404, Gegenprobe 404) und im Browser (Beispiel, KVG-Quellen, Konsole leer). **O20 ✅** Jahres-Cache
> für `/assets/` + `/fonts/` aus der Server-`.htaccess`. Vorab-Prüfung (Sicherheit ganze App, Qualität, Recht/Copy,
> Swiss Precision, Links, a11y): 0 Blocker.
> **Als Nächstes (kleiner PR, 0.1.36):** Fussnote `kvg.tpwNote` ohne «amtlich» für OW/NW/SZ · SZ 0.85 nur
> tarifsuisse · Disclaimer im Behörden-JSON (Bau-Liste §22). Dann K80, K86–K90.
> **Entscheide offen:** K81–K83. **Oktober:** E42, E1, E3, K62 Punkte 1/3/5, Jurist:in, Studio-Livegang.

> ### ⭐ ABSCHLUSS 2026-09-17, 14:45 (Sitzung «Oktober-Fokus: Runden 5–9, Header-Durchgang»)
>
> **Heute live gegangen:** 0.1.29 → 0.1.34 (sechs Deploys), zuletzt #211–#216.
> **Header, alle aus der Server-`.htaccess`:** Standort, HSTS 1 Jahr, http→https, www→Hauptadresse, CSP-Header
> mit `frame-ancestors` — alle ✅ gemessen; CSP-Prüfbatterie im Browser 0 Verletzungen (Bau-Liste §20).
> **Nächste Sitzung beginnt mit:** K80 (🔴 QR im Notfall-Dossier fehlt bei langen Angaben) → Release →
> Deploy; parallel O20 Cache-Control (Server, Stebler Studios) nachmessen.
> **Oktober:** E42 (Pensum/Teilzeit-Pauschale), E1, E3, Jurist:in (K48 + E43), IDEEN §14 (Speicherorte, Karten).
> **Gegenlesen offen:** fr/it/rm (K69/K70).

> ### ⭐ AKTUALISIERUNG 2026-09-17, 13:40 (0.1.34-beta live)
>
> **Deploy 13:25** aus `a414f86` (#214–#216), per `curl` belegt (164/164, alt 404, Gegenprobe 404,
> Backup 177). **Demo-Fehler behoben** und live im Browser geprüft. **Header:** M15 (`geolocation=(self)`)
> und HSTS 31536000 live, aus der Server-`.htaccess` (Stebler Studios; `deploy.sh` lässt sie unberührt).
> **Offen im Header-Durchgang:** CSP-Header (O8/K72) · Cache (O20) · `http://` leitet nicht auf https
> weiter, `www.` nicht auf die Hauptadresse (Panel). **Oktober:** E42, E1, E3, Jurist:in (K48 + E43).

> ### ⭐ AKTUALISIERUNG 2026-09-17, 12:50 (0.1.33-beta live)
>
> **Deploy 12:42** aus `db75d59` (#211 + #212), per `curl` belegt: `index-606d23bb.js`, 164/164 Dateien 200,
> altes Bundle 404, zwei Gegenproben 404, `sw.js` mit Cache `maloja-plana-606d23bb`, Tag auch auf origin,
> Backup 173 Dateien. Merkmale von K46, K55, K56, K74 im Live-Code.
> **Inhalt:** K46 Sie-Ansicht durchgehend · K58 Rückfall Deutsch · K55 offline-fähig · K56 Lizenzen ·
> K57 Doku · K67/K68/K71. Vorab-Prüfung für #212: Sprache, Recht, Qualität, je 0 Blocker (#211 ohne Batterie).
> **M4 erledigt** (Postfach `info@` funktioniert laut Stebler Studios) → alle 12 MUSS erledigt.
> **Offen:** Panel-Durchgang · E42, E43 · Bau-Liste §17 (K73, K75–K78) · Gegenlesen K69/K70.

> ### ⭐ AKTUALISIERUNG 2026-09-17, 12:00 (0.1.32-beta live)
>
> **Deploy 11:46** aus `1437feb` (#208 = #204–#207 zusammengeführt + Befund-Fixes), per `curl` belegt:
> `index-297034b6.js`, 161/161 Dateien 200, altes Bundle 404, Gegenprobe 404, Tag auch auf origin,
> Backup 171 Dateien. Merkmale von K49, K60, K61, K64, K65 im Live-Code (Gegenprobe 0).
> **Vorab-Prüfung:** 9 Prüfer, 0 Blocker; K61 in #208 vervollständigt. Bericht in den Studio-Übergaben.
> **Offen:** Bau-Liste §16 (K67–K72, E40, E41) · M4 Postfach · Panel-Durchgang (jetzt inkl. K72).
> **Hauptbundle-Reserve nur noch 2.4 kB** (K67).

> ### ⭐ AKTUALISIERUNG 2026-09-17, 11:25 (0.1.31-beta live, K59)
>
> **K59 gemessen:** Mit 0.1.30-beta blieb die App nach dem ersten Besuch offline leer: Haupt-Skript,
> CSS und Sprache lagen nie im Cache. Lokal mit `vite preview` belegt (Server gestoppt, Neuladen → `#root` leer).
> **#200** behebt das (Install legt die Assets der Startseite ab, die Seite meldet schon Geladenes,
> `ignoreVary`, Startseiten-Ersatz nur für Seitenaufrufe). Danach, ebenfalls lokal: Server gestoppt,
> Neuladen → Startseite erscheint. Sicherheits-Prüfer: 0 Blocker; unbekannte `/assets/` liefern live 404.
> **Deploy 11:14** aus `672d8af` (#201 hob die Version), per `curl` belegt: `index-c2f8af36.js`,
> 159/159, altes Bundle 404, Gegenprobe 404. Live im Browser (Beispiel-Modus): 18 Cache-Einträge inkl. Einstieg.
> **Merker:** Vor jedem Deploy prüfen, ob die Version in `package.json` schon getaggt ist (heute zweimal gefehlt).

> ### ⭐ AKTUALISIERUNG 2026-09-17, 11:10 (0.1.30-beta live)
>
> **Deploy 10:55** von `main` = `b20cd0b` (Hand von Stebler Studios), Tag `v0.1.30-beta` vom Lauf
> gesetzt (auch auf origin). Per `curl` belegt: `index-98d2d140.js` = lokaler Build, **alle 159
> Build-Dateien live 200**, altes `index-91c30770.js` → 404, erfundener Name → 404, `0.1.30-beta`
> im Bundle, Sitemap `lastmod` 2026-09-17. Merkmale von #186–#198 im ausgelieferten Code (Gegenprobe 0).
> Backup `20260917-105542` = 171 Dateien.
> **Vor dem Deploy:** Prüf-Batterie 9/9 über `2fcf409..0b467da`, ein Blocker (Version nicht angehoben),
> behoben in #198 zusammen mit der Löschweg-Frist (4 Prüfer). Gate auf `b20cd0b` erneut grün, Marke geschrieben.
> Die ⚠️/💡 stehen in der Bau-Liste §15.
> **Live unverändert aus dem Panel:** HSTS `16000000`, `geolocation=()`, kein `cache-control`, kein CSP-Header
> → Panel-Durchgang (O20 · HSTS · M15 · O8) weiter bei Stebler Studios, danach PageSpeed neu.
> **Offen:** M4 Postfach `info@` · Bau-Liste §13–§15 (K49–K66).

> ### ⭐ AKTUALISIERUNG 2026-09-17, 02:10 (PageSpeed-Befund, #191 gemergt, nicht live)
>
> **Anlass:** PageSpeed Insights 16.09. 18:30 für `https://malojaplana.ch/` (Mobil): Leistung 98 ·
> Barrierefreiheit 100 · Best Practices 96 · SEO 100. **#191** (`c7f1282`, Merge `da7c5c3`):
> `frame-ancestors 'none'` aus der Meta-CSP in `index.html` entfernt (wirkte dort nie, Konsolenfehler);
> Clickjacking-Schutz bleibt der Panel-Header `X-Frame-Options: SAMEORIGIN`. Doku nachgeführt
> (SECURITY, Checkliste, DSFA-Kurzfassung, SECURITY_ARCHITECTURE), Bau-Liste O8 ergänzt, **O20 neu**.
> **Geprüft:** vitest 1750/1750, Build ok, `dist/` lokal ohne Konsolenfehler; Gegenprobe (Direktive per
> JS eingefügt) erzeugt genau den Lighthouse-Fehler. **Live noch mit Direktive** (`curl` 02:08: 1 Treffer,
> Bundle `index-91c30770.js`) — kommt mit dem nächsten Deploy.
> **Befund:** Cache-Control für `/assets/` und `/fonts/` fehlt live (252 KiB). Geht **nicht** über
> `public/.htaccess`: `deploy.sh` löscht sie (Infomaniak liefert sonst 503). Alle Live-Header kommen
> aus dem Infomaniak-Panel → daher auch die Abweichung `geolocation=(self)` (Repo) vs `()` (live).
> **Panel-Durchgang für Stebler Studios:** O20 (Cache `/assets/`+`/fonts/` 1 Jahr `immutable`, nicht
> für `index.html`/`sw.js`/`theme-init.js`) · HSTS auf `31536000` · M15 `geolocation=(self)` · O8 CSP-Header
> mit `frame-ancestors 'none'`. Nach dem Deploy PageSpeed neu laufen lassen (Erwartung: Best Practices ↑).
> **Datenschutz:** Indexierung/Search Console verlangt keine Änderung der Datenschutzerklärung (keine
> Cookies, CSP self-only, localStorage und Server-Logs sind genannt). Kleine Präzisierung angeboten,
> nicht umgesetzt: «Eingaben werden nie an einen Server übertragen» statt «keine Daten».

> ### ⭐ AKTUALISIERUNG 2026-09-17, früh (0.1.29-beta live, R4 gemergt)
>
> **Deploy 01:46** von `main` = `2fcf409` (Hand von Stebler Studios), Tag `v0.1.29-beta` vom Lauf
> gesetzt. Per `curl` belegt: `index-91c30770.js` = lokaler Build, **alle 159 Build-Dateien live 200**,
> altes `index-2301b4b1.js` → 404, erfundener Name → 404, `0.1.29-beta` im Bundle, Teil
> `kantonaleSteuerdaten-41e98bdc.js` 200, Merkmale von #173–#185 im ausgelieferten Code (Gegenprobe 0).
> Backup `20260917-014608` = 165 Dateien. Sitemap-`lastmod` weiter 2026-09-14.
> **Live damit:** #161–#170 (Nachmittag 16.09.) und #172–#185 (Abend): Kantonssteuer als ESTV-Tabelle,
> Bundessteuer mit ESTV-steuerbarem Einkommen, IPV ohne Beleg ohne Betrag, Vermögensfreibetrag je
> Kanton, Sicherung verschlüsselt als Voreinstellung, Löschweg, «trifft nicht zu», Hauptbundle 61 kB.
> **Vor dem Deploy:** Prüf-Batterie 9/9 über `2aaeff5..0c9cc43`, kein Blocker; Befunde in #185
> (darunter: `pii-scan.sh` verdeckte Namen in Zeilen mit «Stebler Studios» — behoben).
> **Danach gemergt, nicht live:** #186 (R4 Hinweise/Robustheit), #187 (R4 Steuer-Annahmen).
> **Danach auch gemergt:** #188 («öffnet in neuem Tab», fr/it Sie/Du in `legal.*`) und #189 (diese Doku). **Nächster Deploy** bringt #186–#188. **Offen:** Bau-Liste §13 (K49–K53) und §12.
> Merker: der Haupt-Checkout liegt unter `~/Claude/Projects/maloja plana/maloja-frontend`
> (nicht mehr `~/Projects`).

> ### ⭐ AKTUALISIERUNG 2026-09-16, 18:00 (Entscheid-Runde gemergt, Deploy gestoppt)
>
> **Gemergt seit 12:23:** #161 IPV-Belege je Kanton · #162 Voll-Review-Rest · #163 CSV-Formelschutz
> (E14) · #164 Rechts-Doku an den Code (K28) · #165 Steuerkanton (B-2/E23) · #166 Freibetrags-Belege ·
> #167 + #168 Prämienverbilligung ohne Beleg ohne Betrag (E9) und Schnellcheck-Übergabe (B-1/E22) ·
> #169 + #170 Vermögensfreibetrag je Kanton.
> **Deploy 17:45:** `dist/` wurde gebaut (`index-3b23d185.js`), danach kein neues Backup und keine
> Änderung live — Signatur des Tors «Rollback-Backup fehlgeschlagen» (`deploy.sh` ab Z. 150: der
> leere Backup-Ordner wird gelöscht, `.deploy-backups/` trägt den Zeitstempel 17:45). Die genaue
> Meldung stand im Terminal von Stebler Studios und ist nicht belegt. **Nächster Schritt:** nach dem
> Merge dieses PRs `git pull`, `bash deploy.sh` erneut; bei erneutem Abbruch die Meldung sichern
> (Login · Netz · Zeitüberschreitung). `DEPLOY_OHNE_BACKUP=1` nur bewusst.
> **Nach dem Deploy:** Bundle-Hash prüfen, die neuen Zeilen in `FEATURES.md` auf `deployed`,
> B-1 und B-2 in `BUGS.md` nach «Zuletzt behoben», Tag `v0.1.29-beta` prüfen.
> **Gerettet:** §8.7 der Bau-Liste (Teil 7, O15–O19) lag nur auf dem Zweig
> `docs/bauliste-8b-audit-teil-1-6` (Commit nach dem Merge von #143) und kommt mit diesem PR nach `main`.
> Seine beiden Entscheide heissen dort jetzt **E32/E33** (auf dem Zweig E20/E21); §9 behält E20/E21,
> weil Stebler Studios am 16.09. auf §9-E20 geantwortet hat.
> **Entscheide vom 16.09. abends** (E10, E17, E18, §9-E20, E27–E30, K13, E3) stehen in Bau-Liste §10.
> **Offen und Oktober:** Bau-Liste §10.

> ### ⭐ AKTUALISIERUNG 2026-09-16, 12:30 (0.1.28-beta live)
>
> `bash deploy.sh` von `main` (`2aaeff5`) um **12:23**, Hand von Stebler Studios; der Lauf hat das
> Tag `v0.1.28-beta` selbst gesetzt. Per `curl` 12:25 belegt: `index-2301b4b1.js` = lokaler Build,
> alle 118 Dateien live 200, `index.html` · `theme-init.js` · `sw.js` · `sitemap.xml`
> prüfsummengleich, altes Bundle `index-f4a79e77.js` → 404, erfundener Name → 404, `0.1.28-beta`
> im Bundle. Merkmale von K20 und K22 in den ausgelieferten Teilen gefunden. Backup
> `20260916-122343` = 165 Dateien. **Nicht im Browser geprüft:** der Browser-Tab hielt die echte
> Sitzung von Stebler Studios; dort wird nichts angeklickt. Die Sichtproben mit Zugangscode
> (K3, K5, K12, K20, K24) bleiben bei Stebler Studios. B-3 steht jetzt unter «Zuletzt behoben».

> ### ⭐ AKTUALISIERUNG 2026-09-16, 12:10 (K20 – K25 gemergt, nicht deployt)
>
> Fünf PRs, alle mit grüner CI: **#153** «ZIP» aus der Doku (K21) · **#154** Rundung und
> Erhebungsgrenze der Bundessteuer (K23) · **#155** Export-Vorschau vor sechs weiteren Ausgaben
> (K20) · **#156** Beispiel-Modus traf echte Dokumente, Bug B-3 in `BUGS.md`, dazu die leisere
> Demo (K24, K25) · **#157** Tardoc 2026 für 14 weitere Kantone (K22).
> Vier Agenten waren zwischendurch am Nutzungslimit abgebrochen; ihre angefangene Arbeit lag
> unkommittiert in den Arbeitskopien und wurde weitergebaut, nichts verworfen.
> **Vor dem Deploy:** `git pull` im Haupt-Checkout. **Nach dem Deploy:** die neuen Zeilen in
> `FEATURES.md` per Bundle-Hash prüfen, Tag `v0.1.28-beta` setzen, B-3 in `BUGS.md` nach «Zuletzt
> behoben» schieben. Offene Entscheide: Bau-Liste §9, neu E28 – E31.

> ### ⭐ AKTUALISIERUNG 2026-09-15, 23:30 (K-Runde live)
>
> `bash deploy.sh` von `main` (`f482576`) um **23:25**, Hand von Stebler Studios. Per `curl` belegt:
> `index-f4a79e77.js` = lokaler Build, alle 118 Dateien aus `dist/assets` live 200, `index.html` ·
> `theme-init.js` · `sw.js` · `sitemap.xml` prüfsummengleich, altes Bundle `index-4a2ca1ae.js` → 404,
> erfundener Name → 404. Merkmale je K-Punkt in den ausgelieferten Dateien gefunden (BFS-Link,
> VVG 35a, Vorschau-Titel, Demo-Knopf, Elterntarif, Generika 40 %, Tardoc ZH .91 / BE .86); «ZIP-Datei»
> kommt im deutschen Sprach-Teil nicht mehr vor. Backup `20260915-232551` = 162 Dateien, 116 in `assets/`.
> **Offen:** eigene Versionsnummer für diesen Stand (0.1.28-beta, Release-PR + Tag), Entscheide der
> Bau-Liste §9.

> ### ⭐ AKTUALISIERUNG 2026-09-15 spätabends (K-Runde gemergt, nicht deployt)
>
> Acht K-Gruppen parallel in eigenen Arbeitskopien gebaut, je ein PR mit grüner CI: #142 (K4, K15)
> · #144 (K12 Elterntarif) · #145 (K3, K17) · #146 (K5, K6, K16, **offen**) · #147 (K1, K2) ·
> #148 (K14 Datenquellen 2026) · #149 (K9 – K11) · #150 (K7 Demo). Dazu aus einer anderen Sitzung
> #141 und #143 (Fremd-Audit, Bau-Liste §8). Stand je Punkt und die neuen Fragen E20 – E27:
> Bau-Liste §9.
> **Vor dem nächsten Deploy:** #146 mergen, dann `git pull` im Haupt-Checkout. **Nach dem Deploy:**
> die K-Zeilen in `FEATURES.md` per Bundle-Hash auf `verified-live`, Klick-Proben für die
> Export-Vorschau (K3) und die Demo (K7), Blick hell und dunkel auf die Icons (K5).

> ### ⭐ AKTUALISIERUNG 2026-09-15 spätabends (Deploy 0.1.27-beta gelandet)
>
> `bash deploy.sh` von `main` (`f368fbb`) um **22:14**, Hand von Stebler Studios. Per `curl` 22:20
> belegt: `index-4a2ca1ae.js` 200 und gleich wie `dist/`, `0.1.27-beta` im Bundle, `index-2d6da893.js`
> → 404, erfundener Name → 404, Sitemap 200. Damit sind **#133 · #134 · #135 · #136** live; ihre
> Zeilen in `FEATURES.md` stehen auf `verified-live`. Tag `v0.1.27-beta` zeigt auf `f368fbb` und
> liegt auf origin (`RELEASE.md` Schritt 6 erledigt). Bau-Liste §7: M3 · M10 · M14 erledigt.
> **Offen aus der Bau-Liste:** M4 (Postfach `info@`, Hand), M13/E9 (IPV-Beträge), M15 (Panel:
> `Permissions-Policy`), K1–K7 · K9–K17, Entscheide E1 · E3 · E9–E12.

> **Merke zur Stand-Zeile:** Wer sie am Sitzungs-Ende via PR nachzieht, verschiebt `main` mit
> dem eigenen Merge erneut — die Zeile ist also im Moment des Mergens schon eine Kommastelle
> alt. Das ist normal und kein Fehler. Verlässlich ist die Aussage „`main` = Stand nach PR #N";
> der exakte Hash gehört immer per `git fetch && git log --oneline -1 origin/main` gegengeprüft,
> nie aus dieser Datei abgeschrieben.

> ### ⭐ AKTUALISIERUNG 2026-09-15 abends (Bau-Liste M1–M12, Voll-Review Stufe L, acht PRs gemergt — nicht deployt)
>
> **`main`: `531332b` → `2be5338`.** Acht PRs, alle mit grüner CI, gemergt von Stebler Studios:
> **#131** Q3-Wartungsprotokoll · **#132** Bau-Liste `docs/BAULISTE-2026-09-30.md`, Bug-Eingang in
> `BUGS.md`, wageClaim-Zettel, DSFA-Entwurf · **#133** Backup-Restore-Härtung · **#134** Fixes aus dem
> Voll-Review (OR 266l, ruhige Schulden-Copy, ALV Sie/Du, Kontrast, Brief-Escape, FileReader,
> CI-permissions, Datenschutz-Texte, petition.ch) · **#135** Glyphen → Icons, erste Hälfte · **#136**
> AHV-Aufschub nach Art. 55ter AHVV + Referenzalter-Platzhalter · **#137** Befund-Liste
> `docs/audits/voll-review-L-2026-09-15.md`, Bau-Liste §7, Vornamen aus Repo-Doku entfernt ·
> **#138** Rechts- und Security-Doku auf Code-Stand.
>
> **Nicht live.** Live liefert weiter `index-2d6da893.js`. Der nächste Deploy bringt die
> App-Änderungen aus #133–#136; danach die vier `built`-Zeilen in `FEATURES.md` auf `verified-live`
> (Bundle-Hash gegen frischen Build) und das Tag `v0.1.27-beta` setzen.
>
> **Vor dem Deploy:** `git pull` im Haupt-Checkout (steht lokal noch auf `4b922ac`) · `/maloja-predeploy`
> für den neuen HEAD · `bash scripts/pii-scan.sh` mit lokaler Deny-Liste — erwartet 0 Treffer, seit
> #137 belegt. Ohne #137 hätte das PII-Gate in `deploy.sh` angehalten.
>
> **Voll-Review Stufe L:** 11 🔴 · 30 ⚠️ · 22 💡; 10 der 11 🔴 behoben und gemergt. **Offen:**
> `CANTONAL_IPV` ist mustergeneriert und zeigt trotzdem «Berechtigt» und einen CHF-Betrag →
> Entscheid E9 (Bau-Liste M13).
>
> **Offen bei Stebler Studios** (Bau-Liste §7): Deploy · Postfach `info@` + Testmail (M4) ·
> Infomaniak-Panel `geolocation=(self)` für die Notfall-Vorlesekarte (M15) · Analytics-Zeile für
> Issue #123 · Entscheide E1 und E9–E12.
>
> ⚠️ Zwei Merker aus der Sitzung: Force-Push ist per `.claude/settings.json` gesperrt — bei einem
> Rebase-Konflikt auf einem gepushten PR-Zweig `merge origin/main` statt Rebase. `npm ci` scheitert
> in der CI am Lockfile (esbuild-0.28-Plattformpakete fehlen) → erst Lockfile erneuern (Bau-Liste K15).

> ### ⭐ AKTUALISIERUNG 2026-09-15 (Branch-Wald leer, Aufräumen gemergt, Sitemap nachgezogen)
>
> **`main`: `aee402e` → `0cc8e80`.** Zwei PRs: **#127** (Stand-Doku 14.09.) und **#128**
> (`fix/deploy-assets-aufraeumen`: `deploy.sh` spiegelt nach dem Upload ein zweites Mal nur
> `assets/` mit `--delete`, nicht-fatal, im Stage-Modus übersprungen; dazu
> `scripts/aufraeumen-trockenlauf.sh`). Alle sechs Zweige gelöscht, jeder per `merge-base` als
> in `main` enthalten belegt, Gegenprobe vorher mit dem damals offenen Zweig. **Kein offener
> Feature-Branch mehr, keine offenen PRs.**
>
> **Trockenlauf gegen die Produktion, 15.09.** (Stebler Studios, `mirror --delete --dry-run`
> auf `assets/`): würde **5535 verwaiste Dateien entfernen** und **115 aktuelle ersetzen**,
> lftp-Summe `Removed: 5535 files`, `Modified: 115 files`, kein aktuelles File in der
> Löschliste; Gegenproben: Juli-Bundle `index-1fb26e10.js` drin, aktuelles `index-2d6da893.js`
> nicht. **Erster echter Lauf: Deploy 15.09. 15:52 aus `0cc8e80`** (Stebler Studios, noch vor
> dem Merge dieses PRs). Belegt per `curl` 16:05: die drei Stichproben aus der Löschliste
> (`index-1fb26e10.js` Juli-Bundle, `index-2340fe54.js` August-Bundle, `AblaufSchale-00e61fd0.js`)
> → **404**, aktuelles `index-2d6da893.js` → 200, erfundener Name → 404. Das Backup
> `20260915-155206` (5696 Dateien, 5650 in `assets/`) ist der letzte Stand vor dem Aufräumen;
> das nächste Backup sollte ~150 Dateien spiegeln, in Sekunden statt in vier Minuten.
>
> **`public/sitemap.xml`: `lastmod` 2026-08-13 → 2026-09-14** (Datum des letzten
> App-Deploys, in diesem PR). Ist erst live, wenn deployt. Danach einmal
> `bash scripts/indexnow-ping.sh` — ob der Ping nach dem 14.09.-Deploy lief, ist nicht belegt.
>
> ⚠️ Zwei Messfehler aus dem Trockenlauf, damit sie nicht wiederkommen: (1) die erste
> Skript-Fassung zählte lftp-Meldungen UND Befehlszeilen → 11185 statt 5535; jetzt zählt sie
> `rm`/`get -e` und gleicht gegen lftps eigene Summe ab. (2) «würde senden 0» war die falsche
> Erwartung — lftp ersetzt aktuelle Files mit neuerem mtime, der normale Upload tut dasselbe.

> ### ⭐ AKTUALISIERUNG 2026-09-14 (Deploy gelandet — vier PRs live, `mergen ≠ live` geschlossen)
>
> **`main`: `575c40d` → `aee402e`.** Fünf PRs an einem Tag: **#122** (Stand-Doku nach #121),
> **#124** (`sitemap.xml` `lastmod` 07-09 → 08-13 + IndexNow-Schlüsseldatei + `scripts/indexnow-ping.sh`),
> **#125** (`src/crypto/README.md`, Vault-Entscheid vom 24.08. festgehalten), **#126** (`deploy.sh`:
> das Rollback-Backup ist jetzt ein **Gate** — lftp-Fehler oder leerer Backup-Ordner brechen ab;
> Ausweg nur ausdrücklich per `DEPLOY_OHNE_BACKUP=1`; `RELEASE.md` beschreibt es). Alle gemergt,
> Arbeitsbaum sauber, keine offenen PRs.
>
> **Deployt, 14.09. 18:32 (Zürich), aus `6b17e6b`** (= Stand nach #125). Live liefert seit
> **14.09. 16:32:12 GMT** `index-2d6da893.js` / `index-6b0b5577.css` (HTTP 200), byte-gleich mit
> dem lokalen `dist`; Sicherung `.deploy-backups/20260914-183209`. Gegenprobe: erfundener
> Bundle-Name → 404. **Damit live: #120 (steuerbares Einkommen direkt eingebbar), #124, #125.**
> `#126` kam nach dem Build (`da88589`, 18:34) und berührt nur `deploy.sh` + `RELEASE.md` —
> `git diff 6b17e6b..main` zeigt genau diese zwei Dateien, **kein App-Delta**. Also: `main` ist
> live, ein Deploy hängt **nicht**.
>
> **Einzeln belegt (curl 14.09. 23:55):** IndexNow-Schlüsseldatei live **200** (erfundener
> Schlüssel → 404). `sitemap.xml` live mit `lastmod` **2026-08-13** (5×) — so hat es #124 gesetzt;
> beim **nächsten** Deploy auf das dann gültige Datum ziehen (`public/sitemap.xml`), nicht in
> einem Doku-PR. `bash scripts/indexnow-ping.sh` nach dem Deploy: **nicht belegt, ob gelaufen.**
>
> **Kein Release-Tag gesetzt.** `package.json` steht auf `0.1.26-beta`, letzter Tag `v0.1.26-beta`
> (19.07.) — der Deploy vom 14.09. trägt keinen eigenen Tag.
>
> **Zweige:** vier gemergte Zweige liegen noch lokal und auf `origin` (`docs/crypto-readme`,
> `docs/stand-nach-121`, `fix/deploy-backup-gate`, `fix/sitemap-lastmod`), alle per `merge-base`
> als in `main` enthalten belegt, 0 voraus — dürfen weg, nicht Teil dieses PRs.
> `fix/deploy-assets-aufraeumen` (`a1707a8`, 2 voraus) liegt jetzt **12 Commits hinter `main`**
> und fasst dieselbe `deploy.sh` an wie #126 → vor dem SFTP-Trockenlauf erst auf `main`-Stand
> bringen und den Konflikt auflösen (Merkregel vom 24.08. gilt weiter).
>
> **Lehre des Tages:** der Deploy war um 18:32 erledigt, während Briefing und Übergabe ihn bis
> 22:35 als offen führten — vier Stunden Doku-Rückstand ohne einen einzigen `curl`. Vor jedem
> «Deploy hängt» erst `curl -sI https://malojaplana.ch/` + Bundle-Hash gegen `dist/`, dann
> schreiben.

> ### ⭐ AKTUALISIERUNG 2026-08-24 (zwei Merges + Branch-Wald gerodet)
>
> **`main`: `48ce925` → `4e2ec1d`.** Zwei PRs sind seit dem 14.08. dazugekommen:
> **#119** (Stand-Korrektur 13./14.08.) und **#120** (`feat/reineinkommen-feld` — steuerbares
> Einkommen direkt eingebbar). Beide gemergt, Arbeitsbaum sauber, nichts ungepusht.
>
> **⚠️ Gemergt ≠ live.** Der letzte Deploy stammt vom **13.08.** (`index-2340fe54.js`).
> `main` trägt seither zwei PRs mehr. Das ist **kein Rückstand, sondern der Predeploy-Stand** —
> ein Deploy erfolgt bewusst erst nach der Predeploy-Runde und nur von Stebler Studios.
>
> **Branch-Wald gerodet.** Von 28 Zweigen auf `origin` und 20 lokal ist **einer** übrig:
> `fix/deploy-assets-aufraeumen`. Gelöscht wurden 26 `origin`- und 18 lokale Zweige — alle per
> `git branch -r --merged origin/main` als **vollständig in `main` enthalten** belegt, mit
> Hash-Liste für den Rückweg (ausserhalb des Repos protokolliert). Gegenprobe mit dem
> verbliebenen Zweig: korrekt als *nicht* enthalten gemeldet — die Prüfung unterscheidet
> also wirklich, statt pauschal ✓ zu liefern.
>
> **Offen bleibt genau einer:** `fix/deploy-assets-aufraeumen` (**`a1707a8`**, 2 voraus /
> 0 zurück) ergänzt `deploy.sh` um das Aufräumen verwaister Build-Dateien in `assets/`.
> `bash -n` sauber.
>
> ⚠️ Er lag zwischenzeitlich auf `112de43` und damit **2 Commits hinter `main`** (Abzweig vom
> 14.08., also vor PR #120). Der Diff sah dann aus, als entferne er das Reineinkommen-Feld —
> er war nur alt. Da `deploy.sh --stage` aus dem *ausgecheckten* Zweig baut, hätte der
> Trockenlauf eine veraltete App auf die Stage gestellt. Inzwischen auf `main`-Stand gebracht.
> **Merkregel: einen Feature-Branch vor dem Deployen auf `main`-Stand bringen.**
>
> **Nicht mergen, bevor der SFTP-Trockenlauf gelaufen ist** — der Patch verändert den
> Produktionsweg und braucht Zugangsdaten, die nur Stebler Studios hat.

> ### ⭐ AKTUALISIERUNG 2026-08-13/14 (Stand-Korrektur + Deploy nachgezogen)
>
> **Erst die Wahrheit nachgezogen.** Diese Datei behauptete seit dem
> 29.07. `main`=`74afcc7` mit „offenem PR #116". Beides war überholt: #116, #117 und #118 sind
> alle am **30.07.** gemergt, `main` steht auf **`48ce925`**. Aufgefallen ist es, weil das lokale
> Repo seit dem 30.07. nicht gefetcht war — GitHub führte #118 längst als gemergt, lokal zeigte
> `main` noch `22a2424`. Per `git fetch` + `merge-base` geprüft, lokales `main` nachgezogen.
>
> **`mergen ≠ live` ist geschlossen — am selben Abend deployt.** Eine Stunde nach dieser
> Stand-Korrektur wurde `main` deployt (`bash deploy.sh`, Stebler Studios): die Live-Seite
> liefert seit **13.08. 18:28 GMT** `index-2340fe54.js` == `main`-Build `48ce925` (HTTP 200,
> per `curl` gegen malojaplana.ch verifiziert 14.08.). Die **Zivilstand-Steuer-Säulen (#116)**
> und der **Kapitel-Index-Test (#118)** sind damit **live** — beide Zeilen in `FEATURES.md`
> stehen jetzt auf `verified-live`.
>
> **Offen:** RM-Copy (Rätoromanisch) steht als Erstfassung live und ist noch nicht native
> gegengelesen. Der Rechenweg „verheiratet einzeln" bleibt zahllos bis zum belegten Inkrafttreten
> der Individualbesteuerung (`docs/sources/individualbesteuerung-status.md`).

> ### ✅ AKTUALISIERUNG 2026-07-29 (Deploy nachgeholt + neuer Faden Steuer-Säulen)
>
> **Deploy-Rückstand geschlossen.** Die Predeploy-Runde #115 (`main`=`74afcc7`, gemergt 20.07.)
> war 10 Tage gemergt-aber-nicht-live (Ferien-Lücke). Heute deployt (`bash deploy.sh`, Stebler
> Studios) → Live-Bundle **`index-c7370d19.js` → `index-f66f04c7.js`**, last-modified So 19.07.
> → Mi 29.07. 13:12 GMT, HTTP 200. Per `curl` gegen `malojaplana.ch` verifiziert. `mergen ≠ live`
> ist geschlossen.
>
> **Neuer Faden: Zivilstand-Steuer-Säulen (Probier-Modus).** Branch
> `feat/steuer-saeulen-zivilstand`, **PR [#116](https://github.com/steblerstudios/maloja-plana/pull/116)
> offen — nicht gemergt, nicht live.** Neues Bauteil `src/components/SteuerSaeulen.jsx` im
> `TaxCalculator`: ledig / verheiratet gemeinsam (beide amtlich via `vergleicheTarife()`, DBG
> Art. 36) + verheiratet einzeln als **zahllose Platzhalter-Säule**. 409 Tests grün, ESLint
> sauber, size 63.49/65 kB. Copy in allen 5 Sprachen (`tax.saeulen.*`).
>
> **Rechts-Check Individualbesteuerung** (`docs/sources/individualbesteuerung-status.md`): das
> Bundesgesetz wurde **am 8.3.2026 in der Volksabstimmung angenommen** (54,23 % Ja), ist aber
> **noch nicht in Kraft** (Zeitpunkt offen), neuer Tarif nur als Grafik verfügbar, braucht
> Pro-Person-Einkommen → die dritte Säule bleibt korrekt zahllos. Kinderabzug direkte
> Bundessteuer neu 6'800 → 12'000 CHF/Kind (betrifft `steuerRechner.js`, sobald in Kraft).
>
> **Offen:** PR #116 → `/code-review ultra` → Merge → Deploy. RM-Copy nur Erstfassung
> (native gegenlesen). Rechenweg „einzeln" erst bei belegtem Inkrafttreten + Tarif-Stufen.

> ### ⭐ AKTUALISIERUNG 2026-07-20 (Predeploy-Gate gelaufen — 6 Funde behoben)
>
> **Branch `fix/predeploy-runde-2026-07-20`** (3 Commits über `be75049`), noch **nicht gepusht,
> kein PR**. Volles Gate + Review-Batterie über `df70cb1..HEAD` gelaufen: **0 🔴 Blocker**,
> 772 Tests grün (+2), Build/SEO/Size/PII/ESLint sauber, keine neuen Dependencies.
>
> **Behoben:**
> - **Toter Klick** am neu eingebetteten Lohn-Barometer: `incomeType` liegt selbst im Finanzen-
>   Kapitel, der Hinweis navigierte also auf die Seite, auf der man schon stand. Jetzt nur noch
>   klickbar, wenn er woandershin führt (`aktuellesKapitel`-Prop).
> - **Hartcodierte Kapitel-Indizes 2/4** → `CHAPTER_KEYS.indexOf()` + 2 Tests, die die Zuordnung
>   verankern (Umsortierung wird rot statt still falsch).
> - **A11y:** Pfeil in `aria-hidden`-Span (Screenreader las „Rechtspfeil" mit), Touch-Ziel ~38px → 44px.
> - **jsPDF gelöscht** (`public/vendor/jspdf.umd.min.js`, 364 KB): nie importiert, ging aber in jedem
>   Build live, mit ReDoS-Advisory auf 2.5.x. `VENDOR.md` + `third-party-licenses.md` nachgezogen,
>   verbleibende Hash-Pins nachgerechnet.
> - **`window.open` ohne `noopener`** in `PremiumSubsidy.jsx` (einzige von 35 `_blank`-Stellen).
> - **PII:** nackter Vorname in dieser Datei (kam über `07ea86e`, steht damit in `main`) → Rollen-Begriff.
>
> **Bewusst offen gelassen** (systemisch, nicht neu, gehören in den Backlog): Icon-only „✕"-Buttons
> app-weit mit `minHeight: 24px` (destruktive Aktionen auf Mobil), Label/Input-Kopplung ohne
> `htmlFor`, `createPreRestoreSnapshot()` ohne `try/catch` (`backupCrypto.js:193`), unescapte
> i18n-Interpolation `cvGenerator.js:149` (aktuell kein XSS-Weg).
>
> **Keine Freigabe-Marke geschrieben** — die gehört auf den Stand, der wirklich deployt wird, und
> der liegt auf `main`. Reihenfolge bleibt: PR → Merge → `/code-review ultra` → Deploy → live gegenprüfen.

> ### ⚠️ AKTUALISIERUNG 2026-07-20 (Barometer-Fix gemergt — Deploy steht aus)
>
> **`main` ist weitergerückt: `07ea86e` → `e7a3714`** (Merge PR
> [#114](https://github.com/steblerstudios/maloja-plana/pull/114), Lohn-Barometer-Sichtbarkeit:
> klickbarer Hinweis + Einbettung im Finanz-Kapitel, 4 Dateien, +36/−4, CI grün).
> Lokales `main` per `pull --ff-only` nachgezogen, Arbeitsbaum sauber, nichts ungepusht.
>
> **Live ist davon NICHTS zu sehen.** `curl malojaplana.ch` liefert weiterhin
> **`index-c7370d19.js`** — das Bundle von `df70cb1`. **Mergen ≠ live.** Der Fix wird erst
> mit dem nächsten `bash deploy.sh` sichtbar (löst Stebler Studios aus, nie Claude).
>
> **Nächster Schritt:** auf `main` (steht schon) `bash deploy.sh`, danach per `curl` prüfen,
> bis der Bundle-Hash **nicht mehr** `index-c7370d19.js` heisst. Ab 2026-07-20 meldet der
> Morgenlauf diese Abweichung von selbst (`scripts/stand-erheben.py` im Studio-Cockpit).

> ### ⭐ AKTUALISIERUNG 2026-07-19 (DEPLOY GELANDET — Live-Stand eingearbeitet)
>
> **Der Deploy ist real gelandet.** Stebler Studios hat heute deployt; per `dig`+`curl`
> gegengeprüft (nicht aus Erinnerung): `malojaplana.ch` → `185.176.225.7`, Live-Bundle
> **`index-c7370d19.js`** / `index-6b0b5577.css`, `last-modified` **2026-07-19 13:59:21 UTC**.
> Dreifach-Abgleich stimmt: **Live-Hash == lokaler `dist`-Build == `main`=`df70cb1`-Build**
> (`predeploy-ok`-Marke `df70cb1` @13:58:38 UTC; dist gebaut @13:59:21). Der vorige Stand
> „DEPLOY-BEREIT auf `2093805`" ist damit **überholt** — `df70cb1` ist `2093805` + drei
> Docs-only-Commits (#111 Predeploy-Gate-Doku, #112 Marke-Notiz, #113 PII-Fix an dieser Datei),
> byte-neutral zum App-Bundle.
>
> **Was dadurch NEU live ist** (die ~44+ Commits über dem alten Live-Stand `c5906715`/`4c79bee`,
> 2026-07-18): **Armutsgrenze + Lohn-Barometer-Bubbles (p10/Median/p90) + 13.-Monatslohn-
> Mindestlohn-Boden (#107/#108)**, Predeploy-Runde 19.07. (a11y/copy/security-Fixes). #100 Tresor
> **dormant im Bundle** (kein Live-Effekt), #102 LockScreen **dev-only** (nicht im Prod-Bundle).
> `FEATURES.md` nachgezogen: die #107-Zeilen (13.-Monatslohn · Barometer) sind jetzt `verified-live`.
>
> **Weiter offen / unverändert:** ⚠️ r7-`.htaccess`-`geolocation=(self)` NICHT live (deploy.sh
> strippt `.htaccess` → Header im Infomaniak-Panel, dort noch `geolocation=()`). ⚠️ `wageClaim`-Brief
> RUHT (`WAGECLAIM_BEREIT=false`). Der Claude-Hook-Pfad-Bug (Claude deployt nie → fail-safe/gewollt)
> bleibt Kosmetik.
>
> **Predeploy-Backlog neu bewerten:** „Predeploy" ist bei Maloja **kein Vor-dem-ersten-Launch-Zustand**
> (die App ist seit 2026-07-10 live) — der Deploy hebt den „nur notieren"-Freeze also **nicht automatisch
> auf**. Ob die Backlog-Wünsche (Memory `project-maloja-predeploy-backlog-2026-07-19`) jetzt gebaut werden
> dürfen, bleibt der Entscheid von Stebler Studios, nicht meiner.

> ### ⭐ AKTUALISIERUNG 2026-07-19 (Predeploy-Gate, Runde Armutsgrenze/Barometer)
>
> **`main` steht auf `7213263`** (PR #108, a11y Barometer-Glyphen aria-hidden). Die Armutsgrenzen-/
> Netto→Brutto-Linie ist via PR #107 **längst in `main`** (die ältere Notiz unten „gepusht, NICHT gemergt"
> ist überholt). LIVE unverändert = `4c79bee` / Bundle `index-c5906715.js` (2026-07-18). **44 Commits über
> LIVE** → Rhythmus reif.
>
> **Predeploy-Gate 2026-07-19:** Mechanik grün (770 Tests · Build sauber · SEO 0/0 · Size 63.42/65 kB ·
> CSP self-only · i18n-Parität). PII-🔴 (`docs/TODO.md`) bereinigt. Volle 9-Prüfer-Batterie: **swiss-precision,
> security, rechts, a11y, qualität, ordnungshüter, polygrafin, link-checker je 0 🔴** — keine falsche Zahl
> erreicht Anzeige/Brief, Wächter-Kette hält. Copy-🔴 (Sie/Du-Split fehlte an `povertyLineNote`/
> `povertyBruttoHint`; rm-Zonen deutsch) + zwei konvergente ⚠️ (Barometer-Glyphen nicht aria-hidden;
> „(BFS 2024)"→„(nach BFS-Methodik)") **behoben** — plus pre-existing Cleanup (Pill-Kontrast `sageDeep`,
> `localStorage` try/catch ×2, `noreferrer`, 5 tote i18n-Keys). Release `0.1.26-beta` auf
> `fix/predeploy-2026-07-19-review-fixes` → PR nach `main` (GitHub Flow).
>
> **✅ Quellen belegt 2026-07-19 (der Deploy-Blocker ist weg):** (a) **SKOS-Grundbedarf 2026 unverändert** —
> gegen Aargauer Handbuch (SKOS-RL 1.1.2025) 1:1 bestätigt, nächste Anpassung erst 1.1.2027; (b) **BFS-
> Armutsgrenze 2388/4159 korrekt für Bezugsjahr 2024** (BFS-Medienmitteilung publiziert Feb 2026). Beide
> Kommentare in `sozialhilfeRechner.js` geschärft, TODO Abschnitt B auf ✅.
>
> **✅ Predeploy-Gate 2026-07-19 GRÜN auf `main`=`2093805` (48 Commits über LIVE):** Mechanik grün
> (770 Tests · Build · SEO 0/0 · Size 63.43/65 kB · PII · i18n-Parität 32/32 · keine neuen Deps · CSP self-only) ·
> de-Chunk-Verifikation der Fixes bestätigt · fokussierte Re-Review (a11y/copy/security/swiss-precision über
> den Fix-Diff) **0 🔴 / 0 ⚠️**. Die volle 9-Prüfer-Batterie lief früher in derselben Sitzung über die
> Feature-Linie (alle Funde gefixt #109, Quellen belegt #110). **Freigabe-Marke `.maloja/predeploy-ok`
> GESETZT** (= `2093805`, lokal/gitignored). **FEATURES-Zeilen bleiben `built`** bis `deploy.sh` real lief
> (dann → `verified-live` mit Bundle-Hash). Nächster Zug (Stebler Studios): `/code-review ultra` → `deploy.sh`
> von `main` → LIVE gegen die de/fr/it/rm-Chunks gegenprüfen.
>
> **Hinweis Deploy-Marke (korrigiert 2026-07-19):** Die `predeploy-ok`-Marke gilt **nur dem Claude-seitigen
> Hook** (`.claude/settings.json`) — sie gatet, ob **Claude** `deploy.sh` starten darf. Der **manuelle**
> Deploy von Stebler Studios im eigenen Terminal ist davon **unberührt** (kein Claude-Hook feuert dort); `deploy.sh` prüft die Marke
> nicht selbst, hat aber eigene Gates (Branch=`main`, PII-Scan, SEO-Check, Build). Der Claude-Hook hat einen
> kleinen Pfad-Bug (`cd` zum Container statt git-Toplevel, „Hüll-Ordner"-Falle wie BD37) → er verweigert Claude
> den Deploy **immer**; das ist **fail-safe/gewollt** (Claude deployt nie), kein Blocker für Stebler Studios. Optionaler
> Kosmetik-Fix: `cd`-Pfad auf `…/maloja-frontend`/`CLAUDE_PROJECT_DIR` ziehen. Marke sitzt korrekt auf `main`-HEAD.

> ### ⭐ AKTUALISIERUNG 2026-07-19 (git-Stand gegengeprüft, NICHT am Live-Bundle)
>
> **`main` steht auf `93fbe27`** (Merge PR #103, `chore/session-close-2026-07-18`) — per `git`
> gegengeprüft. ⚠️ Die „Wo stehen wir"-Tabelle unten stammt vom **2026-07-15/18** und nennt
> ältere Hashes (`acc52f0` / `4c79bee`); **`93fbe27` ist der aktuelle** `main`-HEAD.
> **Live unverändert** (`index-c5906715.js`) — seit 2026-07-18 kein Deploy, nichts Neues live.
> #103 war `session-close` (Doku), byte-neutral.
>
> #### 🌐 Deploy-/Hosting-Wahrheit — verifiziert 2026-07-19 (DNS + Header + PWA gecurlt)
> **Production = Infomaniak (Apache), `malojaplana.ch`, deployt manuell via `deploy.sh`** (SFTP,
> IP-gefiltert gegen CI, nur Stebler Studios). Belegt: `dig malojaplana.ch` → `185.176.225.7`
> (Infomaniak, **nicht** Vercel `76.76.21.21`); `curl -I` → `server: Apache`. Der Deploy-Weg im
> Kopf dieser Datei (`bash deploy.sh`) ist korrekt — **„mergen nach `main`" ist KEIN Deploy.**
>
> **PWA installierbar, live verifiziert:** `/manifest.json` (`display: standalone`, App-Shortcuts)
> + `/sw.js` → HTTP 200. Die App wird selbstgehostet von Infomaniak ausgeliefert — **Vercel nie.**
>
> **⚠️ Vercel (`ordnung-ruhe-neu`) = totes Überbleibsel der alten Alpha, RETIRED.** Hatte
> `malojaplana.ch` im Dashboard als Domain eingetragen und baute bei jedem Push mit, aber DNS
> zeigte **nie** dorthin → hat Production nie serviert. **Git-Integration 2026-07-19 disconnectet**
> (Auto-Builds gestoppt). Optional restlos löschen (safe — DNS hängt an Infomaniak). Merker gegen
> Wieder-Verheddern: das Vercel-Dashboard zeigt die Domain irreführend als „Production" — die
> Wahrheit steht in DNS + `server`-Header, nicht im Dashboard.
>
> **Aktive Arbeit — EINE merge-fertige Linie, gepusht, NICHT gemergt, kein PR:**
> - `feat/lohn-barometer-zonen` (ab `main=4c79bee`, 13 Commits, Tip `c32ef58`) — Barometer als
>   Verteilungs-**Bubbles** (p10/Median/p90 LSE 2024), 13.-Monatslohn-Feld + rechtskonformer
>   Mindestlohn-Check (`konformMit13`, 13. zählt an den Jahres-Boden), interaktive Branchen-Chips,
>   a11y Variante B (Chip-Touch-Ziel 24×24), Byte-Budget entschärft (DEMO_DATA + autoBackup lazy).
> - **`feat/armutsgrenze-auf-barometer`** (Kind-Branch ab `c32ef58`, 3 Commits `00abfb6`/`1f8c103`/
>   `ee6dfa0`; **16 Commits vor `origin/main`**) — **DAS Deliverable dieser Runde.** = Bubbles +
>   belegte **Armutsgrenze** (`berechneArmutsgrenze()` in `data/sozialhilfeRechner.js`: SKOS-Grundbedarf
>   + effektive Wohnkosten + CHF 100/Person ab 16 vs. verfügbares Netto; Quelle BFS Ø2024 2388) +
>   **Netto→Brutto-Brücke** (`nettoZuBruttoRichtwert()` in `data/ahvRechner.js`: AHV/ALV 6.4 % + BVG-
>   Altersgutschrift nach Alter, Fixpunkt-Iteration). Das Barometer läuft dadurch **auch bei Netto**
>   (geschätztes Brutto). ⭐ **Regel:** die Mindestlohn-„!"-Warnung (→ Brief) greift **nie** auf
>   geschätztem Brutto, nur auf echtem (Test-Wächter `mlBreached = !geschaetztAusNetto`).
>
> **Review-Reife gegengecheckt (2026-07-19):** 766 Tests grün · Size **63.44/65 kB** (1.56 kB Luft) ·
> keine Debug-Reste · `geschaetztAusNetto` + `povertyBruttoHint` in allen 5 Sprachen verdrahtet.
> **Nächster Zug (Stebler Studios):** `/code-review ultra` auf `feat/armutsgrenze-auf-barometer`
> → Merge → `/maloja-predeploy` → `deploy.sh`. Claude startet weder Review noch Merge/Deploy.
>
> **Infrastruktur-Nebenarbeit:** `handoff` + `session-close` als generische Zwillinge nach
> `~/.claude/skills/` gehoben (Maloja behält die getunten lokalen Versionen, gewinnen lokal) —
> Prinzip „spicken statt duplizieren". Details: Claude-Memory `reference_globale_skills_layering`.
>
> **Noch offen:** GitHub aufräumen (`feat/uiux-p1-glyphen-armutsgrenze` überholt + 2 stale-gemergte
> Branches löschen) · Steuer-Säulen (nächster Bau-Faden, `project_steuer_saeulen_zivilstand`).

## Wo stehen wir gerade

| | |
|---|---|
| Aktueller Branch | **`main`** (Sitzung 2026-07-18 endete an drei Merges: #100/#101/#102). Der Abschluss läuft über `chore/session-close-2026-07-18` → PR (GitHub Flow, nicht direkt auf `main`). |
| `main` steht auf | **`4c79bee`** (= `origin/main`, gegengeprüft 2026-07-18; Merge von #102). ⚠️ **Merge-Fallen-Regel (Gegenprobe = Schritt 1):** Steht hier ein Hash, der einen Merge alt ist, und `git diff <hier>..main -- src/` ist **leer** → ok. **Ist das Delta NICHT leer, hängt ein echter Deploy.** |
| Deploy hängt? | **NEIN — `main` (`4c79bee`) ist LIVE.** Deployt 2026-07-18 13:59 → Live-Bundle **`index-c5906715.js`** == frischer `main`-Build, per `curl` gegengeprüft. Damit ist die **KVG-«Kurz innehalten»-Änderung (#101) live**; #100 (Tresor 2b-pre) dormant + #102 (LockScreen) dev-only sind byte-neutral mitgegangen. `git diff <predeploy-ok>..HEAD -- src/` als Gegenprobe beim nächsten Mal. |
| Version (package.json) | `0.1.25-beta` |
| Letzter Tag | `v0.1.25-beta`. ⚠️ Der Tag zeigt auf `31abc36` — ein Hash, den der Purge **getötet** hat (`git log 31abc36..HEAD` bricht ab). Ab jetzt setzt `deploy.sh` den Tag automatisch aus `package.json`. |
| Live (malojaplana.ch) | Bundle **`index-c5906715.js`** / CSS `index-6b0b5577.css` (= `main` `4c79bee`, deployt **2026-07-18 13:59**, per `curl` verifiziert). Enthält Runde 8 (Lohn-Befund-Brief + Barometer) **und** Runde 9 (KVG-«Kurz innehalten» sichtbar; #100 Tresor dormant, #102 LockScreen dev-only/nicht im Prod-Bundle). Vorheriges Runde-8-Bundle war `index-96dd34ec.js` (11:53). ⚠️ **Ausnahme (weiter gültig):** r7-`.htaccess`-Fix `geolocation=(self)` — `deploy.sh` strippt `.htaccess`, Header kommt aus dem Infomaniak-Panel. |
| **Runde 9 (2026-07-18) — 🟢 GEMERGT (#99–#102), teils NICHT live** | **#99** maloja-c-Docs-Extraktion (Zielarchitektur, Positionierung, Tresor-Zielbild — docs-only). **#100 Tresor 2b-pre:** 4 🔴 der harten Vorbedingung + Härtung (Doc-Blobs verschlüsseln, prerestore-Purge best-effort, freundlicher Fehler, Leeres-Backup-Guard; PBKDF2 600k versioniert, `TRESOR_MIN_PASSPHRASE=12` + Merksatz-Nudge, Backup-Zwang, `VAULT_*`→`TRESOR_*`) — **dormant, kein Live-Effekt.** **#101 KVG «Kurz innehalten»:** Anti-Dark-Pattern-Schritt in KVGWechsel + i18n ×5 — **live-wirksam, noch nicht deployt.** **#102 LockScreen-Design:** Tresor-2b-UI-Wand entkoppelt (nur `onUnlock`-Prop), `tresorLock`-i18n ×5, dev-only `#/lockpreview` — **Prod byte-neutral.** 748 Tests grün, Size 64.97/65 kB. |
| Deploy-Zugang | **`.deploy.local` am 2026-07-18 wiederhergestellt** (war beim Klon verloren). ⚠️ Konkrete Werte (SFTP-Host/User/Remote-Pfad) stehen **nur** in `.deploy.local` (gitignored) + Claude-Memory `project_maloja_c_wiedereinstieg_2026-07-18` — **nie ins getrackte Repo** (Secret/PII, PII-Scan schlägt sonst an). Merker: der SFTP-User ist der Panel-**Admin**-FTP-Benutzer, NICHT der temporäre SSH-Zugang (der ist kein SFTP-Konto). Passwort nur interaktiv. **⚠️ ausserhalb git sichern (Passwort-Manager)** — dritter Verlust dieser Art. |
| ⚠️ Tote Hashes | Alle Hashes von **vor** dem Purge (2026-07-14) lösen nicht mehr auf — u. a. der Live-Marker `31abc36` und `.maloja/predeploy-ok`. **Ein toter Hash heisst NICHT, dass die Arbeit erfunden war.** Nachschlagen: `grep '<hash>' _maloja-archiv/HASH-LANDKARTE-vor-purge.md` (2070 Einträge, PII-frei). |
| **Runde 2026-07-12/13 (live)** | **✅ GEMERGT + LIVE (PRs #47–#59): Runde 2026-07-12 + Anspruchs-Instrumente Phase 1 (IPV-Beleg + Sozialhilfe-Pegel) + Design-Docs-Ent-Drift** |
| **Runde 2 (IPV-Lebenslinie) — ✅ LIVE** | **✅ PR #60 (`d9ee62b`):** IPV-Lebenslinie Phase 2 + Sozialhilfe-Rückerstattung + Predeploy-Fixes (Stempel/Kompass/Sie-Du/ipvSubsumed). Runde-2-Gate grün, ZH-Beträge live gegen Handbuch verifiziert. **Deployt in `index-8aeb4a84.js`.** |
| **Runde 3 (Tresor + AHV-21) — ✅ LIVE** | **✅ PRs #62/#63/#65/#66 (`a9578f1` → in `69ea85e`):** Tresor-Lock cryptoCore/secureStore (**dormant/unverdrahtet**, Web Crypto, keine Deps) · AHV-21-Referenzalter der Frauen JG1961–63 (monatsgenau, swiss-precision-verifiziert) · a11y-soft-Kontrast. **Predeploy-Runde 3 (19 Agenten)** fand 3 🔴 → alle gefixt: AHV-Integration in Vergleichstabelle/Zukunftsbild/Feld-Default (#65, JG1962→2'341.33/0% statt Phantom-Aufschub), PII-Leak (#66), **Tresor-🔴 als Phase-2b-Blocker geparkt** (dormant, `docs/design/tresor-lock.md`). Polish #68: a11y 44px-Header-Schalter + Chip-Kontrast, Pensionierung-Frist ans echte Referenzalter, vr.source-Zitat. **Deployt in `index-8aeb4a84.js`.** |
| **Runde 4 (Doku + Governance + Momentum + Sie/Du) — 🟢 GEMERGT, Gate GRÜN, NICHT LIVE** | **#72/#73** Doku-Sprawl-Konsolidierung · **#74** Feature-Level-Tagging L0–L5 (`GOVERNANCE_LEVELS.md`, Runtime dormant) · **#75** Momentum-Anti-Druck-Zeile (`nextUpReassure`) · **#77** Sie/Du-Split der Zeile + Batterie-Polish (FinanzUebersicht-Chip Dunkelkontrast '60'→'40', `ctrlBtn`/Anrede `radius.sm`, `du`→`Du`, `leading.normal`). **Predeploy-Runde 4: volle Batterie (10 Prüfungen — Security+a11y+Design ganze App + Domänen + code-review) = 0 🔴.** In `main` (`b750e9e`), noch nicht deployt. |
| **Runde 5 (#79/#80) — 🟢 GEMERGT, Gate GRÜN, NICHT LIVE** | **#79** i18n-Jahr-Interpolation `lohnCheck.unterMindestlohn`. **#80 (Predeploy-Runde 5, volle Batterie erneut = 0 offene 🔴):** zwei pre-existing 🔴 gefixt — (1) **Kantons-Mindestlöhne auf 2026 offiziell verifiziert korrigiert** (GE 24.32→24.59, NE 21.31→21.35, BS 21.00→22.20 + `indexiert`-Flag, JU/TI bestätigt; war False-Negativ-Warnungs-Risiko, Wahrheits-Disziplin) · (2) **Schwarz-auf-Sage-🔴** an 3 Buttons (4.32:1)→`sageBtn`/weiss. Plus DE-Grammatik „beim". |
| **Runden 4–7 (#72–#84) — ✅ JETZT LIVE** | Doku/Governance (#72–74), Momentum-Zeile+Sie/Du (#75/#77), i18n-Jahr (#79), Mindestlohn 2026 (#80), SEO/GEO-Fundament (#82), roseDeep+tote-Links (#83), Predeploy-r7 a11y+BWO (#84) — **alle deployt + verified-live in `index-1f4c6867.js`** (2026-07-14). Predeploy-Runde 7: volle 8-Agenten-Batterie 0 🔴, alle ⚠️ auf ausdrücklichen Wunsch vor Deploy gefixt. |
| **Runde 8 (2026-07-15) — 🟡 GEMERGT in `main`, NICHT live; Blocker behoben auf `fix/predeploy-r8`** | ⚠️ **Predeploy-Runde 8 hat die Freigabe VERWEIGERT** — 9 🔴 in der Fachlogik. Volle Batterie: 9 Prüf-Agenten + Code-Review (44 Agenten); alle mechanischen Gates waren grün (701 Tests, Build, SEO 0/0, PII, Size, CSP, de-Chunks) — **die Skripte sahen nichts davon.** Behoben auf `fix/predeploy-r8` (siehe eigene Zeile). Details unten unter „Nächste Schritte" Punkt 0. <br> **`feat/befund-brief-lohn` (`d5a2898`, jetzt via PR #93 in `main`):** `c56272f` **Teilzeit-Fehlalarm behoben** — ohne erfasste Wochenstunden nahm der Mindestlohn-Befund blind Vollzeit an (182 Std.); CHF 3000 bei 50% wurden als 16.48/Std. statt 32.97/Std. gelesen → korrekt bezahlte Teilzeit-Angestellte wurden für unterbezahlt erklärt, **und der Befund führt neu zu einem Brief an den Arbeitgeber**. Jetzt nur `pruefeStundenlohn`; ohne Stunden ruhige Einladung statt Warnung, kein Brief-Knopf. · `1bca5a8` Arbeitgeber-**Adresse** (beide Kapitel, quer befüllt) + **Haupt-/Nebenerwerb-Auswahl** (`options.job` steuert Empfänger UND Zahlen) · `d5a2898` **NE/BS amtlich gegengeprüft** — NE hat KEIN „Mindestlohngesetz", der Mindestlohn steht in der **LEmpl von 2004, Art. 32a ff. (RSN 813.10)**; BS = **MiLoG vom 13.01.2021 (SG 812.200)**, Stelle AWA. Beide von `verify:true` → `false`. <br> **`feat/lohn-mietzins-barometer` (`6c143b0`, ab dem obigen):** `bc52438` **Barometer-Rebuild** nach der Rebuild-Spec (Lohn + Miete spiegelgleich in der Finanz-Übersicht, `data/lohnEinordnung.js`, `components/LohnEinordnung.jsx`, `components/MietVergleich.jsx` in BEIDEN Orten, `RegionalBarometer` + `fillColor`/`thresholdValue`) · `99c741f` `docs/design/farb-und-daten-system.md` · `f6d45b9` **Marken-Kollision** („!" und CH-Schnitt fallen bei ~CHF 4'000 Einkommen aufeinander — 1327×3=3981, mitten in der Zielgruppe) · `6c143b0` **Prüf-Agenten neu gebaut + `.claude/agents\|commands` in git**. |
| **Blocker-Behebung — ✅ via PR #97 in `main`, + dritte Prüfung** | Alle 9 🔴 aus Runde 8 behoben, dann DREI Prüf-Durchgänge gegen die Behebung selbst (jeder mit dem Auftrag, sie zu zerlegen). Bilanz: die Durchgänge 2+3 fanden **sechs weitere echte Fehler in den Fixes** (Netto/Brutto in `unpaidWage`, Netto als untere Schranke, Gate an den falschen Arbeitgeber, Zwei-Nenner-Marke, Netto-Stundenlohn unbeschriftet, Barometer-Text 4262 statt 4475) — alle behoben. **740 Tests grün** (64 Dateien), Build sauber, Size **64.96/65 kB**, i18n 32/32, PII + SEO grün. Der wichtigste Befund der Runde: dass die wiederholte adversariale Prüfung nötig war — Mechanik-Gates sahen KEINEN der Fehler. |
| **Deploy-Gate** | **⏳ Marke wird nach dem Merge von `fix/predeploy-r8-3` gesetzt.** `.maloja/predeploy-ok` ist **lokal + gitignored** (kein Repo-Artefakt) → wird auf den finalen `main`-HEAD geschrieben und lokal von `deploy.sh` gelesen. **Deploy selbst macht Stebler Studios** (nach `/code-review ultra`, billed, von SS ausgelöst — Claude kann es nicht starten). `deploy.sh` fährt PII- + SEO-Gate und setzt den Release-Tag automatisch. |

**⚠️ HISTORIE UMGESCHRIEBEN — ZWEIMAL.** (1) 2026-07-11: Alt-Mails raus, Autoren → „Stebler Studios". (2) **2026-07-14: Personas/Tester/Freunde/Drittperson/Mac-Benutzername + `docs/archive` (199 Dateien) aus der GESAMTEN Historie** (`filter-repo` invert-paths + replace-text, `main`→`35bd840`, force-push, alle Tags/Branches neu, lokal frisch geklont). Verifiziert 0 Treffer gegen `main`. **Bewusst geblieben:** eigener Name „Sophie Stebler" (Autoren-Angabe README/package.json + nDSG-Impressum, öffentlich). **Offen (2 Reste):** (a) `refs/pull/*/head` blieben beim Push abgelehnt → GitHub-Support-Ticket (SHA-Cache + PR-Refs, Formular private-information); (b) alte lokale Mirror-Backups in `_maloja-archiv/` mit Alt-PII (löschbar, waren Recovery-Netze). Details Claude-Memory `feedback_no_owner_name_in_git` + `project_cleanup_inventory` + Runbook `_maloja-archiv/HISTORIE-PURGE-NAME-2026-07-14.md`.

## Verifikations-Status (das Wichtigste)

> Feature-für-Feature-Detail (built/deployed/verified-live): [`FEATURES.md`](FEATURES.md).


- **Live:** Bundle **`index-96dd34ec.js`** / CSS `index-6b0b5577.css` läuft auf malojaplana.ch
  (Runde 8, deployt 2026-07-18, per `curl` verifiziert — `BriefGenerator`+`RegionalBarometer`
  als HTTP 200 belegt). **`main` (`4c79bee`) baut frisch → `index-c5906715.js`, ≠ live** →
  ein Deploy hängt, aber nur die KVG-#101-Änderung (live-wirksam); #100 dormant, #102 dev-only.
  **748 Tests grün** (64 Dateien), i18n-Parität 5 Spr., Build sauber, Size 64.97/65 kB.
  - Falle (weiter gültig): nach jedem Merge prüfen, dass `deploy.sh` wirklich frisch baut
    (schon mal alter Build ausgeliefert).
- **✅ Testlauf-Falle behoben** (PR #95, `8c30db3`): `vite.config.js` schliesst `**/.claude/**`
  aus. Ehrliche Zahl bestätigt: **63 Dateien / 701 Tests**. `npm test` genügt wieder, die
  Worktrees verfälschen nicht mehr. (Zuvor gemeldet: 122/1327.) Gegengeprüft: die neue
  Config ist **prod-neutral** — Basis-Code mit ihr gebaut ergibt denselben Hash `index-1f4c6867.js`.
- **⚠️ Prüf-Agenten-Falle — die Diagnose war falsch.** Bisher stand hier, Claude Code lade die
  Agenten „erst beim Sitzungsstart". Das stimmt nicht: **es ist der Ort, nicht das Timing.**
  `.claude/agents/` liegt in `maloja-frontend/`, die Sitzung lief auf der Container-Ebene
  `~/Projects/maloja plana/` — dort gibt es **kein `.claude/`**, also werden die Agenten nie
  geladen, auch nach beliebig vielen Neustarts nicht.
  **→ Sitzungen IMMER aus `maloja-frontend/` starten** (Repo-Root = Governance-Einheit).
  Kein zweites `.claude/` auf Container-Ebene (zwei Wahrheiten), kein Symlink (ungetrackt).
- **GitHub Flow ist scharf:** `main` = einziger Stamm, kein `dev`, kein Sync-back.
  Ablauf `feat/…` → `deploy.sh --stage` → PR→main → `deploy.sh`; Qualitäts-Ring je
  Schicht (`DEV_WORKFLOW.md`). `/session-close` schliesst Sitzungen ab. Kapitalbezugs-
  steuer (`e4fe262`) ist in `main` und live.

## Nächste Schritte

> **Stand 2026-09-17, 12:15 (Sitzungsabschluss):** Die Bau-Liste `docs/BAULISTE-2026-09-30.md`
> ist die Arbeitsliste; §16 ist der neueste Abschnitt. Der Block «Runde 9» darunter ist Historie.
>
> **Bei Stebler Studios:**
> 1. **M4** — Postfach `info@malojaplana.ch` im Infomaniak-Panel prüfen und eine Testmail senden (der letzte offene MUSS-Punkt).
> 2. **Panel-Durchgang** — O20 Cache `/assets/` + `/fonts/` 1 Jahr `immutable` (nicht `index.html`, `sw.js`, `theme-init.js`) · HSTS `31536000` · M15 `geolocation=(self)` · O8 CSP-Header mit `frame-ancestors 'none'` **und** `style-src 'self' 'unsafe-inline'` (K72). Live gemessen 17.09.: HSTS `16000000`, `geolocation=()`, kein `cache-control`, kein CSP-Header. Danach PageSpeed neu.
> 3. **Entscheide** — E40 (Behörden-JSON: Kennungen?), E41 (kantonale Taxpunktwert-Quellen in der App zeigen?), K55 («offline-fähig» in Werbetexten), K58 (Rückfall-Sprache en oder de), K62 (Partner-Regeln), K45/K46, E1 und E3 (Oktober), Wallis («warten»).
> 4. **Gegenlesen** — fr/it (K70), rm (K69), Jurist:in (K48).
>
> **Bei Claude, ohne Entscheid möglich:** K68 (vier Anrede-Reste) · K71 (Rückfall-Text, `createTranslator`) · K67 (zuerst nur messen, was im Hauptbundle steckt) · K54 (Kürzung der Berufsauslagen-Pauschale bei Teilzeit — erst ESTV-Beleg) · K56/K57 (Lizenz- und Doku-Reste).

> **Stand 2026-07-18 (Runde 9):** Runde 8 ist LIVE. Der ⭐-Block „Runde-8-Blocker" darunter
> ist damit **erledigt + deployt** (Historie belassen). Aktuelle offene Schritte:

**A. ✅ ERLEDIGT — KVG-«Kurz innehalten» (#101) ist live** (Deploy 2026-07-18 13:59,
   Bundle `index-c5906715.js` == `main`, curl-verifiziert). Merker fürs nächste Deploy:
   `.maloja/predeploy-ok` nach jedem `main`-Vorrücken frisch auf HEAD setzen (die Marke
   war für Runde 8 auf `091c184`, stale fürs KVG-Deploy → neu gesetzt).

**B. Tresor 2b-UI — die echte Verdrahtung (eigene, frische Sitzung, fasst echte Daten an).**
   Fundament #100 (2b-pre) + Wand #102 (LockScreen, design-first) sind gemergt. Offen:
   Seam in `main.jsx` (bei `isTresorActive()` → LockScreen statt App; `onUnlock` → `unlockTresor`
   → entschlüsselter State; Speichern → `persistTresor`), **Aktivierungs-Flow** mit erzwungenem
   Backup-Export (`activateTresor` verlangt `backupConfirmed`) + Setup-UX „nimm einen ganzen
   Satz" (≥12), `tresorLock`-Fehlermeldungen durch i18n, Doc-Ladepfad (`main.jsx:744`
   `doc.data||getDocBlob`) an den entsperrten In-Memory-Zustand koppeln, `autoBackup.js`
   mitverschlüsseln. **Verify-Punkt (Self-Review #100):** Doc-Blob-id-Typ (String vs. idb-Key)
   einmal end-to-end mit echten Dokumenten gegenprüfen. Spec: `docs/design/tresor-lock.md`.

**C. Klein/offen:** IDEEN §13 Rest-Idee „Freigabe-/Export-Vorschau «Das verlässt dein Gerät»";
   `wageClaim`-Brief-Wiedereinschaltung (siehe alter Punkt 0 unten).

---

0. **⭐ Runde-8-Blocker: BEHOBEN + DEPLOYT (2026-07-18). Historie unten belassen.**
   ⚠️ Merker: `/maloja-predeploy` Schritt 1 liest den LIVE-Marker aus dieser Datei — der
   Tag-Hash `31abc36` ist tot. **Der LIVE-Marker ist `5a4851c`** (= Bundle `index-1f4c6867.js`).

   **Stand: alle 🔴 behoben, DREI adversariale Prüf-Durchgänge, alle Funde behoben.**
   Runde 8 (erste Batterie) fand 9 🔴. Weil die Behebung KI-geschrieben und zuerst ungeprüft
   war — genau der Zustand, der die 9 erzeugt hat —, lief eine **zweite** Batterie gegen die
   Behebung: sie fand VIER falsche Fixes (Netto/Brutto in `unpaidWage` · Netto als untere
   Schranke · Gate an den gut zahlenden Arbeitgeber · Zwei-Nenner im Barometer) + zwei
   a11y-Regresse. Behoben (`6c53776`). swiss-precision fand zusätzlich drei Dinge am FEATURE
   selbst → **`wageClaim`-Brief RUHT** (`WAGECLAIM_BEREIT=false`, `2b8e90e`).
   Nach dem Merge (PR #97) lief eine **dritte** Prüfung gegen die zwei bis dahin ungeprüften
   Commits — sie fand ZWEI weitere echte Fehler (`fix/predeploy-r8-3`, `8a5eb11`):
   Netto-Stundenlohn wurde im Kapitel unbeschriftet gezeigt (Folge der Umsortierung), und die
   Barometer-Textzeile sagte „bei Vollzeit CHF 4262" statt 4475 (Marke braucht 40h, Text 42h)
   — plus vier latente/Aufräum-Punkte. Alle behoben.
   **Muster (das eigentliche Ergebnis):** JEDER Prüf-Durchgang fand die vorigen Fixes falsch,
   auf dieselbe Art wie die Fehler, die sie beheben sollten. Mechanik-Gates (Tests/Build/
   SEO/PII/Size) sahen KEINEN davon. **Ein KI-Fix ist nicht fertig, bis ihn eine unabhängige
   adversariale Prüfung nicht mehr umwerfen kann.** Nach der dritten fanden swiss-precision +
   a11y+copy 0 neue Blocker; der Code-Review 2 (behoben). Eine vierte wäre möglich — die
   Konvergenz (die dritte fand nur noch 2 statt 4) und der ruhende Brief begrenzen das Risiko.

   **Offen aus der zweiten Batterie (⚠️/💡, nicht-blockierend — Feature-Genauigkeit):**
   - **`wageClaim` wieder einschalten** braucht: Sektor + Status erfassen (Lehre/Praktikum/
     unter 18/GAV/Landwirtschaft/Ferienjob), GE-Sätze differenzieren (24.59/18.07/18.44),
     je Satz ein amtlicher Beleg. Dann `WAGECLAIM_BEREIT=true`. Der Brief-Code ist fertig.
   - **LSE-Median enthält ⅟₁₂ des 13. Monatslohns** (BFS-Definition): wer den Monatslohn ohne
     13. einträgt, liest sich ~8 % zu tief ein. Entweder im Feld nach dem 13. fragen, oder
     `lohnEinordnung.source` sagt, was der Median einschliesst.
   - **Armutsgrenze 2279** (`FinanzUebersicht.jsx`): unbelegt, veraltet (BFS 2024: **2388**),
     und misst die falsche Grösse — sie gilt für *verfügbares äquivalenziertes Haushalts*-
     einkommen (nach Abzügen), der Code hält sie gegen rohes Personen-`monthlyIncome`. `4000`
     ebenfalls unbelegt. **Pre-existing (seit `e437a42`), schon live** — kein Regress dieser
     Runde, aber ein echter Wahrheits-Disziplin-Fund. (Mein eigener Kommentar „armutsrelevant
     = tatsächliches Geld" war falsch.)
   - **Branchen-Chips + `belowMedian`-Band** (`FinanzUebersicht.jsx`) vergleichen ROH-Einkommen
     mit Brutto-VZÄ-Medianen — dieselbe Netto/Brutto-Klasse, die das Barometer streng meidet.
     Gehört zum Design-Entscheid Punkt 12 (Einkommens-Bänder).
   - **Haselnuss `#947750` vs. Spur = 3.0003:1** — besteht WCAG 1.4.11 mit null Reserve; jede
     `border`-Retusche kippt es. Vorschlag `#8E724D` (3.23) + Test-Schwelle auf 3.1.
   - **Ferien-/Feiertagszuschläge:** alle drei Mindestlöhne sind OHNE definiert; bei Stundenlohn
     enthält das Monatseinkommen ~14 % davon → abgeleiteter Stundenlohn zu hoch → verpasste
     Unterschreitungen. Sichere Richtung (kein Fehlalarm), darum nur Merker.
   - **`ChapterView` „im Kanton GE"** (Code statt Name) — der Brief sagt „Genf". Pre-existing,
     `getCantonName` liegt bereit.

   **Warum eine zweite Batterie:** Der Fix ist KI-geschrieben und war zuerst ungeprüft — genau
   der Zustand, der die Blocker erzeugt hat. Er zahlte sich zweimal aus: der Code-Review fand
   in Runde 1 zwei Fehler, die **alle neun** Prüfer übersahen (Netto/Brutto, >42-Std.-Freispruch),
   und eine eigene Render-Probe deckte auf, dass mein erster Netto-Fix nur **halb** war (der
   Mindestlohn schwieg, der Median-Vergleich lief weiter — der BFS-Median ist auch brutto).

   **Predeploy-Runde 8 (2026-07-15) verweigerte die Freigabe.** Batterie: 9 Prüf-Agenten +
   Code-Review (44 Agenten). Mechanik komplett grün — die Funde sassen in der Fachlogik.
   Roter Faden: **derselbe Lohn wurde an fünf Orten verschieden beurteilt** (`ChapterView`
   2×, `briefGenerator`, Barometer, `getLetterTemplates`), und am Ende steht ein Einschreiben
   an einen Arbeitgeber. **Die Behebung ist darum kein Flicken je Fund, sondern eine Wahrheit:**
   `pruefeStundenlohn` entscheidet, alle anderen fragen sie.

   **Was behoben ist** (Details je Commit; ↓ = Fundtext von Runde 8, unverändert als Beleg):

   **✅ (a) Netto/Brutto wird nie geprüft** *(behoben `cbd422a`: 4. Parameter `einkommensart`, nur „brutto" gibt einen Befund; Vergessen ⇒ Schweigen. Neu `sideIncomeType`, sonst wäre der Nebenerwerb eine Sackgasse.)* — `briefGenerator.js:66` (`lohnBefund`), Lohn-Pfad
   liest `finanzen.incomeType` **nirgends** (verifiziert: 0 Treffer). Die App fragt die
   Einkommensart ab (`constants.js:202`) und rät im Hinweis ausdrücklich zu **Netto**
   („Netto ist was auf Ihrem Konto ankommt", `de.js:1314`) — die Mindestlöhne sind aber
   **brutto** (`lohnCheck.js:1`). GE, CHF 4'000 netto bei 42 Std. → App rechnet 21.98/Std.
   < 24.59 → rote Warnung → Brief. Brutto wären ~4'550 = 25.00/Std., also **legal**.
   *Wer der Anleitung der App folgt, beschuldigt den Arbeitgeber zu Unrecht.*

   **✅ (b) `incomeFTE` normalisiert nur nach unten** *(behoben `cbd422a`: bei bekannten Stunden IMMER normalisieren; `mlBreached` kommt aus `pruefeStundenlohn` — Kapitel und Barometer stimmen per Konstruktion überein.)* — `lohnEinordnung.js:63/66`:
   `partTime = hoursKnown && stunden < 42` → wer **mehr** als 42 Std. arbeitet, behält den
   Rohlohn. BS, CHF 4'100 bei 45 Std.: Kapitel meldet korrekt „unter Mindestlohn" + Brief-Knopf,
   das Barometer daneben gibt **Entwarnung**. Eine echte Unterschreitung wird stumm freigesprochen.

   **✅ (c) 42 als Klassifikations-Schwelle statt Referenz-Nenner** *(behoben `cbd422a`: eigene, amtlich belegte Konstante `LSE_VOLLZEIT_STUNDEN_WOCHE = 40`; die Mindestlohn-42 bleibt unangetastet.)* — dieselbe Zeile. Ein normaler
   40-Std.-Vollzeitjob (CHF 6'788 = exakt der Median) wird „Teilzeit … hochgerechnet CHF 7'127" —
   CHF 339 erfunden; bei 39 Std. kippt die Aussage auf „über dem Median" (falsch).

   **✅ (d) `wageClaim`-Brief auch bei Befund `ok`** *(behoben `cbd422a`: der Befund entscheidet, nicht der Wohnort. Beim Bauen selbst gestolpert — mein erstes Gate fragte den nicht existierenden Nebenjob und hielt den Brief für alle offen; `getJobOptions` wusste es längst.)* — `briefGenerator.js:204` gated nur auf
   `kantonHatMindestlohn`, `:489` gated nur die *Zahlen*. GE/CHF 8'000: Brief behauptet
   „unter dem Mindestlohn … liegen dürfte" mit leeren Beträgen — die App hat den Verdacht
   selbst widerlegt. (Rechts-Prüfer + Code-Review unabhängig.)

   **✅ (e) Anzeige führt die 182h-Annahme wieder ein** *(behoben `cbd422a`: ohne Stunden ODER ohne Brutto-Basis zeigt das Instrument gar keinen Balken — jede Marke darauf ist Vollzeit UND brutto.)* — `LohnEinordnung.jsx:130`/`:105`: ohne
   Stunden bleibt `incomeFTE` roh, `rel` wird aber gegen den Vollzeit-Median gerechnet + Note
   „Für den Vergleich nehmen wir eine Vollzeitstelle an". Genau der Fehlalarm, den `c56272f`
   im Kapitel abgeschafft hat.

   **✅/⚠️ (f) `FinanzUebersicht.jsx:222` widerspricht sich in einer Karte** *(entschärft `cbd422a`. Beim Nachlesen subtiler als gemeldet: **beide Aussagen sind wahr, über verschiedene Fragen** — das Band misst das tatsächliche Monatseinkommen (armutsrelevant), das Barometer das Lohnniveau hochgerechnet. Gefixt ist der echte Fehler: die 6788 war HARTKODIERT (zweite Wahrheit) → `LOHN_REFERENZ.median`. Dazu Label „Einordnung" → „Was monatlich reinkommt". Die Bänder mischen weiterhin Armuts- (roh) und Median-Schwellen (FTE) in einer Skala — das ist ein Design-Entscheid, siehe Punkt 12.)* — Band-Label rechnet auf
   dem **Rohlohn**, das Barometer 11 Zeilen darunter auf **FTE**. 50%/CHF 3'400: „nahe der
   Armutsgrenze" über „Ihr Lohn: CHF 6'800 — nahe am Median".

   **✅ (g) `durchschnitt: 7996` unter BFS-Attribution** *(behoben `cbd422a`: ersatzlos raus, kein Ersatz erfunden. **Der Befund war zu gross:** `p10 4487`/`p90 12178` stehen wörtlich in der LSE-2022-Mitteilung — der `verify`-Kommentar war zu pessimistisch. Unbelegt war NUR der Durchschnitt. Dafür fand die Gegenprüfung einen NEUEN Blocker: die **LSE 2024** ist seit 25.11.2025 publiziert → Median 7024, p10 4635, p90 12526, alle drei belegt.)* — `de.js:2255` (+4 Spr.) nennt die Zahl
   namentlich und schreibt sie dem BFS zu; belegt ist nur der Median `6788`
   (BFS-Medienmitteilung 19.03.2024). Mittelwert/Perzentile stehen nur in **STAT-TAB**
   (nicht zitierbar). **Drei unabhängige Prüfer** (swiss-precision, link-checker, code-review).
   ⚠️ `lohnEinordnung.test.js:5` deckt 7996 in derselben Assertion wie den belegten Median ab
   („amtlich belegt") — der Test leiht der ungeprüften Zahl Autorität.

   **✅ (h) a11y-🔴 (a11y-Prüfer + Polygrafin unabhängig)** *(behoben `cbd422a` + `7000c54`:
   Deep-Varianten für Text — `readoutColor`/`accentText`/`dotTextColor` —, die kräftigen Töne
   bleiben der Grafik. Eigener Satz `mindestlohnBreachedLine` + im aria-Label, damit die
   Unterschreitung nicht mehr nur in der Farbe steht. Dazu der Regel-Konflikt Frucht-Farbe
   vs. WCAG 1.4.11: **die erste Vorlage an Stebler Studios war falsch gerechnet** — „Spur
   dunkler" macht es schlimmer (2.27→1.71→Tiefpunkt 1.05), weil die Frucht im Hellmodus
   dunkler ist als die Spur. Gelöst mit `lightDeep` (gleicher Farbton, weniger Helligkeit),
   Identitätsfarbe `light` unberührt; `lebensbereiche.contrast.test.js` rechnet nach.)*
   ↓ Fundtext Runde 8: rohes `palette.gold` als **Text**
   = **1.93:1** (nötig 4.5:1) in `LohnEinordnung.jsx:86,114` + `RegionalBarometer.jsx:121,129` —
   der Gold-Fall ist die Unter-Median-Lage, also die Zielgruppe. `readoutColor` (Deep) steht
   27 Zeilen höher fertig da; `MietVergleich.jsx:51` hat den Fix schon.
   **Und:** Mindestlohn-Unterschreitung **nur über Farbe** (WCAG 1.4.1 **Level A**) — Text in
   beiden Zuständen identisch, `aria-label` nennt sie nicht, und der ausformulierte Satz
   `lohnCheck.unterMindestlohn` rendert **nur** in `ChapterView`, nicht in `FinanzUebersicht`.

   **✅ (i) `unpaidWage` behauptet einen Betrag für einen unbekannten Zeitraum** *(behoben `cbd422a`: Zeitraum offen ⇒ Betrag offen; der Monatslohn steht als benannter Anhalt daneben.)* —
   `briefGenerator.js:531`: `{months}` bleibt „[bitte ergänzen]", der Betrag wird mit **einem**
   Monatslohn gefüllt. Wer 3 Monate schuldet, mahnt gedruckt ein Drittel.
0a. **Alt-PII auf der Platte löschen — Stebler Studios führt aus** (~85 MB, ausserhalb git):
   fünf Vor-Purge-Mirror in `_maloja-archiv/` (durchgehend Drittperson-Name) + `maloja_frontend_STRAY`
   (kein `.git`, nichts Einzigartiges, aber eigene veraltete `SESSION_START.md` = Zweitwahrheit)
   + `docs-archive-2026-07-14/_research-2026-05_BACKUP-vor-namensersetzung`.
   **Bleibt:** `maloja-mirror-PURGE2.git` (0 PII, HEAD `35bd840`) · `handoffs/` · die neue
   `HASH-LANDKARTE-vor-purge.md`. Der Purge ist damit erstmals auch lokal fertig.
   (In `research-2026-05/` sind die 11 Beispiel-Namen bereits auf `M./A. Muster` gehoben.)
0b. **Infomaniak-Panel `Permissions-Policy` → `geolocation=(self)` — GEPARKT zur Logins-/Backend-Phase** (Stebler-Studios-Entscheid 2026-07-14). Aktuell `geolocation=()` → **blockt den Opt-in-Standort der Notfall-Vorlesekarte** (einzige Folge). Panel-Handgriff, unabhängig von Logins, aber bewusst gebündelt. Der r7-`.htaccess`-Fix greift NICHT (`deploy.sh` löscht `dist/.htaccess`; Header laufen übers Panel). Gegenprüfen: `curl -sD - -o /dev/null https://malojaplana.ch/ | grep -i permissions-policy`. Merker: repo-`.htaccess` ist damit **vestigial**.
1. **Offene Kleinigkeiten aus der Sitzung 2026-07-15** (alle auf den zwei Feature-Zweigen):
   - **RM-Feinschliff:** Die neuen Strings (`lohnCheck.hoursMissing`, `briefe.jobPicker`,
     `lohnEinordnung.*`, `finanzen.sideEmployer*`) sind in rm Bau-Qualität, kein Endstand.
   - **Doppelte Kanton-Nennung** im Lohn-Brief: „sowie Genf — Art. 39K LIRT **(Kanton Genf)**".
     Die Vorlage hängt „(Kanton X)" an, die `gesetz`-Strings tragen den Kanton schon vorne.
     Betrifft alle 5 Kantone, ist pre-existing, reines Rauschen — kein Fehler.
   - **Marken-Kollision** im Miet-Barometer ist gefixt (`f6d45b9`), aber nur für „!" vs. Strich.
   - **`verify:true`-Fallback ohne Deckung:** Seit NE/BS belegt sind, trägt KEIN Kanton mehr
     `verify: true` — der neutrale Zweig in `wageClaimRefs` ist damit nicht mehr über einen
     echten Kanton getestet (Wächter dafür in `lohnRechtsstellen.test.js`).
2. **⭐ Tresor Phase 2b — Schritt 1.** Bestandsaufnahme
   2026-07-13 fertig (`secureStore.js` dormant/0 Importe, PBKDF2 100k, alle 4 🔴 real im
   Code bestätigt). Sicher beginnen — nichts ist aktiviert, reine Logik + Tests, **KEINE UI**:
   die 4 Blocker im dormanten `secureStore` fixen — (1) Doku-Blobs vor dem Verschlüsseln
   hydrieren · (2) `or5_*_prerestore`-Klartext mit-löschen · (3) Crash-Guard um
   `unpackRecord`/`atob` · (4) Backup bei aktivem Tresor nicht leer — plus PBKDF2 100k→600k
   (versioniert), Passphrase-Stärke, `VAULT_*`→`TRESOR_*`. Dann UI (Schritt 2), dann
   Voll-Zyklus live verifizieren (Schritt 3). Details: `docs/design/tresor-lock.md`.
   Bau-Freigabe nötig (berührt ALLE Daten — hohe Sorgfalt).
   ~~**Vorher/parallel — DEPLOY-BEREIT:** `main` (`e2953f7`, #72–#80) ist Deploy-Gate-GRÜN
   (Predeploy-Runde 5, Marke gesetzt).~~ **Überholt (2026-07-15):** `e2953f7` war der dritte
   tote `main`-Hash in dieser Datei; die Runden 4–7 (#72–#84) sind längst deployt und
   verified-live in `index-1f4c6867.js`. Der aktuelle Stand ist **Runde 8, Gate ROT** — siehe
   Punkt 0. ⚠️ Mindestlohn-Daten sind Stand 2026 (offiziell verifiziert) — vor JEDEM
   künftigen Jahreswechsel neu prüfen (GE/NE/BS indexiert).
   **Weiter geparkt (nicht blockierend) — whole-app-a11y/design-Sweep** (aus Runde-4/5-Vollbatterie):
   `MobileNav`-Schubladen-Fokus-Management (Fokus rein/zurück, Hintergrund inert) · Doppel-`h1`
   in `Lebenssituationen.jsx` (→ `PageTitle`) · `DocumentTresor`-Icon-Buttons 36→44px + Lösch-Rückfrage ·
   `LanguageSwitcher` kein 44px · `ChartsAdvanced` Farbenblind (rose-Duplikat + Hex statt Token) ·
   `htmlFor`/`id`-Kopplung breit (`LabeledField`-Migration fortsetzen) · Zweit-Formular-Tap-Ziele <44px ·
   `FinanzUebersicht`-StatusCard-SaaS-Muster · Token-Hygiene (Abstands-Drift, `PrimaryButton`-Reuse,
   Pseudo-Headings, `text.xs-1`) · Dashboard-`mvo.fields`-Doppel-Scan · `ChapterView:1785`-`.replace`-Kette ·
   2 ungeschützte `localStorage`-Zeilen · Meta-CSP als HTTP-Header · AHV Phase B.
3. **rm-Gegenlese** der neuen Keys (`TODO(rm)` gesetzt): `ipvStatus.*`, `barKurz.*`,
   `schnellcheck.ipvSubsumed/ipvEnthalten`, `sozialhilfe.repayment*` — Muttersprachler:in.
   **Neu dazu:** die in Predeploy-Runde 2 ergänzten RM-Vus-Formen (`{sie,du}`-Split) sind
   Best-Effort und gehören in dieselbe Gegenlese.
4. **Design-Vision offen (Discussion/Build):** #3-Instrumente EL (qualitativ) · Baum↔Obstgarten
   (Entscheid E) · Haus-Karte vs. Skeuo-Liste Metapher-Abgleich. Backlog: `docs/design/design-backlog.md` E.
   *(⚠️ Überschneidet sich mit Punkt 8 — beide Einträge stehen bewusst noch da; Zusammenlegen
   ist ein Entscheid von Stebler Studios, nicht des Predeploys.)*
5. **Tresor-Lock bauen** (Konzept steht, `docs/design/tresor-lock.md`): opt-in Passphrase-
   Verschlüsselung aller `or5_*`-Stores, Backup beim Setup. Erst mit ausdrücklicher Freigabe;
   Native-Secure-Safe-Vision (Ordner auf dem Gerät + Keychain/Keystore) → „Logins-Phase"
   zusammen mit App-Store/iOS-Recherche.
6. **Rechts-Feinschliff (offen, belegt vorbereitet):** exakte Kantons-Mechanik IPV automatisch
   vs. Antrag (schärft die Verzweigung); Rückerstattungs-Zahlen sind ZH-Werte (kantonal prüfen).
7. **GitHub-Support-Ticket** (Stebler Studios, Account-Aktion): nach dem Historie-Purge die
   gecachten Commits + `refs/pull/*/head` entfernen lassen (Formular
   support.github.com/contact/private-information). Ein normaler `git clone` ist sauber;
   die PR-Refs tragen die Alt-Gmail noch. Force-push erreicht sie nicht. **Zusätzlich:** die
   zwei privaten Alt-Mails standen kurz in `SESSION_START.md` (Commit `14d4196`, per PR #54
   bereinigt) → im selben Ticket den Cache dafür mit entfernen lassen.
8. **Design-Vision (Diskussion, kein Build) — gewählte Reihenfolge: erst §3, dann §2:**
   §3 Schnellchecks als Instrumente (Prototyp mit *einem* Check), §2 Obstgarten vs. ein
   Baum (Lean: beim einen Baum bleiben). Siehe `docs/IDEEN.md` „Nächste Schritte".
   *(⚠️ Überschneidet sich mit Punkt 4 — siehe dort.)*
9. **`docs/archive` Namen-PII** (offen): Persona-Beispiele mit echtem Namen/Geburtsjahr —
   der Purge ersetzte nur Mail-Strings, nicht Fliesstext. Separater Schritt auf ausdrückliche Freigabe.
10. Offen a11y (nicht-blockierend): #4 Fokusring-Farbe (Kür). rm-Gegenlese (Führerausweis
   + fr/it/rm generell).
11. **✅ ENTSCHIEDEN — Regel-Konflikt Frucht-Farbe vs. WCAG 1.4.11** (Stebler Studios,
   2026-07-15; umgesetzt in `7000c54`, Regel 3a in `docs/design/farb-und-daten-system.md`).
   Die Frucht-Regel der Doku bleibt; die Füllung nimmt einen eigenen **Füll-Ton**
   (`bereichFillColor` → `lightDeep`): gleicher Farbton, weniger Helligkeit.
   Birne `#7E9A4E`→`#6C8343` (3.03/3.58 ✓), Haselnuss `#A8895E`→`#947750` (3.00/3.54 ✓).
   `light` bleibt unberührt (Identität am Baum, den Karten, Reitern, Arztkoffer — und der
   Helligkeits-Kanal der Reihenfolge). **Nur hell** — im Dunkeln trägt `dark` schon (4.83/4.33).
   ⚠️ **Lehrstück:** Die erste Vorlage schlug „Spur dunkler" vor und behauptete ≈3.1–3.4:1.
   Das war **geraten und falsch** — nachgerechnet wird es schlimmer (2.27→1.71, Tiefpunkt
   ~1.05), weil die Frucht im Hellmodus dunkler ist als die helle Spur. Erst der zweite,
   gerechnete Anlauf trug. In einer Runde, die geratene Zahlen aufräumt, war das die falsche
   Art zu fragen: **erst rechnen, dann vorlegen.**
   Neu offen daraus: neue Instrumente brauchen für ihren Bereich ein `lightDeep`, sonst
   fällt `bereichFillColor` still auf `light` zurück (Dev-Warnung + Test hüten das).
12. **Design-Entscheid offen — Einkommens-Bänder in `FinanzUebersicht.jsx:~214`** (aus
   Runde 8, Fund (f)): Die Bänder mischen **zwei Bezugssysteme in einer Skala** — die
   Armuts-Schwellen (2279, 4000) messen das TATSÄCHLICHE Monatseinkommen, die
   Median-Schwellen (`LOHN_REFERENZ.median`, 10000) messen das Lohnniveau, das darunter
   liegende Barometer rechnet auf Vollzeit hoch. Beide Aussagen sind wahr, über
   verschiedene Fragen — nebeneinander lasen sie sich als Widerspruch („nahe der
   Armutsgrenze" über „CHF 6'800 — nahe am Median"). Entschärft ist es über das Label
   („Was monatlich reinkommt"), gelöst ist es nicht. Offen auch: sind 2279 / 4000 belegt,
   und auf welcher Basis (netto/brutto)? Kein Blocker, aber ein echter Design-Entscheid.
13. **Governance-Reste aus Runde 8** (nicht blockierend, aber Arbeit ausserhalb git):
   - `.claude/settings.json` ist weiterhin **ungetrackt** (`.gitignore:21`), enthält aber
     deny/ask-Liste **und** den Tests-vor-Commit-Hook. Massstab der eigenen `.gitignore`:
     „Was nicht in git ist, ist nicht sicher."
   - Darin: `Bash(git push:*)` steht **gleichzeitig** in `allow` und `ask` → `allow` gewinnt,
     `ask` läuft leer. Der `allow`-Block existiert überhaupt und enthält als einzigen Eintrag
     genau `git push` — der Memory-Entscheid lautet „nur deny+ask, kein allow".
   - `public/icon-preview.html` wird nach `dist/` gespiegelt → live unter
     `malojaplana.ch/icon-preview.html`, mit Inline-`<script>` und **ohne** die Meta-CSP aus
     `index.html`. Nicht ausnutzbar (nur statische Arrays), aber ein Dev-Werkzeug auf Prod.
   - `frame-ancestors 'none'` in `index.html:6` ist **wirkungslos** — die CSP-Spec ignoriert
     die Direktive in `<meta>`. Klickjacking-Schutz sieht vorhanden aus, ist es nicht.
     → gehört als HTTP-Header ins Infomaniak-Panel, zusammen mit Punkt 0b.
   - Stand „2 ungeschützte `localStorage`-Zeilen" ist **falsch**: es sind **12 aktive**
     (+9 im dormanten Tresor). Keine neu aus Runde 8.

## Nicht anfassen (Leitplanken)

> Gerettet aus dem archivierten `PROJECT_STATUS.md`/`PROJECT_HANDOFF.md`. Identität
> (Zero-Deps, Offline/Calm/Deterministic/Privacy) steht in `CLAUDE.md` — hier nur die
> konkreten Do-Not-Touch-Punkte.

- **localStorage-Keys `or5_*`** — keine Migrationen ohne ausdrückliche Freigabe (User-Daten).
- **Dependencies** — nur React + React-DOM als Runtime-Deps; kein Bloat.
- **Build-Budget** — Phase 1 < 200 KB gzip, Phase 2 < 250 KB gzip.
- **Build-Tool Vite** und **Inline-Styles/tokens.css** nicht wechseln (kein CSS-in-JS).
- **SKOS Grundbedarf** — pauschal nach Haushaltsgrösse ist *bewusste* Vereinfachung (KI-001), kein Refactoring.
- **PremiumSubsidy/IPV-Berechnung** — nicht anfassen.
- **Gross/Netto-Toggle** und **Multi-Person-Haushaltsmodell** — bewusst zurückgestellt.
- **KI-007:** kein Web-Crypto-Fallback — offen, niedrige Priorität.

## Merker (Fallen)

- **⭐ Vor jedem Deploy: ist die Version in `package.json` schon getaggt?** (`git tag -l v<version>`).
  Am 17.09. zweimal nicht angehoben — `deploy.sh` meldet dann nur «Tag existiert bereits», und der
  neue Live-Stand hätte kein eigenes Tag. Release-PR (Version + Changelog-Block) vor der Marke.
- **Mehrere parallele PRs mit CHANGELOG-Zeilen** kollidieren nur dort: in einem Release-Zweig
  zusammenführen (wie #208); GitHub zeigt die Einzel-PRs danach als gemergt.
- **Service Worker nur hinter dem BetaGate** (`registerServiceWorker` in `AppInner`): Offline-Tests
  brauchen den Beispiel-Modus oder `or5_beta_access` (nur lokal setzen). Messaufbau lokal:
  `vite preview`, Server stoppen, neu laden (K59).
- **JS-`\b` versagt bei Akzenten** (`êtes` → «tes»): für Anrede-Prüfungen `\p{L}`-Grenzen nehmen.

- **⭐ Sitzung IMMER aus `maloja-frontend/` starten, nie aus `~/Projects/maloja plana/`.**
  Claude Code sucht `.claude/` relativ zum Arbeitsverzeichnis. Auf der Container-Ebene gibt es
  keins → die 9 Prüf-Agenten und die Slash-Commands laden nicht, `/maloja-predeploy` ruft ins
  Leere. Es ist **der Ort, nicht das Timing** — ein Neustart behebt es nicht. (Teuer gelernt
  in Runde 8: die Doku behauptete an zwei Stellen „lädt beim nächsten Sitzungsstart".)
- **⭐ Gegenprobe vor Glauben — Schritt 1 jedes Predeploys:** `git rev-parse HEAD` und
  `git diff <LIVE-Marker>..HEAD -- src/`. Diese Datei kann einen Merge alt sein; ist das
  `src/`-Delta nicht leer, hängt ein echter Deploy — egal was oben steht. (In Runde 8 stand
  hier „`main` IST live, kein Deploy hängt", während 23 `src/`-Dateien davor lagen.)
- Neue `<button>`/Titel IMMER `color` setzen (Dark-Mode-Falle).
- Bei i18n-Edits zügig committen.
- Parallel-Sitzung im selben Working Tree: eigenen Branch ab `main` nehmen (nicht nur
  eigene Dateien stagen — Datei-Isolation ≠ Branch-Isolation; teuer gelernt bei PR #19).
- Onboarding-Bypass zum Testen: `or5_onboarding_done` / `or5_lang` / `or5_tour_done` = true.
- **Historie-Purge IMMER auf frischem `git clone --mirror` von GitHub**, nie dem lokalen
  Repo — dem können Refs fehlen (Alt-Tags/PR-Branches), die sonst die Alt-Historie am
  Leben halten. Lokales `git config user.name` muss „Stebler Studios" sein (nie Vorname).
