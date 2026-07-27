// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Card } from "./Card";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Card a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Card.displayName).toBe("Card");
  });

  it("has no axe violations for a composed static card", async () => {
    const { container } = render(
      <Card>
        <Card.Header>
          <Card.Title as="h2">Project Velune</Card.Title>
          <Card.Description>Design system for the web.</Card.Description>
          <Card.Action>
            <button type="button">Open menu</button>
          </Card.Action>
        </Card.Header>
        <Card.Body>Ships tokens, components, and docs.</Card.Body>
        <Card.Footer>
          <button type="button">Archive</button>
        </Card.Footer>
      </Card>,
    );

    await expectNoAxeViolations(container);
  });

  // A clickable card becomes role="button", so it must not wrap other
  // controls; nested controls belong on a card that is only `interactive`.
  it("has no axe violations when the whole card is the only action", async () => {
    const { container } = render(
      <Card onClick={vi.fn()}>
        <Card.Header>
          <Card.Title as="h2">Project Velune</Card.Title>
          <Card.Description>Design system for the web.</Card.Description>
        </Card.Header>
      </Card>,
    );

    await expectNoAxeViolations(container);
  });

  it("has no axe violations when nested controls own the interaction", async () => {
    const { container } = render(
      <Card interactive>
        <Card.Header>
          <Card.Title as="h2">Project Velune</Card.Title>
        </Card.Header>
        <Card.Footer>
          <button type="button">Archive</button>
          <a href="/projects/velune">Open project</a>
        </Card.Footer>
      </Card>,
    );

    await expectNoAxeViolations(container);
  });

  it("gives a clickable card focusable button semantics", () => {
    render(<Card onClick={vi.fn()}>Project summary</Card>);

    const card = screen.getByRole("button", { name: "Project summary" });
    expect(card.getAttribute("tabindex")).toBe("0");
  });

  it("stays out of the accessibility tree when only visually interactive", () => {
    render(<Card interactive>Project summary</Card>);

    const card = screen.getByText("Project summary");
    expect(card.getAttribute("role")).toBeNull();
    expect(card.getAttribute("tabindex")).toBeNull();
  });

  it("renders the title as a real heading at the requested level", () => {
    render(
      <Card>
        <Card.Header>
          <Card.Title>Default level</Card.Title>
        </Card.Header>
        <Card.Body>
          <Card.Title as="h2">Explicit level</Card.Title>
        </Card.Body>
      </Card>,
    );

    expect(
      screen.getByRole("heading", { name: "Default level", level: 3 }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Explicit level", level: 2 }),
    ).toBeTruthy();
  });

  it("lets an explicit role override the inferred button semantics", () => {
    render(
      <Card as="article" role="article" onClick={vi.fn()}>
        <Card.Title as="h2">Release notes</Card.Title>
      </Card>,
    );

    expect(screen.getByRole("article")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
