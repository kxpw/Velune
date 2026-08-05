import { Code2, Eye } from "lucide-react";
import { Box, Flex, Spinner, Tabs } from "velune/react";
import { useEffect, useState } from "react";
import { SyntaxHighlighter } from "../../shared/SyntaxHighlighter";
import { CopyButton } from "../../shared/CodePanel";
import {
  loadTemplateSource,
  type TemplateSourceName,
} from "./template-source-loader";

export function TemplateShowcase({
  sourceName,
  previewClassName,
  children,
}: {
  sourceName: TemplateSourceName;
  previewClassName: string;
  children: React.ReactNode;
}) {
  const [view, setView] = useState<"preview" | "code">("preview");
  const [code, setCode] = useState("");

  useEffect(() => {
    let active = true;

    if (view !== "code" || code) {
      return () => {
        active = false;
      };
    }

    void loadTemplateSource(sourceName).then((next) => {
      if (active) {
        setCode(next);
      }
    });

    return () => {
      active = false;
    };
  }, [code, sourceName, view]);

  return (
    <Tabs
      value={view}
      onValueChange={(value) => setView(value === "code" ? "code" : "preview")}
      className="min-w-gs-0 gap-gs-0 overflow-hidden rounded-gs-sm border border-gs-border-default bg-transparent"
    >
      <Flex
        align="center"
        justify="between"
        gap="3"
        className="h-gs-12 border-b border-gs-border-default px-gs-2"
      >
        <Tabs.List aria-label="Template view">
          <Tabs.Trigger value="preview">
            <Eye size={14} aria-hidden="true" />
            Preview
          </Tabs.Trigger>
          <Tabs.Trigger value="code">
            <Code2 size={14} aria-hidden="true" />
            Code
          </Tabs.Trigger>
        </Tabs.List>
        {view === "code" && code ? (
          <CopyButton
            value={code}
            label="Copy template code"
            copiedLabel="Template code copied"
          />
        ) : null}
      </Flex>
      <Tabs.Content
        value="preview"
        aria-label="Template preview"
        className={`${previewClassName} !py-gs-0`}
      >
        {children}
      </Tabs.Content>
      <Tabs.Content value="code" className="!py-gs-0">
        {code ? (
          <SyntaxHighlighter
            code={code}
            className="max-h-170 min-h-130 overflow-auto !rounded-gs-none !border-0 p-gs-4 sm:p-gs-5"
          />
        ) : (
          <Box className="grid min-h-130 place-items-center">
            <Spinner aria-label="Loading template source" />
          </Box>
        )}
      </Tabs.Content>
    </Tabs>
  );
}
