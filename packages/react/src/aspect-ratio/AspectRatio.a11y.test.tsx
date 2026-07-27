// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, it, expect } from "vitest";
import { AspectRatio } from "./AspectRatio";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("AspectRatio a11y", () => {
  it("has no axe violations around framed media", async () => {
    const { container } = render(
      <AspectRatio ratio="4/3">
        <img alt="Dashboard overview" src="about:blank" />
      </AspectRatio>,
    );

    await expectNoAxeViolations(container);
  });

  it("preserves an explicit accessible name", () => {
    render(
      <AspectRatio role="img" aria-label="Product preview">
        <img alt="" src="about:blank" />
      </AspectRatio>,
    );

    expect(screen.getByRole("img").getAttribute("aria-label")).toBe(
      "Product preview",
    );
  });

  it("adds no implicit role of its own", () => {
    const { container } = render(
      <AspectRatio>
        <img alt="Dashboard overview" src="about:blank" />
      </AspectRatio>,
    );

    const frame = container.firstElementChild!;
    expect(frame.tagName).toBe("DIV");
    expect(frame.getAttribute("role")).toBeNull();
    expect(frame.getAttribute("aria-hidden")).toBeNull();
    expect(
      screen.getByRole("img", { name: "Dashboard overview" }),
    ).toBeTruthy();
  });

  it("lets consumers hide a purely decorative frame", async () => {
    const { container } = render(
      <AspectRatio aria-hidden="true">
        <img alt="" src="about:blank" />
      </AspectRatio>,
    );

    expect(container.firstElementChild!.getAttribute("aria-hidden")).toBe(
      "true",
    );
    await expectNoAxeViolations(container);
  });
});
