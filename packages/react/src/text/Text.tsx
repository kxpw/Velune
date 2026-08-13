import type { ElementType, ForwardedRef } from "react";
import { createElement, forwardRef } from "react";
import { clsx } from "clsx";
import type { TextProps } from "./Text.types";
import type { PolymorphicComponent } from "../shared/polymorphic";
import { textClasses } from "./Text.classes";

function TextImpl(
  {
    as = "span",
    size = "md",
    weight,
    tone = "default",
    align,
    family,
    truncate = false,
    lines,
    cjk = false,
    fluid = false,
    className,
    children,
    ...props
  }: TextProps<ElementType>,
  ref: ForwardedRef<HTMLElement>,
) {
  const isHeadingRole = ["xl", "2xl", "3xl", "4xl"].includes(size);
  const resolvedWeight = weight ?? (isHeadingRole ? "semibold" : "regular");
  const resolvedFamily = family ?? "sans";
  return createElement(
    as,
    {
      ref,
      className: clsx(
        textClasses({
          size,
          weight: resolvedWeight,
          tone,
          align,
          family: resolvedFamily,
          truncate,
          lines,
          fluid: fluid && isHeadingRole,
        }),
        className,
      ),
      "data-size": size,
      "data-weight": resolvedWeight,
      "data-tone": tone,
      "data-align": align,
      "data-family": resolvedFamily === "sans" ? undefined : resolvedFamily,
      "data-truncate": truncate ? "true" : undefined,
      "data-lines": lines,
      "data-cjk": cjk ? "true" : undefined,
      "data-fluid": fluid && isHeadingRole ? "true" : undefined,
      ...props,
    },
    children,
  );
}

export const Text = forwardRef(TextImpl) as unknown as PolymorphicComponent<
  "span",
  import("./Text.types").TextOwnProps
>;
Text.displayName = "Text";
