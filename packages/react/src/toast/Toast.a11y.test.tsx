// @vitest-environment jsdom

import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ToastProvider } from "./ToastProvider";
import { toast } from "./toast";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(() => {
  cleanup();
  toast.dismiss();
});

describe("Toast a11y", () => {
  it("keeps provider displayName available to tooling", () => {
    expect(ToastProvider.displayName).toBe("ToastProvider");
  });

  it("announces toasts politely inside a labelled region", async () => {
    render(<ToastProvider />);

    act(() => {
      toast.success("Profile saved");
    });

    const status = await screen.findByRole("status");
    expect(status.getAttribute("aria-live")).toBe("polite");
    expect(screen.getByRole("region", { name: "Notifications" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Dismiss" })).toBeTruthy();

    await expectNoAxeViolations(document.body);
  });

  it("has no axe violations with mixed tones on screen", async () => {
    render(<ToastProvider />);

    act(() => {
      toast.success("Profile saved");
      toast.error("Sync failed");
    });

    await screen.findByText("Sync failed");
    await expectNoAxeViolations(document.body);
  });
});
