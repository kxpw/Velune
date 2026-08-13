// @vitest-environment jsdom

import { createRef } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Link } from "./Link";

afterEach(cleanup);

describe("Link", () => {
  it("forwards its ref and passes anchor props through", () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Link ref={ref} href="/docs" aria-label="Read documentation">
        Docs
      </Link>,
    );

    const link = screen.getByRole("link", { name: "Read documentation" });
    expect(ref.current).toBe(link);
    expect(link.getAttribute("href")).toBe("/docs");
    expect(link.classList.contains("gs-link")).toBe(true);
  });

  it("maps variants and underline behavior to stable classes", () => {
    render(
      <Link href="/updates" variant="muted" underline="always">
        Updates
      </Link>,
    );

    const link = screen.getByRole("link", { name: "Updates" });
    expect(link.classList.contains("gs-link-variant-muted")).toBe(true);
    expect(link.classList.contains("gs-link-underline-always")).toBe(true);
    expect(link.getAttribute("data-variant")).toBe("muted");
  });

  it("secures external links and renders a decorative icon", () => {
    render(
      <Link href="https://example.com" external rel="author">
        Example
      </Link>,
    );

    const link = screen.getByRole("link", { name: "Example" });
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("author noopener noreferrer");
    expect(link.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  });
});
