---
title: "IPTV EPG Not Showing? How to Add and Fix Your TV Guide"
seoTitle: "IPTV EPG: Add a TV Guide and Fix Missing Listings"
description: "Add an EPG to your IPTV player, then fix blank listings, wrong times and slow guides by checking one ID, one time offset and one link."
topic: fixes
pubDate: 2026-12-28
art: guide
order: 14
related: ['m3u-iptv-playlist', 'kodi-iptv', 'best-iptv-player']
---

An EPG is the on-screen TV guide. IPTV players load it from a separate file, usually called XMLTV, and match it to your channels by ID. When listings are missing, that match has usually failed.

So there are only three things to check: the link, the ID and the time.

## How the guide finds your channel

<figure><img src="/images/diagrams/iptv-epg.svg" width="720" height="483" loading="lazy" decoding="async" alt="A playlist and a guide file side by side. Both contain the ID news.example, so the listings match the channel"><figcaption>The ID is the only thing joining the two files.</figcaption></figure>

If the two IDs differ by even one letter, that channel stays blank. `CNN.us` and `cnn.us` may count as different, depending on the player.

## Add a guide to your player

1. Get the guide address. It usually ends in `.xml` or `.xml.gz`. Your TV service or tuner software should supply it.
2. Open your player's settings and look for **EPG**, **TV guide** or **XMLTV**.
3. Paste the address and save.
4. Refresh the guide, then wait. A large file can take several minutes.

Signed in with a server, username and password? Many players then load the guide by themselves. That is one benefit covered in [M3U vs Xtream Codes](/m3u-vs-xtream-codes/).

## Fix 1: every channel is blank

- Open the guide link in a browser. An error means a dead or expired address.
- Check the date inside the file. A guide that ended last Tuesday loads fine and shows nothing.
- Clear the player's guide cache and refresh.

## Fix 2: some channels are blank

Open the guide file in a text editor and search for the channel's name. You will find a line like this:

```text
<channel id="news.example">
```

Copy that ID exactly into your playlist:

```text
#EXTINF:-1 tvg-id="news.example",Example News
```

Our free [M3U checker](/tools/m3u-checker/) counts how many of your channels have no ID at all, which tells you how big the job is.

## Fix 3: every program is an hour or more out

This is a time zone problem. Look at a program's start time in the guide file:

```text
start="20261228200000 +0000"
```

The last part is the difference from UTC. If the guide says `+0000` but the times are really New York times, everything appears five hours early in winter.

Check in this order:

1. The time zone on your TV or box
2. The EPG time offset in your player
3. The `tvg-shift` value in your playlist, if your player supports it

Change one at a time. Two corrections together can cancel out or double up.

## Where guide data comes from

The best source is whoever supplies your channels. If you use your own tuner, its software often includes a guide.

For public channels, the open project [iptv-org/epg](https://github.com/iptv-org/epg) offers tools that build a guide file for you. It needs Node.js and some comfort with commands, so it is not a quick fix.

Be careful with random free EPG links. They tend to vanish, and a huge one can make a small TV box crawl.

## Quick answers

**What does EPG stand for?** Electronic program guide.

**How often should it refresh?** Once a day is plenty for most homes.

**Why is my guide so slow?** It probably covers thousands of channels you do not have. Use a smaller guide or trim your playlist.
