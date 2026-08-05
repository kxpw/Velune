import { MoreHorizontal, Plus } from "lucide-react";
import { Avatar, Box, Button, Flex, Tabs, Tag, Text } from "velune/react";

const members = [
  { name: "Maya Chen", email: "maya@northstar.dev", role: "Owner" },
  { name: "Iris Bell", email: "iris@northstar.dev", role: "Editor" },
  { name: "Noah Hart", email: "noah@northstar.dev", role: "Viewer" },
];

export function MembersPanel() {
  return (
    <Box className="min-w-gs-0 p-gs-4 sm:p-gs-6 lg:p-gs-8">
      <Flex align="start" justify="between" gap="4" wrap>
        <Box>
          <Text as="p" size="2xs" family="mono" tone="muted">
            WORKSPACE / MEMBERS
          </Text>
          <Text as="h2" size="xl" weight="medium" className="mt-gs-2 text-balance">
            People and access
          </Text>
          <Text as="p" size="sm" tone="muted" className="mt-gs-1 text-pretty">
            Manage roles across the Northstar workspace.
          </Text>
        </Box>
        <Button size="sm">
          <Button.Leading>
            <Plus size={15} aria-hidden="true" />
          </Button.Leading>
          Invite member
        </Button>
      </Flex>

      <Tabs defaultValue="active" variant="underline" className="mt-gs-6">
        <Tabs.List aria-label="Member status">
          <Tabs.Trigger value="active">Active</Tabs.Trigger>
          <Tabs.Trigger value="pending">Pending</Tabs.Trigger>
          <Tabs.Trigger value="groups">Groups</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="active" className="!py-gs-0">
          <Box className="mt-gs-4 divide-y divide-gs-border-default border-y border-gs-border-default">
            {members.map((member, index) =>
              index === 0 ? (
                <MemberRow key={member.email} {...member} />
              ) : (
                <Box key={member.email} className="hidden sm:block">
                  <MemberRow {...member} />
                </Box>
              ),
            )}
          </Box>
        </Tabs.Content>
        <Tabs.Content value="pending" className="!py-gs-0">
          <Box className="mt-gs-4 py-gs-10 text-center">
            <Text size="sm" tone="muted">
              No pending invitations
            </Text>
          </Box>
        </Tabs.Content>
        <Tabs.Content value="groups" className="!py-gs-0">
          <Box className="mt-gs-4 py-gs-10 text-center">
            <Text size="sm" tone="muted">
              3 workspace groups
            </Text>
          </Box>
        </Tabs.Content>
      </Tabs>
    </Box>
  );
}

function MemberRow({ name, email, role }: (typeof members)[number]) {
  return (
    <Flex align="center" gap="3" className="py-gs-3">
      <Avatar name={name} size="sm" />
      <Box className="min-w-gs-0 flex-1">
        <Text size="sm" weight="medium" truncate>
          {name}
        </Text>
        <Text as="p" size="xs" tone="muted" truncate>
          {email}
        </Text>
      </Box>
      <Tag size="sm">{role}</Tag>
      <Button variant="ghost" size="sm" aria-label={`More options for ${name}`}>
        <Button.Leading>
          <MoreHorizontal size={16} aria-hidden="true" />
        </Button.Leading>
      </Button>
    </Flex>
  );
}
