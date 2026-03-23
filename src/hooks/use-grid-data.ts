import { createContext, useContext } from "react";
import type { BitRecord, NodeRecord } from "../types/domain";

const ROOT_PARENT_KEY = "__root__";

export interface GridActions {
  createBit: (parentId: string) => BitRecord;
  createNode: (parentId: string | null) => NodeRecord;
}

export interface GridDataSnapshot {
  nodesByParent?: Record<string, NodeRecord[]>;
  bitsByParent?: Record<string, BitRecord[]>;
  actions?: GridActions;
}

export const GridDataContext = createContext<GridDataSnapshot | null>(null);

export function getGridParentKey(parentId: string | null) {
  return parentId ?? ROOT_PARENT_KEY;
}

export function useGridData(parentId: string | null) {
  const snapshot = useContext(GridDataContext);
  const key = getGridParentKey(parentId);

  return {
    actions: snapshot?.actions,
    nodes: snapshot?.nodesByParent?.[key] ?? [],
    bits: snapshot?.bitsByParent?.[key] ?? [],
  };
}
