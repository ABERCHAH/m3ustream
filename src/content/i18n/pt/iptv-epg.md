---
title: "Guia de TV (EPG) vazio na IPTV? Como adicionar e corrigir"
seoTitle: "EPG vazio na IPTV: adicionar e corrigir o guia"
description: "Adicione um guia de TV (EPG) ao seu player de IPTV e corrija programas vazios ou com a hora errada conferindo um identificador, uma hora e um link."
updatedDate: 2026-12-30
---

O EPG é o guia de TV na tela. O player carrega o guia de um arquivo separado, em geral XMLTV, e o liga aos canais por um identificador. Quando faltam programas, quase sempre é essa ligação que falhou.

Então só há três coisas para conferir: o link, o identificador e a hora.

## Adicionar um guia

1. Consiga o endereço do guia. Em geral termina em `.xml` ou `.xml.gz`.
2. Nas configurações do player, procure EPG, guia de TV ou XMLTV.
3. Cole o endereço e salve.
4. Atualize e espere: um arquivo grande pode levar vários minutos.

Com um acesso Xtream Codes, o guia costuma carregar sozinho. Veja [M3U ou Xtream Codes](/pt/m3u-vs-xtream-codes/).

## Todos os canais estão vazios

- Abra o link do guia no navegador. Um erro indica endereço fora do ar.
- Veja as datas no arquivo. Um guia que terminou na semana passada não mostra nada.
- Limpe o cache do guia e atualize.

## Alguns canais estão vazios

Abra o arquivo do guia e procure o nome do canal. Você verá uma linha como esta:

```text
<channel id="news.example">
```

Copie esse identificador exatamente para a sua lista:

```text
#EXTINF:-1 tvg-id="news.example",Example News
```

Uma única letra diferente já impede a ligação. Nosso [verificador M3U](/pt/tools/m3u-checker/) conta os canais sem identificador.

## Todos os programas estão com a hora errada

É um problema de fuso horário. Confira nesta ordem, um ajuste por vez:

1. O fuso da TV ou do aparelho
2. O deslocamento do guia no player
3. O valor `tvg-shift` na lista, se o player aceitar

## De onde vêm os dados?

A melhor fonte é quem fornece seus canais. Para canais públicos, o projeto aberto [iptv-org/epg](https://github.com/iptv-org/epg) cria um guia, mas pede Node.js e alguma prática. Desconfie de links grátis ao acaso: eles costumam sumir.

## Perguntas rápidas

**De quanto em quanto tempo atualizar?** Uma vez por dia basta.

**Por que é tão lento?** Provavelmente cobre milhares de canais que você não tem. Use um guia menor ou [enxugue a lista](/pt/m3u-iptv-playlist/).
