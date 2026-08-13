// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  reactControlledModeWarnings,
  silenceConsoleErrorMatching,
} from "../test-utils/console-warnings";
import { Pagination } from "./Pagination";
import { buildPageList, getTotalPages } from "./pagination-utils";

afterEach(cleanup);

describe("Pagination", () => {
  it("sets a readable displayName", () => {
    expect(Pagination.displayName).toBe("Pagination");
  });

  it("computes total pages", () => {
    expect(getTotalPages(95, 10)).toBe(10);
    expect(getTotalPages(0, 10)).toBe(1);
  });

  it("builds compact page lists", () => {
    expect(buildPageList(1, 1)).toEqual([1]);
    expect(buildPageList(5, 10, 1)).toEqual([
      1,
      "ellipsis",
      4,
      5,
      6,
      "ellipsis",
      10,
    ]);
  });

  it("does not emit when the current page is selected again", () => {
    const onChange = vi.fn();
    render(
      <Pagination page={2} pageSize={10} total={50} onValueChange={onChange} />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Page 2" }));
    expect(onChange).not.toHaveBeenCalled();
    const active = screen.getByRole("button", { name: "Page 2" });
    expect(active.classList.contains("gs-pagination-item")).toBe(true);
    expect(active.classList.contains("gs-press-interaction")).toBe(true);
    expect(active.getAttribute("data-active")).toBe("true");
    expect(active.getAttribute("aria-current")).toBe("page");
    expect(
      screen
        .getByRole("button", { name: "Page 1" })
        .classList.contains("gs-pagination-item"),
    ).toBe(true);
  });

  it("maps simple and disabled states to stable component hooks", () => {
    render(
      <Pagination
        simple
        disabled
        page={2}
        total={50}
        data-simple="false"
        data-disabled="false"
      />,
    );

    const root = screen.getByRole("navigation", { name: "Pagination" });
    expect(root.dataset.simple).toBe("true");
    expect(root.dataset.disabled).toBe("true");
    expect(root.classList.contains("gs-pagination-disabled")).toBe(true);
    expect(
      root
        .querySelector(".gs-pagination-simple")
        ?.classList.contains("gs-pagination-simple"),
    ).toBe(true);
    expect(
      screen
        .getByRole("button", { name: "Previous page" })
        .classList.contains("gs-pagination-nav"),
    ).toBe(true);
    expect(root.querySelector(".gs-pagination-chevron")).not.toBeNull();
  });

  it("exposes outlined and filled current-page treatments", () => {
    const { rerender } = render(<Pagination page={2} total={50} />);
    const root = screen.getByRole("navigation", { name: "Pagination" });

    expect(root.dataset.variant).toBe("outlined");
    expect(root.classList.contains("gs-pagination-variant-outlined")).toBe(
      true,
    );

    rerender(<Pagination page={2} total={50} variant="filled" />);
    expect(root.dataset.variant).toBe("filled");
    expect(root.classList.contains("gs-pagination-variant-filled")).toBe(true);
  });

  it("uses custom navigation, page-size, and quick-jump labels", () => {
    render(
      <Pagination
        aria-label="Results navigation"
        total={50}
        showSizeChanger
        showQuickJumper
        previousPageLabel="Back"
        nextPageLabel="Forward"
        getPageLabel={(page) => `Result page ${page}`}
        rowsPerPageLabel="Results per page"
        goToPageLabel="Open"
        jumpToPageLabel="Page number"
      />,
    );

    expect(
      screen.getByRole("navigation", { name: "Results navigation" }),
    ).toBeTruthy();
    expect(screen.getByRole("button", { name: "Back" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Forward" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Result page 1" })).toBeTruthy();
    expect(screen.getByText("Results per page")).toBeTruthy();
    expect(screen.getByText("Open")).toBeTruthy();
    const input = screen.getByRole("textbox", { name: "Page number" });
    expect(input).toBeTruthy();
    expect(input.classList.contains("gs-pagination-input")).toBe(true);
  });

  it("preserves the last controlled page and size when changing modes", () => {
    const controlledModeError = silenceConsoleErrorMatching(
      reactControlledModeWarnings,
    );
    try {
      const { rerender } = render(
        <Pagination simple page={4} pageSize={20} total={200} />,
      );

      rerender(<Pagination simple total={200} />);

      expect(screen.getByText("4 / 10")).toBeTruthy();
      fireEvent.click(screen.getByRole("button", { name: "Next page" }));
      expect(screen.getByText("5 / 10")).toBeTruthy();
    } finally {
      controlledModeError.mockRestore();
    }
  });

  it("renders nothing on a single page when hideOnSinglePage is set", () => {
    const { rerender } = render(
      <Pagination hideOnSinglePage total={8} pageSize={10} />,
    );
    expect(screen.queryByRole("navigation")).toBeNull();

    rerender(<Pagination hideOnSinglePage total={80} pageSize={10} />);
    expect(screen.getByRole("navigation")).toBeTruthy();

    rerender(<Pagination total={8} pageSize={10} />);
    expect(screen.getByRole("navigation")).toBeTruthy();
  });

  it("clamps uncontrolled page state when total shrinks", () => {
    const onValueChange = vi.fn();
    const { rerender } = render(
      <Pagination
        defaultPage={10}
        pageSize={10}
        total={200}
        onValueChange={onValueChange}
      />,
    );

    expect(screen.getByRole("button", { name: "Page 10" })).toBeTruthy();

    rerender(
      <Pagination
        defaultPage={10}
        pageSize={10}
        total={30}
        onValueChange={onValueChange}
      />,
    );

    expect(onValueChange).toHaveBeenCalledWith(3, 10);
    expect(screen.getByRole("button", { name: "Page 3" }).dataset.active).toBe(
      "true",
    );

    onValueChange.mockClear();
    rerender(
      <Pagination
        defaultPage={10}
        pageSize={10}
        total={200}
        onValueChange={onValueChange}
      />,
    );

    // Synced state stays on page 3 instead of jumping back to 10.
    expect(screen.getByRole("button", { name: "Page 3" }).dataset.active).toBe(
      "true",
    );
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("notifies controlled parents when the current page exceeds new bounds", () => {
    const onValueChange = vi.fn();
    const { rerender } = render(
      <Pagination
        page={10}
        pageSize={10}
        total={200}
        onValueChange={onValueChange}
      />,
    );

    rerender(
      <Pagination
        page={10}
        pageSize={10}
        total={30}
        onValueChange={onValueChange}
      />,
    );

    expect(onValueChange).toHaveBeenCalledWith(3, 10);
    // Display clamps even if the parent has not updated yet.
    expect(screen.getByRole("button", { name: "Page 3" }).dataset.active).toBe(
      "true",
    );
  });
});
