import { readFile, readdir } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { tokens } from "./tokens";

const themeEntryCss = await readFile(
  new URL("./index.css", import.meta.url),
  "utf8",
);
const resetCss = await readFile(
  new URL("./reset.css", import.meta.url),
  "utf8",
);
const componentStylesCss = await readFile(
  new URL("../component-styles.css", import.meta.url),
  "utf8",
);
const tokensCss = await readFile(
  new URL("./tokens.css", import.meta.url),
  "utf8",
);
const baseCss = await readFile(new URL("./style.css", import.meta.url), "utf8");
const foundationCss = await readFile(
  new URL("./foundation.css", import.meta.url),
  "utf8",
);
const buttonCss = await readFile(
  new URL("./components/button.css", import.meta.url),
  "utf8",
);
const controlCss = await readFile(
  new URL("./components/control.css", import.meta.url),
  "utf8",
);
const inputTokenCss = await readFile(
  new URL("./components/input.css", import.meta.url),
  "utf8",
);
const focusCss = await readFile(
  new URL("./components/focus.css", import.meta.url),
  "utf8",
);
const spinnerCss = await readFile(
  new URL("./components/spinner.css", import.meta.url),
  "utf8",
);
const switchTokenCss = await readFile(
  new URL("./components/switch.css", import.meta.url),
  "utf8",
);
const tailwindCss = await readFile(
  new URL("../tailwind.css", import.meta.url),
  "utf8",
);
const tagCss = await readFile(
  new URL("../tag/Tag.css", import.meta.url),
  "utf8",
);

describe("theme CSS coverage", () => {
  it("defines the canonical native CSS entry and cascade order", () => {
    expect(themeEntryCss).toContain(
      "@layer reset, tokens, base, components, utilities;",
    );
    expect(
      Array.from(
        themeEntryCss.matchAll(/@import\s+"([^"]+)"(?:\s+layer\(([^)]+)\))?;/g),
        (match) => [match[1], match[2] ?? null],
      ),
    ).toEqual([
      ["./reset.css", "reset"],
      ["./tokens.css", "tokens"],
      ["./style.css", "base"],
      ["../component-styles.css", null],
    ]);
    expect(componentStylesCss).not.toContain("@tailwind");
    expect(componentStylesCss).not.toContain("@theme");
  });

  it("provides a minimal reset and accessibility baseline", () => {
    expect(resetCss).toContain("box-sizing: border-box");
    expect(resetCss).toContain("font: inherit");
    expect(resetCss).toContain("cursor: pointer");
    expect(baseCss).toContain(":focus-visible");
    expect(baseCss).toContain("outline: 2px solid var(--color-focus-ring)");
    expect(baseCss).toContain("(prefers-reduced-motion: reduce)");
    expect(baseCss).toContain('[data-reduced-motion="true"]');
    expect(baseCss).toContain("animation-duration: 0.01ms !important");
    expect(baseCss).toContain("transition-duration: 0.01ms !important");
  });

  it("keeps Tailwind utilities as an optional compatibility adapter", () => {
    expect(tailwindCss).toContain(
      '@import "./theme/index.css" layer(components);',
    );
    expect(tailwindCss).not.toContain('@source "./**/*.tsx"');
    expect(tailwindCss).not.toContain('@source "./**/*.mjs"');
    expect(tailwindCss).toContain("@theme inline");
    expect(tailwindCss).not.toContain("@keyframes gs-");
  });

  it("aggregates foundation and component sheets without inlining values", () => {
    expect(tokensCss).toContain('@import "./foundation.css";');
    expect(tokensCss).toContain('@import "./components/alert.css";');
    expect(tokensCss).toContain('@import "./components/button.css";');
    expect(tokensCss).toContain('@import "./components/toast.css";');
    expect(tokensCss).not.toContain("--color-canvas:");
    expect(tokensCss).not.toContain("--button-bg-danger-active:");
    expect(tokensCss).not.toContain("--spinner-duration:");
  });

  it("defines explicit and system color schemes", () => {
    expect(foundationCss).toContain(':root:not([data-theme="light"])');
    expect(foundationCss).toContain("(prefers-color-scheme: dark)");
    expect(foundationCss).toContain('[data-theme="dark"]');
    expect(baseCss).toContain("color-scheme: light dark");
    expect(baseCss).toContain("color-scheme: light");
    expect(baseCss).toContain("color-scheme: dark");
    expect(baseCss).toContain(':root[data-high-contrast="true"]');
    expect(baseCss).toContain('.gs-theme-root[data-high-contrast="true"]');
    expect(baseCss).toContain('.gs-theme-root[data-theme="system"]');
  });

  it("defines accessibility theme overrides", () => {
    expect(foundationCss).toContain('[data-high-contrast="true"]');
    expect(foundationCss).toContain("(forced-colors: active)");
    expect(foundationCss).toContain("--color-canvas: Canvas !important");
    expect(foundationCss).not.toContain("@font-face");
    expect(foundationCss).not.toContain("outline: 2px solid Highlight");
    expect(baseCss).toContain("@font-face");
    expect(baseCss).toContain("outline: 2px solid Highlight");
    expect(foundationCss).toContain("(prefers-reduced-motion: reduce)");
    expect(foundationCss).toContain('[data-reduced-motion="true"]');
  });

  it("defines porcelain surface, typography, elevation, and motion tokens", () => {
    expect(foundationCss).toContain("--color-canvas: var(--color-neutral-50)");
    expect(foundationCss).toContain("--color-surface: var(--color-neutral-25)");
    expect(foundationCss).toContain(
      "--color-surface-mist: var(--color-neutral-100)",
    );
    expect(foundationCss).toContain("--color-primary: var(--color-biscuit)");
    expect(foundationCss).toContain(
      "--color-primary-strong: var(--color-biscuit-700)",
    );
    expect(foundationCss).toContain("--color-biscuit:");
    expect(foundationCss).toContain("--font-size-4xl:");
    expect(foundationCss).not.toContain("--font-size-display:");
    expect(foundationCss).toContain("--radius-md: 10px");
    expect(foundationCss).toContain("--radius-xl: 24px");
    expect(foundationCss).toContain("--easing-enter:");
    expect(foundationCss).toContain("--easing-exit:");
    expect(foundationCss).not.toContain("--spacing-sm:");
    expect(foundationCss).toContain("--line-height-body: 24px");
    expect(foundationCss).toContain("--line-height-none: 1");
    expect(foundationCss).toContain("--space-11: 44px");
    expect(foundationCss).not.toContain("--control-hit-target:");
    expect(foundationCss).toContain("--shadow-level-3:");
    expect(foundationCss).toContain("--shadow-level-4:");
    expect(foundationCss).toContain("--duration-fast: 150ms");
    expect(foundationCss).toContain("--duration-press: 120ms");
    expect(foundationCss).not.toContain("--shadow-glow:");
    expect(foundationCss).not.toContain("--easing-bounce:");
  });

  it("aliases light and dark semantic colors through the primitive ramp", () => {
    const bareHex = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
    for (const mode of ["light", "dark", "highContrast"] as const) {
      for (const [name, value] of Object.entries(tokens.semantic[mode])) {
        if (!name.startsWith("color-")) continue;
        expect(bareHex.test(value), `${mode}.${name} = ${value}`).toBe(false);
      }
    }
    expect(tokens.semantic.light["color-primary"]).toBe("{color-biscuit}");
    expect(tokens.semantic.dark["color-primary"]).toBe("{color-biscuit-300}");
    expect(tokens.reference["color-biscuit"]).toMatch(/^oklch\(/);
  });

  it("flips elevation shadows to neutral black under dark theme", async () => {
    const shadowCss = await readFile(
      new URL("./foundations/shadow.css", import.meta.url),
      "utf8",
    );

    // Light porcelain uses a warm brown tint; dark must not keep that tint or
    // elevated surfaces look muddy on near-black canvases.
    expect(shadowCss).toContain("rgb(40 30 20 / 5%)");
    expect(shadowCss).toContain('[data-theme="dark"]');
    expect(shadowCss).toContain("rgb(0 0 0 / 5%)");
    expect(shadowCss).toContain("rgb(0 0 0 / 6%)");
    expect(shadowCss).toContain("rgb(0 0 0 / 12%)");
    expect(shadowCss).not.toMatch(/\[data-theme="dark"\][\s\S]*rgb\(40 30 20/);

    expect(foundationCss).toContain("rgb(0 0 0 / 5%)");
    expect(Object.keys(tokens.shadowDark).sort()).toEqual(
      Object.keys(tokens.shadow).sort(),
    );
  });

  it("styles both document and nested theme roots", () => {
    expect(baseCss).toContain(":where([data-theme])");
    expect(baseCss).toContain(".gs-theme-root");
    expect(baseCss).toContain('data-theme="light"');
    expect(baseCss).toContain('data-theme="dark"');
    expect(foundationCss).toContain('.gs-theme-root[data-theme="light"]');
    expect(foundationCss).toContain('.gs-theme-root[data-theme="system"]');
  });

  it("keeps shared colors out of component token scopes", () => {
    expect(spinnerCss.match(/--spinner-duration:/g)).toHaveLength(1);
    expect(foundationCss).not.toContain("--button-spinner-duration:");
    expect(foundationCss).not.toContain("--button-padding-x:");
    expect(foundationCss).not.toContain("--button-bg-primary:");
    expect(foundationCss).not.toContain("--button-border-width:");
    expect(controlCss).toContain("--control-border-width:");
    expect(focusCss).toContain("--focus-ring-invalid:");
    expect(foundationCss).toContain("--color-on-primary:");
    expect(foundationCss).toContain("--space-0\\.5:");
    expect(foundationCss).toContain("--space-1\\.5:");
    expect(foundationCss).toContain("--space-2\\.5:");
    expect(inputTokenCss).toContain(
      "--input-padding-y-sm: var(--space-1\\.5);",
    );
    expect(inputTokenCss).toContain(
      "--input-padding-y-lg: var(--space-2\\.5);",
    );
    expect(switchTokenCss).toContain(
      "--switch-padding-sm: var(--space-0\\.5);",
    );
    expect(
      Object.entries(tokens.component)
        .filter(([name]) =>
          /^(button|card|alert|navigation|table|pagination)-/.test(name),
        )
        .map(([, value]) => value)
        .filter((value) => /^#/.test(value)),
    ).toEqual([]);
  });

  it("keeps tag tones readable on their subtle surfaces", () => {
    expect(tagCss).toContain("border-radius: var(--radius-sm)");
    expect(tagCss).toContain("line-height: var(--line-height-none)");
    expect(
      tagCss.match(
        /outline: var\(--focus-ring-width\) solid var\(--color-border-focus\)/g,
      ),
    ).toHaveLength(2);
    expect(tagCss).toContain("background: Highlight;");
    expect(tagCss).toContain("color: HighlightText;");

    for (const [tone, strength] of [
      ["primary", "var(--color-border-focus) 12%"],
      ["success", "var(--color-success) 12%"],
      ["warning", "var(--color-warning) 14%"],
      ["error", "var(--color-error) 12%"],
      ["info", "var(--color-info) 12%"],
    ] as const) {
      const rule = new RegExp(
        `\\.gs-tag-tone-${tone}\\s*\\{[\\s\\S]*?${strength.replace(/[()%-]/g, "\\$&")}[\\s\\S]*?color: var\\(--color-text-primary\\);[\\s\\S]*?\\}`,
      );
      expect(tagCss).toMatch(rule);
    }
  });

  it("separates shared and component-specific theme tokens", () => {
    expect(foundationCss).toContain("--color-primary:");
    expect(foundationCss).not.toContain("--button-bg-primary:");
    expect(buttonCss).toContain("--button-bg-danger-active:");
    expect(buttonCss).toContain("--button-bg-primary:");
    expect(buttonCss).not.toContain("--input-bg:");
  });

  it("keeps namespaced color aliases for component internals", () => {
    expect(tailwindCss).toContain("--color-gs-surface: var(--color-surface);");
    expect(tailwindCss).toContain(
      "--color-gs-border-default: var(--color-border-default);",
    );
    expect(tailwindCss).toContain(
      "--color-gs-text-accent: var(--color-text-accent);",
    );
    expect(tailwindCss).toContain(
      "--color-gs-action-hover: var(--color-action-hover);",
    );
  });

  it("does not point Tailwind aliases at deleted theme tokens", () => {
    const defined = new Set<string>();
    const collectNames = (value: unknown) => {
      if (!value || typeof value !== "object") return;
      for (const [name, child] of Object.entries(value)) {
        if (typeof child === "string") defined.add(`--${name}`);
        else collectNames(child);
      }
    };
    collectNames(tokens);

    const dangling = Array.from(
      tailwindCss.matchAll(
        /--(?:color|spacing|text|border-width)-gs-[^:]+:\s*var\((--[^,)]+)\);/g,
      ),
      // CSS may escape `.` in custom properties (`--space-1\.5`); token
      // maps keep the unescaped key (`space-1.5`).
      (match) => match[1]!.replace(/\\(.)/g, "$1"),
    ).filter((name) => !name.startsWith("--gs-") && !defined.has(name));

    expect(dangling).toEqual([]);
  });

  it("exposes concise semantic color utilities to applications", () => {
    expect(tailwindCss).toContain(
      "--color-gs-text: var(--color-text-primary);",
    );
    expect(tailwindCss).toContain(
      "--color-gs-text-secondary: var(--color-text-secondary);",
    );
    expect(tailwindCss).toContain(
      "--color-gs-text-accent: var(--color-text-accent);",
    );
    expect(tailwindCss).toContain(
      "--color-gs-border-default: var(--color-border-default);",
    );
    expect(tailwindCss).toContain("--color-gs-canvas: var(--color-canvas);");
    expect(tailwindCss).not.toContain("--color-gs-bg:");
    expect(tailwindCss).not.toContain("--color-gs-text-muted:");
    expect(tailwindCss).not.toContain("--color-gs-surface-mist-hover:");
    expect(tailwindCss).not.toContain("--color-gs-error-tint:");
    expect(tailwindCss).not.toContain("--color-gs-error-muted:");
    expect(tailwindCss).not.toContain("--color-gs-surface-muted:");
    expect(tailwindCss).not.toContain("@utility outline-gs-focus");
    expect(tailwindCss).not.toContain("@utility bg-gs-text-secondary");
    expect(tailwindCss).toContain("@utility border-gs-focus");
  });

  it("exposes concise foundation token utilities", () => {
    expect(tailwindCss).toContain("--radius-gs-none: var(--radius-none);");
    expect(tailwindCss).toContain("--radius-gs-xs: var(--radius-xs);");
    expect(tailwindCss).toContain("--radius-gs-sm: var(--radius-sm);");
    expect(tailwindCss).toContain("--radius-gs-lg: var(--radius-lg);");
    expect(tailwindCss).toContain("--radius-gs-full: var(--radius-full);");
    expect(tailwindCss).toContain("--radius-gs-md: var(--radius-md);");
    expect(tailwindCss).toContain("--radius-gs-xl: var(--radius-xl);");
    expect(tailwindCss).toContain("--shadow-gs-1: var(--shadow-level-1);");
    expect(tailwindCss).toContain("--shadow-gs-2: var(--shadow-level-2);");
    expect(tailwindCss).toContain("--shadow-gs-3: var(--shadow-level-3);");
    expect(tailwindCss).toContain("--shadow-gs-4: var(--shadow-level-4);");
    expect(tailwindCss).toContain("--shadow-gs-0: var(--shadow-level-0);");
    expect(tailwindCss).toContain(
      "--leading-gs-none: var(--line-height-none);",
    );
    expect(tailwindCss).toContain("--tracking-gs-normal: 0;");
    expect(tailwindCss).toContain("--z-index-gs-modal: var(--z-modal);");
    expect(tailwindCss).toContain("--z-index-gs-popover: var(--z-popover);");
    expect(tailwindCss).toContain("--z-index-gs-toast: var(--z-toast);");
    expect(tailwindCss).toContain("--spacing-gs-4: var(--space-4);");
    expect(tailwindCss).not.toContain("--spacing-gs-sm:");
    expect(tailwindCss).toContain(
      "--transition-duration-gs-fast: var(--duration-fast);",
    );
  });

  it("does not expose per-component radius aliases", () => {
    expect(tailwindCss).not.toMatch(/--radius-gs-\w+-radius:/);
  });

  it("does not expose per-component shadow or z-index aliases", () => {
    expect(tailwindCss).not.toMatch(/--shadow-gs-\w+-shadow:/);
    expect(tailwindCss).not.toContain("--z-index-gs-datepicker:");
    expect(tailwindCss).not.toContain("--z-index-gs-select:");
    expect(tailwindCss).not.toContain("--z-index-gs-tooltip:");
  });

  it("does not expose pure component font/space passthrough aliases", () => {
    expect(tailwindCss).not.toContain("--text-gs-button-font-size:");
    expect(tailwindCss).not.toContain("--spacing-gs-button-height-md:");
    expect(tailwindCss).not.toContain("--font-weight-gs-button-font-weight:");
    expect(tailwindCss).not.toContain("--spacing-gs-avatar-size-md:");
    expect(tailwindCss).not.toMatch(/--spacing-gs-space-\d+:/);
    expect(tailwindCss).not.toMatch(/--spacing-gs-font-size-/);
  });

  it("exposes reusable inheritance utilities", () => {
    expect(tailwindCss).toContain("@utility font-inherit");
    expect(tailwindCss).toContain("@utility text-size-inherit");
    expect(tailwindCss).toContain("@utility leading-inherit");
    expect(tailwindCss).toContain("@utility rounded-inherit");
  });

  it("preserves every foundation declaration across generated slices", async () => {
    const foundationDirectory = new URL("./foundations/", import.meta.url);
    const sliceFiles = (await readdir(foundationDirectory)).filter((name) =>
      name.endsWith(".css"),
    );
    const slices = await Promise.all(
      sliceFiles.map((name) =>
        readFile(new URL(name, foundationDirectory), "utf8"),
      ),
    );

    expect(sliceFiles.length).toBeGreaterThan(1);
    expect(slices.every((css) => extractDeclarations(css).length > 0)).toBe(
      true,
    );
    expect(slices.flatMap(extractDeclarations).sort()).toEqual(
      extractDeclarations(foundationCss).sort(),
    );
  });
});

function extractDeclarations(css: string): string[] {
  return Array.from(css.matchAll(/--[a-z0-9-]+\s*:[^;]+;/g), (match) =>
    match[0].replace(/\s+/g, " "),
  );
}
