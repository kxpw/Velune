import { Box } from "velune/react";
import type { ComponentEntry } from "./component-data";
import { ComponentExampleBlock } from "./ComponentExampleBlock";
import { ComponentSectionHeading } from "./ComponentSectionHeading";
import type { ComponentExample } from "./examples";

export function ComponentExamplesSection({
  entry,
  examples,
}: {
  entry: ComponentEntry;
  examples: ComponentExample[];
}) {
  return (
    <Box as="section" id="examples" className="mb-gs-12 scroll-mt-36">
      <ComponentSectionHeading
        title="Examples"
        description="Documented patterns with interactive previews and corresponding source."
      />
      {examples.map((example) => (
        <ComponentExampleBlock
          key={example.id}
          entry={entry}
          example={example}
        />
      ))}
    </Box>
  );
}
