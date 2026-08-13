// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Stack } from "./Stack";

afterEach(cleanup);

describe("Stack", () => {
  it("sets a readable displayName", () => {
    expect(Stack.displayName).toBe("Stack");
  });

  it("maps stack props to stable component modifiers", () => {
    render(
      <Stack
        data-testid="stack"
        gap="5"
        align="end"
        justify="center"
        reverse
        fullWidth
      />,
    );

    expect(Array.from(screen.getByTestId("stack").classList)).toEqual(
      expect.arrayContaining([
        "gs-stack",
        "gs-stack-reverse-true",
        "gs-stack-gap-5",
        "gs-stack-align-end",
        "gs-stack-justify-center",
        "gs-stack-full-width-true",
      ]),
    );
  });

  it("renders a divider between each pair of children", () => {
    render(
      <Stack data-testid="stack" divider={<hr data-testid="divider" />}>
        <span>First</span>
        <span>Second</span>
        <span>Third</span>
      </Stack>,
    );

    const stack = screen.getByTestId("stack");
    expect(screen.getAllByTestId("divider")).toHaveLength(2);
    expect(
      Array.from(stack.children).map((child) => child.tagName.toLowerCase()),
    ).toEqual(["span", "hr", "span", "hr", "span"]);
  });

  it("skips dividers around null children and single children", () => {
    render(
      <Stack data-testid="stack" divider={<hr data-testid="divider" />}>
        {null}
        <span>Only</span>
        {false}
      </Stack>,
    );

    expect(screen.queryByTestId("divider")).toBeNull();
  });

  it("supports responsive gaps and direction", () => {
    render(
      <Stack
        data-testid="stack"
        gap={{ base: "2", md: "5" }}
        reverse={{ base: false, lg: true }}
      />,
    );
    expect(Array.from(screen.getByTestId("stack").classList)).toEqual(
      expect.arrayContaining([
        "gs-stack-gap-2",
        "gs-stack-gap-md-5",
        "gs-stack-reverse-false",
        "gs-stack-reverse-lg-true",
      ]),
    );
  });
});
