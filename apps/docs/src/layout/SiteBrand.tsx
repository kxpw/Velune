import { Link } from "@tanstack/react-router";
import { Box, Text } from "velune/react";

export function SiteBrand({
  onNavigate,
}: {
  onNavigate?: (() => void) | undefined;
}) {
  return (
    <Link
      to="/"
      onClick={onNavigate}
      className="flex h-gs-8 items-center gap-gs-2.5 no-underline"
    >
      <Box className="grid size-gs-8 flex-none place-items-center">
        <svg
          data-logo-mark
          className="block size-gs-6"
          viewBox="0 0 64 64"
          aria-hidden="true"
        >
          <path
            d="M44.05 49.2A21 21 0 1 0 19.95 49.2"
            fill="none"
            stroke="var(--color-text-primary)"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M16.5 25C20 19.8 25.5 16.2 32 15.4"
            fill="none"
            stroke="var(--color-text-primary)"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity=".13"
          />
          <path
            d="M40.87 51.03A21 21 0 0 0 23.13 51.03"
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
      </Box>
      <Text size="md" weight="medium" className="tracking-tight">
        Velune
      </Text>
    </Link>
  );
}
