import { findNearestEmptyCell } from "./bfs";

test("prefers the top-right starting point for bit placement", () => {
  const cell = findNearestEmptyCell({
    width: 12,
    height: 8,
    occupied: new Set(["11,0", "10,0"]),
    start: { x: 11, y: 0 },
  });

  expect(cell).toEqual({ x: 9, y: 0 });
});

test("returns null when the grid is full", () => {
  const occupied = new Set<string>();

  for (let x = 0; x < 2; x += 1) {
    for (let y = 0; y < 2; y += 1) {
      occupied.add(`${x},${y}`);
    }
  }

  expect(
    findNearestEmptyCell({
      width: 2,
      height: 2,
      occupied,
      start: { x: 0, y: 0 },
    }),
  ).toBeNull();
});
