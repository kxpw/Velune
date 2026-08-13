import { expect, test } from "@playwright/test";
import { openWithTheme, type PorcelainTheme } from "./porcelain-theme";

const components = ["button", "input", "card", "table"];
const themes: PorcelainTheme[] = ["light", "dark", "high-contrast"];

for (const component of components) {
  for (const theme of themes) {
    test(`${component} renders in ${theme}`, async ({ page }) => {
      await openWithTheme(page, `/components/${component}`, theme);
      const preview = page.getByTestId("component-preview").first();
      await expect(preview).toBeVisible();

      const bounds = await preview.boundingBox();
      expect(bounds?.width).toBeGreaterThan(0);
      expect(bounds?.height).toBeGreaterThan(0);

      const screenshot = await preview.screenshot({
        animations: "disabled",
      });
      expect(screenshot.byteLength).toBeGreaterThan(1_000);
    });
  }
}
