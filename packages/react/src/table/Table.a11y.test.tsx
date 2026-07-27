// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Table } from "./Table";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

const columns = [
  { key: "name", title: "Name", dataIndex: "name" as const, sortable: true },
  { key: "role", title: "Role", dataIndex: "role" as const },
];

const dataSource = [
  { id: 1, name: "Ada", role: "Admin" },
  { id: 2, name: "Grace", role: "Editor" },
];

describe("Table a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect((Table as { displayName?: string }).displayName).toBe("Table");
  });

  it("labels selection controls and scopes column headers", async () => {
    render(
      <Table
        selectable
        columns={columns}
        dataSource={dataSource}
        rowKey="id"
      />,
    );

    for (const header of screen.getAllByRole("columnheader")) {
      expect(header.getAttribute("scope")).toBe("col");
    }
    expect(screen.getAllByRole("checkbox").length).toBeGreaterThan(
      dataSource.length,
    );
    for (const checkbox of screen.getAllByRole("checkbox")) {
      expect(checkbox.getAttribute("aria-label")).toBeTruthy();
    }

    await expectNoAxeViolations(document.body);
  });

  it("communicates sort state through aria-sort", () => {
    render(<Table columns={columns} dataSource={dataSource} rowKey="id" />);

    const header = screen
      .getAllByRole("columnheader")
      .find((cell) => cell.textContent?.includes("Name"))!;
    fireEvent.click(screen.getByRole("button", { name: /Name/ }));

    expect(header.getAttribute("aria-sort")).toBe("ascending");
  });
});
