import { Bell, Gauge } from "lucide-react";
import { Avatar, Box, Button, Flex, Text, Tooltip } from "velune/react";
import { AccessDefaults } from "./AccessDefaults";
import { MembersPanel } from "./MembersPanel";
import { ProductSidebar } from "./ProductSidebar";

export function ProductCanvas() {
  return (
    <Box className="overflow-hidden border border-gs-border-default bg-gs-surface-raised shadow-gs-2">
      <Flex
        as="header"
        align="center"
        justify="between"
        gap="3"
        className="min-h-gs-12 border-b border-gs-border-default px-gs-3 sm:px-gs-4"
      >
        <Flex align="center" gap="3" className="min-w-gs-0">
          <Box className="grid size-gs-7 shrink-0 place-items-center rounded-gs-xs bg-gs-primary text-gs-on-primary">
            <Gauge size={15} aria-hidden="true" />
          </Box>
          <Box className="min-w-gs-0">
            <Text size="sm" weight="medium" truncate>
              Northstar
            </Text>
            <Text as="p" size="2xs" tone="muted" truncate>
              Workspace administration
            </Text>
          </Box>
        </Flex>
        <Flex align="center" gap="1">
          <Tooltip>
            <Tooltip.Trigger>
              <Button variant="ghost" size="sm" aria-label="Notifications">
                <Button.Leading>
                  <Bell size={16} aria-hidden="true" />
                </Button.Leading>
              </Button>
            </Tooltip.Trigger>
            <Tooltip.Content>Notifications</Tooltip.Content>
          </Tooltip>
          <Avatar name="Maya Chen" size="sm" />
        </Flex>
      </Flex>

      <Box className="grid min-h-[320px] md:min-h-[390px] md:grid-cols-[210px_minmax(0,1fr)] xl:grid-cols-[210px_minmax(0,1fr)_240px]">
        <ProductSidebar />
        <MembersPanel />
        <AccessDefaults />
      </Box>
    </Box>
  );
}
