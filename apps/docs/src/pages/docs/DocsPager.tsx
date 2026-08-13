import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Box, Flex, Text } from "velune/react";
import { docsNavigation, type DocsPath } from "./docs-navigation";

function DocsPagerLink({
  to,
  previous = false,
}: {
  to: DocsPath;
  previous?: boolean;
}) {
  const item = docsNavigation.find((entry) => entry.to === to)!;

  return (
    <Link
      to={to}
      className={`group flex min-h-gs-16 min-w-gs-0 flex-col justify-center gap-gs-1.5 no-underline ${
        previous ? "" : "sm:col-start-2 sm:items-end sm:text-right"
      }`}
    >
      <Flex align="center" gap="1">
        {previous ? (
          <ArrowLeft
            size={13}
            className="text-gs-text-secondary"
            aria-hidden="true"
          />
        ) : null}
        <Text
          as="span"
          size="2xs"
          tone="muted"
          family="mono"
          className="uppercase tracking-[0.14em]"
        >
          {previous ? "Previous" : "Next"}
        </Text>
        {!previous ? (
          <ArrowRight
            size={13}
            className="text-gs-text-secondary"
            aria-hidden="true"
          />
        ) : null}
      </Flex>
      <Text
        as="span"
        size="sm"
        weight="medium"
        className="text-gs-text transition-colors duration-gs-fast group-hover:text-gs-text-accent"
      >
        {item.label}
      </Text>
    </Link>
  );
}

export function DocsPager({
  previous,
  next,
}: {
  previous?: DocsPath | undefined;
  next?: DocsPath | undefined;
}) {
  return (
    <Box
      as="footer"
      display="grid"
      className="gap-gs-3 border-t border-gs-border-default pt-gs-6 sm:grid-cols-2"
    >
      {previous ? <DocsPagerLink to={previous} previous /> : null}
      {next ? <DocsPagerLink to={next} /> : null}
    </Box>
  );
}
