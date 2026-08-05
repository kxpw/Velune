// @vitest-environment jsdom

import { createRef, type MouseEvent as ReactMouseEvent } from "react";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  reactControlledModeWarnings,
  silenceConsoleErrorMatching,
} from "../test-utils/console-warnings";
import { DateRangePicker } from "./DateRangePicker";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

// jsdom reports zero-sized rects, which keeps the floating calendar in its
// hidden pre-positioning state; give elements a measurable size.
function mockElementGeometry() {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    x: 0,
    y: 0,
    width: 288,
    height: 44,
    top: 0,
    right: 288,
    bottom: 44,
    left: 0,
    toJSON: () => ({}),
  });
}

describe("DateRangePicker", () => {
  it("sets a readable displayName", () => {
    expect(DateRangePicker.displayName).toBe("DateRangePicker");
  });

  it("forwards its ref and root attributes", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <DateRangePicker ref={ref} data-testid="range" className="custom" />,
    );

    expect(ref.current).toBe(screen.getByTestId("range"));
    expect(ref.current?.classList.contains("custom")).toBe(true);
  });

  it("renders an accessible pair of date fields", () => {
    render(
      <DateRangePicker>
        <DateRangePicker.Label>Travel dates</DateRangePicker.Label>
        <DateRangePicker.Description>
          Choose arrival and departure dates.
        </DateRangePicker.Description>
      </DateRangePicker>,
    );

    expect(screen.getByRole("group", { name: "Travel dates" })).toBeTruthy();
    expect(
      screen.getAllByRole("spinbutton", { name: /Start date/ }),
    ).toHaveLength(3);
    expect(
      screen.getAllByRole("spinbutton", { name: /End date/ }),
    ).toHaveLength(3);
    expect(screen.getByRole("button", { name: /Open calendar/ })).toBeTruthy();
  });

  it("submits both values with their field names", () => {
    const { container } = render(
      <form>
        <DateRangePicker
          startName="from"
          endName="to"
          defaultValue={{
            start: new Date(2026, 6, 13),
            end: new Date(2026, 6, 18),
          }}
        />
      </form>,
    );
    const data = new FormData(container.querySelector("form")!);

    expect(data.get("from")).toBe("2026-07-13");
    expect(data.get("to")).toBe("2026-07-18");
  });

  it("preserves the last controlled range when changing modes", () => {
    const controlledModeError = silenceConsoleErrorMatching(
      reactControlledModeWarnings,
    );
    try {
      const controlledValue = {
        start: new Date(2026, 6, 13),
        end: new Date(2026, 6, 18),
      };
      const { container, rerender } = render(
        <form>
          <DateRangePicker
            startName="from"
            endName="to"
            value={controlledValue}
          />
        </form>,
      );

      rerender(
        <form>
          <DateRangePicker startName="from" endName="to" />
        </form>,
      );

      const data = new FormData(container.querySelector("form")!);
      expect(data.get("from")).toBe("2026-07-13");
      expect(data.get("to")).toBe("2026-07-18");
    } finally {
      controlledModeError.mockRestore();
    }
  });

  it("selects a range from the shared calendar", async () => {
    mockElementGeometry();
    const onValueChange = vi.fn();
    render(
      <DateRangePicker
        defaultOpen
        min={new Date(2026, 6, 1)}
        max={new Date(2026, 6, 31)}
        onValueChange={onValueChange}
      />,
    );

    // The calendar panel is lazy-loaded; allow for slow full-suite runs.
    const firstDay = await screen.findByRole(
      "button",
      { name: /July 20, 2026/ },
      { timeout: 8000 },
    );
    expect(firstDay.classList.contains("gs-press-interaction")).toBe(true);
    expect(firstDay.classList.contains("gs-date-range-picker-day")).toBe(true);
    fireEvent.click(firstDay);
    fireEvent.click(screen.getByRole("button", { name: /July 23, 2026/ }));

    expect(onValueChange).toHaveBeenLastCalledWith({
      start: new Date(2026, 6, 20),
      end: new Date(2026, 6, 23),
    });
  }, 15000);

  it("dispatches bubbling native change events for user selections", async () => {
    mockElementGeometry();
    const { container } = render(
      <form>
        <DateRangePicker
          startName="from"
          endName="to"
          defaultOpen
          min={new Date(2026, 6, 1)}
          max={new Date(2026, 6, 31)}
        />
      </form>,
    );
    const form = container.querySelector("form")!;
    const onChange = vi.fn();
    form.addEventListener("change", onChange);

    fireEvent.click(
      await screen.findByRole(
        "button",
        { name: /July 20, 2026/ },
        { timeout: 8000 },
      ),
    );
    fireEvent.click(screen.getByRole("button", { name: /July 23, 2026/ }));

    await waitFor(() => expect(onChange).toHaveBeenCalled());
    const changedNames = onChange.mock.calls.map(
      ([event]) => (event.target as HTMLInputElement).name,
    );
    expect(changedNames).toContain("from");
    expect(changedNames).toContain("to");
  }, 15000);

  it("does not dispatch native change events for value prop updates", () => {
    const first = {
      start: new Date(2026, 6, 13),
      end: new Date(2026, 6, 18),
    };
    const second = {
      start: new Date(2026, 7, 3),
      end: new Date(2026, 7, 8),
    };
    const renderPicker = (value: typeof first) => (
      <form>
        <DateRangePicker
          startName="from"
          endName="to"
          value={value}
          onValueChange={() => {}}
        />
      </form>
    );
    const { container, rerender } = render(renderPicker(first));
    const onChange = vi.fn();
    container.querySelector("form")!.addEventListener("change", onChange);

    rerender(renderPicker(second));

    expect(onChange).not.toHaveBeenCalled();
  });

  it("does not dispatch native changes when a controlled range is rejected", async () => {
    mockElementGeometry();
    const value = {
      start: new Date(2026, 6, 13),
      end: new Date(2026, 6, 18),
    };
    const { container } = render(
      <form>
        <DateRangePicker
          startName="from"
          endName="to"
          value={value}
          onValueChange={() => {}}
          defaultOpen
        />
      </form>,
    );
    const onChange = vi.fn();
    const form = container.querySelector("form")!;
    form.addEventListener("change", onChange);

    fireEvent.click(
      await screen.findByRole(
        "button",
        { name: /July 20, 2026/ },
        { timeout: 8000 },
      ),
    );
    await Promise.resolve();

    expect(onChange).not.toHaveBeenCalled();
    const data = new FormData(form);
    expect(data.get("from")).toBe("2026-07-13");
    expect(data.get("to")).toBe("2026-07-18");
  }, 15000);

  it("closes when calendar focus leaves without a related target", async () => {
    mockElementGeometry();
    render(<DateRangePicker defaultOpen />);
    const panel = await screen.findByRole("dialog", undefined, {
      timeout: 8000,
    });

    fireEvent.blur(panel, { relatedTarget: null });

    expect(screen.queryByRole("dialog")).toBeNull();
  }, 15000);

  it("lets consumers cancel label-driven focus", () => {
    const onClick = vi.fn((event: ReactMouseEvent) => event.preventDefault());
    render(
      <DateRangePicker>
        <DateRangePicker.Label onClick={onClick}>
          Travel dates
        </DateRangePicker.Label>
      </DateRangePicker>,
    );

    fireEvent.click(screen.getByText("Travel dates"));

    expect(onClick).toHaveBeenCalledOnce();
    expect(document.activeElement).toBe(document.body);
  });

  it("moves native validation focus to the first visible date segment", () => {
    render(<DateRangePicker required />);
    const firstSegment = screen.getAllByRole("spinbutton")[0]!;
    const nativeInput = document.querySelector<HTMLInputElement>(
      '.gs-date-range-picker-native[slot="start"], .gs-date-range-picker-native',
    )!;

    fireEvent.invalid(nativeInput);

    expect(document.activeElement).toBe(firstSegment);
  });

  it("uses a custom calendar command and exposes root state", async () => {
    const { rerender } = render(
      <DateRangePicker defaultOpen openCalendarLabel="Open date chooser" />,
    );
    const root = document.querySelector<HTMLElement>(".gs-date-range-picker")!;

    expect(
      document.querySelector('button[aria-label="Open date chooser"]'),
    ).not.toBeNull();
    expect(root.dataset.open).toBe("true");

    rerender(
      <DateRangePicker
        defaultOpen
        openCalendarLabel="Open date chooser"
        disabled
        required
      />,
    );

    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(root.dataset.open).toBeUndefined();
    expect(root.dataset.disabled).toBe("true");
    expect(root.dataset.required).toBe("true");
  });

  it("disables calendar days outside min and max", async () => {
    mockElementGeometry();
    render(
      <DateRangePicker
        defaultOpen
        min={new Date(2026, 6, 10)}
        max={new Date(2026, 6, 20)}
        defaultValue={{
          start: new Date(2026, 6, 12),
          end: new Date(2026, 6, 15),
        }}
      />,
    );

    await waitFor(() => expect(screen.getByRole("dialog")).toBeTruthy());

    expect(
      (
        screen.getByRole("button", {
          name: /July 9, 2026/i,
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
    expect(
      (
        screen.getByRole("button", {
          name: /July 21, 2026/i,
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
    expect(
      (
        screen.getByRole("button", {
          name: /July 12, 2026/i,
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(false);
  });

  it("disables month navigation outside the selectable range", async () => {
    render(
      <DateRangePicker
        defaultOpen
        defaultValue={{
          start: new Date(2026, 6, 12),
          end: new Date(2026, 6, 18),
        }}
        min={new Date(2026, 6, 10)}
        max={new Date(2026, 6, 20)}
      />,
    );

    expect(
      (
        screen.getByRole("button", {
          name: "Previous month",
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
    expect(
      (screen.getByRole("button", { name: "Next month" }) as HTMLButtonElement)
        .disabled,
    ).toBe(true);
    await waitFor(() =>
      expect(
        (
          document.querySelector(
            '[role="grid"] button[tabindex="0"]',
          ) as HTMLButtonElement
        ).disabled,
      ).toBe(false),
    );
  });

  it("clamps typed field values into the min and max window", () => {
    const onValueChange = vi.fn();
    render(
      <DateRangePicker
        min={new Date(2026, 6, 10)}
        max={new Date(2026, 6, 20)}
        value={{ start: new Date(2026, 6, 12), end: null }}
        onValueChange={onValueChange}
      />,
    );

    const year = screen.getAllByRole("spinbutton", {
      name: /Start date year/i,
    })[0]!;
    fireEvent.keyDown(year, { key: "1" });
    fireEvent.keyDown(year, { key: "9" });
    fireEvent.keyDown(year, { key: "9" });
    fireEvent.keyDown(year, { key: "0" });

    // Year 1990 is below min; committing a complete out-of-range date should
    // clamp rather than accept the typed value.
    const month = screen.getAllByRole("spinbutton", {
      name: /Start date month/i,
    })[0]!;
    const day = screen.getAllByRole("spinbutton", {
      name: /Start date day/i,
    })[0]!;
    fireEvent.keyDown(month, { key: "0" });
    fireEvent.keyDown(month, { key: "1" });
    fireEvent.keyDown(day, { key: "0" });
    fireEvent.keyDown(day, { key: "1" });

    expect(onValueChange).toHaveBeenCalled();
    const last = onValueChange.mock.calls.at(-1)?.[0] as {
      start: Date | null;
      end: Date | null;
    };
    expect(last.start?.getFullYear()).toBe(2026);
    expect(last.start?.getMonth()).toBe(6);
    expect(last.start?.getDate()).toBe(10);
  });

  it("restores its initial uncontrolled range on form reset", () => {
    const { container } = render(
      <form>
        <DateRangePicker
          startName="from"
          endName="to"
          defaultValue={{
            start: new Date(2026, 6, 13),
            end: new Date(2026, 6, 18),
          }}
          clearable
        />
      </form>,
    );
    const form = container.querySelector("form")!;

    fireEvent.click(screen.getByRole("button", { name: "Clear date range" }));
    fireEvent.reset(form);

    const data = new FormData(form);
    expect(data.get("from")).toBe("2026-07-13");
    expect(data.get("to")).toBe("2026-07-18");
  });

  it("jumps a segment to its min and max with Home and End", () => {
    render(<DateRangePicker />);
    const month = screen.getAllByRole("spinbutton", {
      name: /Start date month/i,
    })[0]!;

    fireEvent.keyDown(month, { key: "Home" });
    expect(month.getAttribute("aria-valuenow")).toBe("1");

    fireEvent.keyDown(month, { key: "End" });
    expect(month.getAttribute("aria-valuenow")).toBe("12");
  });
});
