// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Tag } from "./Tag";
import type { TagProps } from "./Tag.types";

afterEach(cleanup);

describe("Tag", () => {
  it("sets a readable displayName", () => {
    expect(Tag.displayName).toBe("Tag");
  });

  it("composes keyboard handlers and protects button semantics", () => {
    const onClick = vi.fn();
    const onKeyDown = vi.fn();
    render(
      <Tag onClick={onClick} onKeyDown={onKeyDown} role="note">
        Filter
      </Tag>,
    );

    const tag = screen.getByRole("note");
    fireEvent.keyDown(tag, { key: " " });

    expect(onKeyDown).toHaveBeenCalledOnce();
    expect(onClick).toHaveBeenCalledOnce();
    expect(onClick.mock.calls[0]![0].nativeEvent).toBeInstanceOf(MouseEvent);
    expect(tag.classList.contains("gs-tag-interactive")).toBe(true);
    expect(tag.getAttribute("data-interactive")).toBe("true");
  });

  it("maps size, tone, icon, and close control to stable classes", () => {
    render(
      <Tag size="sm" tone="warning" closable>
        <Tag.Icon>
          <svg />
        </Tag.Icon>
        Draft
      </Tag>,
    );
    const tag = screen.getByText("Draft").parentElement!;
    const close = screen.getByRole("button", { name: "Remove Draft" });

    expect(tag.classList.contains("gs-tag-size-sm")).toBe(true);
    expect(tag.classList.contains("gs-tag-tone-warning")).toBe(true);
    expect(
      tag
        .querySelector(".gs-tag-icon")
        ?.classList.contains("gs-tag-icon-size-sm"),
    ).toBe(true);
    expect(close.classList.contains("gs-tag-close")).toBe(true);
  });

  it("does not activate when the consumer prevents the key event", () => {
    const onClick = vi.fn();
    render(
      <Tag onClick={onClick} onKeyDown={(event) => event.preventDefault()}>
        Filter
      </Tag>,
    );

    fireEvent.keyDown(screen.getByRole("button", { name: "Filter" }), {
      key: "Enter",
    });
    expect(onClick).not.toHaveBeenCalled();
  });

  it("removes root interaction when closable and onClick are combined at runtime", () => {
    const onClick = vi.fn();
    const onClose = vi.fn();
    const invalidProps = {
      closable: true,
      onClick,
      onClose,
      role: "button",
      tabIndex: 0,
    } as unknown as TagProps;
    render(
      <Tag data-testid="tag" {...invalidProps}>
        Filter
      </Tag>,
    );

    const tag = screen.getByTestId("tag");
    const remove = screen.getByRole("button", { name: "Remove Filter" });

    expect(tag.getAttribute("role")).toBeNull();
    expect(tag.getAttribute("tabindex")).toBeNull();
    expect(tag.getAttribute("data-interactive")).toBeNull();
    fireEvent.click(tag);
    fireEvent.click(remove);

    expect(onClick).not.toHaveBeenCalled();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("uses a custom close control label", () => {
    render(
      <Tag
        closable
        getRemoveLabel={(label) => `Discard${label ? ` ${label}` : ""}`}
      >
        Draft
      </Tag>,
    );

    expect(screen.getByRole("button", { name: "Discard Draft" })).toBeTruthy();
  });
});
