---
title: "M3U-Playlists für IPTV: hinzufügen, prüfen und reparieren"
seoTitle: "M3U-Playlist für IPTV: hinzufügen, prüfen, reparieren"
description: "So fügen Sie eine M3U-Playlist in VLC, Kodi oder TiviMate ein, verstehen ihren Aufbau und finden tote Links oder ein leeres TV-Programm in vier Schritten."
updatedDate: 2026-12-30
---

Eine M3U-Playlist ist eine Textdatei, die Ihrem Player sagt, wo jeder Sender zu finden ist. Kopieren Sie den Link oder die Datei in einen IPTV-Player, und er baut daraus die Senderliste.

Wenn eine Playlist nicht läuft, gilt der Player schnell als schuldig. Meist ist es aber eine kaputte Zeile oder ein toter Link, und den finden Sie in ein paar Minuten selbst.

## Eine M3U-Playlist hinzufügen

**VLC unter Windows oder Linux:** Drücken Sie Strg + N, fügen Sie den Link ein und starten Sie die Wiedergabe. Mit Strg + L sehen Sie danach die Sender.

**Kodi:** Installieren Sie das Add-on PVR IPTV Simple Client. Öffnen Sie in den Einstellungen den allgemeinen Bereich, wählen Sie einen entfernten Pfad (Link) oder einen lokalen Pfad (Datei) und tragen Sie die Playlist ein.

**TiviMate und ähnliche TV-Apps:** Wählen Sie das Hinzufügen einer Playlist, dann M3U, und geben Sie den Link ein. Lange Links mit der Fernbedienung zu tippen ist mühsam. Suchen Sie zuerst nach einem Weg über Handy oder Browser.

## Eine Playlist in 30 Sekunden lesen

Öffnen Sie die Datei im Editor oder in einem anderen einfachen Textprogramm:

```text
#EXTM3U x-tvg-url="https://example.com/guide.xml"
#EXTINF:-1 tvg-id="news.example" tvg-logo="https://example.com/news.png" group-title="News",Example News
https://example.com/live/news.m3u8
```

Jeder Sender besteht aus zwei Zeilen. Die erste beschreibt ihn, die zweite ist seine Adresse. Fehlt eine davon, fällt der Sender aus und reißt vielleicht den nächsten mit.

| Teil | Wofür er da ist |
| --- | --- |
| `#EXTM3U` | Kennzeichnet die Datei als Playlist. Muss die erste Zeile sein |
| `x-tvg-url` | Adresse des TV-Programms |
| `tvg-id` | Verbindet den Sender mit seinem Programm |
| `group-title` | Der Ordner, in dem der Sender erscheint |
| Text nach dem Komma | Der Name auf dem Bildschirm |

## Vier Prüfungen, die fast alles finden

1. **Öffnen Sie den Link im Browser.** Ein Download oder eine Textseite ist gut. Eine Fehlerseite heißt: Link tot, abgelaufen oder falsch getippt.
2. **Sehen Sie sich die erste Zeile an.** Steht dort `<html>` statt `#EXTM3U`, hat der Server eine Webseite geschickt und keine Playlist.
3. **Testen Sie einen einzelnen Sender.** Kopieren Sie eine Stream-Adresse in VLC. Klappt es auch dort nicht, ist der Stream weg, und kein Player kann helfen.
4. **Testen Sie einen zweiten Sender.** Ein toter Sender ist normal. Sind alle tot, liegt es am Link, am Konto oder am Netz.

## Ein leeres TV-Programm reparieren

Player ordnen Sender und Programm über eine Kennung zu. Das Kodi-Add-on zum Beispiel [prüft zuerst `tvg-id`, dann `tvg-name` und dann den Sendernamen](https://github.com/kodi-pvr/pvr.iptvsimple).

Fehlt das Programm nur bei einem Sender, suchen Sie ihn in der Programmdatei und kopieren Sie die genaue Kennung in `tvg-id`. Ist alles leer, stimmt vermutlich die Adresse des Programms nicht.

## Eine viel zu lange Playlist kürzen

Eine Liste mit 5.000 Sendern lädt langsam und macht keinen Spaß. Speichern Sie eine Kopie, und dann:

- Löschen Sie die Zeilenpaare, die Sie nie ansehen.
- Legen Sie Favoriten in eine eigene Gruppe, zum Beispiel `group-title="Favoriten"`.
- Speichern Sie als reinen Text in UTF-8, sonst werden Umlaute unleserlich.

## Woher bekommt man eine legale Playlist?

- **Ein TV-Tuner zu Hause.** Viele Netzwerk-Tuner erzeugen einen M3U-Link für die Sender, die Sie selbst empfangen.
- **Ihr TV- oder Internetanbieter**, falls er fremde Player erlaubt.
- **Sender**, die ihre Stream-Adresse selbst veröffentlichen.
- **Eigene Videos oder Kameras.**

Vorsicht bei Gratislisten mit großen Ligen. Die Streams sind selten lizenziert und enden oft mitten im Spiel.

## Halten Sie Ihren Link geheim

Manche Links enthalten Benutzernamen und Passwort. Wer den Link hat, kann Ihr Konto nutzen. Stellen Sie ihn nicht in Foren und laden Sie ihn nicht auf unbekannte Prüfseiten hoch.

## Kurz gefragt

**Was ist der Unterschied zwischen M3U und M3U8?** M3U8 ist eine Playlist in UTF-8. Das Format steckt auch in den kleinen Listen, die einen einzelnen Livestream steuern.

**Ist M3U legal?** Ja, es ist nur ein Dateiformat. Entscheidend sind die Streams darin.

**M3U oder Xtream Codes?** Das klärt unser [Vergleich der beiden Zugänge](/de/m3u-vs-xtream-codes/).
