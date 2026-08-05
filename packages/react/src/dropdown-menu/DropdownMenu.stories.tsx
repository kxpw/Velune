import type { CSSProperties } from "react";
import { useState } from "react";
import {
  Copy,
  Edit3,
  MoreHorizontal,
  Settings,
  Trash2,
  User,
} from "lucide-react";
import { Button } from "../button";
import { Text } from "../text";
import { DropdownMenu } from "./DropdownMenu";

const meta = {
  title: "React/DropdownMenu",
  component: DropdownMenu,
  parameters: { layout: "centered" },
};

export default meta;

const stageStyle: CSSProperties = {
  display: "grid",
  minWidth: 320,
  minHeight: 280,
  placeItems: "start center",
  padding: "var(--space-8)",
};

const linkTriggerStyle: CSSProperties = {
  display: "inline-flex",
  minBlockSize: "var(--space-11)",
  alignItems: "center",
  paddingInline: "var(--space-4)",
  border: "var(--control-border-width) solid var(--color-border-default)",
  borderRadius: "var(--radius-sm)",
  background: "var(--button-bg-secondary)",
  color: "var(--color-text-primary)",
  fontSize: "var(--font-size-sm)",
  fontWeight: "var(--font-weight-medium)",
  textDecoration: "none",
};

export const Default = {
  render: () => (
    <div style={stageStyle}>
      <DropdownMenu>
        <DropdownMenu.Trigger>
          <Button variant="secondary">
            Actions
            <Button.Trailing>
              <MoreHorizontal />
            </Button.Trailing>
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Project actions">
          <DropdownMenu.Item value="edit">
            <DropdownMenu.Item.Leading>
              <Edit3 />
            </DropdownMenu.Item.Leading>
            Edit project
            <DropdownMenu.Item.Trailing>⌘E</DropdownMenu.Item.Trailing>
          </DropdownMenu.Item>
          <DropdownMenu.Item value="duplicate">
            <DropdownMenu.Item.Leading>
              <Copy />
            </DropdownMenu.Item.Leading>
            Duplicate
          </DropdownMenu.Item>
          <DropdownMenu.Item value="settings">
            <DropdownMenu.Item.Leading>
              <Settings />
            </DropdownMenu.Item.Leading>
            Settings
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item value="delete" tone="danger">
            <DropdownMenu.Item.Leading>
              <Trash2 />
            </DropdownMenu.Item.Leading>
            Delete project
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    </div>
  ),
};

export const Sections = {
  render: () => (
    <div style={stageStyle}>
      <DropdownMenu defaultOpen>
        <DropdownMenu.Trigger>
          <Button variant="secondary">Account</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Account menu">
          <DropdownMenu.Section>
            <DropdownMenu.SectionTitle>Workspace</DropdownMenu.SectionTitle>
            <DropdownMenu.Item value="profile">
              <DropdownMenu.Item.Leading>
                <User />
              </DropdownMenu.Item.Leading>
              Profile
              <DropdownMenu.Item.Description>
                Manage your public identity
              </DropdownMenu.Item.Description>
            </DropdownMenu.Item>
          </DropdownMenu.Section>
          <DropdownMenu.Separator />
          <DropdownMenu.Section>
            <DropdownMenu.SectionTitle>Session</DropdownMenu.SectionTitle>
            <DropdownMenu.Item value="sign-out">Sign out</DropdownMenu.Item>
          </DropdownMenu.Section>
        </DropdownMenu.Content>
      </DropdownMenu>
    </div>
  ),
};

export const DisabledTriggers = {
  render: () => (
    <div style={{ ...stageStyle, gap: "var(--space-4)" }}>
      <DropdownMenu disabled>
        <DropdownMenu.Trigger>
          <Button variant="secondary">Disabled button</Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Disabled button menu">
          <DropdownMenu.Item value="profile">Profile</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
      <DropdownMenu disabled>
        <DropdownMenu.Trigger>
          <a href="#settings" style={linkTriggerStyle}>
            Disabled link
          </a>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content aria-label="Disabled link menu">
          <DropdownMenu.Item value="settings">Settings</DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
    </div>
  ),
};

export const MultipleSelection = {
  render: function MultipleSelectionStory() {
    const [selected, setSelected] = useState<Set<string | number>>(
      new Set(["name", "status"]),
    );
    return (
      <div style={stageStyle}>
        <DropdownMenu>
          <DropdownMenu.Trigger>
            <Button variant="secondary">Visible columns</Button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content
            aria-label="Visible columns"
            selectionMode="multiple"
            selectedKeys={selected}
            onSelectionChange={(keys) => {
              if (keys !== "all") setSelected(new Set(keys));
            }}
          >
            <DropdownMenu.Item value="name">Name</DropdownMenu.Item>
            <DropdownMenu.Item value="owner">Owner</DropdownMenu.Item>
            <DropdownMenu.Item value="status">Status</DropdownMenu.Item>
            <DropdownMenu.Item value="updated">Last updated</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu>
        <Text size="xs" tone="muted">
          {selected.size} columns visible
        </Text>
      </div>
    );
  },
};
