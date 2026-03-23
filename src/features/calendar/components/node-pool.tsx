import type { CalendarNodeItem } from "../../../hooks/use-calendar-data";

export function NodePool({ nodes }: { nodes: CalendarNodeItem[] }) {
  return (
    <section aria-label="Nodes">
      <h2>Nodes</h2>
      {nodes.length === 0 ? <p>No nodes yet.</p> : null}
    </section>
  );
}
