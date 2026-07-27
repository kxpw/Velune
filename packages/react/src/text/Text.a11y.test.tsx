// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Text } from "./Text";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Text a11y", () => {
  it("keeps its displayName available to tooling", () => {
    expect(Text.displayName).toBe("Text");
  });

  it("renders an inline span with no implicit role by default", () => {
    render(<Text data-testid="text">Body copy</Text>);

    const text = screen.getByTestId("text");
    expect(text.tagName).toBe("SPAN");
    expect(text.getAttribute("role")).toBeNull();
  });

  it("produces a real heading at the requested level through as", () => {
    render(
      <>
        <Text as="h2" size="2xl">
          Billing
        </Text>
        <Text as="h3" size="lg">
          Invoices
        </Text>
      </>,
    );

    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(
      "Billing",
    );
    expect(screen.getByRole("heading", { level: 3 }).textContent).toBe(
      "Invoices",
    );
  });

  it("keeps clamped text in the accessibility tree", () => {
    render(
      <Text as="p" data-testid="text" truncate lines={2}>
        A long paragraph that is visually clamped but must stay readable.
      </Text>,
    );

    const text = screen.getByTestId("text");
    expect(text.getAttribute("aria-hidden")).toBeNull();
    expect(text.textContent).toBe(
      "A long paragraph that is visually clamped but must stay readable.",
    );
  });

  it("passes a language tag through for correct pronunciation", () => {
    render(
      <Text data-testid="text" lang="ja" cjk>
        こんにちは
      </Text>,
    );

    expect(screen.getByTestId("text").getAttribute("lang")).toBe("ja");
  });

  it("has no axe violations for headings and body copy", async () => {
    const { container } = render(
      <section aria-label="Billing">
        <Text as="h1" size="4xl">
          Billing
        </Text>
        <Text as="h2" size="2xl">
          Invoices
        </Text>
        <Text as="p" tone="muted">
          Invoices are issued on the first of each month.
        </Text>
      </section>,
    );

    await expectNoAxeViolations(container);
  });
});
