// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TextArea } from "./TextArea";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

describe("TextArea a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(TextArea.displayName).toBe("TextArea");
  });

  it("has no axe violations for a fully composed field", async () => {
    const { container } = render(
      <TextArea required showCount maxLength={140} defaultValue="Draft">
        <TextArea.Label>Summary</TextArea.Label>
        <TextArea.Description>Keep it concise.</TextArea.Description>
        <TextArea.ErrorMessage>Summary is required.</TextArea.ErrorMessage>
      </TextArea>,
    );

    await expectNoAxeViolations(container);
  });

  it("has no axe violations for a label-less textarea", async () => {
    const { container } = render(<TextArea aria-label="Notes" autosize />);

    await expectNoAxeViolations(container);
  });

  it("names the control from its composed label", () => {
    render(
      <TextArea>
        <TextArea.Label>Summary</TextArea.Label>
      </TextArea>,
    );

    const textArea = screen.getByRole("textbox", { name: "Summary" });
    expect(document.querySelector("label")!.getAttribute("for")).toBe(
      textArea.id,
    );
  });

  it("points aria-describedby at both the description and the error", () => {
    render(
      <TextArea>
        <TextArea.Label>Summary</TextArea.Label>
        <TextArea.Description>Keep it concise.</TextArea.Description>
        <TextArea.ErrorMessage>Summary is required.</TextArea.ErrorMessage>
      </TextArea>,
    );

    const textArea = screen.getByRole("textbox", { name: "Summary" });
    const describedBy = textArea.getAttribute("aria-describedby")!.split(" ");

    expect(describedBy).toContain(screen.getByText("Keep it concise.").id);
    expect(describedBy).toContain(screen.getByText("Summary is required.").id);
    expect(screen.getByRole("alert").textContent).toBe("Summary is required.");
  });

  it("exposes required, invalid, and read-only state", () => {
    const { rerender } = render(
      <TextArea required invalid>
        <TextArea.Label>Summary</TextArea.Label>
      </TextArea>,
    );

    const textArea = screen.getByRole("textbox", {
      name: "Summary",
    }) as HTMLTextAreaElement;
    expect(textArea.required).toBe(true);
    expect(textArea.getAttribute("aria-invalid")).toBe("true");

    rerender(<TextArea aria-label="Summary" readOnly />);

    expect((screen.getByRole("textbox") as HTMLTextAreaElement).readOnly).toBe(
      true,
    );
  });

  it("keeps a disabled textarea out of the accessibility tree as an editable control", () => {
    render(<TextArea aria-label="Notes" disabled />);

    expect((screen.getByRole("textbox") as HTMLTextAreaElement).disabled).toBe(
      true,
    );
  });
});
