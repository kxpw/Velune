// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Breadcrumb } from "./Breadcrumb";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Breadcrumb a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Breadcrumb.displayName).toBe("Breadcrumb");
  });

  it("has no axe violations for a linked trail", async () => {
    const { container } = render(
      <Breadcrumb>
        <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
        <Breadcrumb.Item href="/projects">Projects</Breadcrumb.Item>
        <Breadcrumb.Item href="/hidden" disabled>
          Restricted
        </Breadcrumb.Item>
        <Breadcrumb.Item>Velune</Breadcrumb.Item>
      </Breadcrumb>,
    );

    await expectNoAxeViolations(container);
  });

  it("exposes a named navigation landmark with the current page", () => {
    render(
      <Breadcrumb>
        <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
        <Breadcrumb.Item href="/projects">Projects</Breadcrumb.Item>
        <Breadcrumb.Item>Velune</Breadcrumb.Item>
      </Breadcrumb>,
    );

    const navigation = screen.getByRole("navigation", { name: "Breadcrumb" });
    const current = screen.getByText("Velune");
    expect(navigation.contains(current)).toBe(true);
    expect(current.getAttribute("aria-current")).toBe("page");
  });

  it("supports a custom landmark label and hides separators", () => {
    render(
      <Breadcrumb aria-label="You are here">
        <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
        <Breadcrumb.Item>Docs</Breadcrumb.Item>
      </Breadcrumb>,
    );

    expect(
      screen.getByRole("navigation", { name: "You are here" }),
    ).toBeTruthy();
    const separator = document.querySelector(".gs-breadcrumb-separator")!;
    expect(separator.getAttribute("aria-hidden")).toBe("true");
  });

  it("keeps the trail an ordered list so position is announced", () => {
    render(
      <Breadcrumb>
        <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
        <Breadcrumb.Item href="/projects">Projects</Breadcrumb.Item>
        <Breadcrumb.Item>Velune</Breadcrumb.Item>
      </Breadcrumb>,
    );

    const list = screen.getByRole("list");
    expect(list.tagName).toBe("OL");
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual(
      ["Home", "Projects"],
    );
  });

  it("marks exactly one item as the current page", () => {
    render(
      <Breadcrumb>
        <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
        <Breadcrumb.Item href="/projects" current>
          Projects
        </Breadcrumb.Item>
        <Breadcrumb.Item>Velune</Breadcrumb.Item>
      </Breadcrumb>,
    );

    expect(document.querySelectorAll("[aria-current='page']")).toHaveLength(1);
    expect(screen.getByRole("link", { current: "page" }).textContent).toBe(
      "Projects",
    );
  });
});
