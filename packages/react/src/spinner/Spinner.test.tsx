import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Spinner } from "./Spinner";

describe("Spinner", () => {
  it("sets a readable displayName", () => {
    expect(Spinner.displayName).toBe("Spinner");
  });

  it("maps visual props to stable class and data hooks", () => {
    const markup = renderToStaticMarkup(
      <Spinner size="lg" tone="success" className="custom-spinner" />,
    );

    expect(markup).toContain("gs-spinner-size-lg");
    expect(markup).toContain("gs-spinner-tone-success");
    expect(markup).toContain('data-size="lg"');
    expect(markup).toContain('data-tone="success"');
    expect(markup).toContain('class="gs-spinner-svg"');
    expect(markup).toContain('class="gs-spinner-track"');
    expect(markup).toContain('class="gs-spinner-arc"');
    expect(markup).toContain('aria-hidden="true"');
    expect(markup).toContain("custom-spinner");
  });

  it("resolves the accessible name from label with an aria-label override", () => {
    expect(renderToStaticMarkup(<Spinner />)).toContain('aria-label="Loading"');
    expect(renderToStaticMarkup(<Spinner label="Saving draft" />)).toContain(
      'aria-label="Saving draft"',
    );
    expect(
      renderToStaticMarkup(<Spinner label="Saving" aria-label="Uploading" />),
    ).toContain('aria-label="Uploading"');
  });
});
