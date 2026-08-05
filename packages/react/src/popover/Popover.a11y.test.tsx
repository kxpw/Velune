// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Popover } from "./Popover";
import type { PopoverProps } from "./Popover.types";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

function renderPopover(
  props: Partial<Omit<PopoverProps, "children">> = {},
  content: ReactNode = <button type="button">Rename</button>,
) {
  return render(
    <Popover {...props}>
      <Popover.Trigger>
        <button type="button">Project settings</button>
      </Popover.Trigger>
      <Popover.Content aria-label="Project settings">{content}</Popover.Content>
    </Popover>,
  );
}

describe("Popover a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Popover.displayName).toBe("Popover");
  });

  it("has no axe violations while open", async () => {
    renderPopover({ defaultOpen: true });

    await waitFor(() =>
      expect(document.querySelector(".gs-popover")).not.toBeNull(),
    );
    await expectNoAxeViolations(document.body);
  });

  it("does not impose dialog semantics on generic content", async () => {
    renderPopover();
    const trigger = screen.getByRole("button", { name: "Project settings" });

    expect(trigger.getAttribute("aria-haspopup")).toBeNull();
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(trigger.getAttribute("aria-controls")).toBeNull();

    fireEvent.click(trigger);

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    const panel = document.querySelector<HTMLElement>(".gs-popover")!;
    expect(panel.getAttribute("role")).toBeNull();
    expect(trigger.getAttribute("aria-controls")).toBe(panel.id);
  });

  it("supports an explicitly named dialog popover", async () => {
    render(
      <Popover defaultOpen>
        <Popover.Trigger>
          <button type="button">Project settings</button>
        </Popover.Trigger>
        <Popover.Content role="dialog" aria-label="Project settings">
          <button type="button">Rename</button>
        </Popover.Content>
      </Popover>,
    );

    const panel = await screen.findByRole("dialog", {
      name: "Project settings",
    });
    expect(panel.getAttribute("role")).toBe("dialog");
    expect(
      screen
        .getByRole("button", { name: "Project settings" })
        .getAttribute("aria-haspopup"),
    ).toBe("dialog");
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    const onOpenChange = vi.fn();
    renderPopover({ defaultOpen: true, onOpenChange });
    const trigger = screen.getByRole("button", { name: "Project settings" });
    trigger.focus();

    fireEvent.keyDown(document, { key: "Escape" });

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(document.querySelector(".gs-popover")).toBeNull();
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("keeps panel content reachable in the accessibility tree", async () => {
    renderPopover({ defaultOpen: true });

    const panel = document.querySelector<HTMLElement>(".gs-popover")!;
    expect(panel.getAttribute("aria-hidden")).toBeNull();
    expect(panel.contains(screen.getByRole("button", { name: "Rename" }))).toBe(
      true,
    );
  });
});
