---
title: "Guide TV (EPG) vide en IPTV ? Comment l’ajouter et le réparer"
seoTitle: "EPG vide en IPTV : ajouter et réparer le guide TV"
description: "Ajoutez un guide TV (EPG) à votre lecteur IPTV et corrigez les programmes absents ou décalés en vérifiant un identifiant, une heure et un lien."
updatedDate: 2026-12-30
---

L’EPG est le guide TV à l’écran. Le lecteur le charge depuis un fichier à part, souvent au format XMLTV, et le relie aux chaînes par un identifiant. Quand des programmes manquent, c’est en général ce lien qui échoue.

Il n’y a donc que trois choses à vérifier : l’adresse, l’identifiant et l’heure.

## Ajouter un guide

1. Récupérez l’adresse du guide. Elle finit souvent par `.xml` ou `.xml.gz`.
2. Dans les réglages du lecteur, cherchez EPG, guide TV ou XMLTV.
3. Collez l’adresse et enregistrez.
4. Actualisez et patientez : un gros fichier peut prendre plusieurs minutes.

Avec une connexion Xtream Codes, le guide se charge souvent tout seul. Voir [M3U ou Xtream Codes](/fr/m3u-vs-xtream-codes/).

## Toutes les chaînes sont vides

- Ouvrez le lien du guide dans un navigateur. Une erreur signifie une adresse morte.
- Regardez les dates dans le fichier. Un guide terminé la semaine dernière n’affiche rien.
- Videz le cache du guide, puis actualisez.

## Quelques chaînes sont vides

Ouvrez le fichier du guide et cherchez le nom de la chaîne. Vous verrez une ligne comme celle-ci :

```text
<channel id="news.example">
```

Copiez exactement cet identifiant dans votre playlist :

```text
#EXTINF:-1 tvg-id="news.example",Example News
```

Une seule lettre différente suffit à tout bloquer. Notre [vérificateur M3U](/fr/tools/m3u-checker/) compte les chaînes sans identifiant.

## Tous les programmes sont décalés

C’est un problème de fuseau horaire. Vérifiez dans cet ordre, un réglage à la fois :

1. Le fuseau de la télé ou du boîtier
2. Le décalage du guide dans le lecteur
3. La valeur `tvg-shift` dans la playlist, si le lecteur l’accepte

## D’où viennent les données ?

La meilleure source est celle qui fournit vos chaînes. Pour les chaînes publiques, le projet ouvert [iptv-org/epg](https://github.com/iptv-org/epg) crée un guide, mais il demande Node.js et un peu de pratique. Méfiez-vous des liens gratuits trouvés au hasard : ils disparaissent vite.

## Questions rapides

**Combien de fois l’actualiser ?** Une fois par jour suffit.

**Pourquoi est-il si lent ?** Il couvre sans doute des milliers de chaînes que vous n’avez pas. Prenez un guide plus petit ou [raccourcissez la playlist](/fr/m3u-iptv-playlist/).
