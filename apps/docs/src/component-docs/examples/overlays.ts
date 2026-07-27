import type { ExampleSpec } from "./types";

export const overlaysExampleSpecs: Record<string, ExampleSpec[]> = {
  sheet: [
    {
      id: "default",
      title: "Right sheet",
      description: "Open a contextual workflow without leaving the page.",
      body: `<Button onClick={() => setOpen(true)}>Open sheet</Button>
<Sheet open={open} onOpenChange={setOpen}>
  <Sheet.Content>
    <Sheet.Header>
      <Sheet.Title>Filters</Sheet.Title>
    </Sheet.Header>
    <Sheet.Body>Filter options</Sheet.Body>
  </Sheet.Content>
</Sheet>`,
      imports: ["Button"],
      reactImports: ["useState"],
      setup: `const [open, setOpen] = useState(false);`,
    },
    {
      id: "placements",
      title: "Placements",
      description: "Present the same workflow from any viewport edge.",
      body: `<Button onClick={() => setOpen(true)}>Open sheet</Button>
<Sheet placement="left" open={open} onOpenChange={setOpen}>
  <Sheet.Content>
    <Sheet.Header>
      <Sheet.Title>Navigation</Sheet.Title>
    </Sheet.Header>
  </Sheet.Content>
</Sheet>`,
      imports: ["Button"],
      reactImports: ["useState"],
      setup: `const [open, setOpen] = useState(false);`,
    },
  ],
  dialog: [
    {
      id: "default",
      title: "Confirmation workflow",
      description: "Focus attention on a short blocking decision.",
      body: `<Button onClick={() => setOpen(true)}>Open dialog</Button>
<Dialog open={open} onOpenChange={setOpen}>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Rename project</Dialog.Title>
      <Dialog.Description>
        Choose a clear name that your team will recognize.
      </Dialog.Description>
    </Dialog.Header>
    <Dialog.Body>
      <Input defaultValue="Northstar" fullWidth>
        <Input.Label>Project name</Input.Label>
      </Input>
    </Dialog.Body>
    <Dialog.Footer>
      <Button variant="secondary" onClick={() => setOpen(false)}>
        Cancel
      </Button>
      <Button onClick={() => setOpen(false)}>Save changes</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog>`,
      imports: ["Button", "Input"],
      reactImports: ["useState"],
      setup: `const [open, setOpen] = useState(false);`,
    },
    {
      id: "sizes",
      title: "Dialog sizes",
      description: "Match dialog width to the complexity of its content.",
      body: `<Button onClick={() => setOpen(true)}>Open dialog</Button>
<Dialog open={open} size="lg" onOpenChange={setOpen}>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Workspace settings</Dialog.Title>
      <Dialog.Description>
        Manage the details your team sees across this workspace.
      </Dialog.Description>
    </Dialog.Header>
    <Dialog.Body>
      <Input defaultValue="Northstar" fullWidth>
        <Input.Label>Project name</Input.Label>
      </Input>
    </Dialog.Body>
    <Dialog.Footer>
      <Button variant="secondary" onClick={() => setOpen(false)}>
        Cancel
      </Button>
      <Button onClick={() => setOpen(false)}>Save changes</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog>`,
      imports: ["Button", "Input"],
      reactImports: ["useState"],
      setup: `const [open, setOpen] = useState(false);`,
    },
  ],
  popover: [
    {
      id: "default",
      title: "Rich popover",
      description: "Anchor a short contextual workflow to its trigger.",
      body: `<Popover>
  <Popover.Trigger>
    <Button variant="secondary">Share</Button>
  </Popover.Trigger>
  <Popover.Content>
    <Text>Anyone with the link can view.</Text>
  </Popover.Content>
</Popover>`,
      imports: ["Button", "Text"],
    },
    {
      id: "placements",
      title: "Placements",
      description:
        "Select a preferred edge while retaining automatic collision handling.",
      body: `<Popover placement="right">
  <Popover.Trigger>
    <Button variant="ghost">More</Button>
  </Popover.Trigger>
  <Popover.Content>Project actions</Popover.Content>
</Popover>`,
      imports: ["Button"],
    },
  ],
  tooltip: [
    {
      id: "hover",
      title: "Hover and focus",
      description: "Name compact controls for pointer and keyboard users.",
      body: `<Tooltip>
  <Tooltip.Trigger>
    <Button variant="secondary">Hover me</Button>
  </Tooltip.Trigger>
  <Tooltip.Content>Copy to clipboard</Tooltip.Content>
</Tooltip>`,
      imports: ["Button"],
    },
    {
      id: "click",
      title: "Click trigger",
      description: "Keep longer guidance visible until the user dismisses it.",
      body: `<Tooltip trigger="click">
  <Tooltip.Trigger>
    <Button>Click toggle</Button>
  </Tooltip.Trigger>
  <Tooltip.Content>Pinned until dismissed</Tooltip.Content>
</Tooltip>`,
      imports: ["Button"],
    },
  ],
};
