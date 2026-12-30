---
title: "Kodi IPTV Setup: Add an M3U Playlist and TV Guide"
seoTitle: "Kodi IPTV Setup: Add an M3U Playlist and Guide"
description: "Set up IPTV in Kodi with the official IPTV Simple Client. Add your M3U playlist and TV guide, choose the right settings and fix empty channel lists."
topic: players-playlists
pubDate: 2026-12-28
art: player
order: 16
related: ['iptv-epg', 'm3u-iptv-playlist', 'plex-iptv']
---

Kodi plays IPTV through a free add-on called PVR IPTV Simple Client. Install it from Kodi's own repository, give it your playlist and guide, and channels appear under TV on the home screen.

Kodi comes with no channels. You bring your own playlist, such as one from a home tuner or a licensed provider.

## Before you start

- Kodi installed from kodi.tv or your device's app store
- Your playlist, as a link or a file
- Your guide link, if you have one
- About 20 minutes

## Install and set it up

<figure><img src="/images/diagrams/kodi-iptv.svg" width="720" height="654" loading="lazy" decoding="async" alt="Kodi setup in four stages: install the add-on, add the playlist, add the guide and restart"><figcaption>The whole setup in four stages.</figcaption></figure>

1. Go to **Settings > Add-ons > Install from repository > PVR clients**.
2. Choose **PVR IPTV Simple Client** and press Install.
3. Open its settings, then **General**.
4. Set Location to **Remote path** for a link or **Local path** for a file.
5. Enter your playlist.
6. Open the **EPG** section and enter your guide the same way.
7. Press OK and restart Kodi if channels do not appear.

Menu names shift a little between Kodi versions. The [add-on's own page](https://github.com/kodi-pvr/pvr.iptvsimple) lists every setting.

## Four settings worth changing

**Load only the groups you want.** The add-on can filter by the playlist's `group-title`. This is the best cure for a slow, endless channel list. Group names are case-sensitive.

**Number channels by playlist order.** Then you decide the order by moving lines in the file.

**Guide time shift.** Use it if every program is a fixed number of hours out.

**More than one playlist.** Since Kodi 20 you can run several setups, each with its own playlist and guide. That keeps your home tuner apart from everything else.

## Fix the usual problems

**No TV section, or an empty one.** Check that the add-on is enabled, then test the playlist link in a browser. If it downloads a web page, the link is wrong.

**Channels show but will not play.** Copy one address into VLC. If VLC fails too, the stream is down.

**The guide is blank.** Your playlist's `tvg-id` does not match the guide's channel ID. See [how to fix a missing EPG](/iptv-epg/).

**Changes do not show.** Kodi keeps old data. Use Clear data in the PVR settings, then restart.

## A word on add-ons

Stick to Kodi's official repository. Third-party "all channels free" add-ons are often pirate sources, and they run with the same access to your device as Kodi itself. If one asks you to turn on unknown sources, pause and think about who made it.

## Is Kodi the right choice?

Choose Kodi if you like tuning things and want films, music and live TV in one place. If you just want to press a button and see channels, a dedicated [IPTV player](/best-iptv-player/) will make you happier.

## Quick answers

**Is Kodi free?** Yes, completely.

**Can Kodi record IPTV?** Not with this add-on alone. A media server or tuner software with recording does that better.

**Does it work on Roku?** No. Kodi has no Roku app.
