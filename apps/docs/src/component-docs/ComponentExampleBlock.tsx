import { lazy, Suspense, useState } from "react";
import { Code2, Eye } from "lucide-react";
import { Box, Flex, Spinner, Tabs, Text } from "velune/react";
import { CopyButton } from "../shared/CodePanel";
import { SyntaxHighlighter } from "../shared/SyntaxHighlighter";
import type { ComponentEntry } from "./component-data";
import type { ComponentExample } from "./examples";

const LazyComponentPreview = lazy(() =>
  import("./preview").then(({ ComponentPreview }) => ({
    default: ComponentPreview,
  })),
);

export function ComponentExampleBlock({
  entry,
  example,
}: {
  entry: ComponentEntry;
  example: ComponentExample;
}) {
  const [view, setView] = useState<"preview" | "code">("preview");

  return (
    <Box
      as="section"
      id={example.id}
      className="mb-gs-12 scroll-mt-36 last:mb-gs-0"
      aria-labelledby={`${example.id}-title`}
    >
      <Box className="mb-gs-4">
        <Text as="h3" id={`${example.id}-title`} size="md" weight="medium">
          {example.title}
        </Text>
        <Text as="p" size="sm" tone="muted" className="mt-gs-1 leading-6">
          {example.description}
        </Text>
      </Box>
      <Tabs
        value={view}
        onValueChange={(value) => setView(value === "code" ? "code" : "preview")}
        className="gap-gs-0 overflow-hidden rounded-gs-sm border border-gs-border-default"
      >
        <Flex
          align="center"
          justify="between"
          gap="3"
          className="h-gs-12 border-b border-gs-border-default bg-gs-surface-raised px-gs-2"
        >
          <Tabs.List aria-label="Example content">
            <Tabs.Trigger value="preview">
              <Eye size={14} aria-hidden="true" />
              Preview
            </Tabs.Trigger>
            <Tabs.Trigger value="code">
              <Code2 size={14} aria-hidden="true" />
              Code
            </Tabs.Trigger>
          </Tabs.List>
          {view === "code" ? (
            <CopyButton
              value={example.code}
              label={`Copy ${example.title} code`}
              copiedLabel={`${example.title} code copied`}
            />
          ) : null}
        </Flex>
        <Tabs.Content
          value="preview"
          data-testid="component-preview"
          aria-label={`${example.title} preview`}
          className="docs-specimen-surface flex min-h-60 items-center justify-center overflow-auto !p-gs-5 sm:min-h-75 sm:!p-[clamp(var(--space-5),5vw,var(--space-12))]"
        >
          <Suspense fallback={<Spinner aria-label="Loading preview" />}>
            <LazyComponentPreview entry={entry} exampleId={example.id} />
          </Suspense>
        </Tabs.Content>
        <Tabs.Content value="code" className="!py-gs-0">
          <SyntaxHighlighter
            code={example.code}
            className="max-h-60 overflow-auto !rounded-gs-none !border-0 p-gs-4"
          />
        </Tabs.Content>
      </Tabs>
    </Box>
  );
}
