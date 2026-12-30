---
title: "¿Guía de TV (EPG) vacía en IPTV? Cómo añadirla y repararla"
seoTitle: "EPG vacía en IPTV: añadir y reparar la guía"
description: "Añade una guía de TV (EPG) a tu reproductor IPTV y arregla programas vacíos o con la hora cambiada revisando un identificador, una hora y un enlace."
updatedDate: 2026-12-30
---

La EPG es la guía de TV en pantalla. El reproductor la carga desde un archivo aparte, normalmente XMLTV, y la une a los canales con un identificador. Cuando faltan programas, casi siempre falla esa unión.

Así que solo hay tres cosas que revisar: el enlace, el identificador y la hora.

## Añadir una guía

1. Consigue la dirección de la guía. Suele acabar en `.xml` o `.xml.gz`.
2. En los ajustes del reproductor, busca EPG, guía de TV o XMLTV.
3. Pega la dirección y guarda.
4. Actualiza y espera: un archivo grande puede tardar varios minutos.

Con un acceso Xtream Codes, la guía suele cargarse sola. Mira [M3U o Xtream Codes](/es/m3u-vs-xtream-codes/).

## Todos los canales están vacíos

- Abre el enlace de la guía en un navegador. Un error indica una dirección caída.
- Mira las fechas del archivo. Una guía que acabó la semana pasada no muestra nada.
- Borra la caché de la guía y actualiza.

## Algunos canales están vacíos

Abre el archivo de la guía y busca el nombre del canal. Verás una línea como esta:

```text
<channel id="news.example">
```

Copia ese identificador tal cual en tu lista:

```text
#EXTINF:-1 tvg-id="news.example",Example News
```

Una sola letra distinta basta para que falle. Nuestro [comprobador M3U](/es/tools/m3u-checker/) cuenta los canales sin identificador.

## Todos los programas van con la hora cambiada

Es un problema de zona horaria. Revisa en este orden, un ajuste cada vez:

1. La zona horaria de la tele o del aparato
2. El desfase de la guía en el reproductor
3. El valor `tvg-shift` de la lista, si tu reproductor lo admite

## ¿De dónde salen los datos?

La mejor fuente es quien te da los canales. Para canales públicos, el proyecto abierto [iptv-org/epg](https://github.com/iptv-org/epg) crea una guía, pero pide Node.js y algo de práctica. Desconfía de los enlaces gratis al azar: suelen desaparecer.

## Preguntas rápidas

**¿Cada cuánto se actualiza?** Una vez al día es suficiente.

**¿Por qué va tan lenta?** Seguramente cubre miles de canales que no tienes. Usa una guía más pequeña o [recorta la lista](/es/m3u-iptv-playlist/).
