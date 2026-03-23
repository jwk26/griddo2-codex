import type { NodeRecord } from "../../../types/domain";

export function NodeCard({ node }: { node: NodeRecord }) {
  return (
    <article aria-label={node.title}>
      <strong>{node.title}</strong>
    </article>
  );
}
