import { expect, test } from "@playwright/test";

test("docs loads", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: "Velune" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Browse components" }),
  ).toBeVisible();
});
