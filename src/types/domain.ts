export type Priority = "low" | "medium" | "high";

export type ChunkStatus = "todo" | "done";

export interface NodeRecord {
  id: string;
  title: string;
  description?: string;
  icon: string;
  color: string;
  deadline?: string | null;
  parentId: string | null;
  x: number;
  y: number;
  createdAt: string;
  mtime: string;
}

export interface BitRecord {
  id: string;
  title: string;
  description?: string;
  icon: string;
  priority: Priority;
  deadline?: string | null;
  parentId: string;
  x: number;
  y: number;
  createdAt: string;
  mtime: string;
}

export interface ChunkRecord {
  id: string;
  title: string;
  description?: string;
  time?: string | null;
  status: ChunkStatus;
  order: number;
  parentBitId: string;
}
