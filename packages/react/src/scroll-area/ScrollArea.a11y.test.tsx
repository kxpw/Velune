// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, it, expect, vi } from "vitest";
import { ScrollArea } from "./ScrollArea";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("ScrollArea a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(ScrollArea.displayName).toBe("ScrollArea");
  });

  it("defaults to a named region tab stop when labelled", () => {
    render(<ScrollArea aria-label="Notifications">Content</ScrollArea>);

    const region = screen.getByRole("region", { name: "Notifications" });
    expect(region.tabIndex).toBe(0);
    region.focus();
    expect(document.activeElement).toBe(region);
  });

  it("accepts aria-labelledby for the accessible name", () => {
    render(
      <>
        <h2 id="notes-heading">Release notes</h2>
        <ScrollArea aria-labelledby="notes-heading">Content</ScrollArea>
      </>,
    );

    expect(screen.getByRole("region", { name: "Release notes" }).tabIndex).toBe(
      0,
    );
  });

  it("does not create an unnamed keyboard tab stop by default", () => {
    render(<ScrollArea data-testid="scroll-area">Content</ScrollArea>);

    const element = screen.getByTestId("scroll-area");
    expect(element.tabIndex).toBe(-1);
    expect(element.getAttribute("role")).toBeNull();
  });

  it("lets the caller opt out of the focus stop", () => {
    render(
      <ScrollArea data-testid="scroll-area" aria-label="Sidebar" tabIndex={-1}>
        Content
      </ScrollArea>,
    );

    const element = screen.getByTestId("scroll-area");
    expect(element.tabIndex).toBe(-1);
    expect(element.getAttribute("role")).toBe("region");
  });

  it("warns when an explicit tab stop lacks an accessible name", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    render(
      <ScrollArea data-testid="scroll-area" tabIndex={0}>
        Content
      </ScrollArea>,
    );

    expect(screen.getByTestId("scroll-area").tabIndex).toBe(0);
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining("accessible name"),
    );
  });

  it("preserves an explicit role override", () => {
    render(
      <ScrollArea role="group" aria-label="Filters">
        Content
      </ScrollArea>,
    );

    expect(screen.getByRole("group", { name: "Filters" })).not.toBeNull();
  });

  it("has no axe violations for a labelled scroll region", async () => {
    const { container } = render(
      <ScrollArea aria-label="Release notes" orientation="both" maxHeight={160}>
        <p>Version 2.0</p>
        <a href="#changelog">Full changelog</a>
      </ScrollArea>,
    );

    await expectNoAxeViolations(container);
  });
});
