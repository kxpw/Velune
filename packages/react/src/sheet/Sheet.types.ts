import type {
  ElementType,
  HTMLAttributes,
  MouseEvent,
  ReactNode,
  RefObject,
} from "react";
import type { PolymorphicProps } from "../shared/polymorphic";

export type SheetPlacement = "left" | "right" | "top" | "bottom";
export type SheetSize = "sm" | "md" | "lg";

export interface SheetProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: SheetPlacement;
  size?: SheetSize;
  closeOnEsc?: boolean;
  closeOnOverlayClick?: boolean;
  lockScroll?: boolean;
  finalFocusRef?: RefObject<HTMLElement | null>;
  initialFocusRef?: RefObject<HTMLElement | null>;
  /** Called before initial focus moves into the drawer. */
  onOpenAutoFocus?: (event: Event) => void;
  /** Called before focus restores after the drawer closes. */
  onCloseAutoFocus?: (event: Event) => void;
  /** Called for Escape before dismissal. Prevent to keep the drawer open. */
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
  /** Called for overlay clicks before dismissal. Prevent to keep it open. */
  onOverlayClick?: (event: MouseEvent<HTMLDivElement>) => void;
  children?: ReactNode;
}

export interface SheetContentProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export interface SheetHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

/** Semantic heading element defaults to `h2`. */
export type SheetTitleOwnProps = object;

export type SheetTitleProps<TElement extends ElementType = "h2"> =
  PolymorphicProps<TElement, SheetTitleOwnProps>;

export interface SheetDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children?: ReactNode;
}

export interface SheetBodyProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export interface SheetFooterProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export interface SheetCloseProps extends HTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  "aria-label"?: string;
}
