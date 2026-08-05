import { Code2 } from "lucide-react";
import { Box, Button, Flex, Text } from "velune/react";
import { type PlaygroundConfig } from "./playground-config";
import {
  AccessibilityTargetControls,
  BrandColorControls,
  PaletteFoundationControls,
  ShapeAndTypeControls,
} from "./ThemeControlGroups";

export function ThemeControls({
  config,
  updateConfig,
  canExport,
  onExport,
}: {
  config: PlaygroundConfig;
  updateConfig: (patch: Partial<PlaygroundConfig>) => void;
  canExport: boolean;
  onExport: () => void;
}) {
  return (
    <Box
      as="aside"
      aria-label="Theme controls"
      className="theme-recipe-controls order-2 min-w-gs-0 bg-gs-surface px-gs-4 sm:px-gs-5 md:order-1 md:h-full"
    >
      <Flex
        align="start"
        justify="between"
        gap="3"
        className="theme-recipe-header hidden border-b border-gs-border-default py-gs-5 md:flex"
      >
        <Text as="h1" size="md" weight="medium" className="min-w-gs-0">
          Theme Studio
        </Text>
        <Button
          type="button"
          size="sm"
          disabled={!canExport}
          onClick={onExport}
          className="theme-recipe-export shrink-0"
        >
          <Button.Leading>
            <Code2 size={15} aria-hidden="true" />
          </Button.Leading>
          Export
        </Button>
      </Flex>

      <BrandColorControls
        brandColor={config.brandColor}
        updateConfig={updateConfig}
      />
      <PaletteFoundationControls
        mood={config.mood}
        base={config.base}
        updateConfig={updateConfig}
      />
      <ShapeAndTypeControls
        radius={config.radius}
        font={config.font}
        updateConfig={updateConfig}
      />
      <AccessibilityTargetControls
        contrastRatio={config.contrastRatio}
        updateConfig={updateConfig}
      />
    </Box>
  );
}
