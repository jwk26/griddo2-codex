import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { WeeklyPage } from "../features/calendar/routes/weekly-page";
import { NodeGridPage } from "../features/grid/routes/node-grid-page";
import { RootGridPage } from "../features/grid/routes/root-grid-page";
import { GridDataContext, getGridParentKey } from "../hooks/use-grid-data";
import type { BitRecord, NodeRecord } from "../types/domain";
import { AppShell } from "./app-shell";

function buildNode(parentId: string | null, count: number): NodeRecord {
  const timestamp = new Date().toISOString();

  return {
    id: `node-${count}`,
    title: `Node ${count}`,
    icon: "folder",
    color: "210 80% 50%",
    parentId,
    x: 0,
    y: 0,
    createdAt: timestamp,
    mtime: timestamp,
  };
}

function buildBit(parentId: string, count: number): BitRecord {
  const timestamp = new Date().toISOString();

  return {
    id: `bit-${count}`,
    title: `Bit ${count}`,
    icon: "square-check",
    priority: "medium",
    parentId,
    x: 11,
    y: 0,
    createdAt: timestamp,
    mtime: timestamp,
  };
}

export function AppRouter() {
  const [nodesByParent, setNodesByParent] = useState<Record<string, NodeRecord[]>>({});
  const [bitsByParent, setBitsByParent] = useState<Record<string, BitRecord[]>>({});
  const [nodeCount, setNodeCount] = useState(0);
  const [bitCount, setBitCount] = useState(0);

  const dataSnapshot = {
    actions: {
      createBit(parentId: string) {
        const nextCount = bitCount + 1;
        const bit = buildBit(parentId, nextCount);

        setBitCount(nextCount);
        setBitsByParent((current) => {
          const key = getGridParentKey(parentId);

          return {
            ...current,
            [key]: [...(current[key] ?? []), bit],
          };
        });

        return bit;
      },
      createNode(parentId: string | null) {
        const nextCount = nodeCount + 1;
        const node = buildNode(parentId, nextCount);

        setNodeCount(nextCount);
        setNodesByParent((current) => {
          const key = getGridParentKey(parentId);

          return {
            ...current,
            [key]: [...(current[key] ?? []), node],
          };
        });

        return node;
      },
    },
    bitsByParent,
    nodesByParent,
  };

  return (
    <GridDataContext.Provider value={dataSnapshot}>
      <AppShell>
        <Routes>
          <Route
            path="/"
            element={
              <section data-testid="route-root-grid">
                <RootGridPage />
              </section>
            }
          />
          <Route path="/grid/:nodeId" element={<NodeGridPage />} />
          <Route path="/calendar/weekly" element={<WeeklyPage />} />
        </Routes>
      </AppShell>
    </GridDataContext.Provider>
  );
}
