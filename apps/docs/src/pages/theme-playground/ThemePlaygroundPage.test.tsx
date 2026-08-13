// @vitest-environment jsdom

import { act, StrictMode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { generateTheme, getThemeCss, themeTokens } from "velune/react";
import { PortalThemeContext, type PortalTheme } from "../../theme-context";
import { ThemePlaygroundPage } from "./ThemePlaygroundPage";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  window.history.replaceState(null, "", "/themes");
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => {
    root.unmount();
  });
  container.remove();
  window.history.replaceState(null, "", "/");
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: undefined,
  });
  vi.restoreAllMocks();
});

async function renderPage(theme: PortalTheme = "light") {
  await act(async () => {
    root.render(
      <StrictMode>
        <PortalThemeContext.Provider
          value={{ theme, setTheme: vi.fn(), toggleTheme: vi.fn() }}
        >
          <ThemePlaygroundPage />
        </PortalThemeContext.Provider>
      </StrictMode>,
    );
  });
}

async function click(element: Element | null | undefined) {
  if (!element) throw new Error("Expected a clickable element");
  await act(async () => {
    element.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
}

async function setInputValue(input: HTMLInputElement, value: string) {
  const setValue = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    "value",
  )!.set!;
  await act(async () => {
    setValue.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function waitForElement<T extends Element>(
  query: () => T | null,
): Promise<T> {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    const element = query();
    if (element) return element;
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
    });
  }
  throw new Error("Expected element to appear");
}

function findButton(
  label: string,
  rootNode: ParentNode = container,
): HTMLButtonElement | undefined {
  return Array.from(
    rootNode.querySelectorAll<HTMLButtonElement>("button"),
  ).find((button) => (button.textContent ?? "").trim() === label);
}

function findButtonByLabel(
  label: string,
  rootNode: ParentNode = container,
): HTMLButtonElement | undefined {
  return Array.from(
    rootNode.querySelectorAll<HTMLButtonElement>("button"),
  ).find((button) => button.getAttribute("aria-label") === label);
}

function findOption(label: string): HTMLElement | undefined {
  return Array.from(
    document.querySelectorAll<HTMLElement>('[role="option"]'),
  ).find((option) => {
    const text = (option.textContent ?? "").replace(/\s+/g, " ").trim();
    return (
      text === label ||
      text.startsWith(label) ||
      option.getAttribute("aria-label") === label
    );
  });
}

function fieldValue(label: string): string {
  return findButtonByLabel(label)?.textContent ?? "";
}

async function openField(label: string) {
  await click(findButtonByLabel(label));
}

async function pickOption(
  field: string,
  option: string | (() => Element | undefined),
) {
  await openField(field);
  if (typeof option === "string") {
    await click(findOption(option));
    return;
  }
  await click(option());
}

function getPreview() {
  return container.querySelector<HTMLElement>(
    '[data-testid="theme-playground-preview"]',
  );
}

function getPlayground() {
  return container.querySelector<HTMLElement>(
    '[data-testid="theme-playground"]',
  );
}

function installClipboard() {
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
  return writeText;
}

describe("ThemePlaygroundPage", () => {
  it("applies the generated theme and preview-level tokens", async () => {
    await renderPage();

    const colorInput = container.querySelector<HTMLInputElement>(
      'input[type="color"]',
    );
    expect(colorInput?.value).toBe("#96683f");

    const preview = getPreview();
    const playground = getPlayground();
    const expected = generateTheme({ brand: "#96683f" });
    expect(preview?.style.getPropertyValue("--color-primary")).toBe(
      expected.cssVars.light["--color-primary"],
    );
    expect(preview?.style.getPropertyValue("--color-brand-400")).toBe(
      expected.scale["400"],
    );
    expect(preview?.style.getPropertyValue("--color-action-hover")).toBe(
      expected.cssVars.light["--color-action-hover"],
    );
    expect(preview?.style.getPropertyValue("--color-on-primary")).toBe(
      expected.cssVars.light["--color-on-primary"],
    );
    for (const [name, value] of Object.entries(themeTokens.component)) {
      expect(preview?.style.getPropertyValue(`--${name}`)).toBe(value);
    }
    expect(preview?.style.getPropertyValue("--radius-sm")).toBe("10px");
    expect(preview?.style.getPropertyValue("--font-family-sans")).toContain(
      "Inter",
    );
    expect(preview?.classList.contains("font-gs-sans")).toBe(true);
    expect(playground?.style.getPropertyValue("--color-primary")).toBe("");
    expect(playground?.getAttribute("data-theme")).toBeNull();
  });

  it("restores every setting from a reproducible URL", async () => {
    window.history.replaceState(
      null,
      "",
      "/themes?brand=%232463eb&mood=warm&base=slate&contrast=AAA&mode=dark&preview=dashboard&radius=round&font=serif",
    );

    await renderPage();

    const preview = getPreview();
    const expected = generateTheme({
      brand: "#2463eb",
      mood: "warm",
      base: "slate",
      contrastRatio: "AAA",
    });
    expect(preview?.getAttribute("data-theme")).toBeNull();
    expect(preview?.style.getPropertyValue("--color-primary")).toBe(
      expected.cssVars.light["--color-primary"],
    );
    expect(preview?.style.getPropertyValue("--radius-sm")).toBe("22px");
    expect(preview?.style.getPropertyValue("--radius-md")).toBe("22px");
    expect(preview?.style.getPropertyValue("--font-family-sans")).toContain(
      "Source Serif",
    );
    expect(container.textContent).toContain("Component preview");
    expect(fieldValue("Mood")).toContain("Warm");
    expect(fieldValue("Base")).toContain("Slate");
    expect(fieldValue("Radius")).toContain("Round");
    expect(fieldValue("Typeface")).toContain("Source Serif");
    expect(fieldValue("Text contrast")).toContain("WCAG AAA");
    expect(new URLSearchParams(window.location.search).has("mode")).toBe(false);
    expect(new URLSearchParams(window.location.search).has("preview")).toBe(
      false,
    );
  });

  it("updates color, mood, contrast, radius, font, and URL", async () => {
    await renderPage();
    const colorInput = container.querySelector<HTMLInputElement>(
      'input[type="color"]',
    )!;

    await setInputValue(colorInput, "#0055ff");
    await pickOption("Mood", "Futuristic");
    await pickOption("Base", "Use Slate base palette");
    await pickOption("Text contrast", "WCAG AAA");
    await pickOption("Radius", "Soft");
    await pickOption("Typeface", "Source Serif");

    const expected = generateTheme({
      brand: "#0055ff",
      mood: "futuristic",
      base: "slate",
      contrastRatio: "AAA",
    });
    const preview = getPreview();
    const playground = getPlayground();
    expect(preview?.getAttribute("data-theme")).toBeNull();
    expect(preview?.style.getPropertyValue("--color-primary")).toBe(
      expected.cssVars.light["--color-primary"],
    );
    expect(preview?.style.getPropertyValue("--radius-sm")).toBe("16px");
    expect(preview?.style.getPropertyValue("--radius-md")).toBe("16px");
    expect(preview?.style.getPropertyValue("--font-family-sans")).toContain(
      "Source Serif",
    );
    expect(playground?.getAttribute("data-theme")).toBeNull();
    expect(playground?.style.getPropertyValue("--color-primary")).toBe("");

    const params = new URLSearchParams(window.location.search);
    expect(Object.fromEntries(params)).toMatchObject({
      brand: "0055ff",
      mood: "futuristic",
      base: "slate",
      contrast: "AAA",
      radius: "soft",
      font: "serif",
    });
  }, 12_000);

  it("inherits the project appearance without rendering a local mode control", async () => {
    await renderPage("dark");

    const preview = getPreview();
    const expected = generateTheme({ brand: "#96683f" });
    expect(preview?.style.getPropertyValue("--color-primary")).toBe(
      expected.cssVars.dark["--color-primary"],
    );
    expect(preview?.getAttribute("data-theme")).toBeNull();
    expect(findButtonByLabel("Light")).toBeUndefined();
    expect(findButtonByLabel("Dark")).toBeUndefined();
    expect(container.textContent).toContain("Component preview");
  });

  it("tints only the preview background with the selected brand color", async () => {
    await renderPage();
    const playground = getPlayground();
    const preview = getPreview();

    expect(playground?.style.getPropertyValue("--color-canvas")).toBe("");
    expect(preview?.style.getPropertyValue("--color-canvas")).toBe(
      "color-mix(in oklab, #FDFAF5 94%, var(--color-primary) 6%)",
    );

    await click(findButtonByLabel("Use Jade brand color"));
    expect(preview?.style.getPropertyValue("--color-canvas")).toBe(
      "color-mix(in oklab, #FDFAF5 94%, var(--color-primary) 6%)",
    );
    expect(preview?.style.getPropertyValue("--color-primary")).toBe(
      generateTheme({ brand: "#16805c" }).cssVars.light["--color-primary"],
    );
    expect(playground?.style.getPropertyValue("--color-primary")).toBe("");
  });

  it("uses the active theme inside the portalled export dialog", async () => {
    await renderPage();
    await click(findButtonByLabel("Use Cobalt brand color"));
    await click(findButton("Export"));

    const modal = await waitForElement(() =>
      document.querySelector<HTMLElement>('[role="dialog"]'),
    );
    const overlay = modal.closest<HTMLElement>("[data-gs-overlay-branch]");
    const expected = generateTheme({ brand: "#2463eb" });
    expect(overlay?.getAttribute("data-theme")).toBeNull();
    expect(overlay?.style.getPropertyValue("--color-primary")).toBe(
      expected.cssVars.light["--color-primary"],
    );
    expect(overlay?.style.getPropertyValue("--color-on-primary")).toBe(
      expected.cssVars.light["--color-on-primary"],
    );
  });

  it("keeps only export in the theme recipe header", async () => {
    await renderPage();

    const controls = container.querySelector('[aria-label="Theme controls"]');
    expect(findButton("Export", controls!)).toBeTruthy();
    expect(findButtonByLabel("Undo")).toBeUndefined();
    expect(findButtonByLabel("Redo")).toBeUndefined();
    expect(findButtonByLabel("Reset theme")).toBeUndefined();
    expect(findButtonByLabel("Copy share link")).toBeUndefined();
    expect(container.textContent).not.toContain("THEME TOOLS");
    expect(container.textContent).not.toContain("Theme studio");
    expect(container.textContent).not.toContain("Inherits project appearance");
  });

  it("renders distinct component scenarios without scene navigation", async () => {
    await renderPage();

    expect(container.textContent).toContain("Component preview");
    expect(container.textContent).toContain("Inputs");
    expect(container.textContent).toContain("Data display");
    expect(container.textContent).toContain("Tooltip");
    expect(container.textContent).toContain("Tabs");
    expect(container.textContent).toContain("Progress");
    expect(container.textContent).toContain("Preview");
    expect(findButton("Components")).toBeUndefined();
    expect(findButton("Dashboard")).toBeUndefined();
    expect(findButton("Forms")).toBeUndefined();
    expect(container.querySelector('[aria-label="Preview view"]')).toBeNull();
    expect(new URLSearchParams(window.location.search).has("preview")).toBe(
      false,
    );
  });

  it("shows validation feedback and disables export for an invalid Hex value", async () => {
    await renderPage();
    const hexInput = container.querySelector<HTMLInputElement>(
      'input[aria-label="Brand color hex value"]',
    )!;

    await setInputValue(hexInput, "#12");

    expect(hexInput.getAttribute("aria-invalid")).toBe("true");
    expect(container.textContent).toContain("Use a six-digit Hex color.");
    expect(findButton("Export")?.disabled).toBe(true);
  });

  it("exports generated CSS and React provider configuration", async () => {
    const writeText = installClipboard();
    await renderPage();
    await click(findButton("Export"));

    const dialog = document.querySelector<HTMLElement>('[role="dialog"]');
    expect(dialog?.textContent).toContain("Export theme");

    await click(findButton("Copy CSS", dialog!));
    const copiedCss = writeText.mock.calls[0]?.[0] as string;
    expect(copiedCss).toContain(
      getThemeCss(generateTheme({ brand: "#96683f" })),
    );
    expect(copiedCss).toContain('@import "velune/react/theme.css";');
    expect(copiedCss).toContain("--radius-sm: 10px;");
    expect(copiedCss).toContain("--radius-md: 10px;");

    await click(findButton("React", dialog!));
    await click(findButton("Copy React", dialog!));
    const copiedReact = writeText.mock.calls[1]?.[0] as string;
    expect(copiedReact).toContain("<ThemeProvider");
    expect(copiedReact).toContain('import "./velune-theme.css"');
    expect(copiedReact).toContain('theme="system"');
    expect(copiedReact).not.toContain("customTokens");
    expect(copiedReact).not.toContain("brandColor=");
    expect(copiedReact).not.toContain("base=");
  });

  it("does not export a playground-specific appearance", async () => {
    await renderPage();
    await click(findButton("Export"));

    const dialog = document.querySelector<HTMLElement>('[role="dialog"]');
    await click(findButton("React", dialog!));
    expect(dialog?.textContent).toContain('theme="system"');
    expect(dialog?.textContent).toContain('import "./velune-theme.css"');
    expect(dialog?.textContent).not.toContain("customTokens");
    expect(dialog?.textContent).not.toContain('theme="dark"');
    expect(dialog?.textContent).not.toContain("highContrast");
  });
});
