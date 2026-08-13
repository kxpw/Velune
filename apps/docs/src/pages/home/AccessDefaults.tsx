import { MoreHorizontal } from "lucide-react";
import { Box, Button, Flex, Select, Switch, Tag, Text } from "velune/react";

export function AccessDefaults() {
  return (
    <Box className="hidden border-l border-gs-border-default bg-gs-surface p-gs-5 xl:block">
      <Flex align="center" justify="between" gap="3">
        <Text size="sm" weight="medium">
          Access defaults
        </Text>
        <Button variant="ghost" size="sm" aria-label="More access options">
          <Button.Leading>
            <MoreHorizontal size={16} aria-hidden="true" />
          </Button.Leading>
        </Button>
      </Flex>
      <Box className="mt-gs-5 grid gap-gs-5">
        <Select defaultValue="viewer" fullWidth>
          <Select.Label>New member role</Select.Label>
          <Select.Trigger />
          <Select.Content>
            <Select.Item value="viewer">Viewer</Select.Item>
            <Select.Item value="editor">Editor</Select.Item>
          </Select.Content>
        </Select>
        <Switch defaultChecked>Email invitations</Switch>
        <Switch defaultChecked>Require two-factor auth</Switch>
      </Box>
      <Box className="mt-gs-6 border-t border-gs-border-default pt-gs-5">
        <Text size="2xs" family="mono" tone="muted">
          POLICY STATUS
        </Text>
        <Flex align="center" gap="2" className="mt-gs-3">
          <Tag tone="success">Enforced</Tag>
          <Text size="xs" tone="muted">
            Updated today
          </Text>
        </Flex>
      </Box>
    </Box>
  );
}
