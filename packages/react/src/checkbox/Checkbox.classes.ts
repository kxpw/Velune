import { clsx } from "clsx";
import type { CheckboxSize } from "./Checkbox.types";

export const checkboxSizeClasses: Record<CheckboxSize, string> = {
  sm: "gs-checkbox-size-sm",
  md: "gs-checkbox-size-md",
  lg: "gs-checkbox-size-lg",
};

export const checkboxBoxSizeClasses: Record<CheckboxSize, string> = {
  sm: "gs-checkbox-control-size-sm",
  md: "gs-checkbox-control-size-md",
  lg: "gs-checkbox-control-size-lg",
};

/** Shared class for the check / dash SVG marks. */
export const checkboxMarkClasses = "gs-checkbox-mark";

export type CheckboxClassesOptions = {
  /** Default: `"md"`. */
  size?: CheckboxSize | undefined;
  disabled?: boolean | undefined;
};

/** Style recipe for the Checkbox root label. */
export function checkboxClasses({
  size = "md",
  disabled = false,
}: CheckboxClassesOptions = {}): string {
  return clsx(
    "gs-checkbox",
    checkboxSizeClasses[size],
    disabled && "gs-checkbox-disabled",
  );
}

/** Class for the visually hidden native checkbox input. */
export const checkboxInputClasses = "gs-checkbox-input";

export type CheckboxControlClassesOptions = {
  /** Default: `"md"`. */
  size?: CheckboxSize | undefined;
  indeterminate?: boolean | undefined;
  invalid?: boolean | undefined;
  disabled?: boolean | undefined;
};

/** Style recipe for the drawn checkbox control. */
export function checkboxControlClasses({
  size = "md",
  indeterminate = false,
  invalid = false,
  disabled = false,
}: CheckboxControlClassesOptions = {}): string {
  return clsx(
    "gs-checkbox-control",
    checkboxBoxSizeClasses[size],
    indeterminate && "gs-checkbox-control-indeterminate",
    invalid && "gs-checkbox-control-invalid",
    disabled && "gs-checkbox-control-disabled",
  );
}

/** Class for the label/description copy column. */
export const checkboxCopyClasses = "gs-checkbox-copy";

/** Style recipe for the checkbox label text. */
export function checkboxLabelClasses(disabled: boolean): string {
  return clsx("gs-checkbox-label", disabled && "gs-checkbox-label-disabled");
}

/** Class for the required asterisk. */
export const checkboxRequiredClasses = "gs-checkbox-required";

/** Style recipe for the checkbox description text. */
export function checkboxDescriptionClasses(disabled: boolean): string {
  return clsx(
    "gs-checkbox-description",
    disabled && "gs-checkbox-description-disabled",
  );
}

/** Class for the Checkbox.Group options container. */
export const checkboxGroupClasses = "gs-checkbox-group";

/** Class for the group field wrapper (label + options + messages). */
export const checkboxGroupFieldClasses = "gs-checkbox-group-field";

/** Class for the group label. */
export const checkboxGroupLabelClasses = "gs-checkbox-group-label";

/** Class for the group error message. */
export const checkboxGroupErrorClasses = "gs-checkbox-group-error";

/** Class for the group description. */
export const checkboxGroupDescriptionClasses = "gs-checkbox-group-description";
