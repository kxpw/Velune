// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Select } from "./Select";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Select a11y", () => {
  it("connects its label, descriptions, and validation state", () => {
    render(
      <Select required invalid>
        <Select.Label>Status</Select.Label>
        <Select.Description>Choose the current status.</Select.Description>
        <Select.ErrorMessage>A status is required.</Select.ErrorMessage>
        <Select.Trigger />
        <Select.Content>
          <Select.Item value="ready">Ready</Select.Item>
        </Select.Content>
      </Select>,
    );

    const control = screen.getByRole("combobox", { name: "Status" });
    const describedBy = control.getAttribute("aria-describedby")!.split(" ");
    expect(control.getAttribute("aria-required")).toBe("true");
    expect(control.getAttribute("aria-invalid")).toBe("true");
    expect(describedBy).toContain(
      screen.getByText("Choose the current status.").id,
    );
    expect(describedBy).toContain(screen.getByRole("alert").id);
  });

  it("has no axe violations closed and open", async () => {
    render(
      <Select defaultValue="ready" searchable>
        <Select.Label>Status</Select.Label>
        <Select.Description>Choose the current status.</Select.Description>
        <Select.Trigger />
        <Select.Content>
          <Select.Item value="ready">Ready</Select.Item>
          <Select.Item value="done">Done</Select.Item>
        </Select.Content>
      </Select>,
    );

    await expectNoAxeViolations(document.body);

    fireEvent.click(screen.getByRole("combobox", { name: "Status" }));
    await screen.findByRole("listbox", { hidden: true });
    await expectNoAxeViolations(document.body);
  });

  it("names a JSX-labelled option group and exposes its label", async () => {
    render(
      <Select aria-label="Produce">
        <Select.Trigger />
        <Select.Content>
          <Select.Group>
            <Select.GroupLabel>
              <span>Fruit</span>
            </Select.GroupLabel>
            <Select.Item value="apple">Apple</Select.Item>
            <Select.Item value="banana">Banana</Select.Item>
          </Select.Group>
        </Select.Content>
      </Select>,
    );

    fireEvent.click(screen.getByRole("combobox", { name: "Produce" }));

    const group = await screen.findByRole("group", {
      name: "Fruit",
      hidden: true,
    });
    const labelId = group.getAttribute("aria-labelledby");
    expect(labelId).toBeTruthy();
    const label = document.getElementById(labelId!);
    expect(label).not.toBeNull();
    expect(label!.getAttribute("aria-hidden")).toBeNull();
    expect(label!.textContent).toBe("Fruit");
  });
});
