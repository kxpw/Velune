import { useNavigate } from "@tanstack/react-router";
import { PackageOpen } from "lucide-react";
import { Box, Button, Empty, Stack } from "velune/react";

export function RouteEmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const navigate = useNavigate();

  return (
    <Box display="grid" className="min-h-80 place-items-center">
      <Stack align="center" gap="4">
        <Box className="grid size-gs-11 place-items-center rounded-gs-sm bg-gs-surface-mist text-gs-text-secondary">
          <PackageOpen size={22} aria-hidden="true" />
        </Box>
        <Empty>
          <Empty.Title>{title}</Empty.Title>
          <Empty.Description>{description}</Empty.Description>
          <Empty.Action>
            <Button
              variant="secondary"
              onClick={() => void navigate({ to: "/" })}
            >
              Back to overview
            </Button>
          </Empty.Action>
        </Empty>
      </Stack>
    </Box>
  );
}
