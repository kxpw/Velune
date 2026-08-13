import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Separator } from "./Separator";

describe("Separator", () => {
  it("sets a readable displayName", () => {
    expect(Separator.displayName).toBe("Separator");
  });

  it("protects separator semantics from conflicting DOM props", () => {
    const markup = renderToStaticMarkup(
      <Separator
        orientation="vertical"
        role="presentation"
        aria-orientation="horizontal"
      />,
    );

    expect(markup).toContain('role="separator"');
    expect(markup).toContain('aria-orientation="vertical"');
    expect(markup).toContain('data-orientation="vertical"');
    expect(markup).toContain("gs-divider-orientation-vertical");
    expect(markup).toContain("gs-divider-without-content");
  });

  it("maps labeled horizontal variants to stable state hooks", () => {
    const markup = renderToStaticMarkup(
      <Separator variant="subtle" align="start" dashed>
        Details
      </Separator>,
    );

    expect(markup).toContain('data-orientation="horizontal"');
    expect(markup).toContain('data-align="start"');
    expect(markup).toContain('data-variant="subtle"');
    expect(markup).toContain('data-dashed="true"');
    expect(markup).toContain('data-with-content="true"');
    expect(markup).toContain("gs-divider-orientation-horizontal");
    expect(markup).toContain("gs-divider-variant-subtle");
    expect(markup).toContain("gs-divider-dashed");
    expect(markup).toContain("gs-divider-align-start");
    expect(markup).toContain('class="gs-divider-content"');
  });
});
