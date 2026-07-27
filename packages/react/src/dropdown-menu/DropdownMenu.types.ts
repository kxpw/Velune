import type { HTMLAttributes, ReactElement, ReactNode } from "react";
import type { PopoverPlacement } from "../popover";

/** Selection key for menu items. */
export type DropdownMenuKey = string | number;
/** Either every item or an explicit set of item keys. */
export type DropdownMenuSelection = "all" | Set<DropdownMenuKey>;

export type DropdownMenuSelectionMode = "none" | "single" | "multiple";
export type DropdownMenuSelectedKeys = DropdownMenuSelection;
export type DropdownMenuItemTone = "default" | "danger";

export interface DropdownMenuProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "onChange"
> {
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: PopoverPlacement;
  offset?: number;
  disabled?: boolean;
  portal?: boolean;
  /** Stretch the trigger and menu to their parent width. Default: `false` (matches form controls). */
  fullWidth?: boolean;
}

export interface DropdownMenuTriggerProps {
  children: ReactElement;
  className?: string;
  style?: React.CSSProperties;
}

export interface DropdownMenuContentProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "onSelect"
> {
  children?: ReactNode;
  /** Accessible menu name when the trigger does not provide one. */
  "aria-label"?: string;
  selectionMode?: DropdownMenuSelectionMode;
  selectedKeys?: Iterable<DropdownMenuKey> | "all";
  defaultSelectedKeys?: Iterable<DropdownMenuKey> | "all";
  onSelectionChange?: (keys: DropdownMenuSelection) => void;
  onAction?: (key: DropdownMenuKey) => void;
  /** Default: false for multiple selection, true otherwise. */
  closeOnSelect?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export interface DropdownMenuItemProps extends Omit<
  HTMLAttributes<HTMLElement>,
  "children" | "id" | "className" | "onSelect"
> {
  /** Selection key for the item. Matches the `value` naming used by Select. */
  value: DropdownMenuKey;
  children?: ReactNode;
  /** Text used for typeahead when children are not plain text. */
  textValue?: string;
  disabled?: boolean;
  tone?: DropdownMenuItemTone;
  href?: string;
  target?: string;
  /** Fires with the item's `value` when the item is activated. */
  onAction?: (key: DropdownMenuKey) => void;
  closeOnSelect?: boolean;
  className?: string;
}

export interface DropdownMenuSectionProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children" | "className"
> {
  children?: ReactNode;
  className?: string;
}

export type DropdownMenuSectionTitleProps = HTMLAttributes<HTMLElement>;
export type DropdownMenuSeparatorProps = HTMLAttributes<HTMLDivElement>;
export type DropdownMenuItemLeadingProps = HTMLAttributes<HTMLSpanElement>;
export type DropdownMenuItemDescriptionProps = HTMLAttributes<HTMLSpanElement>;
export type DropdownMenuItemTrailingProps = HTMLAttributes<HTMLSpanElement>;
