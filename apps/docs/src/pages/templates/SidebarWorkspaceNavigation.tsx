import {
  Bell,
  Blocks,
  Folder,
  Home,
  LogOut,
  Plus,
  Settings,
  User,
  Users,
} from "lucide-react";
import { DropdownMenu, Sidebar } from "velune/react";

export function SidebarWorkspaceNavigation() {
  return (
    <Sidebar collapsible="icon" aria-label="Workspace navigation">
      <Sidebar.Header>
        <Sidebar.Menu>
          <Sidebar.MenuItem>
            <DropdownMenu>
              <DropdownMenu.Trigger>
                <Sidebar.MenuButton tooltip="Product workspace">
                  <Blocks size={16} />
                  <span>Product workspace</span>
                </Sidebar.MenuButton>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content aria-label="Choose workspace">
                <DropdownMenu.Section>
                  <DropdownMenu.SectionTitle>Workspaces</DropdownMenu.SectionTitle>
                  <DropdownMenu.Item value="product">
                    Product workspace
                    <DropdownMenu.Item.Description>
                      8 members
                    </DropdownMenu.Item.Description>
                  </DropdownMenu.Item>
                  <DropdownMenu.Item value="design">
                    Design system
                  </DropdownMenu.Item>
                </DropdownMenu.Section>
                <DropdownMenu.Separator />
                <DropdownMenu.Item value="new-workspace">
                  <DropdownMenu.Item.Leading>
                    <Plus size={15} />
                  </DropdownMenu.Item.Leading>
                  New workspace
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu>
          </Sidebar.MenuItem>
        </Sidebar.Menu>
      </Sidebar.Header>
      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.GroupLabel>Navigate</Sidebar.GroupLabel>
          <Sidebar.GroupAction aria-label="New project">
            <Plus size={16} />
          </Sidebar.GroupAction>
          <Sidebar.GroupContent>
            <Sidebar.Menu>
              <Sidebar.MenuItem>
                <Sidebar.MenuButton
                  as="a"
                  href="#overview"
                  current
                  tooltip="Overview"
                >
                  <Home size={16} />
                  <span>Overview</span>
                </Sidebar.MenuButton>
              </Sidebar.MenuItem>
              <Sidebar.MenuItem defaultOpen>
                <Sidebar.MenuButton tooltip="Projects">
                  <Folder size={16} />
                  <span>Projects</span>
                </Sidebar.MenuButton>
                <Sidebar.MenuSub>
                  <Sidebar.MenuSubItem>
                    <Sidebar.MenuSubButton as="a" href="#active">
                      Active
                    </Sidebar.MenuSubButton>
                  </Sidebar.MenuSubItem>
                  <Sidebar.MenuSubItem>
                    <Sidebar.MenuSubButton as="a" href="#archived">
                      Archived
                    </Sidebar.MenuSubButton>
                  </Sidebar.MenuSubItem>
                </Sidebar.MenuSub>
              </Sidebar.MenuItem>
              <Sidebar.MenuItem>
                <Sidebar.MenuButton as="a" href="#team" tooltip="Team">
                  <Users size={16} />
                  <span>Team</span>
                </Sidebar.MenuButton>
                <Sidebar.MenuBadge>8</Sidebar.MenuBadge>
              </Sidebar.MenuItem>
              <Sidebar.MenuItem>
                <Sidebar.MenuButton as="a" href="#activity" tooltip="Activity">
                  <Bell size={16} />
                  <span>Activity</span>
                </Sidebar.MenuButton>
              </Sidebar.MenuItem>
            </Sidebar.Menu>
          </Sidebar.GroupContent>
        </Sidebar.Group>
        <Sidebar.Group>
          <Sidebar.GroupContent>
            <Sidebar.Menu>
              <Sidebar.MenuItem>
                <Sidebar.MenuButton as="a" href="#settings" tooltip="Settings">
                  <Settings size={16} />
                  <span>Settings</span>
                </Sidebar.MenuButton>
              </Sidebar.MenuItem>
            </Sidebar.Menu>
          </Sidebar.GroupContent>
        </Sidebar.Group>
      </Sidebar.Content>
      <Sidebar.Footer>
        <Sidebar.Menu>
          <Sidebar.MenuItem>
            <DropdownMenu placement="top-start">
              <DropdownMenu.Trigger>
                <Sidebar.MenuButton tooltip="Maya Chen">
                  <User size={16} />
                  <span>Maya Chen</span>
                </Sidebar.MenuButton>
              </DropdownMenu.Trigger>
              <DropdownMenu.Content aria-label="Account menu">
                <DropdownMenu.Section>
                  <DropdownMenu.SectionTitle>
                    maya@velune.dev
                  </DropdownMenu.SectionTitle>
                  <DropdownMenu.Item value="profile">Profile</DropdownMenu.Item>
                  <DropdownMenu.Item value="preferences">
                    Preferences
                  </DropdownMenu.Item>
                </DropdownMenu.Section>
                <DropdownMenu.Separator />
                <DropdownMenu.Item value="sign-out" tone="danger">
                  <DropdownMenu.Item.Leading>
                    <LogOut size={15} />
                  </DropdownMenu.Item.Leading>
                  Sign out
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu>
          </Sidebar.MenuItem>
        </Sidebar.Menu>
      </Sidebar.Footer>
    </Sidebar>
  );
}
