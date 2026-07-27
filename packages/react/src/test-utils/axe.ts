import axe from "axe-core";
import { expect } from "vitest";

/**
 * Rules that cannot produce a trustworthy result inside jsdom and are covered
 * by the Playwright accessibility suite instead:
 *
 * - colour contrast needs real layout and computed styles;
 * - landmark / region rules judge a whole page, not an isolated component.
 */
const DISABLED_RULES = [
  "color-contrast",
  "landmark-one-main",
  "page-has-heading-one",
  "region",
] as const;

export type AxeOptions = {
  /** Additional rule ids to skip for this assertion, with a reason in code. */
  disabledRules?: readonly string[];
};

/**
 * Runs axe-core against `container` and fails with the violated rule ids and
 * their help text. Components must render inside `document.body` for axe to
 * see them, which is what Testing Library's `render` already does.
 */
export async function expectNoAxeViolations(
  container: Element,
  { disabledRules = [] }: AxeOptions = {},
): Promise<void> {
  const rules: axe.RuleObject = {};
  for (const rule of [...DISABLED_RULES, ...disabledRules]) {
    rules[rule] = { enabled: false };
  }

  const results = await axe.run(container, { rules });
  const summary = results.violations.map(
    (violation) =>
      `${violation.id}: ${violation.help} (${violation.nodes.length} node(s))`,
  );

  expect(summary, summary.join("\n")).toEqual([]);
}
