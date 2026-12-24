// Parcours HTB Academy : un badge par module terminé, dans l'ordre de ma page de badges HTB.
// Images recadrées depuis ma page de badges, sans métadonnées, hébergées localement (CSP img-src 'self').
// Pour ajouter un badge : déposer public/images/badges/htb-<slug>.png puis ajouter une ligne ici.
export interface HtbBadge {
  slug: string;
  badge: string;
  module: string;
  verify?: string; // lien public de vérification du badge
  writeup?: string; // id du writeup dans src/content/writeups
}

export const HTB_PROFILE = 'RiftX56';

export const HTB_BADGES: HtbBadge[] = [
  { slug: 'intro-academy', writeup: 'htb-academy-intro-academy', badge: 'Academician', module: 'Introduction to Academy' },
  { slug: 'linux-fundamentals', writeup: 'htb-academy-linux-fundamentals', badge: 'Our favorite seabird', module: 'Linux Fundamentals' },
  { slug: 'bash-scripting', writeup: 'htb-academy-bash-scripting', badge: 'Do things the traditional way', module: 'Introduction to Bash Scripting' },
  { slug: 'intro-networking', writeup: 'htb-academy-intro-networking', badge: 'Everything is connected', module: 'Introduction to Networking' },
  { slug: 'web-requests', writeup: 'htb-academy-web-requests', badge: 'Your request is my demand', module: 'Web Requests' },
  { slug: 'metasploit', writeup: 'htb-academy-metasploit', badge: 'Combine the modules', module: 'Using the Metasploit Framework' },
  { slug: 'windows-fundamentals', writeup: 'htb-academy-windows-fundamentals', badge: 'Crawl, walk, run', module: 'Windows Fundamentals' },
  { slug: 'intro-web-apps', writeup: 'htb-academy-intro-web-apps', badge: 'Developer', module: 'Introduction to Web Applications' },
  {
    slug: 'footprinting',
    badge: 'You need to trace before you can hunt',
    module: 'Footprinting',
    verify: 'https://academy.hackthebox.com/achievement/badge/1d1c0c72-ed50-11f1-8591-0affe7dfeb45',
    writeup: 'htb-academy-footprinting',
  },
  { slug: 'windows-command-line', writeup: 'htb-academy-windows-command-line', badge: 'Look ma, no mouse!', module: 'Introduction to Windows Command Line' },
  { slug: 'intro-infosec', writeup: 'htb-academy-intro-infosec', badge: 'Cyber starter', module: 'Introduction to Information Security' },
  { slug: 'intro-pentest', writeup: 'htb-academy-intro-pentest', badge: 'Infiltration Learner', module: 'Introduction to Penetration Testing' },
  { slug: 'network-foundations', writeup: 'htb-academy-network-foundations', badge: 'Solid basis', module: 'Network Foundations' },
  { slug: 'pentest-nutshell', writeup: 'htb-academy-pentest-nutshell', badge: 'Offensive explorer', module: 'Pentest in a Nutshell' },
];

// Badges « Custom » de HTB : ils récompensent la régularité, pas un module terminé.
export const HTB_STREAKS = [
  { slug: 'unwavering-user', badge: 'Unwavering User', description: 'Première semaine de série atteinte' },
  { slug: 'constant-champion', badge: 'Constant Champion', description: '4 semaines de série d\'affilée' },
];

export const badgeImage = (slug: string) => `/images/badges/htb-${slug}.png`;
