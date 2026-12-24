// Profil affiché sur la page d'accueil (section « whoami »).
// Dépôt PUBLIC : rien ici ne doit permettre de te localiser ou de te joindre en privé
// (pas de nom complet, ville, téléphone, courriel perso, nom d'employeur ou d'école).
// Pour mettre à jour : modifie seulement ce fichier, la page suit.

import { HTB_BADGES, HTB_STREAKS } from './htb-academy';

export const PROFIL = {
  titre: 'Objectif de carrière: Pentester junior · sécurité offensive · bug bounty',
  bio: [
    "Pendant plus de 10 ans, j'ai dirigé des chantiers, puis ma propre entreprise de construction. Issue d'un milieu familial d'entrepreneur mon chemin était d'une évidence froide. Aujourd'hui, je suis mes envies ce que MOI je souhaite! Je me reconvertis en cybersécurité offensive.",
    "Étudiant en cybersécurité, je m'entraîne chaque semaine sur Hack The Box et dans mon home lab, et je construis mes propres outils de reconnaissance pour le bug bounty.",
  ],
  // Mis à jour le : 2026-12-24 (pense à changer la date quand tu modifies les chiffres)
  majLe: '2026-12-24',
  stats: [
    { valeur: 'Skilled', label: 'rang Hack The Box' },
    { valeur: '41', label: 'niveau HTB' },
    { valeur: '12', label: 'machines compromises' },
    { valeur: String(HTB_BADGES.length + HTB_STREAKS.length), label: 'badges Academy' },
    { valeur: '4', label: 'badges CTF' },
    { valeur: '1', label: 'rapport bug bounty soumis' },
  ],
};

// Le fil conducteur : ce que le chantier m'a appris, appliqué au test d'intrusion.
export const CHANTIER_PENTEST = [
  {
    chantier: 'Périmètre de sécurité approuvé par la ville',
    pentest: 'Scope du programme',
    texte: "On ne sort jamais du périmètre autorisé. Mon outil JSL refuse même de sortir des domaines autorisés.",
  },
  {
    chantier: 'Procédures et vérifications',
    pentest: 'Méthodologie',
    texte: 'Reconnaissance, hypothèses, preuve. Une étape à la fois, et tout est documenté.',
  },
  {
    chantier: 'Rapports au client',
    pentest: 'Rapports',
    texte: "Expliquer l'impact et la correction à quelqu'un qui n'est pas du métier.",
  },
  {
    chantier: 'Former les nouveaux employés',
    pentest: 'Writeups',
    texte: "Ce que j'apprends, je le partage ici sous forme de writeups et de labs.",
  },
];

export const COMPETENCES = [
  { groupe: 'Sécurité offensive', items: ['Nmap', 'Burp Suite', 'Wireshark', 'Kali Linux', 'Reconnaissance web', 'Bug bounty'] },
  { groupe: 'Code & automatisation', items: ['Python', 'Playwright', 'Bash', 'SQLite', 'Git', 'curl / wget'] },
  { groupe: 'Systèmes & réseau', items: ['Linux (Debian, Kali)', 'Windows', 'Virtualisation', 'Pare-feu', 'Tunnel SSH', 'LAN / WAN'] },
];

// etat : 'fait' | 'en-cours' | 'objectif'
export const FEUILLE_DE_ROUTE = [
  { quand: 'en cours', quoi: 'Études en cybersécurité', etat: 'en-cours' },
  { quand: '2026', quoi: 'Premier rapport soumis sur YesWeHack (programme public, classé informatif)', etat: 'fait' },
  { quand: 'en cours', quoi: 'Home lab : ajout de DVWA, puis d\'un parc Active Directory / Entra ID', etat: 'en-cours' },
  { quand: '2027', quoi: 'Première certification pratique', etat: 'objectif' },
  { quand: '2027', quoi: 'CTF du HackFest Québec', etat: 'objectif' },
  { quand: 'à venir', quoi: 'Fin des études et stage en entreprise', etat: 'objectif' },
] as const;
