import type { ForwardedRef } from "react";
import { forwardRef } from "react";
import { clsx } from "clsx";
import type { LinkProps } from "./Link.types";
import { linkClasses } from "./Link.classes";

function ExternalIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="gs-link-external-icon"
    >
      <path
        d="M6 3H3V13H13V10M9 3H13M13 3V7M13 3L7 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LinkImpl(
  {
    variant = "default",
    external = false,
    underline = "hover",
    className,
    children,
    target,
    rel,
    ...props
  }: LinkProps,
  ref: ForwardedRef<HTMLAnchorElement>,
) {
  const resolvedTarget = external ? "_blank" : target;
  const resolvedRel = external
    ? rel
      ? `${rel} noopener noreferrer`
      : "noopener noreferrer"
    : rel;

  return (
    <a
      ref={ref}
      {...props}
      target={resolvedTarget}
      rel={resolvedRel}
      className={clsx(
        linkClasses({
          variant,
          underline,
          external,
        }),
        className,
      )}
      data-variant={variant}
      data-underline={underline}
      data-external={external ? "true" : undefined}
    >
      {children}
      {external && <ExternalIcon />}
    </a>
  );
}

export const Link = forwardRef(LinkImpl);
Link.displayName = "Link";
