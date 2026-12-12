import { expect, test } from "@playwright/test";

test("home page says hello", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Hello" })).toBeVisible();
});
