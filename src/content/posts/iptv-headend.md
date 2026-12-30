---
title: "IPTV Headend Explained: What’s in It and How to Plan One"
seoTitle: "IPTV Headend Explained: Equipment, Layout and Planning"
description: "What an IPTV headend does, which equipment it needs and how to plan one for a hotel, school or gym, with bandwidth math you can copy."
topic: devices
pubDate: 2026-12-28
updatedDate: 2026-12-30
art: rack
order: 12
related: ['iptv-encoder', 'what-is-iptv', 'is-iptv-legal']
---

An IPTV headend is the central place where TV channels are collected, converted and sent out over a building's network. A hotel with 80 TVs needs one. A family with four TVs does not.

If you only want channels at home, stop here and read [what IPTV is](/what-is-iptv/) instead. The rest of this guide is for people who look after a building.

## What an IPTV headend does

<figure><img src="/images/diagrams/iptv-headend.svg" width="720" height="654" loading="lazy" decoding="async" alt="Four jobs of an IPTV headend: receive signals, convert them to streams, manage menus and deliver to TVs"><figcaption>The four jobs in every headend.</figcaption></figure>

Every headend does the same four jobs, whatever the brochure calls them. In a small site, one box may do the middle two jobs. In a large one, each job has its own rack unit.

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

Both fit a gigabit network on paper. The unicast version leaves little room for guest Wi-Fi, which is why buildings usually choose multicast. It needs switches with [IGMP snooping](https://www.cisco.com/assets/sol/sb/Switches_Emulators_v2_2_015/help/nk_configuring_multicast_forwarding05.html) turned on and working. That feature sends each channel only to the ports that asked for it.

To use this for your own building, swap in your numbers:

- **Multicast load** = number of channels × Mbps per channel
- **Worst-case unicast load** = number of TVs × Mbps per channel

### The multicast fault that fools everyone

You test a channel and it plays perfectly. A few minutes later it freezes, on every TV, at about the same time. The usual cause is a missing **IGMP querier**. This is the switch or router that keeps asking, "Who still wants this channel?" If nobody asks, the switches assume the answer is no one and stop the stream.

So have exactly one querier active on the TV network, and test a channel for at least 15 minutes. The opposite fault is [flooding](https://community.tp-link.com/en/business/kb/detail/356): without snooping, a switch sends every channel to every port, and phones and tills on the same network slow down.

## Three sizes of headend

**Small: a gym, bar or clinic.** One encoder, one switch, a player on each TV. You may not need middleware at all.

**Medium: a hotel or school.** A gateway for broadcast channels, one or two encoders for your own channels, middleware for the menu, and multicast.

**Large: a campus or cruise ship.** Spare units for every critical part, monitoring, and someone whose job includes watching it.

| Part | Gym with 6 TVs | Hotel with 80 rooms | Campus with 500 screens |
| --- | --- | --- | --- |
| Broadcast gateway | Optional | One, sized for your channels | Two or more |
| Encoder inputs | 1 | 1 to 2 | As many as you have own channels |
| Middleware | No | Yes | Yes, with a standby server |
| Switches | One managed switch | One per floor plus a core | Separate TV network |
| Spare parts on site | A spare player | Player, power supplies | Spare of each critical unit |

Treat this as a starting point for a conversation, not a shopping list. Channel count and wiring change it more than room count does.

## A worked example: an 80-room hotel

Say the hotel wants 28 broadcast channels, a welcome channel and a channel for conference events.

1. **Sources.** A commercial TV feed for the 28 channels. A small computer for the welcome screen. A camera or laptop for events.
2. **Conversion.** One gateway for the feed. One two-input encoder for the hotel's own pair.
3. **Management.** Middleware for the channel list, the guest's language and the welcome message.
4. **Network.** A separate TV network (VLAN), so guest Wi-Fi and TV cannot disturb each other. At 8 Mbps per channel, 30 channels need 240 Mbps of multicast.
5. **Screens.** Hotel TVs with a built-in IPTV mode, or a small set-top box behind each TV.

Before paying for all 80 rooms, fit out three: the nearest to the equipment, the farthest away and one in the middle. Run them for two weeks. Problems with cables show up in the far room first.

## What if the building only has coax cable?

Many older hotels have TV coax in every room but no network cable. You have three choices:

- **Keep the coax and use modulators.** These put channels on the old cable, and TVs tune to them as normal. It is usually the least disruptive option, but there are no interactive menus.
- **Send network data over the coax** with special adapters at each end. You avoid rewiring but add a box per room.
- **Install network cable.** It costs the most and lasts longest. It makes sense during a renovation, when walls are already open.

Price the first option even if you want the third. It gives you something to compare with.

## Rights come first

Buying the equipment does not give you the right to show channels in rooms or public areas. You need a commercial agreement with a licensed TV provider. A home subscription does not cover it. [DIRECTV's own guidance](https://www.directv.com/insider/directv-for-business/residential-vs-business-tv/) names bars, gyms and hotels among the places that need a business account, and warns of substantial fines. Ask for this in writing before you price a single box.

## What to send a supplier

1. Number of TVs, and their makes and ages
2. Number of broadcast channels and own channels
3. Whether the TVs already have network cable
4. Switch models
5. Any extras: welcome screen, room service, languages
6. Who will fix it on a Saturday night

That last line matters more than the brand. A headend without local support becomes a very expensive cupboard heater.

## Test before you sign it off

- Play every channel for 15 minutes, not 15 seconds.
- Turn on as many TVs as you can at once, on different channels.
- Cut the power to the rack, restore it and see if everything returns without help.
- Unplug one encoder. Does anyone get an alert?
- Ask for the passwords, a network drawing and a saved copy of the settings. Without them, you cannot change supplier.

## Quick answers

**What is the difference between a headend and an encoder?** An encoder is one part. The headend is the whole system.

**Can I use the TVs' own Wi-Fi?** For more than a few screens, no. Multicast video over Wi-Fi is unreliable.

**Do I need middleware?** Only for menus, guides or per-room control. A plain channel list works without it.
