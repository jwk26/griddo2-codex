import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ChunkTimeline } from "./chunk-timeline";

test("supports chunk completion and reorder actions from the timeline", async () => {
  const user = userEvent.setup();
  const onToggleComplete = vi.fn();
  const onMoveChunk = vi.fn();

  render(
    <ChunkTimeline
      chunks={[
        { id: "chunk-1", title: "Collect notes", status: "todo", order: 0 },
        { id: "chunk-2", title: "Write draft", status: "done", order: 1 },
      ]}
      onMoveChunk={onMoveChunk}
      onToggleComplete={onToggleComplete}
    />,
  );

  await user.click(screen.getByRole("button", { name: /toggle collect notes/i }));
  await user.click(screen.getByRole("button", { name: /move write draft up/i }));

  expect(onToggleComplete).toHaveBeenCalledWith("chunk-1");
  expect(onMoveChunk).toHaveBeenCalledWith("chunk-2", -1);
  expect(screen.getByText("Write draft")).toHaveAttribute("data-status", "done");
});
