// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Grid } from "./Grid";

afterEach(cleanup);

describe("Grid", () => {
  it("sets a readable displayName", () => {
    expect(Grid.displayName).toBe("Grid");
  });

  it("maps grid props and responsive behavior to component modifiers", () => {
    render(
      <Grid
        data-testid="grid"
        columns={6}
        gap="8"
        align="baseline"
        justify="stretch"
      />,
    );

    expect(Array.from(screen.getByTestId("grid").classList)).toEqual(
      expect.arrayContaining([
        "gs-grid",
        "gs-grid-columns-6",
        "gs-grid-responsive-collapse",
        "gs-grid-gap-8",
        "gs-grid-align-baseline",
        "gs-grid-justify-stretch",
        "gs-grid-full-width-true",
      ]),
    );
  });

  it("supports responsive columns and gaps", () => {
    render(
      <Grid
        data-testid="grid"
        columns={{ base: 1, sm: 2, lg: 4 }}
        gap={{ base: "2", md: "6" }}
      />,
    );
    expect(Array.from(screen.getByTestId("grid").classList)).toEqual(
      expect.arrayContaining([
        "gs-grid-columns-1",
        "gs-grid-columns-sm-2",
        "gs-grid-columns-lg-4",
        "gs-grid-gap-2",
        "gs-grid-gap-md-6",
      ]),
    );
    expect(
      screen
        .getByTestId("grid")
        .classList.contains("gs-grid-responsive-collapse"),
    ).toBe(false);
  });
});
