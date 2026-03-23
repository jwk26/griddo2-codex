import type { TimelineChunk } from "../../../hooks/use-bit-detail";

interface ChunkTimelineProps {
  chunks: TimelineChunk[];
  onToggleComplete: (chunkId: string) => void;
  onMoveChunk: (chunkId: string, offset: number) => void;
}

export function ChunkTimeline({
  chunks,
  onMoveChunk,
  onToggleComplete,
}: ChunkTimelineProps) {
  if (chunks.length === 0) {
    return <p>No timeline steps yet.</p>;
  }

  return (
    <section aria-label="Chunk timeline">
      {chunks.map((chunk) => (
        <article key={chunk.id}>
          <span data-status={chunk.status}>{chunk.title}</span>
          <button type="button" onClick={() => onToggleComplete(chunk.id)}>
            Toggle {chunk.title}
          </button>
          <button type="button" onClick={() => onMoveChunk(chunk.id, -1)}>
            Move {chunk.title} up
          </button>
        </article>
      ))}
    </section>
  );
}
