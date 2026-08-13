import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { openWithTheme } from "./porcelain-theme";

test("every component preview passes WCAG 2.2 AA Axe rules", async ({
  page,
}) => {
  test.setTimeout(240_000);
  await page.goto("/components");
  await expect(
    page.getByRole("heading", { level: 1, name: "Find the right primitive" }),
  ).toBeVisible();
  const componentPaths = Array.from(
    new Set(
      await page
        .locator('main a[href^="/components/"]')
        .evaluateAll((links) =>
          links
            .map((link) => link.getAttribute("href"))
            .filter((href): href is string => Boolean(href)),
        ),
    ),
  );
  expect(componentPaths.length).toBeGreaterThan(0);

  for (const path of componentPaths) {
    await openWithTheme(page, path, "light");
    const preview = page.getByTestId("component-preview").first();
    await expect(preview, `${path} preview`).toBeVisible();

    const results = await new AxeBuilder({ page })
      .include('[data-testid="component-preview"]')
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const violations = results.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      targets: violation.nodes.flatMap((node) => node.target),
    }));

    expect(violations, path).toEqual([]);
  }
});
