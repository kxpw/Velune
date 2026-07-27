// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Stack } from "./Stack";
import { Separator } from "../separator";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Stack a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Stack.displayName).toBe("Stack");
  });

  it("adds no implicit role when it stays a div", () => {
    render(<Stack data-testid="stack">Content</Stack>);

    const stack = screen.getByTestId("stack");
    expect(stack.tagName).toBe("DIV");
    expect(stack.getAttribute("role")).toBeNull();
    expect(stack.getAttribute("tabindex")).toBeNull();
  });

  it("keeps list semantics for the element requested through as", () => {
    render(
      <Stack as="ul" gap="2" aria-label="Steps">
        <li>Choose a plan</li>
        <li>Enter payment</li>
      </Stack>,
    );

    expect(screen.getByRole("list", { name: "Steps" }).tagName).toBe("UL");
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("passes arbitrary role and ARIA props through to the element", () => {
    render(
      <Stack role="group" aria-label="Contact preferences">
        <button type="button">Email</button>
      </Stack>,
    );

    expect(
      screen.getByRole("group", { name: "Contact preferences" }),
    ).toBeTruthy();
  });

  it("exposes interleaved dividers as separators between children", () => {
    render(
      <Stack divider={<Separator />}>
        <span>First</span>
        <span>Second</span>
        <span>Third</span>
      </Stack>,
    );

    expect(screen.getAllByRole("separator")).toHaveLength(2);
  });

  it("has no axe violations for a divided stack of controls", async () => {
    const { container } = render(
      <Stack gap="4" divider={<Separator />} role="group" aria-label="Account">
        <button type="button">Change email</button>
        <button type="button">Change password</button>
      </Stack>,
    );

    await expectNoAxeViolations(container);
  });
});
