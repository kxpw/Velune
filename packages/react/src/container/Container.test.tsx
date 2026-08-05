// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Container } from "./Container";

afterEach(cleanup);

describe("Container", () => {
  it("sets a readable displayName", () => {
    expect(Container.displayName).toBe("Container");
  });

  it("uses a token-backed size modifier", () => {
    render(<Container data-testid="container" size="xl" />);

    expect(Array.from(screen.getByTestId("container").classList)).toEqual(
      expect.arrayContaining(["gs-container", "gs-container-size-xl"]),
    );
  });

  it("supports responsive max-widths", () => {
    render(
      <Container data-testid="container" size={{ base: "sm", lg: "xl" }} />,
    );
    expect(Array.from(screen.getByTestId("container").classList)).toEqual(
      expect.arrayContaining([
        "gs-container-size-sm",
        "gs-container-size-lg-xl",
      ]),
    );
  });

  it("renders a custom element through the as prop", () => {
    render(
      <Container as="main" data-testid="container">
        Page content
      </Container>,
    );

    expect(screen.getByTestId("container").tagName).toBe("MAIN");
    expect(screen.getByRole("main")).toBeTruthy();
  });
});
