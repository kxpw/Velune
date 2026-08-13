import type { ExampleSpec } from "./types";

export const dataDisplayExampleSpecs: Record<string, ExampleSpec[]> = {
  "relief-card": [
    {
      id: "hero",
      title: "Relief surface",
      description:
        "The one decorated moment per page: texture rests at 5% and surfaces to 16% under attention.",
      body: `<ReliefCard>
  <ReliefCard.Title>Velune design system</ReliefCard.Title>
  <ReliefCard.Description>
    Hover to reveal the subtle relief pattern beneath the surface.
  </ReliefCard.Description>
</ReliefCard>`,
    },
    {
      id: "empty-state",
      title: "Empty state",
      description: "Pair the relief with a single primary action.",
      body: `<ReliefCard>
  <ReliefCard.Title as="h3">No projects yet</ReliefCard.Title>
  <ReliefCard.Description>
    Create your first project to start your workspace.
  </ReliefCard.Description>
  <ReliefCard.Action>
    <Button>Create project</Button>
  </ReliefCard.Action>
</ReliefCard>`,
      imports: ["Button"],
    },
    {
      id: "animation",
      title: "Custom texture and animation",
      description:
        "Replace the built-in mask, then tune its motion while preserving reduced-motion behavior.",
      body: `<ReliefCard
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
</ReliefCard>`,
    },
  ],
  avatar: [
    {
      id: "fallbacks",
      title: "Sizes and shapes",
      description: "Use readable initials at every supported size and shape.",
      body: `<Avatar name="Ada Lovelace" size="xs" />
<Avatar name="Ada Lovelace" size="sm" />
<Avatar name="Ada Lovelace" size="md" />
<Avatar name="Ada Lovelace" size="lg" />
<Avatar name="Ada Lovelace" size="xl" />
<Avatar name="Grace Hopper" shape="square" />`,
    },
    {
      id: "group",
      title: "Avatar group",
      description: "Condense a collaborator list and cap visible members.",
      body: `<Avatar.Group max={3}>
  <Avatar name="Ada Lovelace" />
  <Avatar name="Grace Hopper" />
  <Avatar name="Alan Turing" />
  <Avatar name="Katherine Johnson" />
</Avatar.Group>`,
    },
  ],
  badge: [
    {
      id: "counts",
      title: "Counts",
      description: "Place compact counts next to the content they describe.",
      body: `<Badge count={8} />
<Badge count={120} max={99} />
<Badge count={0} showZero />`,
    },
    {
      id: "tones",
      title: "Semantic tones",
      description: "Use labelled dots for compact status indicators.",
      body: `<Badge dot tone="default" role="status" aria-label="Default status" />
<Badge dot tone="primary" role="status" aria-label="Primary status" />
<Badge dot tone="success" role="status" aria-label="Success status" />
<Badge dot tone="warning" role="status" aria-label="Pending status" />
<Badge dot tone="error" role="status" aria-label="Failed status" />
<Badge dot tone="info" role="status" aria-label="Information status" />`,
    },
  ],
  card: [
    {
      id: "variants",
      title: "Variants",
      description:
        "Choose a quiet filled or elevated surface based on hierarchy.",
      body: `<Card variant="outlined">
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
</Card>`,
    },
    {
      id: "sections",
      title: "Composed sections",
      description:
        "Build complete surfaces with header, body, and footer regions.",
      body: `<Card variant="filled">
  <Card.Header>
    <Card.Title>Project</Card.Title>
    <Card.Description>12 collaborators</Card.Description>
  </Card.Header>
  <Card.Body>Shared project details.</Card.Body>
  <Card.Footer>
    <Button size="sm">Open</Button>
  </Card.Footer>
</Card>`,
      imports: ["Button"],
    },
    {
      id: "interactive",
      title: "Interactive card",
      description: "Make the whole surface keyboard and pointer interactive.",
      body: `<Card interactive onClick={() => openProject()}>
  <Card.Header>
    <Card.Title>Northstar</Card.Title>
    <Card.Description>Open project</Card.Description>
  </Card.Header>
</Card>`,
      setup: `const openProject = () => window.alert("Opening Northstar");`,
    },
    {
      id: "action",
      title: "Header action",
      description: "Place a compact control or status next to the title.",
      body: `<Card variant="filled">
  <Card.Header>
    <Card.Title>Project overview</Card.Title>
    <Card.Description>Shared with 12 collaborators</Card.Description>
    <Card.Action>
      <Tag size="sm" tone="success">Active</Tag>
    </Card.Action>
  </Card.Header>
  <Card.Body>Shared project details.</Card.Body>
</Card>`,
      imports: ["Tag"],
    },
  ],
  accordion: [
    {
      id: "single",
      title: "Single panel",
      description: "Reveal one section at a time for focused disclosure.",
      body: `<Accordion defaultValue="basics">
  <Accordion.Item value="basics">
    <Accordion.Trigger>What is Velune?</Accordion.Trigger>
    <Accordion.Content>A React component system.</Accordion.Content>
  </Accordion.Item>
</Accordion>`,
    },
    {
      id: "multiple",
      title: "Multiple panels",
      description: "Allow several independent sections to remain open.",
      body: `<Accordion type="multiple" defaultValue={["theme"]}>
  <Accordion.Item value="theme">
    <Accordion.Trigger>Theme</Accordion.Trigger>
    <Accordion.Content>Semantic token configuration.</Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="a11y">
    <Accordion.Trigger>Accessibility</Accordion.Trigger>
    <Accordion.Content>Keyboard-first behavior.</Accordion.Content>
  </Accordion.Item>
</Accordion>`,
    },
    {
      id: "plain",
      title: "Plain panels",
      description: "Remove the persistent surface for quieter disclosures.",
      body: `<Accordion variant="plain" defaultValue="theme">
  <Accordion.Item value="theme">
    <Accordion.Trigger>Theme tokens</Accordion.Trigger>
    <Accordion.Content>Semantic colors adapt to every theme.</Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="motion">
    <Accordion.Trigger>Motion preferences</Accordion.Trigger>
    <Accordion.Content>Reduced motion is respected automatically.</Accordion.Content>
  </Accordion.Item>
</Accordion>`,
    },
  ],
  list: [
    {
      id: "people",
      title: "Rich list items",
      description:
        "Combine identity, supporting text, and status in a scan-friendly list.",
      body: `<List>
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
</List>`,
    },
    {
      id: "states",
      title: "Empty and loading",
      description: "Reserve stable space while collection state changes.",
      body: `<List loading />
<List>
  <List.Empty>Nothing here yet.</List.Empty>
</List>`,
    },
  ],
  table: [
    {
      id: "sortable",
      title: "Sortable table",
      description:
        "Present structured records with sorting and semantic columns.",
      body: `<Table columns={columns} dataSource={members} rowKey="id">
  <Table.Caption>Workspace members</Table.Caption>
</Table>`,
      setup: `const columns = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "role", title: "Role", dataIndex: "role" },
];
const members = [
  { id: "1", name: "Ada Lovelace", role: "Admin" },
  { id: "2", name: "Grace Hopper", role: "Editor" },
  { id: "3", name: "Alan Turing", role: "Viewer" },
];`,
    },
    {
      id: "selectable",
      title: "Row selection",
      description:
        "Select individual rows while keeping the header control fixed.",
      body: `<Table selectable columns={columns} dataSource={members} rowKey="id">
  <Table.Caption>Selectable workspace members</Table.Caption>
</Table>`,
      setup: `const columns = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "role", title: "Role", dataIndex: "role" },
];
const members = [
  { id: "1", name: "Ada Lovelace", role: "Admin" },
  { id: "2", name: "Grace Hopper", role: "Editor" },
  { id: "3", name: "Alan Turing", role: "Viewer" },
];`,
    },
    {
      id: "custom-sort",
      title: "Custom column sort",
      description:
        "Use sortValue or sorter when the display value differs from the sort key.",
      body: `<Table columns={columns} dataSource={members} rowKey="id">
  <Table.Caption>Members sorted by custom status order</Table.Caption>
</Table>`,
      setup: `const columns = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  {
    key: "status",
    title: "Status",
    dataIndex: "status",
    sortable: true,
    sortValue: (row: { status: string }) => (row.status === "active" ? 0 : 1),
  },
];
const members = [
  { id: "1", name: "Ada Lovelace", status: "invited" },
  { id: "2", name: "Grace Hopper", status: "active" },
];`,
    },
    {
      id: "fixed-columns",
      title: "Fixed columns",
      description:
        "Pin leading and trailing columns while the middle scrolls horizontally.",
      body: `<Table
  columns={columns}
  dataSource={members}
  rowKey="id"
  selectable
  scroll={{ x: 960 }}
>
  <Table.Caption>Members with fixed name and seats</Table.Caption>
</Table>`,
      setup: `const columns = [
  { key: "name", title: "Name", dataIndex: "name", width: 180, fixed: "start" as const },
  { key: "role", title: "Role", dataIndex: "role", width: 140 },
  { key: "team", title: "Team", dataIndex: "team", width: 160 },
  { key: "seats", title: "Seats", dataIndex: "seats", width: 96, fixed: "end" as const },
];
const members = [
  { id: "1", name: "Ada Lovelace", role: "Admin", team: "Platform", seats: 3 },
  { id: "2", name: "Grace Hopper", role: "Editor", team: "Design", seats: 1 },
];`,
    },
    {
      id: "tree",
      title: "Tree table",
      description:
        "Expand nested children while sorting stays within each sibling group.",
      body: `<Table
  columns={columns}
  dataSource={teams}
  rowKey="id"
  tree={{ defaultExpandAll: true }}
>
  <Table.Caption>Organization tree</Table.Caption>
</Table>`,
      setup: `const columns = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "role", title: "Role", dataIndex: "role" },
];
const teams = [
  {
    id: "eng",
    name: "Engineering",
    role: "Team",
    children: [
      { id: "eng-1", name: "Ada Lovelace", role: "Admin" },
      { id: "eng-2", name: "Grace Hopper", role: "Editor" },
    ],
  },
  {
    id: "design",
    name: "Design",
    role: "Team",
    children: [{ id: "design-1", name: "Katherine Johnson", role: "Viewer" }],
  },
];`,
    },
  ],
  tag: [
    {
      id: "tones",
      title: "Semantic tags",
      description: "Label categories and status with theme-aware tones.",
      body: `<Tag tone="default">Default</Tag>
<Tag tone="primary">Primary</Tag>
<Tag tone="success">Stable</Tag>
<Tag tone="warning">Beta</Tag>
<Tag tone="error">Blocked</Tag>
<Tag tone="info">Info</Tag>
<Tag tone="muted">Muted</Tag>`,
    },
    {
      id: "closable",
      title: "Removable tags",
      description: "Represent selections that can be removed in place.",
      body: `<Tag closable onClose={() => removeFilter("design")}>Design</Tag>`,
      setup: `const removeFilter = (filter: string) => {
  console.log("Removed filter", filter);
};`,
    },
  ],
  "virtual-table": [
    {
      id: "basic",
      title: "Virtualized data",
      description:
        "Render large datasets inside a bounded scrolling content region.",
      body: `<VirtualTable
  estimatedRowHeight={44}
  scroll={{ x: 720, y: 280 }}
  columns={columns}
  dataSource={rows}
  rowKey="id"
>
  <VirtualTable.Caption>Virtualized workspace members</VirtualTable.Caption>
</VirtualTable>`,
      setup: `const columns = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "role", title: "Role", dataIndex: "role" },
];
const rows = Array.from({ length: 1000 }, (_, index) => ({
  id: String(index + 1),
  name: "Member " + (index + 1),
  role: index % 2 === 0 ? "Editor" : "Viewer",
}));`,
    },
  ],
};
