import { type ReactNode } from "react";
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
import type { ComponentEntry } from "../../component-data";
import {
  AlertControlledPreview,
} from "../demos";

export function getFeedbackExampleVariant({
  entry,
  exampleId,
}: {
  entry: ComponentEntry;
  exampleId: string;
}): ReactNode | null {
  const key = `${entry.slug}:${exampleId}`;

  switch (key) {
    case "alert:tones":
      return (
        <Box className="grid w-full max-w-xl gap-gs-3">
          <Alert tone="info">Scheduled maintenance starts at 22:00 UTC.</Alert>
          <Alert tone="success">Workspace settings saved.</Alert>
          <Alert tone="warning">Your trial ends in 3 days.</Alert>
          <Alert tone="error">Payment failed. Update your billing details.</Alert>
        </Box>
      );
    case "alert:structured":
      return (
        <Box className="w-full max-w-xl">
          <Alert tone="warning">
            <Alert.Title>Storage almost full</Alert.Title>
            <Alert.Description>
              You have used 9.5 GB of your 10 GB quota. Remove unused assets or
              upgrade your plan.
            </Alert.Description>
            <Alert.Action>
              <Button size="sm" variant="secondary">
                Manage storage
              </Button>
            </Alert.Action>
          </Alert>
        </Box>
      );
    case "alert:closable":
      return (
        <Box className="w-full max-w-xl">
          <Alert tone="info" closable>
            <Alert.Title>Workspace notice</Alert.Title>
            <Alert.Description>
              Scheduled maintenance starts Friday at 22:00 UTC.
            </Alert.Description>
          </Alert>
        </Box>
      );
    case "alert:controlled":
      return <AlertControlledPreview />;
    case "progress:value":
      return (
        <Box className="grid w-full max-w-md gap-gs-4">
          <Progress value={24} aria-label="Importing" showValue />
          <Progress value={64} aria-label="Transcoding" showValue />
          <Progress value={100} aria-label="Publishing" showValue />
        </Box>
      );
    case "empty:default":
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
    case "progress:basic":
      return (
        <Box className="grid w-full max-w-md gap-gs-4">
          <Progress value={64} aria-label="Upload progress" />
          <Progress aria-label="Processing" size="sm" />
        </Box>
      );
    case "skeleton:content":
      return (
        <Stack gap="3" className="w-full max-w-md">
          <Skeleton width="42%" />
          <Skeleton width="84%" />
          <Skeleton variant="rounded" height={160} />
        </Stack>
      );
    case "skeleton:variants":
      return (
        <Box className="grid w-full max-w-md gap-gs-3">
          <Skeleton variant="text" width="70%" />
          <Skeleton variant="rectangular" height={72} />
          <Skeleton variant="rounded" height={72} animation="wave" />
          <Skeleton variant="circular" width={48} />
        </Box>
      );
    case "spinner:sizes":
      return (
        <Box className="flex flex-wrap items-center gap-gs-6">
          <Spinner size="sm" />
          <Spinner size="md" />
          <Spinner size="lg" />
        </Box>
      );
    case "spinner:tones":
      return (
        <Box className="flex flex-wrap items-center gap-gs-6">
          <Spinner tone="primary" aria-label="Loading data" />
          <Spinner tone="current" aria-label="Current color" />
          <Spinner tone="muted" aria-label="Waiting" />
          <Spinner tone="success" aria-label="Finalizing" />
          <Spinner tone="warning" aria-label="Retrying" />
          <Spinner tone="error" aria-label="Failed" />
          <Spinner tone="info" aria-label="Syncing" />
        </Box>
      );
    case "spinner:label":
      return (
        <Box className="flex flex-wrap items-center gap-gs-6">
          <Spinner label="Saving draft" />
          <Spinner label="Uploading assets" size="lg" />
        </Box>
      );
    case "toast:action":
      return (
        <Button
          onClick={() =>
            toast.show({
              title: "File deleted",
              description: "This action can be undone.",
              action: {
                label: "Undo",
                altText: "Undo file deletion",
                onClick: () => toast.success("Restored"),
              },
            })
          }
        >
          Delete file
        </Button>
      );
    case "toast:tones":
      return (
        <Box className="flex flex-wrap gap-gs-3">
          <Button onClick={() => toast.show("Notification")}>Default</Button>
          <Button onClick={() => toast.success("Profile updated")}>
            Success
          </Button>
          <Button onClick={() => toast.warning("Storage almost full")}>
            Warning
          </Button>
          <Button onClick={() => toast.error("Upload failed")}>Error</Button>
          <Button onClick={() => toast.info("New version available")}>
            Info
          </Button>
        </Box>
      );
    case "toast:promise":
      return (
        <Button
          onClick={() =>
            toast.promise(
              new Promise<string>((resolve) => {
                window.setTimeout(() => resolve("report"), 1200);
              }),
              {
                loading: "Saving…",
                success: (name) => `Saved ${name}`,
                error: "Save failed",
              },
            )
          }
        >
          Save report
        </Button>
      );
    default:
      return null;
  }
}
