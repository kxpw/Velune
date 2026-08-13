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
  Tag,
} from "velune/react";
import type { ComponentEntry } from "../../component-data";
import { getTableVariant } from "./table-variants";

export function getDataDisplayExampleVariant({
  entry,
  exampleId,
}: {
  entry: ComponentEntry;
  exampleId: string;
}): ReactNode | null {
  const key = `${entry.slug}:${exampleId}`;

  if (entry.slug === "table" || entry.slug === "virtual-table") {
    return getTableVariant(entry.slug, exampleId);
  }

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
          <Badge dot tone="default" role="status" aria-label="Default status" />
          <Badge dot tone="primary" role="status" aria-label="Primary status" />
          <Badge dot tone="success" role="status" aria-label="Success status" />
          <Badge dot tone="warning" role="status" aria-label="Pending status" />
          <Badge dot tone="error" role="status" aria-label="Failed status" />
          <Badge dot tone="info" role="status" aria-label="Information status" />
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
