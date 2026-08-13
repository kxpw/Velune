import { useEffect, useRef, useState } from "react";
import { Check, Clipboard } from "lucide-react";
import { Box, Button, Flex, Text } from "velune/react";
import { SyntaxHighlighter } from "./SyntaxHighlighter";
import type { CodeLanguage } from "./SyntaxHighlighter";

export function CopyButton({
  value,
  label = "Copy code",
  copiedLabel = "Code copied",
}: {
  value: string;
  label?: string;
  copiedLabel?: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const resetTimer = useRef<number>();

  useEffect(
    () => () => {
      window.clearTimeout(resetTimer.current);
    },
    [],
  );

  const copied = status === "copied";
  const accessibleLabel = copied
    ? copiedLabel
    : status === "error"
      ? "Unable to copy code"
      : label;

  const resetStatus = () => {
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setStatus("idle"), 1600);
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      aria-label={accessibleLabel}
      title={accessibleLabel}
      onClick={() => {
        if (!navigator.clipboard) {
          setStatus("error");
          resetStatus();
          return;
        }
        void navigator.clipboard
          .writeText(value)
          .then(() => setStatus("copied"))
          .catch(() => setStatus("error"))
          .finally(resetStatus);
      }}
    >
      <Button.Leading>
        {copied ? (
          <Check size={14} aria-hidden="true" />
        ) : (
          <Clipboard size={14} aria-hidden="true" />
        )}
      </Button.Leading>
      <span className="sr-only" aria-live="polite">
        {status === "copied"
          ? `${copiedLabel} to clipboard`
          : status === "error"
            ? "Unable to copy code"
            : ""}
      </span>
    </Button>
  );
}

export function CodePanel({
  code,
  language = "tsx",
  label,
  expanded = false,
}: {
  code: string;
  language?: CodeLanguage;
  label?: string | undefined;
  expanded?: boolean;
}) {
  return (
    <Box className="overflow-hidden rounded-gs-sm border border-gs-border-default bg-gs-surface-raised">
      <Flex
        align="center"
        justify="between"
        gap="3"
        className="h-gs-11 border-b border-gs-border-default bg-gs-surface px-gs-3"
      >
        <Text as="span" size="xs" family="mono" tone="muted">
          {label ?? language}
        </Text>
        <CopyButton value={code} />
      </Flex>
      <SyntaxHighlighter
        code={code}
        language={language}
        className={`${expanded ? "" : "max-h-105"} overflow-auto !rounded-gs-none !border-0 p-gs-4 leading-6`}
      />
    </Box>
  );
}
