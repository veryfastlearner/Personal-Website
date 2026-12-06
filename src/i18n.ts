export type Locale = "en" | "fr";

export const LOCALES: Locale[] = ["en", "fr"];
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function getLocaleFromPathname(pathname: string): Locale {
  const segment = pathname.split("/")[1];
  return isLocale(segment) ? segment : DEFAULT_LOCALE;
}

export function stripLocalePrefix(pathname: string): string {
  const stripped = pathname.replace(/^\/(en|fr)(?=\/|$)/, "");
  return stripped === "" ? "/" : stripped;
}

export function localizePath(pathname: string, locale: Locale): string {
  const base = stripLocalePrefix(pathname);
  if (locale === DEFAULT_LOCALE) return base;
  return base === "/" ? `/${locale}` : `/${locale}${base}`;
}

const en = {
  "nav.home": "Home",
  "nav.blog": "Blog",
  "nav.work": "Work",
  "nav.projects": "Projects",

  "home.greeting": "Hi, I'm Ben Mim Ahmed",
  "home.title":
    "Engineering Student in ICT | Focused on Offensive Cybersecurity & Penetration Testing",
  "home.summary":
    "ICT engineering student at SUP'COM, specializing in offensive cybersecurity and penetration testing. Developing hands-on security experience in web and network environments through CTF solving, personal projects, and lab environments. Focused on web pentesting, vulnerability analysis, and applying OWASP Top 10 methodologies.",

  "section.latestPosts": "Latest posts",
  "section.workExperience": "Work Experience",
  "section.recentProjects": "Recent projects",
  "section.competitions": "Competitions & Hackathons",
  "section.letsConnect": "Let's Connect",
  "seeAll.posts": "See all posts",
  "seeAll.work": "See all work",
  "seeAll.projects": "See all projects",

  "competition.placement.1st": "1st place",
  "competition.placement.2nd": "2nd place",
  "competition.placement.6th": "6th place",
  "competition.category.mlCybersecurity": "Machine Learning for Cybersecurity",
  "competition.category.ctf": "CTF",
  "competition.category.agriAiHackathon": "AI Hackathon for Agriculture",
  "competition.description.mlTriage":
    "CVE Triage: classify CVE advisories by attack vector, complexity, privileges, impact and weakness family using text and metadata.",
  "competition.description.activeDirectoryLab":
    "Tools used: NetExec, BloodHound and other Active Directory enumeration and analysis tooling.",
  "competition.description.hackTheHarvest":
    "Mainly used computer vision with TensorFlow.js to detect diseases in olive leaves.",

  "connect.blurb":
    "If you want to get in touch with me about something or just to say hi, reach out on social media or send me an email.",

  "page.blog": "Blog",
  "page.work": "Work",
  "page.projects": "Projects",

  "backToTop": "Back to top",
  "backToBlog": "Back to blog",
  "backToProjects": "Back to projects",
  "theme.light": "Light theme",
  "theme.dark": "Dark theme",
  "theme.system": "System theme",
  "rss.label": "RSS feed",
  "demo": "demo",
  "repo": "repo",

  "post.newer": "Newer article",
  "post.older": "Older article",
  "post.navigation": "Article navigation",
  "post.copyCode": "Copy code",
  "post.copied": "Copied",

  "meta.home.title": "Home",
  "meta.home.description":
    "Ben Mim Ahmed — ICT engineering student focused on offensive cybersecurity and penetration testing.",
  "meta.blog.title": "Blog",
  "meta.blog.description":
    "A collection of articles on topics I am passionate about.",
  "meta.work.title": "Work",
  "meta.work.description": "Where I have worked and what I have done.",
  "meta.projects.title": "Projects",
  "meta.projects.description":
    "A collection of my projects, with links to repositories and demos.",

  "interest.home.name": "Home",
  "interest.home.tagline": "Your starting point across all interests.",
  "interest.home.copy":
    "Return to the global homepage to explore all of my work, writing, and experience in one place.",
  "interest.cybersecurity.name": "Cybersecurity",
  "interest.cybersecurity.tagline": "Offensive security, web & network pentesting.",
  "interest.cybersecurity.copy":
    "Web and network penetration testing, CTF writeups, vulnerability analysis, and OWASP methodologies.",
  "interest.dev.name": "Development",
  "interest.dev.tagline": "Software engineering and craft.",
  "interest.dev.copy":
    "Software engineering, full-stack development, web tooling, and automation.",
  "interest.ai.name": "Artificial Intelligence",
  "interest.ai.tagline": "Machine learning and intelligent systems.",
  "interest.ai.copy":
    "AI and machine learning concepts, agentic workflows, LLM providers, and multi-agent systems.",
  "interest.data.name": "Data",
  "interest.data.tagline": "Data engineering and analytics.",
  "interest.data.copy":
    "Data engineering, analytics pipelines, visualization, and data architecture.",
  "interest.physics.name": "Physics",
  "interest.physics.tagline": "The fundamental laws of nature.",
  "interest.physics.copy":
    "Classical mechanics, quantum physics, thermodynamics, and the laws of nature.",
  "section.noPosts": "No articles in this area yet.",
  "section.noProjects": "No projects in this area yet.",
  "section.noWork": "No experience in this area yet.",
  "filter.label": "Filtered by interest:",
  "filter.clear": "Show all",

  "wheel.title": "Choose an interest",
  "wheel.launcher.label": "Interests",
  "wheel.launcher.close": "Close interest wheel",
  "wheel.overlay.eyebrow": "Interest compass",
  "wheel.overlay.title": "Choose your interest",
  "wheel.aria.home": "Home, return to homepage",
  "wheel.aria.title": "Interest wheel",
  "wheel.hub.home": "Home",
  "wheel.portal.home": "00 / Global portfolio",
  "wheel.portal.destination": "Interest",
  "wheel.status.available": "Available",
  "wheel.status.coming": "Coming soon",
  "wheel.explore.home": "Return to Home",
  "wheel.explore.available": "Explore",
  "wheel.explore.coming": "Coming soon",
  "wheel.hint":
    "Select a sector or the center dial to preview, then click to open.",
  "wheel.announce.available": "Portal available.",
  "wheel.announce.coming": "coming soon.",
};

const fr: Record<keyof typeof en, string> = {
  "nav.home": "Accueil",
  "nav.blog": "Blog",
  "nav.work": "Expérience",
  "nav.projects": "Projets",

  "home.greeting": "Bonjour, je suis Ben Mim Ahmed",
  "home.title":
    "Élève Ingénieur en TIC | Orienté Cybersécurité Offensive & Tests d'Intrusion",
  "home.summary":
    "Étudiant ingénieur en TIC à SUP'COM, spécialisé en cybersécurité offensive et tests d'intrusion. Développe une expérience pratique en sécurité Web et réseau à travers la résolution de CTFs, des projets personnels et des environnements de laboratoire. Focalisé sur le pentest Web, l'analyse de vulnérabilités et la mise en application des méthodologies OWASP Top 10.",

  "section.latestPosts": "Derniers articles",
  "section.workExperience": "Expérience",
  "section.recentProjects": "Projets récents",
  "section.competitions": "Compétitions et hackathons",
  "section.letsConnect": "Contact",
  "seeAll.posts": "Voir tous les articles",
  "seeAll.work": "Voir toute l'expérience",
  "seeAll.projects": "Voir tous les projets",

  "competition.placement.1st": "1re place",
  "competition.placement.2nd": "2e place",
  "competition.placement.6th": "6e place",
  "competition.category.mlCybersecurity": "Apprentissage automatique pour la cybersécurité",
  "competition.category.ctf": "CTF",
  "competition.category.agriAiHackathon": "Hackathon IA pour l'agriculture",
  "competition.description.mlTriage":
    "Triage CVE : classer les avis CVE par vecteur d'attaque, complexité, privilèges, impact et famille de faiblesse à partir du texte et des métadonnées.",
  "competition.description.activeDirectoryLab":
    "Outils utilisés : NetExec, BloodHound et autres outils d'énumération et d'analyse Active Directory.",
  "competition.description.hackTheHarvest":
    "Principalement utilisé la vision par ordinateur avec TensorFlow.js pour détecter les maladies sur les feuilles d'olivier.",

  "connect.blurb":
    "Si vous souhaitez me contacter pour quoi que ce soit ou simplement dire bonjour, retrouvez-moi sur les réseaux sociaux ou envoyez-moi un e-mail.",

  "page.blog": "Blog",
  "page.work": "Expérience",
  "page.projects": "Projets",

  "backToTop": "Retour en haut",
  "backToBlog": "Retour au blog",
  "backToProjects": "Retour aux projets",
  "theme.light": "Thème clair",
  "theme.dark": "Thème sombre",
  "theme.system": "Thème système",
  "rss.label": "Flux RSS",
  "demo": "démo",
  "repo": "repo",

  "post.newer": "Article plus récent",
  "post.older": "Article plus ancien",
  "post.navigation": "Navigation entre les articles",
  "post.copyCode": "Copier le code",
  "post.copied": "Copié",

  "meta.home.title": "Accueil",
  "meta.home.description":
    "Ben Mim Ahmed — Élève ingénieur en TIC orienté cybersécurité offensive et tests d'intrusion.",
  "meta.blog.title": "Blog",
  "meta.blog.description":
    "Une collection d'articles sur les sujets qui me passionnent.",
  "meta.work.title": "Expérience",
  "meta.work.description": "Où j'ai travaillé et ce que j'ai fait.",
  "meta.projects.title": "Projets",
  "meta.projects.description":
    "Une collection de mes projets, avec liens vers les dépôts et démos.",

  "interest.home.name": "Accueil",
  "interest.home.tagline": "Votre point de départ entre tous les intérêts.",
  "interest.home.copy":
    "Retournez à la page d'accueil pour découvrir l'ensemble de mes projets, articles et expériences au même endroit.",
  "interest.cybersecurity.name": "Cybersécurité",
  "interest.cybersecurity.tagline": "Sécurité offensive, pentest Web et réseau.",
  "interest.cybersecurity.copy":
    "Tests d'intrusion Web et réseau, write-ups CTF, analyse de vulnérabilités et méthodologies OWASP.",
  "interest.dev.name": "Développement",
  "interest.dev.tagline": "Génie logiciel et savoir-faire.",
  "interest.dev.copy":
    "Génie logiciel, développement full stack, outillage Web et automatisation.",
  "interest.ai.name": "Intelligence artificielle",
  "interest.ai.tagline": "Apprentissage automatique et systèmes intelligents.",
  "interest.ai.copy":
    "Concepts d'IA et d'apprentissage automatique, flux agentiques, fournisseurs de LLM et systèmes multi-agents.",
  "interest.data.name": "Données",
  "interest.data.tagline": "Ingénierie des données et analytique.",
  "interest.data.copy":
    "Ingénierie des données, pipelines analytiques, visualisation et architecture des données.",
  "interest.physics.name": "Physique",
  "interest.physics.tagline": "Les lois fondamentales de la nature.",
  "interest.physics.copy":
    "Mécanique classique, physique quantique, thermodynamique et lois de la nature.",
  "section.noPosts": "Aucun article dans ce domaine pour le moment.",
  "section.noProjects": "Aucun projet dans ce domaine pour le moment.",
  "section.noWork": "Aucune expérience dans ce domaine pour le moment.",
  "filter.label": "Filtré par intérêt :",
  "filter.clear": "Tout afficher",

  "wheel.title": "Choisir un intérêt",
  "wheel.launcher.label": "Intérêts",
  "wheel.launcher.close": "Fermer la roue des intérêts",
  "wheel.overlay.eyebrow": "Boussole des intérêts",
  "wheel.overlay.title": "Choisissez votre intérêt",
  "wheel.aria.home": "Accueil, retour à la page d'accueil",
  "wheel.aria.title": "Roue des intérêts",
  "wheel.hub.home": "Accueil",
  "wheel.portal.home": "00 / Portail global",
  "wheel.portal.destination": "Intérêt",
  "wheel.status.available": "Disponible",
  "wheel.status.coming": "Bientôt disponible",
  "wheel.explore.home": "Retour à l'accueil",
  "wheel.explore.available": "Explorer",
  "wheel.explore.coming": "Bientôt disponible",
  "wheel.hint":
    "Sélectionnez un secteur ou le cadran central pour prévisualiser, puis cliquez pour ouvrir.",
  "wheel.announce.available": "Portail disponible.",
  "wheel.announce.coming": "bientôt disponible.",
};

const dictionaries = { en, fr } as const;

export type TranslationKey = keyof typeof en;

export function t(locale: Locale, key: TranslationKey): string {
  return dictionaries[locale][key];
}
