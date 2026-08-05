import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  Empty,
  Flex,
  Skeleton,
  Spinner,
  Stack,
  Text,
  type ThemeContrastLevel,
} from "velune/react";
import { Scene } from "./Scene";

export function StatesScene({ contrast }: { contrast: ThemeContrastLevel }) {
  const [loadingPreview, setLoadingPreview] = useState(false);

  return (
    <Scene
      id="states"
      title="Empty & loading"
      description="Guide people when projects are empty or workspace data is still loading."
    >
      <Box
        display="grid"
        className="gap-gs-4 p-gs-4 sm:grid-cols-2 sm:p-gs-5"
      >
        <Card variant="outlined">
          <Card.Header>
            <Card.Title>Empty projects</Card.Title>
            <Card.Description>
              Guide the next useful action when nothing exists yet.
            </Card.Description>
          </Card.Header>
          <Card.Body>
            <Empty>
              <Empty.Title>No projects yet</Empty.Title>
              <Empty.Description>
                Create a project to start collaborating with your team.
              </Empty.Description>
              <Empty.Action>
                <Button type="button" size="sm">
                  Create project
                </Button>
              </Empty.Action>
            </Empty>
          </Card.Body>
        </Card>

        <Card variant="outlined">
          <Card.Header>
            <Card.Title>Loading board</Card.Title>
            <Card.Action>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={() => {
                  setLoadingPreview(true);
                  window.setTimeout(() => setLoadingPreview(false), 1200);
                }}
              >
                Replay
              </Button>
            </Card.Action>
          </Card.Header>
          <Card.Body>
            {loadingPreview ? (
              <Stack gap="3">
                <Flex align="center" gap="2">
                  <Spinner size="sm" label="Loading board" />
                  <Text size="sm" tone="muted">
                    Syncing workspace…
                  </Text>
                </Flex>
                <Skeleton variant="text" width="48%" />
                <Skeleton variant="rounded" height={96} animation="wave" />
                <Skeleton variant="circular" width={40} />
              </Stack>
            ) : (
              <Stack gap="3">
                <Text size="sm" weight="medium">
                  Board is ready
                </Text>
                <Text size="sm" tone="muted">
                  Skeleton and spinner reserve space so layout does not jump.
                </Text>
                <Alert tone="success" closable>
                  <Alert.Title>Sync complete</Alert.Title>
                  <Alert.Description>
                    Contrast targets remain WCAG {contrast}.
                  </Alert.Description>
                </Alert>
              </Stack>
            )}
          </Card.Body>
        </Card>
      </Box>
    </Scene>
  );
}
