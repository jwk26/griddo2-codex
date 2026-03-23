import type { NodeRecord } from "../../types/domain";

export interface CreateNodeInput {
  title: string;
  icon: string;
  color: string;
  parentId: string | null;
}

export interface DataStore {
  createNode(input: CreateNodeInput): Promise<NodeRecord>;
  listNodesByParent(parentId: string | null): Promise<NodeRecord[]>;
}

export function buildNodeRecord(input: CreateNodeInput): NodeRecord {
  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    title: input.title,
    icon: input.icon,
    color: input.color,
    parentId: input.parentId,
    x: 0,
    y: 0,
    createdAt: now,
    mtime: now,
  };
}
