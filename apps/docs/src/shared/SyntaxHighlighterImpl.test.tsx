import { describe, expect, it } from "vitest";
import { highlightCode } from "./SyntaxHighlighterImpl";
import type { CodeLanguage } from "./SyntaxHighlighter";

describe("highlightCode", () => {
  it.each<[CodeLanguage, string]>([
    ["bash", "if test -f package.json; then echo ready; fi"],
    ["css", ".button { color: red; }"],
    ["json", '{"name":"velune"}'],
    ["ts", "const ready: boolean = true;"],
    ["tsx", "const button = <Button>Save</Button>;"],
  ])("tokenizes %s source with Shiki", async (language, code) => {
    const tokens = await highlightCode(code, language);
    const flattened = tokens.flat();

    expect(flattened.length).toBeGreaterThan(0);
    expect(new Set(flattened.map((token) => token.color)).size).toBeGreaterThan(
      1,
    );
  });
});
