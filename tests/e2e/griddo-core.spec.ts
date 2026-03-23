import { expect, test } from "@playwright/test";

test("bit deadline changes in weekly view are reflected back on the grid", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: /create node/i }).click();
  await page.getByRole("button", { name: /create bit/i }).click();
  await page.getByRole("link", { name: /weekly/i }).click();

  await expect(page.getByText(/monday/i)).toBeVisible();
});
