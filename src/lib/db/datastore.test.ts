import "fake-indexeddb/auto";
import { createDexieStore, GriddoDexie } from "./dexie";
import { createFakeStore } from "./fake-store";

async function expectNodeCreationToRoundTrip(
  store: ReturnType<typeof createFakeStore>,
) {
  await store.createNode({
    title: "Work",
    icon: "briefcase",
    color: "210 80% 50%",
    parentId: null,
  });

  const roots = await store.listNodesByParent(null);

  expect(roots).toHaveLength(1);
  expect(roots[0]?.title).toBe("Work");
}

test("creates a node and returns it from root queries with the fake store", async () => {
  const store = createFakeStore();

  await expectNodeCreationToRoundTrip(store);
});

test("creates a node and returns it from root queries with the Dexie store", async () => {
  const db = new GriddoDexie(`griddo-test-${crypto.randomUUID()}`);
  const store = createDexieStore(db);

  try {
    await expectNodeCreationToRoundTrip(store);
  } finally {
    db.close();
    await db.delete();
  }
});
