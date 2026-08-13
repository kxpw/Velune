import { clsx } from "clsx";
import { floatingPanelTransitionClasses } from "./floating-panel-classes";
import {
  controlShellBaseClasses,
  controlShellInvalidClasses,
} from "./control-shell-classes";
import type { InputSize } from "../input";

/** Shared listbox option row used by Select and Combobox. */
export const listboxOptionClasses = "gs-listbox-option";

/** Shared empty / no-matches row. */
export const listboxEmptyClasses = "gs-listbox-empty";

/**
 * Visually hidden native control that keeps a listbox widget inside the form.
 * Kept rendered (not `display:none`) so constraint validation and the browser's
 * validation bubble still target it.
 */
export const listboxNativeControlClasses = "gs-listbox-native-control";

/** Shared floating listbox panel chrome. */
export const listboxPanelClasses = clsx(
  "gs-listbox-panel",
  floatingPanelTransitionClasses,
);

export type ListboxControlClassesOptions = {
  size?: InputSize | undefined;
  invalid?: boolean | undefined;
  disabled?: boolean | undefined;
  open?: boolean | undefined;
  /** Root group name used to expose a stable owner modifier. */
  groupName: "select" | "combobox";
  /** Extra stable modifier classes supplied by the owning control. */
  sizeClassName?: string | undefined;
};

/** Shared bordered control shell for Select / Combobox. */
export function listboxControlClasses({
  size = "md",
  invalid = false,
  disabled = false,
  open = false,
  groupName,
  sizeClassName,
}: ListboxControlClassesOptions): string {
  return clsx(
    "gs-listbox-control",
    `gs-listbox-control-owner-${groupName}`,
    `gs-listbox-control-size-${size}`,
    controlShellBaseClasses,
    sizeClassName,
    invalid && controlShellInvalidClasses,
    invalid && "gs-listbox-control-invalid",
    disabled && "gs-listbox-control-disabled",
    open && "gs-listbox-control-open",
  );
}

export type ListboxIndicatorClassesOptions = {
  size?: InputSize | undefined;
  open?: boolean | undefined;
  disabled?: boolean | undefined;
  interactive?: boolean | undefined;
};

/** Shared chevron indicator chrome for Select / Combobox. */
export function listboxIndicatorClasses({
  size = "md",
  open = false,
  disabled = false,
  interactive = false,
}: ListboxIndicatorClassesOptions = {}): string {
  return clsx(
    "gs-listbox-indicator",
    `gs-listbox-indicator-size-${size}`,
    interactive
      ? "gs-listbox-indicator-interactive"
      : "gs-listbox-indicator-passive",
    open && "gs-listbox-indicator-open",
    disabled && "gs-listbox-indicator-disabled",
  );
}
