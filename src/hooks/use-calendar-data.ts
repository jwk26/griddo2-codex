export interface CalendarNodeItem {
  id: string;
  title: string;
}

export interface CalendarScheduledItem {
  id: string;
  title: string;
  time?: string;
}

const WEEK_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export function useCalendarData() {
  return {
    nodes: [] as CalendarNodeItem[],
    items: [] as CalendarScheduledItem[],
    weekDays: WEEK_DAYS,
  };
}
