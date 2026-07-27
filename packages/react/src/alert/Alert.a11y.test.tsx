// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Alert } from "./Alert";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("Alert a11y", () => {
  it("has no axe violations for a dismissible alert", async () => {
    const { container } = render(
      <Alert tone="error" closable>
        <Alert.Title>Deploy failed</Alert.Title>
        <Alert.Description>Three checks did not pass.</Alert.Description>
        <Alert.Action>
          <a href="#logs">View logs</a>
        </Alert.Action>
      </Alert>,
    );

    await expectNoAxeViolations(container);
  });

  it("uses role=status for calm tones and role=alert for urgent tones", () => {
    const { rerender } = render(<Alert tone="info">Heads up</Alert>);
    expect(screen.getByRole("status")).toBeTruthy();

    rerender(<Alert tone="success">Saved</Alert>);
    expect(screen.getByRole("status")).toBeTruthy();

    rerender(<Alert tone="warning">Careful</Alert>);
    expect(screen.getByRole("alert")).toBeTruthy();

    rerender(<Alert tone="error">Failed</Alert>);
    expect(screen.getByRole("alert")).toBeTruthy();
  });

  it("lets an explicit role win over the tone mapping", () => {
    render(
      <Alert tone="error" role="note">
        Archived
      </Alert>,
    );

    expect(screen.getByRole("note")).toBeTruthy();
  });

  it("exposes an accessible name on the dismiss button and hides icons", () => {
    render(
      <Alert closable tone="warning">
        <Alert.Title>Storage almost full</Alert.Title>
      </Alert>,
    );

    expect(screen.getByRole("button", { name: "Dismiss" })).toBeTruthy();
    const icon = document.querySelector(".gs-alert-icon")!;
    expect(icon.getAttribute("aria-hidden")).toBe("true");
  });

  it("keeps the dismiss control reachable from the keyboard", () => {
    const onClose = vi.fn();
    render(
      <Alert closable closeLabel="Hide alert" onClose={onClose}>
        Temporary note
      </Alert>,
    );

    const close = screen.getByRole("button", { name: "Hide alert" });
    expect(close.getAttribute("type")).toBe("button");
    close.focus();
    expect(document.activeElement).toBe(close);

    fireEvent.click(close);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("keeps the live region in the accessibility tree while announcing", () => {
    render(
      <Alert tone="info">
        <Alert.Title>Sync started</Alert.Title>
      </Alert>,
    );

    const status = screen.getByRole("status");
    expect(status.getAttribute("aria-hidden")).toBeNull();
    expect(status.textContent).toContain("Sync started");
  });
});
