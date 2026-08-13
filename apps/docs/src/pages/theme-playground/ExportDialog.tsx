import { type CSSProperties } from "react";
import { Check, Clipboard, Download } from "lucide-react";
import { Button, Dialog, Flex, Tabs } from "velune/react";
import { SyntaxHighlighter } from "../../shared/SyntaxHighlighter";

export function ExportDialog({
  open,
  onOpenChange,
  css,
  configCode,
  copiedTarget,
  onCopy,
  onDownload,
  previewStyle,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  css: string;
  configCode: string;
  copiedTarget: "css" | "react" | null;
  onCopy: (target: "css" | "react", value: string) => void;
  onDownload: () => void;
  previewStyle: CSSProperties | undefined;
}) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      size="lg"
      style={previewStyle}
    >
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>Export theme</Dialog.Title>
          <Dialog.Description>
            Download the generated stylesheet, then import it with ThemeProvider
            in React.
          </Dialog.Description>
        </Dialog.Header>
        <Dialog.Body>
          <Tabs defaultValue="css" variant="block">
            <Tabs.List aria-label="Export format">
              <Tabs.Trigger value="css">CSS</Tabs.Trigger>
              <Tabs.Trigger value="react">React</Tabs.Trigger>
            </Tabs.List>
            <Tabs.Content value="css">
              <SyntaxHighlighter
                code={css}
                language="css"
                ariaLabel="Generated CSS theme"
                className="mt-gs-3 max-h-[50dvh] p-gs-4 text-gs-xs leading-gs-tight"
              />
              <Flex justify="end" gap="2" className="mt-gs-3">
                <Button type="button" variant="ghost" onClick={onDownload}>
                  <Button.Leading>
                    <Download size={15} />
                  </Button.Leading>
                  Download
                </Button>
                <Button type="button" onClick={() => onCopy("css", css)}>
                  <Button.Leading>
                    {copiedTarget === "css" ? (
                      <Check size={15} />
                    ) : (
                      <Clipboard size={15} />
                    )}
                  </Button.Leading>
                  {copiedTarget === "css" ? "Copied" : "Copy CSS"}
                </Button>
              </Flex>
            </Tabs.Content>
            <Tabs.Content value="react">
              <SyntaxHighlighter
                code={configCode}
                language="tsx"
                ariaLabel="Generated React theme configuration"
                className="mt-gs-3 max-h-[50dvh] p-gs-4 text-gs-xs leading-gs-tight"
              />
              <Flex justify="end" className="mt-gs-3">
                <Button
                  type="button"
                  onClick={() => onCopy("react", configCode)}
                >
                  <Button.Leading>
                    {copiedTarget === "react" ? (
                      <Check size={15} />
                    ) : (
                      <Clipboard size={15} />
                    )}
                  </Button.Leading>
                  {copiedTarget === "react" ? "Copied" : "Copy React"}
                </Button>
              </Flex>
            </Tabs.Content>
          </Tabs>
        </Dialog.Body>
      </Dialog.Content>
    </Dialog>
  );
}
