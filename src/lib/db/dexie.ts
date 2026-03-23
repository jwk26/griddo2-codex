import Dexie, { type Table } from "dexie";
import type { NodeRecord } from "../../types/domain";
import { buildNodeRecord, type DataStore } from "./datastore";

export class GriddoDexie extends Dexie {
  nodes!: Table<NodeRecord, string>;

  constructor(name = "griddo") {
    super(name);

    this.version(1).stores({
      nodes: "id,parentId,createdAt,mtime",
    });
  }
}

export function createDexieStore(db = new GriddoDexie()): DataStore {
  return {
    async createNode(input) {
      const node = buildNodeRecord(input);
      await db.nodes.add(node);
      return node;
    },
    async listNodesByParent(parentId) {
      if (parentId === null) {
        return db.nodes
          .filter((node) => node.parentId === null)
          .sortBy("createdAt");
      }

      return db.nodes.where("parentId").equals(parentId).sortBy("createdAt");
    },
  };
}
