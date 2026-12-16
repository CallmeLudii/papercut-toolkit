# Papercut Toolkit

Papercut erzeugt interaktive Präsentationen und Dashboards aus JSON. Ein eigener Browser-Generator rendert Papierschnitt-Landschaften nach Seed, Farbwelt und Format. Die Ausgaben sind eigenständige HTML-Dateien.

[Präsentation öffnen](https://callmeludii.github.io/papercut-toolkit/beispiele/praesentation.html) · [Dashboard öffnen](https://callmeludii.github.io/papercut-toolkit/beispiele/dashboard.html) · [Generator öffnen](https://callmeludii.github.io/papercut-toolkit/papercut-generator/papercut-generator.html)

## Einblick in die Demos

| Interaktive Präsentation | Dashboard | Landschaftsgenerator |
| --- | --- | --- |
| [![Quizfolie mit markierter Antwort und Erläuterung](bilder/papercut-praesentation.jpg)](https://callmeludii.github.io/papercut-toolkit/beispiele/praesentation.html) | [![Dashboard für einen fiktiven Pilot mit abhakbarer Aufgabenliste](bilder/papercut-dashboard.jpg)](https://callmeludii.github.io/papercut-toolkit/beispiele/dashboard.html) | [![Generator mit Landschaftsvorschau, Seed und Formatauswahl](bilder/papercut-generator.jpg)](https://callmeludii.github.io/papercut-toolkit/papercut-generator/papercut-generator.html) |

## Mein Beitrag

Ich habe aus Vorlagen für Präsentation und Dashboard ein gemeinsam nutzbares Toolkit aufgebaut. Der Generator erstellt wiederholbare Landschaften anhand eines Seeds. Der Agenten-Skill beschreibt, wie aus strukturierten Eingaben daraus bedienbare Beispiele entstehen. Die öffentliche Fassung enthält fiktive Inhalte und vier automatisierte Tests.

## Direkt ausprobieren

| Beispiel | Was du ausprobieren kannst |
| --- | --- |
| [Präsentation öffnen](https://callmeludii.github.io/papercut-toolkit/beispiele/praesentation.html) | Folien wechseln, das Beispielquiz beantworten und mit **N** den Sprechzettel öffnen |
| [Dashboard öffnen](https://callmeludii.github.io/papercut-toolkit/beispiele/dashboard.html) | Kacheln wechseln, die Aufgabenliste öffnen und einen Punkt abhaken |
| [Generator öffnen](https://callmeludii.github.io/papercut-toolkit/papercut-generator/papercut-generator.html) | Seed und Farbwelt ändern und eine eigene Landschaft als PNG exportieren |

Die Präsentation und das Dashboard verwenden erfundene Werte.

## Vom Beispiel zur eigenen Datei

Voraussetzung ist Node.js ab Version 20. Führe die Befehle im Repo-Stamm aus. Der Standard-Build startet keinen Browserprozess und benötigt keine npm-Abhängigkeiten.

```sh
node papercut-ui/bauen-ui.js beispiele/praesentation.json ausgabe/pilot.html
node papercut-ui/bauen-dash.js beispiele/dashboard.json ausgabe/dashboard.html
```

Öffne `ausgabe/pilot.html` und `ausgabe/dashboard.html` im Browser. Neben der Präsentation entsteht `ausgabe/pilot-sprechzettel.md`. Die HTML-Dateien können einzeln weitergegeben werden.

Für eigene Inhalte kopiere die jeweilige [JSON-Vorlage](beispiele/). Ändere zuerst nur einen Titel, eine Quizantwort oder eine Aufgabe und baue dieselbe Datei erneut. Die [Anleitung zu Präsentation und Dashboard](papercut-ui/ANLEITUNG.md) erklärt die passenden Felder.

```sh
npm run beispiele
npm test
```

Der erste Befehl erzeugt die gesamten mitgelieferten Beispiele neu. Die Tests prüfen unter anderem den Standard-Build, die Quiz-Eingaben und den Sprechzettel.

## Eigene Eingabedateien bauen

```sh
node papercut-ui/bauen-ui.js inhalt.json ausgabe/praesentation.html
node papercut-ui/bauen-dash.js dashboard.json ausgabe/dashboard.html
```

## PDF und PNG exportieren

Mit Chrome, Edge oder Chromium kannst du auch aus der Kommandozeile exportieren:

```sh
node papercut-ui/bauen-ui.js beispiele/praesentation.json ausgabe/pilot.html --pdf
node papercut-generator/erstellen.js ausgabe/folie.png format=folie seed=5 theme=morgen
```

Der Beispiel-Export wurde lokal mit fünf PDF-Seiten und einem gültigen PNG in 1920 × 1080 Pixeln geprüft. Die PDF-Datei bildet den Folienstand zum Weitergeben ab. Quiz und Sprechzettelsteuerung kannst du weiterhin in der interaktiven HTML-Datei nutzen.

Für gerenderte Papercut-Landschaften in den HTML-Dateien ergänze `--mit-bildern`. Für einen abweichenden Browserpfad steht `PAPERCUT_BROWSER` bereit. Falls der CLI-Browser auf deinem Rechner fehlt, kannst du den Standard-Build weiterhin nutzen. Den PNG-Export gibt es auch direkt in der [Generator-Demo](https://callmeludii.github.io/papercut-toolkit/papercut-generator/papercut-generator.html) auslösen.

## Als Agenten-Skill verwenden

Das Repository lokal auschecken. Den Ordner `skills/papercut-ui` in den Skill-Bereich deiner KI-Umgebung übernehmen und dem Agenten den Pfad zum Toolkit-Checkout nennen. Der Skill nutzt die Builder und Beispiele in diesem Repository.

## Aufbau des Repos

| Pfad | Inhalt |
| --- | --- |
| [papercut-ui](papercut-ui/ANLEITUNG.md) | Builder und Bedienung für Präsentation und Dashboard |
| [papercut-generator](papercut-generator/ANLEITUNG.md) | Browser-Generator und Anleitung zum PNG-Export |
| [beispiele](beispiele/) | Neutrale Eingabe-JSONs und fertige Browser-Demos |
| [skills/papercut-ui](skills/papercut-ui/SKILL.md) | Wiederverwendbare Arbeitsanweisung für einen Agenten |

[Erik Rusert-Beck · Projektportfolio](https://callmeludii.github.io/automation-showcase/)
