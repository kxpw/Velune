import { ChevronDown } from "lucide-react";
import { sectionSlug } from "./docs-navigation";

export function CompactSectionNav({ items }: { items: readonly string[] }) {
  return (
    <details className="group mt-gs-5 border-b border-gs-border-default pb-gs-3 xl:hidden">
      <summary className="flex min-h-gs-10 cursor-pointer list-none items-center justify-between gap-gs-3 text-gs-sm font-gs-medium marker:hidden">
        On this page
        <ChevronDown
          size={15}
          aria-hidden="true"
          className="flex-none text-gs-text-secondary transition-transform duration-gs-fast group-open:rotate-180"
        />
      </summary>
      <nav
        aria-label="On this page"
        className="grid gap-gs-1 pb-gs-2 sm:grid-cols-2"
      >
        {items.map((item) => (
          <a
            key={item}
            href={`#${sectionSlug(item)}`}
            className="flex min-h-gs-9 items-center rounded-gs-xs px-gs-2 text-gs-sm text-gs-text-secondary no-underline hover:bg-gs-action-hover hover:text-gs-text"
          >
            {item}
          </a>
        ))}
      </nav>
    </details>
  );
}
