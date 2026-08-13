import type { ExampleSpec } from "./types";

export const navigationExampleSpecs: Record<string, ExampleSpec[]> = {
  link: [
    {
      id: "variants",
      title: "Link variants",
      description:
        "Use semantic anchors for navigation and mark links that open a new context.",
      body: `<Link href="/docs/getting-started">Get started</Link>
<Link href="/components" variant="muted" underline="always">
  Browse components
</Link>
<Link href="https://github.com/kxpw/Velune" external>
  View on GitHub
</Link>`,
    },
  ],
  sidebar: [
    {
      id: "composition",
      title: "Composition",
      description:
        "Application shell with every public slot. Use `tooltip` for icon-collapsed labels, `Ctrl/Cmd+B` (opt out via `enableKeyboardShortcut={false}`) to toggle on desktop, and Sheet on mobile.",
      body: `<div className="min-h-svh">
  <Sidebar.Provider>
  <Sidebar collapsible="icon">
    <Sidebar.Header>
      <span className="flex size-gs-10 shrink-0 items-center justify-center rounded-gs-sm bg-gs-surface-mist text-gs-sm font-gs-medium">
        V
      </span>
    </Sidebar.Header>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Workspace</Sidebar.GroupLabel>
        <Sidebar.GroupAction aria-label="Add project">
          <Plus size={16} />
        </Sidebar.GroupAction>
        <Sidebar.GroupContent>
          <Sidebar.Menu>
            <Sidebar.MenuItem>
              <Sidebar.MenuButton tooltip="Home">
                <Home size={16} />
                <span>Home</span>
              </Sidebar.MenuButton>
              <Sidebar.MenuAction aria-label="More" showOnHover>
                <MoreHorizontal size={16} />
              </Sidebar.MenuAction>
            </Sidebar.MenuItem>
            <Sidebar.MenuItem defaultOpen>
              <Sidebar.MenuButton tooltip="Projects">
                <Folder size={16} />
                <span>Projects</span>
              </Sidebar.MenuButton>
              <Sidebar.MenuSub>
                <Sidebar.MenuSubItem>
                  <Sidebar.MenuSubButton>Active</Sidebar.MenuSubButton>
                </Sidebar.MenuSubItem>
                <Sidebar.MenuSubItem>
                  <Sidebar.MenuSubButton>Archived</Sidebar.MenuSubButton>
                </Sidebar.MenuSubItem>
              </Sidebar.MenuSub>
            </Sidebar.MenuItem>
            <Sidebar.MenuItem>
              <Sidebar.MenuButton current tooltip="Team">
                <Users size={16} />
                <span>Team</span>
              </Sidebar.MenuButton>
              <Sidebar.MenuBadge>8</Sidebar.MenuBadge>
            </Sidebar.MenuItem>
          </Sidebar.Menu>
        </Sidebar.GroupContent>
      </Sidebar.Group>
    </Sidebar.Content>
    <Sidebar.Footer>
      <Sidebar.Menu>
        <Sidebar.MenuItem>
          <Sidebar.MenuButton tooltip="Account">
            <User size={16} />
            <span>Account</span>
          </Sidebar.MenuButton>
        </Sidebar.MenuItem>
      </Sidebar.Menu>
    </Sidebar.Footer>
  </Sidebar>
  <main className="relative flex min-h-full min-w-gs-0 flex-1 flex-col bg-gs-surface">
    <header className="flex h-gs-12 items-center gap-gs-2 border-b border-gs-border-default px-gs-4">
      <Sidebar.Trigger />
      <span className="text-gs-sm font-gs-medium">Overview</span>
    </header>
    <pre tabIndex={0} className="m-gs-0 overflow-auto p-gs-4 font-mono text-gs-xs leading-relaxed text-gs-text-secondary">{[
      "Sidebar.Provider",
      "├── Sidebar",
      "│   ├── Sidebar.Header",
      "│   ├── Sidebar.Content",
      "│   │   └── Sidebar.Group",
      "│       ├── Sidebar.GroupLabel",
      "│       ├── Sidebar.GroupAction",
      "│       └── Sidebar.GroupContent",
      "│           └── Sidebar.Menu",
      "│               └── Sidebar.MenuItem",
      "│                   ├── Sidebar.MenuButton",
      "│                   ├── Sidebar.MenuAction",
      "│                   ├── Sidebar.MenuBadge",
      "│                   └── Sidebar.MenuSub",
      "│                       └── Sidebar.MenuSubItem",
      "│                           └── Sidebar.MenuSubButton",
      "│   └── Sidebar.Footer",
      "└── (main)",
      "    └── Sidebar.Trigger",
    ].join("\\n")}</pre>
  </main>
  </Sidebar.Provider>
</div>`,
      externalImports:
        'import { Folder, Home, MoreHorizontal, Plus, User, Users } from "lucide-react";',
    },
  ],
  breadcrumb: [
    {
      id: "basic",
      title: "Page trail",
      description:
        "The last item is treated as the current page automatically.",
      body: `<Breadcrumb>
  <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
  <Breadcrumb.Item href="/projects">Projects</Breadcrumb.Item>
  <Breadcrumb.Item>Northstar</Breadcrumb.Item>
</Breadcrumb>`,
    },
    {
      id: "separator",
      title: "Custom separator",
      description: "Swap the chevron for any node.",
      body: `<Breadcrumb separator="/">
  <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
  <Breadcrumb.Item href="/docs">Docs</Breadcrumb.Item>
  <Breadcrumb.Item>Components</Breadcrumb.Item>
</Breadcrumb>`,
    },
  ],
  pagination: [
    {
      id: "default",
      title: "Pagination",
      description: "Navigate a known result count with numbered pages.",
      body: `<Pagination page={page} total={120} pageSize={10} onValueChange={setPage} />`,
      reactImports: ["useState"],
      setup: `const [page, setPage] = useState(4);`,
    },
    {
      id: "simple",
      title: "Simple pagination",
      description:
        "Use compact previous and next controls when totals are secondary.",
      body: `<Pagination page={page} total={50} pageSize={10} simple onValueChange={setPage} />`,
      reactImports: ["useState"],
      setup: `const [page, setPage] = useState(2);`,
    },
    {
      id: "hide-on-single-page",
      title: "Hide on a single page",
      description:
        "Omit pagination when the result set fits on one page.",
      body: `<Pagination hideOnSinglePage total={8} pageSize={10} />
<Pagination
  hideOnSinglePage
  page={page}
  total={80}
  pageSize={10}
  onValueChange={setPage}
/>`,
      reactImports: ["useState"],
      setup: `const [page, setPage] = useState(1);`,
    },
  ],
  tabs: [
    {
      id: "underline",
      title: "Underline tabs",
      description: "Switch peer views with a lightweight text treatment.",
      body: `<Tabs defaultValue="overview" variant="underline">
  <Tabs.List>
    <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
    <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="overview">Project overview</Tabs.Content>
  <Tabs.Content value="activity">Recent project activity</Tabs.Content>
</Tabs>`,
    },
    {
      id: "block",
      title: "Block tabs",
      description:
        "Use a filled segmented treatment for compact mode switching.",
      body: `<Tabs defaultValue="preview" variant="block">
  <Tabs.List fullWidth>
    <Tabs.Trigger value="preview">Preview</Tabs.Trigger>
    <Tabs.Trigger value="code">Code</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="preview">Rendered result</Tabs.Content>
  <Tabs.Content value="code">Source code</Tabs.Content>
</Tabs>`,
    },
    {
      id: "vertical",
      title: "Vertical tabs",
      description: "Move navigation to the side for settings-style layouts.",
      body: `<Tabs defaultValue="general" orientation="vertical">
  <Tabs.List>
    <Tabs.Trigger value="general">General</Tabs.Trigger>
    <Tabs.Trigger value="security">Security</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="general">Workspace preferences</Tabs.Content>
  <Tabs.Content value="security">Session settings</Tabs.Content>
</Tabs>`,
    },
  ],
  wizard: [
    {
      id: "steps",
      title: "Step workflow",
      description: "Guide users through a sequenced multi-step task.",
      body: `<Wizard defaultStep="account">
  <Wizard.Step value="account">
    <Wizard.Title>Account</Wizard.Title>
    Account fields
  </Wizard.Step>
  <Wizard.Step value="workspace">
    <Wizard.Title>Workspace</Wizard.Title>
    Workspace fields
  </Wizard.Step>
  <Wizard.Navigation />
</Wizard>`,
    },
    {
      id: "progress",
      title: "Progress indicator",
      description:
        "Use a compact progress treatment when step names are secondary.",
      body: `<Wizard defaultStep="one" indicator="progress">
  <Wizard.Step value="one">
    <Wizard.Title>Basics</Wizard.Title>
    Basics
  </Wizard.Step>
  <Wizard.Step value="two">
    <Wizard.Title>Review</Wizard.Title>
    Review
  </Wizard.Step>
  <Wizard.Navigation>
    <Wizard.Navigation.Finish>Submit</Wizard.Navigation.Finish>
  </Wizard.Navigation>
</Wizard>`,
    },
  ],
};
