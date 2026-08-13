import { Code2 } from "lucide-react";
import { Box, Flex } from "velune/react";
import { CopyButton } from "../shared/CodePanel";
import { InlineSyntaxHighlighter } from "../shared/SyntaxHighlighter";
import { ComponentSectionHeading } from "./ComponentSectionHeading";

export function ComponentDetailImportSection({ code }: { code: string }) {
  return (
    <Box as="section" id="installation" className="mb-gs-12 scroll-mt-36">
      <ComponentSectionHeading
        title="Import"
        description="Import from the dedicated component entry."
      />
      <Flex
        align="center"
        gap="3"
        className="min-h-gs-12 border-y border-gs-border-default bg-gs-surface-mist py-gs-2 pr-gs-2 pl-gs-4"
      >
        <Code2
          size={16}
          aria-hidden="true"
          className="flex-none text-gs-text-secondary"
        />
        <Box
          role="region"
          aria-label="Component import statement"
          tabIndex={0}
          className="min-w-gs-0 flex-1 overflow-x-auto"
        >
          <InlineSyntaxHighlighter
            code={code}
            className="whitespace-nowrap"
          />
        </Box>
        <CopyButton
          value={code}
          label="Copy import"
          copiedLabel="Import copied"
        />
      </Flex>
    </Box>
  );
}
