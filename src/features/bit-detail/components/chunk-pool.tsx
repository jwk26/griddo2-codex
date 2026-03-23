import type { TimelineChunk } from "../../../hooks/use-bit-detail";

export function ChunkPool({ chunks }: { chunks: TimelineChunk[] }) {
  if (chunks.length === 0) {
    return <p>No unscheduled steps yet.</p>;
  }

  return (
    <ul>
      {chunks.map((chunk) => (
        <li key={chunk.id}>{chunk.title}</li>
      ))}
    </ul>
  );
}
