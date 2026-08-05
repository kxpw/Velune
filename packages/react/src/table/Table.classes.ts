import { clsx } from "clsx";
import { pressInteractionClasses } from "../shared/interaction-classes";
import { createRecipe } from "../shared/recipe";

/** Classes for the table outer wrapper. */
export const tableWrapClasses = "gs-table-wrap";

/** Extra wrapper class used by VirtualTable. */
export const tableVirtualizedClasses = "gs-virtual-table";

/** Classes for the loading overlay. */
export const tableLoadingClasses = "gs-table-loading";

/** Style recipe for every table cell (header and body). */
export const tableCellClasses = createRecipe({
  base: "gs-table-cell",
  variants: {
    size: {
      sm: "gs-table-cell-size-sm",
    },
  },
});

/** Classes for the scrollable region around the table element. */
export const tableScrollClasses = "gs-table-scroll";

/** Style recipe for the `<table>` element. */
export const tableClasses = createRecipe({
  base: "gs-table",
  variants: {
    loading: {
      true: "gs-table-loading-content",
    },
  },
});

/** Classes for the visually hidden caption. */
export const tableCaptionClasses = "gs-table-caption";

/** Style recipe for header cells. */
export const tableHeaderCellClasses = createRecipe({
  base: "gs-table-header-cell",
  variants: {
    sticky: {
      true: "gs-table-header-cell-sticky",
      false: "gs-table-header-cell-static",
    },
  },
});

/** Extra classes for the selection header/body cell. */
export const tableSelectionCellClasses = "gs-table-selection-cell";

/** Extra classes for the selection header cell. */
export const tableSelectionHeaderCellClasses = clsx(
  tableSelectionCellClasses,
  "gs-table-selection-header-cell",
);

/** Classes for the selection checkbox inside table cells. */
export const tableSelectionCheckboxClasses = "gs-table-selection-checkbox";

/** Classes for the sortable header button. */
export const tableSortButtonClasses = clsx(
  "gs-table-sort-button",
  pressInteractionClasses,
);

/** Style recipe for the sort direction indicator. */
export const tableSortIconClasses = createRecipe({
  base: "gs-table-sort-icon",
  variants: {
    active: {
      true: "gs-table-sort-icon-active",
    },
  },
});

/** Classes muting the inactive half of the sort glyph. */
export const tableSortIconInactiveClasses = "gs-table-sort-icon-inactive";

/** Classes for the empty-state cell. */
export const tableEmptyClasses = "gs-table-empty";

/** Sticky pin for horizontally fixed cells. */
export const tableFixedCellClasses = "gs-table-fixed-cell";

/** Edge shadow on the last start-fixed column. */
export const tableFixedStartEdgeClasses = "gs-table-fixed-start-edge";

/** Edge shadow on the first end-fixed column. */
export const tableFixedEndEdgeClasses = "gs-table-fixed-end-edge";

/** Wrapper for tree expand control + cell content. */
export const tableTreeCellClasses = "gs-table-tree-cell";

/** Expand/collapse control for tree rows. */
export const tableTreeExpandButtonClasses = clsx(
  "gs-table-tree-expand",
  pressInteractionClasses,
);

/** Spacer matching expand button width for leaf rows. */
export const tableTreeExpandSpacerClasses = "gs-table-tree-expand-spacer";

/** Content after the tree expand control. */
export const tableTreeContentClasses = "gs-table-tree-content";

/** Style recipe for body rows. */
export const tableRowClasses = createRecipe({
  base: "gs-table-row",
  variants: {
    selected: {
      true: "gs-table-row-selected",
    },
    clickable: {
      true: "gs-table-row-clickable",
    },
  },
});

/** Classes for virtualization spacer rows. */
export const tableVirtualSpacerClasses = "gs-table-virtual-spacer";
