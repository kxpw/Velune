import { clsx } from "clsx";
import {
  listboxControlClasses,
  listboxEmptyClasses,
  listboxIndicatorClasses,
  listboxNativeControlClasses,
  listboxOptionClasses,
  listboxPanelClasses,
} from "../shared/listbox-classes";
import type { InputSize } from "../input";

/** Classes for the virtualization loading fallback. */
export const selectVirtualFallbackClasses = "gs-select-virtual-fallback";

/** Classes for the chevron SVG. */
export const selectIndicatorIconClasses = "gs-select-indicator-icon";

/** Classes for the check mark SVG (hidden until selected). */
export const selectCheckIconClasses = "gs-select-check-icon";

/** Classes for the search leading SVG. */
export const selectSearchIconClasses = "gs-select-search-icon";

/** Classes for an option row. */
export const selectOptionClasses = clsx(
  "gs-select-option",
  listboxOptionClasses,
);

/** Classes for the leading check mark in multiple mode. */
export const selectCheckLeadingClasses =
  "gs-select-check gs-select-check-leading";

/** Classes for the trailing check mark in single mode. */
export const selectCheckTrailingClasses =
  "gs-select-check gs-select-check-trailing";

/** Classes for the option label. */
export const selectOptionLabelClasses = "gs-select-option-label";

/** Classes for an option group. */
export const selectGroupClasses = "gs-select-group";

/** Classes for a group label. */
export const selectGroupLabelClasses = "gs-select-group-label";

/** Classes for the empty / no-matches row. */
export const selectEmptyClasses = clsx("gs-select-empty", listboxEmptyClasses);

/** Classes for the floating panel. */
export const selectPanelClasses = clsx("gs-select-panel", listboxPanelClasses);

/** Classes for the search bar container. */
export const selectSearchBarClasses = "gs-select-search-bar";

/** Classes for the search field region inside the floating panel. */
export const selectSearchRegionClasses = "gs-select-search-region";

/** Classes for the search leading icon wrapper. */
export const selectSearchLeadingClasses = "gs-select-search-leading";

/** Classes for the search input. */
export const selectSearchClasses = "gs-select-search";

export type SelectListboxClassesOptions = {
  virtualized?: boolean | undefined;
};

/** Style recipe for the listbox scroll region. */
export function selectListboxClasses({
  virtualized = false,
}: SelectListboxClassesOptions = {}): string {
  return clsx(
    "gs-select-listbox",
    virtualized ? "gs-select-listbox-virtualized" : "gs-select-listbox-static",
  );
}

export type SelectClassesOptions = {
  size?: InputSize | undefined;
  fullWidth?: boolean | undefined;
  disabled?: boolean | undefined;
};

/** Style recipe for the Select root control wrapper. */
export function selectClasses({
  size = "md",
  fullWidth = false,
  disabled = false,
}: SelectClassesOptions = {}): string {
  return clsx(
    "gs-select",
    `gs-select-size-${size}`,
    fullWidth && "gs-select-full-width",
    disabled && "gs-select-disabled",
  );
}

export type SelectControlClassesOptions = {
  size?: InputSize | undefined;
  invalid?: boolean | undefined;
  disabled?: boolean | undefined;
  open?: boolean | undefined;
};

/** Style recipe for the bordered control shell. */
export function selectControlClasses({
  size = "md",
  invalid = false,
  disabled = false,
  open = false,
}: SelectControlClassesOptions = {}): string {
  return clsx(
    "gs-select-control",
    listboxControlClasses({
      size,
      invalid,
      disabled,
      open,
      groupName: "select",
    }),
  );
}

/** Classes for the visually hidden native select. */
export const selectNativeClasses = clsx(
  "gs-select-native",
  listboxNativeControlClasses,
);

export type SelectTriggerClassesOptions = {
  disabled?: boolean | undefined;
};

/** Style recipe for the trigger button. */
export function selectTriggerClasses({
  disabled = false,
}: SelectTriggerClassesOptions = {}): string {
  return clsx("gs-select-trigger", disabled && "gs-select-trigger-disabled");
}

/** Classes for the displayed value text. */
export const selectValueClasses = "gs-select-value";

export type SelectIndicatorClassesOptions = {
  size?: InputSize | undefined;
  open?: boolean | undefined;
};

/** Style recipe for the chevron indicator. */
export function selectIndicatorClasses({
  size = "md",
  open = false,
}: SelectIndicatorClassesOptions = {}): string {
  return clsx(
    "gs-select-indicator",
    listboxIndicatorClasses({ size, open, interactive: false }),
  );
}

/** Extra classes for the field wrapper when `fullWidth` is set. */
export const selectFieldFullWidthClasses = "gs-select-field-full-width";

/** Extra classes for the label cursor. */
export const selectLabelCursorClasses = "gs-select-label";

/** Extra classes for disabled label / description text. */
export const selectDisabledTextClasses = "gs-select-disabled-text";

/** Classes for the virtualized list content wrapper. */
export const selectVirtualContentClasses = "gs-select-virtual-content";

/** Classes for a virtualized option row wrapper. */
export const selectVirtualRowClasses = "gs-select-virtual-row";
