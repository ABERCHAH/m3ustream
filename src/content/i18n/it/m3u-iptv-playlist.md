---
title: "Playlist M3U per IPTV: come aggiungerla, controllarla e sistemarla"
seoTitle: "Playlist M3U IPTV: aggiungerla, controllarla, sistemarla"
description: "Aggiungi una playlist M3U a VLC, Kodi o TiviMate, impara a leggerla e trova un link morto o una guida TV vuota con quattro controlli."
updatedDate: 2026-12-30
---

Una playlist M3U è un file di testo che dice al lettore dove si trova ogni canale. Per usarla, copia il link o il file in un lettore IPTV e lascia che crei l’elenco dei canali.

Quando una playlist non va, di solito si dà la colpa al lettore. Più spesso è una riga rotta o un link morto, e puoi trovarlo da solo in pochi minuti.

## Aggiungere una playlist M3U al lettore

**VLC su Windows o Linux:** premi Ctrl + N, incolla il link e avvia la riproduzione. Poi premi Ctrl + L per vedere i canali.

**Kodi:** installa il componente aggiuntivo PVR IPTV Simple Client. Nelle impostazioni apri la sezione generale, scegli un percorso remoto (link) o locale (file) e inserisci la playlist.

**TiviMate e app TV simili:** scegli di aggiungere una playlist, poi M3U, e inserisci il link. Scrivere un link lungo con il telecomando è una pena, quindi cerca prima un’opzione da telefono o da web.

## Leggere una playlist in 30 secondi

Apri il file nel Blocco note o in un altro editor di testo semplice:

```text
#EXTM3U x-tvg-url="https://example.com/guide.xml"
#EXTINF:-1 tvg-id="news.example" tvg-logo="https://example.com/news.png" group-title="News",Example News
https://example.com/live/news.m3u8
```

Ogni canale occupa due righe. La prima lo descrive, la seconda è il suo indirizzo. Se ne manca una, quel canale non funziona e può bloccare anche il successivo.

| Parte | A cosa serve |
| --- | --- |
| `#EXTM3U` | Indica che il file è una playlist. Deve essere la prima riga |
| `x-tvg-url` | Dove si trova la guida TV |
| `tvg-id` | Collega il canale ai suoi programmi |
| `group-title` | La cartella in cui appare il canale |
| Testo dopo la virgola | Il nome che vedi sullo schermo |

## Quattro controlli che trovano quasi tutto

1. **Apri il link nel browser.** Un download o una pagina di testo è un buon segno. Una pagina di errore indica un link morto, scaduto o scritto male.
2. **Guarda la prima riga.** Se c’è `<html>` invece di `#EXTM3U`, il server ha inviato una pagina web, non una playlist.
3. **Prova un solo canale.** Copia l’indirizzo di uno stream in VLC. Se non va nemmeno lì, lo stream è fermo e nessun lettore può farci nulla.
4. **Prova un secondo canale.** Un canale morto è normale. Se lo sono tutti, il problema è il link, l’account o la rete.

## Sistemare una guida TV vuota

I lettori abbinano canali e guida con un identificativo. Il componente di Kodi, per esempio, [prova prima `tvg-id`, poi `tvg-name` e infine il nome del canale](https://github.com/kodi-pvr/pvr.iptvsimple).

Se un solo canale è senza programmi, cercalo nel file della guida e copia l’identificativo esatto in `tvg-id`. Se sono tutti vuoti, probabilmente è sbagliato l’indirizzo della guida.

## Accorciare una playlist troppo lunga

Un elenco di 5.000 canali è lento da caricare e scomodo da usare. Salva una copia, poi:

- Cancella le coppie di righe che non guarderai mai.
- Metti i preferiti in un gruppo a parte, per esempio `group-title="Preferiti"`.
- Tieni il file come testo semplice in UTF-8, o le lettere accentate possono diventare illeggibili.

## Dove trovare una playlist legale

- **Un sintonizzatore TV in casa.** Molti sintonizzatori di rete creano un link M3U per i canali ricevuti dalla tua antenna.
- **Il tuo operatore TV o internet**, se accetta lettori esterni.
- **Le emittenti** che pubblicano l’indirizzo del proprio stream.
- **I tuoi video o le tue telecamere.**

Diffida delle liste gratuite che promettono i grandi campionati. Di rado hanno i diritti e spesso si fermano a metà partita.

## Tieni privato il tuo link

Alcuni link contengono nome utente e password. Chi ha il link può usare il tuo account. Non pubblicarlo nei forum e non caricarlo su siti di controllo sconosciuti.

## Domande veloci

**Che differenza c’è tra M3U e M3U8?** M3U8 è una playlist salvata in UTF-8. Lo stesso formato serve anche nelle piccole liste interne di uno stream in diretta.

**M3U è legale?** Sì, è solo un formato di file. Contano gli stream che contiene.

**M3U o Xtream Codes?** Leggi il nostro [confronto tra i due accessi](/it/m3u-vs-xtream-codes/).
