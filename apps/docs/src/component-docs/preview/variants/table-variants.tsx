import type { ReactNode } from "react";
import { Table, VirtualTable } from "velune/react";
import { largePeople, TablePreview } from "../demos";

export function getTableVariant(
  component: "table" | "virtual-table",
  exampleId: string,
): ReactNode | null {
  const key = `${component}:${exampleId}`;

  switch (key) {
    case "table:sortable":
      return <TablePreview />;
    case "table:selectable":
      return <TablePreview selectable />;
    case "table:custom-sort":
      return (
        <Table
          columns={[
            { key: "name", title: "Name", dataIndex: "name", sortable: true },
            {
              key: "status",
              title: "Status",
              dataIndex: "status",
              sortable: true,
              sortValue: (row: { status: string }) =>
                row.status === "active" ? 0 : 1,
            },
          ]}
          dataSource={[
            { id: "1", name: "Ada Lovelace", status: "invited" },
            { id: "2", name: "Grace Hopper", status: "active" },
          ]}
          rowKey="id"
        >
          <Table.Caption>Members sorted by custom status order</Table.Caption>
        </Table>
      );
    case "table:fixed-columns":
      return (
        <Table
          columns={[
            {
              key: "name",
              title: "Name",
              dataIndex: "name",
              width: 180,
              fixed: "start",
            },
            { key: "role", title: "Role", dataIndex: "role", width: 140 },
            { key: "team", title: "Team", dataIndex: "team", width: 160 },
            {
              key: "seats",
              title: "Seats",
              dataIndex: "seats",
              width: 96,
              fixed: "end",
            },
          ]}
          dataSource={[
            {
              id: "1",
              name: "Ada Lovelace",
              role: "Admin",
              team: "Platform",
              seats: 3,
            },
            {
              id: "2",
              name: "Grace Hopper",
              role: "Editor",
              team: "Design",
              seats: 1,
            },
          ]}
          rowKey="id"
          selectable
          scroll={{ x: 960 }}
        >
          <Table.Caption>Members with fixed name and seats</Table.Caption>
        </Table>
      );
    case "table:tree":
      return (
        <Table
          columns={[
            { key: "name", title: "Name", dataIndex: "name", sortable: true },
            { key: "role", title: "Role", dataIndex: "role", sortable: true },
          ]}
          dataSource={[
            {
              id: "eng",
              name: "Engineering",
              role: "Team",
              children: [
                { id: "eng-1", name: "Ada Lovelace", role: "Admin" },
                {
                  id: "eng-2",
                  name: "Platform",
                  role: "Squad",
                  children: [
                    { id: "eng-2-1", name: "Grace Hopper", role: "Editor" },
                  ],
                },
              ],
            },
            {
              id: "design",
              name: "Design",
              role: "Team",
              children: [
                { id: "design-1", name: "Katherine Johnson", role: "Viewer" },
              ],
            },
          ]}
          rowKey="id"
          tree={{ defaultExpandAll: true }}
        >
          <Table.Caption>Organization tree</Table.Caption>
        </Table>
      );
    case "virtual-table:basic":
      return (
        <VirtualTable
          columns={[
            { key: "name", title: "Name", dataIndex: "name", width: 240 },
            { key: "role", title: "Role", dataIndex: "role", width: 180 },
            { key: "status", title: "Status", dataIndex: "status", width: 180 },
          ]}
          dataSource={largePeople}
          rowKey="id"
          estimatedRowHeight={44}
          scroll={{ x: 720, y: 280 }}
          stickyHeader
        >
          <VirtualTable.Caption>
            Virtualized workspace members
          </VirtualTable.Caption>
        </VirtualTable>
      );
    default:
      return null;
  }
}
