# Konzept: Beratungsmodus und Übergabe aufs Handy (mit Planet13)

**Stand:** 06.12.2026 · **Status:** Entwurf, nichts gebaut, nichts entschieden
**Anlass:** Planet13 möchte Maloja Plana in der Beratung nutzen.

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
| Daten direkt im QR-Code | ❌ fällt weg | Rund 600 Bytes gegen bis zu 50 MB. Auch mehrere Codes nacheinander («QR-Film») sind bei dieser Menge nicht zumutbar |
| Direkt von Gerät zu Gerät (WebRTC) | ⚠️ unsicher | Öffentliches WLAN blockiert solche Verbindungen oft. Braucht trotzdem einen Server für den Verbindungsaufbau |
| **Verschlüsselte Abholung** | ✅ Empfehlung | Funktioniert immer, egal wie gross. Der Server sieht nur verschlüsselte Daten |
| Backup-Datei manuell übertragen (Mail, USB) | ❌ ungeeignet | Die Datei bliebe auf dem PC oder in einem Postfach liegen |

## 4. Vorschlag: verschlüsselte Abholung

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

## 5. Was vor dem Bau entschieden werden muss

- [ ] **Grundsatzentscheid Backend.** Es wäre der erste Server, mit dem die Live-App spricht. Laut `BACKEND_FUER_MICH.md` geht das nur mit bewusstem Entscheid und Sicherheits-Review.
- [ ] **Sicherheitsregel der App (CSP).** Heute erlaubt sie nur Verbindungen zur eigenen Adresse. Läuft der Server unter derselben Adresse (zum Beispiel `malojaplana.ch/api`), bleibt die Regel gleich streng.
- [ ] **Datenschutzerklärung** um die Übergabe ergänzen: was kurz auf dem Server liegt, wie lange und dass es verschlüsselt ist. Prüfen durch den `rechts-pruefer`.
- [ ] **Vereinbarung mit Planet13:** wer Zugang bekommt, dass auf ihren PCs nichts bleibt und wer bei Problemen zuständig ist.
- [ ] **Hosting:** Schweizer Hosting wie im Rohbau vorgesehen (Infomaniak/Jelastic).

## 6. Offene Fragen an Planet13

- Wie viele Mitarbeitende brauchen ein Login?
- Welche PCs sind es, mit welchen Browsern? Laufen sie mit gemeinsamen Benutzerkonten?
- Haben die Personen meist ein Smartphone mit Kamera dabei?
- Sollen auch Dokumente (Fotos, Scans) mitgehen oder zuerst nur die Angaben? Nur Angaben wären deutlich kleiner.
- Braucht es auch den umgekehrten Weg: vom Handy auf den PC, um gemeinsam weiterzuarbeiten?

## 7. Nächste Schritte

1. Dieses Konzept mit Planet13 besprechen und die offenen Fragen klären.
2. Grundsatzentscheid Backend fällen (Sophie).
3. Wenn ja: Server-Repo `maloja-server` lokal holen und nur die vier Funktionen oben bauen.
4. Beratungsmodus und Abholung in der App bauen, mit Tests.
5. Sicherheits-Review (`sicherheits-pruefer`) und Rechts-Review (`rechts-pruefer`) vor jedem Livegang.
