import type { CalendarScheduledItem } from "../../../hooks/use-calendar-data";

export function ItemsPool({ items }: { items: CalendarScheduledItem[] }) {
  return (
    <section aria-label="Items">
      <h2>Items</h2>
      {items.length === 0 ? <p>No items yet.</p> : null}
    </section>
  );
}
