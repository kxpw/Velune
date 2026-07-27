// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Accordion } from "./Accordion";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

function renderAccordion(
  props: {
    defaultValue?: string;
    value?: string;
    onValueChange?: (value: string) => void;
    orientation?: "horizontal" | "vertical";
  } = {},
) {
  return render(
    <Accordion type="single" defaultValue="billing" {...props}>
      <Accordion.Item value="billing">
        <Accordion.Trigger>Billing</Accordion.Trigger>
        <Accordion.Content forceMount>
          <button type="button">Update card</button>
        </Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="security">
        <Accordion.Trigger>Security</Accordion.Trigger>
        <Accordion.Content forceMount>Two-factor settings</Accordion.Content>
      </Accordion.Item>
    </Accordion>,
  );
}

describe("Accordion a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Accordion.displayName).toBe("Accordion");
  });

  it("has no axe violations with an expanded and a collapsed item", async () => {
    const { container } = renderAccordion();

    await expectNoAxeViolations(container);
  });

  it("wires each trigger to the region it discloses", () => {
    renderAccordion();

    const trigger = screen.getByRole("button", { name: "Billing" });
    const region = screen.getByRole("region", { name: "Billing" });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(trigger.getAttribute("aria-controls")).toBe(region.id);
    expect(region.getAttribute("aria-labelledby")).toBe(trigger.id);
  });

  it("toggles aria-expanded and hides collapsed content from assistive technology", () => {
    renderAccordion();
    const billing = screen.getByRole("button", { name: "Billing" });
    const security = screen.getByRole("button", { name: "Security" });

    const securityContent = document.getElementById(
      security.getAttribute("aria-controls")!,
    )!;
    expect(security.getAttribute("aria-expanded")).toBe("false");
    expect(securityContent.getAttribute("aria-hidden")).toBe("true");
    expect(securityContent.hasAttribute("inert")).toBe(true);

    fireEvent.click(security);

    expect(security.getAttribute("aria-expanded")).toBe("true");
    expect(securityContent.getAttribute("aria-hidden")).toBeNull();
    expect(securityContent.hasAttribute("inert")).toBe(false);
    expect(billing.getAttribute("aria-expanded")).toBe("false");
  });

  it("moves focus between triggers with arrow keys", () => {
    renderAccordion();
    const billing = screen.getByRole("button", { name: "Billing" });
    const security = screen.getByRole("button", { name: "Security" });
    billing.focus();

    fireEvent.keyDown(billing, { key: "ArrowDown" });
    expect(document.activeElement).toBe(security);

    fireEvent.keyDown(security, { key: "ArrowUp" });
    expect(document.activeElement).toBe(billing);
  });

  it("marks disabled items as unavailable to keyboard users", async () => {
    const { container } = render(
      <Accordion>
        <Accordion.Item value="archived" disabled>
          <Accordion.Trigger>Archived</Accordion.Trigger>
          <Accordion.Content forceMount>Archived settings</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    const trigger = screen.getByRole("button", {
      name: "Archived",
      hidden: true,
    }) as HTMLButtonElement;
    expect(trigger.disabled).toBe(true);
    await expectNoAxeViolations(container);
  });
});
