import { localizePath, t, type Locale, type TranslationKey } from "@i18n";

export const INTEREST_IDS = [
  "home",
  "cybersecurity",
  "dev",
  "ai",
  "data",
  "physics",
] as const;

export type InterestId = (typeof INTEREST_IDS)[number];
export type WheelDestinationId = InterestId;

export const CONTENT_INTEREST_IDS = [
  "cybersecurity",
  "dev",
  "ai",
  "data",
  "physics",
] as const;

export type ContentInterestId = (typeof CONTENT_INTEREST_IDS)[number];

export interface InterestConfig {
  readonly id: InterestId;
  readonly route: string;
  readonly color: string;
  readonly available: boolean;
  readonly nameKey: TranslationKey;
  readonly taglineKey: TranslationKey;
  readonly copyKey: TranslationKey;
  readonly skills: Readonly<Record<Locale, readonly string[]>>;
}

export interface WheelDestination {
  readonly id: InterestId;
  readonly name: string;
  readonly tagline: string;
  readonly copy: string;
  readonly route: string;
  readonly available: boolean;
  readonly color: string;
  readonly abbrev: string;
}

export interface WheelSegment {
  readonly destination: WheelDestination;
  readonly path: string;
  readonly labelX: number;
  readonly labelY: number;
  readonly midAngle: number;
}

const HOME_INTEREST: InterestConfig = {
  id: "home",
  route: "/",
  color: "#d4a96a",
  available: true,
  nameKey: "interest.home.name",
  taglineKey: "interest.home.tagline",
  copyKey: "interest.home.copy",
  skills: { en: [], fr: [] },
};

const INTERESTS: readonly InterestConfig[] = [
  {
    id: "cybersecurity",
    route: "/cybersecurity",
    color: "#c0392b",
    available: true,
    nameKey: "interest.cybersecurity.name",
    taglineKey: "interest.cybersecurity.tagline",
    copyKey: "interest.cybersecurity.copy",
    skills: {
      en: [
        "Web & network penetration testing",
        "OWASP Top 10",
        "CTF challenges & writeups",
        "SIEM, SOAR & Splunk SPL",
        "Threat intelligence & hunting",
      ],
      fr: [
        "Tests d'intrusion Web et réseau",
        "OWASP Top 10",
        "Défis et write-ups CTF",
        "SIEM, SOAR et Splunk SPL",
        "Renseignement et chasse aux menaces",
      ],
    },
  },
  {
    id: "dev",
    route: "/dev",
    color: "#1a7a4c",
    available: true,
    nameKey: "interest.dev.name",
    taglineKey: "interest.dev.tagline",
    copyKey: "interest.dev.copy",
    skills: {
      en: [
        "Full-stack development",
        "TypeScript",
        "Astro & Tailwind CSS",
        "Web tooling & automation",
      ],
      fr: [
        "Développement full stack",
        "TypeScript",
        "Astro et Tailwind CSS",
        "Outillage Web et automatisation",
      ],
    },
  },
  {
    id: "ai",
    route: "/ai",
    color: "#c2410c",
    available: true,
    nameKey: "interest.ai.name",
    taglineKey: "interest.ai.tagline",
    copyKey: "interest.ai.copy",
    skills: {
      en: [
        "Agentic workflows",
        "MCP & A2A protocols",
        "LangChain, AutoGen & CrewAI",
        "LLM providers & models",
        "Multi-agent systems",
      ],
      fr: [
        "Flux de travail agentiques",
        "Protocoles MCP et A2A",
        "LangChain, AutoGen et CrewAI",
        "Fournisseurs et modèles LLM",
        "Systèmes multi-agents",
      ],
    },
  },
  {
    id: "data",
    route: "/data",
    color: "#6c5ce7",
    available: true,
    nameKey: "interest.data.name",
    taglineKey: "interest.data.tagline",
    copyKey: "interest.data.copy",
    skills: { en: [], fr: [] },
  },
  {
    id: "physics",
    route: "/physics",
    color: "#00b894",
    available: true,
    nameKey: "interest.physics.name",
    taglineKey: "interest.physics.tagline",
    copyKey: "interest.physics.copy",
    skills: { en: [], fr: [] },
  },
];

export function isInterestId(value: string | null | undefined): value is InterestId {
  return Boolean(value && (INTEREST_IDS as readonly string[]).includes(value));
}

export function isContentInterestId(
  value: string | null | undefined,
): value is ContentInterestId {
  return Boolean(value && (CONTENT_INTEREST_IDS as readonly string[]).includes(value));
}

export function getInterestConfig(id: InterestId): InterestConfig {
  return INTERESTS.find((interest) => interest.id === id) ?? HOME_INTEREST;
}

export function getInterestRoute(id: InterestId, locale: Locale): string {
  return localizePath(getInterestConfig(id).route, locale);
}

export function getWheelDestination(id: InterestId, locale: Locale): WheelDestination {
  const config = getInterestConfig(id);
  return {
    id: config.id,
    name: t(locale, config.nameKey),
    tagline: t(locale, config.taglineKey),
    copy: t(locale, config.copyKey),
    route: localizePath(config.route, locale),
    available: config.available,
    color: config.color,
    abbrev: INTEREST_ABBREV[id],
  };
}

const INTEREST_ABBREV: Readonly<Record<InterestId, string>> = {
  home: "Home",
  cybersecurity: "Cyber",
  dev: "Dev",
  ai: "AI",
  data: "Data",
  physics: "Phys",
};

export function getWheelDestinations(locale: Locale): readonly WheelDestination[] {
  return INTERESTS.map((interest) => getWheelDestination(interest.id, locale));
}

export function getHomeWheelDestination(locale: Locale): WheelDestination {
  return getWheelDestination("home", locale);
}

export function getInterestSkills(
  id: ContentInterestId,
  locale: Locale,
): readonly string[] {
  return getInterestConfig(id).skills[locale];
}

export const HOME_DESTINATION: WheelDestination = getWheelDestination("home", "en");
export const DESTINATION_WHEEL_DESTINATIONS: readonly WheelDestination[] =
  getWheelDestinations("en");
