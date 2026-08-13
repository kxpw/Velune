import { lazy, Suspense } from "react";
import { Box } from "velune/react";

export type CodeLanguage = "bash" | "css" | "json" | "ts" | "tsx";

export interface SyntaxHighlighterProps {
  code: string;
  language?: CodeLanguage;
  className?: string;
  ariaLabel?: string | undefined;
}

const LazySyntaxHighlighter = lazy(() =>
  import("./SyntaxHighlighterImpl").then(({ SyntaxHighlighterImpl }) => ({
    default: SyntaxHighlighterImpl,
  })),
);

const LazyInlineSyntaxHighlighter = lazy(() =>
  import("./SyntaxHighlighterImpl").then(
    ({ InlineSyntaxHighlighterImpl }) => ({
      default: InlineSyntaxHighlighterImpl,
    }),
  ),
);

export function SyntaxHighlighter({
  code,
  language = "tsx",
  className = "",
  ariaLabel,
}: SyntaxHighlighterProps) {
  return (
    <Suspense
      fallback={
        <Box
          as="pre"
          tabIndex={0}
          aria-label={ariaLabel}
          className={`m-gs-0 overflow-auto rounded-gs-sm border border-gs-border-default bg-gs-surface-mist text-gs-sm ${className}`}
        >
          <Box as="code">{code}</Box>
        </Box>
      }
    >
      <LazySyntaxHighlighter
        code={code}
        language={language}
        className={className}
        ariaLabel={ariaLabel}
      />
    </Suspense>
  );
}

export function InlineSyntaxHighlighter({
  code,
  language = "tsx",
  className = "",
}: SyntaxHighlighterProps) {
  return (
    <Suspense
      fallback={
        <Box as="code" className={`font-gs-mono text-gs-sm ${className}`}>
          {code}
        </Box>
      }
    >
      <LazyInlineSyntaxHighlighter
        code={code}
        language={language}
        className={className}
      />
    </Suspense>
  );
}
