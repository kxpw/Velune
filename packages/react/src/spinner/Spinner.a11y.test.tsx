// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Spinner } from "./Spinner";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Spinner a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Spinner.displayName).toBe("Spinner");
  });

  it("has no axe violations with the default or a custom label", async () => {
    const { container } = render(
      <>
        <Spinner />
        <Spinner size="lg" tone="success" label="Saving draft" />
      </>,
    );

    await expectNoAxeViolations(container);
  });

  it("announces itself as a polite loading status", () => {
    render(<Spinner />);

    const spinner = screen.getByRole("status", { name: "Loading" });
    expect(spinner.getAttribute("aria-live")).toBe("polite");
  });

  it("prefers label then aria-label for the announced name", () => {
    const { rerender } = render(<Spinner label="Saving draft" />);
    expect(screen.getByRole("status", { name: "Saving draft" })).toBeTruthy();

    rerender(<Spinner label="Saving draft" aria-label="Uploading" />);
    expect(screen.getByRole("status", { name: "Uploading" })).toBeTruthy();
  });

  it("hides the decorative artwork from assistive technology", () => {
    render(<Spinner />);

    const svg = screen.getByRole("status").querySelector("svg")!;
    expect(svg.getAttribute("aria-hidden")).toBe("true");
    expect(svg.getAttribute("focusable")).toBe("false");
  });
});
