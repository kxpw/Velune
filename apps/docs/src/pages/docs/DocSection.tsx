import type { ReactNode } from "react";
import { Box } from "velune/react";
import { SectionHeading } from "../../shared/DocsContent";
import { sectionSlug } from "./docs-navigation";

export function DocSection({
  title,
  children,
  description,
  id,
}: {
  title: string;
  children: ReactNode;
  description?: string;
  id?: string;
}) {
  const sectionId = id ?? sectionSlug(title);
  const headingId = `${sectionId}-heading`;

  return (
    <Box
      as="section"
      id={sectionId}
      aria-labelledby={headingId}
      className="mb-gs-12 scroll-mt-36 last:mb-gs-0"
    >
      <SectionHeading id={headingId} title={title} description={description} />
      <Box className="mt-gs-6">{children}</Box>
    </Box>
  );
}
