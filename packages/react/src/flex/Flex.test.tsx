// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Flex } from "./Flex";

afterEach(cleanup);

describe("Flex", () => {
  it("sets a readable displayName", () => {
    expect(Flex.displayName).toBe("Flex");
  });

  it("maps flex props to stable component modifiers", () => {
    render(
      <Flex
        data-testid="flex"
        direction="column-reverse"
        align="center"
        justify="between"
        gap="6"
        wrap
        inline
        fullWidth
      />,
    );

    expect(Array.from(screen.getByTestId("flex").classList)).toEqual(
      expect.arrayContaining([
        "gs-flex-inline-true",
        "gs-flex-direction-column-reverse",
        "gs-flex-align-center",
        "gs-flex-justify-between",
        "gs-flex-gap-6",
        "gs-flex-wrap-true",
        "gs-flex-full-width-true",
      ]),
    );
  });

  it("supports responsive direction, gap, and wrapping", () => {
    render(
      <Flex
        data-testid="flex"
        direction={{ base: "column", md: "row" }}
        gap={{ base: "2", lg: "6" }}
        wrap={{ base: "nowrap", md: "wrap" }}
      />,
    );
    expect(Array.from(screen.getByTestId("flex").classList)).toEqual(
      expect.arrayContaining([
        "gs-flex-direction-column",
        "gs-flex-direction-md-row",
        "gs-flex-gap-2",
        "gs-flex-gap-lg-6",
        "gs-flex-wrap-nowrap",
        "gs-flex-wrap-md-wrap",
      ]),
    );
  });
});
