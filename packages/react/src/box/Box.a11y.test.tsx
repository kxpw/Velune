// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Box } from "./Box";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Box a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Box.displayName).toBe("Box");
  });

  it("has no axe violations around its content", async () => {
    const { container } = render(
      <Box padding="4">
        <h2>Usage</h2>
        <p>Requests made in the last 30 days.</p>
      </Box>,
    );

    await expectNoAxeViolations(container);
  });

  it("adds no role of its own to the default element", () => {
    const { container } = render(<Box data-testid="box">Plain content</Box>);

    const box = container.firstElementChild!;
    expect(box.tagName).toBe("DIV");
    expect(box.getAttribute("role")).toBeNull();
    expect(box.getAttribute("aria-hidden")).toBeNull();
  });

  it("keeps the semantics of the element rendered through as", async () => {
    const { container } = render(
      <Box as="nav" aria-label="Section shortcuts" padding="2">
        <a href="#usage">Usage</a>
      </Box>,
    );

    const nav = screen.getByRole("navigation", { name: "Section shortcuts" });
    expect(nav.tagName).toBe("NAV");
    await expectNoAxeViolations(container);
  });

  it("does not overwrite a consumer-supplied role", async () => {
    const { container } = render(
      <Box role="list" display="flex">
        <Box as="span" role="listitem">
          First
        </Box>
        <Box as="span" role="listitem">
          Second
        </Box>
      </Box>,
    );

    expect(screen.getByRole("list")).toBe(container.firstElementChild);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    await expectNoAxeViolations(container);
  });
});
