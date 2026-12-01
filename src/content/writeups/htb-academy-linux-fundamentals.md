---
title: "HTB Academy : Linux Fundamentals"
description: "Les bases de Linux vues côté pentest : se repérer, filtrer des données, comprendre les permissions et repérer ce qui peut mener à une élévation de privilèges."
date: 2026-12-01
platform: "Hack The Box Academy"
difficulty: "Fundamental"
badge:
  name: "Our favorite seabird"
  image: "/images/badges/htb-linux-fundamentals.png"
tags: ["htb-academy", "linux", "shell", "permissions"]
---

La majorité des serveurs que l'on rencontre en pentest tournent sous Linux, et la plupart des outils offensifs aussi. **Linux Fundamentals** couvre le système de bout en bout : structure, shell, fichiers, utilisateurs, services, réseau et journaux.

<div class="note">

**Règle du jeu :** HTB interdit de publier les réponses de ses modules. Ce writeup présente la méthode et les commandes (documentées publiquement), jamais les questions ni les réponses.

</div>

## Se repérer sur une machine inconnue

Ce sont les premières commandes que je tape en arrivant sur un système, avant toute autre chose :

```bash
whoami; id                 # qui suis-je, quels groupes
hostname; uname -a         # nom de la machine, noyau
cat /etc/os-release        # distribution et version
ip a; ss -tulpn            # interfaces, ports en écoute
ps aux                     # processus en cours
sudo -l                    # ce que j'ai le droit de lancer en root
```

## Le système de fichiers à connaître par cœur

| Répertoire | Pourquoi il intéresse un pentesteur |
| --- | --- |
| `/etc` | Configurations : `passwd`, `shadow`, `sudoers`, services |
| `/home`, `/root` | Fichiers des utilisateurs, historiques, clés SSH |
| `/var/log` | Journaux : traces d'activité, parfois des identifiants |
| `/tmp`, `/dev/shm` | Inscriptibles par tous : utiles pour déposer un outil |
| `/opt`, `/usr/local` | Logiciels installés à la main, souvent moins à jour |

## Filtrer : la vraie force du shell

Le module passe beaucoup de temps sur les filtres. C'est ce qui transforme une sortie illisible en information utile.

```bash
# Comptes avec un vrai shell de connexion
grep -v "nologin\|false" /etc/passwd | cut -d: -f1,7

# Fichiers de configuration qui contiennent le mot "password"
grep -rIl "password" /etc 2>/dev/null

# Les 5 processus qui consomment le plus de mémoire
ps aux --sort=-%mem | head -n 6
```

**Astuce :** `2>/dev/null` masque les erreurs « Permission denied » et ne garde que les résultats.

## Les permissions, côté attaque et côté défense

Les droits `rwx` pour propriétaire, groupe et autres sont la base. Le module insiste sur les bits spéciaux, parce qu'ils sont une source classique d'élévation de privilèges :

- **SUID** (`s` sur l'exécution du propriétaire) : le programme tourne avec les droits de son propriétaire, souvent root.
- **SGID** : même principe avec le groupe.
- **Sticky bit** (`t`, sur `/tmp`) : seul le propriétaire d'un fichier peut le supprimer.

```bash
# Lister les binaires SUID du système
find / -perm -4000 -type f 2>/dev/null
```

Chaque binaire inattendu de cette liste se vérifie sur [GTFOBins](https://gtfobins.github.io/), qui recense les binaires détournables.

## Ce que je retiens

- **Lire avant d'agir.** `man`, `--help` et `apropos` répondent à presque tout, même sans Internet.
- **Une sortie se filtre.** `grep`, `cut`, `sort`, `uniq`, `awk` et `sed` font gagner un temps énorme.
- **Côté défense :** moins de SUID, des droits minimaux et des journaux surveillés. La même checklist sert à durcir mon propre VPS.

## Pour aller plus loin

- [Module Linux Fundamentals](https://academy.hackthebox.com/course/preview/linux-fundamentals)
- [OverTheWire Bandit](https://overthewire.org/wargames/bandit/) pour pratiquer le shell en jouant.
- [explainshell.com](https://explainshell.com/) décortique n'importe quelle commande, option par option.
