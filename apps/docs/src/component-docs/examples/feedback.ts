import type { ExampleSpec } from "./types";

export const feedbackExampleSpecs: Record<string, ExampleSpec[]> = {
  empty: [
    {
      id: "default",
      title: "Empty result",
      description: "Explain the empty state and offer a direct next action.",
      body: `<Empty>
  <Empty.Title>No projects yet</Empty.Title>
  <Empty.Description>Create a project to start organizing work.</Empty.Description>
  <Empty.Action><Button>Create project</Button></Empty.Action>
</Empty>`,
      imports: ["Button"],
    },
  ],
  alert: [
    {
      id: "tones",
      title: "Semantic tones",
      description: "Match the tone to the urgency of the message.",
      body: `<Alert tone="info">Scheduled maintenance starts at 22:00 UTC.</Alert>
<Alert tone="success">Workspace settings saved.</Alert>
<Alert tone="warning">Your trial ends in 3 days.</Alert>
<Alert tone="error">Payment failed. Update your billing details.</Alert>`,
    },
    {
      id: "structured",
      title: "Title and description",
      description: "Use the compound slots for longer messages.",
      body: `<Alert tone="warning">
  <Alert.Title>Storage almost full</Alert.Title>
  <Alert.Description>
    You have used 9.5 GB of your 10 GB quota. Remove unused assets or
    upgrade your plan.
  </Alert.Description>
  <Alert.Action>
    <Button size="sm" variant="secondary">Manage storage</Button>
  </Alert.Action>
</Alert>`,
      imports: ["Button"],
    },
    {
      id: "closable",
      title: "Dismissible",
      description: "Let users dismiss non-critical messages.",
      body: `<Alert tone="info" closable onClose={() => console.log("dismissed")}>
  <Alert.Title>Workspace notice</Alert.Title>
  <Alert.Description>
    Scheduled maintenance starts Friday at 22:00 UTC.
  </Alert.Description>
</Alert>`,
    },
    {
      id: "controlled",
      title: "Controlled visibility",
      description:
        "Drive show and hide from application state with open and onOpenChange.",
      body: `<Button onClick={() => setOpen(true)}>Show alert</Button>
{open ? (
  <Alert tone="info" closable open={open} onOpenChange={setOpen}>
    <Alert.Title>Workspace notice</Alert.Title>
    <Alert.Description>
      Scheduled maintenance starts Friday at 22:00 UTC.
    </Alert.Description>
  </Alert>
) : null}`,
      imports: ["Button"],
      reactImports: ["useState"],
      setup: `const [open, setOpen] = useState(true);`,
    },
  ],
  progress: [
    {
      id: "basic",
      title: "Determinate and indeterminate",
      description:
        "One glaze thinning into depth — a single-hue gradient, never segmented colors.",
      body: `<Progress value={64} aria-label="Upload progress" />
<Progress aria-label="Processing" size="sm" />`,
    },
    {
      id: "value",
      title: "With value",
      description: "Show the rounded percentage in the mono data face.",
      body: `<Progress value={24} aria-label="Importing" showValue />
<Progress value={64} aria-label="Transcoding" showValue />
<Progress value={100} aria-label="Publishing" showValue />`,
    },
  ],
  skeleton: [
    {
      id: "content",
      title: "Content placeholder",
      description:
        "Reserve the final content structure while data is still loading.",
      body: `<Stack gap="3">
  <Skeleton width="42%" />
  <Skeleton width="84%" />
  <Skeleton variant="rounded" height={160} />
</Stack>`,
      imports: ["Stack"],
    },
    {
      id: "variants",
      title: "Shapes and motion",
      description:
        "Match the placeholder silhouette and motion to the content it replaces.",
      body: `<Skeleton variant="text" width="70%" />
<Skeleton variant="rectangular" height={72} />
<Skeleton variant="rounded" height={72} animation="wave" />
<Skeleton variant="circular" width={48} />`,
    },
  ],
  spinner: [
    {
      id: "sizes",
      title: "Sizes",
      description:
        "Fit progress feedback to the surrounding control or surface.",
      body: `<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />`,
    },
    {
      id: "tones",
      title: "Tones and label",
      description:
        "Pair progress with readable context when waiting takes longer.",
      body: `<Spinner tone="primary" aria-label="Loading data" />
<Spinner tone="current" aria-label="Current color" />
<Spinner tone="muted" aria-label="Waiting" />
<Spinner tone="success" aria-label="Finalizing" />
<Spinner tone="warning" aria-label="Retrying" />
<Spinner tone="error" aria-label="Failed" />
<Spinner tone="info" aria-label="Syncing" />`,
    },
    {
      id: "label",
      title: "Accessible label",
      description:
        "Name the spinner with the label prop when aria-label is not set.",
      body: `<Spinner label="Saving draft" />
<Spinner label="Uploading assets" size="lg" />`,
    },
  ],
  toast: [
    {
      id: "tones",
      title: "Feedback tones",
      description: "Deliver transient feedback with every semantic tone.",
      body: `export function ToastTonesExample() {
  return (
    <ToastProvider position="bottom-right">
      <Button onClick={() => toast.show("Notification")}>Default</Button>
      <Button onClick={() => toast.success("Profile updated")}>Success</Button>
      <Button onClick={() => toast.warning("Storage almost full")}>Warning</Button>
      <Button onClick={() => toast.error("Upload failed")}>Error</Button>
      <Button onClick={() => toast.info("New version available")}>Info</Button>
    </ToastProvider>
  );
}`,
      imports: ["Button", "toast"],
      complete: true,
    },
    {
      id: "action",
      title: "Toast action",
      description:
        "Offer a short recovery action without interrupting the workflow.",
      body: `export function ToastActionExample() {
  const deleteFile = () => {
    toast.show({
      title: "File deleted",
      description: "This action can be undone.",
      action: {
        label: "Undo",
        altText: "Undo file deletion",
        onClick: () => toast.success("Restored"),
      },
    });
  };

  return (
    <ToastProvider position="bottom-right">
      <Button onClick={deleteFile}>Delete file</Button>
    </ToastProvider>
  );
}`,
      imports: ["Button", "toast"],
      complete: true,
    },
    {
      id: "promise",
      title: "Promise feedback",
      description:
        "Track an async operation from loading through success or failure.",
      body: `export function ToastPromiseExample() {
  const saveReport = () => {
    toast.promise(
      new Promise<string>((resolve) => {
        window.setTimeout(() => resolve("report"), 1200);
      }),
      {
        loading: "Saving…",
        success: (name) => \`Saved \${name}\`,
        error: "Save failed",
      },
    );
  };

  return (
    <ToastProvider position="bottom-right">
      <Button onClick={saveReport}>Save report</Button>
    </ToastProvider>
  );
}`,
      imports: ["Button", "toast"],
      complete: true,
    },
  ],
};
