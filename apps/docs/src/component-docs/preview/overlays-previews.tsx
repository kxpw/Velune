import { Box, Button, Popover, Stack, Text, Tooltip } from "velune/react";
import type { ComponentEntry } from "../component-data";
import { DialogPreview } from "./demos";

export function getOverlaysPreview(entry: ComponentEntry): React.ReactNode | null {
  switch (entry.slug) {
    case "sheet":
    case "dialog":
      return <DialogPreview kind={entry.slug} />;
    case "popover":
      return (
        <Popover>
          <Popover.Trigger>
            <Button variant="secondary">Open popover</Button>
          </Popover.Trigger>
          <Popover.Content>
            <Stack gap="2">
              <Text weight="medium">Share project</Text>
              <Text tone="muted" size="sm">
                Anyone with the link can view this board.
              </Text>
              <Button size="sm">Copy link</Button>
            </Stack>
          </Popover.Content>
        </Popover>
      );
    case "tooltip":
      return (
        <Box className="flex flex-wrap gap-gs-4">
          <Tooltip>
            <Tooltip.Trigger>
              <Button variant="secondary">Hover me</Button>
            </Tooltip.Trigger>
            <Tooltip.Content>Copy to clipboard</Tooltip.Content>
          </Tooltip>
          <Tooltip trigger="click">
            <Tooltip.Trigger>
              <Button>Click toggle</Button>
            </Tooltip.Trigger>
            <Tooltip.Content>Pinned until clicked again</Tooltip.Content>
          </Tooltip>
        </Box>
      );
    default:
      return null;
  }
}
