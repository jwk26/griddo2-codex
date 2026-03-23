import type { NodeRecord } from "../../types/domain";
import { buildNodeRecord, type DataStore } from "./datastore";

export function createFakeStore(): DataStore {
  const nodes: NodeRecord[] = [];

  return {
    async createNode(input) {
      const node = buildNodeRecord(input);
      nodes.push(node);
      return node;
    },
    async listNodesByParent(parentId) {
      return nodes
        .filter((node) => node.parentId === parentId)
        .sort((left, right) => left.createdAt.localeCompare(right.createdAt));
    },
  };
}
