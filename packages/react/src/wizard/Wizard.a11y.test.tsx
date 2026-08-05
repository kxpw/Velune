// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Wizard } from "./Wizard";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

function renderWizard(props: Partial<Parameters<typeof Wizard>[0]> = {}) {
  return render(
    <Wizard defaultStep="profile" stepsLabel="Setup steps" {...props}>
      <Wizard.Step value="profile">
        <Wizard.Title>Profile</Wizard.Title>
        <Wizard.Description>Identity basics</Wizard.Description>
        <label htmlFor="wizard-name">Name</label>
        <input id="wizard-name" />
      </Wizard.Step>
      <Wizard.Step value="review">
        <Wizard.Title>Review</Wizard.Title>
        Review fields
      </Wizard.Step>
      <Wizard.Navigation />
    </Wizard>,
  );
}

describe("Wizard a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Wizard.displayName).toBe("Wizard");
  });

  it("identifies the current step and its active panel", () => {
    render(
      <Wizard defaultStep="profile" stepsLabel="Setup steps">
        <Wizard.Step value="profile">
          <Wizard.Title>Profile</Wizard.Title>
          Profile fields
        </Wizard.Step>
        <Wizard.Step value="review">
          <Wizard.Title>Review</Wizard.Title>
          Review fields
        </Wizard.Step>
      </Wizard>,
    );

    expect(screen.getByRole("list", { name: "Setup steps" })).toBeTruthy();
    expect(
      screen
        .getByRole("button", { name: "Profile" })
        .getAttribute("aria-current"),
    ).toBe("step");
    expect(
      screen.getByRole("group", { name: "Profile" }).textContent,
    ).toContain("Profile fields");
  });

  it("has no axe violations with the step indicator", async () => {
    const { container } = renderWizard();

    await expectNoAxeViolations(container);
  });

  it("has no axe violations with the progress indicator", async () => {
    const { container } = renderWizard({
      indicator: "progress",
      progressLabel: "Setup progress",
    });

    await expectNoAxeViolations(container);
  });

  it("reports position through a labelled progress bar", () => {
    renderWizard({ indicator: "progress", progressLabel: "Setup progress" });

    const progress = screen.getByRole("progressbar", {
      name: "Setup progress",
    });
    expect(progress.getAttribute("aria-valuemin")).toBe("1");
    expect(progress.getAttribute("aria-valuemax")).toBe("2");
    expect(progress.getAttribute("aria-valuenow")).toBe("1");
  });

  it("announces an optional current step in progress mode", () => {
    render(
      <Wizard defaultStep="profile" indicator="progress">
        <Wizard.Step value="profile" optional>
          <Wizard.Title>Profile</Wizard.Title>
          Profile fields
        </Wizard.Step>
      </Wizard>,
    );

    expect(screen.getByText("Optional")).toBeTruthy();
    expect(document.querySelector('[aria-live="polite"]')?.textContent).toBe(
      "Step 1 of 1: Profile, Optional",
    );
  });

  it("hides inactive panels from assistive technology", () => {
    renderWizard();

    const active = screen.getByRole("group", { name: "Profile" });
    expect(active.hasAttribute("hidden")).toBe(false);
    const panels = document.querySelectorAll<HTMLElement>(".gs-wizard-panel");
    const inactive = Array.from(panels).find((panel) => panel !== active)!;
    expect(inactive.hidden).toBe(true);
    expect(screen.queryByRole("group", { name: "Review" })).toBeNull();
  });

  it("keeps unreachable linear steps out of the tab order", () => {
    render(
      <Wizard defaultStep="one" stepsLabel="Setup steps">
        <Wizard.Step value="one">
          <Wizard.Title>One</Wizard.Title>
          One body
        </Wizard.Step>
        <Wizard.Step value="two">
          <Wizard.Title>Two</Wizard.Title>
          Two body
        </Wizard.Step>
        <Wizard.Step value="three">
          <Wizard.Title>Three</Wizard.Title>
          Three body
        </Wizard.Step>
      </Wizard>,
    );

    expect(
      (screen.getByRole("button", { name: "Two" }) as HTMLButtonElement)
        .disabled,
    ).toBe(false);
    expect(
      (
        screen.getByRole("button", {
          name: "Three",
          hidden: true,
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
  });

  it("moves aria-current with the active step", async () => {
    renderWizard();

    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    await waitFor(() =>
      expect(
        screen
          .getByRole("button", { name: "Review" })
          .getAttribute("aria-current"),
      ).toBe("step"),
    );
    expect(
      screen
        .getByRole("button", { name: /Profile/ })
        .getAttribute("aria-current"),
    ).toBeNull();
    expect(screen.getByRole("group", { name: "Review" })).toBeTruthy();
  });

  it("labels its navigation controls", () => {
    renderWizard();

    expect(screen.getByRole("button", { name: "Back" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Next" })).toBeTruthy();
    expect(
      (screen.getByRole("button", { name: "Back" }) as HTMLButtonElement)
        .disabled,
    ).toBe(true);
  });
});
