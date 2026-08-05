import type { ReactNode } from "react";
import { Box } from "velune/react";
import {
  siteWorkspaceClassName,
  siteWorkspaceContentClassName,
} from "../../layout/site-sidebar";
import { TocNav } from "../../layout/site-toc";
import { CodePanel } from "../../shared/CodePanel";
import { PageHeader } from "../../shared/DocsContent";
import { CompactSectionNav } from "./CompactSectionNav";
import { DocsPager } from "./DocsPager";
import { DocsSidebar } from "./DocsSidebar";
import { sectionSlug, type DocsPath } from "./docs-navigation";

export { DocCallout } from "./DocCallout";
export { DocSection } from "./DocSection";
export { sectionSlug } from "./docs-navigation";
export type { DocsPath } from "./docs-navigation";

export const DocCode = CodePanel;

export function DocsShell({
  title,
  description,
  children,
  previous,
  next,
  toc,
}: {
  title: string;
  description: string;
  children: ReactNode;
  previous?: DocsPath;
  next?: DocsPath;
  toc?: readonly string[];
}) {
  return (
    <Box className={siteWorkspaceClassName}>
      <DocsSidebar />

      <Box className={siteWorkspaceContentClassName}>
        <Box className="xl:grid xl:grid-cols-[minmax(0,1fr)_200px] xl:gap-gs-12">
          <Box as="article" className="w-full min-w-gs-0">
            <PageHeader
              eyebrow="Documentation / Velune React"
              title={title}
              description={description}
            />

            {toc && toc.length ? <CompactSectionNav items={toc} /> : null}

            <Box className="py-gs-10">{children}</Box>

            <DocsPager previous={previous} next={next} />
          </Box>

          {toc && toc.length ? (
            <Box
              as="aside"
              className="sticky top-[calc(var(--site-header-height)+var(--space-8))] hidden self-start xl:block"
              aria-label="On this page"
            >
              <TocNav
                items={toc.map((entry) => ({
                  id: sectionSlug(entry),
                  title: entry,
                }))}
              />
            </Box>
          ) : null}
        </Box>
      </Box>
    </Box>
  );
}
