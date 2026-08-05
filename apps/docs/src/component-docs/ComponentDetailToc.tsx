import { ChevronDown } from "lucide-react";
import { Box } from "velune/react";
import { TocNav, type TocItem } from "../layout/site-toc";
import type { ComponentApiReference } from "./api-reference";
import type { ComponentExample } from "./examples";

export function createComponentDetailTocItems(
  examples: ComponentExample[],
  apiReference: ComponentApiReference,
): TocItem[] {
  return [
    { id: "installation", title: "Import" },
    { id: "examples", title: "Examples" },
    ...examples.map((example) => ({
      id: example.id,
      title: example.title,
      indent: true,
    })),
    ...(apiReference.groups.length || apiReference.aliases.length
      ? [{ id: "api-reference", title: "API reference" }]
      : []),
  ];
}

export function ComponentDetailMobileToc({ items }: { items: TocItem[] }) {
  return (
    <details className="group mb-gs-10 border-b border-gs-border-default pb-gs-3 xl:hidden">
      <summary className="flex min-h-gs-10 cursor-pointer list-none items-center justify-between gap-gs-3 text-gs-sm font-gs-medium marker:hidden">
        On this page
        <ChevronDown
          size={15}
          aria-hidden="true"
          className="flex-none text-gs-text-secondary transition-transform duration-gs-fast group-open:rotate-180"
        />
      </summary>
      <Box
        as="nav"
        aria-label="On this page"
        className="grid gap-gs-1 pb-gs-2 sm:grid-cols-2"
      >
        {items
          .filter((item) => !item.indent)
          .map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="flex min-h-gs-9 items-center rounded-gs-xs px-gs-2 text-gs-sm text-gs-text-secondary no-underline hover:bg-gs-action-hover hover:text-gs-text"
            >
              {item.title}
            </a>
          ))}
      </Box>
    </details>
  );
}

export function ComponentDetailDesktopToc({ items }: { items: TocItem[] }) {
  return (
    <Box
      as="aside"
      className="sticky top-[calc(var(--site-header-height)+var(--space-8))] hidden self-start xl:block"
      aria-label="On this page"
    >
      <TocNav items={items} />
    </Box>
  );
}
