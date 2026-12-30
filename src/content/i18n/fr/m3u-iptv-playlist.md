---
title: "Playlist M3U pour l’IPTV : l’ajouter, la vérifier et la réparer"
seoTitle: "Playlist M3U IPTV : ajouter, vérifier, réparer"
description: "Ajoutez une playlist M3U à VLC, Kodi ou TiviMate, apprenez à la lire et trouvez un lien mort ou un guide TV absent en quatre vérifications."
updatedDate: 2026-12-30
---

Une playlist M3U est un fichier texte qui indique à votre lecteur où se trouve chaque chaîne. Pour l’utiliser, copiez le lien ou le fichier dans un lecteur IPTV et laissez-le créer la liste des chaînes.

Quand une playlist ne marche pas, on accuse souvent le lecteur. La plupart du temps, il s’agit d’une ligne cassée ou d’un lien mort, et vous pouvez le trouver vous-même en quelques minutes.

## Ajouter une playlist M3U à votre lecteur

**VLC sous Windows ou Linux :** appuyez sur Ctrl + N, collez le lien et lancez la lecture. Appuyez ensuite sur Ctrl + L pour voir les chaînes.

**Kodi :** installez l’extension PVR IPTV Simple Client. Dans ses réglages, ouvrez la section générale, choisissez un chemin distant (lien) ou local (fichier), puis indiquez votre playlist.

**TiviMate et applis TV similaires :** choisissez l’ajout d’une playlist, puis M3U, et entrez le lien. Taper un long lien à la télécommande est pénible : cherchez d’abord une option par téléphone ou par le web.

## Lire une playlist en 30 secondes

Ouvrez le fichier dans le Bloc-notes ou un autre éditeur de texte simple :

```text
#EXTM3U x-tvg-url="https://example.com/guide.xml"
#EXTINF:-1 tvg-id="news.example" tvg-logo="https://example.com/news.png" group-title="News",Example News
https://example.com/live/news.m3u8
```

Chaque chaîne occupe deux lignes. La première la décrit, la seconde donne son adresse. S’il en manque une, la chaîne ne marche pas et peut aussi bloquer la suivante.

| Élément | Son rôle |
| --- | --- |
| `#EXTM3U` | Indique qu’il s’agit d’une playlist. Doit être la première ligne |
| `x-tvg-url` | L’adresse du guide TV |
| `tvg-id` | Relie la chaîne à ses programmes |
| `group-title` | Le dossier où apparaît la chaîne |
| Texte après la virgule | Le nom affiché à l’écran |

## Quatre vérifications qui trouvent presque tout

1. **Ouvrez le lien dans un navigateur.** Un téléchargement ou une page de texte, c’est bon signe. Une page d’erreur signifie que le lien est mort, expiré ou mal tapé.
2. **Regardez la première ligne.** Si vous voyez `<html>` au lieu de `#EXTM3U`, le serveur a envoyé une page web, pas une playlist.
3. **Testez une seule chaîne.** Copiez l’adresse d’un flux dans VLC. S’il échoue aussi, le flux est en panne et aucun lecteur n’y changera rien.
4. **Testez une deuxième chaîne.** Une chaîne morte, c’est normal. Si toutes le sont, le problème vient du lien, du compte ou du réseau.

## Réparer un guide TV absent

Les lecteurs relient les chaînes au guide grâce à un identifiant. L’extension de Kodi, par exemple, [essaie d’abord `tvg-id`, puis `tvg-name`, puis le nom de la chaîne](https://github.com/kodi-pvr/pvr.iptvsimple).

Si une seule chaîne n’a pas de programmes, cherchez-la dans le fichier du guide et copiez son identifiant exact dans `tvg-id`. Si toutes sont vides, l’adresse du guide est sans doute fausse.

## Alléger une playlist trop longue

Une liste de 5 000 chaînes est lente à charger et peu agréable. Faites une copie, puis :

- Supprimez les paires de lignes que vous ne regarderez jamais.
- Rangez vos favoris dans un groupe à part, par exemple `group-title="Favoris"`.
- Gardez le fichier en texte brut UTF-8, sinon les accents peuvent devenir illisibles.

## Où trouver une playlist légale

- **Un tuner TV à la maison.** Beaucoup de tuners réseau créent un lien M3U pour les chaînes reçues par votre antenne.
- **Votre opérateur TV ou internet**, s’il accepte les lecteurs externes.
- **Les diffuseurs** qui publient eux-mêmes l’adresse de leur flux.
- **Vos propres vidéos ou caméras.**

Méfiez-vous des listes gratuites qui promettent les grands championnats. Leurs flux sont rarement autorisés et s’arrêtent souvent en plein match.

## Gardez votre lien privé

Certains liens contiennent votre identifiant et votre mot de passe. Toute personne qui a le lien peut utiliser votre compte. Ne le publiez pas sur un forum et ne l’envoyez pas à un site de vérification inconnu.

## Questions rapides

**Quelle différence entre M3U et M3U8 ?** M3U8 est une playlist enregistrée en UTF-8. Ce format sert aussi aux petites playlists d’un flux en direct.

**Le M3U est-il légal ?** Oui, ce n’est qu’un format de fichier. Tout dépend des flux qu’il contient.

**Faut-il choisir M3U ou Xtream Codes ?** Voyez notre [comparatif des deux connexions](/fr/m3u-vs-xtream-codes/).
