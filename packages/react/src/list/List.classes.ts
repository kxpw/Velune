import { clsx } from "clsx";
import type { ListSize } from "./List.types";

/** Classes for the List root `<ul>`. */
export const listClasses = "gs-list";

/** Classes for loading/empty status rows. */
export const listStatusClasses = "gs-list-status";

/** Classes for the default loading indicator row. */
export const listLoadingClasses = "gs-list-loading";

/** Classes for the default empty-state copy. */
export const listEmptyClasses = "gs-list-empty";

export type ListItemClassesOptions = {
  size?: ListSize | undefined;
  divided?: boolean | undefined;
  hoverable?: boolean | undefined;
  interactive?: boolean | undefined;
  disabled?: boolean | undefined;
};

/** Style recipe for a List.Item row. */
export function listItemClasses({
  size = "md",
  divided = true,
  hoverable = false,
  interactive = false,
  disabled = false,
}: ListItemClassesOptions = {}): string {
  return clsx(
    "gs-list-item",
    `gs-list-item-size-${size}`,
    divided && "gs-list-item-divided",
    interactive && "gs-list-item-interactive",
    hoverable && !disabled && "gs-list-item-hoverable",
    disabled ? "gs-list-item-disabled" : "gs-list-item-enabled",
  );
}

/**
 * Inner action control for interactive rows. Keeps `role="button"` off the
 * `<li>` so the parent `<ul>` retains valid listitem children.
 */
export function listItemActionClasses({
  size = "md",
  disabled = false,
}: Pick<ListItemClassesOptions, "size" | "disabled"> = {}): string {
  return clsx(
    "gs-list-item-action",
    `gs-list-item-action-size-${size}`,
    disabled ? "gs-list-item-action-disabled" : "gs-list-item-action-enabled",
  );
}

/** Classes for the List.Content column. */
export const listContentClasses = "gs-list-content";

/** Classes for the List.Title element. */
export const listTitleClasses = "gs-list-title";

/** Classes for the List.Description element. */
export const listDescriptionClasses = "gs-list-description";

/** Classes for the List.Leading slot. */
export const listLeadingClasses = "gs-list-leading";

/** Classes for the List.Trailing slot. */
export const listTrailingClasses = "gs-list-trailing";
