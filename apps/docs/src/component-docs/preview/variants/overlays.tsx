import { type ReactNode } from "react";
import {
  Button,
  Popover,
  Text,
  Tooltip,
} from "velune/react";
import type { ComponentEntry } from "../../component-data";
import {
  DialogPreview,
} from "../demos";

export function getOverlaysExampleVariant({
  entry,
  exampleId,
}: {
  entry: ComponentEntry;
  exampleId: string;
}): ReactNode | null {
  const key = `${entry.slug}:${exampleId}`;

  switch (key) {
    case "sheet:placements":
      return (
        <DialogPreview
          kind="sheet"
          placement="left"
          title="Navigation"
          showBody={false}
        />
      );
    case "sheet:default":
      return <DialogPreview kind="sheet" />;
    case "dialog:sizes":
      return <DialogPreview kind="dialog" size="lg" title="Workspace settings" />;
    case "dialog:default":
      return <DialogPreview kind="dialog" />;
    case "popover:placements":
      return (
        <Popover placement="right">
          <Popover.Trigger>
            <Button variant="ghost">More</Button>
          </Popover.Trigger>
          <Popover.Content>
            <Text size="sm">Project actions</Text>
          </Popover.Content>
        </Popover>
      );
    case "popover:default":
      return (
        <Popover>
          <Popover.Trigger>
            <Button variant="secondary">Share</Button>
          </Popover.Trigger>
          <Popover.Content>
            <Text>Anyone with the link can view.</Text>
          </Popover.Content>
        </Popover>
      );
    case "tooltip:click":
      return (
        <Tooltip trigger="click">
          <Tooltip.Trigger>
            <Button>Click toggle</Button>
          </Tooltip.Trigger>
          <Tooltip.Content>Pinned until dismissed</Tooltip.Content>
        </Tooltip>
      );
    case "tooltip:hover":
      return (
        <Tooltip>
          <Tooltip.Trigger>
            <Button variant="secondary">Hover me</Button>
          </Tooltip.Trigger>
          <Tooltip.Content>Copy to clipboard</Tooltip.Content>
        </Tooltip>
      );
    default:
      return null;
  }
}
