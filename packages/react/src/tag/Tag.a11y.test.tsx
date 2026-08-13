// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Tag } from "./Tag";
import type { TagProps } from "./Tag.types";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Tag a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Tag.displayName).toBe("Tag");
  });

  it("adds no role or focus stop for a static tag", () => {
    render(<Tag data-testid="tag">Draft</Tag>);

    const tag = screen.getByTestId("tag");
    expect(tag.getAttribute("role")).toBeNull();
    expect(tag.getAttribute("tabindex")).toBeNull();
  });

  it("labels the dismiss control from the tag text", () => {
    const onClose = vi.fn();
    render(
      <Tag closable onClose={onClose}>
        Draft
      </Tag>,
    );

    const remove = screen.getByRole("button", { name: "Remove Draft" });
    expect(remove.getAttribute("type")).toBe("button");
    remove.click();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("keeps the dismiss control labelled and disabled together with the tag", () => {
    render(
      <Tag closable disabled>
        Draft
      </Tag>,
    );

    const remove = screen.getByRole("button", { name: "Remove Draft" });
    expect((remove as HTMLButtonElement).disabled).toBe(true);
  });

  it("exposes an interactive tag as a focusable button", () => {
    render(<Tag onClick={vi.fn()}>Filter</Tag>);

    const tag = screen.getByRole("button", { name: "Filter" });
    expect(tag.tabIndex).toBe(0);
    expect(tag.getAttribute("aria-disabled")).toBeNull();
  });

  it("takes an interactive tag out of the tab order when disabled", () => {
    render(
      <Tag onClick={vi.fn()} disabled>
        Filter
      </Tag>,
    );

    const tag = screen.getByRole("button", { name: "Filter" });
    expect(tag.tabIndex).toBe(-1);
    expect(tag.getAttribute("aria-disabled")).toBe("true");
  });

  it("has no axe violations for a dismissible tag with an icon", async () => {
    const { container } = render(
      <Tag tone="warning" closable>
        <Tag.Icon>
          <svg aria-hidden="true" />
        </Tag.Icon>
        Draft
      </Tag>,
    );

    await expectNoAxeViolations(container);
  });

  it("has no axe violations for an interactive tag", async () => {
    const { container } = render(<Tag onClick={vi.fn()}>Filter</Tag>);

    await expectNoAxeViolations(container);
  });

  it("has no nested interactive semantics for an invalid combined state", async () => {
    const invalidProps = {
      closable: true,
      onClick: vi.fn(),
    } as unknown as TagProps;
    const { container } = render(
      <Tag data-testid="tag" {...invalidProps}>
        Filter
      </Tag>,
    );

    expect(screen.getByTestId("tag").getAttribute("role")).toBeNull();
    expect(screen.getAllByRole("button")).toHaveLength(1);
    await expectNoAxeViolations(container);
  });
});
