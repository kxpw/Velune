// @vitest-environment jsdom

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CopyButton } from "./CodePanel";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT =
    true;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.restoreAllMocks();
});

async function renderCopyButton() {
  await act(async () => root.render(<CopyButton value="pnpm add velune" />));
  return container.querySelector("button")!;
}

describe("CopyButton", () => {
  it("announces a successful copy", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    const button = await renderCopyButton();

    await act(async () => button.click());

    expect(writeText).toHaveBeenCalledWith("pnpm add velune");
    expect(button.getAttribute("aria-label")).toBe("Code copied");
    expect(button.textContent).toContain("Code copied to clipboard");
  });

  it("announces a clipboard failure", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error("denied")) },
    });
    const button = await renderCopyButton();

    await act(async () => button.click());

    expect(button.getAttribute("aria-label")).toBe("Unable to copy code");
    expect(button.textContent).toContain("Unable to copy code");
  });
});
