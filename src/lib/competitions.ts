import { t, type Locale, type TranslationKey } from "@i18n";
import type { ContentInterestId } from "@lib/wheel";

export type CompetitionGroup = "individual" | "team";

export interface CompetitionConfig {
  readonly id: string;
  readonly group: CompetitionGroup;
  readonly name: string;
  readonly organizer: string;
  readonly placementKey: TranslationKey;
  readonly categoryKey: TranslationKey;
  readonly descriptionKey: TranslationKey;
  readonly interests: readonly ContentInterestId[];
}

export interface Competition {
  readonly id: string;
  readonly group: CompetitionGroup;
  readonly name: string;
  readonly organizer: string;
  readonly placement: string;
  readonly category: string;
  readonly description: string;
}

const COMPETITIONS: readonly CompetitionConfig[] = [
  {
    id: "active-directory-lab",
    group: "individual",
    name: "Active Directory Lab",
    organizer: "Cybersecurity Club · SUP'COM",
    placementKey: "competition.placement.2nd",
    categoryKey: "competition.category.ctf",
    descriptionKey: "competition.description.activeDirectoryLab",
    interests: ["cybersecurity"],
  },
  {
    id: "ml-challenge-2",
    group: "team",
    name: "ML Challenge 2.0",
    organizer: "Orbyx · ENSI",
    placementKey: "competition.placement.1st",
    categoryKey: "competition.category.mlCybersecurity",
    descriptionKey: "competition.description.mlTriage",
    interests: ["cybersecurity", "ai"],
  },
  {
    id: "hack-the-harvest",
    group: "team",
    name: "Hack the Harvest",
    organizer: "CODEX Junior Entreprise",
    placementKey: "competition.placement.6th",
    categoryKey: "competition.category.agriAiHackathon",
    descriptionKey: "competition.description.hackTheHarvest",
    interests: ["cybersecurity"],
  },
];

export function getCompetitions(
  locale: Locale,
  interests: readonly ContentInterestId[],
): readonly Competition[] {
  return COMPETITIONS.filter((competition) =>
    competition.interests.some((interest) => interests.includes(interest)),
  ).map((competition) => ({
    id: competition.id,
    group: competition.group,
    name: competition.name,
    organizer: competition.organizer,
    placement: t(locale, competition.placementKey),
    category: t(locale, competition.categoryKey),
    description: t(locale, competition.descriptionKey),
  }));
}
