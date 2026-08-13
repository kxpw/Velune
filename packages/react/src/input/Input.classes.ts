import { clsx } from "clsx";
import type { InputSize } from "./Input.types";
import {
  controlShellBaseClasses,
  controlShellInvalidClasses,
  controlShellInvalidHoverClasses,
} from "../shared/control-shell-classes";

export const inputShellSizeClasses: Record<InputSize, string> = {
  sm: "gs-input-size-sm",
  md: "gs-input-size-md",
  lg: "gs-input-size-lg",
};

export type InputShellClassesOptions = {
  /** Default: `"md"`. */
  size?: InputSize;
  invalid?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  fullWidth?: boolean;
};

/**
 * Style recipe for the Input control shell (the bordered box around the
 * native input). Use it to give custom field controls the Input appearance:
 *
 * ```tsx
 * <span className={inputShellClasses({ size: "sm" })}>
 *   <input className="gs-input ..." />
 * </span>
 * ```
 */
export function inputShellClasses({
  size = "md",
  invalid = false,
  disabled = false,
  readOnly = false,
  fullWidth = false,
}: InputShellClassesOptions = {}): string {
  return clsx(
    "gs-input-shell",
    controlShellBaseClasses,
    inputShellSizeClasses[size],
    fullWidth && "gs-input-full-width",
    invalid ? clsx(controlShellInvalidClasses, "gs-input-invalid") : undefined,
    invalid && !disabled && controlShellInvalidHoverClasses,
    disabled
      ? "gs-input-disabled"
      : readOnly
        ? "gs-input-readonly"
        : "gs-input-enabled",
  );
}

/** Extra shell padding when trailing action buttons are rendered. */
export const inputShellTrailingActionsClasses = "gs-input-with-actions";

/** Classes for the native `<input>` element inside the shell. */
export const inputControlClasses = "gs-input";

/** Classes for prefix/suffix affix slots. */
export const inputAffixClasses = "gs-input-affix";

/** Classes for the trailing actions container. */
export const inputActionsClasses = "gs-input-actions";

/** Classes for a trailing action button (clear, password toggle). */
export const inputActionClasses = "gs-input-action";

/** Classes for the clear button, revealed on hover/focus of the shell. */
export function inputClearActionClasses(): string {
  return clsx(inputActionClasses, "gs-input-clear-action");
}

/** Classes for icons rendered inside trailing action buttons. */
export const inputActionIconClasses = "gs-input-action-icon";

/** Wrapper for overlapping password visibility icons. */
export const inputActionIconStackClasses = "gs-input-action-icon-stack";

/** Extra classes for the field wrapper when `fullWidth` is set. */
export const inputFieldFullWidthClasses = "gs-input-field-full-width";

/** Extra classes for the label/description of a disabled input. */
export const inputDisabledTextClasses = "gs-field-disabled";
