// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Avatar } from "./Avatar";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Avatar a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Avatar.displayName).toBe("Avatar");
  });

  it("has no axe violations for an overflowing avatar group", async () => {
    const { container } = render(
      <Avatar.Group max={2}>
        <Avatar name="Ada Lovelace" />
        <Avatar src="/grace.png" alt="Grace Hopper" />
        <Avatar name="Alan Turing" />
      </Avatar.Group>,
    );

    await expectNoAxeViolations(container);
  });

  it("names the image avatar from alt", () => {
    render(<Avatar src="/ada.png" alt="Ada Lovelace" />);

    const image = screen.getByRole("img", { name: "Ada Lovelace" });
    expect(image.tagName).toBe("IMG");
  });

  it("names the initials fallback and hides the initials themselves", () => {
    const { container } = render(<Avatar name="Ada Lovelace" />);

    const avatar = screen.getByRole("img", { name: "Ada Lovelace" });
    expect(avatar).toBe(container.firstElementChild);
    expect(
      container
        .querySelector(".gs-avatar-fallback")!
        .getAttribute("aria-hidden"),
    ).toBe("true");
  });

  it("lets an explicit aria-label override the derived name", () => {
    render(<Avatar name="Ada Lovelace" aria-label="Account owner" />);

    expect(screen.getByRole("img", { name: "Account owner" })).toBeTruthy();
    expect(screen.queryByRole("img", { name: "Ada Lovelace" })).toBeNull();
  });

  it("labels the group overflow indicator", () => {
    render(
      <Avatar.Group max={1} overflowLabel={(count) => `${count} more people`}>
        <Avatar name="Ada Lovelace" />
        <Avatar name="Grace Hopper" />
        <Avatar name="Alan Turing" />
      </Avatar.Group>,
    );

    expect(screen.getByRole("group")).toBeTruthy();
    expect(screen.getByRole("img", { name: "2 more people" })).toBeTruthy();
  });
});
