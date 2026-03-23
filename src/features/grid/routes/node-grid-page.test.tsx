import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { NodeGridPage } from "./node-grid-page";

test("shows nested grid actions for nodes and bits below the root level", async () => {
  render(
    <MemoryRouter initialEntries={["/grid/node-1"]}>
      <Routes>
        <Route path="/grid/:nodeId" element={<NodeGridPage />} />
      </Routes>
    </MemoryRouter>,
  );

  expect(await screen.findByTestId("grid-node")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /create node/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /create bit/i })).toBeInTheDocument();
  expect(screen.queryByText("Create your first node")).not.toBeInTheDocument();
});
