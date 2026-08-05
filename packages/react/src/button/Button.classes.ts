import { pressInteractionClasses } from "../shared/interaction-classes";
import type { ButtonSize, ButtonTone, ButtonVariant } from "./Button.types";

const sizeClasses: Record<ButtonSize, string> = {
  sm: "gs-button-size-sm",
  md: "gs-button-size-md",
  lg: "gs-button-size-lg",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "gs-button-variant-primary",
  secondary: "gs-button-variant-secondary",
  tertiary: "gs-button-variant-tertiary",
  ghost: "gs-button-variant-ghost",
  text: "gs-button-variant-text",
};

const toneClasses: Record<ButtonTone, string> = {
  default: "gs-button-tone-default",
  danger: "gs-button-tone-danger",
};

export type ButtonClassesOptions = {
  /** Default: `"primary"`. */
  variant?: ButtonVariant;
  /** Default: `"default"`. */
  tone?: ButtonTone;
  /** Default: `"md"`. */
  size?: ButtonSize;
  fullWidth?: boolean;
  /** Square hit target for icon-only content. */
  iconOnly?: boolean;
  disabled?: boolean;
  loading?: boolean;
};

/**
 * Style recipe for the Button component. Use it to give any element the
 * Button appearance without rendering a `<Button>`, e.g. a router link:
 *
 * ```tsx
 * <Link to="/docs" className={buttonClasses({ variant: "secondary" })} />
 * ```
 */
export function buttonClasses({
  variant = "primary",
  tone = "default",
  size = "md",
  fullWidth = false,
  iconOnly = false,
  disabled = false,
  loading = false,
}: ButtonClassesOptions = {}): string {
  const isDisabled = disabled || loading;

  return [
    "gs-button",
    pressInteractionClasses,
    sizeClasses[size],
    variantClasses[variant],
    toneClasses[tone],
    iconOnly ? "gs-button-icon-only" : undefined,
    fullWidth && !iconOnly ? "gs-button-full-width" : undefined,
    isDisabled ? "gs-button-disabled" : "gs-button-enabled",
    loading ? "gs-button-loading" : undefined,
  ]
    .filter(Boolean)
    .join(" ");
}

export const iconSizeClasses: Record<ButtonSize, string> = {
  sm: "gs-button-icon-size-sm",
  md: "gs-button-icon-size-md",
  lg: "gs-button-icon-size-lg",
};

/**
 * Positioning shell for the loading spinner. Centering uses flex + inset
 * rather than translate, so the spin animation's `transform` cannot pull
 * the spinner off-center.
 */
export const buttonSpinnerClasses = "gs-button-spinner";

/** Classes for the spinning SVG inside the loading shell. */
export function buttonSpinnerSvgClasses(size: ButtonSize): string {
  return `gs-button-spinner-svg ${iconSizeClasses[size]}`;
}

/** Classes for the spinner's faded track circle. */
export const buttonSpinnerTrackClasses = "gs-button-spinner-track";

/** Classes for the content wrapper inside the button. */
export function buttonContentClasses(size: ButtonSize): string {
  return `gs-button-content gs-button-content-size-${size}`;
}

export type ButtonIconClassesOptions = {
  size: ButtonSize;
  loading?: boolean | undefined;
};

/** Classes for leading/trailing icon slots. */
export function buttonIconClasses({
  size,
  loading = false,
}: ButtonIconClassesOptions): string {
  return [
    "gs-button-icon",
    iconSizeClasses[size],
    loading ? "gs-button-content-loading" : undefined,
  ]
    .filter(Boolean)
    .join(" ");
}

export type ButtonLabelClassesOptions = {
  variant?: ButtonVariant | undefined;
  loading?: boolean | undefined;
};

/** Classes for the button label. */
export function buttonLabelClasses({
  variant,
  loading = false,
}: ButtonLabelClassesOptions = {}): string {
  return [
    "gs-button-label",
    variant === "text" ? "gs-button-label-text" : undefined,
    loading ? "gs-button-content-loading" : undefined,
  ]
    .filter(Boolean)
    .join(" ");
}
