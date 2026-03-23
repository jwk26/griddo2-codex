import type { ChunkStatus } from "../../types/domain";

interface BitChunkLike {
  status: ChunkStatus;
}

interface BitCompletionOptions {
  isManuallyComplete?: boolean;
}

interface NodeBitLike {
  isComplete: boolean;
}

interface NodeCompletionInput {
  level: number;
  bits: NodeBitLike[];
}

export function getBitCompletion(
  chunks: BitChunkLike[],
  options: BitCompletionOptions = {},
) {
  const totalChunks = chunks.length;
  const completedChunks = chunks.filter((chunk) => chunk.status === "done").length;
  const progress =
    totalChunks === 0 ? 0 : Math.round((completedChunks / totalChunks) * 100);
  const isComplete =
    options.isManuallyComplete === true ||
    (totalChunks > 0 && completedChunks === totalChunks);

  return {
    completedChunks,
    totalChunks,
    progress,
    isComplete,
  };
}

export function getNodeCompletionState({ level, bits }: NodeCompletionInput) {
  if (level === 0 || bits.length === 0) {
    return false;
  }

  return bits.every((bit) => bit.isComplete);
}
