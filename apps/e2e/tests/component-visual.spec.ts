import { expect, test } from "@playwright/test";
import { openWithTheme, type PorcelainTheme } from "./porcelain-theme";

const components = ["button", "input", "card", "table"];
const themes: PorcelainTheme[] = ["light", "dark", "high-contrast"];

for (const component of components) {
  for (const theme of themes) {
    test(`${component} remains visually stable in ${theme}`, async ({
      page,
    }) => {
      await openWithTheme(page, `/components/${component}`, theme);
      const preview = page.getByTestId("component-preview").first();
      await expect(preview).toBeVisible();
      await expect(preview).toHaveScreenshot(`${component}-${theme}.png`, {
        animations: "disabled",
        maxDiffPixelRatio: 0.002,
      });
    });
  }
}
