---
title: "IPTV Headend Explained: What’s in It and How to Plan One"
seoTitle: "IPTV Headend Explained: Equipment, Layout and Planning"
description: "What an IPTV headend does, which equipment it needs and how to plan one for a hotel, school or gym, with bandwidth math you can copy."
topic: devices
pubDate: 2026-12-28
art: rack
order: 12
related: ['iptv-encoder', 'what-is-iptv', 'is-iptv-legal']
---

An IPTV headend is the central place where TV channels are collected, converted and sent out over a building's network. A hotel with 80 TVs needs one. A family with four TVs does not.

If you only want channels at home, stop here and read [what IPTV is](/what-is-iptv/) instead. The rest of this guide is for people who look after a building.

## What an IPTV headend does

<figure><img src="/images/diagrams/iptv-headend.svg" width="720" height="654" loading="lazy" decoding="async" alt="Four jobs of an IPTV headend: receive signals, convert them to streams, manage menus and deliver to TVs"><figcaption>The four jobs in every headend.</figcaption></figure>

Every headend does the same four jobs, whatever the brochure calls them.
In a small site, one box may do the middle two jobs. In a large one, each job has its own rack unit.

## The equipment, in plain words

| Part | Job | You need it when |
| --- | --- | --- |
| Antenna, dish or cable feed | Brings channels in | You show broadcast TV |
| Receiver or gateway | Turns broadcast signals into network streams | You show broadcast TV |
| [Encoder](/iptv-encoder/) | Turns HDMI or SDI video into a stream | You show your own content |
| Middleware server | Holds the channel list, menus and room settings | You want a welcome screen or guide |
| Managed switch | Moves the streams to the right TVs | Always |
| Set-top box or TV app | Plays the stream | Always |

## Do the network math before you buy

Take 30 HD channels at 8 Mbps each, watched on 80 TVs.

- **Multicast:** each channel crosses the core network once. That is 30 × 8 = 240 Mbps at most, however many guests are watching.
- **Unicast:** each TV gets its own copy. That is 80 × 8 = 640 Mbps at a busy moment.

Both fit a gigabit network on paper. The unicast version leaves little room for guest Wi-Fi, which is why buildings usually choose multicast. It needs switches with IGMP snooping turned on and working.

## Three sizes of headend

**Small: a gym, bar or clinic.** One encoder, one switch, a player on each TV. You may not need middleware at all.

**Medium: a hotel or school.** A gateway for broadcast channels, one or two encoders for your own channels, middleware for the menu, and multicast.

**Large: a campus or cruise ship.** Spare units for every critical part, monitoring, and someone whose job includes watching it.

## Rights come first

Buying the equipment does not give you the right to show channels in rooms or public areas. You need a commercial agreement with a licensed TV provider. A home subscription does not cover it. Ask for this in writing before you price a single box.

## What to send a supplier

1. Number of TVs, and their makes and ages
2. Number of broadcast channels and own channels
3. Whether the TVs already have network cable
4. Switch models
5. Any extras: welcome screen, room service, languages
6. Who will fix it on a Saturday night

That last line matters more than the brand. A headend without local support becomes a very expensive cupboard heater.

## Quick answers

**What is the difference between a headend and an encoder?** An encoder is one part. The headend is the whole system.

**Can I use the TVs' own Wi-Fi?** For more than a few screens, no. Multicast video over Wi-Fi is unreliable.

**Do I need middleware?** Only for menus, guides or per-room control. A plain channel list works without it.
