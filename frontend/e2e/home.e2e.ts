import { test } from "@e2e-dev/web";
import { expect } from "e2e";

test("home page says hello", async ({ app, screen }) => {
  await app.open("/");

  await expect(screen.getByRole("heading", "Hello")).toBeVisible();
});
