import {
  Alert,
  Box,
  Button,
  Empty,
  Progress,
  Skeleton,
  Spinner,
  Stack,
  toast,
} from "velune/react";
import type { ComponentEntry } from "../component-data";

export function getFeedbackPreview(entry: ComponentEntry): React.ReactNode | null {
  switch (entry.slug) {
    case "alert":
      return (
        <Box className="grid w-full max-w-xl gap-gs-3">
          <Alert tone="info">Scheduled maintenance starts at 22:00 UTC.</Alert>
          <Alert tone="success">
            <Alert.Title>Workspace settings saved</Alert.Title>
            <Alert.Description>
              Changes are visible to everyone in this workspace.
            </Alert.Description>
          </Alert>
        </Box>
      );
    case "empty":
      return (
        <Empty>
          <Empty.Title>No projects yet</Empty.Title>
          <Empty.Description>
            Create a project to start organizing work.
          </Empty.Description>
          <Empty.Action>
            <Button>Create project</Button>
          </Empty.Action>
        </Empty>
      );
    case "progress":
      return (
        <Box className="grid w-full max-w-md gap-gs-4">
          <Progress value={64} aria-label="Upload progress" />
          <Progress aria-label="Processing" size="sm" />
        </Box>
      );
    case "spinner":
      return (
        <Box className="flex items-center gap-gs-6">
          <Spinner size="sm" />
          <Spinner />
          <Spinner size="lg" aria-label="Loading data" />
        </Box>
      );
    case "skeleton":
      return (
        <Stack gap="3" className="w-full max-w-md">
          <Skeleton width="42%" />
          <Skeleton width="84%" />
          <Skeleton variant="rounded" height={120} />
        </Stack>
      );
    case "toast":
      return (
        <Box className="flex flex-wrap gap-gs-3">
          <Button onClick={() => toast.success("Profile updated")}>
            Success
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              toast.error({
                title: "Upload failed",
                description: "Please try again in a moment.",
              })
            }
          >
            Error
          </Button>
        </Box>
      );
    default:
      return null;
  }
}
