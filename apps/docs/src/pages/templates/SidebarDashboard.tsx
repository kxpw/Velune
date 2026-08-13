import { Bell, Folder, Plus, Users } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  Flex,
  List,
  Progress,
  Sidebar,
  Tag,
  Text,
} from "velune/react";

const recentProjects = [
  ["Atlas mobile", "Updated 12 minutes ago", "In review"],
  ["Checkout refresh", "Updated yesterday", "On track"],
  ["Design tokens", "Updated Jul 14", "Planning"],
];

export function SidebarDashboard() {
  return (
    <Box className="relative flex min-h-full min-w-gs-0 flex-1 flex-col bg-gs-surface">
      <Flex
        as="header"
        align="center"
        justify="between"
        gap="4"
        className="border-b border-gs-border-default px-gs-5 py-gs-4"
      >
        <Flex align="center" gap="3">
          <Sidebar.Trigger />
          <Box>
            <Text as="p" size="sm" weight="medium">
              Overview
            </Text>
            <Text as="p" size="xs" tone="muted" className="hidden sm:block">
              Thursday, July 16
            </Text>
          </Box>
        </Flex>
        <Flex align="center" gap="2">
          <Button variant="ghost" size="sm" aria-label="Notifications">
            <Button.Leading>
              <Bell size={16} />
            </Button.Leading>
          </Button>
          <Box className="sm:hidden">
            <Avatar name="Maya Chen" size="sm" />
          </Box>
          <Box className="hidden sm:block">
            <Avatar.Group max={3} size="sm">
              <Avatar name="Maya Chen" />
              <Avatar name="Ada Lovelace" />
              <Avatar name="Grace Hopper" />
              <Avatar name="Alan Turing" />
            </Avatar.Group>
          </Box>
        </Flex>
      </Flex>
      <Box className="flex-1 p-gs-5 sm:p-gs-6">
        <Flex align="start" justify="between" gap="4" wrap>
          <Box>
            <Text as="h2" size="xl" weight="medium">
              Welcome back, Maya
            </Text>
            <Text as="p" size="sm" tone="muted" className="mt-gs-1">
              Here is what changed across your workspace.
            </Text>
          </Box>
          <Button size="sm">
            <Button.Leading>
              <Plus size={16} />
            </Button.Leading>
            New project
          </Button>
        </Flex>
        <Box className="mt-gs-5 grid grid-cols-2 gap-gs-3 sm:grid-cols-3">
          <Card variant="filled" size="sm">
            <Card.Header>
              <Card.Description>Active projects</Card.Description>
              <Card.Action>
                <Folder size={16} className="text-gs-text-secondary" />
              </Card.Action>
            </Card.Header>
            <Card.Body>
              <Text size="2xl" weight="medium">
                12
              </Text>
              <Text as="p" size="xs" tone="muted" className="mt-gs-1">
                3 updated today
              </Text>
            </Card.Body>
          </Card>
          <Card variant="filled" size="sm">
            <Card.Header>
              <Card.Description>Team members</Card.Description>
              <Card.Action>
                <Users size={16} className="text-gs-text-secondary" />
              </Card.Action>
            </Card.Header>
            <Card.Body>
              <Text size="2xl" weight="medium">
                8
              </Text>
              <Text as="p" size="xs" tone="muted" className="mt-gs-1">
                2 awaiting review
              </Text>
            </Card.Body>
          </Card>
          <Card
            variant="filled"
            size="sm"
            className="col-span-2 sm:col-span-1"
          >
            <Card.Header>
              <Card.Description>Storage</Card.Description>
              <Card.Action>
                <Tag size="sm" tone="success">
                  Healthy
                </Tag>
              </Card.Action>
            </Card.Header>
            <Card.Body>
              <Progress value={68} size="sm" aria-label="Storage used" />
              <Text as="p" size="xs" tone="muted" className="mt-gs-2">
                68 GB of 100 GB used
              </Text>
            </Card.Body>
          </Card>
        </Box>
        <Box
          as="section"
          className="mt-gs-6"
          aria-labelledby="recent-projects-title"
        >
          <Flex align="center" justify="between" gap="3">
            <Text id="recent-projects-title" as="h3" weight="medium">
              Recent projects
            </Text>
            <Button variant="text" size="sm">
              View all
            </Button>
          </Flex>
          <List className="mt-gs-2" aria-label="Recent projects">
            {recentProjects.map(([name, detail, status]) => (
              <List.Item key={name} interactive>
                <List.Leading>
                  <Folder size={16} />
                </List.Leading>
                <List.Content>
                  <List.Title>{name}</List.Title>
                  <List.Description>{detail}</List.Description>
                </List.Content>
                <List.Trailing>
                  <Tag size="sm">{status}</Tag>
                </List.Trailing>
              </List.Item>
            ))}
          </List>
        </Box>
      </Box>
    </Box>
  );
}
