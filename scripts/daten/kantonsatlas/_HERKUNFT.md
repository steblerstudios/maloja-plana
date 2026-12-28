# Kantonsatlas-Daten in Maloja Plana

Kopie aus dem **Maloja-Kantonsatlas** (Unterprojekt von Maloja Plana, liegt neben diesem Repo,
eigene Karte mit 15 Ebenen). Hier liegt nur, was die öffentlichen Seiten brauchen. Gelesen beim
Bauen von `scripts/seiten-figuren.mjs`, `scripts/seiten-vergleich.mjs` und `scripts/seiten/kantonsatlas.mjs`, nicht im App-Bündel.
**Seit 09.11.2026 (Variante C):** `scripts/app-verstehen.mjs` erzeugt daraus `src/data/kantonskarten.js` (Pfade, Stufen und Werte von zwei Karten). Die App lädt sie erst, wenn jemand im Werkzeug «auf der Karte» aufklappt, nie im Startbündel. Nach jeder Änderung hier: `node scripts/app-verstehen.mjs` (der Test `verstehenImWerkzeug.test.js` wird sonst rot).

| Datei | Inhalt | Quelle |
|---|---|---|
| `praemien.json` | mittlere Monatsprämie je Kanton und für die ganze Schweiz, Erwachsene (`erw`), junge Erwachsene (`jung`), Kinder (`kind`), alle (`alle`); `y26`, `y27` und Veränderung `pct` in Prozent | BAG, «Kantonale Prämien 2026/2027», 29.09.2026 |
| `last.json` | Prämienlast vor (`lastSingle`, `lastPaar`) und nach Verbilligung (`lastNachIpv`), Bezugsquote, Entlastung, Werte «nur 2025» | ESTV Median-Reineinkommen 2022; BAG Statistik der OKP 2025 (T 4.02, T 4.08); Methode im Atlas, Abschnitt «Stand 01.11.2026» |
| `steuern.json` | Steuerbelastung im Hauptort bei 50/80/120 Tausend Fr., ledig, ohne Kinder und Konfession; tiefste und höchste Gemeinde bei 80'000 | ESTV Steuerbelastungsstatistik, Steuerjahr 2026, abgerufen 24.10.2026 |
| `lohn_miete.json` | Medianlohn 2024/2022 der Grossregion (Vollzeit, brutto); Nettomiete 2024 im Kanton, 3 Zimmer mit Vertrauensintervall; `anteil` = Miete 3 Zimmer in % des Medianlohns | BFS LSE (T1_gr), BFS Strukturerhebung (T 09.03.03.01) |
| `leerwohnungsziffer.json` | Leerwohnungsziffer 1.6.2026 und Vorjahr, Anzahl leerer Wohnungen | BFS Leerwohnungszählung, T 09.03.04.04 |
| `sozialhilfe.json` | Sozialhilfequote 2025 (`q25`), 2024, 2023, 2015 — 2023/2024 in der vom BFS revidierten Fassung (LU 2024, AI 2023/2024, TI 2024 geändert); ab 2025 neue Methode | BFS Sozialhilfestatistik, PxWeb px-x-1304030000_121, publiziert 27.10.2026, abgerufen 10.11.2026 |
| `el_quote.json` | EL-Quote zur AHV und IV, Dezember 2025 und Vorjahr | BSV Statistik der EL 2025 |
| `arbeitslosenquote.json` | Arbeitslosenquote September 2026, Vorjahr, Schnitt 2025 | SECO, Lage auf dem Arbeitsmarkt |
| `familienzulagen.json` | Kinder-, Ausbildungs- und Geburtszulagen 2026 | BSV, Arten und Ansätze der Familienzulagen 2026 |
| `kita_abzug.json` | Höchstabzug Kinderdrittbetreuung je Kanton und Bund (`CH_BUND`), Steuerjahr 2026, mit Link je Kanton | ESTV/SSK Kantonsblätter (Februar 2026), DBG Art. 33 Abs. 3 |
| `paths.json` | SVG-Pfade der 26 Kantone und der grossen Seen (800 × 520), für die Karten auf `/kantonsatlas/` | BFS GEOSTAT «Generalisierte Gemeindegrenzen», Stand 2021, OPEN-BY; aufbereitet mit swiss-maps 4.5.0 (BSD-3-Clause), vereinfacht mit `kantonsatlas/werkzeuge/topaths.js`. **Nicht belegt:** welche Ausgabe 2021 genau (vermutlich 1.1.2021, Bestellnummer ag-b-00.03-875-gg21); der Pfad der Quelldatei ist nirgends festgehalten (Rechtsprüfung 06.11.2026) |
| `auslaenderanteil.json` | **Nicht aus dem Atlas-Ordner, hier erhoben (10.12.2026).** Ständige Wohnbevölkerung Ende 2025 (`tot`), davon ohne Schweizer Pass (`aus`), Anteil `q` in % | BFS STATPOP, PxWeb px-x-0102010000_101, Jahr 2025, abgerufen 10.12.2026 |
| `niederlassung_c.json` | **Hier erhoben (10.12.2026).** Ständige ausländische Wohnbevölkerung (`staendig`), davon mit C (`c`), Anteil `q` in % | SEM Ausländerstatistik Oktober 2026, Tabelle 2-10, Stand 31.10.2026 |
| `einbuergerungen.json` | **Hier erhoben (10.12.2026).** Einbürgerungen 2025: total, davon mit Wohnsitz in der Schweiz (`ch`), ordentlich (`ord`), erleichtert (`erl`); Nenner `ausl24` = ständige Wohnbevölkerung ohne Schweizer Pass Ende 2024 (BFS STATPOP); `q` = `ch` / `ausl24` × 100 | SEM «Einbürgerungen nach Kanton» 2025; BFS STATPOP 2024 |
| `ausweis_f_arbeit.json` | **Hier erhoben (10.12.2026).** 18- bis 64-Jährige mit Ausweis F (`faehig`), davon erwerbstätig (`taetig`), Quote `q` in % (vom SEM ausgewiesen, mit vorläufig aufgenommenen Flüchtlingen, ohne S) | SEM Asylstatistik Oktober 2026, Tabelle 6-20, Stand 31.10.2026 |
| `alimente.json` | Alimentenbevorschussung je Kanton (Höchstbetrag, Grenze, Rechtsgrundlage) — noch auf keiner Seite verwendet | kantonale Erlasse, abgerufen 24.10.2026 |

**Die vier Behörden-Dateien** (auslaenderanteil, niederlassung_c, einbuergerungen, ausweis_f_arbeit) gibt es im Atlas-Ordner noch nicht; der Abgleich unten kennt sie nicht und lässt sie in Ruhe. Nachzug in den Atlas: offen.

**Gleich halten:** `node scripts/kantonsatlas-abgleich.mjs` vergleicht mit dem Atlas,
`--uebernehmen` schreibt die Atlas-Fassung hierher. Danach `node scripts/build-seiten.mjs`.

**Was der Test prüft** (`src/__tests__/hintergrundSeiten.test.js`): Für 2027 passt die Kopie zur
Prämienregionen-Datei in `src/data/praemienRegionenDaten.js` — bei Kantonen mit einer Region
gleich, sonst liegt das Kantonsmittel zwischen den Regionswerten.

**Bekannter Unterschied 2026:** `y26` sind die angepassten Vorjahreswerte, mit denen das BAG in der
Tabelle von 2027 vergleicht. Die 2026 ursprünglich genehmigten Prämien in `praemienRegionenDaten.js`
weichen davon um bis zu 8.50 Franken ab (gemessen 04.11.2026). Beides ist richtig, nur anders
definiert; die Seite nennt den Unterschied.
