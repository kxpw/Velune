// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Button } from "./Button";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Button a11y", () => {
  it("uses a native button root", () => {
    expect(Button.displayName).toBe("Button");
  });

  it("has no axe violations across its labelled forms", async () => {
    const { container } = render(
      <>
        <Button>Save</Button>
        <Button disabled>Delete</Button>
        <Button loading>Saving</Button>
        <Button aria-label="Add item">
          <Button.Leading>
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" />
          </Button.Leading>
        </Button>
        <Button as="a" href="/settings">
          Settings
        </Button>
      </>,
    );

    await expectNoAxeViolations(container);
  });

  it("requires an explicit name for icon-only buttons", () => {
    render(
      <Button aria-label="Delete project">
        <Button.Leading>
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" />
        </Button.Leading>
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Delete project" });
    expect(button.getAttribute("data-icon-only")).toBe("true");
    expect(button.textContent).toBe("");
  });

  it("marks loading buttons busy and blocks them from focus", () => {
    render(<Button loading>Saving</Button>);

    const button = screen.getByRole("button", { name: "Saving" });
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect((button as HTMLButtonElement).disabled).toBe(true);
    expect(
      button.querySelector(".gs-button-spinner")!.getAttribute("aria-hidden"),
    ).toBe("true");
  });

  it("keeps the label in the accessibility tree while loading", () => {
    render(<Button loading>Publishing</Button>);

    expect(screen.getByRole("button", { name: "Publishing" })).toBeTruthy();
  });

  it("does not report merely disabled buttons as busy", () => {
    render(<Button disabled>Delete</Button>);

    const button = screen.getByRole("button", { name: "Delete" });
    expect((button as HTMLButtonElement).disabled).toBe(true);
    expect(button.hasAttribute("aria-busy")).toBe(false);
  });

  it("exposes href-less anchors as buttons and honors a supplied tabIndex", () => {
    render(
      <Button as="a" tabIndex={0}>
        Open panel
      </Button>,
    );

    const trigger = screen.getByRole("button", { name: "Open panel" });
    expect(trigger.tagName).toBe("A");
    expect(trigger.getAttribute("tabindex")).toBe("0");
  });

  it("removes disabled anchors from the tab order and marks them disabled", () => {
    render(
      <Button as="a" href="/settings" disabled>
        Settings
      </Button>,
    );

    const link = screen.getByRole("link", { name: "Settings" });
    expect(link.getAttribute("aria-disabled")).toBe("true");
    expect(link.getAttribute("tabindex")).toBe("-1");
  });
});
