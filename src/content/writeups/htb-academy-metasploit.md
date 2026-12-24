---
title: "HTB Academy : Using the Metasploit Framework"
description: "Metasploit comme outil de travail et non comme bouton magique : modules, payloads, base de données, sessions et Meterpreter, avec ce que la défense peut voir."
date: 2026-12-24
platform: "Hack The Box Academy"
difficulty: "Easy"
badge:
  name: "Combine the modules"
  image: "/images/badges/htb-metasploit.png"
tags: ["htb-academy", "metasploit", "exploitation", "meterpreter", "pentest"]
---

Metasploit rassemble des exploits, des payloads et des outils de post-exploitation derrière une même console. **Using the Metasploit Framework** en fait le tour : modules, cibles, payloads, encodeurs, base de données, sessions, Meterpreter et MSFVenom. L'enjeu est de comprendre ce que chaque pièce fait avant d'appuyer sur Entrée.

<div class="note">

**Règle du jeu :** HTB interdit de publier les réponses de ses modules. Ce writeup décrit l'outil et la méthode, sans rien des cibles, des questions ni des réponses. Ces commandes ne s'utilisent que sur un lab ou un périmètre autorisé par écrit.

</div>

## Les pièces du puzzle

| Type de module | Rôle |
| --- | --- |
| `auxiliary` | Scanner, énumérer, tester, sans livrer de payload |
| `exploit` | Déclencher une vulnérabilité pour exécuter un payload |
| `payload` | Le code exécuté sur la cible une fois la faille déclenchée |
| `encoder` | Transformer un payload, par exemple pour éviter des octets interdits |
| `post` | Agir depuis une session déjà ouverte |

Le nom du badge, « Combine the modules », résume l'idée : un scanner `auxiliary` alimente un `exploit`, qui ouvre une session, qui sert de point de départ à un module `post`.

## Garder une trace dès le départ

```bash
sudo msfdb init      # crée la base de données (Kali)
msfconsole -q
```

```text
workspace -a lab-01
db_nmap -sV <cible>
hosts
services -p 445
spool /home/kali/lab-01/msf.log
```

Un `workspace` par mission évite de mélanger les résultats. `spool` enregistre la sortie de la console, ce qui servira au rapport.

## Du service à l'exploit

```text
search type:exploit platform:windows <produit>
use <numéro ou chemin du module>
info
show missing
set RHOSTS <cible>
set LHOST tun0
check
run
```

1. **Lire `info`** : versions touchées, fiabilité, effets possibles sur la cible et références CVE.
2. **Lancer `check` quand le module le propose.** Il estime si la cible est vulnérable, avec des faux positifs et des faux négatifs possibles.
3. **Choisir la cible et le payload** (`show targets`, `show payloads`) au lieu d'accepter les valeurs par défaut.

Un exploit peut faire tomber un service. En mission, ce risque se discute avec le client avant le lancement.

## Lire le nom d'un payload

| Payload | Type | Fonctionnement |
| --- | --- | --- |
| `windows/x64/meterpreter/reverse_tcp` | En étapes (*staged*) | Un petit *stager* se connecte, puis télécharge le reste |
| `windows/x64/meterpreter_reverse_tcp` | Autonome (*stageless*) | Tout est envoyé d'un coup, le fichier est plus gros |

Une barre oblique ou un tiret bas change tout. Si l'écouteur `multi/handler` n'est pas réglé sur exactement le même payload que celui exécuté sur la cible, la session échoue.

**Astuce :** les encodeurs servent d'abord à éliminer les octets interdits, comme `\x00`. Ils ne rendent pas un payload invisible aux antivirus actuels.

## Sessions et jobs

```text
run -j            # lancer en arrière-plan
jobs -l           # tâches en cours
sessions -l       # sessions ouvertes
sessions -i 1     # reprendre la session 1
background        # la remettre en arrière-plan
```

Depuis une session, un module `post` se lance avec `set SESSION 1`. Par exemple, `post/multi/recon/local_exploit_suggester` propose des pistes d'élévation de privilèges, à vérifier une par une.

## Ce que la défense peut voir

Meterpreter s'exécute en mémoire et chiffre ses échanges depuis Metasploit 6, mais ses actions laissent des indices.

| Action | Technique ATT&CK | Piste de détection |
| --- | --- | --- |
| `migrate` vers un autre processus | [T1055](https://attack.mitre.org/techniques/T1055/) Process Injection | Sysmon 8 et 10 |
| `hashdump` | [T1003.002](https://attack.mitre.org/techniques/T1003/002/) Security Account Manager | Alerte EDR, accès à la base SAM |
| `load kiwi` puis lecture de LSASS | [T1003.001](https://attack.mitre.org/techniques/T1003/001/) LSASS Memory | Sysmon 10 visant `lsass.exe` |

Le port d'écoute par défaut, 4444, est un signal bien connu. Une connexion sortante inhabituelle, lancée par un processus qui ne parle jamais au réseau, en est un meilleur.

## À retenir

- **L'énumération passe avant Metasploit.** Sans version précise, `search` ne donne qu'une liste d'essais au hasard, d'où l'intérêt de la méthode [Footprinting](/writeups/htb-academy-footprinting/).
- **Un exploit qui échoue n'est pas une preuve de sécurité.** Mauvaise cible, mauvais payload ou pare-feu en sortie donnent le même résultat.
- **Côté défense :** appliquer les correctifs, filtrer le trafic sortant, activer la protection LSA et surveiller les accès à LSASS.

## Pour aller plus loin

- [Module Using the Metasploit Framework](https://academy.hackthebox.com/course/preview/using-the-metasploit-framework)
- [Documentation officielle de Metasploit](https://docs.metasploit.com/)
- [Metasploit Unleashed](https://www.offsec.com/metasploit-unleashed/), le cours gratuit d'OffSec
