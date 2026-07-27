import type { ControlSize } from "../shared/control-size";
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

export type SwitchSize = ControlSize;

export interface SwitchProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onChange" | "value" | "type"
> {
  checked?: boolean;
  defaultChecked?: boolean;
  onValueChange?: (checked: boolean) => void;
  /** Value submitted with `name` when checked. Default: `"on"`. */
  value?: string;
  /** Require the switch's submitted checkbox to be checked. */
  required?: boolean;
  size?: SwitchSize;
  /** Locks interaction and shows a busy state on the thumb. */
  loading?: boolean;
  /** Marks the switch invalid (`aria-invalid`), pairs with `Switch.ErrorMessage`. */
  invalid?: boolean;
  children?: ReactNode;
}

export type SwitchDescriptionProps = HTMLAttributes<HTMLSpanElement>;

export type SwitchErrorMessageProps = HTMLAttributes<HTMLSpanElement>;
