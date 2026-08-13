import { expect, test } from "@playwright/test";
import { openWithTheme } from "./porcelain-theme";

type ThemeSnapshot = {
  background: string;
  colorScheme: string;
  text: string;
};

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem("velune-theme", "light");
  });
});

test("system forced colors replace theme colors and preserve focus", async ({
  page,
}) => {
  await page.emulateMedia({ forcedColors: "active" });
  await openWithTheme(page, "/components/button", "light");
  const button = page
    .getByTestId("component-preview")
    .first()
    .getByRole("button")
    .first();
  await button.focus();

  const styles = await button.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      canvas: style.getPropertyValue("--color-canvas").trim(),
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth,
    };
  });
  expect(styles.canvas).toBe("Canvas");
  expect(styles.outlineStyle).toBe("solid");
  expect(styles.outlineWidth).toBe("3px");
});

test("Tag tones and interactions use system color pairs", async ({ page }) => {
  await page.emulateMedia({ forcedColors: "active" });
  await openWithTheme(page, "/components/tag", "light");

  const preview = page.getByTestId("component-preview").first();
  const tags = preview.locator(".gs-tag");
  await expect(tags.first()).toBeVisible();

  const tonePairs = await tags.evaluateAll((elements) =>
    elements.map((element) => {
      const style = getComputedStyle(element);
      return {
        background: style.backgroundColor,
        color: style.color,
      };
    }),
  );
  expect(new Set(tonePairs.map(({ background }) => background)).size).toBe(1);
  expect(new Set(tonePairs.map(({ color }) => color)).size).toBe(1);

  const expected = await page.evaluate(() => {
    const probe = document.createElement("span");
    probe.style.forcedColorAdjust = "none";
    probe.style.background = "Highlight";
    probe.style.color = "HighlightText";
    probe.style.outlineColor = "Highlight";
    document.body.append(probe);
    const style = getComputedStyle(probe);
    const colors = {
      background: style.backgroundColor,
      color: style.color,
      outline: style.outlineColor,
    };
    probe.remove();
    return colors;
  });

  const interactiveTag = tags.filter({ hasText: "Beta" });
  await interactiveTag.evaluate((element) => {
    element.setAttribute("data-interactive", "true");
    element.classList.add("gs-tag-interactive");
    (element as HTMLElement).tabIndex = 0;
  });
  await interactiveTag.hover();
  await expect
    .poll(() =>
      interactiveTag.evaluate((element) => {
        const style = getComputedStyle(element);
        return {
          background: style.backgroundColor,
          color: style.color,
        };
      }),
    )
    .toEqual({ background: expected.background, color: expected.color });

  await interactiveTag.focus();
  await expect
    .poll(() =>
      interactiveTag.evaluate(
        (element) => getComputedStyle(element).outlineColor,
      ),
    )
    .toBe(expected.outline);

  const close = page.locator(".gs-tag-close").first();
  await expect(close).toBeVisible();
  await close.hover();
  await expect
    .poll(() =>
      close.evaluate((element) => {
        const style = getComputedStyle(element);
        return {
          background: style.backgroundColor,
          color: style.color,
        };
      }),
    )
    .toEqual({ background: expected.background, color: expected.color });
});

test("every component preview inherits light and dark semantic tokens", async ({
  context,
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
    const componentName = path.split("/").at(-1) ?? path;
    const componentPage = await context.newPage();
    await componentPage.addInitScript(() => {
      window.localStorage.setItem("velune-theme", "light");
    });
    await componentPage.goto(path);
    const previewComponent = componentPage
      .getByTestId("component-preview")
      .first();
    await expect(previewComponent, `${componentName} preview`).toBeVisible();

    const light = await previewComponent.evaluate<ThemeSnapshot>((element) => {
      const style = getComputedStyle(element);
      return {
        background: style.getPropertyValue("--color-canvas").trim(),
        text: style.getPropertyValue("--color-text-primary").trim(),
        colorScheme: getComputedStyle(document.documentElement).colorScheme,
      };
    });

    await componentPage
      .getByRole("button", { name: "Switch to dark theme" })
      .first()
      .click();
    await expect(componentPage.locator("html")).toHaveAttribute(
      "data-theme",
      "dark",
    );

    const dark = await previewComponent.evaluate<ThemeSnapshot>((element) => {
      const style = getComputedStyle(element);
      return {
        background: style.getPropertyValue("--color-canvas").trim(),
        text: style.getPropertyValue("--color-text-primary").trim(),
        colorScheme: getComputedStyle(document.documentElement).colorScheme,
      };
    });

    expect(dark.background, `${componentName} background token`).not.toBe(
      light.background,
    );
    expect(dark.text, `${componentName} text token`).not.toBe(light.text);
    expect(light.colorScheme).toBe("light");
    expect(dark.colorScheme).toBe("dark");

    await componentPage
      .getByRole("button", { name: "Switch to light theme" })
      .first()
      .click();
    await expect(componentPage.locator("html")).toHaveAttribute(
      "data-theme",
      "light",
    );
    await componentPage.close();
  }
});

test("portaled surfaces inherit the active theme", async ({ page }) => {
  await page.goto("/components/date-picker");
  const trigger = page.getByRole("button", { name: "Launch date" });
  const readSurface = () =>
    page.locator(".gs-datepicker-panel").evaluate((panel) => ({
      panelBackground: getComputedStyle(panel)
        .getPropertyValue("--color-canvas")
        .trim(),
      rootBackground: getComputedStyle(
        document.querySelector(".gs-theme-root")!,
      )
        .getPropertyValue("--color-canvas")
        .trim(),
      surface: getComputedStyle(panel).backgroundColor,
    }));

  await trigger.click();
  const light = await readSurface();
  await page.keyboard.press("Escape");

  await page
    .getByRole("button", { name: "Switch to dark theme" })
    .first()
    .click();
  await trigger.click();
  const dark = await readSurface();

  expect(light.panelBackground).toBe(light.rootBackground);
  expect(dark.panelBackground).toBe(dark.rootBackground);
  expect(dark.surface).not.toBe(light.surface);
});

test("nested light and system roots override an outer dark theme", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/components/button");

  const colors = await page.evaluate(() => {
    const outer = document.createElement("div");
    outer.className = "gs-theme-root";
    outer.dataset.theme = "dark";

    const light = document.createElement("div");
    light.className = "gs-theme-root";
    light.dataset.theme = "light";

    const system = document.createElement("div");
    system.className = "gs-theme-root";
    system.dataset.theme = "system";

    outer.append(light, system);
    document.body.append(outer);

    const primary = (element: Element) =>
      getComputedStyle(element).getPropertyValue("--color-canvas").trim();
    return {
      outer: primary(outer),
      light: primary(light),
      system: primary(system),
    };
  });

  expect(colors.light).not.toBe(colors.outer);
  expect(colors.system).toBe(colors.light);
});
