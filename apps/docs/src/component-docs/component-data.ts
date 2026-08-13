export type ComponentCategory =
  | "Foundations"
  | "Inputs"
  | "Navigation"
  | "Feedback"
  | "Overlays"
  | "Data display"
  | "Layout";

export type ComponentEntry = {
  slug: string;
  name: string;
  category: ComponentCategory;
  description: string;
  status?: "New" | "Updated";
  importName?: string;
  publicSubpath?: string;
};

export const components: ComponentEntry[] = [
  {
    slug: "aspect-ratio",
    name: "Aspect Ratio",
    category: "Layout",
    description: "Constrain media and other content to a stable aspect ratio.",
    status: "New",
  },
  {
    slug: "alert",
    name: "Alert",
    category: "Feedback",
    description:
      "Show important status or feedback without interrupting the current task.",
    status: "Updated",
  },
  {
    slug: "breadcrumb",
    name: "Breadcrumb",
    category: "Navigation",
    description:
      "Show the current page location within a navigable hierarchy.",
    status: "New",
  },
  {
    slug: "combobox",
    name: "Combobox",
    category: "Inputs",
    description: "Find and choose an option from a searchable list.",
    status: "Updated",
  },
  {
    slug: "slider",
    name: "Slider",
    category: "Inputs",
    description:
      "Select a numeric value from a range with keyboard-accessible thumbs.",
    status: "New",
  },
  {
    slug: "relief-card",
    name: "ReliefCard",
    category: "Data display",
    description: "Highlight an important empty state or focused call to action.",
    status: "New",
    importName: "ReliefCard",
  },
  {
    slug: "avatar",
    name: "Avatar",
    category: "Data display",
    description: "Identify a person, team, or other entity.",
  },
  {
    slug: "badge",
    name: "Badge",
    category: "Data display",
    description: "Compact status and count indicators for nearby content.",
  },
  {
    slug: "box",
    name: "Box",
    category: "Layout",
    description:
      "Apply spacing or choose a semantic wrapper when no dedicated layout is needed.",
  },
  {
    slug: "button",
    name: "Button",
    category: "Inputs",
    description: "Trigger an action or navigate to a destination.",
    status: "Updated",
  },
  {
    slug: "card",
    name: "Card",
    category: "Data display",
    description: "Group related information and actions in one surface.",
    status: "Updated",
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    category: "Inputs",
    description:
      "Select independent options with group labels, descriptions, and error messages.",
    status: "Updated",
  },
  {
    slug: "accordion",
    name: "Accordion",
    category: "Data display",
    description: "Show and hide related sections of content.",
    status: "Updated",
  },
  {
    slug: "container",
    name: "Container",
    category: "Layout",
    description: "Set consistent page widths and horizontal boundaries.",
  },
  {
    slug: "date-picker",
    name: "Date Picker",
    category: "Inputs",
    description:
      "Choose dates with constraints, keyboard navigation, and locale formatting.",
    status: "New",
  },
  {
    slug: "date-range-picker",
    name: "Date Range Picker",
    category: "Inputs",
    description:
      "Choose a start and end date with editable segments and a shared range calendar.",
    status: "New",
  },
  {
    slug: "separator",
    name: "Separator",
    category: "Layout",
    description: "Divide sections or groups to clarify their structure.",
  },
  {
    slug: "sheet",
    name: "Sheet",
    category: "Overlays",
    description: "Present contextual workflows from any viewport edge.",
  },
  {
    slug: "empty",
    name: "Empty",
    category: "Feedback",
    description: "Explain an empty result and guide the next useful action.",
    status: "New",
  },
  {
    slug: "dropdown-menu",
    name: "DropdownMenu",
    category: "Inputs",
    description: "Present a compact list of actions or selectable options.",
    status: "New",
  },
  {
    slug: "flex",
    name: "Flex",
    category: "Layout",
    description: "Build primary one-dimensional layouts and align content.",
  },
  {
    slug: "form",
    name: "Form",
    category: "Inputs",
    description: "Collect, validate, and submit related field values.",
    status: "Updated",
  },
  {
    slug: "grid",
    name: "Grid",
    category: "Layout",
    description: "Build primary two-dimensional layouts with responsive tracks.",
  },
  {
    slug: "input",
    name: "Input",
    category: "Inputs",
    description: "Enter and validate a single-line value.",
    status: "Updated",
  },
  {
    slug: "icon",
    name: "Icon",
    category: "Foundations",
    description: "Add an icon with the correct accessible treatment.",
    status: "New",
  },
  {
    slug: "kbd",
    name: "Kbd",
    category: "Foundations",
    description: "Show a keyboard key or shortcut in instructions.",
    status: "New",
  },
  {
    slug: "list",
    name: "List",
    category: "Data display",
    description: "Present a collection of related items for quick scanning.",
  },
  {
    slug: "link",
    name: "Link",
    category: "Navigation",
    description: "Navigate to another location with clear link semantics.",
    status: "New",
  },
  {
    slug: "dialog",
    name: "Dialog",
    category: "Overlays",
    description: "Focus attention on a blocking decision or short workflow.",
  },
  {
    slug: "pagination",
    name: "Pagination",
    category: "Navigation",
    description: "Move between pages in a large result set.",
    status: "Updated",
  },
  {
    slug: "popover",
    name: "Popover",
    category: "Overlays",
    description: "Anchor rich contextual content to a trigger.",
  },
  {
    slug: "progress",
    name: "Progress",
    category: "Feedback",
    description: "Show completion of a measurable task or process.",
    status: "New",
  },
  {
    slug: "radio",
    name: "Radio",
    category: "Inputs",
    description: "Choose exactly one option from a related set.",
  },
  {
    slug: "select",
    name: "Select",
    category: "Inputs",
    description: "Choose one or more options from a list.",
    status: "Updated",
  },
  {
    slug: "scroll-area",
    name: "Scroll Area",
    category: "Layout",
    description: "Create an accessible scroll region for bounded content.",
    status: "New",
  },
  {
    slug: "sidebar",
    name: "Sidebar",
    category: "Navigation",
    description: "Navigate between primary areas of an application.",
    status: "New",
  },
  {
    slug: "skeleton",
    name: "Skeleton",
    category: "Feedback",
    description:
      "Reserve content structure while data is loading without shifting layout.",
  },
  {
    slug: "spinner",
    name: "Spinner",
    category: "Feedback",
    description: "Show that an operation is in progress when completion is unknown.",
    status: "Updated",
  },
  {
    slug: "stack",
    name: "Stack",
    category: "Layout",
    description: "Add consistent vertical spacing between related items.",
    status: "Updated",
  },
  {
    slug: "switch",
    name: "Switch",
    category: "Inputs",
    description:
      "Toggle a setting immediately, with size, loading, and description support.",
    status: "Updated",
  },
  {
    slug: "table",
    name: "Table",
    category: "Data display",
    description:
      "Sort, select, scroll, pin columns, and expand nested tree rows.",
    status: "Updated",
  },
  {
    slug: "virtual-table",
    name: "VirtualTable",
    category: "Data display",
    description:
      "Render large structured datasets with a bounded virtualized viewport.",
  },
  {
    slug: "tabs",
    name: "Tabs",
    category: "Navigation",
    description: "Switch between related views in the same context.",
    status: "Updated",
  },
  {
    slug: "tag",
    name: "Tag",
    category: "Data display",
    description:
      "Label categories and removable selections with semantic tones.",
  },
  {
    slug: "text",
    name: "Text",
    category: "Foundations",
    description: "Apply consistent hierarchy and meaning to text.",
  },
  {
    slug: "text-area",
    name: "Text Area",
    category: "Inputs",
    description:
      "Capture longer text with resize modes, autosizing, and validation support.",
    importName: "TextArea",
    publicSubpath: "text-area",
    status: "Updated",
  },
  {
    slug: "toast",
    name: "Toast",
    category: "Feedback",
    description:
      "Deliver transient feedback, including promise-driven loading states.",
    importName: "ToastProvider, toast",
    status: "Updated",
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    category: "Overlays",
    description: "Name or clarify compact controls on hover and focus.",
  },
  {
    slug: "wizard",
    name: "Wizard",
    category: "Navigation",
    description: "Guide users through a sequenced multi-step workflow.",
    status: "New",
  },
];

export const categories: ComponentCategory[] = [
  "Foundations",
  "Inputs",
  "Navigation",
  "Feedback",
  "Overlays",
  "Data display",
  "Layout",
];

export const componentCount = components.length;

export const componentsBySlug = new Map(
  components.map((component) => [component.slug, component] as const),
);

export const componentsByCategory = new Map(
  categories.map((category) => [
    category,
    components.filter((component) => component.category === category),
  ]),
);

export const componentSelectGroups = categories
  .map((category) => ({
    category,
    options: (componentsByCategory.get(category) ?? []).map((component) => ({
      value: component.slug,
      label: component.name,
    })),
  }))
  .filter((group) => group.options.length > 0);

export function componentImport(entry: ComponentEntry) {
  const importName = entry.importName ?? entry.name.replaceAll(" ", "");
  const publicSubpath = entry.publicSubpath ?? entry.slug;
  return `import { ${importName} } from "velune/react/${publicSubpath}";`;
}
