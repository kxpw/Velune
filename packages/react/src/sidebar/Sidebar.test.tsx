// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createRef, useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { silenceConsoleErrorMatching } from "../test-utils/console-warnings";
import { Sidebar, useSidebar } from "./Sidebar";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function mockDesktop() {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
      onchange: null,
    })),
  );
}

function mockMobile() {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: String(query).includes("max-width"),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
      onchange: null,
    })),
  );
}

function DemoSidebar({
  open,
  defaultOpen = true,
  onOpenChange,
  collapsible = "icon" as const,
}: {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  collapsible?: "icon" | "offcanvas" | "none";
}) {
  return (
    <Sidebar.Provider
      {...(open !== undefined ? { open } : {})}
      defaultOpen={defaultOpen}
      {...(onOpenChange ? { onOpenChange } : {})}
    >
      <Sidebar collapsible={collapsible}>
        <Sidebar.Header>Brand</Sidebar.Header>
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.GroupLabel>Navigate</Sidebar.GroupLabel>
            <Sidebar.GroupContent>
              <Sidebar.Menu>
                <Sidebar.MenuItem>
                  <Sidebar.MenuButton current>
                    <span>Home</span>
                  </Sidebar.MenuButton>
                </Sidebar.MenuItem>
                <Sidebar.MenuItem>
                  <Sidebar.MenuButton as="a" href="#team">
                    <span>Team</span>
                  </Sidebar.MenuButton>
                  <Sidebar.MenuBadge>8</Sidebar.MenuBadge>
                </Sidebar.MenuItem>
                <Sidebar.MenuItem>
                  <Sidebar.MenuButton>
                    <span>Projects</span>
                  </Sidebar.MenuButton>
                  <Sidebar.MenuSub>
                    <Sidebar.MenuSubItem>
                      <Sidebar.MenuSubButton current>
                        Active
                      </Sidebar.MenuSubButton>
                    </Sidebar.MenuSubItem>
                  </Sidebar.MenuSub>
                </Sidebar.MenuItem>
              </Sidebar.Menu>
            </Sidebar.GroupContent>
          </Sidebar.Group>
        </Sidebar.Content>
        <Sidebar.Footer>Account</Sidebar.Footer>
      </Sidebar>
      <main>
        <Sidebar.Trigger />
        <p>Main</p>
      </main>
    </Sidebar.Provider>
  );
}

describe("Sidebar", () => {
  beforeEach(() => {
    mockDesktop();
  });

  it("sets a readable displayName", () => {
    expect(Sidebar.displayName).toBe("Sidebar");
    expect(Sidebar.Provider.displayName).toBe("Sidebar.Provider");
    expect(Sidebar.Trigger.displayName).toBe("Sidebar.Trigger");
  });

  it("forwards refs on the panel and trigger", () => {
    const panelRef = createRef<HTMLDivElement>();
    const triggerRef = createRef<HTMLButtonElement>();
    render(
      <Sidebar.Provider>
        <Sidebar ref={panelRef} collapsible="none">
          <Sidebar.Content>Nav</Sidebar.Content>
        </Sidebar>
        <main>
          <Sidebar.Trigger ref={triggerRef} />
        </main>
      </Sidebar.Provider>,
    );
    expect(panelRef.current).toBeInstanceOf(HTMLDivElement);
    expect(triggerRef.current).toBeInstanceOf(HTMLButtonElement);
  });

  it("marks the current menu button", () => {
    render(<DemoSidebar />);
    const home = screen.getByRole("button", { name: "Home" });
    expect(home.getAttribute("aria-current")).toBe("page");
    expect(home.getAttribute("data-current")).toBe("true");
    expect(home.className).toContain("gs-sidebar-menu-button");
  });

  it('renders menu links with as="a"', () => {
    render(<DemoSidebar />);
    expect(
      screen.getByRole("link", { name: "Team" }).getAttribute("href"),
    ).toBe("#team");
  });

  it("keeps stable hooks for standalone action target sizing", () => {
    render(
      <Sidebar.Provider>
        <Sidebar collapsible="none">
          <Sidebar.Group>
            <Sidebar.GroupAction aria-label="Add group" />
            <Sidebar.Menu>
              <Sidebar.MenuItem>
                <Sidebar.MenuButton>Project</Sidebar.MenuButton>
                <Sidebar.MenuAction aria-label="Project actions" />
              </Sidebar.MenuItem>
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar>
      </Sidebar.Provider>,
    );

    expect(
      screen.getByRole("button", { name: "Add group" }).className,
    ).toContain("gs-sidebar-group-action");
    expect(
      screen.getByRole("button", { name: "Project actions" }).className,
    ).toContain("gs-sidebar-menu-action");
  });

  it("toggles collapsed state from the trigger", () => {
    const onOpenChange = vi.fn();
    function Controlled() {
      const [open, setOpen] = useState(true);
      return (
        <DemoSidebar
          open={open}
          onOpenChange={(next) => {
            onOpenChange(next);
            setOpen(next);
          }}
        />
      );
    }
    render(<Controlled />);
    const trigger = screen.getByRole("button", { name: "Collapse sidebar" });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(trigger);
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(
      screen
        .getByRole("button", { name: "Expand sidebar" })
        .getAttribute("aria-expanded"),
    ).toBe("false");
  });

  it("keeps accessible names when icon-collapsed", () => {
    render(<DemoSidebar defaultOpen={false} collapsible="icon" />);
    const home = screen.getByRole("button", { name: "Home" });
    expect(home.getAttribute("data-icon-collapsed")).toBe("true");
    expect(home.className).toContain("gs-sidebar-menu-button-icon-collapsed");
    // Badge/Action must not skew icon-rail padding.
    expect(home.className).not.toContain("gs-sidebar-menu-button-expanded");
    expect(
      screen
        .getByRole("link", { name: "Team" })
        .getAttribute("data-icon-collapsed"),
    ).toBe("true");
    expect(screen.getByText("8").getAttribute("data-icon-collapsed")).toBe(
      "true",
    );
    expect(
      screen.getByText("Navigate").getAttribute("data-icon-collapsed"),
    ).toBe("true");
    const panel = document.querySelector('[data-slot="sidebar"]');
    expect(panel?.className).toContain("gs-sidebar");
    const menu = document.querySelector('[data-slot="sidebar-menu"]');
    expect(menu?.getAttribute("data-icon-collapsed")).toBe("true");
    const group = document.querySelector('[data-slot="sidebar-group"]');
    expect(group?.getAttribute("data-icon-collapsed")).toBe("true");
  });

  it("does not toggle a hidden submenu when icon-collapsed", () => {
    render(<DemoSidebar defaultOpen={false} collapsible="icon" />);
    const projects = screen.getByRole("button", { name: "Projects" });
    expect(projects.getAttribute("aria-expanded")).toBeNull();
    fireEvent.click(projects);
    expect(projects.getAttribute("aria-expanded")).toBeNull();
  });

  it("exposes the menu states used for badge and action spacing", () => {
    render(
      <Sidebar.Provider>
        <Sidebar collapsible="none">
          <Sidebar.Content>
            <Sidebar.Menu>
              <Sidebar.MenuItem>
                <Sidebar.MenuButton>Team</Sidebar.MenuButton>
                <Sidebar.MenuAction aria-label="More" showOnHover>
                  …
                </Sidebar.MenuAction>
                <Sidebar.MenuBadge>8</Sidebar.MenuBadge>
              </Sidebar.MenuItem>
              <Sidebar.MenuItem>
                <Sidebar.MenuButton>Pinned</Sidebar.MenuButton>
                <Sidebar.MenuAction aria-label="Pin">★</Sidebar.MenuAction>
                <Sidebar.MenuBadge>2</Sidebar.MenuBadge>
              </Sidebar.MenuItem>
            </Sidebar.Menu>
          </Sidebar.Content>
        </Sidebar>
      </Sidebar.Provider>,
    );
    const team = screen.getByRole("button", { name: "Team" });
    expect(team.className).toContain("gs-sidebar-menu-button-expanded");
    expect(
      screen.getByLabelText("More").getAttribute("data-show-on-hover"),
    ).toBe("true");
    expect(screen.getByText("8").className).toContain("gs-sidebar-menu-badge");
    expect(
      screen.getByLabelText("Pin").getAttribute("data-show-on-hover"),
    ).toBeNull();
    expect(screen.getByText("2").className).toContain("gs-sidebar-menu-badge");
  });

  it("keeps nested MenuSub closed by default", () => {
    render(
      <Sidebar.Provider>
        <Sidebar collapsible="none">
          <Sidebar.Content>
            <Sidebar.Menu>
              <Sidebar.MenuItem>
                <Sidebar.MenuButton>Account</Sidebar.MenuButton>
                <Sidebar.MenuSub>
                  <Sidebar.MenuSubItem>
                    <Sidebar.MenuSubButton>Profile</Sidebar.MenuSubButton>
                  </Sidebar.MenuSubItem>
                </Sidebar.MenuSub>
              </Sidebar.MenuItem>
            </Sidebar.Menu>
          </Sidebar.Content>
        </Sidebar>
      </Sidebar.Provider>,
    );
    const trigger = screen.getByRole("button", { name: "Account" });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(document.querySelector('[data-state="closed"]')).not.toBeNull();
  });

  it("marks offcanvas container inert when collapsed", () => {
    render(<DemoSidebar defaultOpen={false} collapsible="offcanvas" />);
    const container = document.querySelector('[data-slot="sidebar-container"]');
    expect(container?.getAttribute("aria-hidden")).toBe("true");
    expect(container?.hasAttribute("inert")).toBe(true);
    // Width stays full so the slide animation does not squash content.
    expect((container as HTMLElement).style.inlineSize).toBe(
      "var(--sidebar-width)",
    );
  });

  it("omits aria-controls on mobile until the drawer is open", () => {
    mockMobile();
    render(<DemoSidebar defaultOpen />);
    const trigger = screen.getByRole("button", { name: "Expand sidebar" });
    expect(trigger.getAttribute("aria-controls")).toBeNull();
    expect(trigger.getAttribute("data-state")).toBe("collapsed");
    fireEvent.click(trigger);
    // Sheet is aria-modal — query the trigger by slot, not by accessible name.
    const openTrigger = document.querySelector(
      '[data-slot="sidebar-trigger"]',
    ) as HTMLButtonElement;
    expect(openTrigger.getAttribute("aria-expanded")).toBe("true");
    expect(openTrigger.getAttribute("aria-controls")).toBeTruthy();
    expect(openTrigger.getAttribute("data-state")).toBe("expanded");
    expect(screen.getByLabelText("Sidebar")).not.toBeNull();
  });

  it("protects trigger semantics from conflicting DOM props", () => {
    render(
      <Sidebar.Provider>
        <Sidebar.Trigger
          type="submit"
          aria-expanded={false}
          aria-controls="wrong-sidebar"
          data-state="wrong"
        />
        <Sidebar collapsible="none" />
      </Sidebar.Provider>,
    );
    const trigger = screen.getByRole("button", { name: "Collapse sidebar" });

    expect((trigger as HTMLButtonElement).type).toBe("button");
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(trigger.getAttribute("aria-controls")).not.toBe("wrong-sidebar");
    expect(trigger.getAttribute("data-state")).not.toBe("wrong");
  });

  it("collapses and expands nested MenuSub from the parent button", () => {
    render(
      <Sidebar.Provider>
        <Sidebar collapsible="none">
          <Sidebar.Content>
            <Sidebar.Menu>
              <Sidebar.MenuItem defaultOpen>
                <Sidebar.MenuButton>Account</Sidebar.MenuButton>
                <Sidebar.MenuSub>
                  <Sidebar.MenuSubItem>
                    <Sidebar.MenuSubButton>Profile</Sidebar.MenuSubButton>
                  </Sidebar.MenuSubItem>
                </Sidebar.MenuSub>
              </Sidebar.MenuItem>
            </Sidebar.Menu>
          </Sidebar.Content>
        </Sidebar>
        <main>
          <Sidebar.Trigger />
        </main>
      </Sidebar.Provider>,
    );

    const trigger = screen.getByRole("button", { name: "Account" });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("button", { name: "Profile" })).not.toBeNull();
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(document.querySelector('[data-state="closed"]')).not.toBeNull();
  });

  it("throws when useSidebar is used outside the provider", () => {
    const providerError = silenceConsoleErrorMatching([
      "useSidebar must be used within <Sidebar.Provider>",
    ]);
    try {
      function Probe() {
        useSidebar();
        return null;
      }
      expect(() => render(<Probe />)).toThrow(
        /must be used within <Sidebar.Provider>/,
      );
    } finally {
      providerError.mockRestore();
    }
  });

  it("opens a mobile drawer from the trigger", () => {
    mockMobile();
    render(<DemoSidebar defaultOpen />);
    expect(screen.queryByText("Brand")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Expand sidebar" }));
    expect(screen.getByText("Brand")).not.toBeNull();
    expect(screen.getByRole("navigation", { name: "Sidebar" })).not.toBeNull();
  });

  it("uses a fixed rail width when collapsible is none", () => {
    render(
      <Sidebar.Provider>
        <Sidebar collapsible="none">
          <Sidebar.Content>Nav</Sidebar.Content>
        </Sidebar>
      </Sidebar.Provider>,
    );
    const panel = document.querySelector('[data-slot="sidebar"]');
    expect(panel?.getAttribute("role")).toBe("navigation");
    expect(panel?.getAttribute("data-width")).toBe("rail");
    expect(panel?.className).toContain("gs-sidebar-width-rail");
  });

  it("respects defaultPrevented on the trigger", () => {
    const onOpenChange = vi.fn();
    render(
      <Sidebar.Provider open onOpenChange={onOpenChange}>
        <Sidebar collapsible="icon">
          <Sidebar.Content>Nav</Sidebar.Content>
        </Sidebar>
        <main>
          <Sidebar.Trigger
            onClick={(event) => {
              event.preventDefault();
            }}
          />
        </main>
      </Sidebar.Provider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Collapse sidebar" }));
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("can disable the Ctrl/Cmd+B shortcut", () => {
    const onOpenChange = vi.fn();
    render(
      <Sidebar.Provider
        open
        onOpenChange={onOpenChange}
        enableKeyboardShortcut={false}
      >
        <Sidebar collapsible="icon">
          <Sidebar.Content>Nav</Sidebar.Content>
        </Sidebar>
        <main>
          <Sidebar.Trigger />
        </main>
      </Sidebar.Provider>,
    );
    fireEvent.keyDown(window, { key: "b", ctrlKey: true });
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("moves focus to the trigger when offcanvas collapses under focus", () => {
    render(<DemoSidebar defaultOpen collapsible="offcanvas" />);
    const home = screen.getByRole("button", { name: "Home" });
    home.focus();
    expect(document.activeElement).toBe(home);
    fireEvent.click(screen.getByRole("button", { name: "Collapse sidebar" }));
    expect(document.activeElement?.getAttribute("data-slot")).toBe(
      "sidebar-trigger",
    );
    const container = document.querySelector('[data-slot="sidebar-container"]');
    expect(container?.hasAttribute("inert")).toBe(true);
  });

  it("reflects mobile open state on the panel data-state", () => {
    mockMobile();
    render(<DemoSidebar defaultOpen={false} />);
    fireEvent.click(screen.getByRole("button", { name: "Expand sidebar" }));
    const panel = document.querySelector('[data-slot="sidebar"]');
    expect(panel?.getAttribute("data-state")).toBe("expanded");
    expect(panel?.getAttribute("data-mobile")).toBe("true");
  });

  it("toggles via Ctrl/Cmd+B", () => {
    const onOpenChange = vi.fn();
    function Controlled() {
      const [open, setOpen] = useState(true);
      return (
        <DemoSidebar
          open={open}
          onOpenChange={(next) => {
            onOpenChange(next);
            setOpen(next);
          }}
        />
      );
    }
    render(<Controlled />);
    fireEvent.keyDown(window, { key: "b", ctrlKey: true });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("ignores Ctrl/Cmd+B inside editable fields", () => {
    const onOpenChange = vi.fn();
    render(
      <Sidebar.Provider open onOpenChange={onOpenChange}>
        <Sidebar collapsible="icon">
          <Sidebar.Content>Nav</Sidebar.Content>
        </Sidebar>
        <main>
          <input aria-label="Search" />
          <Sidebar.Trigger />
        </main>
      </Sidebar.Provider>,
    );
    const input = screen.getByRole("textbox", { name: "Search" });
    fireEvent.keyDown(input, { key: "b", ctrlKey: true });
    expect(onOpenChange).not.toHaveBeenCalled();
  });
});
