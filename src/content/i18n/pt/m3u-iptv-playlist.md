---
title: "Listas M3U para IPTV: como adicionar, verificar e corrigir"
seoTitle: "Listas M3U IPTV: como adicionar, verificar e corrigir"
description: "Adicione uma lista M3U ao VLC, Kodi ou TiviMate, aprenda a lê-la e encontre um link quebrado ou um guia de TV vazio com quatro verificações."
updatedDate: 2026-12-30
---

Uma lista M3U é um arquivo de texto que diz ao seu player onde está cada canal. Para usar, copie o link ou o arquivo para um player de IPTV e deixe que ele monte a lista de canais.

Quando uma lista falha, é comum culpar o player. Quase sempre é uma linha com erro ou um link quebrado, e você mesmo pode encontrar o problema em poucos minutos.

## Adicionar uma lista M3U ao player

**VLC no Windows ou Linux:** pressione Ctrl + N, cole o link e inicie a reprodução. Depois pressione Ctrl + L para ver os canais.

**Kodi:** instale o complemento PVR IPTV Simple Client. Nas configurações dele, abra a seção geral, escolha um caminho remoto (link) ou local (arquivo) e informe a lista.

**TiviMate e apps de TV parecidos:** escolha adicionar uma lista, depois M3U, e digite o link. Digitar um link longo com o controle remoto é penoso, então procure antes uma opção pelo celular ou pela web.

## Ler uma lista em 30 segundos

Abra o arquivo no Bloco de Notas ou em outro editor de texto simples:

```text
#EXTM3U x-tvg-url="https://example.com/guide.xml"
#EXTINF:-1 tvg-id="news.example" tvg-logo="https://example.com/news.png" group-title="News",Example News
https://example.com/live/news.m3u8
```

Cada canal ocupa duas linhas. A primeira descreve o canal e a segunda é o endereço. Se faltar uma, o canal não funciona e pode estragar também o seguinte.

| Parte | Para que serve |
| --- | --- |
| `#EXTM3U` | Marca o arquivo como lista. Precisa ser a primeira linha |
| `x-tvg-url` | Onde está o guia de TV |
| `tvg-id` | Liga o canal à programação |
| `group-title` | A pasta em que o canal aparece |
| Texto após a vírgula | O nome que aparece na tela |

## Quatro verificações que encontram quase tudo

1. **Abra o link no navegador.** Um download ou uma página de texto é bom sinal. Uma página de erro indica link quebrado, vencido ou digitado errado.
2. **Veja a primeira linha.** Se aparecer `<html>` em vez de `#EXTM3U`, o servidor enviou uma página da web, não uma lista.
3. **Teste um único canal.** Copie o endereço de uma transmissão no VLC. Se falhar ali também, a transmissão caiu e nenhum player resolve.
4. **Teste um segundo canal.** Um canal fora do ar é normal. Se todos falham, o problema está no link, na conta ou na rede.

## Corrigir um guia de TV vazio

Os players ligam os canais ao guia por um identificador. O complemento do Kodi, por exemplo, [tenta primeiro `tvg-id`, depois `tvg-name` e então o nome do canal](https://github.com/kodi-pvr/pvr.iptvsimple).

Se só um canal está sem programação, procure por ele no arquivo do guia e copie o identificador exato para `tvg-id`. Se todos estão vazios, o endereço do guia provavelmente está errado.

## Enxugar uma lista longa demais

Uma lista com 5.000 canais demora a carregar e cansa. Salve uma cópia e depois:

- Apague os pares de linhas que você nunca vai assistir.
- Coloque os favoritos em um grupo próprio, como `group-title="Favoritos"`.
- Mantenha o arquivo como texto simples em UTF-8, ou os acentos podem ficar ilegíveis.

## Onde conseguir uma lista legal

- **Um sintonizador de TV em casa.** Muitos sintonizadores de rede criam um link M3U com os canais que a sua antena recebe.
- **Sua operadora de TV ou internet**, se ela aceitar players externos.
- **Emissoras** que publicam o endereço da própria transmissão.
- **Seus próprios vídeos ou câmeras.**

Desconfie de listas grátis que prometem os grandes campeonatos. Elas raramente têm os direitos e costumam cair no meio do jogo.

## Mantenha seu link em segredo

Alguns links contêm seu usuário e sua senha. Quem tem o link pode usar a sua conta. Não publique em fóruns nem envie para sites de verificação desconhecidos.

## Perguntas rápidas

**Qual a diferença entre M3U e M3U8?** M3U8 é uma lista salva em UTF-8. O formato também é usado nas pequenas listas internas de uma transmissão ao vivo.

**M3U é legal?** Sim, é só um formato de arquivo. O que importa são as transmissões dentro dele.

**M3U ou Xtream Codes?** Veja nossa [comparação entre os dois acessos](/pt/m3u-vs-xtream-codes/).
