import { differenceInCalendarDays, parseISO } from "date-fns";

export type AgingState = "fresh" | "stagnant" | "neglected";

interface AgingInput {
  mtime: string;
  now?: string | Date;
}

function normalizeDate(value: string | Date) {
  return typeof value === "string" ? parseISO(value) : value;
}

export function getAgingState({ mtime, now = new Date() }: AgingInput): AgingState {
  const ageInDays = differenceInCalendarDays(normalizeDate(now), parseISO(mtime));

  if (ageInDays >= 12) {
    return "neglected";
  }

  if (ageInDays >= 6) {
    return "stagnant";
  }

  return "fresh";
}
