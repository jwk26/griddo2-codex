import type { BitRecord, NodeRecord } from "../../../types/domain";
import { BitCard } from "./bit-card";
import { NodeCard } from "./node-card";

interface GridViewProps {
  bits: BitRecord[];
  nodes: NodeRecord[];
  testId: string;
}

export function GridView({ bits, nodes, testId }: GridViewProps) {
  return (
    <section data-testid={testId}>
      {nodes.map((node) => (
        <NodeCard key={node.id} node={node} />
      ))}
      {bits.map((bit) => (
        <BitCard key={bit.id} bit={bit} />
      ))}
    </section>
  );
}
