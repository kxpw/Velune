// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { List } from "./List";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("List a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(List.displayName).toBe("List");
  });

  it("has no axe violations for static and interactive lists", async () => {
    const { container } = render(
      <>
        <List aria-label="People">
          <List.Item>
            <List.Content>
              <List.Title>Ada Lovelace</List.Title>
              <List.Description>First programmer</List.Description>
            </List.Content>
          </List.Item>
        </List>
        <List aria-label="Settings">
          <List.Item onClick={() => undefined}>
            <List.Content>
              <List.Title>Notifications</List.Title>
            </List.Content>
          </List.Item>
          <List.Item interactive disabled>
            <List.Content>
              <List.Title>Billing</List.Title>
            </List.Content>
          </List.Item>
        </List>
      </>,
    );

    await expectNoAxeViolations(container);
  });

  it("keeps listitem on the li and button on the inner control", () => {
    render(
      <List aria-label="Settings">
        <List.Item onClick={() => undefined}>Notifications</List.Item>
      </List>,
    );

    const item = screen.getByRole("listitem");
    const action = screen.getByRole("button", { name: "Notifications" });
    expect(item.contains(action)).toBe(true);
    expect(item.getAttribute("role")).toBeNull();
    expect(action.tagName).toBe("DIV");
  });
});
