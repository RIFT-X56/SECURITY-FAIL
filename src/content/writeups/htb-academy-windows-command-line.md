---
title: "HTB Academy : Introduction to Windows Command Line"
description: "Administrer et examiner Windows sans souris : CMD et PowerShell côte à côte, services, tâches planifiées, registre et journaux, avec les traces laissées côté défense."
date: 2026-12-24
platform: "Hack The Box Academy"
difficulty: "Easy"
badge:
  name: "Look ma, no mouse!"
  image: "/images/badges/htb-windows-command-line.png"
tags: ["htb-academy", "windows", "cmd", "powershell", "journaux"]
---

Un accès obtenu pendant un test d'intrusion n'offre presque jamais de bureau graphique : il faut savoir se débrouiller avec une invite de commandes. **Introduction to Windows Command Line** prolonge [Windows Fundamentals](/writeups/htb-academy-windows-fundamentals/) dans ce sens, avec CMD, PowerShell, les services, les tâches planifiées, le registre et les journaux d'événements.

<div class="note">

**Règle du jeu :** HTB interdit de publier les réponses de ses modules. Ce writeup présente des commandes documentées publiquement, jamais les questions, les cibles ni les réponses.

</div>

## CMD ou PowerShell ?

| Critère | CMD | PowerShell |
| --- | --- | --- |
| Ce qui circule dans le pipe | Du texte | Des objets .NET |
| Aide intégrée | `help`, `commande /?` | `Get-Help`, `Get-Command`, `Get-Member` |
| Automatisation | Scripts batch, limités | Langage complet et modules |
| Journalisation dédiée | Aucune, seulement la création de processus | Blocs de script, modules, transcription |

PowerShell est plus confortable, mais il laisse davantage de traces. CMD reste utile sur les machines anciennes ou restreintes.

## Trouver la bonne commande sans Internet

```powershell
Get-Command -Noun *Service*          # quelles commandes parlent de services ?
Get-Help Get-Service -Examples       # des exemples d'utilisation
Get-Service | Get-Member             # quelles propriétés peut-on filtrer ?
```

Ces trois réflexes remplacent une bonne partie de la mémorisation.

## La même question dans les deux langages

| Je veux savoir… | CMD | PowerShell |
| --- | --- | --- |
| Qui suis-je, avec quels droits ? | `whoami /all` | `whoami /all` |
| Sur quel système ? | `systeminfo` | `Get-ComputerInfo` |
| Quels comptes locaux ? | `net user` | `Get-LocalUser` |
| Qui est administrateur ? | `net localgroup Administrators` | `Get-LocalGroupMember Administrators` |
| Quels ports écoutent ? | `netstat -ano` | `Get-NetTCPConnection -State Listen` |
| Quels services ? | `sc query` | `Get-Service` |
| Quelles tâches planifiées ? | `schtasks /query /fo LIST /v` | `Get-ScheduledTask` |

Sur un Windows en français, le groupe s'appelle `Administrateurs`. Son SID, `S-1-5-32-544`, ne change jamais : `Get-LocalGroupMember -SID S-1-5-32-544` fonctionne dans toutes les langues.

## Chercher dans les fichiers

```batch
where /r C:\Users *.config
findstr /s /i /m "password" C:\Users\*.txt
```

```powershell
Get-ChildItem C:\Users -Recurse -File -Include *.txt,*.config -ErrorAction SilentlyContinue |
  Select-String -Pattern 'password' -List | Select-Object Path
```

**Astuce :** dans Windows PowerShell 5.1, certains noms sont des alias. `sc` y désigne `Set-Content`, `where` désigne `Where-Object` et `curl` désigne `Invoke-WebRequest`. Écrire `sc.exe`, `where.exe` et `curl.exe` lance le vrai programme. Un `sc query` tapé trop vite n'interroge pas les services : PowerShell demande quoi écrire dans un fichier nommé `query`.

## Services, tâches et registre

```powershell
sc.exe qc <service>                                    # exécutable et compte utilisés
Get-CimInstance Win32_Service | Select-Object Name, StartName, PathName
Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Run'
```

Un administrateur s'en sert pour comprendre ce qui démarre avec la machine. Un attaquant regarde aux mêmes endroits pour persister ou élever ses privilèges.

## Lire les journaux

```powershell
# Dans une console élevée : les 20 derniers échecs de connexion
Get-WinEvent -FilterHashtable @{ LogName = 'Security'; Id = 4625 } -MaxEvents 20
```

| Technique ATT&CK | Trace à chercher |
| --- | --- |
| [T1059.001](https://attack.mitre.org/techniques/T1059/001/) PowerShell | 4104, journal PowerShell/Operational |
| [T1059.003](https://attack.mitre.org/techniques/T1059/003/) Windows Command Shell | 4688, journal Security |
| [T1053.005](https://attack.mitre.org/techniques/T1053/005/) Scheduled Task | 4698, journal Security |
| [T1543.003](https://attack.mitre.org/techniques/T1543/003/) Windows Service | 7045, journal System |

Tout n'est pas journalisé par défaut. Le 4104 complet demande d'activer la journalisation des blocs de script. Les événements 4688 et 4698 dépendent de la stratégie d'audit, et la ligne de commande n'apparaît dans le 4688 que si une option dédiée est activée.

## À retenir

- **PowerShell filtre des propriétés, pas des colonnes de texte.** `Get-Member` indique lesquelles existent.
- **Les outils d'administration sont aussi des outils d'attaque.** Le contexte fait la différence : qui lance la commande, d'où et à quelle heure.
- **Côté défense :** activer la journalisation des blocs de script et l'audit de création de processus avec la ligne de commande, puis envoyer les journaux hors de la machine.

## Pour aller plus loin

- [Module Introduction to Windows Command Line](https://academy.hackthebox.com/course/preview/introduction-to-windows-command-line)
- [Référence des commandes Windows](https://learn.microsoft.com/fr-fr/windows-server/administration/windows-commands/windows-commands) de Microsoft
- [Journalisation de PowerShell](https://learn.microsoft.com/fr-fr/powershell/module/microsoft.powershell.core/about/about_logging?view=powershell-5.1), documentation Microsoft
