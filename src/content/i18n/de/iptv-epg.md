---
title: "TV-Programm (EPG) fehlt bei IPTV? So fügen Sie es hinzu und reparieren es"
seoTitle: "IPTV-EPG leer? TV-Programm hinzufügen und reparieren"
description: "TV-Programm (EPG) im IPTV-Player hinzufügen und leere oder verschobene Einträge beheben: Sie prüfen nur eine Kennung, eine Uhrzeit und einen Link."
updatedDate: 2026-12-30
---

Das EPG ist das TV-Programm auf dem Bildschirm. Der Player lädt es aus einer eigenen Datei, meist im Format XMLTV, und ordnet es den Sendern über eine Kennung zu. Fehlen Einträge, ist meist diese Zuordnung gescheitert.

Es gibt also nur drei Dinge zu prüfen: den Link, die Kennung und die Uhrzeit.

## Ein TV-Programm hinzufügen

1. Besorgen Sie sich die Adresse des Programms. Sie endet oft auf `.xml` oder `.xml.gz`.
2. Suchen Sie in den Einstellungen des Players nach EPG, TV-Programm oder XMLTV.
3. Fügen Sie die Adresse ein und speichern Sie.
4. Aktualisieren Sie und warten Sie. Große Dateien brauchen einige Minuten.

Mit einem Xtream-Codes-Zugang lädt das Programm oft von allein. Mehr dazu unter [M3U oder Xtream Codes](/de/m3u-vs-xtream-codes/).

## Alle Sender sind leer

- Öffnen Sie den Link im Browser. Ein Fehler bedeutet: Die Adresse ist tot.
- Sehen Sie sich die Daten in der Datei an. Ein Programm, das letzte Woche endete, zeigt nichts an.
- Leeren Sie den Zwischenspeicher des Programms und aktualisieren Sie.

## Einige Sender sind leer

Öffnen Sie die Programmdatei und suchen Sie den Sendernamen. Sie finden eine Zeile wie diese:

```text
<channel id="news.example">
```

Kopieren Sie diese Kennung genau so in Ihre Playlist:

```text
#EXTINF:-1 tvg-id="news.example",Example News
```

Schon ein anderer Buchstabe reicht, damit es nicht klappt. Unser [M3U-Prüfer](/de/tools/m3u-checker/) zählt die Sender ohne Kennung.

## Alle Sendungen sind zeitlich verschoben

Das liegt an der Zeitzone. Prüfen Sie in dieser Reihenfolge und ändern Sie immer nur eine Sache:

1. Die Zeitzone von Fernseher oder Box
2. Den Zeitversatz des Programms im Player
3. Den Wert `tvg-shift` in der Playlist, falls Ihr Player ihn kennt

## Woher kommen die Daten?

Am besten von dem, der Ihre Sender liefert. Für öffentliche Sender erstellt das offene Projekt [iptv-org/epg](https://github.com/iptv-org/epg) ein Programm, verlangt aber Node.js und etwas Übung. Vorsicht bei zufälligen Gratislinks: Sie verschwinden oft.

## Kurz gefragt

**Wie oft aktualisieren?** Einmal am Tag genügt.

**Warum ist es so langsam?** Vermutlich enthält es Tausende Sender, die Sie nicht haben. Nehmen Sie ein kleineres Programm oder [kürzen Sie die Playlist](/de/m3u-iptv-playlist/).
