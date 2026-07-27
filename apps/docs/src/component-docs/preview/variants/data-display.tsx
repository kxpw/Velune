import { type ReactNode } from "react";
import {
  ReliefCard,
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  Accordion,
  List,
  Table,
  Tag,
  VirtualTable,
} from "velune/react";
import type { ComponentEntry } from "../../component-data";
import { largePeople, TablePreview } from "../demos";

export function DataDisplayExampleVariants({
  entry,
  exampleId,
}: {
  entry: ComponentEntry;
  exampleId: string;
}): ReactNode | null {
  const key = `${entry.slug}:${exampleId}`;

  switch (key) {
    case "relief-card:hero":
      return (
        <ReliefCard>
          <ReliefCard.Title>Velune design system</ReliefCard.Title>
          <ReliefCard.Description>
            Hover to reveal the subtle relief pattern beneath the surface.
          </ReliefCard.Description>
        </ReliefCard>
      );
    case "avatar:fallbacks":
      return (
        <Box className="flex flex-wrap items-center gap-gs-4">
          <Avatar name="Ada Lovelace" size="xs" />
          <Avatar name="Ada Lovelace" size="sm" />
          <Avatar name="Ada Lovelace" size="md" />
          <Avatar name="Ada Lovelace" size="lg" />
          <Avatar name="Ada Lovelace" size="xl" />
          <Avatar name="Grace Hopper" shape="square" />
        </Box>
      );
    case "relief-card:empty-state":
      return (
        <ReliefCard>
          <ReliefCard.Title as="h3">No projects yet</ReliefCard.Title>
          <ReliefCard.Description>
            Create your first project to start your workspace.
          </ReliefCard.Description>
          <ReliefCard.Action>
            <Button>Create project</Button>
          </ReliefCard.Action>
        </ReliefCard>
      );
    case "relief-card:animation":
      return (
        <ReliefCard
          texture={{
            source: "radial-gradient(circle, #000 1px, transparent 1.25px)",
            size: "20px 20px",
            position: "center",
            repeat: "repeat",
          }}
          animation={{
            preset: "drift",
            duration: 7000,
            delay: 200,
            easing: "ease-in-out",
          }}
        >
          <ReliefCard.Title>Custom surface</ReliefCard.Title>
          <ReliefCard.Description>
            The texture moves slowly while the content remains stable.
          </ReliefCard.Description>
        </ReliefCard>
      );
    case "avatar:group":
      return (
        <Avatar.Group max={3}>
          <Avatar name="Ada Lovelace" />
          <Avatar name="Grace Hopper" />
          <Avatar name="Alan Turing" />
          <Avatar name="Katherine Johnson" />
        </Avatar.Group>
      );
    case "badge:counts":
      return (
        <Box className="flex items-center gap-gs-6">
          <Badge count={8} />
          <Badge count={120} max={99} />
          <Badge count={0} showZero />
        </Box>
      );
    case "badge:tones":
      return (
        <Box className="flex flex-wrap gap-gs-4">
          <Badge tone="default">Default</Badge>
          <Badge tone="primary">Primary</Badge>
          <Badge tone="success">Success</Badge>
          <Badge tone="warning">Pending</Badge>
          <Badge tone="error">Failed</Badge>
          <Badge tone="info">Info</Badge>
        </Box>
      );
    case "card:variants":
      return (
        <Box className="grid w-full gap-gs-3 sm:grid-cols-3">
          <Card variant="outlined">
            <Card.Header>
              <Card.Title>Outlined</Card.Title>
              <Card.Description>Defined boundary</Card.Description>
            </Card.Header>
          </Card>
          <Card variant="filled">
            <Card.Header>
              <Card.Title>Filled</Card.Title>
              <Card.Description>Quiet grouping</Card.Description>
            </Card.Header>
          </Card>
          <Card variant="elevated">
            <Card.Header>
              <Card.Title>Elevated</Card.Title>
              <Card.Description>Primary content</Card.Description>
            </Card.Header>
          </Card>
        </Box>
      );
    case "card:interactive":
      return (
        <Card interactive onClick={() => undefined} className="w-full max-w-md">
          <Card.Header>
            <Card.Title>Northstar</Card.Title>
            <Card.Description>Open project</Card.Description>
          </Card.Header>
        </Card>
      );
    case "card:sections":
      return (
        <Card variant="filled" className="w-full max-w-md">
          <Card.Header>
            <Card.Title>Project</Card.Title>
            <Card.Description>12 collaborators</Card.Description>
          </Card.Header>
          <Card.Body>Shared project details.</Card.Body>
          <Card.Footer>
            <Button size="sm">Open</Button>
          </Card.Footer>
        </Card>
      );
    case "card:action":
      return (
        <Card variant="filled" className="w-full max-w-md">
          <Card.Header>
            <Card.Title>Project overview</Card.Title>
            <Card.Description>Shared with 12 collaborators</Card.Description>
            <Card.Action>
              <Tag size="sm" tone="success">
                Active
              </Tag>
            </Card.Action>
          </Card.Header>
          <Card.Body>Shared project details.</Card.Body>
        </Card>
      );
    case "accordion:single":
      return (
        <Accordion defaultValue="basics">
          <Accordion.Item value="basics">
            <Accordion.Trigger>What is Velune?</Accordion.Trigger>
            <Accordion.Content>A React component system.</Accordion.Content>
          </Accordion.Item>
        </Accordion>
      );
    case "accordion:multiple":
      return (
        <Accordion type="multiple" defaultValue={["theme"]}>
          <Accordion.Item value="theme">
            <Accordion.Trigger>Theme</Accordion.Trigger>
            <Accordion.Content>Semantic token configuration.</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="a11y">
            <Accordion.Trigger>Accessibility</Accordion.Trigger>
            <Accordion.Content>Keyboard-first behavior.</Accordion.Content>
          </Accordion.Item>
        </Accordion>
      );
    case "accordion:plain":
      return (
        <Accordion variant="plain" defaultValue="theme">
          <Accordion.Item value="theme">
            <Accordion.Trigger>Theme tokens</Accordion.Trigger>
            <Accordion.Content>
              Semantic colors adapt to every theme.
            </Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="motion">
            <Accordion.Trigger>Motion preferences</Accordion.Trigger>
            <Accordion.Content>
              Reduced motion is respected automatically.
            </Accordion.Content>
          </Accordion.Item>
        </Accordion>
      );
    case "list:states":
      return (
        <Box className="grid w-full max-w-md gap-gs-5">
          <List loading />
          <List>
            <List.Empty>Nothing here yet.</List.Empty>
          </List>
        </Box>
      );
    case "list:people":
      return (
        <Box className="w-full max-w-md">
          <List>
            <List.Item>
              <List.Content>
                <List.Title>Ada Lovelace</List.Title>
                <List.Description>Admin</List.Description>
              </List.Content>
            </List.Item>
            <List.Item>
              <List.Content>
                <List.Title>Grace Hopper</List.Title>
                <List.Description>Editor</List.Description>
              </List.Content>
            </List.Item>
          </List>
        </Box>
      );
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
    case "tag:closable":
      return (
        <Box className="flex flex-wrap gap-gs-2">
          <Tag closable onClose={() => undefined}>
            Design
          </Tag>
        </Box>
      );
    case "tag:tones":
      return (
        <Box className="flex flex-wrap gap-gs-2">
          <Tag tone="default">Default</Tag>
          <Tag tone="primary">Primary</Tag>
          <Tag tone="success">Stable</Tag>
          <Tag tone="warning">Beta</Tag>
          <Tag tone="error">Blocked</Tag>
          <Tag tone="info">Info</Tag>
          <Tag tone="muted">Muted</Tag>
        </Box>
      );
    default:
      return null;
  }
}
