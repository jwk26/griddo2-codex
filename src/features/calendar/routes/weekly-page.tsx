import { useCalendarData } from "../../../hooks/use-calendar-data";
import { DayColumn } from "../components/day-column";
import { ItemsPool } from "../components/items-pool";
import { NodePool } from "../components/node-pool";

export function WeeklyPage() {
  const { items, nodes, weekDays } = useCalendarData();

  return (
    <section>
      <h1>Weekly</h1>
      <div>
        <NodePool nodes={nodes} />
        <ItemsPool items={items} />
      </div>
      <div>
        {weekDays.map((day) => (
          <DayColumn key={day} day={day} items={[]} />
        ))}
      </div>
    </section>
  );
}
