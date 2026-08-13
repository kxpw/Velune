import { type ReactNode } from "react";
import { Folder, Home, MoreHorizontal, Plus, User, Users } from "lucide-react";
import {
  Box,
  Breadcrumb,
  Flex,
  Link,
  Pagination,
  Sidebar,
  Stack,
  Tabs,
  Text,
  Wizard,
} from "velune/react";
import type { ComponentEntry } from "../../component-data";
import {
  PaginationHideOnSinglePagePreview,
} from "../demos";

export function getNavigationExampleVariant({
  entry,
  exampleId,
}: {
  entry: ComponentEntry;
  exampleId: string;
}): ReactNode | null {
  const key = `${entry.slug}:${exampleId}`;

  switch (key) {
    case "link:variants":
      return (
        <Stack gap="3">
          <Link href="/docs/getting-started">Get started</Link>
          <Link href="/components" variant="muted" underline="always">
            Browse components
          </Link>
          <Link href="https://github.com/kxpw/Velune" external>
            View on GitHub
          </Link>
        </Stack>
      );
    case "breadcrumb:basic":
      return (
        <Breadcrumb>
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="/projects">Projects</Breadcrumb.Item>
          <Breadcrumb.Item>Northstar</Breadcrumb.Item>
        </Breadcrumb>
      );
    case "breadcrumb:separator":
      return (
        <Breadcrumb separator="/">
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="/docs">Docs</Breadcrumb.Item>
          <Breadcrumb.Item>Components</Breadcrumb.Item>
        </Breadcrumb>
      );
    case "pagination:default":
      return (
        <Pagination
          page={4}
          total={120}
          pageSize={10}
          onValueChange={() => undefined}
        />
      );
    case "pagination:simple":
      return (
        <Pagination
          page={2}
          total={50}
          pageSize={10}
          simple
          onValueChange={() => undefined}
        />
      );
    case "pagination:hide-on-single-page":
      return <PaginationHideOnSinglePagePreview />;
    case "sidebar:composition":
      return (
        <Box className="flex h-[32rem] w-full flex-col overflow-hidden rounded-gs-sm border border-gs-border-default">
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
                            <Sidebar.MenuSubButton>
                              Active
                            </Sidebar.MenuSubButton>
                          </Sidebar.MenuSubItem>
                          <Sidebar.MenuSubItem>
                            <Sidebar.MenuSubButton>
                              Archived
                            </Sidebar.MenuSubButton>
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
              <Flex
                align="center"
                gap="2"
                className="h-gs-12 border-b border-gs-border-default px-gs-4"
              >
                <Sidebar.Trigger />
                <Text size="sm" weight="medium">
                  Overview
                </Text>
              </Flex>
              <Box
                as="pre"
                tabIndex={0}
                className="m-gs-0 overflow-auto p-gs-4 font-mono text-gs-xs leading-relaxed text-gs-text-secondary"
              >
                {[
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
                ].join("\n")}
              </Box>
            </main>
          </Sidebar.Provider>
        </Box>
      );
    case "tabs:block":
      return (
        <Tabs defaultValue="preview" variant="block">
          <Tabs.List fullWidth>
            <Tabs.Trigger value="preview">Preview</Tabs.Trigger>
            <Tabs.Trigger value="code">Code</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="preview">Rendered result</Tabs.Content>
          <Tabs.Content value="code">Source code</Tabs.Content>
        </Tabs>
      );
    case "tabs:underline":
      return (
        <Tabs defaultValue="overview" variant="underline">
          <Tabs.List>
            <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
            <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="overview">Project overview</Tabs.Content>
          <Tabs.Content value="activity">Recent project activity</Tabs.Content>
        </Tabs>
      );
    case "tabs:vertical":
      return (
        <Tabs defaultValue="general" orientation="vertical">
          <Tabs.List>
            <Tabs.Trigger value="general">General</Tabs.Trigger>
            <Tabs.Trigger value="security">Security</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="general">Workspace preferences</Tabs.Content>
          <Tabs.Content value="security">Session settings</Tabs.Content>
        </Tabs>
      );
    case "wizard:progress":
      return (
        <Box className="w-full max-w-xl">
          <Wizard defaultStep="one" indicator="progress">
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
          </Wizard>
        </Box>
      );
    case "wizard:steps":
      return (
        <Box className="w-full max-w-xl">
          <Wizard defaultStep="account">
            <Wizard.Step value="account">
              <Wizard.Title>Account</Wizard.Title>
              Account fields
            </Wizard.Step>
            <Wizard.Step value="workspace">
              <Wizard.Title>Workspace</Wizard.Title>
              Workspace fields
            </Wizard.Step>
            <Wizard.Navigation />
          </Wizard>
        </Box>
      );
    default:
      return null;
  }
}
