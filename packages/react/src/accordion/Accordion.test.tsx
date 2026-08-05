// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Accordion } from "./Accordion";

afterEach(cleanup);

describe("Accordion", () => {
  it("sets readable displayNames", () => {
    expect(Accordion.displayName).toBe("Accordion");
    expect(Accordion.Item.displayName).toBe("Accordion.Item");
    expect(Accordion.Trigger.displayName).toBe("Accordion.Trigger");
    expect(Accordion.Content.displayName).toBe("Accordion.Content");
  });

  it("pre-mounts closed content only when forceMount is enabled", () => {
    const renderAccordion = (forceMount: boolean) => (
      <Accordion>
        <Accordion.Item value="details">
          <Accordion.Trigger>Details</Accordion.Trigger>
          <Accordion.Content forceMount={forceMount}>
            Hidden details
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    );
    const { rerender } = render(renderAccordion(false));

    expect(screen.queryByText("Hidden details")).toBeNull();
    rerender(renderAccordion(true));
    expect(screen.getByText("Hidden details")).toBeTruthy();
  });

  it("moves focus between enabled triggers with arrow keys", () => {
    render(
      <Accordion>
        <Accordion.Item value="first item">
          <Accordion.Trigger>First</Accordion.Trigger>
          <Accordion.Content>First content</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="second" disabled>
          <Accordion.Trigger>Second</Accordion.Trigger>
          <Accordion.Content>Second content</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="third">
          <Accordion.Trigger>Third</Accordion.Trigger>
          <Accordion.Content>Third content</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    const first = screen.getByRole("button", { name: "First" });
    const third = screen.getByRole("button", { name: "Third" });
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowDown" });

    expect(document.activeElement).toBe(third);
    expect(first.id).not.toContain("first item");
  });

  it("follows DOM order after keyed items are rearranged", () => {
    const renderAccordion = (reversed: boolean) => (
      <Accordion>
        {(reversed ? ["second", "first"] : ["first", "second"]).map((value) => (
          <Accordion.Item key={value} value={value}>
            <Accordion.Trigger>
              {value === "first" ? "First" : "Second"}
            </Accordion.Trigger>
            <Accordion.Content>{value} content</Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion>
    );
    const { rerender } = render(renderAccordion(false));
    rerender(renderAccordion(true));

    const second = screen.getByRole("button", { name: "Second" });
    const first = screen.getByRole("button", { name: "First" });
    second.focus();
    fireEvent.keyDown(second, { key: "ArrowDown" });

    expect(document.activeElement).toBe(first);
  });

  it("follows RTL direction for horizontal keyboard navigation", () => {
    render(
      <Accordion orientation="horizontal" dir="rtl">
        <Accordion.Item value="first">
          <Accordion.Trigger>First</Accordion.Trigger>
        </Accordion.Item>
        <Accordion.Item value="second">
          <Accordion.Trigger>Second</Accordion.Trigger>
        </Accordion.Item>
        <Accordion.Item value="third">
          <Accordion.Trigger>Third</Accordion.Trigger>
        </Accordion.Item>
      </Accordion>,
    );

    const root = document.querySelector(".gs-collapse")!;
    const first = screen.getByRole("button", { name: "First" });
    const second = screen.getByRole("button", { name: "Second" });
    second.focus();
    fireEvent.keyDown(second, { key: "ArrowRight" });

    expect(document.activeElement).toBe(first);
    expect(root.getAttribute("dir")).toBe("rtl");
    expect(root.getAttribute("data-orientation")).toBe("horizontal");
    expect(root.classList.contains("gs-collapse-orientation-horizontal")).toBe(
      true,
    );
    expect(
      first
        .closest(".gs-collapse-item")
        ?.classList.contains("gs-collapse-item-orientation-horizontal"),
    ).toBe(true);

    fireEvent.keyDown(first, { key: "ArrowDown" });
    expect(document.activeElement).toBe(first);
  });

  it("disables every item from the root without emitting changes", () => {
    const onValueChange = vi.fn();
    render(
      <Accordion disabled onValueChange={onValueChange}>
        <Accordion.Item value="first">
          <Accordion.Trigger>First</Accordion.Trigger>
          <Accordion.Content>First content</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="second">
          <Accordion.Trigger>Second</Accordion.Trigger>
          <Accordion.Content>Second content</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    const triggers = screen.getAllByRole("button") as HTMLButtonElement[];
    expect(triggers.every((trigger) => trigger.disabled)).toBe(true);
    expect(
      document.querySelectorAll('.gs-collapse-item[data-disabled="true"]'),
    ).toHaveLength(2);

    fireEvent.click(triggers[0]!);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("lets consumers cancel root keyboard navigation", () => {
    render(
      <Accordion onKeyDown={(event) => event.preventDefault()}>
        <Accordion.Item value="first">
          <Accordion.Trigger>First</Accordion.Trigger>
        </Accordion.Item>
        <Accordion.Item value="second">
          <Accordion.Trigger>Second</Accordion.Trigger>
        </Accordion.Item>
      </Accordion>,
    );

    const first = screen.getByRole("button", { name: "First" });
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowDown" });

    expect(document.activeElement).toBe(first);
  });

  it("keeps closed force-mounted content hidden and inert", () => {
    render(
      <Accordion>
        <Accordion.Item value="details">
          <Accordion.Trigger>Details</Accordion.Trigger>
          <Accordion.Content forceMount aria-hidden={false}>
            Hidden details
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    const content = document.querySelector<HTMLElement>(
      ".gs-collapse-content",
    )!;
    expect(content.getAttribute("aria-hidden")).toBe("true");
    expect(content.hasAttribute("inert")).toBe(true);
  });

  it("keeps a mounted content ref stable across open and prop updates", () => {
    const ref = vi.fn();
    const renderAccordion = (value: string, className: string) => (
      <Accordion value={value} onValueChange={() => {}}>
        <Accordion.Item value="details">
          <Accordion.Trigger>Details</Accordion.Trigger>
          <Accordion.Content ref={ref} forceMount className={className}>
            Hidden details
          </Accordion.Content>
        </Accordion.Item>
      </Accordion>
    );
    const { rerender } = render(renderAccordion("other", "initial"));
    const content = document.querySelector(".gs-collapse-content");

    rerender(renderAccordion("details", "updated"));

    expect(ref).toHaveBeenCalledOnce();
    expect(ref).toHaveBeenLastCalledWith(content);
    expect(content?.hasAttribute("inert")).toBe(false);
    expect(content?.getAttribute("data-state")).toBe("open");
    expect(content?.classList.contains("gs-collapse-content-open")).toBe(true);
    expect(
      content
        ?.querySelector(".gs-collapse-content-inner")
        ?.classList.contains("gs-collapse-content-inner-open"),
    ).toBe(true);
  });

  it("normalizes uncontrolled values when type changes to single", () => {
    const renderAccordion = (type: "single" | "multiple") => {
      const modeProps =
        type === "multiple"
          ? { type: "multiple" as const, defaultValue: ["first", "second"] }
          : { type: "single" as const, defaultValue: "first" };
      return (
        <Accordion {...modeProps}>
          <Accordion.Item value="first">
            <Accordion.Trigger>First</Accordion.Trigger>
            <Accordion.Content forceMount>First content</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="second">
            <Accordion.Trigger>Second</Accordion.Trigger>
            <Accordion.Content forceMount>Second content</Accordion.Content>
          </Accordion.Item>
        </Accordion>
      );
    };
    const { rerender } = render(renderAccordion("multiple"));

    expect(
      screen
        .getByRole("button", { name: "First" })
        .getAttribute("aria-expanded"),
    ).toBe("true");
    expect(
      screen
        .getByRole("button", { name: "Second" })
        .getAttribute("aria-expanded"),
    ).toBe("true");
    rerender(renderAccordion("single"));

    expect(
      screen
        .getByRole("button", { name: "First" })
        .getAttribute("aria-expanded"),
    ).toBe("true");
    expect(
      screen
        .getByRole("button", { name: "Second" })
        .getAttribute("aria-expanded"),
    ).toBe("false");
  });
});
