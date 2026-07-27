// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Badge } from "./Badge";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Badge a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Badge.displayName).toBe("Badge");
  });

  it("has no axe violations when attached to a control", async () => {
    const { container } = render(
      <Badge count={4}>
        <button type="button">Inbox</button>
      </Badge>,
    );

    await expectNoAxeViolations(container);
  });

  it("leaves the attached control's accessible name untouched", () => {
    render(
      <Badge count={4}>
        <button type="button">Inbox</button>
      </Badge>,
    );

    expect(screen.getByRole("button", { name: "Inbox" })).toBeTruthy();
  });

  it("hides the dot indicator from assistive technology", async () => {
    const { container } = render(
      <Badge dot>
        <button type="button">Notifications</button>
      </Badge>,
    );

    const pill = container.querySelector('[data-dot="true"]')!;
    expect(pill.getAttribute("aria-hidden")).toBe("true");
    await expectNoAxeViolations(container);
  });

  it("preserves a consumer-supplied role and accessible name", async () => {
    const { container } = render(
      <Badge count={4} role="status" aria-label="4 unread messages" />,
    );

    const badge = screen.getByRole("status", { name: "4 unread messages" });
    expect(badge).toBe(container.firstElementChild);
    expect(badge.textContent).toBe("4");
    await expectNoAxeViolations(container);
  });
});
