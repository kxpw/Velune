import { vi } from "vitest";

function matchesAny(args: unknown[], snippets: string[]): boolean {
  const combined = args
    .filter((arg): arg is string => typeof arg === "string")
    .join(" ");
  return snippets.some((text) => combined.includes(text));
}

export function silenceConsoleErrorMatching(snippets: string[]) {
  return vi.spyOn(console, "error").mockImplementation((...args: unknown[]) => {
    if (matchesAny(args, snippets)) {
      return;
    }
  });
}

export const reactControlledModeWarnings = [
  "A component changed from controlled to uncontrolled",
  "A component changed from uncontrolled to controlled",
];
