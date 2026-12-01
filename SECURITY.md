# Politique de sécurité

Lanterne lit des dépôts de code et travaille avec des clés API que l'utilisateur fournit lui-même (BYOK). La sécurité y est donc prise au sérieux.

## Signaler une vulnérabilité

**Ne publiez pas de faille dans une issue publique.**

Utilisez le signalement privé de GitHub :
[Signaler une vulnérabilité](https://github.com/PXLH3/Lantern/security/advisories/new)
(onglet *Security* du dépôt, puis *Report a vulnerability*).

Indiquez, si possible :
- la version de Lanterne, la version de Node et votre système ;
- les étapes pour reproduire le problème ;
- l'impact que vous constatez.

## Ce que vous pouvez attendre

Lanterne est maintenu par une seule personne. Objectifs, sans engagement contractuel :
- accusé de réception sous 7 jours ;
- première analyse sous 14 jours ;
- correctif et publication d'un avis de sécurité une fois la faille confirmée, avec mention du signalement si vous le souhaitez.

## Versions prises en charge

Seule la dernière version publiée reçoit des correctifs de sécurité.

## Ce qui nous intéresse

- fuite ou écriture de clés API dans le pack, les logs ou un fichier du dépôt analysé ;
- exécution de commande ou écriture hors du dossier prévu (injection, traversée de chemin) lors du scan ou de la génération ;
- envoi de données de l'utilisateur ailleurs que chez le fournisseur qu'il a choisi ;
- compromission de la chaîne d'approvisionnement (dépendances, publication npm).

## Hors périmètre

- Les failles des agents de code ou des fournisseurs de modèles eux-mêmes (Claude Code, Cursor, OpenRouter, etc.) : à signaler à leurs éditeurs.
- Les problèmes qui exigent déjà un accès complet à la machine de l'utilisateur.
