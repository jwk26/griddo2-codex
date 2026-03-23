import { bitSchema, chunkSchema, nodeSchema } from "./schema";

const validNode = {
  id: "node-1",
  title: "Work",
  icon: "briefcase",
  color: "210 80% 50%",
  parentId: null,
  x: 0,
  y: 0,
  createdAt: "2026-03-23T00:00:00.000Z",
  mtime: "2026-03-23T00:00:00.000Z",
};

test("accepts a valid node payload", () => {
  const result = nodeSchema.safeParse(validNode);

  expect(result.success).toBe(true);
});

test("rejects node coordinates outside the grid", () => {
  const result = nodeSchema.safeParse({
    ...validNode,
    x: 12,
  });

  expect(result.success).toBe(false);
});

test("accepts minimal bit and chunk payloads", () => {
  expect(
    bitSchema.safeParse({
      id: "bit-1",
      title: "Draft PRD",
      icon: "square-check",
      priority: "medium",
      deadline: null,
      parentId: "node-1",
      x: 11,
      y: 0,
      createdAt: "2026-03-23T00:00:00.000Z",
      mtime: "2026-03-23T00:00:00.000Z",
    }).success,
  ).toBe(true);

  expect(
    chunkSchema.safeParse({
      id: "chunk-1",
      title: "Collect references",
      status: "todo",
      order: 0,
      parentBitId: "bit-1",
      time: null,
    }).success,
  ).toBe(true);
});
