// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  reactControlledModeWarnings,
  silenceConsoleErrorMatching,
} from "../test-utils/console-warnings";
import { Tooltip } from "./Tooltip";
import type { TooltipProps } from "./Tooltip.types";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

function renderTooltip(
  props: Partial<Omit<TooltipProps, "children">> = {},
  content: ReactNode = "Rename this project",
) {
  return render(
    <Tooltip {...props}>
      <Tooltip.Trigger>
        <button type="button">Rename</button>
      </Tooltip.Trigger>
      <Tooltip.Content>{content}</Tooltip.Content>
    </Tooltip>,
  );
}

describe("Tooltip a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Tooltip.displayName).toBe("Tooltip");
  });

  it("has no axe violations while visible", async () => {
    renderTooltip({ defaultOpen: true });

    expect(document.querySelector(".gs-tooltip")).not.toBeNull();
    await expectNoAxeViolations(document.body);
  });

  it("describes its trigger only while the tooltip is visible", () => {
    const controlledModeError = silenceConsoleErrorMatching(
      reactControlledModeWarnings,
    );
    try {
      const { rerender } = renderTooltip();
      const trigger = screen.getByRole("button", { name: "Rename" });
      expect(trigger.getAttribute("aria-describedby")).toBeNull();

      rerender(
        <Tooltip open trigger="manual">
          <Tooltip.Trigger>
            <button type="button">Rename</button>
          </Tooltip.Trigger>
          <Tooltip.Content>Rename this project</Tooltip.Content>
        </Tooltip>,
      );

      const tooltip = screen.getByRole("tooltip", { hidden: true });
      expect(
        screen
          .getByRole("button", { name: "Rename" })
          .getAttribute("aria-describedby"),
      ).toBe(tooltip.id);
      expect(tooltip.textContent).toBe("Rename this project");
    } finally {
      controlledModeError.mockRestore();
    }
  });

  it("opens on keyboard focus without waiting out the hover delay", () => {
    const onOpenChange = vi.fn();
    renderTooltip({ delay: 1000, onOpenChange });

    fireEvent.focus(screen.getByRole("button", { name: "Rename" }));

    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("tooltip", { hidden: true }).textContent).toBe(
      "Rename this project",
    );
  });

  it("hides again when focus leaves the trigger", () => {
    renderTooltip({ delay: 0 });
    const trigger = screen.getByRole("button", { name: "Rename" });

    fireEvent.focus(trigger);
    expect(screen.getByRole("tooltip", { hidden: true })).toBeTruthy();

    fireEvent.blur(trigger);
    expect(screen.queryByRole("tooltip", { hidden: true })).toBeNull();
  });

  it("dismisses on Escape while the trigger keeps focus", () => {
    const onOpenChange = vi.fn();
    renderTooltip({ defaultOpen: true, onOpenChange });
    const trigger = screen.getByRole("button", { name: "Rename" });
    trigger.focus();

    fireEvent.keyDown(document, { key: "Escape" });

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.queryByRole("tooltip", { hidden: true })).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});
