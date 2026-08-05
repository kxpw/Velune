import { Check } from "lucide-react";
import { Box, Icon, Kbd, Text } from "velune/react";
import type { ComponentEntry } from "../component-data";

export function getFoundationsPreview(entry: ComponentEntry): React.ReactNode | null {
  switch (entry.slug) {
    case "icon":
      return (
        <Icon label="Completed">
          <Check />
        </Icon>
      );
    case "kbd":
      return (
        <Text size="sm">
          Open search <Kbd>Ctrl K</Kbd>
        </Text>
      );
    case "text":
      return (
        <Box className="grid gap-gs-2">
          <Text as="h3" size="2xl" weight="medium">
            A clear visual hierarchy
          </Text>
          <Text>
            Body text stays calm and readable across dense product surfaces.
          </Text>
          <Text size="sm" tone="muted">
            Supporting information uses a quieter tone.
          </Text>
        </Box>
      );
    default:
      return null;
  }
}
