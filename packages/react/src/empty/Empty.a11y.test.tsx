// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Empty } from "./Empty";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Empty a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Empty.displayName).toBe("Empty");
  });

  it("has no axe violations for a composed empty state", async () => {
    const { container } = render(
      <Empty>
        <Empty.Title>No results</Empty.Title>
        <Empty.Description>Try a different filter.</Empty.Description>
        <Empty.Action>
          <button type="button">Clear filters</button>
        </Empty.Action>
      </Empty>,
    );

    await expectNoAxeViolations(container);
  });

  it("exposes a status region with an accessible name", () => {
    render(
      <Empty aria-label="Empty workspace">
        <Empty.Title>Nothing here</Empty.Title>
      </Empty>,
    );

    expect(
      screen.getByRole("status", { name: "Empty workspace" }),
    ).toBeTruthy();
  });

  it("announces the message through the status region by default", () => {
    render(
      <Empty>
        <Empty.Title>No results</Empty.Title>
        <Empty.Description>Try a different filter.</Empty.Description>
      </Empty>,
    );

    const region = screen.getByRole("status");
    expect(region.textContent).toBe("No resultsTry a different filter.");
    expect(screen.getByRole("heading", { name: "No results", level: 3 })).toBe(
      region.firstElementChild,
    );
  });

  it("keeps the recovery action reachable inside the region", () => {
    render(
      <Empty>
        <Empty.Title>No results</Empty.Title>
        <Empty.Action>
          <button type="button">Clear filters</button>
        </Empty.Action>
      </Empty>,
    );

    const action = screen.getByRole("button", { name: "Clear filters" });
    expect(screen.getByRole("status").contains(action)).toBe(true);
  });

  it("lets consumers name the region through aria-labelledby", () => {
    render(
      <Empty aria-labelledby="empty-title">
        <Empty.Title id="empty-title">No saved views</Empty.Title>
      </Empty>,
    );

    expect(screen.getByRole("status", { name: "No saved views" })).toBeTruthy();
  });
});
