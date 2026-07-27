// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { VirtualTable } from "./VirtualTable";
import { expectNoAxeViolations } from "../test-utils/axe";

afterEach(cleanup);

const columns = [
  { key: "name", title: "Name", dataIndex: "name" as const },
  { key: "role", title: "Role", dataIndex: "role" as const },
];

const dataSource = Array.from({ length: 50 }, (_, index) => ({
  id: index + 1,
  name: `Person ${index + 1}`,
  role: index % 2 === 0 ? "Admin" : "Editor",
}));

describe("VirtualTable a11y", () => {
  it("keeps displayName available to tooling", () => {
    expect((VirtualTable as { displayName?: string }).displayName).toBe(
      "VirtualTable",
    );
  });

  it("exposes accessible table semantics for the virtual window", async () => {
    render(
      <VirtualTable columns={columns} dataSource={dataSource} rowKey="id" />,
    );

    const table = screen.getByRole("table");
    expect(table.getAttribute("aria-rowcount")).toBe(
      String(dataSource.length + 1),
    );
    const headers = screen.getAllByRole("columnheader");
    expect(headers.map((header) => header.textContent)).toEqual([
      "Name",
      "Role",
    ]);
    for (const header of headers) {
      expect(header.getAttribute("scope")).toBe("col");
    }

    await expectNoAxeViolations(document.body);
  });
});
