// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ReliefCard } from "./ReliefCard";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("ReliefCard a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(ReliefCard.displayName).toBe("ReliefCard");
    expect(ReliefCard.Title.displayName).toBe("ReliefCard.Title");
    expect(ReliefCard.Description.displayName).toBe("ReliefCard.Description");
    expect(ReliefCard.Action.displayName).toBe("ReliefCard.Action");
  });

  it("becomes a named region when the caller labels it", () => {
    render(
      <ReliefCard aria-labelledby="relief-title">
        <ReliefCard.Title id="relief-title">Quiet mornings</ReliefCard.Title>
        <ReliefCard.Description>A slower start.</ReliefCard.Description>
      </ReliefCard>,
    );

    const region = screen.getByRole("region", { name: "Quiet mornings" });
    expect(region.tagName).toBe("SECTION");
  });

  it("renders the title as a real heading at the requested level", () => {
    render(
      <ReliefCard>
        <ReliefCard.Title as="h3">Quiet mornings</ReliefCard.Title>
      </ReliefCard>,
    );

    const heading = screen.getByRole("heading", { name: "Quiet mornings" });
    expect(heading.tagName).toBe("H3");
    expect(heading.getAttribute("aria-level")).toBeNull();
  });

  it("hides the decorative texture layer from assistive technology", () => {
    const { container } = render(
      <ReliefCard>
        <ReliefCard.Title>Quiet mornings</ReliefCard.Title>
      </ReliefCard>,
    );

    const texture = container.querySelector(".gs-relief-card-texture");
    expect(texture).not.toBeNull();
    expect(texture!.getAttribute("aria-hidden")).toBe("true");
  });

  it("has no axe violations for a labelled card with an action", async () => {
    const { container } = render(
      <ReliefCard aria-labelledby="relief-axe-title">
        <ReliefCard.Title as="h1" id="relief-axe-title">
          Quiet mornings
        </ReliefCard.Title>
        <ReliefCard.Description>
          A slower start to the day.
        </ReliefCard.Description>
        <ReliefCard.Action>
          <a href="#read">Read more</a>
        </ReliefCard.Action>
      </ReliefCard>,
    );

    await expectNoAxeViolations(container);
  });
});
