// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Flex } from "./Flex";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Flex a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Flex.displayName).toBe("Flex");
  });

  it("adds no implicit role when it stays a div", () => {
    render(<Flex data-testid="flex">Content</Flex>);

    const flex = screen.getByTestId("flex");
    expect(flex.tagName).toBe("DIV");
    expect(flex.getAttribute("role")).toBeNull();
    expect(flex.getAttribute("tabindex")).toBeNull();
  });

  it("keeps the semantics of the element requested through as", () => {
    render(
      <Flex as="nav" aria-label="Breadcrumb" gap="2">
        <a href="#home">Home</a>
        <a href="#settings">Settings</a>
      </Flex>,
    );

    expect(screen.getByRole("navigation", { name: "Breadcrumb" }).tagName).toBe(
      "NAV",
    );
  });

  it("passes arbitrary role and ARIA props through to the element", () => {
    render(
      <Flex role="group" aria-label="Text style" aria-orientation="horizontal">
        <button type="button">Bold</button>
        <button type="button">Italic</button>
      </Flex>,
    );

    const group = screen.getByRole("group", { name: "Text style" });
    expect(group.getAttribute("aria-orientation")).toBe("horizontal");
  });

  it("leaves children individually reachable by role", () => {
    render(
      <Flex direction="column" gap="4">
        <button type="button">Cancel</button>
        <button type="button">Confirm</button>
      </Flex>,
    );

    expect(screen.getByRole("button", { name: "Cancel" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Confirm" })).toBeTruthy();
  });

  it("has no axe violations around grouped controls", async () => {
    const { container } = render(
      <Flex as="section" gap="4" align="center" aria-label="Toolbar">
        <button type="button">Bold</button>
        <button type="button">Italic</button>
        <label htmlFor="flex-font">Font</label>
        <input id="flex-font" />
      </Flex>,
    );

    await expectNoAxeViolations(container);
  });
});
