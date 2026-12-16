---
name: papercut-ui
description: Erstellt aus einer Inhalts-JSON eine interaktive HTML-Präsentation mit Sprechzettel oder ein Dashboard mit Kennzahlen und Aufgaben. Verwenden, wenn Folien, Lernsequenzen oder kompakte Statusansichten direkt im Browser präsentiert werden sollen.
---

# Papercut-UI

Verwende den öffentlichen Papercut-Toolkit-Ordner. Finde den Checkout anhand von `package.json` mit dem Namen `papercut-toolkit` oder frage nach dem Pfad, falls er nicht verfügbar ist.

## Präsentationen

1. Kläre Inhalt, Publikum und Ziel des Vortrags.
2. Verwende `beispiele/praesentation.json` als Vorlage. Wähle je Folie `title`, `punkte`, `zahlen`, `quiz` oder `abschluss`. Hinterlege für jede Folie einen kurzen Sprechzettel in `notes`.
3. Rufe `node papercut-ui/bauen-ui.js inhalt.json ausgabe.html` vom Toolkit-Ordner aus auf. Gib auf Anfrage `--mit-bildern` oder `--pdf` an. Beide benötigen Chrome, Edge oder Chromium.
4. Öffne die HTML-Ausgabe und prüfe Text, Folienwechsel und Sprechzettel. Ein Quiz braucht einen gültigen nullbasierten Antwortindex in `richtig`.

## Dashboards

1. Verwende `beispiele/dashboard.json` als Muster. Jede Kachel bekommt einen Titel und eine klare Aufgabe.
2. Rufe `node papercut-ui/bauen-dash.js dashboard.json dashboard.html` auf.
3. Prüfe Kachelwechsel, Kennzahlen und die aufklappbare Aufgabenliste. Häkchen werden im Browser gespeichert.

## Papierschnitt-Grafiken

Öffne `papercut-generator/papercut-generator.html`. Nutze einen festen Seed für reproduzierbare Varianten. Für einen CLI-Export siehe die Anleitung im Generator-Verzeichnis.

Nutze bei Vorführungen erfundene Werte. Kennzeichne Annahmen und Messwerte im Inhalt. Erkläre das Ergebnis mit den tatsächlich erzeugten Dateien und nenne Prüfungen, die offen sind.
