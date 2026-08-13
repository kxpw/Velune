import { clsx } from "clsx";
import { createRecipe } from "../shared/recipe";

export type DropdownClassesOptions = {
  fullWidth?: boolean | undefined;
};

/** Style recipe for the DropdownMenu popover shell. */
export function dropdownClasses({
  fullWidth = false,
}: DropdownClassesOptions = {}): string {
  return clsx(
    "gs-dropdown",
    fullWidth ? "gs-dropdown-full-width" : "gs-dropdown-fit-content",
  );
}

export type DropdownTriggerClassesOptions = {
  fullWidth?: boolean | undefined;
  disabled?: boolean | undefined;
};

/** Style recipe for the DropdownMenu trigger wrapper. */
export function dropdownTriggerClasses({
  fullWidth = false,
  disabled = false,
}: DropdownTriggerClassesOptions = {}): string {
  return clsx(
    "gs-dropdown-trigger",
    fullWidth
      ? "gs-dropdown-trigger-full-width"
      : "gs-dropdown-trigger-fit-content",
    disabled && "gs-dropdown-trigger-disabled",
  );
}

/** Classes for the DropdownMenu.Content container. */
export const dropdownMenuClasses = "gs-dropdown-menu";

/** Style recipe for a DropdownMenu.Item row. */
export const dropdownItemClasses = createRecipe({
  base: "gs-dropdown-item",
  variants: {
    hasLeading: {
      true: "gs-dropdown-item-with-leading",
      false: "gs-dropdown-item-without-leading",
    },
    tone: {
      default: "gs-dropdown-item-tone-default",
      danger: "gs-dropdown-item-tone-danger",
    },
    disabled: {
      true: "gs-dropdown-item-disabled",
      false: "gs-dropdown-item-enabled",
    },
  },
});

export type DropdownItemLeadingClassesOptions = {
  tone?: "default" | "danger" | undefined;
};

/** Style recipe for the item leading slot. */
export function dropdownItemLeadingClasses({
  tone = "default",
}: DropdownItemLeadingClassesOptions = {}): string {
  return clsx(
    "gs-dropdown-item-leading",
    tone === "danger" && "gs-dropdown-item-leading-danger",
  );
}

/** Classes for the item content column. */
export const dropdownItemContentClasses = "gs-dropdown-item-content";

/** Classes for the item label. */
export const dropdownItemLabelClasses = "gs-dropdown-item-label";

/** Classes for the item description. */
export const dropdownItemDescriptionClasses = "gs-dropdown-item-description";

/** Classes for the trailing/indicator end column. */
export const dropdownItemEndClasses = "gs-dropdown-item-end";

/** Classes for the item trailing slot. */
export const dropdownItemTrailingClasses = "gs-dropdown-item-trailing";

/** Classes for the selected-state check indicator. */
export const dropdownItemIndicatorClasses = "gs-dropdown-item-indicator";

/** Classes for a DropdownMenu.Section group. */
export const dropdownSectionClasses = "gs-dropdown-section";

/** Classes for a DropdownMenu.SectionTitle. */
export const dropdownSectionTitleClasses = "gs-dropdown-section-title";

/** Classes for a DropdownMenu.Separator. */
export const dropdownSeparatorClasses = "gs-dropdown-separator";
