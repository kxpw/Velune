// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Kbd } from "./Kbd";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Kbd a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Kbd.displayName).toBe("Kbd");
  });

  it("has no axe violations inline or as a labelled chord", async () => {
    const { container } = render(
      <p>
        Press <Kbd>Ctrl</Kbd> + <Kbd aria-label="K key">K</Kbd> to search.
      </p>,
    );

    await expectNoAxeViolations(container);
  });

  it("renders a native kbd element so the key is announced as input", () => {
    const { container } = render(<Kbd>Esc</Kbd>);

    const kbd = container.firstElementChild!;
    expect(kbd.tagName).toBe("KBD");
    expect(kbd.textContent).toBe("Esc");
  });

  it("preserves an explicit accessible name", () => {
    render(
      <Kbd aria-label="Control key" data-testid="kbd">
        Ctrl
      </Kbd>,
    );

    expect(screen.getByTestId("kbd").getAttribute("aria-label")).toBe(
      "Control key",
    );
  });

  it("stays in the accessibility tree as readable text by default", () => {
    const { container } = render(<Kbd size="sm">⌘</Kbd>);

    const kbd = container.firstElementChild!;
    expect(kbd.getAttribute("aria-hidden")).toBeNull();
    expect(kbd.getAttribute("role")).toBeNull();
  });
});
