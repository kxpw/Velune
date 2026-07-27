// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import { Skeleton } from "./Skeleton";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Skeleton a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Skeleton.displayName).toBe("Skeleton");
  });

  it("has no axe violations inside a busy loading region", async () => {
    const { container } = render(
      <div role="status" aria-busy="true" aria-label="Loading profile">
        <Skeleton variant="circular" width={40} height={40} />
        <Skeleton width="60%" />
        <Skeleton width="80%" />
      </div>,
    );

    await expectNoAxeViolations(container);
  });

  it("cannot expose placeholder content to the accessibility tree", () => {
    const markup = renderToStaticMarkup(
      <Skeleton aria-hidden="false" aria-label="Ignored loading label" />,
    );

    expect(markup).toContain('aria-hidden="true"');
    expect(markup).not.toContain('aria-hidden="false"');
  });

  it("leaves the loading announcement to an owning live region", () => {
    render(
      <div role="status" aria-label="Loading profile">
        <Skeleton data-testid="line" />
      </div>,
    );

    expect(screen.getByTestId("line").getAttribute("aria-hidden")).toBe("true");
    expect(
      screen.getByRole("status", { name: "Loading profile" }),
    ).toBeTruthy();
  });

  it("renders no text content that could be announced mid-load", () => {
    const { container } = render(<Skeleton variant="text" width={200} />);

    const skeleton = container.firstElementChild!;
    expect(skeleton.textContent).toBe("");
    expect(skeleton.getAttribute("role")).toBeNull();
  });
});
