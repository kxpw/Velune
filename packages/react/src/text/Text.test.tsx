import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Text } from "./Text";

describe("Text", () => {
  it("sets a readable displayName", () => {
    expect(Text.displayName).toBe("Text");
  });

  it("maps typography props to stable component modifiers", () => {
    const markup = renderToStaticMarkup(
      <Text
        as="p"
        size="2xl"
        weight="medium"
        tone="success"
        family="mono"
        align="center"
        lines={3}
      >
        Result
      </Text>,
    );

    expect(markup).toContain("gs-text-size-2xl");
    expect(markup).toContain("gs-text-weight-medium");
    expect(markup).toContain("gs-text-tone-success");
    expect(markup).toContain("gs-text-family-mono");
    expect(markup).toContain("gs-text-align-center");
    expect(markup).toContain("gs-text-lines-3");
  });

  it("keeps opt-in CJK state with an English language tag", () => {
    const markup = renderToStaticMarkup(
      <Text lang="en" cjk>
        Sample text
      </Text>,
    );

    expect(markup).toContain('lang="en"');
    expect(markup).toContain('data-cjk="true"');
    expect(markup).toContain("gs-text");
  });

  it("scopes CJK typography to Chinese, Japanese, Korean, or explicit opt-in", () => {
    const markup = renderToStaticMarkup(
      <>
        <Text lang="zh">中文排版</Text>
        <Text lang="ja">日本語の組版</Text>
      </>,
    );
    const css = readFileSync(new URL("./Text.css", import.meta.url), "utf8");

    expect(markup).toContain('lang="zh"');
    expect(markup).toContain('lang="ja"');
    expect(markup).not.toContain("data-cjk");
    expect(css).not.toMatch(/\.gs-text\s*{[^}]*letter-spacing/s);
    expect(css).toMatch(
      /\.gs-text:is\(:lang\(zh\), :lang\(ja\), :lang\(ko\), \[data-cjk="true"\]\)\s*{[^}]*letter-spacing/s,
    );
  });

  it("uses the accessible text accent token for the accent tone", () => {
    const markup = renderToStaticMarkup(<Text tone="accent">Accent</Text>);

    expect(markup).toContain("gs-text-tone-accent");
    expect(markup).not.toContain("gs-text-tone-primary");
  });

  it("uses semibold sans typography for heading sizes by default", () => {
    const markup = renderToStaticMarkup(
      <Text as="h1" size="4xl">
        Focus
      </Text>,
    );

    expect(markup).toContain("gs-text-weight-semibold");
    expect(markup).toContain("gs-text-family-sans");
    expect(markup).toContain("gs-text-size-4xl");
  });
});
