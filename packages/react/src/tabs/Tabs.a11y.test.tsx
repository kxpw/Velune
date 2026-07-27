// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Tabs } from "./Tabs";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

function renderTabs(props: Partial<Parameters<typeof Tabs>[0]> = {}) {
  return render(
    <Tabs defaultValue="overview" {...props}>
      <Tabs.List aria-label="Project sections">
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
        <Tabs.Trigger value="archived" disabled>
          Archived
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="overview">Overview panel</Tabs.Content>
      <Tabs.Content value="activity">Activity panel</Tabs.Content>
      <Tabs.Content value="archived">Archived panel</Tabs.Content>
    </Tabs>,
  );
}

describe("Tabs a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Tabs.displayName).toBe("Tabs");
  });

  it("has no axe violations", async () => {
    const { container } = renderTabs();

    await expectNoAxeViolations(container);
  });

  it("wires each tab to the panel it controls", () => {
    renderTabs();

    const list = screen.getByRole("tablist", { name: "Project sections" });
    expect(list.getAttribute("aria-orientation")).toBe("horizontal");

    const selected = screen.getByRole("tab", { name: "Overview" });
    const panel = screen.getByRole("tabpanel");
    expect(selected.getAttribute("aria-selected")).toBe("true");
    expect(selected.getAttribute("aria-controls")).toBe(panel.id);
    expect(panel.getAttribute("aria-labelledby")).toBe(selected.id);
    expect(
      screen
        .getByRole("tab", { name: "Activity" })
        .getAttribute("aria-selected"),
    ).toBe("false");
  });

  it("exposes a single roving tab stop", () => {
    renderTabs();

    expect(screen.getByRole("tab", { name: "Overview" }).tabIndex).toBe(0);
    expect(screen.getByRole("tab", { name: "Activity" }).tabIndex).toBe(-1);
    expect(screen.getByRole("tab", { name: "Archived" }).tabIndex).toBe(-1);
  });

  it("moves focus with arrow keys and skips disabled tabs", () => {
    renderTabs();
    const overview = screen.getByRole("tab", { name: "Overview" });
    const activity = screen.getByRole("tab", { name: "Activity" });
    overview.focus();

    fireEvent.keyDown(overview, { key: "ArrowRight" });
    expect(document.activeElement).toBe(activity);
    expect(activity.getAttribute("aria-selected")).toBe("true");

    fireEvent.keyDown(activity, { key: "ArrowRight" });
    expect(document.activeElement).toBe(overview);
  });

  it("separates focus from selection in manual activation mode", () => {
    renderTabs({ activationMode: "manual" });
    const overview = screen.getByRole("tab", { name: "Overview" });
    const activity = screen.getByRole("tab", { name: "Activity" });
    overview.focus();

    fireEvent.keyDown(overview, { key: "ArrowRight" });
    expect(document.activeElement).toBe(activity);
    expect(activity.getAttribute("aria-selected")).toBe("false");

    fireEvent.click(activity);
    expect(activity.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toBe("Activity panel");
  });

  it("announces vertical orientation to assistive technology", () => {
    renderTabs({ orientation: "vertical" });
    const overview = screen.getByRole("tab", { name: "Overview" });
    overview.focus();

    expect(screen.getByRole("tablist").getAttribute("aria-orientation")).toBe(
      "vertical",
    );
    fireEvent.keyDown(overview, { key: "ArrowDown" });
    expect(document.activeElement).toBe(
      screen.getByRole("tab", { name: "Activity" }),
    );
  });

  it("keeps the active panel focusable for keyboard users", () => {
    renderTabs();

    expect(screen.getByRole("tabpanel").tabIndex).toBe(0);
  });
});
