# Konzept: Beratungsmodus und Übergabe aufs Handy (mit Planet13)

**Stand:** 28.12.2026 · **Status:** Entwurf, nichts gebaut · **Weg entschieden (Stebler Studios, 28.12.2026):** Stufe 1 ohne Server, nur die Angaben. Ein Server ist eine mögliche Stufe 2, darüber wird erst entschieden, wenn es ihn gibt.
**Anlass:** Planet13 möchte Maloja Plana in der Beratung nutzen.

---

## 0. Der Weg in Kürze (28.12.2026)

| | Stufe 1 · ohne Server | Stufe 2 · mit Server (später, offen) |
|---|---|---|
| **Was geht aufs Handy** | die Angaben (Name, Miete, Lohn usw.) | zusätzlich Fotos und Scans |
| **Wie** | der PC zeigt ein paar QR-Codes nacheinander, das Handy liest sie | verschlüsselte Abholung, Abschnitt 4 |
| **Dokumente** | fotografiert die Person danach selbst mit dem eigenen Handy | können am PC eingescannt werden |
| **Versprechen «kein Server»** | bleibt | muss neu gefasst werden |

### Ablauf Stufe 1

1. Die Mitarbeiterin öffnet Maloja am PC im **Beratungsmodus**: Alles bleibt im Arbeitsspeicher, nichts wird auf dem PC gespeichert.
2. Beide füllen die Angaben aus.
3. «Aufs Handy übergeben»: Der PC zeigt die Codes nacheinander, in Schleife, mit «1 von 4».
4. Die Person öffnet Maloja am Handy, wählt «Angaben übernehmen» und hält die Kamera hin. Das Handy zählt mit und meldet, wenn alle Teile da sind.
5. Das Handy zeigt, was es übernimmt, und fragt vor dem Überschreiben vorhandener Angaben.
6. Der PC beendet den Beratungsmodus und vergisst alles.

### Gemessen und geschätzt

- **Gemessen 28.12.2026:** Die Angaben der Beispielperson (`DEMO_DATA`) sind 3405 Zeichen, mit gzip 1666 Bytes. Als Text kodiert (base64) sind das rund 2220 Zeichen, also **etwa 4 Codes** bei rund 560 Nutzbytes je Code (`QR_MAX_BYTES` = 600).
- **Nicht gemessen:** wie gross die Angaben echter Personen werden. Vor dem Bau mit einem voll ausgefüllten Stand prüfen und eine Obergrenze festlegen.
- **Nicht geprüft:** ob ältere Handys die Codes zuverlässig vom Bildschirm lesen. Das gehört als Probe an den Anfang.

### Was Stufe 1 braucht

- **Kamera freigeben.** Die Live-Seite sperrt sie heute (`Permissions-Policy: camera=()`, `public/.htaccess`, live nachgemessen 28.12.2026). Nötig wäre `camera=(self)`: eine kleine, bewusste Lockerung, mit Sicherheits-Review und Satz in der Datenschutzerklärung.
- **Lesen mit laufender Kamera.** jsQR ist im Projekt schon dabei, liest heute aber nur einzelne Fotos (`src/kkScanner.js`).
- **Beta-Code.** Solange die Code-Wand steht, braucht auch die Person am Handy einen Zugang.
- **Kein Staff-Login.** Ohne Server gibt es nichts, was ein Login schützen könnte, und ein nur im Browser geprüftes Passwort wäre kein echter Schutz. Den Beratungsmodus darf jede Person öffnen.

### Grenze, die offen gesagt werden muss

Die Codes enthalten die Angaben lesbar. Wer den Bildschirm in dem Moment abfilmt, hat sie. Darum: Codes nur auf Knopfdruck zeigen, nach kurzer Zeit ausblenden, Bildschirm abgewandt aufstellen. Ob es zusätzlich einen kurzen Zahlencode braucht, klärt der Sicherheits-Review.

---

## 1. Was Planet13 möchte

Wie bei WhatsApp Web, nur in die andere Richtung:

1. Eine Person sitzt bei Planet13 mit einer Mitarbeiterin am PC im Internetcafé.
2. Die Mitarbeiterin meldet sich mit ihrem **Staff-Passwort** an und füllt Maloja zusammen mit der Person aus.
3. Am Ende zeigt der PC einen **QR-Code**.
4. Die Person scannt ihn mit dem eigenen Handy, und die Daten **wandern aufs Handy**.
5. Auf dem PC wird danach **alles gelöscht**. Die nächste Person sieht nichts.

Das passt zur Grundidee von Maloja: Die Daten gehören der Person und bleiben am Ende nur auf ihrem eigenen Gerät.

## 2. Was es im Code schon gibt (gemessen 06.12.2026)

| Baustein | Wo | Bedeutung für die Übergabe |
|---|---|---|
| Angaben im Browser-Speicher (`or5_data`, `or5_docs` usw.) | `src/utils/storage.js` | Das ist, was übergeben werden muss |
| Dokumente in der Browser-Datenbank, bis 20 MB je Stück | `src/utils/docBlobs.js` | Macht die Datenmenge gross |
| Verschlüsseltes Backup (AES-256-GCM, PBKDF2), Obergrenze 50 MB | `src/utils/backupCrypto.js` | Verpacken und Wiedereinlesen gibt es schon |
| Krypto an einer einzigen Stelle | `src/utils/cryptoCore.js` | Kein zweiter Krypto-Code nötig |
| QR-Code, Obergrenze rund 600 Bytes | `src/utils/qrSicher.js` | Für die Daten selbst viel zu klein |
| Beispiel-Modus: alles nur im Arbeitsspeicher | `src/demo/demoSpeicher.js`, `src/utils/docBlobs.js` | Vorbild für einen Modus ohne Spuren auf dem PC |
| Server-Rohbau mit Login, sieht nur verschlüsselte Daten | privates Repo `maloja-server` | Nicht angeschlossen, nicht live (siehe `BACKEND_FUER_MICH.md`) |

## 3. Geprüfte Wege

| Weg | Urteil | Grund |
|---|---|---|
| **Angaben ohne Dokumente, mehrere QR-Codes nacheinander** | ✅ **Stufe 1** (28.12.2026) | Etwa 4 Codes bei der Beispielperson, kein Server nötig |
| Alles samt Dokumenten im QR-Code | ❌ fällt weg | Rund 600 Bytes je Code gegen bis zu 50 MB |
| Direkt von Gerät zu Gerät (WebRTC) | ⚠️ unsicher | Öffentliches WLAN blockiert solche Verbindungen oft. Braucht trotzdem einen Server für den Verbindungsaufbau |
| Verschlüsselte Abholung | 🕓 Stufe 2, falls es einen Server gibt | Funktioniert auch mit Dokumenten. Der Server sieht nur verschlüsselte Daten |
| Backup-Datei manuell übertragen (Mail, USB) | ❌ ungeeignet | Die Datei bliebe auf dem PC oder in einem Postfach liegen |

## 4. Stufe 2, später: verschlüsselte Abholung

> Gilt erst, wenn Maloja einen Server hat. Bis dahin ist das eine Notiz, kein Auftrag.

### Ablauf

1. **Beratungsmodus am PC.** Die Mitarbeiterin meldet sich mit ihrem persönlichen Staff-Login an. Maloja speichert dann **nichts** auf dem PC, alles bleibt im Arbeitsspeicher (wie im Beispiel-Modus).
2. **«Aufs Handy übergeben».** Der PC verpackt alles wie ein Backup und verschlüsselt es mit einem **Zufallsschlüssel**, der nur für diese eine Übergabe gilt.
3. **Kurz ablegen.** Das verschlüsselte Paket geht auf den Server. Dafür braucht es das Staff-Login.
4. **QR-Code.** Er enthält einen Link nach diesem Muster: `https://malojaplana.ch/app/abholen/<id>#<schluessel>`. Der Teil nach dem «#» wird vom Browser **nie an den Server geschickt**. Der Server kennt also nur die ID, nie den Schlüssel.
5. **Handy scannt.** Maloja öffnet sich auf dem Handy, holt das Paket ab, entschlüsselt es und übernimmt die Daten über den bestehenden Weg zum Wiedereinlesen.
6. **Aufräumen.** Der Server löscht das Paket **sofort nach der ersten Abholung**, spätestens nach etwa 15 Minuten. Der PC beendet den Beratungsmodus und vergisst alles.

### Was der Server können muss (nur das)

- Staff-Login prüfen
- Paket ablegen: nur verschlüsselt, mit Grössengrenze
- Paket einmal abholen, danach sofort löschen
- Pakete nach Ablauf der Frist löschen

Keine Nutzerkonten für die Personen selbst, keine Inhalte im Klartext, kein Tracking.

### Staff-Zugang

- **Ein Login pro Mitarbeiterin oder Mitarbeiter**, kein gemeinsames Passwort. Wer geht, wird einzeln gesperrt.
- Das Login prüft der **Server**. Ein Passwort, das nur im Browser geprüft wird, wäre kein echter Schutz.
- Der Beratungsmodus beendet sich selbst nach einer Weile ohne Aktivität und löscht dabei alles.

## 5. Was vor Stufe 2 entschieden werden muss

- [ ] **Grundsatzentscheid Backend.** Es wäre der erste Server, mit dem die Live-App spricht. Laut `BACKEND_FUER_MICH.md` geht das nur mit bewusstem Entscheid und Sicherheits-Review.
- [ ] **Sicherheitsregel der App (CSP).** Heute erlaubt sie nur Verbindungen zur eigenen Adresse. Läuft der Server unter derselben Adresse (zum Beispiel `malojaplana.ch/api`), bleibt die Regel gleich streng.
- [ ] **Datenschutzerklärung** um die Übergabe ergänzen: was kurz auf dem Server liegt, wie lange und dass es verschlüsselt ist. Prüfen durch den `rechts-pruefer`.
- [ ] **Vereinbarung mit Planet13:** wer Zugang bekommt, dass auf ihren PCs nichts bleibt und wer bei Problemen zuständig ist.
- [ ] **Hosting:** Schweizer Hosting wie im Rohbau vorgesehen (Infomaniak/Jelastic).

## 6. Offene Fragen an Planet13

1. **Scannt ihr am PC überhaupt Papiere ein, oder reicht es, wenn die Person sie danach mit dem eigenen Handy fotografiert?** Davon hängt ab, ob Stufe 1 genügt.
2. Haben die Personen meist ein Smartphone mit Kamera dabei?
3. Welche PCs sind es, mit welchen Browsern? Laufen sie mit gemeinsamen Benutzerkonten?
4. Kann der Bildschirm so stehen, dass andere im Internetcafé nicht mitlesen?
5. Braucht es auch den umgekehrten Weg: vom Handy auf den PC, um gemeinsam weiterzuarbeiten?

*Erst für Stufe 2:* Wie viele Mitarbeitende bräuchten ein Login?

## 7. Nächste Schritte

1. Die Fragen aus Abschnitt 6 mit Planet13 klären.
2. Probe: vier Codes nacheinander am PC zeigen und mit zwei, drei verschiedenen Handys lesen.
3. Mit einem voll ausgefüllten Stand messen, wie viele Codes es werden.
4. Stufe 1 auf Zuruf bauen, mit Tests. Vor jedem Livegang Sicherheits-Review (`sicherheits-pruefer`) und Rechts-Review (`rechts-pruefer`).
5. Stufe 2 erst wieder aufnehmen, wenn es einen Server gibt. Dann `maloja-server` holen und nur die Funktionen aus Abschnitt 4 bauen.
