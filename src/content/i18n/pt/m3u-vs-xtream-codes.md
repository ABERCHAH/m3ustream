---
title: "M3U ou Xtream Codes: qual acesso usar?"
seoTitle: "M3U ou Xtream Codes: qual acesso usar?"
description: "M3U é um link. Xtream Codes pede servidor, usuário e senha. Compare o guia de TV, os programas anteriores e a segurança, e veja como trocar entre eles."
updatedDate: 2026-12-30
---

Use Xtream Codes se o seu provedor oferecer, porque o guia e os programas já exibidos costumam carregar sozinhos. Use M3U se você tem um sintonizador próprio, quer editar a lista ou se o player só aceita um link.

Nenhum dos dois melhora a imagem. São duas portas do mesmo prédio.

## As diferenças lado a lado

| Aspecto | M3U | Xtream Codes |
| --- | --- | --- |
| O que você digita | Um link ou arquivo | Servidor, usuário e senha |
| Guia de TV | Muitas vezes um link à parte | Em geral automático |
| Programas anteriores e sob demanda | Limitado | Em geral em menus separados |
| Editar os canais | Sim, em um editor de texto | Só dentro do player |
| Funciona com sintonizador | Sim | Não |
| Funciona no VLC | Sim | Não |

## De onde vêm os nomes

M3U é um formato de listas bem antigo, criado para música. Xtream Codes era um programa que vendedores de TV usavam para gerenciar clientes. [A polícia italiana derrubou a plataforma em setembro de 2019](https://www.ansa.it/amp/english/news/general_news/2019/09/18/clampdown-on-pirate-tv-streaming_eddb13f3-2cad-47f2-96c2-65c4ccdd48cf.html), mas esse tipo de acesso continuou e os players ainda usam o nome.

O método de acesso é só um formato técnico e é legal. Mas ver “Xtream Codes” não diz se um provedor tem os direitos. Verifique isso separadamente.

## Achar os dados Xtream dentro de um link M3U

Muitos links trazem as duas coisas. Por exemplo:

```text
http://example.com:8080/get.php?username=anna&password=1234&type=m3u_plus
```

- Servidor: `http://example.com:8080`
- Usuário: `anna`
- Senha: `1234`

Digite esses três dados na tela Xtream do seu player.

## O caminho inverso: montar um link

O VLC, por exemplo, não tem tela de usuário. Em muitos servidores você mesmo pode montar o link:

```text
http://SERVER:PORT/get.php?username=YOURNAME&password=YOURPASS&type=m3u_plus&output=ts
```

Se o servidor responder com um texto que começa com `#EXTM3U`, cole esse endereço no player. Se vier um erro, o provedor desativou os links.

## Os dois podem expor sua senha

Um link como esse mostra a senha a quem o vir. E muitos servidores ainda usam `http`, sem criptografia. Por isso:

- Nunca use a senha do seu e-mail ou do banco.
- Não publique links nem capturas de tela em fóruns.
- Evite Wi-Fi público na hora de entrar.

## Qual é o seu caso?

- **Você tem usuário e um app de TV:** Xtream Codes.
- **Você tem um sintonizador em casa:** M3U.
- **Quer 40 canais, não 4.000:** M3U, porque dá para [enxugar o arquivo](/pt/m3u-iptv-playlist/).
- **Está procurando um defeito:** M3U no VLC, para descartar o player.

## Perguntas rápidas

**Xtream Codes é mais rápido?** Pode parecer, porque o player carrega uma categoria por vez.

**Posso usar os dois?** Pode, mas cada um pode contar no seu limite de conexões.
