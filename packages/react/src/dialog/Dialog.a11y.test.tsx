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
import { Dialog } from "./Dialog";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

function renderDialog(props: Partial<Parameters<typeof Dialog>[0]> = {}) {
  return render(
    <Dialog open {...props}>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Project settings</Dialog.Title>
          <Dialog.Description>Manage this workspace.</Dialog.Description>
        </Dialog.Header>
        <Dialog.Body>
          <button type="button">Rename</button>
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close>Cancel</Dialog.Close>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>,
  );
}

describe("Dialog a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Dialog.displayName).toBe("Dialog");
  });

  it("has no axe violations while open", async () => {
    renderDialog();

    await waitFor(() =>
      expect(document.querySelector(".gs-modal-content")).not.toBeNull(),
    );
    await expectNoAxeViolations(document.body);
  });

  it("exposes a named modal dialog", async () => {
    renderDialog();

    await waitFor(() => {
      const dialog = screen.getByRole("dialog", { name: "Project settings" });
      expect(dialog.getAttribute("aria-modal")).toBe("true");
      expect(dialog.getAttribute("aria-describedby")).toBe(
        document.querySelector(".gs-modal-description")!.id,
      );
    });
  });

  it("moves focus into the dialog and traps Tab inside it", async () => {
    renderDialog();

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
    renderDialog({ onOpenChange });

    await screen.findByRole("dialog");
    fireEvent.keyDown(document, { key: "Escape" });

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("hides the rest of the page from assistive technology", async () => {
    render(
      <>
        <main data-testid="outside">Outside</main>
        <Dialog open>
          <Dialog.Content>
            <Dialog.Title>Dialog</Dialog.Title>
          </Dialog.Content>
        </Dialog>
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
      <Dialog open>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Dialog</Dialog.Title>
          </Dialog.Header>
        </Dialog.Content>
      </Dialog>,
    );

    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Close" })).toBeTruthy(),
    );
  });

  it("warns for an unnamed dialog without warning for a registered title", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const flushNameCheck = () =>
      act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0));
      });

    const { unmount } = render(
      <Dialog open>
        <Dialog.Content>Body only</Dialog.Content>
      </Dialog>,
    );
    await flushNameCheck();
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining("Dialog: this dialog has no accessible name"),
    );

    unmount();
    warn.mockClear();
    render(
      <Dialog open>
        <Dialog.Content>
          <Dialog.Title>Project settings</Dialog.Title>
        </Dialog.Content>
      </Dialog>,
    );
    await flushNameCheck();
    expect(warn).not.toHaveBeenCalled();
    warn.mockRestore();
  });
});
