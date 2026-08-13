// @vitest-environment jsdom

import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Sheet } from "./Sheet";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

function renderSheet(props: Partial<Parameters<typeof Sheet>[0]> = {}) {
  return render(
    <Sheet open {...props}>
      <Sheet.Content>
        <Sheet.Header>
          <Sheet.Title>Filters</Sheet.Title>
          <Sheet.Description>Refine the current view.</Sheet.Description>
        </Sheet.Header>
        <Sheet.Body>
          <button type="button">Reset</button>
        </Sheet.Body>
        <Sheet.Footer>
          <Sheet.Close>Apply</Sheet.Close>
        </Sheet.Footer>
      </Sheet.Content>
    </Sheet>,
  );
}

describe("Sheet a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Sheet.displayName).toBe("Sheet");
  });

  it("has no axe violations while open", async () => {
    renderSheet();

    await waitFor(() =>
      expect(document.querySelector(".gs-drawer-content")).not.toBeNull(),
    );
    await expectNoAxeViolations(document.body);
  });

  it("exposes a named modal dialog", async () => {
    renderSheet();

    await waitFor(() => {
      const dialog = screen.getByRole("dialog", { name: "Filters" });
      expect(dialog.getAttribute("aria-modal")).toBe("true");
      expect(dialog.getAttribute("aria-describedby")).toBe(
        document.querySelector(".gs-drawer-description")!.id,
      );
    });
  });

  it("moves focus into the panel and traps Tab inside it", async () => {
    renderSheet();

    const dialog = await screen.findByRole("dialog");
    await waitFor(() =>
      expect(dialog.contains(document.activeElement)).toBe(true),
    );

    const focusables = Array.from(
      dialog.querySelectorAll<HTMLElement>("button"),
    );
    expect(focusables.length).toBeGreaterThan(1);

    focusables.at(-1)!.focus();
    fireEvent.keyDown(dialog, { key: "Tab" });
    expect(dialog.contains(document.activeElement)).toBe(true);
  });

  it("closes on Escape so keyboard users are never trapped", async () => {
    const onOpenChange = vi.fn();
    renderSheet({ onOpenChange });

    await screen.findByRole("dialog");
    fireEvent.keyDown(document, { key: "Escape" });

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("hides the rest of the page from assistive technology", async () => {
    render(
      <>
        <main data-testid="outside">Outside</main>
        <Sheet open>
          <Sheet.Content>
            <Sheet.Title>Filters</Sheet.Title>
          </Sheet.Content>
        </Sheet>
      </>,
    );

    await waitFor(() => {
      const isolated = screen.getByTestId("outside").closest("[inert]");
      expect(isolated).not.toBeNull();
      expect(isolated!.getAttribute("aria-hidden")).toBe("true");
    });
  });

  it("labels the built-in close control", async () => {
    render(
      <Sheet open>
        <Sheet.Content>
          <Sheet.Header>
            <Sheet.Title>Filters</Sheet.Title>
          </Sheet.Header>
        </Sheet.Content>
      </Sheet>,
    );

    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Close" })).toBeTruthy(),
    );
  });

  it("warns for an unnamed sheet without warning for a registered title", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const flushNameCheck = () =>
      act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0));
      });

    const { unmount } = render(
      <Sheet open>
        <Sheet.Content>Body only</Sheet.Content>
      </Sheet>,
    );
    await flushNameCheck();
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining("Sheet: this dialog has no accessible name"),
    );

    unmount();
    warn.mockClear();
    render(
      <Sheet open>
        <Sheet.Content>
          <Sheet.Title>Filters</Sheet.Title>
        </Sheet.Content>
      </Sheet>,
    );
    await flushNameCheck();
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });
});
