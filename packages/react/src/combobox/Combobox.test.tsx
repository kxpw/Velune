// @vitest-environment jsdom

import { createRef } from "react";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Combobox } from "./Combobox";

afterEach(cleanup);

function renderCombobox(props: Partial<Parameters<typeof Combobox>[0]> = {}) {
  return render(
    <Combobox aria-label="Framework" {...props}>
      <Combobox.Item value="react">React</Combobox.Item>
      <Combobox.Item value="vue">Vue</Combobox.Item>
      <Combobox.Item value="svelte" disabled>
        Svelte
      </Combobox.Item>
    </Combobox>,
  );
}

describe("Combobox", () => {
  it("sets readable displayNames", () => {
    expect(Combobox.displayName).toBe("Combobox");
    expect((Combobox.Label as { displayName?: string }).displayName).toBe(
      "Combobox.Label",
    );
    expect((Combobox.Item as { displayName?: string }).displayName).toBe(
      "Combobox.Item",
    );
    expect((Combobox.Empty as { displayName?: string }).displayName).toBe(
      "Combobox.Empty",
    );
  });

  it("forwards its ref and DOM props", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Combobox ref={ref} aria-label="Framework" data-testid="combobox">
        <Combobox.Item value="react">React</Combobox.Item>
      </Combobox>,
    );

    const element = screen.getByTestId("combobox");
    expect(ref.current).toBe(element);
    expect(element.classList.contains("gs-combobox")).toBe(true);
  });

  it("shows the default value's label in the input", () => {
    renderCombobox({ defaultValue: "vue" });

    const input = screen.getByRole("combobox") as HTMLInputElement;
    expect(input.value).toBe("Vue");
  });

  it("opens on click and selects an option", () => {
    const onValueChange = vi.fn();
    renderCombobox({ onValueChange });

    const input = screen.getByRole("combobox") as HTMLInputElement;
    fireEvent.click(input);
    expect(input.getAttribute("aria-expanded")).toBe("true");

    const options = document.querySelectorAll<HTMLElement>(
      ".gs-combobox-option",
    );
    fireEvent.click(options[1]!);
    expect(onValueChange).toHaveBeenCalledWith("vue");
    expect(input.value).toBe("Vue");
    expect(input.getAttribute("aria-expanded")).toBe("false");
  });

  it("filters options while typing", () => {
    renderCombobox();

    const input = screen.getByRole("combobox");
    fireEvent.change(input, { target: { value: "vu" } });

    const options = document.querySelectorAll<HTMLElement>(
      ".gs-combobox-option",
    );
    expect(options).toHaveLength(1);
    expect(options[0]!.textContent).toBe("Vue");
  });

  it("moves the active option when the first filtered item is disabled", async () => {
    render(
      <Combobox aria-label="Framework">
        <Combobox.Item value="svelte" disabled>
          Svelte
        </Combobox.Item>
        <Combobox.Item value="solid">Solid</Combobox.Item>
      </Combobox>,
    );

    fireEvent.change(screen.getByRole("combobox"), { target: { value: "s" } });

    await waitFor(() =>
      expect(
        document.querySelector('.gs-combobox-option[data-active="true"]')
          ?.textContent,
      ).toContain("Solid"),
    );
  });

  it("shows the empty slot when nothing matches", () => {
    render(
      <Combobox aria-label="Framework">
        <Combobox.Item value="react">React</Combobox.Item>
        <Combobox.Empty>Nothing found.</Combobox.Empty>
      </Combobox>,
    );

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "zzz" },
    });

    expect(screen.getByText("Nothing found.")).toBeTruthy();
    expect(screen.queryAllByRole("option", { hidden: true })).toHaveLength(0);
  });

  it("prefers the NoMatches slot over Empty for a fruitless query", () => {
    render(
      <Combobox aria-label="Framework">
        <Combobox.Item value="react">React</Combobox.Item>
        <Combobox.Empty>No options yet.</Combobox.Empty>
        <Combobox.NoMatches>Try another search.</Combobox.NoMatches>
      </Combobox>,
    );

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "zzz" },
    });

    expect(screen.getByText("Try another search.")).toBeTruthy();
    expect(screen.queryByText("No options yet.")).toBeNull();
  });

  it("selects with keyboard navigation", () => {
    const onValueChange = vi.fn();
    renderCombobox({ onValueChange });

    const input = screen.getByRole("combobox");
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "Enter" });

    expect(onValueChange).toHaveBeenCalledWith("vue");
  });

  it("skips disabled options during keyboard navigation", () => {
    const onValueChange = vi.fn();
    renderCombobox({ onValueChange });

    const input = screen.getByRole("combobox");
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "End" });
    fireEvent.keyDown(input, { key: "Enter" });

    // "Svelte" is disabled, so End lands on "Vue".
    expect(onValueChange).toHaveBeenCalledWith("vue");
  });

  it("closes on Escape and restores the selected label", () => {
    renderCombobox({ defaultValue: "react" });

    const input = screen.getByRole("combobox") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "vu" } });
    expect(input.value).toBe("vu");

    fireEvent.keyDown(input, { key: "Escape" });
    expect(input.getAttribute("aria-expanded")).toBe("false");
    expect(input.value).toBe("React");
  });

  it("supports a controlled value", () => {
    const { rerender } = render(
      <Combobox value="react" aria-label="Framework">
        <Combobox.Item value="react">React</Combobox.Item>
        <Combobox.Item value="vue">Vue</Combobox.Item>
      </Combobox>,
    );

    const input = screen.getByRole("combobox") as HTMLInputElement;
    expect(input.value).toBe("React");

    rerender(
      <Combobox value="vue" aria-label="Framework">
        <Combobox.Item value="react">React</Combobox.Item>
        <Combobox.Item value="vue">Vue</Combobox.Item>
      </Combobox>,
    );
    expect(input.value).toBe("Vue");
  });

  it("submits the selected value with its form", () => {
    const { container } = render(
      <form>
        <Combobox aria-label="Framework" name="framework" defaultValue="react">
          <Combobox.Item value="react">React</Combobox.Item>
          <Combobox.Item value="vue">Vue</Combobox.Item>
        </Combobox>
      </form>,
    );

    const form = container.querySelector("form")!;
    expect(new FormData(form).get("framework")).toBe("react");

    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.click(
      document.querySelectorAll<HTMLElement>(".gs-combobox-option")[1]!,
    );

    expect(new FormData(form).get("framework")).toBe("vue");
  });

  it("dispatches native changes and restores its initial value on reset", async () => {
    const { container } = render(
      <form>
        <Combobox aria-label="Framework" name="framework" defaultValue="react">
          <Combobox.Item value="react">React</Combobox.Item>
          <Combobox.Item value="vue">Vue</Combobox.Item>
        </Combobox>
      </form>,
    );
    const form = container.querySelector("form")!;
    const onChange = vi.fn();
    form.addEventListener("change", onChange);

    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.click(
      document.querySelectorAll<HTMLElement>(".gs-combobox-option")[1]!,
    );
    await waitFor(() => expect(onChange).toHaveBeenCalledOnce());
    expect((screen.getByRole("combobox") as HTMLInputElement).value).toBe(
      "Vue",
    );

    fireEvent.reset(form);
    expect((screen.getByRole("combobox") as HTMLInputElement).value).toBe(
      "React",
    );
    expect(new FormData(form).get("framework")).toBe("react");
  });

  it("does not dispatch native change when a controlled selection is rejected", async () => {
    const { container } = render(
      <form>
        <Combobox
          aria-label="Framework"
          name="framework"
          value="react"
          onValueChange={() => {}}
        >
          <Combobox.Item value="react">React</Combobox.Item>
          <Combobox.Item value="vue">Vue</Combobox.Item>
        </Combobox>
      </form>,
    );
    const form = container.querySelector("form")!;
    const onChange = vi.fn();
    form.addEventListener("change", onChange);

    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.click(
      document.querySelectorAll<HTMLElement>(".gs-combobox-option")[1]!,
    );
    await Promise.resolve();

    expect(onChange).not.toHaveBeenCalled();
    expect(new FormData(form).get("framework")).toBe("react");
  });

  it("blocks form submission while required and empty", () => {
    const { container } = render(
      <form>
        <Combobox aria-label="Framework" name="framework" required>
          <Combobox.Item value="react">React</Combobox.Item>
          <Combobox.Item value="vue">Vue</Combobox.Item>
        </Combobox>
      </form>,
    );

    const form = container.querySelector("form")!;
    expect(form.checkValidity()).toBe(false);

    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.click(
      document.querySelectorAll<HTMLElement>(".gs-combobox-option")[0]!,
    );

    expect(form.checkValidity()).toBe(true);
  });

  it("participates in validation when required without a name", () => {
    const { container } = render(
      <form>
        <Combobox aria-label="Framework" required>
          <Combobox.Item value="react">React</Combobox.Item>
        </Combobox>
      </form>,
    );

    expect(container.querySelector("form")!.checkValidity()).toBe(false);
  });

  it("moves focus to the input when the native control is invalid", () => {
    render(
      <form>
        <Combobox aria-label="Framework" name="framework" required>
          <Combobox.Item value="react">React</Combobox.Item>
        </Combobox>
      </form>,
    );

    const native = document.querySelector<HTMLSelectElement>(
      "select[name=framework]",
    )!;
    fireEvent.invalid(native);

    expect(document.activeElement).toBe(screen.getByRole("combobox"));
  });

  it("omits the native control when neither name nor required is set", () => {
    renderCombobox({ defaultValue: "react" });

    expect(document.querySelector(".gs-combobox-native")).toBeNull();
  });

  it("disables interaction through the disabled prop", () => {
    renderCombobox({ disabled: true });

    const input = screen.getByRole("combobox") as HTMLInputElement;
    expect(input.disabled).toBe(true);
    fireEvent.click(input);
    expect(input.getAttribute("aria-expanded")).toBe("false");
  });

  it("renders label, description, and error message slots", () => {
    render(
      <Combobox aria-label="Framework" invalid>
        <Combobox.Label>Framework</Combobox.Label>
        <Combobox.Description>Pick your main framework.</Combobox.Description>
        <Combobox.ErrorMessage>Framework is required.</Combobox.ErrorMessage>
        <Combobox.Item value="react">React</Combobox.Item>
      </Combobox>,
    );

    expect(screen.getByText("Framework")).toBeTruthy();
    expect(screen.getByText("Pick your main framework.")).toBeTruthy();
    expect(screen.getByRole("alert").textContent).toBe(
      "Framework is required.",
    );
    expect(screen.getByRole("combobox").getAttribute("aria-invalid")).toBe(
      "true",
    );
  });

  it("preserves aria-labelledby when no label slot is composed", () => {
    render(
      <>
        <span id="framework-label">Framework</span>
        <Combobox aria-labelledby="framework-label">
          <Combobox.Item value="react">React</Combobox.Item>
        </Combobox>
      </>,
    );

    expect(screen.getByRole("combobox").getAttribute("aria-labelledby")).toBe(
      "framework-label",
    );
  });

  it("opens when defaultOpen is set", () => {
    renderCombobox({ defaultOpen: true });

    expect(screen.getByRole("combobox").getAttribute("aria-expanded")).toBe(
      "true",
    );
    expect(document.querySelector("[role=listbox]")).not.toBeNull();
  });

  it("supports controlled open state", () => {
    const onOpenChange = vi.fn();
    const { rerender } = renderCombobox({
      open: false,
      onOpenChange,
    });

    expect(screen.getByRole("combobox").getAttribute("aria-expanded")).toBe(
      "false",
    );
    fireEvent.click(screen.getByRole("combobox"));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("combobox").getAttribute("aria-expanded")).toBe(
      "false",
    );

    rerender(
      <Combobox aria-label="Framework" open onOpenChange={onOpenChange}>
        <Combobox.Item value="react">React</Combobox.Item>
        <Combobox.Item value="vue">Vue</Combobox.Item>
      </Combobox>,
    );
    expect(screen.getByRole("combobox").getAttribute("aria-expanded")).toBe(
      "true",
    );

    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Escape" });
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(screen.getByRole("combobox").getAttribute("aria-expanded")).toBe(
      "true",
    );
  });

  it("notifies onOpenChange when disabled forces the panel closed", () => {
    const onOpenChange = vi.fn();
    const { rerender } = renderCombobox({ open: true, onOpenChange });
    expect(screen.getByRole("combobox").getAttribute("aria-expanded")).toBe(
      "true",
    );

    rerender(
      <Combobox
        aria-label="Framework"
        open
        disabled
        onOpenChange={onOpenChange}
      >
        <Combobox.Item value="react">React</Combobox.Item>
      </Combobox>,
    );

    expect(screen.getByRole("combobox").getAttribute("aria-expanded")).toBe(
      "false",
    );
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("virtualizes large option lists", async () => {
    render(
      <Combobox aria-label="Framework">
        {Array.from({ length: 250 }, (_, index) => (
          <Combobox.Item
            key={index}
            value={`option-${index + 1}`}
          >{`Option ${index + 1}`}</Combobox.Item>
        ))}
      </Combobox>,
    );

    fireEvent.click(screen.getByRole("combobox"));
    const listbox = document.querySelector<HTMLElement>("[role=listbox]")!;
    expect(listbox.dataset.virtualized).toBe("true");
    await waitFor(() =>
      expect(
        listbox.querySelector(".gs-combobox-virtual-content"),
      ).not.toBeNull(),
    );
    expect(listbox.querySelectorAll(".gs-combobox-option").length).toBeLessThan(
      250,
    );
  });

  it("scrolls the active option into view as keyboard navigation moves it", () => {
    // jsdom does not implement scrollIntoView; stub it so the effect that
    // keeps the active option visible can be observed.
    const scrollIntoView = vi.fn();
    const original = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = scrollIntoView;
    try {
      renderCombobox();

      const input = screen.getByRole("combobox");
      fireEvent.click(input);
      fireEvent.keyDown(input, { key: "ArrowDown" });

      expect(scrollIntoView).toHaveBeenCalledWith({ block: "nearest" });
    } finally {
      Element.prototype.scrollIntoView = original;
    }
  });
});
