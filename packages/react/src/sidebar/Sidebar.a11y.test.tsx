// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Sidebar } from "./Sidebar";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

beforeEach(() => {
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
});

function renderSidebar({
  defaultOpen = true,
  collapsible = "icon" as const,
} = {}) {
  return render(
    <Sidebar.Provider defaultOpen={defaultOpen}>
      <Sidebar collapsible={collapsible} aria-label="Main">
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.GroupLabel>Workspace</Sidebar.GroupLabel>
            <Sidebar.Menu>
              <Sidebar.MenuItem>
                <Sidebar.MenuButton current tooltip="Home">
                  Home
                </Sidebar.MenuButton>
              </Sidebar.MenuItem>
              <Sidebar.MenuItem>
                <Sidebar.MenuButton tooltip="Projects">
                  Projects
                </Sidebar.MenuButton>
                <Sidebar.MenuSub>
                  <Sidebar.MenuSubItem>
                    <Sidebar.MenuSubButton>Alpha</Sidebar.MenuSubButton>
                  </Sidebar.MenuSubItem>
                </Sidebar.MenuSub>
              </Sidebar.MenuItem>
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar>
      <main className="relative flex min-h-full min-w-gs-0 flex-1 flex-col">
        <Sidebar.Trigger />
      </main>
    </Sidebar.Provider>,
  );
}

describe("Sidebar a11y", () => {
  it("exposes a named navigation landmark and trigger controls", () => {
    const { getByRole } = render(
      <Sidebar.Provider>
        <Sidebar collapsible="icon" aria-label="Main">
          <Sidebar.Content>
            <Sidebar.Menu>
              <Sidebar.MenuItem>
                <Sidebar.MenuButton current>Home</Sidebar.MenuButton>
              </Sidebar.MenuItem>
            </Sidebar.Menu>
          </Sidebar.Content>
        </Sidebar>
        <main className="relative flex min-h-full min-w-gs-0 flex-1 flex-col">
          <Sidebar.Trigger />
        </main>
      </Sidebar.Provider>,
    );

    expect(getByRole("navigation", { name: "Main" })).not.toBeNull();
    const trigger = getByRole("button", { name: "Collapse sidebar" });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(trigger.getAttribute("aria-controls")).toBeTruthy();
    expect(trigger.getAttribute("data-state")).toBe("expanded");
    expect(
      getByRole("button", { name: "Home" }).getAttribute("aria-current"),
    ).toBe("page");
  });

  it("has no axe violations while expanded", async () => {
    const { container } = renderSidebar();

    await expectNoAxeViolations(container);
  });

  it("has no axe violations in the collapsed icon rail", async () => {
    const { container } = renderSidebar({ defaultOpen: false });

    await expectNoAxeViolations(container);
  });

  it("points the trigger at the navigation landmark it toggles", () => {
    renderSidebar();

    const nav = screen.getByRole("navigation", { name: "Main" });
    const trigger = screen.getByRole("button", { name: "Collapse sidebar" });
    expect(trigger.getAttribute("aria-controls")).toBe(nav.id);

    fireEvent.click(trigger);

    const collapsed = screen.getByRole("button", { name: "Expand sidebar" });
    expect(collapsed.getAttribute("aria-expanded")).toBe("false");
    expect(collapsed.getAttribute("data-state")).toBe("collapsed");
  });

  it("turns a submenu parent into a disclosure button", () => {
    renderSidebar();

    const parent = screen.getByRole("button", { name: "Projects" });
    const submenu = document.getElementById(
      parent.getAttribute("aria-controls")!,
    )!;
    expect(parent.getAttribute("aria-expanded")).toBe("false");
    expect(submenu.closest("[inert]")).not.toBeNull();

    fireEvent.click(parent);

    expect(parent.getAttribute("aria-expanded")).toBe("true");
    expect(submenu.closest("[inert]")).toBeNull();
    expect(
      screen.getByRole("button", { name: "Alpha" }).closest("[aria-hidden]"),
    ).toBeNull();
  });

  it("names icon-only menu buttons from their tooltip text", () => {
    renderSidebar({ defaultOpen: false });

    expect(
      screen.getByRole("button", { name: "Home" }).getAttribute("aria-label"),
    ).toBe("Home");
    expect(
      screen.getByRole("button", { name: "Home" }).getAttribute("aria-current"),
    ).toBe("page");
  });

  it("keeps an offcanvas panel out of the accessibility tree when hidden", () => {
    render(
      <Sidebar.Provider defaultOpen={false}>
        <Sidebar collapsible="offcanvas" aria-label="Main">
          <Sidebar.Content>
            <Sidebar.Menu>
              <Sidebar.MenuItem>
                <Sidebar.MenuButton>Home</Sidebar.MenuButton>
              </Sidebar.MenuItem>
            </Sidebar.Menu>
          </Sidebar.Content>
        </Sidebar>
        <main>
          <Sidebar.Trigger />
        </main>
      </Sidebar.Provider>,
    );

    const container = document.querySelector<HTMLElement>(
      '[data-slot="sidebar-container"]',
    )!;
    expect(container.getAttribute("aria-hidden")).toBe("true");
    expect(container.hasAttribute("inert")).toBe(true);
    expect(screen.queryByRole("navigation")).toBeNull();
  });
});
