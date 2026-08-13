import { Card, Box, Tag, Text } from "velune/react";
import type {
  ComponentCategory,
  ComponentEntry,
} from "../component-data";
import { ExampleVariantPreview } from "./ExampleVariantPreview";
import { getDataDisplayPreview } from "./data-display-previews";
import { getFeedbackPreview } from "./feedback-previews";
import { getFoundationsPreview } from "./foundations-previews";
import { getInputsPreview } from "./inputs-previews";
import { getLayoutPreview } from "./layout-previews";
import { getNavigationPreview } from "./navigation-previews";
import { getOverlaysPreview } from "./overlays-previews";

type PreviewResolver = (entry: ComponentEntry) => React.ReactNode | null;

const previewByCategory: Record<ComponentCategory, PreviewResolver> = {
  Foundations: getFoundationsPreview,
  Inputs: getInputsPreview,
  Navigation: getNavigationPreview,
  Feedback: getFeedbackPreview,
  Overlays: getOverlaysPreview,
  "Data display": getDataDisplayPreview,
  Layout: getLayoutPreview,
};

export function ComponentPreview({
  entry,
  exampleId,
}: {
  entry: ComponentEntry;
  exampleId?: string;
}) {
  if (exampleId) {
    return (
      <ExampleVariantPreview
        entry={entry}
        exampleId={exampleId}
        fallback={
          <Text size="sm" tone="error">
            Missing preview for {entry.slug}:{exampleId}
          </Text>
        }
      />
    );
  }

  const preview = previewByCategory[entry.category](entry);
  if (preview !== null) return preview;

  return (
    <Card variant="filled" className="max-w-lg">
      <Card.Header>
        <Card.Title>{entry.name} composition</Card.Title>
        <Card.Description>{entry.description}</Card.Description>
      </Card.Header>
      <Card.Body>
        <Box className="flex items-center gap-gs-3">
          <Tag tone="success">Available</Tag>
          <Text size="sm" tone="muted">
            Theme-aware, accessible, and typed.
          </Text>
        </Box>
      </Card.Body>
    </Card>
  );
}
