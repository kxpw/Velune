import { type ReactNode } from "react";
import {
  Archive,
  Copy,
  Download,
  MessageSquare,
  Trash2,
} from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  Flex,
  Progress,
  Stack,
  Tabs,
  Tag,
  Text,
  Tooltip,
} from "velune/react";

function TooltipAction({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <Tooltip>
      <Tooltip.Trigger>
        <Button type="button" variant="ghost" size="sm" aria-label={label}>
          <Button.Leading>{children}</Button.Leading>
        </Button>
      </Tooltip.Trigger>
      <Tooltip.Content>{label}</Tooltip.Content>
    </Tooltip>
  );
}

export function TooltipCard() {
  return (
    <Card variant="filled" size="sm">
      <Card.Header>
        <Card.Title>Tooltip</Card.Title>
        <Card.Description>
          Compact actions retain clear accessible names.
        </Card.Description>
      </Card.Header>
      <Card.Body>
        <Flex
          align="center"
          justify="between"
          gap="3"
          className="px-gs-3 py-gs-3"
        >
          <Flex align="center" gap="3" className="min-w-gs-0">
            <Box className="grid size-gs-8 shrink-0 place-items-center rounded-gs-xs bg-gs-surface-mist">
              <MessageSquare size={15} aria-hidden="true" />
            </Box>
            <Box className="min-w-gs-0">
              <Text as="p" size="sm" weight="medium" truncate>
                Release notes.md
              </Text>
              <Text as="p" size="2xs" tone="muted">
                Updated 12 minutes ago
              </Text>
            </Box>
          </Flex>
        </Flex>
        <Flex
          align="center"
          gap="1"
          className="border-t border-gs-border-default px-gs-2 py-gs-2"
          aria-label="File actions"
        >
          <TooltipAction label="Copy link">
            <Copy size={15} aria-hidden="true" />
          </TooltipAction>
          <TooltipAction label="Download file">
            <Download size={15} aria-hidden="true" />
          </TooltipAction>
          <TooltipAction label="Archive file">
            <Archive size={15} aria-hidden="true" />
          </TooltipAction>
          <TooltipAction label="Delete file">
            <Trash2 size={15} aria-hidden="true" />
          </TooltipAction>
        </Flex>
      </Card.Body>
    </Card>
  );
}

export function TabsCard() {
  return (
    <Card variant="elevated" size="sm" className="min-w-gs-0">
      <Card.Header>
        <Card.Title>Tabs</Card.Title>
        <Card.Description>Switch between workspace summaries.</Card.Description>
      </Card.Header>
      <Card.Body>
        <Tabs defaultValue="overview" variant="underline">
          <Tabs.List aria-label="Workspace summary">
            <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
            <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
            <Tabs.Trigger value="members">Members</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="overview" className="!pb-gs-0">
            <Flex align="end" justify="between" gap="3">
              <Box>
                <Text
                  as="p"
                  size="2xl"
                  weight="medium"
                  className="tabular-nums"
                >
                  24
                </Text>
                <Text as="p" size="xs" tone="muted">
                  Active projects
                </Text>
              </Box>
              <Tag tone="success" size="sm">
                +12%
              </Tag>
            </Flex>
          </Tabs.Content>
          <Tabs.Content value="activity" className="!pb-gs-0">
            <Stack gap="3">
              <Text size="sm">3 reviews completed today</Text>
              <Text size="sm" tone="muted">
                Latest update by Maya Chen
              </Text>
            </Stack>
          </Tabs.Content>
          <Tabs.Content value="members" className="!pb-gs-0">
            <Flex align="center" gap="2">
              {(
                [
                  ["Maya Chen", "MC"],
                  ["Noah Williams", "NW"],
                  ["Iris Bell", "IB"],
                ] as const
              ).map(([name, initials]) => (
                <Avatar key={name} name={name} size="sm">
                  {initials}
                </Avatar>
              ))}
              <Text size="xs" tone="muted">
                +9 more
              </Text>
            </Flex>
          </Tabs.Content>
        </Tabs>
      </Card.Body>
    </Card>
  );
}

function ProgressRow({
  label,
  value,
  detail,
}: {
  label: string;
  value: number;
  detail: string;
}) {
  return (
    <Box>
      <Flex align="center" justify="between" gap="3">
        <Text size="sm" weight="medium">
          {label}
        </Text>
        <Text size="xs" tone="muted" className="tabular-nums">
          {value}%
        </Text>
      </Flex>
      <Progress
        value={value}
        size="sm"
        aria-label={`${label} progress`}
        className="mt-gs-2"
      />
      <Text as="p" size="2xs" tone="muted" className="mt-gs-1">
        {detail}
      </Text>
    </Box>
  );
}

export function ProgressCard() {
  return (
    <Card variant="outlined" size="sm">
      <Card.Header>
        <Card.Title>Progress</Card.Title>
        <Card.Description>Current delivery milestones.</Card.Description>
        <Card.Action>
          <Tag tone="primary" size="sm">
            Cycle 08
          </Tag>
        </Card.Action>
      </Card.Header>
      <Card.Body>
        <Stack gap="5">
          <ProgressRow
            label="Design review"
            value={92}
            detail="11 of 12 screens approved"
          />
          <ProgressRow
            label="Implementation"
            value={68}
            detail="34 of 50 tasks complete"
          />
          <ProgressRow
            label="Release checks"
            value={41}
            detail="9 checks still open"
          />
        </Stack>
      </Card.Body>
    </Card>
  );
}
