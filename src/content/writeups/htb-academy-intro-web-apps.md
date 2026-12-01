---
title: "HTB Academy : Introduction to Web Applications"
description: "Comment une application web est construite, du front-end à la base de données, et où se cachent les vulnérabilités à chaque étage."
date: 2026-12-01
platform: "Hack The Box Academy"
difficulty: "Fundamental"
badge:
  name: "Developer"
  image: "/images/badges/htb-intro-web-apps.png"
tags: ["htb-academy", "web", "xss", "appsec"]
---

Pour attaquer une application web, il faut comprendre comment elle est construite. **Introduction to Web Applications** parcourt toute la pile : le front-end (HTML, CSS, JavaScript), les serveurs et frameworks back-end, les bases de données et les API. Pour chaque couche, il présente les vulnérabilités typiques.

<div class="note">

**Règle du jeu :** HTB interdit de publier les réponses de ses modules. Ce writeup présente les notions et la méthode, jamais les questions ni les réponses.

</div>

## La pile, étage par étage

| Couche | Exemples | Vulnérabilités typiques |
| --- | --- | --- |
| Front-end | HTML, CSS, JavaScript | Données sensibles dans le code source, injection HTML, XSS |
| Serveur web | Apache, Nginx, IIS | Configuration par défaut, listage de répertoires, versions obsolètes |
| Back-end | PHP, Node.js, Python, frameworks | Injection de commandes, téléversement de fichiers, contrôle d'accès cassé |
| Base de données | MySQL, PostgreSQL, MongoDB | Injection SQL ou NoSQL |
| API | REST, GraphQL | Autorisation manquante sur les objets (IDOR) |

## Le front-end ne protège rien

Tout ce qui est envoyé au navigateur est lisible par l'utilisateur. Mon premier réflexe sur une application :

1. `Ctrl + U` pour afficher le code source : commentaires oubliés, chemins cachés, clés d'API.
2. L'onglet **Sources** des outils de développement pour lire le JavaScript, même minifié (le bouton `{}` le remet en forme).
3. Chercher les mots-clés `api`, `token`, `key`, `admin` et `TODO`.

**Astuce :** une vérification faite uniquement en JavaScript, comme un champ désactivé ou un bouton caché, se contourne en envoyant la requête directement avec cURL ou Burp Suite (voir mon writeup [Web Requests](/writeups/htb-academy-web-requests/)).

## XSS et CSRF en une phrase chacun

- **XSS** : l'application renvoie une entrée de l'utilisateur dans la page sans l'encoder, si bien qu'un script injecté s'exécute chez les autres visiteurs.
- **CSRF** : un site malveillant fait envoyer à la victime une requête authentifiée qu'elle n'a pas voulue, comme un changement de mot de passe.

Les défenses : encoder les sorties, une **CSP** stricte et des cookies `SameSite`. Ce site utilise d'ailleurs une CSP sans `unsafe-inline` (voir la page [Sécurité](/securite/)).

## Vulnérabilités publiques : CVE et CVSS

Quand je repère une version précise (`Server: Apache/2.4.49`, un CMS daté), je cherche les vulnérabilités connues. Une **CVE** identifie une faille, et le score **CVSS** (0 à 10) en estime la gravité. `searchsploit` et le site d'Exploit-DB permettent de vérifier s'il existe un exploit public.

## Ce que je retiens

- **Cartographier avant de tester :** quelles technologies, quelles routes, quelles API.
- **Ne jamais faire confiance au client :** toute validation doit être refaite côté serveur.
- **Côté défense :** des en-têtes de sécurité, des dépendances à jour et le moins d'informations possible dans les messages d'erreur.

## Pour aller plus loin

- [Module Introduction to Web Applications](https://academy.hackthebox.com/course/preview/introduction-to-web-applications)
- [Ma note sur l'OWASP Top 10 2025](/notes/owasp-top-10-2025/)
- [PortSwigger Web Security Academy](https://portswigger.net/web-security) pour pratiquer chaque vulnérabilité dans un lab.
