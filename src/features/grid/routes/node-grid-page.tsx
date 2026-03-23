import { useParams } from "react-router-dom";
import { useGridData } from "../../../hooks/use-grid-data";
import { GridView } from "../components/grid-view";

export function NodeGridPage() {
  const { nodeId } = useParams();
  const { bits, nodes } = useGridData(nodeId ?? null);

  return (
    <section>
      <div>
        <button type="button">Create node</button>
        <button type="button">Create bit</button>
      </div>
      {nodes.length === 0 && bits.length === 0 ? (
        <GridView bits={[]} nodes={[]} testId="grid-node" />
      ) : (
        <GridView bits={bits} nodes={nodes} testId="grid-node" />
      )}
    </section>
  );
}
