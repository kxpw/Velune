import { Folder, Home, MoreHorizontal, Plus, User, Users } from "lucide-react";
import { Sidebar } from "./Sidebar";

export default {
  title: "Navigation/Sidebar",
  component: Sidebar,
  parameters: {
    layout: "fullscreen",
  },
};

export const Composition = {
  render: () => (
    <div style={{ minBlockSize: "100svh", inlineSize: "100%" }}>
      <Sidebar.Provider>
        <Sidebar collapsible="icon">
          <Sidebar.Header>
            <span
              style={{
                display: "flex",
                inlineSize: "var(--space-10)",
                blockSize: "var(--space-10)",
                flexShrink: 0,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "var(--radius-sm)",
                background: "var(--color-surface-mist)",
                fontSize: "var(--font-size-sm)",
                fontWeight: "var(--font-weight-medium)",
              }}
            >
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
        <main
          style={{
            position: "relative",
            display: "flex",
            minInlineSize: "var(--space-0)",
            minBlockSize: "100%",
            flex: 1,
            flexDirection: "column",
            background: "var(--color-surface)",
          }}
        >
          <header
            style={{
              display: "flex",
              blockSize: "calc(var(--space-12) + var(--space-2))",
              alignItems: "center",
              gap: "var(--space-2)",
              paddingInline: "var(--space-4)",
              borderBlockEnd:
                "var(--control-border-width) solid var(--color-border-default)",
            }}
          >
            <Sidebar.Trigger />
            <span
              style={{
                fontSize: "var(--font-size-sm)",
                fontWeight: "var(--font-weight-medium)",
              }}
            >
              Overview
            </span>
          </header>
          <pre
            tabIndex={0}
            style={{
              margin: "var(--space-0)",
              overflow: "auto",
              padding: "var(--space-6)",
              color: "var(--color-text-secondary)",
              fontFamily: "var(--font-family-mono)",
              fontSize: "var(--font-size-xs)",
              lineHeight: "var(--line-height-relaxed)",
            }}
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
          </pre>
        </main>
      </Sidebar.Provider>
    </div>
  ),
};
