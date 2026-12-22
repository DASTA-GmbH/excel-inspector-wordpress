# DASTA XLSX Inspector für WordPress

[English](README.md) · [Prüfumfang und interaktives Beispiel](https://www.dasta-gmbh.de/wissen/excel-inspector/)

Eine Preisliste für den öffentlichen Download kann auf einem ausgeblendeten Blatt noch Einkaufspreise enthalten. Prüfen Sie die lokale Kopie **vor** dem Hochladen in die Mediathek.

1. Öffnen Sie im Administrationsbereich **Medien → XLSX vor Upload prüfen**.
2. Wählen Sie eine lokale XLSX und klicken Sie auf **Lokal prüfen**. Der Bericht nennt die Positionen ausgeblendeter Blätter, Zeilen und Spaltenbereiche sowie die Adressen klassischer Zellnotizen. Die Blattzählung beginnt bei 1 und umfasst ausgeblendete Blätter.
3. Entscheiden Sie, welche Informationen die Zielgruppe sehen darf. **Zurücksetzen** entfernt Auswahl und Bericht. Wiederholen Sie die Prüfung nach jeder Änderung. Laden Sie die geprüfte Fassung bei Bedarf separat hoch.

Die Prüfung läuft manuell auf dieser einen Seite. Mediathek, Blockeditor, Drag-and-drop, API und weitere Uploadwege arbeiten unabhängig davon. Bereits hochgeladene Dateien können öffentlich erreichbar sein. Ein leerer Bericht erteilt keine Freigabe.

## Ausprobieren

Speichern Sie [die beiden synthetischen Mappen der DASTA GmbH](https://github.com/DASTA-GmbH/excel-inspector/tree/main/examples) auf Ihrem Gerät. Prüfen Sie `example.xlsx` lokal. Auf Blatt 1 sollten Sie die ausgeblendete Zeile 4, Spalte C und eine Notiz in B2 finden. Blatt 2 trägt die Kennzeichnung `veryHidden`. Die Kontrollmappe `values.xlsx` hat ein Blatt und keine Funde. Benennen Sie für die Gegenprobe eine Textdatei in `.xlsx` um. Dann erscheint **Nicht geprüft**.

## Installation

Vorgesehen für WordPress 6.9, PHP ab 7.4 und aktuelle Browser mit JavaScript-Modulen und `DecompressionStream('deflate-raw')`. Englisch und Deutsch (`de_DE`) sind enthalten.

Verwenden Sie das installierbare ZIP-Archiv oder erzeugen Sie es mit Python 3 aus diesem Projekt.

```sh
python3 build.py
```

Installieren Sie `dist/dasta-xlsx-inspector-0.1.0.zip` auf einer Testseite über **Plugins → Neues Plugin hinzufügen → Plugin hochladen** und aktivieren Sie es. Das ZIP enthält den unminifizierten Browsercode. Zum Entfernen deaktivieren und löschen Sie das Plugin unter Plugins. Es legt keine Einstellungen, Datensätze oder Tabellen an.

Neue Versionen für die manuelle Installation finden Sie unter [GitHub Releases](https://github.com/DASTA-GmbH/excel-inspector-wordpress/releases). Die `Update URI` im Standardarchiv schützt vor dem Austausch durch ein ähnlich benanntes Plugin aus dem Verzeichnis. Für die Prüfung durch WordPress.org erzeugt `python3 build.py --directory-paket` ein zweites ZIP ohne diese Kopfzeile und die beiden Projektanleitungen. Die Plugin-Beschreibung und beide Sprachfassungen bleiben enthalten. Beide Fassungen prüfen die gleichen Merkmale.

## Datenfluss und Grenzen

Für den [Menüpunkt unter Medien](https://developer.wordpress.org/reference/functions/add_media_page/) ist die Berechtigung `upload_files` erforderlich. Das Plugin [lädt seine Skripte](https://developer.wordpress.org/reference/hooks/admin_enqueue_scripts/) nur auf dieser Verwaltungsseite. Es hat keine Uploadfunktion, nutzt keinen externen Dienst und überträgt keine Mappendaten. Es speichert keine Funde und fügt weder Besuchermessung noch Links auf öffentlichen Seiten hinzu. WordPress und weitere Software auf der Seite arbeiten unabhängig davon. Nutzen Sie eine vertrauenswürdige Installation.

Unterstützt werden herkömmliche unverschlüsselte XLSX mit Arbeitsblättern im OOXML-Transitional-Format. Die Grenzen liegen bei 10 MiB Dateigröße, insgesamt 32 MiB entpackt, 8 MiB je Bestandteil, 1.024 Archiveinträgen, 100 Blättern und 5.000 Funden. Große Dateien können den Browser verlangsamen. Makros, moderne Kommentarverläufe, Diagrammblätter und unbekannte Formate können die Prüfung verhindern. Bei einem Abbruch die Mappe manuell prüfen.

Erfasst werden ausdrücklich als ausgeblendet markierte Bereiche und klassische Notizadressen. Verdeckende Formatierungen, Formeln, benannte Bereiche, Objekte, Verknüpfungen, Metadaten und personenbezogene Angaben in Zellen bleiben ungeprüft. Das Plugin wertet keine Formeln aus, folgt keinen Verknüpfungen in der Mappe und ändert oder entfernt keine Daten.

## Tests und Lizenzen

Führen Sie `node --test tests/*.test.mjs` mit Node.js ab Version 22 aus. Mit PHP CLI, Playwright und Chromium können Sie mit `node tests/browser.mjs /pfad/zu/examples` die beiden Beispielmappen prüfen. Der Browsertest simuliert die WordPress-Schnittstellen, testet beide Sprachen und erfasst Anfragen nach dem Laden. Prüfen Sie auf einer echten Installation zusätzlich den Menüzugriff mit und ohne Uploadrecht sowie das Netzwerkprotokoll.

DASTA GmbH · Mit KI-Unterstützung entwickelt · [GPL-3.0-or-later](LICENSE). Der Prüfkern in [js/core](js/core) steht unter Apache-2.0. Dieses Projekt ist unabhängig von WordPress.
