import { render, screen } from "@testing-library/react";
import { DayColumn } from "./day-column";

test("switches to compact layout when a day has multiple items", () => {
  render(
    <DayColumn
      day="2026-03-24"
      items={[
        { id: "bit-1", title: "Call Jerry", time: "11:00" },
        { id: "bit-2", title: "Call John", time: "10:30" },
      ]}
    />,
  );

  expect(screen.getByTestId("day-column-compact")).toBeInTheDocument();
});

test("uses the standard layout for a single item", () => {
  render(
    <DayColumn
      day="2026-03-24"
      items={[{ id: "bit-1", title: "Call Jerry", time: "11:00" }]}
    />,
  );

  expect(screen.getByTestId("day-column-standard")).toBeInTheDocument();
});
