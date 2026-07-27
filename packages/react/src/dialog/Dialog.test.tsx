// @vitest-environment jsdom

import {
  act,
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "@testing-library/react";
import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Dialog } from "./Dialog";
import { Select } from "../select/Select";

afterEach(cleanup);

describe("Dialog", () => {
  it("sets readable displayNames", () => {
    expect(Dialog.displayName).toBe("Dialog");
    expect(Dialog.Content.displayName).toBe("Dialog.Content");
    expect(Dialog.Header.displayName).toBe("Dialog.Header");
    expect(Dialog.Title.displayName).toBe("Dialog.Title");
    expect(Dialog.Description.displayName).toBe("Dialog.Description");
    expect(Dialog.Body.displayName).toBe("Dialog.Body");
    expect(Dialog.Footer.displayName).toBe("Dialog.Footer");
    expect(Dialog.Close.displayName).toBe("Dialog.Close");
  });

  it("protects overlay and focus-scope markers from DOM prop overrides", async () => {
    render(
      <Dialog
        open
        size="lg"
        data-gs-overlay-branch="forged"
        data-gs-focus-scope="forged"
        data-size="forged"
      >
        <Dialog.Content>Dialog</Dialog.Content>
      </Dialog>,
    );

    await waitFor(() => {
      const root = document.querySelector<HTMLElement>(".gs-modal")!;
      expect(root.getAttribute("data-gs-overlay-branch")).toBe("");
      expect(root.getAttribute("data-gs-focus-scope")).toBe("");
      expect(root.dataset.size).toBe("lg");
    });
  });

  it("links composed title and description to the dialog", async () => {
    render(
      <Dialog open>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Project settings</Dialog.Title>
            <Dialog.Description>Manage this workspace.</Dialog.Description>
          </Dialog.Header>
        </Dialog.Content>
      </Dialog>,
    );

    await waitFor(() => {
      const content = document.querySelector(".gs-modal-content")!;
      const title = document.querySelector(".gs-modal-title")!;
      const description = document.querySelector(".gs-modal-description")!;
      expect(content.getAttribute("aria-labelledby")).toBe(title.id);
      expect(content.getAttribute("aria-describedby")).toBe(description.id);
    });
  });

  it("hides content outside a modal from assistive technology", async () => {
    const { rerender } = render(
      <>
        <main data-testid="outside">Outside</main>
        <Dialog open>
          <Dialog.Content>Dialog</Dialog.Content>
        </Dialog>
      </>,
    );

    const outside = document.querySelector("[data-testid='outside']")!;
    const appRoot = outside.parentElement!;
    await waitFor(() =>
      expect(appRoot.getAttribute("aria-hidden")).toBe("true"),
    );
    expect(appRoot.hasAttribute("inert")).toBe(true);

    rerender(
      <>
        <main data-testid="outside">Outside</main>
        <Dialog open={false}>
          <Dialog.Content>Dialog</Dialog.Content>
        </Dialog>
      </>,
    );

    await waitFor(() =>
      expect(appRoot.hasAttribute("aria-hidden")).toBe(false),
    );
    expect(appRoot.hasAttribute("inert")).toBe(false);
  });

  it("does not isolate portaled controls opened inside the modal", async () => {
    render(
      <Dialog open>
        <Dialog.Content aria-label="Settings">
          <Select aria-label="Status" searchable>
            <Select.Trigger />
            <Select.Content>
              <Select.Item value="ready">Ready</Select.Item>
            </Select.Content>
          </Select>
        </Dialog.Content>
      </Dialog>,
    );

    const trigger = document.querySelector<HTMLElement>(".gs-select-trigger")!;
    fireEvent.click(trigger);
    await waitFor(() => {
      const panel = document.querySelector(".gs-select-panel");
      expect(panel).not.toBeNull();
      expect(panel?.hasAttribute("aria-hidden")).toBe(false);
      expect(panel?.hasAttribute("inert")).toBe(false);
    });
  });

  it("restores programmatic focus that escapes the dialog", async () => {
    render(
      <>
        <button>Outside</button>
        <Dialog open>
          <Dialog.Content aria-label="Settings">
            <button>Inside</button>
          </Dialog.Content>
        </Dialog>
      </>,
    );

    const content = document.querySelector<HTMLElement>(".gs-modal-content")!;
    await waitFor(() =>
      expect(content.contains(document.activeElement)).toBe(true),
    );

    const outside = document.querySelector<HTMLElement>("button")!;
    outside.focus();

    expect(content.contains(document.activeElement)).toBe(true);
  });

  it("preserves consumer styles without losing its overlay layer", async () => {
    render(
      <Dialog open style={{ backgroundColor: "red", zIndex: 1 }}>
        <Dialog.Content>Dialog</Dialog.Content>
      </Dialog>,
    );

    await waitFor(() => {
      const root = document.querySelector<HTMLElement>(".gs-modal")!;
      expect(root.style.backgroundColor).toBe("red");
      expect(root.style.zIndex).toContain("var(--z-modal)");
      expect(root.classList.contains("fixed")).toBe(true);
      expect(
        root
          .querySelector(".gs-modal-overlay")
          ?.classList.contains("animate-gs-modal-overlay-in"),
      ).toBe(true);
    });
  });

  it("maps fullscreen content to Tailwind ancestor variants", async () => {
    render(
      <Dialog open size="fullscreen">
        <Dialog.Content>Dialog</Dialog.Content>
      </Dialog>,
    );

    await waitFor(() => {
      const content = document.querySelector(".gs-modal-content")!;
      expect(
        content.classList.contains("[[data-size=fullscreen]_&]:size-full"),
      ).toBe(true);
      expect(content.classList.contains("animate-gs-modal-content-in")).toBe(
        true,
      );
    });
  });

  it("keeps dialog regions stable across responsive layouts", async () => {
    render(
      <Dialog open>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Settings</Dialog.Title>
            <Dialog.Description>Update your workspace.</Dialog.Description>
          </Dialog.Header>
          <Dialog.Body>Content</Dialog.Body>
          <Dialog.Footer>Actions</Dialog.Footer>
        </Dialog.Content>
      </Dialog>,
    );

    await waitFor(() => {
      const overlay = document.querySelector(".gs-modal-overlay")!;
      const content = document.querySelector(".gs-modal-content")!;
      const body = document.querySelector(".gs-modal-body")!;
      const footer = document.querySelector(".gs-modal-footer")!;
      const close = document.querySelector(".gs-modal-close")!;

      expect(overlay.classList.contains("items-end")).toBe(true);
      expect(overlay.classList.contains("sm:items-center")).toBe(true);
      expect(content.classList.contains("relative")).toBe(true);
      expect(content.classList.contains("overflow-hidden")).toBe(true);
      expect(content.classList.contains("p-gs-6")).toBe(true);
      expect(body.classList.contains("overflow-y-auto")).toBe(true);
      expect(footer.classList.contains("mt-gs-5")).toBe(true);
      expect(close.classList.contains("absolute")).toBe(true);
      expect(close.classList.contains("active:scale-95")).toBe(true);
      expect(close.classList.contains("motion-reduce:transition-none")).toBe(
        true,
      );
    });
  });

  it("does not focus a disconnected restoration target", async () => {
    const target = document.createElement("button");
    const focus = vi.spyOn(target, "focus");
    const finalFocusRef = { current: target };
    const { rerender } = render(
      <Dialog open finalFocusRef={finalFocusRef}>
        <Dialog.Content>Dialog</Dialog.Content>
      </Dialog>,
    );
    await waitFor(() =>
      expect(document.querySelector(".gs-modal")).not.toBeNull(),
    );

    rerender(
      <Dialog open={false} finalFocusRef={finalFocusRef}>
        <Dialog.Content>Dialog</Dialog.Content>
      </Dialog>,
    );

    expect(focus).not.toHaveBeenCalled();
  });

  it("does not tear down an open layer when callbacks change", async () => {
    const outside = document.createElement("button");
    document.body.append(outside);
    outside.focus();
    const focus = vi.spyOn(outside, "focus");
    const { rerender } = render(
      <Dialog open onOpenChange={() => {}}>
        <Dialog.Content>Dialog</Dialog.Content>
      </Dialog>,
    );
    await waitFor(() =>
      expect(document.querySelector(".gs-modal")).not.toBeNull(),
    );
    focus.mockClear();

    rerender(
      <Dialog open onOpenChange={() => {}}>
        <Dialog.Content>Dialog</Dialog.Content>
      </Dialog>,
    );

    expect(focus).not.toHaveBeenCalled();
    outside.remove();
  });

  it("transfers its root node when the ref prop changes", async () => {
    const firstRef = vi.fn();
    const secondRef = vi.fn();
    const { rerender } = render(
      <Dialog ref={firstRef} open>
        <Dialog.Content>Dialog</Dialog.Content>
      </Dialog>,
    );
    await waitFor(() => expect(firstRef).toHaveBeenCalledOnce());
    const root = document.querySelector(".gs-modal");

    rerender(
      <Dialog ref={secondRef} open>
        <Dialog.Content>Dialog</Dialog.Content>
      </Dialog>,
    );

    expect(firstRef).toHaveBeenLastCalledWith(null);
    expect(secondRef).toHaveBeenCalledOnce();
    expect(secondRef).toHaveBeenLastCalledWith(root);
  });

  it("composes content click handlers", async () => {
    const onClick = vi.fn();
    render(
      <Dialog open>
        <Dialog.Content onClick={onClick}>Dialog</Dialog.Content>
      </Dialog>,
    );
    await waitFor(() =>
      expect(document.querySelector(".gs-modal-content")).not.toBeNull(),
    );

    fireEvent.click(document.querySelector(".gs-modal-content")!);

    expect(onClick).toHaveBeenCalledOnce();
    expect(document.querySelector(".gs-modal")).not.toBeNull();
  });

  it("keeps its content ref stable while open props update", async () => {
    const ref = vi.fn();
    const renderDialog = (className: string) => (
      <Dialog open>
        <Dialog.Content ref={ref} className={className}>
          Dialog
        </Dialog.Content>
      </Dialog>
    );
    const { rerender } = render(renderDialog("initial"));
    await waitFor(() => expect(ref).toHaveBeenCalledOnce());
    const content = document.querySelector(".gs-modal-content");

    rerender(renderDialog("updated"));

    expect(ref).toHaveBeenCalledOnce();
    expect(ref).toHaveBeenLastCalledWith(content);
  });

  it("does not reference empty header labels", async () => {
    render(
      <Dialog open>
        <Dialog.Content aria-label="Fallback">
          <Dialog.Header />
        </Dialog.Content>
      </Dialog>,
    );

    await waitFor(() => {
      const content = document.querySelector(".gs-modal-content")!;
      expect(content.getAttribute("aria-labelledby")).toBeNull();
      expect(content.getAttribute("aria-describedby")).toBeNull();
    });
  });

  it("lets consumers cancel Escape and overlay dismissal", async () => {
    const onEscapeKeyDown = vi.fn((event: KeyboardEvent) =>
      event.preventDefault(),
    );
    const onOverlayClick = vi.fn((event: React.MouseEvent) =>
      event.preventDefault(),
    );
    render(
      <Dialog
        open
        onEscapeKeyDown={onEscapeKeyDown}
        onOverlayClick={onOverlayClick}
      >
        <Dialog.Content>Dialog</Dialog.Content>
      </Dialog>,
    );
    await waitFor(() =>
      expect(document.querySelector(".gs-modal-overlay")).not.toBeNull(),
    );

    fireEvent.keyDown(document, { key: "Escape" });
    fireEvent.click(document.querySelector(".gs-modal-overlay")!);

    expect(onEscapeKeyDown).toHaveBeenCalledOnce();
    expect(onOverlayClick).toHaveBeenCalledOnce();
    expect(document.querySelector(".gs-modal")).not.toBeNull();
  });

  it("runs autofocus lifecycle callbacks without rebuilding the layer", async () => {
    const initialFocusRef = createRef<HTMLInputElement>();
    const onOpenAutoFocus = vi.fn();
    const onCloseAutoFocus = vi.fn();
    const renderDialog = (open: boolean) => (
      <>
        <button data-testid="outside">Outside</button>
        <Dialog
          open={open}
          initialFocusRef={initialFocusRef}
          onOpenAutoFocus={onOpenAutoFocus}
          onCloseAutoFocus={onCloseAutoFocus}
        >
          <Dialog.Content>
            <input ref={initialFocusRef} aria-label="Initial" />
          </Dialog.Content>
        </Dialog>
      </>
    );
    const { rerender } = render(renderDialog(false));
    const outside = document.querySelector<HTMLElement>(
      '[data-testid="outside"]',
    )!;
    outside.focus();
    rerender(renderDialog(true));

    await waitFor(() =>
      expect(document.activeElement).toBe(initialFocusRef.current),
    );
    expect(onOpenAutoFocus).toHaveBeenCalledOnce();

    rerender(renderDialog(false));
    await waitFor(() => expect(document.activeElement).toBe(outside));
    expect(onCloseAutoFocus).toHaveBeenCalledOnce();
  });

  it("warns only when an open dialog has no accessible name", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    // The name check is deferred a macrotask so Title parts can register;
    // flushing one setTimeout(0) lets the deferred check run.
    const flushDeferredCheck = () =>
      act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0));
      });
    try {
      const { unmount } = render(
        <Dialog open>
          <Dialog.Content>Body only</Dialog.Content>
        </Dialog>,
      );
      await flushDeferredCheck();
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining("has no accessible name"),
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
      await flushDeferredCheck();
      expect(warn).not.toHaveBeenCalledWith(
        expect.stringContaining("has no accessible name"),
      );
    } finally {
      warn.mockRestore();
    }
  });
});
