---
title: "HTB Academy : Web Requests"
description: "HTTP sans le navigateur : anatomie d'une requête, méthodes, codes de statut, en-têtes et API, avec cURL et les outils de développement."
date: 2026-12-01
platform: "Hack The Box Academy"
difficulty: "Fundamental"
badge:
  name: "Your request is my demand"
  image: "/images/badges/htb-web-requests.png"
tags: ["htb-academy", "http", "curl", "web", "api"]
---

Toute attaque web commence par une requête HTTP. **Web Requests** apprend à lire et à fabriquer ces requêtes à la main, avec cURL et les outils de développement du navigateur, avant de passer à des outils comme Burp Suite.

<div class="note">

**Règle du jeu :** HTB interdit de publier les réponses de ses modules. Les exemples ci-dessous visent un service fictif, pas les cibles du module.

</div>

## Anatomie d'une requête

```http
POST /api/login HTTP/1.1
Host: exemple.lab
Content-Type: application/json
Cookie: session=abc123

{"username":"admin","password":"..."}
```

Ligne de requête (méthode, chemin, version), en-têtes, ligne vide, puis corps. La réponse suit le même schéma, avec un **code de statut** à la place de la méthode.

## Les codes de statut qui comptent

| Code | Sens | Ce que ça m'apprend |
| --- | --- | --- |
| 200 | OK | La ressource existe et je peux la lire |
| 301 / 302 | Redirection | Où l'application veut m'envoyer, souvent vers une page de connexion |
| 401 / 403 | Non authentifié / Interdit | La ressource existe, elle est protégée |
| 404 | Introuvable | Rien ici, ou une application qui ment volontairement |
| 405 | Méthode non autorisée | Le chemin existe, essayer une autre méthode |
| 500 | Erreur serveur | Mon entrée a cassé quelque chose : à creuser |

## cURL, le couteau suisse

```bash
curl -v https://exemple.lab/                       # tout voir, requête et réponse
curl -I https://exemple.lab/                       # en-têtes seulement
curl -u admin:motdepasse https://exemple.lab/      # authentification Basic
curl -b "session=abc123" https://exemple.lab/compte
curl -X POST -H "Content-Type: application/json" \
     -d '{"q":"test"}' https://exemple.lab/api/search
curl -X DELETE https://exemple.lab/api/items/42    # une API CRUD accepte-t-elle DELETE ?
```

**Astuce :** dans l'onglet Réseau des outils de développement (F12), un clic droit sur une requête puis **Copier comme cURL** donne la commande exacte, cookies compris. C'est parfait pour rejouer et modifier une requête du navigateur.

## Les API CRUD

Une API REST associe souvent une méthode à une action : `GET` lire, `POST` créer, `PUT`/`PATCH` modifier, `DELETE` supprimer. La question de sécurité à se poser à chaque fois : **le serveur vérifie-t-il que *j'ai le droit* de faire cette action sur *cet* objet ?** C'est la porte d'entrée vers les IDOR et le contrôle d'accès cassé, le risque n°1 de l'[OWASP Top 10](/notes/owasp-top-10-2025/).

## Ce que je retiens

- **Le navigateur n'est qu'un client parmi d'autres.** Tout ce que le front-end bloque peut être envoyé directement au serveur.
- **Lire les en-têtes de réponse.** `Server`, `X-Powered-By` et les cookies révèlent souvent la technologie utilisée.
- **Côté défense :** valider et autoriser chaque requête côté serveur, et retirer les en-têtes qui affichent les versions.

## Pour aller plus loin

- [Module Web Requests](https://academy.hackthebox.com/course/preview/web-requests)
- [MDN : HTTP](https://developer.mozilla.org/fr/docs/Web/HTTP), la documentation de référence.
- [PortSwigger Web Security Academy](https://portswigger.net/web-security), gratuite, pour la suite logique avec Burp Suite.
