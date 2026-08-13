// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { expectNoAxeViolations } from "../test-utils/axe";
import { Link } from "./Link";

afterEach(cleanup);

describe("Link a11y", () => {
  it("has no axe violations", async () => {
    const { container } = render(
      <p>
        Read the <Link href="/docs">documentation</Link> or visit the{" "}
        <Link href="https://example.com" external>
          external reference
        </Link>
        .
      </p>,
    );

    await expectNoAxeViolations(container);
    expect(screen.getAllByRole("link")).toHaveLength(2);
  });
});
