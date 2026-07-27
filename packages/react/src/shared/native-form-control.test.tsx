// @vitest-environment jsdom

import { fireEvent, render } from "@testing-library/react";
import { useRef } from "react";
import { describe, expect, it, vi } from "vitest";
import {
  dispatchNativeChangeWhenCommitted,
  useNativeFormReset,
} from "./native-form-control";

function ResetControl({
  enabled = true,
  form,
  onReset,
}: {
  enabled?: boolean;
  form?: string;
  onReset: () => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  useNativeFormReset(inputRef, { enabled, form, onReset });
  return <input ref={inputRef} form={form} />;
}

describe("native form control adapter", () => {
  it("uses the latest reset handler and cleans up its subscription", () => {
    const firstReset = vi.fn();
    const latestReset = vi.fn();
    const { container, rerender, unmount } = render(
      <form>
        <ResetControl onReset={firstReset} />
      </form>,
    );
    const form = container.querySelector("form")!;
    const remove = vi.spyOn(form, "removeEventListener");

    rerender(
      <form>
        <ResetControl onReset={latestReset} />
      </form>,
    );
    fireEvent.reset(form);

    expect(firstReset).not.toHaveBeenCalled();
    expect(latestReset).toHaveBeenCalledOnce();
    unmount();
    expect(remove).toHaveBeenCalledWith("reset", expect.any(Function));
  });

  it("does not subscribe when reset handling is disabled", () => {
    const add = vi.spyOn(HTMLFormElement.prototype, "addEventListener");
    const { container } = render(
      <form>
        <ResetControl enabled={false} onReset={vi.fn()} />
      </form>,
    );

    fireEvent.reset(container.querySelector("form")!);
    expect(add.mock.calls.filter(([type]) => type === "reset")).toHaveLength(0);
    add.mockRestore();
  });

  it("dispatches change only for a connected committed control", async () => {
    const input = document.createElement("input");
    const onChange = vi.fn();
    input.addEventListener("change", onChange);
    document.body.append(input);

    dispatchNativeChangeWhenCommitted(input, () => false);
    await Promise.resolve();
    expect(onChange).not.toHaveBeenCalled();

    dispatchNativeChangeWhenCommitted(input, () => true);
    await Promise.resolve();
    expect(onChange).toHaveBeenCalledOnce();

    input.remove();
    dispatchNativeChangeWhenCommitted(input, () => true);
    await Promise.resolve();
    expect(onChange).toHaveBeenCalledOnce();
  });
});
