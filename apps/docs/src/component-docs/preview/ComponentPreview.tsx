import { Check } from "lucide-react";
import {
  ReliefCard,
  AspectRatio,
  Alert,
  Avatar,
  Badge,
  Box,
  Breadcrumb,
  Button,
  Card,
  Accordion,
  Container,
  DatePicker,
  DateRangePicker,
  Separator,
  Empty,
  DropdownMenu,
  Flex,
  Grid,
  Input,
  Icon,
  Kbd,
  List,
  Pagination,
  Popover,
  Progress,
  Select,
  ScrollArea,
  Skeleton,
  Slider,
  Spinner,
  Stack,
  Tag,
  Text,
  TextArea,
  Tooltip,
  VirtualTable,
  toast,
} from "velune/react";
import type { ComponentEntry } from "../component-data";
import {
  people,
  largePeople,
  TablePreview,
  TabsPreview,
  SelectionPreview,
  DialogPreview,
  FormPreview,
  WizardPreview,
  ComboboxPreview,
} from "./demos";
import { ExampleVariantPreview } from "./ExampleVariantPreview";

export function ComponentPreview({
  entry,
  exampleId,
}: {
  entry: ComponentEntry;
  exampleId?: string;
}) {
  if (exampleId) {
    const variant = ExampleVariantPreview({ entry, exampleId });
    if (variant !== null) return variant;
    return (
      <Text size="sm" tone="error">
        Missing preview for {entry.slug}:{exampleId}
      </Text>
    );
  }

  switch (entry.slug) {
    case "aspect-ratio":
      return (
        <AspectRatio ratio="16/9" className="w-full max-w-md">
          <Box className="grid size-full place-items-center bg-gs-surface-mist text-gs-text-secondary">
            Preview
          </Box>
        </AspectRatio>
      );
    case "alert":
      return (
        <Box className="grid w-full max-w-xl gap-gs-3">
          <Alert tone="info">Scheduled maintenance starts at 22:00 UTC.</Alert>
          <Alert tone="success">
            <Alert.Title>Workspace settings saved</Alert.Title>
            <Alert.Description>
              Changes are visible to everyone in this workspace.
            </Alert.Description>
          </Alert>
        </Box>
      );
    case "breadcrumb":
      return (
        <Breadcrumb>
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="/projects">Projects</Breadcrumb.Item>
          <Breadcrumb.Item>Northstar</Breadcrumb.Item>
        </Breadcrumb>
      );
    case "combobox":
      return <ComboboxPreview />;
    case "slider":
      return (
        <Box className="w-full max-w-sm">
          <Slider defaultValue={40}>
            <Slider.Label>Volume</Slider.Label>
            <Slider.Output />
          </Slider>
        </Box>
      );
    case "button":
      return (
        <Box className="flex flex-wrap gap-gs-3">
          <Button>Continue</Button>
          <Button variant="secondary">Save draft</Button>
          <Button variant="ghost">Cancel</Button>
        </Box>
      );
    case "empty":
      return (
        <Empty>
          <Empty.Title>No projects yet</Empty.Title>
          <Empty.Description>
            Create a project to start organizing work.
          </Empty.Description>
          <Empty.Action>
            <Button>Create project</Button>
          </Empty.Action>
        </Empty>
      );
    case "icon":
      return (
        <Icon label="Completed">
          <Check />
        </Icon>
      );
    case "kbd":
      return (
        <Text size="sm">
          Open search <Kbd>Ctrl K</Kbd>
        </Text>
      );
    case "input":
      return (
        <Box className="grid max-w-md gap-gs-4">
          <Input defaultValue="Northstar" fullWidth>
            <Input.Label>Workspace name</Input.Label>
          </Input>
          <Input placeholder="you@company.com" fullWidth>
            <Input.Label>Email</Input.Label>
            <Input.Description>
              Used for account notifications.
            </Input.Description>
          </Input>
        </Box>
      );
    case "text-area":
      return (
        <TextArea placeholder="What changed?" fullWidth>
          <TextArea.Label>Release notes</TextArea.Label>
          <TextArea.Description>
            Visible to everyone in this workspace.
          </TextArea.Description>
        </TextArea>
      );
    case "checkbox":
    case "radio":
    case "switch":
      return <SelectionPreview kind={entry.slug} />;
    case "tabs":
      return <TabsPreview />;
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
    case "date-picker":
      return (
        <DatePicker defaultValue="2026-07-13">
          <DatePicker.Label>Launch date</DatePicker.Label>
        </DatePicker>
      );
    case "date-range-picker":
      return (
        <DateRangePicker
          defaultValue={{
            start: "2026-07-13",
            end: "2026-07-18",
          }}
        >
          <DateRangePicker.Label>Travel dates</DateRangePicker.Label>
        </DateRangePicker>
      );
    case "dropdown-menu":
      return (
        <DropdownMenu>
          <DropdownMenu.Trigger>
            <Button variant="secondary">Project actions</Button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content aria-label="Project actions">
            <DropdownMenu.Item value="edit">Edit project</DropdownMenu.Item>
            <DropdownMenu.Item value="duplicate">Duplicate</DropdownMenu.Item>
            <DropdownMenu.Separator />
            <DropdownMenu.Item value="delete" tone="danger">
              Delete project
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>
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
    case "pagination":
      return (
        <Pagination
          page={4}
          total={120}
          pageSize={10}
          onValueChange={() => undefined}
        />
      );
    case "select":
      return (
        <Select defaultValue="editor">
          <Select.Label>Role</Select.Label>
          <Select.Trigger />
          <Select.Content>
            <Select.Item value="admin">Admin</Select.Item>
            <Select.Item value="editor">Editor</Select.Item>
            <Select.Item value="viewer">Viewer</Select.Item>
          </Select.Content>
        </Select>
      );
    case "scroll-area":
      return (
        <ScrollArea
          maxHeight={160}
          className="w-full max-w-md"
          aria-label="Activity updates"
        >
          <Box className="grid gap-gs-3 p-gs-3">
            {Array.from({ length: 8 }, (_, index) => (
              <Text key={index} size="sm">
                Activity update {index + 1}
              </Text>
            ))}
          </Box>
        </ScrollArea>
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
    case "progress":
      return (
        <Box className="grid w-full max-w-md gap-gs-4">
          <Progress value={64} aria-label="Upload progress" />
          <Progress aria-label="Processing" size="sm" />
        </Box>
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
          <Badge>8</Badge>
          <Badge tone="success">Ready</Badge>
          <Badge tone="warning">3 pending</Badge>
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
    case "spinner":
      return (
        <Box className="flex items-center gap-gs-6">
          <Spinner size="sm" />
          <Spinner />
          <Spinner size="lg" aria-label="Loading data" />
        </Box>
      );
    case "skeleton":
      return (
        <Stack gap="3" className="w-full max-w-md">
          <Skeleton width="42%" />
          <Skeleton width="84%" />
          <Skeleton variant="rounded" height={120} />
        </Stack>
      );
    case "separator":
      return (
        <Box className="w-full">
          <Text weight="medium">Account</Text>
          <Separator />
          <Text size="sm" tone="muted">
            Profile and security preferences.
          </Text>
        </Box>
      );
    case "text":
      return (
        <Box className="grid gap-gs-2">
          <Text as="h3" size="2xl" weight="medium">
            A clear visual hierarchy
          </Text>
          <Text>
            Body text stays calm and readable across dense product surfaces.
          </Text>
          <Text size="sm" tone="muted">
            Supporting information uses a quieter tone.
          </Text>
        </Box>
      );
    case "box":
      return (
        <Box
          as="section"
          padding="5"
          className="max-w-md rounded-gs-sm bg-gs-surface"
        >
          <Text weight="medium">Token-aware surface</Text>
          <Text size="sm" tone="muted" className="mt-gs-2">
            Spacing and element semantics are controlled through props.
          </Text>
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
    case "container":
      return (
        <Container size="sm" className="rounded-gs-sm bg-gs-surface py-gs-5">
          <Text weight="medium">Constrained content</Text>
          <Text size="sm" tone="muted" className="mt-gs-2">
            Container keeps page content aligned at a predictable width.
          </Text>
        </Container>
      );
    case "sheet":
    case "dialog":
      return <DialogPreview kind={entry.slug} />;
    case "flex":
      return (
        <Flex gap="3" align="center" justify="between" fullWidth wrap>
          <Text weight="medium">Workspace members</Text>
          <Flex gap="2">
            <Button size="sm" variant="secondary">
              Export
            </Button>
            <Button size="sm">Invite</Button>
          </Flex>
        </Flex>
      );
    case "form":
      return <FormPreview />;
    case "grid":
      return (
        <Grid columns={3} gap="3" responsive className="w-full">
          {["Design", "Engineering", "Operations"].map((label) => (
            <Box
              key={label}
              padding="4"
              className="rounded-gs-sm bg-gs-surface"
            >
              <Text size="sm" weight="medium">
                {label}
              </Text>
            </Box>
          ))}
        </Grid>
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
    case "popover":
      return (
        <Popover>
          <Popover.Trigger>
            <Button variant="secondary">Open popover</Button>
          </Popover.Trigger>
          <Popover.Content>
            <Stack gap="2">
              <Text weight="medium">Share project</Text>
              <Text tone="muted" size="sm">
                Anyone with the link can view this board.
              </Text>
              <Button size="sm">Copy link</Button>
            </Stack>
          </Popover.Content>
        </Popover>
      );
    case "stack":
      return (
        <Stack gap="3" className="w-full max-w-sm">
          <Text weight="medium">Profile</Text>
          <Text size="sm" tone="muted">
            Vertical rhythm stays aligned to the global spacing scale.
          </Text>
          <Button>Continue</Button>
        </Stack>
      );
    case "toast":
      return (
        <Box className="flex flex-wrap gap-gs-3">
          <Button onClick={() => toast.success("Profile updated")}>
            Success
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              toast.error({
                title: "Upload failed",
                description: "Please try again in a moment.",
              })
            }
          >
            Error
          </Button>
        </Box>
      );
    case "tooltip":
      return (
        <Box className="flex flex-wrap gap-gs-4">
          <Tooltip>
            <Tooltip.Trigger>
              <Button variant="secondary">Hover me</Button>
            </Tooltip.Trigger>
            <Tooltip.Content>Copy to clipboard</Tooltip.Content>
          </Tooltip>
          <Tooltip trigger="click">
            <Tooltip.Trigger>
              <Button>Click toggle</Button>
            </Tooltip.Trigger>
            <Tooltip.Content>Pinned until clicked again</Tooltip.Content>
          </Tooltip>
        </Box>
      );
    case "wizard":
      return <WizardPreview />;
    default:
      return (
        <Card variant="filled" className="max-w-lg">
          <Card.Header>
            <Card.Title>{entry.name} composition</Card.Title>
            <Card.Description>{entry.description}</Card.Description>
          </Card.Header>
          <Card.Body>
            <Box className="flex items-center gap-gs-3">
              <Badge tone="success">Available</Badge>
              <Text size="sm" tone="muted">
                Theme-aware, accessible, and typed.
              </Text>
            </Box>
          </Card.Body>
        </Card>
      );
  }
}
