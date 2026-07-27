// @vitest-environment jsdom

import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Form } from "./Form";
import { Input } from "../input";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

function renderEmailForm() {
  return render(
    <Form initialValues={{ email: "" }}>
      <Form.Item
        name="email"
        required
        rules={[{ required: "Email is required" }]}
      >
        <Input>
          <Input.Label>Email</Input.Label>
        </Input>
      </Form.Item>
      <button type="submit">Submit</button>
    </Form>,
  );
}

async function submitAndFail() {
  fireEvent.click(screen.getByRole("button", { name: "Submit" }));
  return screen.findByRole("alert");
}

describe("Form a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect(Form.displayName).toBe("Form");
  });

  it("has no axe violations before or after a failed submit", async () => {
    const { container } = renderEmailForm();

    await expectNoAxeViolations(container);

    await submitAndFail();

    await expectNoAxeViolations(container);
  });

  it("announces the validation message through a live region", async () => {
    renderEmailForm();

    const alert = await submitAndFail();

    expect(alert.textContent).toBe("Email is required");
  });

  it("wires aria-invalid and aria-describedby onto the control it validates", async () => {
    renderEmailForm();

    const alert = await submitAndFail();
    const input = screen.getByRole("textbox", { name: "Email" });

    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(input.getAttribute("aria-describedby")!.split(" ")).toContain(
      alert.id,
    );
  });

  it("marks required fields on the control rather than only visually", () => {
    render(
      <Form>
        <Form.Item name="email" required>
          <input aria-label="Email" />
        </Form.Item>
      </Form>,
    );

    expect(
      (screen.getByRole("textbox", { name: "Email" }) as HTMLInputElement)
        .required,
    ).toBe(true);
  });

  it("moves focus to the first invalid control when submit fails", async () => {
    render(
      <Form initialValues={{ email: "", name: "" }}>
        <Form.Item name="email" rules={[{ required: "Email is required" }]}>
          <input aria-label="Email" />
        </Form.Item>
        <Form.Item name="name" rules={[{ required: "Name is required" }]}>
          <input aria-label="Name" />
        </Form.Item>
        <button type="submit">Submit</button>
      </Form>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Submit" }));

    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByRole("textbox", { name: "Email" }),
      ),
    );
  });

  it("clears the invalid state once the field becomes valid again", async () => {
    renderEmailForm();
    await submitAndFail();
    const input = screen.getByRole("textbox", { name: "Email" });

    fireEvent.change(input, { target: { value: "ada@example.com" } });
    fireEvent.blur(input);

    await waitFor(() => expect(screen.queryByRole("alert")).toBeNull());
    expect(input.getAttribute("aria-invalid")).toBeNull();
    expect(input.getAttribute("aria-describedby")).toBeNull();
  });
});
