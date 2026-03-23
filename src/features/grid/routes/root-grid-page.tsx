import { useNavigate } from "react-router-dom";
import { useGridData } from "../../../hooks/use-grid-data";
import { GridView } from "../components/grid-view";

export function RootGridPage() {
  const navigate = useNavigate();
  const { actions, nodes } = useGridData(null);

  function handleCreateNode() {
    if (!actions) {
      return;
    }

    const node = actions.createNode(null);
    navigate(`/grid/${node.id}`);
  }

  if (nodes.length === 0) {
    return (
      <section data-testid="grid-root">
        <p>Create your first node</p>
        <button type="button" onClick={handleCreateNode}>
          Create node
        </button>
      </section>
    );
  }

  return <GridView bits={[]} nodes={nodes} testId="grid-root" />;
}
