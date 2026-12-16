# Papercut-UI

Die Vorlagen zu allen Folientypen und Dashboard-Elementen liegen in [beispiele](../beispiele/).

## Präsentation erstellen

Kopiere `beispiele/praesentation.json` und passe Titel, Folien und Sprechzettel an. Führe im Repo-Stamm aus:

```sh
node papercut-ui/bauen-ui.js inhalt.json ausgabe.html
```

Der Befehl erzeugt die HTML-Datei und `ausgabe-sprechzettel.md`. Öffne die HTML-Datei im Browser. Pfeiltasten wechseln die Folie, **N** öffnet die Notizen und **F** das Vollbild. Bei Quizfolien ist `richtig` der Index ab null. Für fett formatierte Worte kannst du `**so**` schreiben.

Für gerenderte Papercut-Landschaften ergänze `--mit-bildern`. Für PDF ergänze `--pdf`. Ohne diese Optionen ist der Build als Node.js-Befehl ohne Browserinstallation nutzbar und verwendet eine CSS-Landschaft.

## Dashboard erstellen

Kopiere `beispiele/dashboard.json` und passe `tiles`, Kennzahlen und Aufgaben an:

```sh
node papercut-ui/bauen-dash.js dashboard.json ausgabe.html
```

Pfeiltasten oder die Navigation wechseln die Kachel. Die Aufgabenliste lässt sich per Enter öffnen. Erledigt-Markierungen speichert das Dashboard lokal im Browser. Auch das Dashboard akzeptiert `--mit-bildern`.

## Browser für optionale Exporte

Falls Chromium, Chrome oder Edge nicht automatisch gefunden wird, setze `PAPERCUT_BROWSER` auf den Pfad zur ausführbaren Browserdatei.
