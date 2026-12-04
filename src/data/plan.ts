/**
 * Stappen van de bestelplanner (bron: VP_PLAN).
 * `days` = aantal dagen vóór de feestdatum. Labels staan in i18n (`plSteps`), zelfde volgorde.
 */
export const PLAN_STEPS: readonly { days: number; color: string }[] = [
  { days: -182, color: "#FFD66B" },
  { days: -70, color: "#FFAF95" },
  { days: -56, color: "#9DBBFF" },
  { days: -28, color: "#8FD6A8" },
  { days: -21, color: "#C9B8F5" },
];

/** Voorbeelddatum die de planner bij het eerste bezoek toont. */
export const DEFAULT_EVENT_DATE = "2027-06-12";
