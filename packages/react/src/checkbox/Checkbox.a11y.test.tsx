// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Checkbox } from "./Checkbox";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Checkbox a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Checkbox.displayName).toBe("Checkbox");
    expect(Checkbox.Group.displayName).toBe("Checkbox.Group");
  });

  it("exposes separate accessible name and description", () => {
    render(
      <Checkbox>
        Product updates
        <Checkbox.Description>Weekly release notes</Checkbox.Description>
      </Checkbox>,
    );

    expect(
      screen.getByRole("checkbox", {
        name: "Product updates",
        description: "Weekly release notes",
      }),
    ).toBeTruthy();
  });

  it("has no axe violations for a standalone checkbox", async () => {
    const { container } = render(
      <Checkbox required>
        Product updates
        <Checkbox.Description>Weekly release notes</Checkbox.Description>
      </Checkbox>,
    );

    await expectNoAxeViolations(container);
  });

  it("has no axe violations for a composed, invalid group", async () => {
    const { container } = render(
      <Checkbox.Group defaultValue={["search"]}>
        <Checkbox.Group.Label>Features</Checkbox.Group.Label>
        <Checkbox.Group.Description>
          Pick any features.
        </Checkbox.Group.Description>
        <Checkbox.Group.ErrorMessage>
          Select at least one feature.
        </Checkbox.Group.ErrorMessage>
        <Checkbox value="search">Search</Checkbox>
        <Checkbox value="export" disabled>
          Export
        </Checkbox>
      </Checkbox.Group>,
    );

    await expectNoAxeViolations(container);
  });

  it("names a label-less checkbox from aria-label", () => {
    render(<Checkbox aria-label="Select all rows" />);

    expect(
      screen.getByRole("checkbox", { name: "Select all rows" }),
    ).toBeTruthy();
  });

  it("reports indeterminate selection as mixed", () => {
    render(<Checkbox indeterminate>Select all</Checkbox>);

    const input = screen.getByRole("checkbox", {
      name: "Select all",
    }) as HTMLInputElement;
    expect(input.getAttribute("aria-checked")).toBe("mixed");
    expect(input.indeterminate).toBe(true);
  });

  it("wires group label, description, error, and invalid state together", () => {
    render(
      <Checkbox.Group defaultValue={[]}>
        <Checkbox.Group.Label>Features</Checkbox.Group.Label>
        <Checkbox.Group.Description>
          Pick any features.
        </Checkbox.Group.Description>
        <Checkbox.Group.ErrorMessage>
          Select at least one feature.
        </Checkbox.Group.ErrorMessage>
        <Checkbox value="search">Search</Checkbox>
      </Checkbox.Group>,
    );

    const group = screen.getByRole("group", { name: "Features" });
    const describedBy = group.getAttribute("aria-describedby")!.split(" ");

    expect(group.getAttribute("aria-invalid")).toBe("true");
    expect(describedBy).toContain(screen.getByText("Pick any features.").id);
    expect(describedBy).toContain(screen.getByRole("alert").id);
    expect(
      screen
        .getByRole("checkbox", { name: "Search" })
        .getAttribute("aria-invalid"),
    ).toBe("true");
  });

  it("toggles from the keyboard through the native control", () => {
    render(<Checkbox defaultChecked={false}>Product updates</Checkbox>);

    const input = screen.getByRole("checkbox", {
      name: "Product updates",
    }) as HTMLInputElement;
    input.focus();
    expect(document.activeElement).toBe(input);

    fireEvent.click(input);

    expect(input.checked).toBe(true);
  });
});
