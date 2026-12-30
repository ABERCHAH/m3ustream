---
title: "M3U IPTV Playlists: How to Add One, Check It and Fix It"
seoTitle: "M3U IPTV Playlists: How to Add, Check and Fix One"
description: "Learn to add an M3U IPTV playlist to VLC, Kodi or TiviMate, read what is inside it, and find a dead link or missing TV guide in four checks."
topic: players-playlists
pubDate: 2026-12-28
art: playlist
order: 6
related: ['best-iptv-player', 'iptv-smarters-failed-to-authorize', 'free-iptv']
---

An M3U playlist is a text file that tells your player where to find each channel. To use one, copy the link or file into [an IPTV player](/best-iptv-player/) and let it build the channel list.

When a playlist fails, people often blame the player. More often it is one broken line or one dead link, and you can find it yourself in a few minutes.

## Add an M3U playlist to your player

**VLC on Windows or Linux:** choose Media > Open Network Stream, paste the link and press Play. Then open View > Playlist to see the channels. On a Mac, look under File.

**Kodi:** follow our [Kodi setup](/kodi-iptv/), or install the PVR IPTV Simple Client add-on. In its settings, open General, choose a remote or local path, then enter your playlist.

**TiviMate and similar TV apps:** choose Add playlist, pick M3U, then enter the link. Typing a long link with a remote is miserable, so look for a phone or web option first.

## Read a playlist in 30 seconds

Open the file in Notepad or any plain text editor:

```text
#EXTM3U x-tvg-url="https://example.com/guide.xml"
#EXTINF:-1 tvg-id="news.example" tvg-logo="https://example.com/news.png" group-title="News",Example News
https://example.com/live/news.m3u8
```

Every channel is a pair of lines. The first describes it and the second is its address. If either is missing, that channel breaks and may take the next one with it.

| Part                 | What it controls                                        |
|----------------------|---------------------------------------------------------|
| `#EXTM3U`             | Marks the file as a playlist. It must be the first line |
| `x-tvg-url`            | Where the TV guide lives                                |
| `tvg-id`               | Matches the channel to its guide listings               |
| `group-title`          | The folder the channel appears in                       |
| Text after the comma | The name you see on screen                              |

## Four checks that find most faults

<figure><img src="/images/diagrams/m3u-iptv-playlist.svg" width="720" height="806" loading="lazy" decoding="async" alt="Decision chart for a broken M3U playlist: test the link in a browser, read the first line, test one channel, then test the rest"><figcaption>The first yes names the fault.</figcaption></figure>

1. **Open the playlist link in a browser.** A download or a page of text is good. An error page means the link is dead, expired or mistyped.
2. **Look at the first line.** If it is `<html>` instead of `#EXTM3U`, the server sent a web page, not a playlist.
3. **Test one channel alone.** Copy a single stream address into VLC. If it fails there too, the stream is down and no player can fix it.
4. **Test a second channel.** One dead channel is normal. All of them dead points to your link, account or network.

## Fix a missing TV guide

This is the short version. Our [EPG guide](/iptv-epg/) covers wrong times too. Players match channels to the guide by ID. Kodi’s add-on, for example, [tries `tvg-id` first, then `tvg-name`, then the channel’s name](https://github.com/kodi-pvr/pvr.iptvsimple).

So if one channel has no listings, open the guide file, search for the channel and copy its exact ID into `tvg-id`. If every channel is blank, the guide address itself is probably wrong.

## Tidy a playlist that is far too long

A list with 5,000 channels is slow to load and no fun to use. Save a copy, then:

- Delete the pairs of lines you will never watch.
- Put favorites in their own group by changing `group-title="Favorites"`.
- Keep the file as plain text in UTF-8, or accented names may turn to gibberish.

In Kodi, one channel can sit in two groups if you separate them with a semicolon: `group-title="Favorites;News"`.

## Where to get a legal playlist

- **A home TV tuner.** Many network tuners make an M3U link for the channels your antenna receives. This is my favorite option, because the channels are really yours to watch.
- **Your TV or internet provider**, if it supports outside players.
- **Broadcasters** that publish their own stream address.
- **Your own media or cameras.**

## About free sports playlists

Free M3U lists promising live leagues are popular searches, and a poor bet. The streams are rarely licensed, so they get shut down, often in the middle of the match. [An antenna](/free-iptv/), a league’s own app or a short paid subscription will cost you less frustration.

## Keep your link private

Some playlist links contain your username and password. Anyone who has the link can use your account. Do not post it in forums or upload it to random “M3U checker” sites.

## Quick answers

**What is the difference between M3U and M3U8?** M3U8 is a playlist saved as UTF-8 text. It is also used for the small playlists that run a single live stream.

**Is M3U legal?** Yes. It is only a file format. The streams inside decide the rest.

**Why did my playlist stop overnight?** Usually [an expired account](/iptv-smarters-failed-to-authorize/) or a changed address. Run the first check above.
