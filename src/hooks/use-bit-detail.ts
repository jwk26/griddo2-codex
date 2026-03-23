import type { ChunkStatus } from "../types/domain";

export interface TimelineChunk {
  id: string;
  title: string;
  status: ChunkStatus;
  order: number;
}

export function useBitDetail(bitId: string) {
  return {
    bit: {
      id: bitId,
      title: bitId,
    },
    chunkPool: [] as TimelineChunk[],
    timelineChunks: [] as TimelineChunk[],
  };
}
