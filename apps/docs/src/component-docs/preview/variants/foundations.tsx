import { type ReactNode } from "react";
import { Check } from "lucide-react";
import {
  Box,
  Icon,
  Kbd,
  Text,
} from "velune/react";
import type { ComponentEntry } from "../../component-data";

export function getFoundationsExampleVariant({
  entry,
  exampleId,
}: {
  entry: ComponentEntry;
  exampleId: string;
}): ReactNode | null {
  const key = `${entry.slug}:${exampleId}`;

  switch (key) {
    case "icon:labeled":
      return (
        <Icon label="Completed">
          <Check />
        </Icon>
      );
    case "kbd:shortcut":
      return (
        <Text size="sm">
          Open search <Kbd>Ctrl K</Kbd>
        </Text>
      );
    case "text:tones":
      return (
        <Box className="grid gap-gs-2">
          <Text tone="default">Default</Text>
          <Text tone="muted">Muted</Text>
          <Text tone="accent">Accent</Text>
          <Text tone="success">Success</Text>
          <Text tone="warning">Warning</Text>
          <Text tone="error">Error</Text>
        </Box>
      );
    case "text:hierarchy":
      return (
        <Box className="grid gap-gs-2">
          <Text as="h2" size="2xl" weight="medium">
            Heading
          </Text>
          <Text as="p">Readable body copy.</Text>
          <Text as="p" size="sm" tone="muted">
            Supporting information.
          </Text>
        </Box>
      );
    default:
      return null;
  }
}
