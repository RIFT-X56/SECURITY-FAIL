---
title: "HTB Academy : Introduction to Information Security"
description: "Les fondations de la sécurité de l'information : triade CIA, risque, menaces et vulnérabilités, et les rôles qui composent une équipe sécurité."
date: 2026-12-01
platform: "Hack The Box Academy"
difficulty: "Fundamental"
badge:
  name: "Cyber starter"
  image: "/images/badges/htb-intro-infosec.png"
tags: ["htb-academy", "infosec", "gestion-des-risques", "fondamentaux"]
---

Avant les outils, le vocabulaire. **Introduction to Information Security** pose les concepts qui reviennent dans chaque rapport, chaque audit et chaque entretien d'embauche : ce que l'on protège, contre quoi, et qui s'en occupe.

<div class="note">

**Règle du jeu :** HTB interdit de publier les réponses de ses modules. Ce writeup reformule les notions avec mes mots, jamais les questions ni les réponses.

</div>

## La triade CIA

| Principe | Question | Exemple d'atteinte | Exemple de protection |
| --- | --- | --- | --- |
| **Confidentialité** | Seules les bonnes personnes y ont-elles accès ? | Fuite d'une base clients | Chiffrement, contrôle d'accès |
| **Intégrité** | La donnée est-elle exacte et non modifiée ? | Un montant de virement altéré | Signatures, sommes de contrôle |
| **Disponibilité** | Est-elle accessible quand on en a besoin ? | Rançongiciel, déni de service | Sauvegardes, redondance |

Chaque vulnérabilité trouvée en pentest se classe selon le ou les principes qu'elle met en danger. C'est ce qui permet d'en expliquer l'impact à quelqu'un qui n'est pas technique.

## Menace, vulnérabilité, risque

Trois mots souvent confondus :

- **Vulnérabilité** : une faiblesse, par exemple un serveur non mis à jour.
- **Menace** : ce qui peut exploiter cette faiblesse, par exemple un groupe de rançongiciel.
- **Risque** : la combinaison des deux, pondérée par la probabilité et l'impact.

**Astuce :** `risque = probabilité × impact` est la formule qu'on retrouve dans toutes les grilles d'évaluation. Une faille critique sur une machine isolée et sans données peut représenter un risque plus faible qu'une faille moyenne sur le serveur de paie.

## Les menaces à connaître

Le module fait le tour des menaces courantes : déni de service distribué (DDoS), rançongiciels, ingénierie sociale, menace interne et groupes APT (attaquants persistants, souvent étatiques). Pour chacune, la bonne question est : *quel principe de la triade est visé ?* Un DDoS vise la disponibilité, une exfiltration vise la confidentialité.

## La gestion du risque

Face à un risque, une organisation a quatre options : le **réduire** (corriger, durcir), le **transférer** (assurance, sous-traitance), l'**éviter** (retirer le service) ou l'**accepter** en connaissance de cause. Le pentest sert à éclairer ce choix, pas à le faire.

## Les équipes et les rôles

- **Red team** : simule des attaquants pour tester la détection et la réponse.
- **Blue team** : défend, surveille et répond aux incidents (SOC, analystes, répondants).
- **Purple team** : fait travailler les deux ensemble pour améliorer la détection.
- Autour d'elles : pentesteurs, auditeurs, architectes sécurité, analystes GRC et RSSI.

## Ce que je retiens

- **La technique sert un objectif métier.** Un bon rapport parle d'impact sur la confidentialité, l'intégrité ou la disponibilité, pas seulement de CVE.
- **La sécurité, c'est aussi des processus.** Sauvegardes, gestion des correctifs et sensibilisation comptent autant que le pare-feu.
- C'est le cadre dans lequel s'inscrivent tous mes autres writeups.

## Pour aller plus loin

- [Module Introduction to Information Security](https://academy.hackthebox.com/course/preview/introduction-to-information-security)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework), le cadre de référence pour structurer une démarche de sécurité.
- [Cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/) pour des fiches de sensibilisation en français.
