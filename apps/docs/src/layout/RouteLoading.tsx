import { Box, Spinner } from "velune/react";

export function RouteLoading({ label = "Loading page" }: { label?: string }) {
  return (
    <Box
      className="grid min-h-60 place-items-center bg-gs-canvas text-gs-text"
    >
      <Spinner size="md" aria-label={label} />
    </Box>
  );
}
