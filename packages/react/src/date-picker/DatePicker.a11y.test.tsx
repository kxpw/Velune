// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DatePicker } from "./DatePicker";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("DatePicker a11y", () => {
  it("connects its label, descriptions, and validation state", () => {
    render(
      <DatePicker required invalid name="due">
        <DatePicker.Label>Due date</DatePicker.Label>
        <DatePicker.Description>
          Use the project timezone.
        </DatePicker.Description>
        <DatePicker.ErrorMessage>
          A due date is required.
        </DatePicker.ErrorMessage>
      </DatePicker>,
    );

    const control = screen.getByRole("button", { name: "Due date" });
    const describedBy = control.getAttribute("aria-describedby")!.split(" ");
    const native = document.querySelector<HTMLInputElement>(
      '.gs-datepicker-native[name="due"]',
    )!;
    expect(control.hasAttribute("aria-required")).toBe(false);
    expect(control.getAttribute("aria-invalid")).toBe("true");
    expect(describedBy).toContain(
      screen.getByText("Use the project timezone.").id,
    );
    expect(describedBy).toContain(screen.getByRole("alert").id);
    expect(native.required).toBe(true);
  });

  it("has no axe violations closed and with the calendar open", async () => {
    render(
      <DatePicker defaultValue="2026-07-21">
        <DatePicker.Label>Due date</DatePicker.Label>
        <DatePicker.Description>
          Use the project timezone.
        </DatePicker.Description>
      </DatePicker>,
    );

    await expectNoAxeViolations(document.body);

    fireEvent.click(screen.getByRole("button", { name: /Due date/ }));
    await screen.findByRole("dialog");
    await expectNoAxeViolations(document.body);
  });
});
