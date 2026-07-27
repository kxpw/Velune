// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Progress } from "./Progress";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Progress a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Progress.displayName).toBe("Progress");
  });

  it("has no axe violations determinate or indeterminate", async () => {
    const { container } = render(
      <>
        <Progress value={40} aria-label="Upload progress" />
        <Progress aria-label="Publishing" />
        <Progress value={90} max={120} aria-label="Processed files" showValue />
      </>,
    );

    await expectNoAxeViolations(container);
  });

  it("publishes the full progressbar value range", () => {
    render(<Progress value={30} max={60} aria-label="Processed files" />);

    const progress = screen.getByRole("progressbar", {
      name: "Processed files",
    });
    expect(progress.getAttribute("aria-valuenow")).toBe("30");
    expect(progress.getAttribute("aria-valuemin")).toBe("0");
    expect(progress.getAttribute("aria-valuemax")).toBe("60");
    expect(progress.getAttribute("aria-valuetext")).toBe("50%");
  });

  it("omits aria-valuenow and aria-valuetext while indeterminate", () => {
    render(<Progress aria-label="Publishing" />);

    const progress = screen.getByRole("progressbar", { name: "Publishing" });
    expect(progress.hasAttribute("aria-valuenow")).toBe(false);
    expect(progress.hasAttribute("aria-valuetext")).toBe(false);
    expect(progress.getAttribute("data-state")).toBe("indeterminate");
  });

  it("clamps out-of-range values so aria-valuenow stays inside the range", () => {
    const { rerender } = render(<Progress value={-20} aria-label="Upload" />);
    const progress = screen.getByRole("progressbar", { name: "Upload" });
    expect(progress.getAttribute("aria-valuenow")).toBe("0");

    rerender(<Progress value={400} aria-label="Upload" />);
    expect(progress.getAttribute("aria-valuenow")).toBe("100");
    expect(progress.getAttribute("aria-valuetext")).toBe("100%");
  });

  it("hides the decorative track and duplicated percentage text", () => {
    render(<Progress value={40} aria-label="Upload" showValue />);

    const progress = screen.getByRole("progressbar", { name: "Upload" });
    expect(
      progress.querySelector(".gs-progress-track")!.getAttribute("aria-hidden"),
    ).toBe("true");
    const value = progress.querySelector(".gs-progress-value")!;
    expect(value.textContent).toBe("40%");
    expect(value.getAttribute("aria-hidden")).toBe("true");
  });

  it("supports naming the bar from a visible label element", () => {
    render(
      <>
        <span id="upload-label">Upload progress</span>
        <Progress value={10} aria-labelledby="upload-label" />
      </>,
    );

    expect(
      screen.getByRole("progressbar", { name: "Upload progress" }),
    ).toBeTruthy();
  });
});
