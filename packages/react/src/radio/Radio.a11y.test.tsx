// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Radio } from "./Radio";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Radio a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Radio.displayName).toBe("Radio");
    expect(Radio.Group.displayName).toBe("Radio.Group");
  });

  it("exposes separate option names and descriptions inside a named group", () => {
    render(
      <Radio.Group aria-label="Delivery speed">
        <Radio value="standard">
          Standard
          <Radio.Description>Three to five days</Radio.Description>
        </Radio>
      </Radio.Group>,
    );

    expect(
      screen.getByRole("radio", {
        name: "Standard",
        description: "Three to five days",
      }),
    ).toBeTruthy();
  });

  it("has no axe violations for a composed, invalid group", async () => {
    const { container } = render(
      <Radio.Group defaultValue="standard" required>
        <Radio.Group.Label>Delivery speed</Radio.Group.Label>
        <Radio.Group.Description>Choose one option.</Radio.Group.Description>
        <Radio.Group.ErrorMessage>
          Pick a delivery speed.
        </Radio.Group.ErrorMessage>
        <Radio value="standard">
          Standard
          <Radio.Description>Three to five days</Radio.Description>
        </Radio>
        <Radio value="express" disabled>
          Express
        </Radio>
      </Radio.Group>,
    );

    await expectNoAxeViolations(container);
  });

  it("has no axe violations for a horizontal aria-labelled group", async () => {
    const { container } = render(
      <Radio.Group aria-label="Plans" orientation="horizontal">
        <Radio value="free">Free</Radio>
        <Radio value="pro">Pro</Radio>
      </Radio.Group>,
    );

    await expectNoAxeViolations(container);
  });

  it("exposes radiogroup semantics, orientation, and required state", () => {
    render(
      <Radio.Group required orientation="horizontal">
        <Radio.Group.Label>Plans</Radio.Group.Label>
        <Radio value="free">Free</Radio>
        <Radio value="pro">Pro</Radio>
      </Radio.Group>,
    );

    const group = screen.getByRole("radiogroup", { name: "Plans" });
    expect(group.getAttribute("aria-orientation")).toBe("horizontal");
    expect(group.getAttribute("aria-required")).toBe("true");
    expect(
      screen
        .getAllByRole("radio")
        .every((radio) => (radio as HTMLInputElement).required),
    ).toBe(true);
  });

  it("links group description and error to the group and marks options invalid", () => {
    render(
      <Radio.Group defaultValue="free">
        <Radio.Group.Label>Plans</Radio.Group.Label>
        <Radio.Group.Description>Choose one option.</Radio.Group.Description>
        <Radio.Group.ErrorMessage>Pick a plan.</Radio.Group.ErrorMessage>
        <Radio value="free">Free</Radio>
      </Radio.Group>,
    );

    const group = screen.getByRole("radiogroup", { name: "Plans" });
    const describedBy = group.getAttribute("aria-describedby")!.split(" ");

    expect(group.getAttribute("aria-invalid")).toBe("true");
    expect(describedBy).toContain(screen.getByText("Choose one option.").id);
    expect(describedBy).toContain(screen.getByRole("alert").id);
    expect(
      screen.getByRole("radio", { name: "Free" }).getAttribute("aria-invalid"),
    ).toBe("true");
  });

  it("moves selection with the arrow keys inside the group", () => {
    render(
      <Radio.Group defaultValue="free" orientation="horizontal">
        <Radio value="free">Free</Radio>
        <Radio value="pro">Pro</Radio>
      </Radio.Group>,
    );

    const free = screen.getByRole("radio", { name: "Free" });
    const pro = screen.getByRole("radio", { name: "Pro" });
    free.focus();
    fireEvent.keyDown(free, { key: "ArrowRight" });

    expect(document.activeElement).toBe(pro);
    expect((pro as HTMLInputElement).checked).toBe(true);
  });
});
