import {
  Accordion,
  Avatar,
  Badge,
  Box,
  Button,
  Card,
  List,
  ReliefCard,
  Tag,
  Text,
  VirtualTable,
} from "velune/react";
import type { ComponentEntry } from "../component-data";
import { largePeople, people, TablePreview } from "./demos";

export function getDataDisplayPreview(
  entry: ComponentEntry,
): React.ReactNode | null {
  switch (entry.slug) {
    case "accordion":
      return (
        <Accordion defaultValue="first">
          <Accordion.Item value="first">
            <Accordion.Trigger>What is Velune?</Accordion.Trigger>
            <Accordion.Content>
              A composable React component system for product teams.
            </Accordion.Content>
          </Accordion.Item>
          <Accordion.Item value="second">
            <Accordion.Trigger>Does it support themes?</Accordion.Trigger>
            <Accordion.Content>
              Yes. Every visual decision is exposed through tokens.
            </Accordion.Content>
          </Accordion.Item>
        </Accordion>
      );
    case "table":
      return <TablePreview />;
    case "virtual-table":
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
    case "relief-card":
      return (
        <ReliefCard>
          <ReliefCard.Title>Velune design system</ReliefCard.Title>
          <ReliefCard.Description>
            Hover to reveal the subtle relief pattern beneath the surface.
          </ReliefCard.Description>
        </ReliefCard>
      );
    case "avatar":
      return (
        <Box className="flex items-center gap-gs-4">
          <Avatar name="Ada Lovelace" />
          <Avatar name="Grace Hopper" size="lg" />
          <Avatar.Group>
            <Avatar name="Alan Turing" />
            <Avatar name="Katherine Johnson" />
          </Avatar.Group>
        </Box>
      );
    case "badge":
      return (
        <Box className="flex gap-gs-5">
          <Badge count={8} />
          <Badge dot tone="success" role="status" aria-label="Ready" />
          <Badge count={3} tone="warning" role="status" aria-label="3 pending" />
        </Box>
      );
    case "tag":
      return (
        <Box className="flex flex-wrap gap-gs-2">
          <Tag>Design</Tag>
          <Tag tone="success">Stable</Tag>
          <Tag tone="warning">Beta</Tag>
          <Tag tone="error">Blocked</Tag>
        </Box>
      );
    case "card":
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
          <Card.Body>
            <Text size="sm" tone="muted">
              A quiet filled surface for related project information.
            </Text>
          </Card.Body>
          <Card.Footer>
            <Button size="sm" variant="ghost">
              Dismiss
            </Button>
            <Button size="sm">Open</Button>
          </Card.Footer>
        </Card>
      );
    case "list":
      return (
        <Box className="w-full max-w-md">
          <List>
            {people.map((person) => (
              <List.Item key={person.id}>
                <List.Leading>
                  <Avatar size="sm" name={person.name} />
                </List.Leading>
                <List.Content>
                  <List.Title>{person.name}</List.Title>
                  <List.Description>{person.role}</List.Description>
                </List.Content>
                <List.Trailing>
                  <Tag
                    size="sm"
                    tone={person.status === "Active" ? "success" : "warning"}
                  >
                    {person.status}
                  </Tag>
                </List.Trailing>
              </List.Item>
            ))}
          </List>
        </Box>
      );
    default:
      return null;
  }
}
