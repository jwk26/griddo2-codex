import { render, screen } from "@testing-library/react";
import { WeeklyPage } from "./weekly-page";

test("renders node and item pools next to the weekly schedule", () => {
  render(<WeeklyPage />);

  expect(screen.getByRole("heading", { name: /weekly/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /nodes/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /items/i })).toBeInTheDocument();
  expect(screen.getByText(/monday/i)).toBeInTheDocument();
});
