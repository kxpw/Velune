import { type CSSProperties } from "react";
import { Box, Flex, Text } from "velune/react";
import {
  type GeneratedTheme,
  type PlaygroundConfig,
} from "./playground-config";
import { ThemePreviewScenarios } from "./ThemePreviewScenarios";

export function ThemePreview({
  config,
  generatedTheme,
  previewStyle,
}: {
  config: PlaygroundConfig;
  generatedTheme: GeneratedTheme | null;
  previewStyle: CSSProperties | undefined;
}) {
  return (
    <Box
      as="section"
      aria-label="Theme preview"
      data-testid="theme-playground-preview"
      style={previewStyle}
      className="order-1 flex min-h-[72dvh] min-w-gs-0 flex-col overflow-hidden bg-gs-canvas font-gs-sans text-gs-text md:order-2 md:min-h-gs-0 md:h-full md:border-l md:border-gs-border-default"
    >
      <Flex
        align="center"
        justify="between"
        gap="3"
        className="min-h-gs-12 border-b border-gs-border-default bg-gs-surface px-gs-3 sm:px-gs-5"
      >
        <Text size="xs" weight="medium">
          Preview
        </Text>
        <Text size="2xs" family="mono" tone="muted">
          {config.brandColor.toUpperCase()}
        </Text>
      </Flex>

      <Box className="flex-1 p-gs-3 sm:p-gs-5 md:min-h-gs-0 md:overflow-auto xl:p-gs-6">
        <ThemePreviewScenarios />
      </Box>

      {generatedTheme ? (
        <Box className="border-t border-gs-border-default bg-gs-surface px-gs-3 py-gs-3 sm:px-gs-5">
          <Flex align="center" gap="4">
            <Text
              size="2xs"
              family="mono"
              tone="muted"
              className="hidden shrink-0 sm:block"
            >
              BRAND RAMP
            </Text>
            <Flex
              className="min-w-gs-0 flex-1 gap-px"
              aria-label="Generated brand color scale"
            >
              {Object.entries(generatedTheme.scale).map(([stop, value]) => (
                <Box
                  key={stop}
                  title={`Brand ${stop}: ${value}`}
                  className="h-gs-5 min-w-gs-0 flex-1 first:rounded-l-gs-xs last:rounded-r-gs-xs"
                  style={{ background: value }}
                />
              ))}
            </Flex>
            <Text
              size="2xs"
              family="mono"
              className="hidden shrink-0 uppercase sm:block"
            >
              {config.brandColor}
            </Text>
          </Flex>
        </Box>
      ) : (
        <Box className="border-t border-gs-border-default bg-gs-surface px-gs-4 py-gs-3">
          <Text size="sm" tone="muted">
            Enter a valid brand color to generate a theme.
          </Text>
        </Box>
      )}
    </Box>
  );
}
