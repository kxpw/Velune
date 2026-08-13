// @vitest-environment jsdom

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Progress } from "./Progress";

afterEach(cleanup);

describe("Progress", () => {
  it("uses the active brand color for its default fill", () => {
    const css = readFileSync(
      resolve(process.cwd(), "src/progress/Progress.css"),
      "utf8",
    );

    expect(css).toContain("background: var(--color-primary);");
  });

  it("sets a readable displayName", () => {
    expect(Progress.displayName).toBe("Progress");
  });

  it("places progress semantics on the forwarded root and sanitizes NaN", () => {
    render(<Progress value={Number.NaN} aria-label="Upload progress" />);

    const progress = screen.getByRole("progressbar", {
      name: "Upload progress",
    });
    expect(progress.classList.contains("gs-progress")).toBe(true);
    expect(progress.getAttribute("aria-valuenow")).toBe("0");
    expect(progress.querySelector("[role='progressbar']")).toBeNull();
  });

  it("exposes protected state data and a custom accessible value label", () => {
    render(
      <Progress
        value={30}
        max={60}
        aria-label="Processed files"
        getValueLabel={(value, max) => `${value} of ${max} files`}
        data-state="complete"
        data-value="invalid"
        data-max="invalid"
      />,
    );

    const progress = screen.getByRole("progressbar", {
      name: "Processed files",
    });
    expect(progress.getAttribute("aria-valuetext")).toBe("30 of 60 files");
    expect(progress.getAttribute("data-state")).toBe("loading");
    expect(progress.getAttribute("data-value")).toBe("30");
    expect(progress.getAttribute("data-max")).toBe("60");
  });

  it("uses complete and indeterminate state semantics", () => {
    const { rerender } = render(<Progress value={100} aria-label="Publish" />);
    const progress = screen.getByRole("progressbar", { name: "Publish" });

    expect(progress.getAttribute("data-state")).toBe("complete");
    expect(progress.getAttribute("aria-valuetext")).toBe("100%");

    rerender(<Progress aria-label="Publish" />);
    expect(progress.getAttribute("data-state")).toBe("indeterminate");
    expect(progress.getAttribute("data-indeterminate")).toBe("true");
    expect(progress.hasAttribute("aria-valuetext")).toBe(false);
    const fill = progress.querySelector(".gs-progress-fill")!;
    expect(fill.classList.contains("gs-progress-fill-indeterminate")).toBe(
      true,
    );
  });

  it("maps size and value display to stable component classes", () => {
    render(<Progress size="sm" value={40} aria-label="Upload" showValue />);
    const progress = screen.getByRole("progressbar", { name: "Upload" });

    expect(progress.getAttribute("data-size")).toBe("sm");
    expect(
      progress
        .querySelector(".gs-progress-track")
        ?.classList.contains("gs-progress-track-size-sm"),
    ).toBe(true);
    expect(
      screen.getByText("40%").classList.contains("gs-progress-value"),
    ).toBe(true);
    expect(
      progress
        .querySelector(".gs-progress-fill")
        ?.classList.contains("gs-progress-fill-determinate"),
    ).toBe(true);
  });
});
