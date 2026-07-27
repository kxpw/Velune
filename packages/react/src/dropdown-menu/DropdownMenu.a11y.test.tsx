// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button } from "../button";
import { DropdownMenu } from "./DropdownMenu";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function mockElementGeometry() {
  vi.stubGlobal("CSS", { escape: (value: string) => value });
}

describe("DropdownMenu a11y", () => {
  it("connects menu state to the trigger", async () => {
    mockElementGeometry();
    render(
      <DropdownMenu>
        <DropdownMenu.Trigger>
          <Button>More</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="More actions">
          <DropdownMenu.Item value="rename">Rename</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );
    const trigger = screen.getByRole("button", { name: "More" });

    expect(trigger.getAttribute("aria-haspopup")).toBe("menu");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    // The menu chunk is lazy-loaded; allow for slow full-suite runs.
    await waitFor(
      () =>
        expect(
          document.querySelector(
            '.gs-dropdown-menu[role="menu"][aria-label="More actions"]',
          ),
        ).not.toBeNull(),
      { timeout: 8000 },
    );
  }, 15000);

  it("has no axe violations while open", async () => {
    mockElementGeometry();
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <Button>More</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="More actions">
          <DropdownMenu.Item value="rename">Rename</DropdownMenu.Item>
          <DropdownMenu.Item value="delete" tone="danger">
            Delete
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    await waitFor(() =>
      expect(screen.getByRole("menu", { name: "More actions" })).toBeTruthy(),
    );
    await expectNoAxeViolations(document.body);
  });

  it("closes on Tab so focus can leave the menu", async () => {
    mockElementGeometry();
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <Button>More</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="More actions">
          <DropdownMenu.Item value="rename">Rename</DropdownMenu.Item>
          <DropdownMenu.Item value="delete">Delete</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    const menu = await screen.findByRole("menu", { name: "More actions" });
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByText("Rename").closest("[role=menuitem]"),
      ),
    );

    fireEvent.keyDown(menu, { key: "Tab" });
    expect(screen.queryByRole("menu")).toBeNull();
  });

  it("supports printable-character typeahead", async () => {
    mockElementGeometry();
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <Button>More</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="More actions">
          <DropdownMenu.Item value="rename">Rename</DropdownMenu.Item>
          <DropdownMenu.Item value="delete">Delete</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    const menu = await screen.findByRole("menu", { name: "More actions" });
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByText("Rename").closest("[role=menuitem]"),
      ),
    );

    fireEvent.keyDown(menu, { key: "d" });
    expect(document.activeElement).toBe(
      screen.getByText("Delete").closest("[role=menuitem]"),
    );
  });

  it("names a titled section group via its title", async () => {
    mockElementGeometry();
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <Button>Account</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Account menu">
          <DropdownMenu.Section>
            <DropdownMenu.SectionTitle>Workspace</DropdownMenu.SectionTitle>
            <DropdownMenu.Item value="profile">Profile</DropdownMenu.Item>
          </DropdownMenu.Section>
        </DropdownMenu.Content>
      </DropdownMenu>,
    );

    const menu = await screen.findByRole("menu", { name: "Account menu" });
    const group = within(menu).getByRole("group", { name: "Workspace" });
    const title = screen.getByText("Workspace");
    expect(title.id).toBeTruthy();
    expect(group.getAttribute("aria-labelledby")).toBe(title.id);
    expect(title.getAttribute("role")).toBeNull();
  });
});
