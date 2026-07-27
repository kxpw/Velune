// @vitest-environment jsdom

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { getThemeScript } from "@velune/hooks";
import { ThemeScript } from "./ThemeScript";

afterEach(cleanup);

describe("ThemeScript", () => {
  it("renders the bootstrap script from getThemeScript", () => {
    const { container } = render(<ThemeScript />);
    const script = container.querySelector("script");
    expect(script?.innerHTML).toBe(getThemeScript());
  });

  it("forwards storageKey, defaultTheme, and nonce", () => {
    const { container } = render(
      <ThemeScript
        storageKey="app-theme"
        defaultTheme="dark"
        nonce="theme-nonce"
      />,
    );
    const script = container.querySelector("script");
    expect(script?.getAttribute("nonce")).toBe("theme-nonce");
    expect(script?.innerHTML).toBe(
      getThemeScript({ storageKey: "app-theme", defaultTheme: "dark" }),
    );
  });

  it("keeps the docs shell bootstrap aligned with getThemeScript defaults", () => {
    const html = readFileSync(
      resolve(import.meta.dirname, "../../../../apps/docs/index.html"),
      "utf8",
    );

    expect(html).toContain(getThemeScript());
  });
});
