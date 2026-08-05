import { Box } from "velune/react";
import type { ComponentApiReference } from "./api-reference";
import { ApiReference } from "./ApiReference";
import type { ComponentEntry } from "./component-data";
import { ComponentDetailHeader } from "./ComponentDetailHeader";
import { ComponentDetailImportSection } from "./ComponentDetailImportSection";
import {
  ComponentDetailDesktopToc,
  ComponentDetailMobileToc,
  createComponentDetailTocItems,
} from "./ComponentDetailToc";
import type { ComponentExample } from "./examples";
import { ComponentExamplesSection } from "./ComponentExamplesSection";

export function ComponentDetailContent({
  entry,
  code,
  examples,
  apiReference,
}: {
  entry: ComponentEntry;
  code: string;
  examples: ComponentExample[];
  apiReference: ComponentApiReference;
}) {
  const tocItems = createComponentDetailTocItems(examples, apiReference);

  return (
    <Box
      display="grid"
      className="gap-[clamp(var(--space-8),4vw,var(--space-12))] xl:grid-cols-[minmax(0,1fr)_200px]"
    >
      <Box as="article" className="min-w-gs-0">
        <ComponentDetailHeader entry={entry} />
        <ComponentDetailMobileToc items={tocItems} />
        <ComponentDetailImportSection code={code} />
        <ComponentExamplesSection entry={entry} examples={examples} />
        <ApiReference entry={entry} reference={apiReference} />
      </Box>
      <ComponentDetailDesktopToc items={tocItems} />
    </Box>
  );
}
