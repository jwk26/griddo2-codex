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
  const snapshot = useContext(GridDataContext);

  return {
    nodes: Object.values(snapshot?.nodesByParent ?? {}).flat(),
    items: Object.values(snapshot?.bitsByParent ?? {})
      .flat()
      .map((bit) => ({
        id: bit.id,
        time: undefined,
        title: bit.title,
      })),
    weekDays: WEEK_DAYS,
  };
}
import { useContext } from "react";
import { GridDataContext } from "./use-grid-data";
