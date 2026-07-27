// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Switch } from "./Switch";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Switch a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Switch.displayName).toBe("Switch");
  });

  it("exposes separate accessible name and description", () => {
    render(
      <Switch>
        Notifications
        <Switch.Description>Sends a weekly digest</Switch.Description>
      </Switch>,
    );

    expect(
      screen.getByRole("switch", {
        name: "Notifications",
        description: "Sends a weekly digest",
      }),
    ).toBeTruthy();
  });

  it("has no axe violations for a composed switch", async () => {
    const { container } = render(
      <Switch defaultChecked>
        Notifications
        <Switch.Description>Sends a weekly digest</Switch.Description>
      </Switch>,
    );

    await expectNoAxeViolations(container);
  });

  it("has no axe violations while required, loading, or disabled", async () => {
    const { container } = render(
      <>
        <Switch name="terms" required>
          Accept terms
        </Switch>
        <Switch aria-label="Saving" loading />
        <Switch aria-label="Locked" disabled />
      </>,
    );

    await expectNoAxeViolations(container);
  });

  it("names a label-less switch from aria-label", () => {
    render(<Switch aria-label="Dark mode" />);

    expect(screen.getByRole("switch", { name: "Dark mode" })).toBeTruthy();
  });

  it("keeps aria-checked in sync when toggled", () => {
    render(<Switch>Notifications</Switch>);

    const control = screen.getByRole("switch", { name: "Notifications" });
    expect(control.getAttribute("aria-checked")).toBe("false");

    fireEvent.click(control);

    expect(control.getAttribute("aria-checked")).toBe("true");
  });

  it("reports required and busy state on the visible control", () => {
    render(
      <>
        <Switch name="terms" required>
          Accept terms
        </Switch>
        <Switch aria-label="Saving" loading />
      </>,
    );

    expect(
      screen
        .getByRole("switch", { name: "Accept terms" })
        .getAttribute("aria-required"),
    ).toBe("true");
    const loading = screen.getByRole("switch", { name: "Saving" });
    expect(loading.getAttribute("aria-busy")).toBe("true");
    expect((loading as HTMLButtonElement).disabled).toBe(true);
  });

  it("hides the mirrored native checkbox from assistive technology", () => {
    const { container } = render(<Switch name="terms">Accept terms</Switch>);

    const native =
      container.querySelector<HTMLInputElement>(".gs-switch-native")!;
    expect(native.getAttribute("aria-hidden")).toBe("true");
    expect(native.tabIndex).toBe(-1);
  });
});
