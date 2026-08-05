import { Gauge, Search, Settings2, ShieldCheck, Users } from "lucide-react";
import { Alert, Box, Button, Input, Text } from "velune/react";

export function ProductSidebar() {
  return (
    <Box
      as="nav"
      aria-label="Product preview"
      className="hidden border-r border-gs-border-default bg-gs-surface p-gs-3 md:flex md:flex-col"
    >
      <Input size="sm" placeholder="Search" aria-label="Search workspace" fullWidth>
        <Input.Prefix>
          <Search size={14} aria-hidden="true" />
        </Input.Prefix>
      </Input>
      <Box className="mt-gs-4 grid gap-gs-1 [&_.gs-button-content]:w-full [&_.gs-button-content]:justify-start [&_.gs-button-label]:min-w-gs-0 [&_.gs-button-label]:flex-1 [&_.gs-button-label]:text-left">
        <Button variant="ghost" size="sm" fullWidth>
          <Button.Leading>
            <Gauge size={15} aria-hidden="true" />
          </Button.Leading>
          Overview
        </Button>
        <Button variant="secondary" size="sm" fullWidth>
          <Button.Leading>
            <Users size={15} aria-hidden="true" />
          </Button.Leading>
          Members
          <Button.Trailing className="!w-auto min-w-gs-5 justify-end">
            <Text as="span" size="xs" className="leading-none tabular-nums">
              8
            </Text>
          </Button.Trailing>
        </Button>
        <Button variant="ghost" size="sm" fullWidth>
          <Button.Leading>
            <ShieldCheck size={15} aria-hidden="true" />
          </Button.Leading>
          Access
        </Button>
        <Button variant="ghost" size="sm" fullWidth>
          <Button.Leading>
            <Settings2 size={15} aria-hidden="true" />
          </Button.Leading>
          Settings
        </Button>
      </Box>
      <Alert tone="info" className="mt-auto">
        <Alert.Description>Security review due Friday.</Alert.Description>
      </Alert>
    </Box>
  );
}
