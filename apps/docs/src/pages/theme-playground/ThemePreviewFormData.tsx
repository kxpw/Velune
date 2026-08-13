import { type FormEvent } from "react";
import { MoreHorizontal, Search } from "lucide-react";
import {
  Button,
  Card,
  Input,
  Select,
  Stack,
  Table,
  Tag,
} from "velune/react";

const projectRows = [
  { id: "1", project: "Atlas mobile", owner: "Maya Chen", status: "Active" },
  {
    id: "2",
    project: "Billing migration",
    owner: "Noah Williams",
    status: "Review",
  },
  {
    id: "3",
    project: "Onboarding refresh",
    owner: "Iris Bell",
    status: "Planned",
  },
];

const projectColumns = [
  { key: "project", title: "Project", dataIndex: "project", sortable: true },
  { key: "owner", title: "Owner", dataIndex: "owner" },
  {
    key: "status",
    title: "Status",
    dataIndex: "status",
    render: (value: unknown) => {
      const status = String(value);
      const tone =
        status === "Active"
          ? "success"
          : status === "Review"
            ? "warning"
            : "primary";
      return (
        <Tag tone={tone} size="sm">
          {status}
        </Tag>
      );
    },
  },
  {
    key: "actions",
    title: "Actions",
    render: () => (
      <Button
        type="button"
        variant="ghost"
        size="sm"
        aria-label="Project actions"
      >
        <Button.Leading>
          <MoreHorizontal size={15} aria-hidden="true" />
        </Button.Leading>
      </Button>
    ),
  },
];

export function InputsCard() {
  const submit = (event: FormEvent<HTMLFormElement>) => event.preventDefault();

  return (
    <Card
      as="form"
      variant="elevated"
      size="sm"
      onSubmit={submit}
      className="min-w-gs-0"
    >
      <Card.Header>
        <Card.Title>Inputs</Card.Title>
        <Card.Description>Create a new workspace project.</Card.Description>
      </Card.Header>
      <Card.Body>
        <Stack gap="4">
          <Input defaultValue="Atlas mobile" name="project-name" fullWidth>
            <Input.Label>Project name</Input.Label>
          </Input>
          <Input
            type="email"
            name="owner-email"
            defaultValue="maya@northstar.dev"
            autoComplete="email"
            fullWidth
          >
            <Input.Label>Owner email</Input.Label>
          </Input>
          <Select defaultValue="private" name="visibility" fullWidth>
            <Select.Label>Visibility</Select.Label>
            <Select.Trigger />
            <Select.Content>
              <Select.Item value="private">Private workspace</Select.Item>
              <Select.Item value="organization">Organization</Select.Item>
              <Select.Item value="public">Public</Select.Item>
            </Select.Content>
          </Select>
        </Stack>
      </Card.Body>
      <Card.Footer>
        <Button type="button" variant="secondary" size="sm">
          Cancel
        </Button>
        <Button type="submit" size="sm">
          Create project
        </Button>
      </Card.Footer>
    </Card>
  );
}

export function DataDisplayCard() {
  return (
    <Card variant="outlined" size="sm" className="min-w-gs-0 md:col-span-2">
      <Card.Header>
        <Card.Title>Data display</Card.Title>
        <Card.Description>
          Projects currently visible to your team.
        </Card.Description>
        <Card.Action>
          <Input
            size="sm"
            placeholder="Search"
            aria-label="Search projects"
            className="hidden max-w-44 sm:flex"
          >
            <Input.Prefix>
              <Search size={14} aria-hidden="true" />
            </Input.Prefix>
          </Input>
        </Card.Action>
      </Card.Header>
      <Card.Body className="!p-gs-0">
        <Table
          columns={projectColumns}
          dataSource={projectRows}
          rowKey="id"
          size="sm"
        >
          <Table.Caption>Workspace projects</Table.Caption>
        </Table>
      </Card.Body>
    </Card>
  );
}
