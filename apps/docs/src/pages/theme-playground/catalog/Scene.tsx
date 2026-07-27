import { type CSSProperties, type ReactNode } from "react";
import { Box, Text } from "velune/react";
import { type PlaygroundMode } from "../playground-config";

export function Scene({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Box
      as="section"
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-gs-4"
    >
      <Box className="mb-gs-3">
        <Text
          as="h2"
          id={`${id}-heading`}
          size="lg"
          weight="medium"
          className="tracking-tight"
        >
          {title}
        </Text>
        <Text as="p" size="sm" tone="muted" className="mt-gs-1 max-w-prose">
          {description}
        </Text>
      </Box>
      <Box className="overflow-hidden rounded-gs-sm border border-gs-border-default bg-gs-surface">
        {children}
      </Box>
    </Box>
  );
}

export function overlayThemeProps(
  mode: PlaygroundMode,
  previewStyle?: CSSProperties,
) {
  return {
    "data-theme": mode === "dark" ? ("dark" as const) : ("light" as const),
    "data-high-contrast":
      mode === "highContrast" ? ("true" as const) : undefined,
    style: previewStyle,
  };
}

export type SceneOverlayProps = ReturnType<typeof overlayThemeProps>;
