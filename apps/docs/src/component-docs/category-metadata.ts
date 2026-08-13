import type { ComponentCategory, ComponentEntry } from "./component-data";

export const categoryLabels: Record<ComponentCategory, string> = {
  Foundations: "Foundations",
  Inputs: "Inputs",
  Navigation: "Navigation",
  Feedback: "Feedback",
  Overlays: "Overlays",
  "Data display": "Data display",
  Layout: "Layout",
};

export const categoryDescriptions: Record<ComponentCategory, string> = {
  Foundations: "Typography and icon primitives that establish interface language.",
  Inputs: "Controls for entering, choosing, and validating values.",
  Navigation: "Patterns that help people move through content and workflows.",
  Feedback: "Status, progress, loading, and empty-state communication.",
  Overlays: "Layered interfaces for focused or contextual tasks.",
  "Data display": "Structured ways to present identity, status, lists, and data.",
  Layout: "Responsive primitives for page width, alignment, spacing, and overflow.",
};

export function sortComponents(items: ComponentEntry[]) {
  return [...items].sort((a, b) => a.name.localeCompare(b.name));
}

export function getCategoryId(category: ComponentCategory) {
  return `component-category-${category.replaceAll(" ", "-").toLowerCase()}`;
}
