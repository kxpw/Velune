import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Badge } from "./Badge";

describe("Badge", () => {
  it("sets a readable displayName", () => {
    expect(Badge.displayName).toBe("Badge");
  });

  it("maps tone and dot state to stable component modifiers", () => {
    const markup = renderToStaticMarkup(
      <Badge dot tone="success" className="custom-badge" />,
    );

    expect(markup).toContain("gs-badge-tone-success");
    expect(markup).toContain("gs-badge-pill-dot");
    expect(markup).toContain('data-dot="true"');
    expect(markup).toContain("custom-badge");
  });

  it("marks an attached pill for native CSS positioning", () => {
    const markup = renderToStaticMarkup(
      <Badge count={4}>
        <button type="button">Inbox</button>
      </Badge>,
    );

    expect(markup).toContain("gs-badge-attached");
    expect(markup).toContain("gs-badge-pill-attached");
    expect(markup).toContain('data-attached="true"');
    expect(markup).not.toContain("translate-");
  });
});
