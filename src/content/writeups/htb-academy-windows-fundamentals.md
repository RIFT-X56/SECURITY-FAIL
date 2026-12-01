---
title: "HTB Academy : Windows Fundamentals"
description: "Windows vu par un pentesteur : système de fichiers et permissions NTFS, services, PowerShell, WMI, SID et UAC, avec les commandes pour s'y retrouver."
date: 2026-12-01
platform: "Hack The Box Academy"
difficulty: "Fundamental"
badge:
  name: "Crawl, walk, run"
  image: "/images/badges/htb-windows-fundamentals.png"
tags: ["htb-academy", "windows", "powershell", "ntfs"]
---

Windows domine les postes de travail et les réseaux d'entreprise. **Windows Fundamentals** couvre la structure du système, NTFS et ses permissions, les partages, les services et processus, CMD et PowerShell, WMI, la MMC, WSL et les mécanismes de sécurité : SID, registre, UAC, Defender et stratégies de groupe.

<div class="note">

**Règle du jeu :** HTB interdit de publier les réponses de ses modules. Ce writeup présente la méthode et les commandes, jamais les questions ni les réponses.

</div>

## Se connecter à la cible

Les cibles du module sont accessibles en RDP. Depuis une machine Linux :

```bash
xfreerdp /v:<cible> /u:<utilisateur> /p:'<motdepasse>' /dynamic-resolution
```

## Se repérer, version Windows

```powershell
whoami /all                      # utilisateur, groupes, privilèges et SID
systeminfo                       # OS, version, correctifs installés
Get-LocalUser; Get-LocalGroup    # comptes et groupes locaux
Get-Service | Where-Object Status -eq Running
Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version
net share                        # partages exposés par la machine
```

`Get-CimInstance` interroge WMI, la même interface qu'utilisent les administrateurs et les outils d'attaque pour gérer une machine à distance.

## Les permissions NTFS

| Droit | Ce qu'il permet |
| --- | --- |
| Full Control | Tout, y compris changer les permissions |
| Modify | Lire, écrire, supprimer |
| Read & Execute | Lire et lancer des programmes |
| Write | Créer et modifier des fichiers |

```powershell
icacls "C:\Program Files\MonAppli"
```

**Astuce :** un dossier de service où le groupe `Users` ou `Everyone` a le droit `(M)` ou `(F)` est une piste d'élévation de privilèges classique. Il suffit de remplacer l'exécutable, et il sera relancé avec les droits du service.

## Les briques de sécurité à connaître

- **SID** : l'identifiant unique de chaque compte ou groupe. `S-1-5-18` est SYSTEM, et un RID `500` désigne l'administrateur intégré.
- **UAC** : même un administrateur travaille avec un jeton limité jusqu'à la demande d'élévation.
- **Registre** : `HKLM` pour la machine, `HKCU` pour l'utilisateur. On y trouve les programmes lancés au démarrage, et parfois des identifiants.
- **Execution Policy** : elle limite les scripts PowerShell, mais Microsoft précise que ce n'est pas une frontière de sécurité.

## Ce que je retiens

- **PowerShell renvoie des objets, pas du texte.** `Select-Object`, `Where-Object` et `Sort-Object` remplacent `grep` et `cut`.
- **Les services sont une surface d'attaque :** chemins sans guillemets, binaires modifiables, comptes trop privilégiés.
- **Côté défense :** droits minimaux sur les dossiers de programmes, UAC actif, journalisation PowerShell activée. Je vérifie ces points sur mon propre PC.

## Pour aller plus loin

- [Module Windows Fundamentals](https://academy.hackthebox.com/course/preview/windows-fundamentals)
- [Documentation PowerShell de Microsoft](https://learn.microsoft.com/fr-fr/powershell/)
- [LOLBAS](https://lolbas-project.github.io/), l'équivalent de GTFOBins pour les binaires Windows.
