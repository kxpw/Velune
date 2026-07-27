import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

export type AccordionType = "single" | "multiple";
export type AccordionVariant = "filled" | "plain";
export type AccordionValue = string;
export type AccordionOrientation = "horizontal" | "vertical";
export type AccordionDirection = "ltr" | "rtl";

interface AccordionBaseProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange"
> {
  /** Visual treatment. Default: `filled`. */
  variant?: AccordionVariant;
  /** Keyboard and layout axis. Default: `vertical`. */
  orientation?: AccordionOrientation;
  /** Reading direction used by horizontal arrow navigation. Detected from the rendered node when omitted. */
  dir?: AccordionDirection;
  /** Disable every item in the group. */
  disabled?: boolean;
  children?: ReactNode;
}

export interface AccordionSingleProps extends AccordionBaseProps {
  type?: "single";
  /** Controlled open item. */
  value?: AccordionValue;
  defaultValue?: AccordionValue;
  onValueChange?: (value: AccordionValue) => void;
  /** Allow closing the open item. Default: `true`. */
  collapsible?: boolean;
}

export interface AccordionMultipleProps extends AccordionBaseProps {
  type: "multiple";
  /** Controlled open items. */
  value?: AccordionValue[];
  defaultValue?: AccordionValue[];
  onValueChange?: (value: AccordionValue[]) => void;
  collapsible?: never;
}

export type AccordionProps = AccordionSingleProps | AccordionMultipleProps;

export interface AccordionItemProps extends HTMLAttributes<HTMLDivElement> {
  value: AccordionValue;
  disabled?: boolean;
  children?: ReactNode;
}

export interface AccordionTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
}

export interface AccordionContentProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  forceMount?: boolean;
}
