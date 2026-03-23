import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { RootGridPage } from "./root-grid-page";

test("renders root nodes and hides bits on level 0", async () => {
  render(
    <MemoryRouter>
      <RootGridPage />
    </MemoryRouter>,
  );

  expect(await screen.findByText("Create your first node")).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: /create bit/i })).not.toBeInTheDocument();
});
