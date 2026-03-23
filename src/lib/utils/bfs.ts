interface GridPosition {
  x: number;
  y: number;
}

interface FindNearestEmptyCellInput {
  width: number;
  height: number;
  occupied: Set<string>;
  start: GridPosition;
}

const DIRECTIONS: GridPosition[] = [
  { x: -1, y: 0 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: 0, y: -1 },
];

export function findNearestEmptyCell(input: FindNearestEmptyCellInput) {
  const queue: GridPosition[] = [input.start];
  const seen = new Set<string>();
  const primaryHorizontalStep = input.start.x >= input.width / 2 ? -1 : 1;

  while (queue.length > 0) {
    const current = queue.shift();

    if (!current) {
      continue;
    }

    const key = `${current.x},${current.y}`;

    if (seen.has(key)) {
      continue;
    }

    seen.add(key);

    if (!input.occupied.has(key)) {
      return current;
    }

    for (const direction of DIRECTIONS) {
      const next = {
        x: current.x + direction.x,
        y: current.y + direction.y,
      };

      if (next.x < 0 || next.x >= input.width || next.y < 0 || next.y >= input.height) {
        continue;
      }

      if (direction.x === primaryHorizontalStep && direction.y === 0) {
        queue.unshift(next);
        continue;
      }

      queue.push(next);
    }
  }

  return null;
}
