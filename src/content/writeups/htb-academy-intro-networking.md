---
title: "HTB Academy : Introduction to Networking"
description: "Les réseaux pour un pentesteur : modèles OSI et TCP/IP, adressage IPv4 et sous-réseaux, TCP contre UDP, et pourquoi tout ça change la façon de scanner."
date: 2026-12-01
platform: "Hack The Box Academy"
difficulty: "Fundamental"
badge:
  name: "Everything is connected"
  image: "/images/badges/htb-intro-networking.png"
tags: ["htb-academy", "reseau", "tcp-ip", "subnetting"]
---

Le nom du badge le dit : « Everything is connected ». Sans bases réseau, un résultat Nmap n'est qu'une liste de chiffres. **Introduction to Networking** couvre les types et topologies de réseaux, les modèles OSI et TCP/IP, l'adressage IPv4 et IPv6, les protocoles de transport, et un aperçu du sans-fil, des VPN et de la cryptographie.

<div class="note">

**Règle du jeu :** HTB interdit de publier les réponses de ses modules. Ce writeup présente les notions et la méthode, jamais les questions ni les réponses.

</div>

## OSI et TCP/IP, version pratique

| Couche OSI | TCP/IP | Exemples | Ce que j'y regarde en pentest |
| --- | --- | --- | --- |
| 7 Application | Application | HTTP, DNS, SMB, SSH | Versions, configurations, logique |
| 6 Présentation | Application | TLS, encodages | Certificats, chiffrement faible |
| 5 Session | Application | RPC, NetBIOS | Sessions anonymes |
| 4 Transport | Transport | TCP, UDP | Ports ouverts, filtrés, fermés |
| 3 Réseau | Internet | IP, ICMP | Plages, routage, segmentation |
| 2 Liaison | Accès réseau | Ethernet, ARP, Wi-Fi | ARP spoofing, VLAN |
| 1 Physique | Accès réseau | Câbles, ondes | Accès physique, prises réseau |

## Le sous-réseau, à calculer de tête

Le module m'a fait pratiquer le découpage d'adresses jusqu'à ce que ce soit automatique. Le principe : le masque dit combien de bits désignent le réseau, le reste sert aux hôtes.

| CIDR | Masque | Adresses | Hôtes utilisables |
| --- | --- | --- | --- |
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /30 | 255.255.255.252 | 4 | 2 |

**Astuce :** le nombre d'adresses vaut `2^(32 - CIDR)`. On retire 2 pour l'adresse réseau et la diffusion (broadcast). L'outil `ipcalc 10.10.14.0/26` confirme un calcul en une seconde.

## TCP ou UDP : pourquoi ça change le scan

- **TCP** établit une connexion avec la poignée de main `SYN` → `SYN/ACK` → `ACK`. Un scan SYN (`nmap -sS`) s'arrête avant la fin : rapide et discret.
- **UDP** n'a pas de connexion. Un port silencieux peut être ouvert *ou* filtré, d'où des scans UDP lents et ambigus.

C'est exactement pour cette raison qu'on oublie souvent SNMP, DNS ou TFTP : ils sont en UDP.

## Ce que je retiens

- **Toujours savoir sur quel réseau je suis.** `ip a` et `ip route` avant tout scan, pour ne pas sortir du périmètre autorisé.
- **Un port « filtered » est une information :** un pare-feu est là, il protège donc quelque chose.
- **Côté défense :** la segmentation (VLAN, sous-réseaux, règles entre zones) limite ce qu'un attaquant peut atteindre après une première intrusion.

## Pour aller plus loin

- [Module Introduction to Networking](https://academy.hackthebox.com/course/preview/introduction-to-networking)
- [Subnetting Practice](https://subnettingpractice.com/) pour s'entraîner au calcul.
- Ouvrir [Wireshark](https://www.wireshark.org/) pendant un `curl` : voir la poignée de main TCP en vrai vaut toutes les explications.
