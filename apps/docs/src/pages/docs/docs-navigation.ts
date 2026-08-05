import { siteNavigation } from "../../layout/site-navigation";

export type { DocsPath } from "../../layout/site-navigation";

export const docsNavigation = siteNavigation.docs;

export const docsGroups = [
  {
    label: "Start",
    paths: ["/docs/getting-started", "/docs/quick-start"],
  },
  {
    label: "Foundations",
    paths: ["/docs/colors", "/docs/theme"],
  },
  {
    label: "Resources",
    paths: ["/docs/agent-skills"],
  },
] as const;

/** Stable anchor slug shared by section headings and their TOC links. */
export function sectionSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
