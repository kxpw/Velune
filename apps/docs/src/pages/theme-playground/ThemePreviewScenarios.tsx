import { Box, Text } from "velune/react";
import { DataDisplayCard, InputsCard } from "./ThemePreviewFormData";
import {
  ProgressCard,
  TabsCard,
  TooltipCard,
} from "./ThemePreviewPatterns";

export function ThemePreviewScenarios() {
  return (
    <>
      <Text as="h2" size="xl" weight="medium">
        Component preview
      </Text>
      <Text as="p" size="sm" tone="muted" className="mt-gs-1 max-w-prose">
        Product patterns rendered with the current theme.
      </Text>
      <Box
        display="grid"
        className="mt-gs-5 items-start gap-gs-4 md:grid-cols-2 xl:grid-cols-3"
      >
        <InputsCard />
        <DataDisplayCard />
        <TooltipCard />
        <TabsCard />
        <ProgressCard />
      </Box>
    </>
  );
}
