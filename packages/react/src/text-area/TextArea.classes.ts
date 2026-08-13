import { clsx } from "clsx";
import type { InputSize } from "../input";
import type { TextAreaResize } from "./TextArea.types";
import {
  controlShellBaseClasses,
  controlShellInvalidClasses,
  controlShellInvalidHoverClasses,
} from "../shared/control-shell-classes";

export const textAreaResizeClasses: Record<TextAreaResize, string> = {
  none: "gs-textarea-resize-none",
  vertical: "gs-textarea-resize-vertical",
  horizontal: "gs-textarea-resize-horizontal",
  both: "gs-textarea-resize-both",
};

export const textAreaShellSizeClasses: Record<InputSize, string> = {
  sm: "gs-textarea-size-sm",
  md: "gs-textarea-size-md",
  lg: "gs-textarea-size-lg",
};

export type TextAreaShellClassesOptions = {
  /** Default: `"md"`. */
  size?: InputSize;
  invalid?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  fullWidth?: boolean;
};

/** Style recipe for the TextArea shell (bordered box around the textarea). */
export function textAreaShellClasses({
  size = "md",
  invalid = false,
  disabled = false,
  readOnly = false,
  fullWidth = false,
}: TextAreaShellClassesOptions = {}): string {
  return clsx(
    "gs-textarea-shell",
    controlShellBaseClasses,
    textAreaShellSizeClasses[size],
    fullWidth && "gs-textarea-full-width",
    invalid
      ? clsx(controlShellInvalidClasses, "gs-textarea-invalid")
      : undefined,
    invalid && !disabled && controlShellInvalidHoverClasses,
    disabled
      ? "gs-textarea-disabled"
      : readOnly
        ? "gs-textarea-readonly"
        : "gs-textarea-enabled",
  );
}

export type TextAreaControlClassesOptions = {
  /** Default: `"vertical"`. */
  resize?: TextAreaResize;
  autosize?: boolean;
};

/** Style recipe for the native `<textarea>` element. */
export function textAreaControlClasses({
  resize = "vertical",
  autosize = false,
}: TextAreaControlClassesOptions = {}): string {
  return clsx(
    "gs-textarea",
    textAreaResizeClasses[resize],
    autosize && "gs-textarea-autosize",
  );
}

/** Classes for the counter footer row. */
export const textAreaFooterClasses = "gs-textarea-footer";

/** Classes for the character counter. */
export const textAreaCountClasses = "gs-textarea-count";

/** Extra classes for the field wrapper when `fullWidth` is set. */
export const textAreaFieldFullWidthClasses = "gs-textarea-field-full-width";

/** Extra classes for the label/description of a disabled textarea. */
export const textAreaDisabledTextClasses = "gs-field-disabled";
