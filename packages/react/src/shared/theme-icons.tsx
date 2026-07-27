import type { SVGAttributes } from "react";
import { clsx } from "clsx";

const iconBaseProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

/** Sun glyph shown by ThemeToggle when the resolved theme is dark. */
export function SunIcon({ className, ...props }: SVGAttributes<SVGSVGElement>) {
  return (
    <svg
      {...iconBaseProps}
      {...props}
      className={clsx("block size-full", className)}
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="M4.93 4.93l1.41 1.41" />
      <path d="M17.66 17.66l1.41 1.41" />
      <path d="M4.93 19.07l1.41-1.41" />
      <path d="M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

/** Moon glyph shown by ThemeToggle when the resolved theme is light. */
export function MoonIcon({
  className,
  ...props
}: SVGAttributes<SVGSVGElement>) {
  return (
    <svg
      {...iconBaseProps}
      {...props}
      className={clsx("block size-full", className)}
      viewBox="0 0 24 24"
    >
      <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
    </svg>
  );
}
