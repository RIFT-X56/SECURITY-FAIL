---
title: "HTB Academy : Footprinting"
description: "Module Footprinting terminé : ma méthode d'énumération en 6 couches et une fiche service par service, sans aucune réponse du module."
date: 2026-12-01
platform: "Hack The Box Academy"
difficulty: "Medium"
badge:
  name: "You need to trace before you can hunt"
  image: "/images/badges/htb-footprinting.png"
  url: "https://academy.hackthebox.com/achievement/badge/1d1c0c72-ed50-11f1-8591-0affe7dfeb45"
tags: ["htb-academy", "footprinting", "enumeration", "recon", "nmap"]
---

J'ai terminé le module **Footprinting** de Hack The Box Academy. Il porte sur la phase la plus sous-estimée d'un test d'intrusion : comprendre une cible *avant* d'essayer de l'attaquer. Le badge s'appelle « You need to trace before you can hunt », ce qui résume bien le module.

<div class="note">

**Règle du jeu :** HTB interdit de publier les réponses et solutions de ses modules Academy. Ce writeup présente donc la **méthode** et les **outils** (tous documentés publiquement), jamais les questions, les flags ni le contenu des évaluations finales.

</div>

## Les trois principes de l'énumération

Le module part de trois idées simples que je garde maintenant en tête à chaque cible :

1. **Il y a plus que ce que l'on voit.** Un port ouvert n'est que la porte d'entrée vers un service, une version et une configuration.
2. **Distinguer ce que l'on voit de ce que l'on ne voit pas.** Un port « filtered » est une information : il y a un pare-feu, donc quelque chose à protéger.
3. **Il existe toujours un moyen d'obtenir plus d'informations.** Si une piste est bloquée, c'est l'angle qu'il faut changer, pas l'objectif.

L'erreur classique est de lancer un exploit dès le premier service trouvé. L'énumération, c'est collecter assez d'informations pour que l'attaque devienne *évidente*.

## La méthode en 6 couches

HTB propose une méthodologie statique en couches, comme les murs successifs autour d'une cible. Chaque couche franchie donne accès à la suivante.

| Couche | Ce que je cherche | Exemples d'informations |
| --- | --- | --- |
| 1. Présence Internet | La surface publique de l'organisation | Domaines, sous-domaines, plages IP, ressources cloud |
| 2. Passerelle | Ce qui protège cette surface | Pare-feu, WAF, IDS/IPS, segmentation, VPN |
| 3. Services accessibles | Ce qui répond | Ports, versions, bannières, configuration |
| 4. Processus | Comment les données circulent | Tâches, sources et destinations des échanges |
| 5. Privilèges | Qui a le droit de faire quoi | Comptes, groupes, permissions, restrictions |
| 6. Configuration de l'OS | Le système sous le service | Version de l'OS, correctifs, fichiers de config sensibles |

Les couches 1 et 2 relèvent surtout de la reconnaissance externe, les couches 3 à 6 de l'énumération sur l'hôte. Le module se concentre sur la couche 3.

## Couche 1 : la présence Internet, sans toucher la cible

Avant le moindre paquet vers l'infrastructure, on peut déjà apprendre beaucoup, de façon **passive** :

- **Certificats TLS** : les journaux de Certificate Transparency (par exemple [crt.sh](https://crt.sh/)) listent les sous-domaines pour lesquels un certificat a été émis.
- **Enregistrements DNS** : `MX` (fournisseur de courriel), `TXT` (vérifications SPF, Google, Atlassian, Microsoft… qui trahissent les outils SaaS utilisés), `NS`.
- **Ressources cloud** : buckets S3, blobs Azure ou stockage GCP oubliés, souvent référencés dans le code source des pages.
- **Le personnel** : offres d'emploi et profils publics révèlent les technologies employées.

**Astuce dorking :** les opérateurs de recherche sont un bon point de départ passif. `site:` combiné à `inurl:` ou `filetype:` remonte des documents indexés, et `intext:` combiné au nom d'un fournisseur cloud révèle des liens vers du stockage. La [Google Hacking Database](https://www.exploit-db.com/google-hacking-database) d'Exploit-DB recense des milliers de requêtes classées par catégorie.

## Couche 3 : la fiche service par service

C'est le cœur du module. Pour chaque service : son rôle, les mauvaises configurations qui reviennent, et les outils pour l'interroger.

| Service | Port(s) | Ce qui mérite un coup d'œil | Outils |
| --- | --- | --- | --- |
| FTP | 21/tcp | Connexion anonyme, fichiers lisibles, version vulnérable | `nmap -sC`, `ftp`, `wget -m` |
| SMB | 139, 445/tcp | Session nulle, partages accessibles, utilisateurs | `smbclient -N -L`, `rpcclient`, `enum4linux-ng` |
| NFS | 111, 2049 | Exports visibles par tous, `no_root_squash` | `showmount -e`, `mount -t nfs` |
| DNS | 53 | Transfert de zone (AXFR) autorisé, sous-domaines internes | `dig axfr`, `dig any`, `dnsenum` |
| SMTP | 25, 465, 587/tcp | `VRFY`/`EXPN` actifs, relais ouvert | `telnet`, `smtp-user-enum`, `nmap --script smtp-open-relay` |
| IMAP / POP3 | 143, 993 / 110, 995 | Bannières, identifiants faibles, boîtes lisibles | `curl -k imaps://`, `openssl s_client` |
| SNMP | 161/udp | Communautés par défaut (`public`), tout l'arbre MIB lisible | `snmpwalk`, `onesixtyone`, `braa` |
| MySQL | 3306/tcp | Accès distant, comptes sans mot de passe | `nmap --script mysql*`, `mysql` |
| MSSQL | 1433/tcp | Authentification Windows, comptes `sa` faibles | `impacket-mssqlclient`, `nmap --script ms-sql*` |
| Oracle TNS | 1521/tcp | SID devinables, comptes par défaut | `odat`, `sqlplus` |
| IPMI | 623/udp | Récupération du hachage RAKP sans être authentifié | Metasploit `ipmi_version`, `ipmi_dumphashes` |
| SSH | 22/tcp | Algorithmes faibles, méthodes d'authentification | `ssh-audit`, `ssh -v` |
| Rsync | 873/tcp | Modules partagés sans authentification | `nc`, `rsync --list-only` |
| R-services | 512-514/tcp | Confiance via `.rhosts` / `hosts.equiv` | `rlogin`, `rusers` |
| RDP | 3389/tcp | NLA désactivé, certificat qui révèle le nom d'hôte | `nmap --script rdp*`, `rdp-sec-check` |
| WinRM | 5985, 5986/tcp | Accès à distance avec des identifiants récupérés | `evil-winrm` |
| WMI | 135/tcp + ports dynamiques | Exécution à distance | `impacket-wmiexec` |

**Astuce :** les ports UDP (SNMP, IPMI, DNS) passent facilement sous le radar, car un scan Nmap par défaut ne regarde que TCP. Je lance désormais systématiquement un `nmap -sU --top-ports 50` en parallèle du scan TCP.

## Mon flux de travail après le module

```bash
# 1. Tous les ports TCP, vite, puis on creuse seulement ce qui est ouvert
sudo nmap -p- --min-rate 2000 -oA scans/tcp-all <cible>
sudo nmap -p <ports> -sC -sV -oA scans/tcp-detail <cible>

# 2. UDP en parallèle, sur les ports les plus courants
sudo nmap -sU --top-ports 50 -oA scans/udp-top <cible>

# 3. Pour chaque service : bannière, accès anonyme, puis scripts NSE dédiés
ls /usr/share/nmap/scripts/ | grep -i <service>
```

Je garde tout avec `-oA` : les trois formats (normal, grepable, XML) servent plus tard, pour le rapport ou pour un import dans un autre outil.

## Ce que je retiens

- **La configuration compte plus que la version.** La majorité des points d'entrée du module ne sont pas des CVE, mais des services laissés avec leurs réglages par défaut : accès anonyme, communauté SNMP `public`, transfert de zone ouvert.
- **Une information en débloque une autre.** Un nom d'utilisateur trouvé dans un service ouvre souvent la porte d'un autre. Je prends des notes structurées par hôte et par service pour voir ces liens.
- **Le côté défense est la même liste, à l'envers.** Chaque ligne du tableau ci-dessus est aussi un point de contrôle de durcissement : désactiver l'anonyme, restreindre l'AXFR aux serveurs secondaires, changer les communautés SNMP ou passer en SNMPv3, couper `VRFY`, activer NLA sur RDP.

## Pour aller plus loin

- [Module Footprinting sur HTB Academy](https://academy.hackthebox.com/course/preview/footprinting)
- [Documentation des scripts NSE de Nmap](https://nmap.org/nsedoc/)
- [HackTricks, section Network Services Pentesting](https://book.hacktricks.wiki/) : une fiche par port, idéale en complément de ce tableau.
- Suite logique sur HTB Academy : les modules *Information Gathering – Web Edition* et *Vulnerability Assessment*.
