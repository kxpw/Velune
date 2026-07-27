import { expect, test } from "@playwright/test";

test("docs loads", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Interface foundations for serious product work.",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Explore components" }),
  ).toBeVisible();
});
