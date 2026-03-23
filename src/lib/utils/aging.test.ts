import { getAgingState } from "./aging";

test("keeps recently edited items fresh for up to five days", () => {
  expect(
    getAgingState({
      mtime: "2026-03-18T00:00:00.000Z",
      now: "2026-03-23T00:00:00.000Z",
    }),
  ).toBe("fresh");
});

test("marks items stagnant after six days", () => {
  expect(
    getAgingState({
      mtime: "2026-03-17T00:00:00.000Z",
      now: "2026-03-23T00:00:00.000Z",
    }),
  ).toBe("stagnant");
});

test("marks items neglected after twelve days", () => {
  expect(
    getAgingState({
      mtime: "2026-03-11T00:00:00.000Z",
      now: "2026-03-23T00:00:00.000Z",
    }),
  ).toBe("neglected");
});
