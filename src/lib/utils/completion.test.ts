import { getBitCompletion, getNodeCompletionState } from "./completion";

test("keeps zero-chunk bits incomplete until they are manually completed", () => {
  expect(getBitCompletion([])).toEqual({
    completedChunks: 0,
    totalChunks: 0,
    progress: 0,
    isComplete: false,
  });
});

test("auto-completes a bit when all chunks are done", () => {
  expect(
    getBitCompletion([{ status: "done" }, { status: "done" }, { status: "todo" }]),
  ).toEqual({
    completedChunks: 2,
    totalChunks: 3,
    progress: 67,
    isComplete: false,
  });

  expect(
    getBitCompletion([{ status: "done" }, { status: "done" }]),
  ).toEqual({
    completedChunks: 2,
    totalChunks: 2,
    progress: 100,
    isComplete: true,
  });
});

test("lets users manually complete a zero-chunk bit", () => {
  expect(getBitCompletion([], { isManuallyComplete: true }).isComplete).toBe(true);
});

test("only allows levels one and two nodes to auto-complete from child bits", () => {
  expect(
    getNodeCompletionState({
      level: 0,
      bits: [{ isComplete: true }],
    }),
  ).toBe(false);

  expect(
    getNodeCompletionState({
      level: 1,
      bits: [{ isComplete: true }, { isComplete: true }],
    }),
  ).toBe(true);

  expect(
    getNodeCompletionState({
      level: 2,
      bits: [{ isComplete: true }, { isComplete: false }],
    }),
  ).toBe(false);
});
