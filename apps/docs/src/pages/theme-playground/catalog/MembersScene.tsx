import { useMemo, useState } from "react";
import { Filter, MoreHorizontal, Search } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Checkbox,
  DatePicker,
  DateRangePicker,
  DropdownMenu,
  Flex,
  Grid,
  Input,
  Pagination,
  Select,
  Separator,
  Sheet,
  Stack,
  Table,
  Tag,
  Text,
} from "velune/react";
import { Scene, type SceneOverlayProps } from "./Scene";

const MEMBER_ROWS = [
  {
    id: "1",
    name: "Ada Lovelace",
    role: "Admin",
    status: "Active",
    initials: "AL",
  },
  {
    id: "2",
    name: "Grace Hopper",
    role: "Editor",
    status: "Review",
    initials: "GH",
  },
  {
    id: "3",
    name: "Alan Turing",
    role: "Viewer",
    status: "Active",
    initials: "AT",
  },
  {
    id: "4",
    name: "Katherine Johnson",
    role: "Editor",
    status: "Active",
    initials: "KJ",
  },
];

function statusTone(status: string): "success" | "warning" | "primary" {
  if (status === "Review") return "warning";
  if (status === "Active") return "success";
  return "primary";
}

export function MembersScene({
  overlayProps,
}: {
  overlayProps: SceneOverlayProps;
}) {
  const [page, setPage] = useState(1);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const memberColumns = useMemo(
    () => [
      {
        key: "name",
        title: "Member",
        dataIndex: "name",
        sortable: true,
        render: (_: unknown, record: (typeof MEMBER_ROWS)[number]) => (
          <Flex align="center" gap="2">
            <Avatar name={record.name} size="sm">
              {record.initials}
            </Avatar>
            <Text size="sm" weight="medium">
              {record.name}
            </Text>
          </Flex>
        ),
      },
      { key: "role", title: "Role", dataIndex: "role" },
      {
        key: "status",
        title: "Status",
        dataIndex: "status",
        render: (value: unknown) => (
          <Tag tone={statusTone(String(value))} size="sm">
            {String(value)}
          </Tag>
        ),
      },
      {
        key: "actions",
        title: "",
        render: () => (
          <DropdownMenu portal={false}>
            <DropdownMenu.Trigger>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label="Member actions"
              >
                <Button.Leading>
                  <MoreHorizontal size={16} />
                </Button.Leading>
              </Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content aria-label="Member actions">
              <DropdownMenu.Item value="edit">Edit role</DropdownMenu.Item>
              <DropdownMenu.Item value="resend">Resend invite</DropdownMenu.Item>
              <DropdownMenu.Item value="remove" tone="danger">
                Remove
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu>
        ),
      },
    ],
    [],
  );

  return (
    <Scene
      id="members"
      title="Members directory"
      description="Searchable Select with NoMatches, DateRangePicker, selectable Table, Pagination.hideOnSinglePage, and Checkbox.Group filters in a Sheet."
    >
      <Box className="border-b border-gs-border-default px-gs-4 py-gs-3">
        <Flex align="center" justify="between" gap="3" wrap>
          <Box>
            <Text as="h3" size="md" weight="medium">
              Workspace members
            </Text>
            <Text size="sm" tone="muted" className="mt-gs-1">
              24 people · 3 invites pending
            </Text>
          </Box>
          <Flex gap="2" wrap>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setDrawerOpen(true)}
            >
              <Button.Leading>
                <Filter size={15} />
              </Button.Leading>
              Filters
            </Button>
            <Button type="button" size="sm">
              Invite member
            </Button>
          </Flex>
        </Flex>
        <Grid columns={{ base: 1, sm: 3 }} gap="3" className="mt-gs-4">
          <Input placeholder="Search members" fullWidth clearable>
            <Input.Label>Search</Input.Label>
            <Input.Prefix>
              <Search size={15} aria-hidden="true" />
            </Input.Prefix>
          </Input>
          <Select
            defaultValue="all"
            searchable
            fullWidth
            portal={false}
          >
            <Select.Label>Role</Select.Label>
            <Select.Trigger placeholder="Filter by role" />
            <Select.NoMatches>No matching role.</Select.NoMatches>
            <Select.Content>
              <Select.Item value="all">All roles</Select.Item>
              <Select.Item value="admin">Admin</Select.Item>
              <Select.Item value="editor">Editor</Select.Item>
              <Select.Item value="viewer">Viewer</Select.Item>
            </Select.Content>
          </Select>
          <DateRangePicker
            defaultValue={{ start: "2026-07-01", end: "2026-07-24" }}
            clearable
          >
            <DateRangePicker.Label>Joined</DateRangePicker.Label>
          </DateRangePicker>
        </Grid>
      </Box>
      <Box className="px-gs-2 py-gs-2 sm:px-gs-4">
        <Table
          columns={memberColumns}
          dataSource={MEMBER_ROWS}
          rowKey="id"
          selectable
          size="sm"
        >
          <Table.Caption>Workspace members</Table.Caption>
        </Table>
      </Box>
      <Flex
        align="center"
        justify="between"
        gap="3"
        wrap
        className="border-t border-gs-border-default px-gs-4 py-gs-3"
      >
        <Text size="sm" tone="muted">
          Showing {(page - 1) * 10 + 1}–{Math.min(page * 10, 120)} of 120
        </Text>
        <Pagination
          page={page}
          total={120}
          pageSize={10}
          onValueChange={setPage}
          hideOnSinglePage
        />
      </Flex>

      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen} {...overlayProps}>
        <Sheet.Content>
          <Sheet.Header>
            <Sheet.Title>Member filters</Sheet.Title>
            <Sheet.Description>
              Narrow who appears in the directory.
            </Sheet.Description>
          </Sheet.Header>
          <Sheet.Body>
            <Stack gap="5">
              <Checkbox.Group
                name="status"
                defaultValue={["active", "pending"]}
                orientation="vertical"
              >
                <Checkbox.Group.Label>Status</Checkbox.Group.Label>
                <Checkbox.Group.Description>
                  Choose which membership states to include.
                </Checkbox.Group.Description>
                <Checkbox value="active">Active members</Checkbox>
                <Checkbox value="pending">Pending invites</Checkbox>
                <Checkbox value="suspended">Suspended</Checkbox>
              </Checkbox.Group>
              <Separator />
              <DatePicker
                defaultValue="2026-01-01"
                locale="en-US"
                formatOptions={{ dateStyle: "medium" }}
              >
                <DatePicker.Label>Joined after</DatePicker.Label>
              </DatePicker>
              <Button type="button" tone="danger" variant="ghost" size="sm">
                Clear filters
              </Button>
            </Stack>
          </Sheet.Body>
        </Sheet.Content>
      </Sheet>
    </Scene>
  );
}
