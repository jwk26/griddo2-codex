import type { CalendarScheduledItem } from "../../../hooks/use-calendar-data";

interface DayColumnProps {
  day: string;
  items: CalendarScheduledItem[];
}

export function DayColumn({ day, items }: DayColumnProps) {
  if (items.length > 1) {
    return <section data-testid="day-column-compact">{day}</section>;
  }

  return <section data-testid="day-column-standard">{day}</section>;
}
