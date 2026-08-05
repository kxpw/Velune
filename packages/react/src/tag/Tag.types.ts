import type { HTMLAttributes, MouseEvent, ReactNode } from "react";

export type TagSize = "sm" | "md";
export type TagTone =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "muted";

interface TagBaseProps extends Omit<
  HTMLAttributes<HTMLSpanElement>,
  "onClick"
> {
  size?: TagSize;
  tone?: TagTone;
  /** Builds the accessible dismiss label from plain-text tag content. */
  getRemoveLabel?: (label: string | null) => string;
  onClose?: (event: MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  children?: ReactNode;
}

type ClosableTagProps = {
  /** Show a dismiss control. A closable tag cannot also be a root action. */
  closable: true;
  onClick?: never;
};

type NonClosableTagProps = {
  closable?: false | undefined;
  /** Makes the whole tag interactive (button-like). */
  onClick?: (event: MouseEvent<HTMLElement>) => void;
};

export type TagProps = TagBaseProps & (ClosableTagProps | NonClosableTagProps);

export type TagIconProps = HTMLAttributes<HTMLSpanElement>;
