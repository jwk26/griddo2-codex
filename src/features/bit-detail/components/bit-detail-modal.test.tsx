import { render, screen } from "@testing-library/react";
import { BitDetailModal } from "./bit-detail-modal";

test("shows an empty timeline call to action when a bit has no chunks", () => {
  render(<BitDetailModal bitId="bit-1" />);

  expect(screen.getByRole("button", { name: /add a step/i })).toBeInTheDocument();
});
