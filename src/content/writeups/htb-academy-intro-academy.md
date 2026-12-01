---
title: "HTB Academy : Introduction to Academy"
description: "Le module d'accueil de HTB Academy : comment la plateforme fonctionne, Pwnbox ou VM perso, et comment j'organise ma prise de notes."
date: 2026-12-01
platform: "Hack The Box Academy"
difficulty: "Fundamental"
badge:
  name: "Academician"
  image: "/images/badges/htb-intro-academy.png"
tags: ["htb-academy", "methodologie", "prise-de-notes", "lab"]
---

Premier badge, premier module : **Introduction to Academy**. Ce module n'apprend pas une technique, il apprend à *apprendre* sur la plateforme. Il peut sembler anodin, mais c'est là que j'ai posé les habitudes qui m'ont servi pour tous les modules suivants.

<div class="note">

**Règle du jeu :** HTB interdit de publier les réponses de ses modules. Mes writeups Academy parlent de méthode et d'outils, jamais des questions ni des réponses.

</div>

## Comment Academy est organisé

| Élément | À quoi ça sert |
| --- | --- |
| **Module** | Un sujet complet, découpé en sections courtes avec théorie et exercices. |
| **Section** | Une notion, souvent avec une cible à lancer et des questions pour valider. |
| **Path** | Un enchaînement de modules vers un objectif (un métier, une certification). |
| **Cubes** | La monnaie de la plateforme pour débloquer des modules. |
| **Skills Assessment** | L'évaluation finale d'un module, sans guide pas à pas. |

## Pwnbox ou machine perso ?

Deux façons de travailler sur les cibles :

- **Pwnbox** : une VM d'attaque dans le navigateur, déjà outillée. Rien à installer, mais le temps est limité et la VM repart de zéro.
- **Ma propre VM** (Kali ou Parrot) connectée au VPN de HTB avec `sudo openvpn academy-regular.ovpn`. Plus de liberté, mes outils et mes notes restent sur place.

**Astuce :** avant de lancer quoi que ce soit, je vérifie que le tunnel est monté avec `ip a show tun0`. Si l'interface `tun0` n'a pas d'adresse, rien n'atteindra la cible.

## La prise de notes, la vraie compétence

Le module insiste sur un point : un pentest se termine par un rapport, et un bon rapport se prépare dès la première commande. Ma structure de notes :

```text
cible/
├── 00-scope.md        # ce qui est autorisé, IP, dates
├── 01-recon.md        # scans, services, versions
├── 02-pistes.md       # hypothèses, ce que j'ai essayé, ce qui a échoué
├── 03-preuves/        # captures, sorties de commandes
└── 99-lecons.md       # ce que je retiens pour la prochaine fois
```

Les outils proposés vont de CherryTree à Obsidian en passant par Notion. Le meilleur outil est celui qu'on ouvre vraiment à chaque session.

## Ce que je retiens

- **Noter aussi les échecs.** Une piste qui n'a rien donné évite de la retenter trois fois.
- **Horodater les actions.** En mission réelle, c'est ce qui permet de prouver ce qu'on a fait et quand.
- **Ne pas sauter les sections « faciles ».** Les modules suivants supposent que les bases sont acquises.

## Pour aller plus loin

- [Module Introduction to Academy](https://academy.hackthebox.com/course/preview/introduction-to-academy)
- [Obsidian](https://obsidian.md/) pour des notes en Markdown liées entre elles.
- Écrire chaque writeup comme ce site : c'est déjà un entraînement au rapport.
