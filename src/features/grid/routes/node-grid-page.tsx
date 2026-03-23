import { useParams } from "react-router-dom";
import { useGridData } from "../../../hooks/use-grid-data";
import { GridView } from "../components/grid-view";

export function NodeGridPage() {
  const { nodeId } = useParams();
  const { actions, bits, nodes } = useGridData(nodeId ?? null);

  function handleCreateBit() {
    if (!actions || !nodeId) {
      return;
    }

    actions.createBit(nodeId);
  }

  function handleCreateNode() {
    if (!actions || !nodeId) {
      return;
    }

    actions.createNode(nodeId);
  }

  return (
    <section>
      <div>
        <button type="button" onClick={handleCreateNode}>
          Create node
        </button>
        <button type="button" onClick={handleCreateBit}>
          Create bit
        </button>
      </div>
      {nodes.length === 0 && bits.length === 0 ? (
        <GridView bits={[]} nodes={[]} testId="grid-node" />
      ) : (
        <GridView bits={bits} nodes={nodes} testId="grid-node" />
      )}
    </section>
  );
}
