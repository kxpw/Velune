// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Separator } from "./Separator";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Separator a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Separator.displayName).toBe("Separator");
  });

  it("has no axe violations in its plain, vertical, and labeled forms", async () => {
    const { container } = render(
      <>
        <Separator />
        <Separator orientation="vertical" />
        <Separator align="start">Details</Separator>
      </>,
    );

    await expectNoAxeViolations(container);
  });

  it("exposes separator semantics with its orientation", () => {
    render(<Separator orientation="vertical" />);

    expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe(
      "vertical",
    );
  });

  it("keeps a consumer-supplied accessible name", () => {
    render(<Separator aria-label="Section break" />);

    expect(
      screen.getByRole("separator", { name: "Section break" }),
    ).toBeTruthy();
  });

  it("stays a separator even when a conflicting role is passed", () => {
    render(<Separator role="presentation" />);

    expect(screen.getByRole("separator")).toBeTruthy();
  });

  it("leaves a labeled divider's text readable rather than hiding it", () => {
    render(<Separator>Billing</Separator>);

    const separator = screen.getByRole("separator");
    expect(separator.getAttribute("aria-hidden")).toBeNull();
    expect(screen.getByText("Billing")).toBeTruthy();
  });
});
