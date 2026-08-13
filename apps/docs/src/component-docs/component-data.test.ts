import { describe, expect, it } from "vitest";
import {
  componentImport,
  components,
  componentsBySlug,
} from "./component-data";

describe("component data", () => {
  it("generates a dedicated public import for every component", () => {
    for (const component of components) {
      const importName =
        component.importName ?? component.name.replaceAll(" ", "");
      const publicSubpath = component.publicSubpath ?? component.slug;

      expect(componentImport(component)).toBe(
        `import { ${importName} } from "velune/react/${publicSubpath}";`,
      );
    }
  });

  it("describes the intended layout roles", () => {
    expect(componentsBySlug.get("flex")?.description).toContain("primary");
    expect(componentsBySlug.get("grid")?.description).toContain("primary");
    expect(componentsBySlug.get("container")?.description).toContain("page");
    expect(componentsBySlug.get("separator")?.description).toContain(
      "structure",
    );
    expect(componentsBySlug.get("box")?.description).toContain("wrapper");
    expect(componentsBySlug.get("stack")?.description).toContain("spacing");
    expect(componentsBySlug.get("scroll-area")?.description).toBe(
      "Create an accessible scroll region for bounded content.",
    );
  });
});
