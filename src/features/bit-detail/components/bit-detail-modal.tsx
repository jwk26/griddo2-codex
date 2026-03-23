import { useBitDetail } from "../../../hooks/use-bit-detail";
import { ChunkPool } from "./chunk-pool";
import { ChunkTimeline } from "./chunk-timeline";

export function BitDetailModal({ bitId }: { bitId: string }) {
  const { bit, chunkPool, timelineChunks } = useBitDetail(bitId);

  return (
    <section aria-label="Bit detail">
      <h2>{bit.title}</h2>
      <button type="button">Add a step</button>
      <ChunkPool chunks={chunkPool} />
      <ChunkTimeline
        chunks={timelineChunks}
        onMoveChunk={() => undefined}
        onToggleComplete={() => undefined}
      />
    </section>
  );
}
