import { describe, expect, it } from "vitest";
import type { ComponentEntry } from "../../component-docs/component-data";
import { componentMatchesQuery } from "./ComponentChrome";

const scrollArea: ComponentEntry = {
  slug: "scroll-area",
  name: "Scroll Area",
  category: "Layout",
  description: "Create an accessible scroll region for bounded content.",
};

describe("componentMatchesQuery", () => {
  it("matches multiple terms across component metadata", () => {
    expect(componentMatchesQuery(scrollArea, "accessible scroll")).toBe(true);
    expect(componentMatchesQuery(scrollArea, "layout bounded")).toBe(true);
  });

  it("requires every query term to match", () => {
    expect(componentMatchesQuery(scrollArea, "accessible dialog")).toBe(false);
  });
});
