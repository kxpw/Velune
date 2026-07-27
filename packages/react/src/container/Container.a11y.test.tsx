// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Container } from "./Container";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Container a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Container.displayName).toBe("Container");
  });

  it("adds no implicit role when it stays a div", () => {
    render(<Container data-testid="container">Page content</Container>);

    const container = screen.getByTestId("container");
    expect(container.tagName).toBe("DIV");
    expect(container.getAttribute("role")).toBeNull();
  });

  it("keeps landmark semantics for the element requested through as", () => {
    render(
      <>
        <Container as="header">Masthead</Container>
        <Container as="nav" aria-label="Primary">
          Links
        </Container>
        <Container as="main">Page content</Container>
      </>,
    );

    expect(screen.getByRole("banner").tagName).toBe("HEADER");
    expect(screen.getByRole("navigation", { name: "Primary" }).tagName).toBe(
      "NAV",
    );
    expect(screen.getByRole("main").tagName).toBe("MAIN");
  });

  it("passes arbitrary role and ARIA props through to the element", () => {
    render(
      <Container role="group" aria-label="Checkout" aria-live="polite">
        Order summary
      </Container>,
    );

    const group = screen.getByRole("group", { name: "Checkout" });
    expect(group.getAttribute("aria-live")).toBe("polite");
  });

  it("has no axe violations wrapping a labelled landmark", async () => {
    const { container } = render(
      <Container as="nav" size="md" aria-label="Primary">
        <ul>
          <li>
            <a href="#overview">Overview</a>
          </li>
          <li>
            <a href="#billing">Billing</a>
          </li>
        </ul>
      </Container>,
    );

    await expectNoAxeViolations(container);
  });
});
