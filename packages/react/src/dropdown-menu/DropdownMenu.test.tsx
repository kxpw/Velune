// @vitest-environment jsdom

import { createRef } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button } from "../button";
import { DropdownMenu } from "./DropdownMenu";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function mockElementGeometry() {
  // React Aria relies on the browser CSS.escape API when focus enters a
  // collection; jsdom does not currently provide it.
  vi.stubGlobal("CSS", { escape: (value: string) => value });
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    x: 0,
    y: 0,
    width: 240,
    height: 44,
    top: 0,
    right: 240,
    bottom: 44,
    left: 0,
    toJSON: () => ({}),
  });
}

function BasicDropdown({ onAction = vi.fn() } = {}) {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger>
        <Button variant="secondary">Actions</Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content aria-label="Project actions" onAction={onAction}>
        <DropdownMenu.Item value="edit">Edit</DropdownMenu.Item>
        <DropdownMenu.Item value="duplicate">Duplicate</DropdownMenu.Item>
        <DropdownMenu.Item value="archive" disabled>
          Archive
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}

function getMenu(name: string) {
  return document.querySelector<HTMLElement>(
    `.gs-dropdown-menu[aria-label="${name}"]`,
  );
}

describe("DropdownMenu", () => {
  it("sets a readable displayName", () => {
    expect(DropdownMenu.displayName).toBe("DropdownMenu");
  });

  it("opens an accessible menu and runs an item action", async () => {
    mockElementGeometry();
    const onAction = vi.fn();
    render(<BasicDropdown onAction={onAction} />);
    const trigger = screen.getByRole("button", { name: "Actions" });

    fireEvent.click(trigger);
    // Generous timeouts: the menu is lazy-loaded and populates its
    // collection asynchronously, which is slow under full-suite load.
    await waitFor(() => expect(getMenu("Project actions")).toBeTruthy(), {
      timeout: 8000,
    });
    await waitFor(() => expect(screen.getByText("Duplicate")).toBeTruthy(), {
      timeout: 8000,
    });
    fireEvent.click(screen.getByText("Duplicate").closest("[role=menuitem]")!);

    expect(onAction).toHaveBeenCalledWith("duplicate");
    expect(screen.queryByRole("menu")).toBeNull();
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  }, 20000);

  it("accepts value as the item key", async () => {
    mockElementGeometry();
    const onAction = vi.fn();
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <Button variant="secondary">Actions</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Item keys" onAction={onAction}>
          <DropdownMenu.Item value="rename">Rename</DropdownMenu.Item>
          <DropdownMenu.Item value="delete">Delete</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    await waitFor(() => expect(getMenu("Item keys")).toBeTruthy(), {
      timeout: 3000,
    });

    fireEvent.click(screen.getByText("Rename").closest("[role=menuitem]")!);
    expect(onAction).toHaveBeenCalledWith("rename");
  });

  it("uses a compact trigger width by default", () => {
    render(<BasicDropdown />);
    const trigger = screen.getByRole("button", { name: "Actions" });

    expect(
      trigger.parentElement?.classList.contains(
        "gs-dropdown-trigger-fit-content",
      ),
    ).toBe(true);
    expect(
      trigger.parentElement?.classList.contains(
        "gs-dropdown-trigger-full-width",
      ),
    ).toBe(false);
    fireEvent.click(trigger);
    expect(
      document
        .querySelector(".gs-dropdown")
        ?.classList.contains("gs-dropdown-fit-content"),
    ).toBe(true);
  });

  it("fills its parent width when fullWidth is set", () => {
    render(
      <DropdownMenu fullWidth defaultOpen>
        <DropdownMenu.Trigger>
          <Button>Wide actions</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Wide actions">
          <DropdownMenu.Item value="edit">Edit</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    const trigger = screen.getByRole("button", { name: "Wide actions" });
    expect(
      trigger.parentElement?.classList.contains(
        "gs-dropdown-trigger-full-width",
      ),
    ).toBe(true);
    expect(
      document
        .querySelector(".gs-dropdown")
        ?.classList.contains("gs-dropdown-full-width"),
    ).toBe(true);
  });

  it("supports an explicit compact width", () => {
    render(
      <DropdownMenu fullWidth={false} defaultOpen>
        <DropdownMenu.Trigger>
          <Button>Compact actions</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Compact actions">
          <DropdownMenu.Item value="edit">Edit</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    const trigger = screen.getByRole("button", { name: "Compact actions" });
    expect(
      trigger.parentElement?.classList.contains(
        "gs-dropdown-trigger-fit-content",
      ),
    ).toBe(true);
    expect(
      document
        .querySelector(".gs-dropdown")
        ?.classList.contains("gs-dropdown-fit-content"),
    ).toBe(true);
  });

  it("does not activate disabled items", async () => {
    const onAction = vi.fn();
    render(<BasicDropdown onAction={onAction} />);
    fireEvent.click(screen.getByRole("button", { name: "Actions" }));
    expect(getMenu("Project actions")).toBeTruthy();

    const item = screen.getByText("Archive").closest("[role=menuitem]")!;
    expect(item.getAttribute("aria-disabled")).toBe("true");
    fireEvent.click(item);
    expect(onAction).not.toHaveBeenCalled();
  });

  it("composes consumer onClick on items and honors preventDefault", async () => {
    mockElementGeometry();
    const onAction = vi.fn();
    const onEditClick = vi.fn();
    const onDuplicateClick = vi.fn((event: ReactMouseEvent) => {
      event.preventDefault();
    });
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <Button variant="secondary">Actions</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content
          aria-label="Composed clicks"
          onAction={onAction}
          closeOnSelect={false}
        >
          <DropdownMenu.Item value="edit" onClick={onEditClick}>
            Edit
          </DropdownMenu.Item>
          <DropdownMenu.Item value="duplicate" onClick={onDuplicateClick}>
            Duplicate
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    await waitFor(() => expect(getMenu("Composed clicks")).toBeTruthy(), {
      timeout: 8000,
    });

    fireEvent.click(screen.getByText("Edit").closest("[role=menuitem]")!);
    expect(onEditClick).toHaveBeenCalledTimes(1);
    expect(onAction).toHaveBeenCalledWith("edit");

    fireEvent.click(screen.getByText("Duplicate").closest("[role=menuitem]")!);
    expect(onDuplicateClick).toHaveBeenCalledTimes(1);
    expect(onAction).not.toHaveBeenCalledWith("duplicate");
  }, 20000);

  it("opens from the trigger and focuses the first item with ArrowDown", async () => {
    mockElementGeometry();
    render(<BasicDropdown />);
    const trigger = screen.getByRole("button", { name: "Actions" });

    fireEvent.keyDown(trigger, { key: "ArrowDown" });

    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(getMenu("Project actions")).not.toBeNull();
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByText("Edit").closest("[role=menuitem]"),
      ),
    );
  });

  it("lets consumers cancel hover-driven focus", async () => {
    const onMouseEnter = vi.fn((event: ReactMouseEvent) =>
      event.preventDefault(),
    );
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <Button>Actions</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Hover menu">
          <DropdownMenu.Item value="edit" onMouseEnter={onMouseEnter}>
            Edit
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    await waitFor(() => expect(getMenu("Hover menu")).toBeTruthy(), {
      timeout: 8000,
    });
    const trigger = screen.getByRole("button", { name: "Actions" });
    const item = screen
      .getByText("Edit")
      .closest<HTMLElement>("[role=menuitem]")!;
    trigger.focus();

    fireEvent.mouseEnter(item);

    expect(onMouseEnter).toHaveBeenCalledOnce();
    expect(document.activeElement).toBe(trigger);
  });

  it("focuses the last enabled item when opened with ArrowUp", async () => {
    mockElementGeometry();
    render(<BasicDropdown />);
    const trigger = screen.getByRole("button", { name: "Actions" });

    fireEvent.keyDown(trigger, { key: "ArrowUp" });

    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByText("Duplicate").closest("[role=menuitem]"),
      ),
    );
  });

  it("exposes and enforces the root disabled state", () => {
    render(
      <DropdownMenu disabled>
        <DropdownMenu.Trigger>
          <Button>Actions</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Project actions">
          <DropdownMenu.Item value="edit">Edit</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    const trigger = screen.getByRole("button", { name: "Actions" });

    expect(trigger.getAttribute("aria-disabled")).toBe("true");
    expect(trigger.hasAttribute("data-disabled")).toBe(true);
    expect((trigger as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(trigger);
    fireEvent.keyDown(trigger, { key: "ArrowDown" });

    expect(getMenu("Project actions")).toBeNull();
  });

  it("disables non-button triggers without leaking activation", () => {
    const onClick = vi.fn();
    const onKeyDown = vi.fn();
    render(
      <DropdownMenu disabled>
        <DropdownMenu.Trigger>
          <a href="/settings" onClick={onClick} onKeyDown={onKeyDown}>
            Settings
          </a>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Settings menu">
          <DropdownMenu.Item value="profile">Profile</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    const trigger = screen.getByRole("link", { name: "Settings" });

    expect(trigger.getAttribute("aria-disabled")).toBe("true");
    expect(trigger.getAttribute("tabindex")).toBe("-1");
    expect(trigger.hasAttribute("disabled")).toBe(false);
    fireEvent.click(trigger);
    fireEvent.keyDown(trigger, { key: "ArrowDown" });

    expect(onClick).not.toHaveBeenCalled();
    expect(onKeyDown).not.toHaveBeenCalled();
    expect(getMenu("Settings menu")).toBeNull();
  });

  it("uses the trigger as the menu label when no label is provided", () => {
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <Button>More actions</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Item value="edit">Edit</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    const trigger = screen.getByRole("button", { name: "More actions" });
    const menu = document.querySelector<HTMLElement>(".gs-dropdown-menu")!;
    expect(trigger.id).not.toBe("");
    expect(menu.getAttribute("aria-labelledby")).toBe(trigger.id);
  });

  it("does not reserve an empty leading column for text-only items", () => {
    render(<BasicDropdown />);
    fireEvent.click(screen.getByRole("button", { name: "Actions" }));

    const item = screen.getByText("Edit").closest("[role=menuitem]")!;
    expect(item.querySelector(".gs-dropdown-item-leading")).toBeNull();
    expect(item.getAttribute("data-has-leading")).toBe("false");
    expect(item.classList.contains("gs-dropdown-item-without-leading")).toBe(
      true,
    );
  });

  it("keeps a multiple-selection menu open and marks selected items", async () => {
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <Button>Columns</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content
          aria-label="Visible columns"
          selectionMode="multiple"
          defaultSelectedKeys={["name"]}
        >
          <DropdownMenu.Item value="name">Name</DropdownMenu.Item>
          <DropdownMenu.Item value="status">Status</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    expect(getMenu("Visible columns")).toBeTruthy();
    const nameItem = screen
      .getByText("Name")
      .closest("[role=menuitemcheckbox]")!;
    const statusItem = screen
      .getByText("Status")
      .closest("[role=menuitemcheckbox]")!;
    expect(nameItem.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(statusItem);
    expect(getMenu("Visible columns")).toBeTruthy();
  });

  it("keeps trailing metadata visible on selected items", () => {
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <Button>Density</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content
          aria-label="Density"
          selectionMode="single"
          defaultSelectedKeys={["compact"]}
        >
          <DropdownMenu.Item value="compact">
            Compact
            <DropdownMenu.Item.Trailing>⌘1</DropdownMenu.Item.Trailing>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    const item = screen.getByText("Compact").closest("[role=menuitemradio]")!;
    expect(item.querySelector(".gs-dropdown-item-trailing")?.textContent).toBe(
      "⌘1",
    );
    expect(item.querySelector(".gs-dropdown-item-indicator")).not.toBeNull();
  });

  it("renders sections, descriptions, metadata, and separators", async () => {
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <Button>Account</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Account menu">
          <DropdownMenu.Section>
            <DropdownMenu.SectionTitle>Workspace</DropdownMenu.SectionTitle>
            <DropdownMenu.Item value="profile">
              Profile
              <DropdownMenu.Item.Description>
                Manage your identity
              </DropdownMenu.Item.Description>
              <DropdownMenu.Item.Trailing>⌘P</DropdownMenu.Item.Trailing>
            </DropdownMenu.Item>
          </DropdownMenu.Section>
          <DropdownMenu.Separator />
          <DropdownMenu.Item value="delete" tone="danger">
            Delete workspace
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    expect(getMenu("Account menu")).toBeTruthy();
    expect(screen.getByText("Workspace")).toBeTruthy();
    expect(screen.getByText("Manage your identity")).toBeTruthy();
    expect(screen.getByText("⌘P")).toBeTruthy();
    expect(document.querySelector(".gs-dropdown-separator")).not.toBeNull();
    expect(
      screen
        .getByText("Delete workspace")
        .closest("[role=menuitem]")
        ?.classList.contains("gs-dropdown-item-tone-danger"),
    ).toBe(true);
  });

  it("forwards its ref to the open menu surface", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <DropdownMenu ref={ref} defaultOpen data-testid="surface">
        <DropdownMenu.Trigger>
          <Button>Open</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Menu">
          <DropdownMenu.Item value="one">One</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    expect(ref.current).toBe(screen.getByTestId("surface"));
  });

  it("closes on Tab without restoring focus to the trigger", async () => {
    mockElementGeometry();
    render(
      <>
        <BasicDropdown />
        <button type="button">After</button>
      </>,
    );
    const trigger = screen.getByRole("button", { name: "Actions" });

    fireEvent.click(trigger);
    await waitFor(() => expect(getMenu("Project actions")).toBeTruthy(), {
      timeout: 8000,
    });
    const firstItem = screen.getByText("Edit").closest("[role=menuitem]")!;
    await waitFor(() => expect(document.activeElement).toBe(firstItem));

    fireEvent.keyDown(firstItem, { key: "Tab" });

    await waitFor(() => expect(getMenu("Project actions")).toBeNull());
    await waitFor(() => expect(document.activeElement).not.toBe(trigger));
  }, 20000);

  it("does not leak rejected Tab focus policy into a later close", async () => {
    mockElementGeometry();
    const onOpenChange = vi.fn();
    const renderMenu = (open: boolean) => (
      <DropdownMenu open={open} onOpenChange={onOpenChange}>
        <DropdownMenu.Trigger>
          <Button>Actions</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Controlled menu">
          <DropdownMenu.Item value="edit">Edit</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    );
    const { rerender } = render(renderMenu(true));
    const trigger = screen.getByRole("button", { name: "Actions" });
    const item = await screen.findByRole("menuitem");
    item.focus();

    fireEvent.keyDown(item, { key: "Tab" });
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(getMenu("Controlled menu")).not.toBeNull();
    await new Promise((resolve) => requestAnimationFrame(resolve));

    rerender(renderMenu(false));
    await waitFor(() => expect(document.activeElement).toBe(trigger));
  });

  it("moves focus with typeahead from item labels", async () => {
    mockElementGeometry();
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <Button>Actions</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Typeahead menu">
          <DropdownMenu.Item value="edit">Edit</DropdownMenu.Item>
          <DropdownMenu.Item value="duplicate">Duplicate</DropdownMenu.Item>
          <DropdownMenu.Item value="share">Share</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    await waitFor(() => expect(getMenu("Typeahead menu")).toBeTruthy());
    const menu = getMenu("Typeahead menu")!;
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByText("Edit").closest("[role=menuitem]"),
      ),
    );

    fireEvent.keyDown(menu, { key: "d" });
    expect(document.activeElement).toBe(
      screen.getByText("Duplicate").closest("[role=menuitem]"),
    );
  });

  it("uses textValue for typeahead when the label is not plain text", async () => {
    mockElementGeometry();
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <Button>Actions</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Icon menu">
          <DropdownMenu.Item value="edit">Edit</DropdownMenu.Item>
          <DropdownMenu.Item value="share" textValue="Share link">
            <span aria-hidden="true">↗</span>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    await waitFor(() => expect(getMenu("Icon menu")).toBeTruthy());
    const menu = getMenu("Icon menu")!;
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByText("Edit").closest("[role=menuitem]"),
      ),
    );

    fireEvent.keyDown(menu, { key: "s" });
    expect(document.activeElement).toBe(
      screen.getByText("↗").closest("[role=menuitem]"),
    );
  });

  it("cycles matching items when the same typeahead letter is pressed", async () => {
    mockElementGeometry();
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <Button>Actions</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Cycle menu">
          <DropdownMenu.Item value="save">Save</DropdownMenu.Item>
          <DropdownMenu.Item value="share">Share</DropdownMenu.Item>
          <DropdownMenu.Item value="edit">Edit</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    await waitFor(() => expect(getMenu("Cycle menu")).toBeTruthy());
    const menu = getMenu("Cycle menu")!;
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByText("Save").closest("[role=menuitem]"),
      ),
    );

    fireEvent.keyDown(menu, { key: "s" });
    expect(document.activeElement).toBe(
      screen.getByText("Share").closest("[role=menuitem]"),
    );

    fireEvent.keyDown(menu, { key: "s" });
    expect(document.activeElement).toBe(
      screen.getByText("Save").closest("[role=menuitem]"),
    );
  });
});
