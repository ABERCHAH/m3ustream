---
title: "Listas M3U para IPTV: cómo añadirlas, revisarlas y repararlas"
seoTitle: "Listas M3U IPTV: cómo añadir, revisar y reparar"
description: "Añade una lista M3U a VLC, Kodi o TiviMate, aprende a leerla y encuentra un enlace caído o una guía de TV vacía con cuatro comprobaciones."
updatedDate: 2026-12-30
---

Una lista M3U es un archivo de texto que le dice a tu reproductor dónde está cada canal. Para usarla, copia el enlace o el archivo en un reproductor IPTV y deja que cree la lista de canales.

Cuando una lista falla, solemos culpar al reproductor. Casi siempre es una línea rota o un enlace caído, y puedes encontrarlo tú mismo en unos minutos.

## Añadir una lista M3U a tu reproductor

**VLC en Windows o Linux:** pulsa Ctrl + N, pega el enlace y dale a reproducir. Después pulsa Ctrl + L para ver los canales.

**Kodi:** instala el complemento PVR IPTV Simple Client. En sus ajustes, abre la sección general, elige una ruta remota (enlace) o local (archivo) e indica tu lista.

**TiviMate y apps de TV parecidas:** elige añadir una lista, luego M3U, e introduce el enlace. Escribir un enlace largo con el mando es un suplicio, así que busca antes una opción desde el móvil o la web.

## Leer una lista en 30 segundos

Abre el archivo en el Bloc de notas o en otro editor de texto simple:

```text
#EXTM3U x-tvg-url="https://example.com/guide.xml"
#EXTINF:-1 tvg-id="news.example" tvg-logo="https://example.com/news.png" group-title="News",Example News
https://example.com/live/news.m3u8
```

Cada canal ocupa dos líneas. La primera lo describe y la segunda es su dirección. Si falta una, ese canal no funciona y puede estropear también el siguiente.

| Parte | Para qué sirve |
| --- | --- |
| `#EXTM3U` | Indica que el archivo es una lista. Debe ser la primera línea |
| `x-tvg-url` | Dónde está la guía de TV |
| `tvg-id` | Une el canal con su programación |
| `group-title` | La carpeta en la que aparece el canal |
| Texto tras la coma | El nombre que ves en pantalla |

## Cuatro comprobaciones que encuentran casi todo

1. **Abre el enlace en un navegador.** Una descarga o una página de texto es buena señal. Una página de error indica que el enlace está caído, caducado o mal escrito.
2. **Mira la primera línea.** Si pone `<html>` en lugar de `#EXTM3U`, el servidor envió una página web, no una lista.
3. **Prueba un solo canal.** Copia la dirección de una emisión en VLC. Si también falla, la emisión está caída y ningún reproductor lo arreglará.
4. **Prueba un segundo canal.** Un canal caído es normal. Si fallan todos, el problema es el enlace, la cuenta o la red.

## Reparar una guía de TV vacía

Los reproductores unen canales y guía mediante un identificador. El complemento de Kodi, por ejemplo, [prueba primero `tvg-id`, luego `tvg-name` y después el nombre del canal](https://github.com/kodi-pvr/pvr.iptvsimple).

Si solo un canal no tiene programación, búscalo en el archivo de la guía y copia su identificador exacto en `tvg-id`. Si están todos vacíos, lo más probable es que la dirección de la guía sea incorrecta.

## Recortar una lista demasiado larga

Una lista de 5.000 canales tarda en cargar y resulta incómoda. Guarda una copia y después:

- Borra los pares de líneas que nunca vas a ver.
- Pon tus favoritos en su propio grupo, por ejemplo `group-title="Favoritos"`.
- Guarda el archivo como texto simple en UTF-8, o las tildes pueden verse mal.

## Dónde conseguir una lista legal

- **Un sintonizador de TV en casa.** Muchos sintonizadores de red crean un enlace M3U con los canales que recibe tu antena.
- **Tu operador de TV o internet**, si admite reproductores externos.
- **Las cadenas** que publican la dirección de su propia emisión.
- **Tus propios vídeos o cámaras.**

Desconfía de las listas gratis que prometen las grandes ligas. Rara vez tienen los derechos y suelen cortarse en pleno partido.

## Mantén tu enlace en privado

Algunos enlaces contienen tu usuario y tu contraseña. Cualquiera que tenga el enlace puede usar tu cuenta. No lo publiques en foros ni lo subas a páginas de comprobación desconocidas.

## Preguntas rápidas

**¿Qué diferencia hay entre M3U y M3U8?** M3U8 es una lista guardada en UTF-8. También se usa en las pequeñas listas internas de una emisión en directo.

**¿Es legal M3U?** Sí, es solo un formato de archivo. Lo que importa son las emisiones que contiene.

**¿M3U o Xtream Codes?** Mira nuestra [comparación de los dos accesos](/es/m3u-vs-xtream-codes/).
