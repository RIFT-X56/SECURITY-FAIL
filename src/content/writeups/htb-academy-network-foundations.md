---
title: "HTB Academy : Network Foundations"
description: "Ce qui se passe vraiment quand une machine se connecte : DHCP, ARP, DNS, NAT, pare-feu, et les commandes pour l'observer soi-même."
date: 2026-12-01
platform: "Hack The Box Academy"
difficulty: "Fundamental"
badge:
  name: "Solid basis"
  image: "/images/badges/htb-network-foundations.png"
tags: ["htb-academy", "reseau", "dns", "dhcp", "nat"]
---

**Network Foundations** complète [Introduction to Networking](/writeups/htb-academy-intro-networking/). Là où le premier module posait les modèles, celui-ci suit le chemin concret des données : les équipements, l'adressage et les services d'infrastructure qui font fonctionner un réseau sans qu'on y pense.

<div class="note">

**Règle du jeu :** HTB interdit de publier les réponses de ses modules. Ce writeup reformule les notions avec mes mots, jamais les questions ni les réponses.

</div>

## Ce qui se passe quand j'ouvre un site

1. **DHCP** : en arrivant sur le réseau, ma machine reçoit une IP, un masque, une passerelle et un serveur DNS.
2. **DNS** : le nom `exemple.com` est traduit en adresse IP.
3. **ARP** : ma machine cherche l'adresse MAC de la passerelle pour lui remettre le paquet.
4. **NAT** : le routeur remplace mon IP privée par son IP publique avant de sortir sur Internet.
5. **Pare-feu** : à chaque étape, des règles décident de ce qui passe.

## Les équipements et leur couche

| Équipement | Couche | Rôle |
| --- | --- | --- |
| Commutateur (switch) | 2 | Relie les machines d'un même réseau grâce aux adresses MAC |
| Routeur | 3 | Relie des réseaux différents grâce aux adresses IP |
| Pare-feu | 3 à 7 | Filtre le trafic selon des règles |
| Point d'accès | 2 | Fait le pont entre le Wi-Fi et le réseau filaire |

## L'observer soi-même

```bash
ip a                     # mon IP et mon masque (reçus par DHCP)
ip route                 # ma passerelle par défaut
ip neigh                 # la table ARP : IP ↔ MAC des voisins
dig exemple.com          # la résolution DNS, étape par étape
traceroute exemple.com   # chaque routeur traversé jusqu'à la cible
```

Sous Windows : `ipconfig /all`, `arp -a`, `nslookup` et `tracert`.

**Astuce :** les plages privées `10.0.0.0/8`, `172.16.0.0/12` et `192.168.0.0/16` ne sont jamais routées sur Internet. Une de ces adresses dans une réponse HTTP ou un message d'erreur trahit l'architecture interne : c'est une information à noter dans un rapport.

## Pourquoi c'est de la sécurité

Chacun de ces services de confiance est aussi une cible :

- **ARP** n'a pas d'authentification, d'où l'usurpation ARP pour intercepter du trafic sur un réseau local.
- **DHCP** : un faux serveur peut distribuer une fausse passerelle ou un faux DNS.
- **DNS** : un transfert de zone mal restreint révèle tout le plan d'adressage.
- **NAT** n'est pas un pare-feu, même s'il cache les machines internes.

## Ce que je retiens

- **Comprendre le chemin normal** permet de repérer l'anomalie, en attaque comme en défense.
- **Les services d'infrastructure sont des cibles de choix,** car tout le monde leur fait confiance.
- **Côté défense :** DHCP snooping et inspection ARP sur les commutateurs, DNS restreint, segmentation.

## Pour aller plus loin

- [Module Network Foundations](https://academy.hackthebox.com/course/preview/network-foundations)
- [Wireshark](https://www.wireshark.org/) : capturer sa propre connexion au Wi-Fi permet de voir DHCP, ARP et DNS en direct.
- [Cours réseau de Cisco Networking Academy](https://www.netacad.com/) pour approfondir.
