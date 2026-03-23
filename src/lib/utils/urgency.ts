import { differenceInCalendarDays, parseISO } from "date-fns";

export type UrgencyState = "none" | "level1" | "level2" | "level3" | "past";

interface UrgencyInput {
  deadline?: string | null;
  now?: string | Date;
}

function normalizeDate(value: string | Date) {
  return typeof value === "string" ? parseISO(value) : value;
}

export function getUrgencyState({
  deadline,
  now = new Date(),
}: UrgencyInput): UrgencyState {
  if (!deadline) {
    return "none";
  }

  const deadlineDate = parseISO(deadline);
  const nowDate = normalizeDate(now);

  if (deadlineDate.getTime() < nowDate.getTime()) {
    return "past";
  }

  const daysUntilDeadline = differenceInCalendarDays(
    deadlineDate,
    nowDate,
  );

  if (daysUntilDeadline <= 1) {
    return "level3";
  }

  if (daysUntilDeadline === 2) {
    return "level2";
  }

  if (daysUntilDeadline === 3) {
    return "level1";
  }

  return "none";
}
