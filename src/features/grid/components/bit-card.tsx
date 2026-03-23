import type { BitRecord } from "../../../types/domain";

export function BitCard({ bit }: { bit: BitRecord }) {
  return (
    <article aria-label={bit.title}>
      <strong>{bit.title}</strong>
    </article>
  );
}
