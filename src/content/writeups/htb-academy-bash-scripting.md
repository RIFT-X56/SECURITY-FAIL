---
title: "HTB Academy : Introduction to Bash Scripting"
description: "Automatiser ce que je fais à la main : structure d'un script, arguments, conditions, boucles, fonctions et débogage, avec un mini outil de recon en exemple."
date: 2026-12-01
platform: "Hack The Box Academy"
difficulty: "Easy"
badge:
  name: "Do things the traditional way"
  image: "/images/badges/htb-bash-scripting.png"
tags: ["htb-academy", "bash", "automatisation", "scripting"]
---

Après Linux Fundamentals, l'étape logique : arrêter de taper dix fois la même commande. **Introduction to Bash Scripting** apprend à écrire des scripts propres, en construisant au fil du module un petit outil qui part d'un domaine pour en tirer des adresses IP.

<div class="note">

**Règle du jeu :** HTB interdit de publier les réponses de ses modules. Le script ci-dessous est un exemple à moi, pas la solution du module.

</div>

## Les briques d'un script

| Notion | Syntaxe | À retenir |
| --- | --- | --- |
| Shebang | `#!/usr/bin/env bash` | Première ligne, choisit l'interpréteur |
| Arguments | `$1`, `$#`, `$@` | Le premier argument, leur nombre, tous |
| Conditions | `if [[ -z "$1" ]]; then … fi` | `-z` vide, `-f` fichier, `-eq` égal (nombres) |
| Boucles | `for`, `while`, `until` | `while read -r ligne` pour lire un fichier |
| Choix | `case "$opt" in … esac` | Plus lisible qu'une pile de `if` |
| Fonctions | `nom() { … }` | Un rôle par fonction, `local` pour les variables |
| Code retour | `$?` | `0` = succès, tout le reste = erreur |

## Un exemple : de la liste de sous-domaines aux IP

```bash
#!/usr/bin/env bash
# resolve.sh : résout une liste de sous-domaines et garde les IP uniques
set -euo pipefail

usage() { echo "Usage : $0 <fichier_sous_domaines>" >&2; exit 1; }
[[ $# -eq 1 && -f "$1" ]] || usage

resolve() {
  local host="$1"
  dig +short A "$host" | grep -E '^[0-9.]+$' || true
}

while read -r host; do
  [[ -z "$host" ]] && continue
  resolve "$host"
done < "$1" | sort -u
```

**Astuce :** `set -euo pipefail` arrête le script à la première erreur, refuse les variables non définies et fait échouer un pipeline si une seule de ses commandes échoue. C'est la ligne qui évite les scripts qui « marchent » en silence avec de mauvais résultats.

## Déboguer sans s'arracher les cheveux

```bash
bash -x ./resolve.sh subs.txt   # affiche chaque commande avant de l'exécuter
bash -n ./resolve.sh            # vérifie la syntaxe sans rien lancer
```

Pour aller encore plus loin, [ShellCheck](https://www.shellcheck.net/) relit un script et signale les pièges classiques, comme les variables sans guillemets.

## Ce que je retiens

- **Toujours mettre les variables entre guillemets :** `"$var"`. Un nom de fichier avec un espace suffit à casser un script.
- **Valider les entrées au début.** Un message d'usage clair vaut mieux qu'un comportement imprévu.
- **Automatiser seulement ce que je comprends.** Un script répète une méthode, il ne la remplace pas.

## Pour aller plus loin

- [Module Introduction to Bash Scripting](https://academy.hackthebox.com/course/preview/introduction-to-bash-scripting)
- [ShellCheck](https://www.shellcheck.net/) pour analyser ses scripts.
- [Bash Guide de Greg Wooledge](https://mywiki.wooledge.org/BashGuide), la référence pour écrire du Bash robuste.
