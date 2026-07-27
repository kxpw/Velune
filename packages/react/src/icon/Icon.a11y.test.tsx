// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Icon } from "./Icon";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

function Glyph() {
  return <svg viewBox="0 0 16 16" focusable="false" />;
}

describe("Icon a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Icon.displayName).toBe("Icon");
  });

  it("has no axe violations decorative or labelled", async () => {
    const { container } = render(
      <>
        <Icon>
          <Glyph />
        </Icon>
        <Icon label="Settings">
          <Glyph />
        </Icon>
        <button type="button">
          <Icon>
            <Glyph />
          </Icon>
          Save
        </button>
      </>,
    );

    await expectNoAxeViolations(container);
  });

  it("stays decorative by default and names itself when labeled", () => {
    const { rerender } = render(
      <Icon data-testid="icon">
        <svg />
      </Icon>,
    );

    expect(screen.getByTestId("icon").getAttribute("aria-hidden")).toBe("true");

    rerender(
      <Icon label="Settings" data-testid="icon">
        <svg />
      </Icon>,
    );

    expect(screen.getByRole("img", { name: "Settings" })).toBeTruthy();
  });

  it("treats an empty label as decorative rather than an unnamed image", () => {
    render(
      <Icon label="" data-testid="icon">
        <Glyph />
      </Icon>,
    );

    const icon = screen.getByTestId("icon");
    expect(icon.getAttribute("role")).toBeNull();
    expect(icon.getAttribute("aria-hidden")).toBe("true");
  });

  it("does not contribute a duplicate name inside a labelled control", () => {
    render(
      <button type="button">
        <Icon>
          <Glyph />
        </Icon>
        Save
      </button>,
    );

    expect(screen.getByRole("button", { name: "Save" })).toBeTruthy();
  });
});
