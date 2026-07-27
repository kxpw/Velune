// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Grid } from "./Grid";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Grid a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Grid.displayName).toBe("Grid");
  });

  it("adds no implicit role when it stays a div", () => {
    render(<Grid data-testid="grid">Content</Grid>);

    const grid = screen.getByTestId("grid");
    expect(grid.tagName).toBe("DIV");
    expect(grid.getAttribute("role")).toBeNull();
    expect(grid.getAttribute("tabindex")).toBeNull();
  });

  it("keeps list semantics for the element requested through as", () => {
    render(
      <Grid as="ul" columns={3} aria-label="Projects">
        <li>Atlas</li>
        <li>Beacon</li>
        <li>Cinder</li>
      </Grid>,
    );

    expect(screen.getByRole("list", { name: "Projects" }).tagName).toBe("UL");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("passes arbitrary role and ARIA props through to the element", () => {
    render(
      <Grid role="group" aria-label="Seat map" aria-describedby="grid-help">
        <span id="grid-help">Pick any free seat</span>
      </Grid>,
    );

    const group = screen.getByRole("group", { name: "Seat map" });
    expect(group.getAttribute("aria-describedby")).toBe("grid-help");
  });

  it("has no axe violations for a labelled card grid", async () => {
    const { container } = render(
      <Grid as="ul" columns={2} gap="4" aria-label="Projects">
        <li>
          <a href="#atlas">Atlas</a>
        </li>
        <li>
          <a href="#beacon">Beacon</a>
        </li>
      </Grid>,
    );

    await expectNoAxeViolations(container);
  });
});
