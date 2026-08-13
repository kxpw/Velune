// @vitest-environment jsdom

import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Sheet } from "./Sheet";

afterEach(cleanup);

describe("Sheet", () => {
  it("sets readable displayNames", () => {
    expect(Sheet.displayName).toBe("Sheet");
    expect(Sheet.Content.displayName).toBe("Sheet.Content");
    expect(Sheet.Header.displayName).toBe("Sheet.Header");
    expect(Sheet.Title.displayName).toBe("Sheet.Title");
    expect(Sheet.Description.displayName).toBe("Sheet.Description");
    expect(Sheet.Body.displayName).toBe("Sheet.Body");
    expect(Sheet.Footer.displayName).toBe("Sheet.Footer");
    expect(Sheet.Close.displayName).toBe("Sheet.Close");
  });

  it("protects overlay and focus-scope markers from DOM prop overrides", async () => {
    render(
      <Sheet
        open
        placement="left"
        size="lg"
        data-gs-overlay-branch="forged"
        data-gs-focus-scope="forged"
        data-placement="forged"
        data-size="forged"
      >
        <Sheet.Content>Sheet</Sheet.Content>
      </Sheet>,
    );

    await waitFor(() => {
      const root = document.querySelector<HTMLElement>(".gs-drawer")!;
      expect(root.getAttribute("data-gs-overlay-branch")).toBe("");
      expect(root.getAttribute("data-gs-focus-scope")).toBe("");
      expect(root.dataset.placement).toBe("left");
      expect(root.dataset.size).toBe("lg");
    });
  });

  it("links composed title and description to the drawer", async () => {
    render(
      <Sheet open>
        <Sheet.Content>
          <Sheet.Header>
            <Sheet.Title>Filters</Sheet.Title>
            <Sheet.Description>Refine the current view.</Sheet.Description>
          </Sheet.Header>
        </Sheet.Content>
      </Sheet>,
    );

    await waitFor(() => {
      const content = document.querySelector(".gs-drawer-content")!;
      const title = document.querySelector(".gs-drawer-title")!;
      const description = document.querySelector(".gs-drawer-description")!;
      expect(content.getAttribute("aria-labelledby")).toBe(title.id);
      expect(content.getAttribute("aria-describedby")).toBe(description.id);
    });
  });

  it("preserves consumer styles without losing its overlay layer", async () => {
    render(
      <Sheet open style={{ backgroundColor: "red", zIndex: 1 }}>
        <Sheet.Content>Sheet</Sheet.Content>
      </Sheet>,
    );

    await waitFor(() => {
      const root = document.querySelector<HTMLElement>(".gs-drawer")!;
      expect(root.style.backgroundColor).toBe("red");
      expect(root.style.zIndex).toContain("var(--z-modal)");
      expect(root.classList.contains("gs-drawer")).toBe(true);
    });
  });

  it("maps placement and size to stable class and data hooks", async () => {
    render(
      <Sheet open placement="left" size="sm">
        <Sheet.Content>
          <Sheet.Close />
          Sheet
        </Sheet.Content>
      </Sheet>,
    );

    await waitFor(() => {
      const root = document.querySelector<HTMLElement>(".gs-drawer")!;
      const overlay = document.querySelector(".gs-drawer-overlay")!;
      const content = document.querySelector(".gs-drawer-content")!;
      expect(root.dataset.placement).toBe("left");
      expect(root.dataset.size).toBe("sm");
      expect(
        overlay.classList.contains("gs-drawer-overlay-placement-left"),
      ).toBe(true);
      expect(
        content.classList.contains("gs-drawer-content-placement-left"),
      ).toBe(true);
      expect(content.getAttribute("data-placement")).toBe("left");
      const close = document.querySelector(".gs-drawer-close")!;
      expect(close.classList.contains("gs-dismiss-control-chrome")).toBe(true);
      expect(close.classList.contains("gs-press-interaction")).toBe(true);
      expect(close.getAttribute("aria-label")).toBe("Close");
      expect(content.getAttribute("aria-modal")).toBe("true");
      expect(content.getAttribute("role")).toBe("dialog");
      expect(
        content.classList.contains("gs-drawer-content-placement-right"),
      ).toBe(false);
      expect(
        overlay.classList.contains("gs-drawer-overlay-placement-right"),
      ).toBe(false);
    });
  });

  it("composes content click handlers", async () => {
    const onClick = vi.fn();
    render(
      <Sheet open>
        <Sheet.Content onClick={onClick}>Sheet</Sheet.Content>
      </Sheet>,
    );
    await waitFor(() =>
      expect(document.querySelector(".gs-drawer-content")).not.toBeNull(),
    );

    fireEvent.click(document.querySelector(".gs-drawer-content")!);

    expect(onClick).toHaveBeenCalledOnce();
    expect(document.querySelector(".gs-drawer")).not.toBeNull();
  });

  it("keeps its content ref stable while open props update", async () => {
    const ref = vi.fn();
    const renderSheet = (className: string) => (
      <Sheet open>
        <Sheet.Content ref={ref} className={className}>
          Sheet
        </Sheet.Content>
      </Sheet>
    );
    const { rerender } = render(renderSheet("initial"));
    await waitFor(() => expect(ref).toHaveBeenCalledOnce());
    const content = document.querySelector(".gs-drawer-content");

    rerender(renderSheet("updated"));

    expect(ref).toHaveBeenCalledOnce();
    expect(ref).toHaveBeenLastCalledWith(content);
  });

  it("transfers its root node when the ref prop changes", async () => {
    const firstRef = vi.fn();
    const secondRef = vi.fn();
    const { rerender } = render(
      <Sheet ref={firstRef} open>
        <Sheet.Content>Sheet</Sheet.Content>
      </Sheet>,
    );
    await waitFor(() => expect(firstRef).toHaveBeenCalledOnce());
    const root = document.querySelector(".gs-drawer");

    rerender(
      <Sheet ref={secondRef} open>
        <Sheet.Content>Sheet</Sheet.Content>
      </Sheet>,
    );

    expect(firstRef).toHaveBeenLastCalledWith(null);
    expect(secondRef).toHaveBeenCalledOnce();
    expect(secondRef).toHaveBeenLastCalledWith(root);
  });

  it("lets consumers cancel Escape and overlay dismissal", async () => {
    const onEscapeKeyDown = vi.fn((event: KeyboardEvent) =>
      event.preventDefault(),
    );
    const onOverlayClick = vi.fn((event: React.MouseEvent) =>
      event.preventDefault(),
    );
    render(
      <Sheet
        open
        onEscapeKeyDown={onEscapeKeyDown}
        onOverlayClick={onOverlayClick}
      >
        <Sheet.Content>Sheet</Sheet.Content>
      </Sheet>,
    );
    await waitFor(() =>
      expect(document.querySelector(".gs-drawer-overlay")).not.toBeNull(),
    );

    fireEvent.keyDown(document, { key: "Escape" });
    fireEvent.click(document.querySelector(".gs-drawer-overlay")!);

    expect(onEscapeKeyDown).toHaveBeenCalledOnce();
    expect(onOverlayClick).toHaveBeenCalledOnce();
    expect(document.querySelector(".gs-drawer")).not.toBeNull();
  });

  it("runs autofocus lifecycle callbacks and restores the opener", async () => {
    const initialFocusRef = createRef<HTMLInputElement>();
    const onOpenAutoFocus = vi.fn();
    const onCloseAutoFocus = vi.fn();
    const renderSheet = (open: boolean) => (
      <>
        <button data-testid="outside">Outside</button>
        <Sheet
          open={open}
          initialFocusRef={initialFocusRef}
          onOpenAutoFocus={onOpenAutoFocus}
          onCloseAutoFocus={onCloseAutoFocus}
        >
          <Sheet.Content>
            <input ref={initialFocusRef} aria-label="Initial" />
          </Sheet.Content>
        </Sheet>
      </>
    );
    const { rerender } = render(renderSheet(false));
    const outside = document.querySelector<HTMLElement>(
      '[data-testid="outside"]',
    )!;
    outside.focus();
    rerender(renderSheet(true));

    await waitFor(() =>
      expect(document.activeElement).toBe(initialFocusRef.current),
    );
    expect(onOpenAutoFocus).toHaveBeenCalledOnce();

    rerender(renderSheet(false));
    await waitFor(() => expect(document.activeElement).toBe(outside));
    expect(onCloseAutoFocus).toHaveBeenCalledOnce();
  });
});
