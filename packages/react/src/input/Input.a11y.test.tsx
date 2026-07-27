// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Input } from "./Input";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Input a11y", () => {
  it("uses a native input root", () => {
    expect(Input.displayName).toBe("Input");
  });

  it("has no axe violations for a labeled field with help and error text", async () => {
    const { container } = render(
      <Input required clearable defaultValue="ada@example.com">
        <Input.Label>Email</Input.Label>
        <Input.Prefix>@</Input.Prefix>
        <Input.Description>Used for notifications.</Input.Description>
        <Input.ErrorMessage>Enter a valid email.</Input.ErrorMessage>
      </Input>,
    );

    await expectNoAxeViolations(container);
  });

  it("associates the composed label with the native control", () => {
    render(
      <Input>
        <Input.Label>Workspace name</Input.Label>
      </Input>,
    );

    const input = screen.getByRole("textbox", { name: "Workspace name" });
    expect(document.querySelector("label")!.getAttribute("for")).toBe(input.id);
  });

  it("describes the control with both its description and its error", () => {
    render(
      <Input>
        <Input.Label>Email</Input.Label>
        <Input.Description>Used for notifications.</Input.Description>
        <Input.ErrorMessage>Enter a valid email.</Input.ErrorMessage>
      </Input>,
    );

    const input = screen.getByRole("textbox", { name: "Email" });
    const describedBy = input.getAttribute("aria-describedby")!.split(" ");

    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(describedBy).toContain(
      screen.getByText("Used for notifications.").id,
    );
    expect(describedBy).toContain(screen.getByRole("alert").id);
  });

  it("keeps a consumer-supplied aria-describedby alongside its own messages", () => {
    render(
      <>
        <span id="external-hint">Company address only.</span>
        <Input aria-describedby="external-hint">
          <Input.Label>Email</Input.Label>
          <Input.Description>Used for notifications.</Input.Description>
        </Input>
      </>,
    );

    const describedBy = screen
      .getByRole("textbox", { name: "Email" })
      .getAttribute("aria-describedby")!
      .split(" ");

    expect(describedBy).toContain("external-hint");
    expect(describedBy).toContain(
      screen.getByText("Used for notifications.").id,
    );
  });

  it("marks a required field for assistive technology", () => {
    render(
      <Input required>
        <Input.Label>Email</Input.Label>
      </Input>,
    );

    const input = screen.getByRole("textbox", {
      name: "Email",
    }) as HTMLInputElement;
    expect(input.required).toBe(true);
    expect(input.getAttribute("aria-invalid")).toBeNull();
  });

  it("names the icon-only clear and password controls", () => {
    render(
      <Input type="password" clearable defaultValue="secret">
        <Input.Label>Password</Input.Label>
      </Input>,
    );

    expect(screen.getByRole("button", { name: "Clear input" })).toBeTruthy();
    const reveal = screen.getByRole("button", { name: "Show password" });
    expect(reveal.getAttribute("aria-pressed")).toBe("false");

    fireEvent.click(reveal);

    expect(
      screen
        .getByRole("button", { name: "Hide password" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
  });
});
