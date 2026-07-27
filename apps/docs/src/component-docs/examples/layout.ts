import type { ExampleSpec } from "./types";

export const layoutExampleSpecs: Record<string, ExampleSpec[]> = {
  "aspect-ratio": [
    {
      id: "media",
      title: "Media frame",
      description: "Keep media stable while its container changes width.",
      body: `<AspectRatio ratio="16/9">
  <div className="grid size-full place-items-center bg-gs-surface-mist">
    Preview
  </div>
</AspectRatio>`,
    },
  ],
  "scroll-area": [
    {
      id: "vertical",
      title: "Scrollable content",
      description: "Constrain lengthy content without losing keyboard access.",
      body: `<ScrollArea maxHeight={160} aria-label="Activity updates">
  <div className="grid gap-gs-3 p-gs-3">
    {Array.from({ length: 8 }, (_, index) => (
      <p key={index}>Activity update {index + 1}</p>
    ))}
  </div>
</ScrollArea>`,
    },
  ],
  box: [
    {
      id: "spacing",
      title: "Token spacing",
      description: "Apply spacing from the shared design scale.",
      body: `<Box padding="5">Token-aware content</Box>`,
    },
    {
      id: "semantic",
      title: "Semantic element",
      description: "Change the rendered element while retaining system props.",
      body: `<Box as="section" padding="4">
  <Text weight="medium">Project summary</Text>
</Box>`,
      imports: ["Text"],
    },
    {
      id: "responsive",
      title: "Responsive spacing",
      description: "Adjust spacing and display mode at design-system breakpoints.",
      body: `<Box padding={{ base: "3", md: "6" }} display={{ base: "block", md: "grid" }}>
  Responsive content
</Box>`,
    },
  ],
  container: [
    {
      id: "sizes",
      title: "Container sizes",
      description: "Choose a predictable maximum width for each page type.",
      body: `<Container size="xs">Extra-small content</Container>
<Container size="sm">Small content</Container>
<Container size="md">Medium content</Container>
<Container size="lg">Large content</Container>
<Container size="xl">Extra-large content</Container>`,
    },
    {
      id: "responsive",
      title: "Responsive size",
      description: "Change the maximum content width at a chosen breakpoint.",
      body: `<Container size={{ base: "sm", lg: "xl" }}>
  Content grows with the viewport.
</Container>`,
    },
    {
      id: "semantic",
      title: "Named region",
      description: "Give a constrained page region an accessible name.",
      body: `<Container size="md" role="region" aria-labelledby="overview-title">
  <Text id="overview-title" as="h2" weight="medium">Overview</Text>
</Container>`,
      imports: ["Text"],
    },
  ],
  separator: [
    {
      id: "horizontal",
      title: "Horizontal separator",
      description: "Separate nearby content regions with a quiet rule.",
      body: `<Text>Account</Text>
<Separator />
<Text tone="muted">Security preferences</Text>`,
      imports: ["Text"],
    },
    {
      id: "label",
      title: "Separator with label",
      description: "Name a transition between related groups.",
      body: `<Separator>Or continue with</Separator>`,
    },
  ],
  flex: [
    {
      id: "alignment",
      title: "Alignment",
      description: "Align controls and labels along one responsive axis.",
      body: `<Flex gap="3" align="center" justify="between" fullWidth>
  <Text weight="medium">Members</Text>
  <Button size="sm">Invite</Button>
</Flex>`,
      imports: ["Button", "Text"],
    },
    {
      id: "wrap",
      title: "Wrapping content",
      description:
        "Allow items to wrap when horizontal space becomes constrained.",
      body: `<Flex gap="2" wrap>
  <Tag>Design</Tag>
  <Tag>Engineering</Tag>
  <Tag>Operations</Tag>
</Flex>`,
      imports: ["Tag"],
    },
    {
      id: "responsive",
      title: "Responsive direction",
      description: "Stack controls on narrow screens and align them horizontally when space allows.",
      body: `<Flex direction={{ base: "column", md: "row" }} gap={{ base: "2", md: "4" }}>
  <Button>Save</Button>
  <Button variant="secondary">Cancel</Button>
</Flex>`,
      imports: ["Button"],
    },
  ],
  grid: [
    {
      id: "columns",
      title: "Columns",
      description: "Create predictable tracks using the shared spacing scale.",
      body: `<Grid columns={3} gap="3">
  <Box padding="4">One</Box>
  <Box padding="4">Two</Box>
  <Box padding="4">Three</Box>
</Grid>`,
      imports: ["Box"],
    },
    {
      id: "responsive",
      title: "Responsive grid",
      description: "Accordion dense layouts for smaller viewports.",
      body: `<Grid columns={{ base: 1, sm: 2, lg: 4 }} gap={{ base: "2", md: "3" }} responsive={false}>
  {items.map((item) => <Card key={item.id}>{item.name}</Card>)}
</Grid>`,
      imports: ["Card"],
      setup: `const items = [
  { id: "design", name: "Design" },
  { id: "engineering", name: "Engineering" },
  { id: "operations", name: "Operations" },
  { id: "support", name: "Support" },
];`,
    },
  ],
  stack: [
    {
      id: "vertical",
      title: "Vertical rhythm",
      description: "Arrange related content with tokenized spacing.",
      body: `<Stack gap="3">
  <Text weight="medium">Profile</Text>
  <Text tone="muted">Account preferences</Text>
  <Button>Continue</Button>
</Stack>`,
      imports: ["Button", "Text"],
    },
    {
      id: "alignment",
      title: "Alignment",
      description: "Align a stack without adding wrapper styles.",
      body: `<Stack gap="3" align="center" fullWidth>
  <Text>Centered content</Text>
  <Button variant="secondary">Action</Button>
</Stack>`,
      imports: ["Button", "Text"],
    },
    {
      id: "responsive",
      title: "Responsive rhythm",
      description: "Change spacing or order without adding breakpoint wrappers.",
      body: `<Stack gap={{ base: "2", md: "4" }} reverse={{ base: false, lg: true }}>
  <Text>Primary content</Text>
  <Text tone="muted">Supporting content</Text>
</Stack>`,
      imports: ["Text"],
    },
    {
      id: "separator",
      title: "Divided stack",
      description: "Insert a divider between each pair of children.",
      body: `<Stack gap="3" divider={<Separator />}>
  <Text>Profile</Text>
  <Text>Billing</Text>
  <Text>Security</Text>
</Stack>`,
      imports: ["Separator", "Text"],
    },
  ],
};
