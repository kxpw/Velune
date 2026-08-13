import { Table } from "velune/react";
import { people } from "./fixtures";

export function TablePreview({ selectable = false }: { selectable?: boolean } = {}) {
  return (
    <Table
      columns={[
        { key: "name", title: "Name", dataIndex: "name", sortable: true },
        { key: "role", title: "Role", dataIndex: "role" },
      ]}
      dataSource={people}
      rowKey="id"
      selectable={selectable}
    >
      <Table.Caption>
        {selectable ? "Selectable workspace members" : "Workspace members"}
      </Table.Caption>
    </Table>
  );
}
