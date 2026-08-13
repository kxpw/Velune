// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { VirtualTable } from "./VirtualTable";

const virtualizer = vi.hoisted(() => ({
  measureElement: vi.fn(),
  getVirtualItems: vi.fn(() => [
    { index: 1, key: 2, start: 40, end: 80, size: 40, lane: 0 },
    { index: 2, key: 3, start: 80, end: 120, size: 40, lane: 0 },
  ]),
  getTotalSize: vi.fn(() => 400),
}));

vi.mock("@tanstack/react-virtual", () => ({
  useVirtualizer: () => virtualizer,
}));

afterEach(cleanup);

const columns = [
  { key: "name", title: "Name", dataIndex: "name" },
  { key: "role", title: "Role", dataIndex: "role" },
];

const dataSource = [
  { id: 1, name: "Ada", role: "Engineer" },
  { id: 2, name: "Grace", role: "Admiral" },
  { id: 3, name: "Linus", role: "Maintainer" },
  { id: 4, name: "Margaret", role: "Director" },
];

describe("VirtualTable", () => {
  it("sets a readable displayName", () => {
    expect((VirtualTable as { displayName?: string }).displayName).toBe(
      "VirtualTable",
    );
  });

  it("renders only the virtual window with spacer rows", () => {
    render(
      <VirtualTable columns={columns} dataSource={dataSource} rowKey="id" />,
    );

    expect(screen.queryByText("Ada")).toBeNull();
    expect(screen.getByText("Grace")).toBeTruthy();
    expect(screen.getByText("Linus")).toBeTruthy();
    expect(screen.queryByText("Margaret")).toBeNull();
    expect(screen.getByRole("table").getAttribute("aria-rowcount")).toBe("5");
    expect(document.querySelectorAll(".gs-table-virtual-spacer")).toHaveLength(
      2,
    );
    expect(document.querySelector(".gs-virtual-table")).not.toBeNull();
  });

  it("forwards its ref and preserves row interactions", () => {
    const ref = createRef<HTMLDivElement>();
    const onRowClick = vi.fn();
    render(
      <VirtualTable
        ref={ref}
        columns={columns}
        dataSource={dataSource}
        rowKey="id"
        onRowClick={onRowClick}
        selectable
      />,
    );

    expect(ref.current?.getAttribute("data-virtualized")).toBe("true");
    fireEvent.click(screen.getByText("Grace"));
    expect(onRowClick).toHaveBeenCalledWith(dataSource[1], 1);

    fireEvent.click(screen.getByLabelText("Select row 3"));
    expect(
      (screen.getByLabelText("Select row 3") as HTMLInputElement).checked,
    ).toBe(true);
  });
});
