export type StaticSearchPage = {
  title: string;
  description: string;
  keywords: string;
  to:
    | "/"
    | "/components"
    | "/templates"
    | "/templates/sidebar"
    | "/themes"
    | "/docs/getting-started"
    | "/docs/quick-start"
    | "/docs/colors"
    | "/docs/theme"
    | "/docs/agent-skills";
};

export type SearchEntry = {
  id: string;
  title: string;
  description: string;
  /** Short trailing hint rendered next to the result. */
  hint: string;
  /** Lowercased text used for query matching. */
  haystack: string;
} & (
  | { kind: "page"; to: StaticSearchPage["to"]; params?: never }
  | { kind: "component"; to: "/components/$slug"; params: { slug: string } }
);
