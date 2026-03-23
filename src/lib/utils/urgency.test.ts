import { getUrgencyState } from "./urgency";

test("returns none when no deadline is set", () => {
  expect(getUrgencyState({ deadline: null, now: "2026-03-23T00:00:00.000Z" })).toBe(
    "none",
  );
});

test("returns level 1 three days before deadline", () => {
  expect(
    getUrgencyState({
      deadline: "2026-03-26T00:00:00.000Z",
      now: "2026-03-23T00:00:00.000Z",
    }),
  ).toBe("level1");
});

test("returns level 2 two days before deadline", () => {
  expect(
    getUrgencyState({
      deadline: "2026-03-25T00:00:00.000Z",
      now: "2026-03-23T00:00:00.000Z",
    }),
  ).toBe("level2");
});

test("returns level 3 on the day before and day of the deadline", () => {
  expect(
    getUrgencyState({
      deadline: "2026-03-24T00:00:00.000Z",
      now: "2026-03-23T00:00:00.000Z",
    }),
  ).toBe("level3");

  expect(
    getUrgencyState({
      deadline: "2026-03-23T23:00:00.000Z",
      now: "2026-03-23T00:00:00.000Z",
    }),
  ).toBe("level3");
});

test("returns past after the deadline has passed", () => {
  expect(
    getUrgencyState({
      deadline: "2026-03-22T23:00:00.000Z",
      now: "2026-03-23T00:00:00.000Z",
    }),
  ).toBe("past");
});
