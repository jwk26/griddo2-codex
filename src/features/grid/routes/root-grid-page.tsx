import { useGridData } from "../../../hooks/use-grid-data";
import { GridView } from "../components/grid-view";

export function RootGridPage() {
  const { nodes } = useGridData(null);

  if (nodes.length === 0) {
    return (
      <section data-testid="grid-root">
        <p>Create your first node</p>
        <button type="button">Create node</button>
      </section>
    );
  }

  return <GridView bits={[]} nodes={nodes} testId="grid-root" />;
}
