import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AppRouter } from "./router";

test("renders the root shell", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <AppRouter />
    </MemoryRouter>,
  );

  expect(screen.getByRole("navigation", { name: /sidebar/i })).toBeInTheDocument();
  expect(screen.getByTestId("route-root-grid")).toBeInTheDocument();
});
