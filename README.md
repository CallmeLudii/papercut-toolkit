# Papercut Toolkit

Papercut erzeugt interaktive Präsentationen und Dashboards aus JSON. Ein eigener Browser-Generator rendert Papierschnitt-Landschaften nach Seed, Farbwelt und Format. Die Ausgaben sind eigenständige HTML-Dateien.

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

## Lokal bauen

Voraussetzung ist Node.js ab Version 20. Der Standard-Build benötigt keine npm-Abhängigkeiten und nutzt eine einfache CSS-Landschaft als Hintergrund.

```sh
npm run beispiele
npm test
```

Die HTML-Beispiele liegen anschließend in [beispiele](beispiele/). Für eigene Dateien kopiere eine der JSON-Vorlagen. Ein Build verwendet das Schema der Vorlage:

```sh
node papercut-ui/bauen-ui.js inhalt.json ausgabe/praesentation.html
node papercut-ui/bauen-dash.js dashboard.json ausgabe/dashboard.html
```

Die Präsentation erzeugt zusätzlich einen Sprechzettel als Markdown. Für gerenderte Papercut-Landschaften ergänze `--mit-bildern`. Die Präsentation kann mit `--pdf` zusätzlich eine PDF-Datei ausgeben. Diese Optionen setzen Chrome, Edge oder Chromium voraus. Für einen abweichenden Browserpfad steht `PAPERCUT_BROWSER` bereit.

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
