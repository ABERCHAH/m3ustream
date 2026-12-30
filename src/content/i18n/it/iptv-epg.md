---
title: "Guida TV (EPG) vuota con l’IPTV? Come aggiungerla e sistemarla"
seoTitle: "EPG vuota con l’IPTV: aggiungere e sistemare la guida"
description: "Aggiungi una guida TV (EPG) al tuo lettore IPTV e correggi programmi vuoti o con l’orario sbagliato controllando un identificativo, un’ora e un link."
updatedDate: 2026-12-30
---

L’EPG è la guida TV sullo schermo. Il lettore la carica da un file a parte, di solito XMLTV, e la abbina ai canali con un identificativo. Quando mancano i programmi, quasi sempre è fallito questo abbinamento.

Le cose da controllare sono quindi tre: il link, l’identificativo e l’ora.

## Aggiungere una guida

1. Procurati l’indirizzo della guida. Spesso finisce con `.xml` o `.xml.gz`.
2. Nelle impostazioni del lettore cerca EPG, guida TV o XMLTV.
3. Incolla l’indirizzo e salva.
4. Aggiorna e aspetta: un file grande può richiedere diversi minuti.

Con un accesso Xtream Codes la guida spesso si carica da sola. Vedi [M3U o Xtream Codes](/it/m3u-vs-xtream-codes/).

## Tutti i canali sono vuoti

- Apri il link della guida nel browser. Un errore indica un indirizzo morto.
- Guarda le date nel file. Una guida finita la settimana scorsa non mostra nulla.
- Svuota la cache della guida e aggiorna.

## Alcuni canali sono vuoti

Apri il file della guida e cerca il nome del canale. Troverai una riga come questa:

```text
<channel id="news.example">
```

Copia l’identificativo esatto nella tua playlist:

```text
#EXTINF:-1 tvg-id="news.example",Example News
```

Basta una lettera diversa perché non funzioni. Il nostro [controllo M3U](/it/tools/m3u-checker/) conta i canali senza identificativo.

## Tutti i programmi hanno l’orario sbagliato

È un problema di fuso orario. Controlla in quest’ordine, una cosa alla volta:

1. Il fuso della TV o del dispositivo
2. Lo spostamento dell’orario nel lettore
3. Il valore `tvg-shift` nella playlist, se il lettore lo accetta

## Da dove vengono i dati?

La fonte migliore è chi ti fornisce i canali. Per i canali pubblici, il progetto aperto [iptv-org/epg](https://github.com/iptv-org/epg) crea una guida, ma richiede Node.js e un po’ di pratica. Diffida dei link gratuiti trovati a caso: spesso spariscono.

## Domande veloci

**Ogni quanto aggiornarla?** Una volta al giorno basta.

**Perché è così lenta?** Probabilmente copre migliaia di canali che non hai. Usa una guida più piccola o [accorcia la playlist](/it/m3u-iptv-playlist/).
